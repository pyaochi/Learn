"""Oak Counter: local, single-shop cash register. Standard library only."""
import argparse
import hashlib
import hmac
import json
import os
import secrets
import sqlite3
import time
import webbrowser
from contextlib import closing
from datetime import datetime
from http.cookies import SimpleCookie
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent
DATA = Path(os.getenv("LOCALAPPDATA", Path.home())) / "ZeroToCode" / "BusinessPOS"
TAX_PERCENT = 8  # Sample tax policy, applied once after the sale discount.


class Problem(Exception):
    def __init__(self, message, status=400):
        super().__init__(message)
        self.status = status


def require(ok, message, status=400):
    if not ok:
        raise Problem(message, status)


def text(value, limit=100):
    require(isinstance(value, str) and 0 < len(value.strip()) <= limit,
            f"Enter text between 1 and {limit} characters.")
    return value.strip()


def number(value, minimum=1, maximum=1_000_000):
    require(type(value) is int and minimum <= value <= maximum,
            f"Expected a whole number from {minimum} to {maximum}.")
    return value


def now():
    return datetime.now().astimezone().isoformat(timespec="seconds")


def connect(path):
    db = sqlite3.connect(path, timeout=5)
    db.row_factory = sqlite3.Row
    db.execute("PRAGMA foreign_keys = ON")
    return db


def initialise(path):
    path.parent.mkdir(parents=True, exist_ok=True)
    with closing(connect(path)) as db, db:
        db.executescript((ROOT / "schema.sql").read_text(encoding="utf8"))


def one(db, query, params):
    row = db.execute(query, params).fetchone()
    require(row, "Record unavailable. Refresh and try again.", 404)
    return row


def digest(password, salt):
    require(isinstance(password, str) and 1 <= len(password) <= 128, "Enter a password.")
    return hashlib.pbkdf2_hmac("sha256", password.encode(), salt, 600_000)


def create_user(db, data, role):
    password = data.get("password")
    require(isinstance(password, str) and 10 <= len(password) <= 128, "Choose a password of 10–128 characters.")
    salt = secrets.token_bytes(16)
    return db.execute("INSERT INTO users(name,role,salt,digest) VALUES(?,?,?,?)",
                      (text(data.get("name"), 40), role, salt, digest(password, salt))).lastrowid


def move(db, uid, product, delta, reason, sale=None):
    row = one(db, "SELECT stock,name FROM products WHERE id=?", (product,))
    balance = row["stock"] + delta
    require(0 <= balance <= 1_000_000, f"Check available stock for {row['name']} ({row['stock']} units).")
    db.execute("UPDATE products SET stock=? WHERE id=?", (balance, product))
    db.execute("""INSERT INTO movements(created,actor,product,delta,balance,reason,sale)
                  VALUES(?,?,?,?,?,?,?)""", (now(), uid, product, delta, balance, reason, sale))


def seed(db, uid):
    supplier = db.execute("INSERT INTO suppliers(name,contact) VALUES(?,?)",
                          ("Orchard Co-op", "orders@example.org")).lastrowid
    for code, name, price, stock in [("101", "Coffee", 250, 8), ("102", "Tea", 175, 6),
                                    ("103", "Bagel", 325, 3), ("104", "Apple", 85, 10)]:
        pid = db.execute("INSERT INTO products(code,name,price,threshold,supplier) VALUES(?,?,?,?,?)",
                         (code, name, price, 3, supplier)).lastrowid
        move(db, uid, pid, stock, "Opening stock")


def share(total, part, whole):
    """Round a cumulative fraction half up using only integer cents."""
    return (2 * total * part + whole) // (2 * whole)


def checkout(db, uid, data):
    key = text(data.get("request"), 80)
    prior = db.execute("SELECT id FROM sales WHERE request_id=?", (key,)).fetchone()
    if prior:
        return {"sale": prior["id"]}
    items = data.get("items")
    require(isinstance(items, list) and 0 < len(items) <= 200, "Choose 1–200 products.")
    lines = {}
    subtotal = 0
    for item in items:
        require(isinstance(item, dict), "Invalid cart.")
        pid, qty = number(item.get("id")), number(item.get("qty"), 1, 10000)
        require(pid not in lines, "Combine duplicate products.")
        product = one(db, "SELECT * FROM products WHERE id=? AND active=1", (pid,))
        require(product["price"] == item.get("price"), "A price changed. Refresh the register.")
        subtotal += qty * product["price"]
        lines[pid] = (product, qty)
    require(subtotal <= 100_000_000, "Sale exceeds the demo limit.")
    percent = number(data.get("percent"), 0, 100)
    discount = share(subtotal, percent, 100)
    tax = share(subtotal - discount, TAX_PERCENT, 100)
    total = subtotal - discount + tax
    paid = number(data.get("paid"), 0, 200_000_000)
    require(paid >= total, "Insufficient cash. No sale recorded.")
    sale = db.execute("""INSERT INTO sales(created,actor,subtotal,discount,tax,total,paid,rate,request_id)
                         VALUES(?,?,?,?,?,?,?,?,?)""",
                      (now(), uid, subtotal, discount, tax, total, paid, TAX_PERCENT, key)).lastrowid
    # Allocate the exact final total across lines, including discount and tax.
    gross = allocated = 0
    for pid, (p, qty) in lines.items():
        gross += qty * p["price"]
        cumulative = share(total, gross, subtotal)
        db.execute("""INSERT INTO lines(sale,product,name,code,price,qty,amount)
                      VALUES(?,?,?,?,?,?,?)""",
                   (sale, pid, p["name"], p["code"], p["price"], qty, cumulative - allocated))
        move(db, uid, pid, -qty, "Sale", sale)
        allocated = cumulative
    return {"sale": sale}


def refund(db, uid, data):
    key = text(data.get("request"), 80)
    previous = db.execute("SELECT sale,amount FROM refunds WHERE request_id=?", (key,)).fetchone()
    if previous:
        return dict(previous)
    sale, pid, qty = (number(data.get(k)) for k in ("sale", "product", "qty"))
    line = one(db, "SELECT * FROM lines WHERE sale=? AND product=?", (sale, pid))
    old = line["returned"]
    require(old == data.get("returned"), "This receipt changed. Reopen it before returning items.")
    require(old + qty <= line["qty"], "Return exceeds remaining quantity.")
    amount = share(line["amount"], old + qty, line["qty"]) - share(line["amount"], old, line["qty"])
    reason = text(data.get("reason"))
    restock = data.get("restock") is True
    db.execute("UPDATE lines SET returned=returned+? WHERE sale=? AND product=?", (qty, sale, pid))
    db.execute("""INSERT INTO refunds(sale,product,created,actor,qty,amount,restock,reason,request_id)
                  VALUES(?,?,?,?,?,?,?,?,?)""", (sale, pid, now(), uid, qty, amount, restock, reason, key))
    if restock:
        move(db, uid, pid, qty, "Return: " + reason, sale)
    return {"sale": sale, "amount": amount}


def change(db, user, action, data):
    uid = user["id"]
    if action == "checkout":
        return checkout(db, uid, data)
    require(user["role"] == "admin", "Administrator access required.", 403)
    record = data.get("id")
    if record is not None:
        number(record)
    if action == "refund":
        return refund(db, uid, data)
    if action == "cashier":
        create_user(db, data, "cashier")
    elif action == "access":
        require(db.execute("UPDATE users SET active=1-active WHERE id=? AND role='cashier'",
                           (record,)).rowcount, "Choose a cashier.")
    elif action == "supplier":
        values = (text(data.get("name")), text(data.get("contact"), 160))
        if record:
            db.execute("UPDATE suppliers SET name=?,contact=? WHERE id=?", (*values, record))
        else:
            db.execute("INSERT INTO suppliers(name,contact) VALUES(?,?)", values)
    elif action == "product":
        supplier = data.get("supplier")
        if supplier is not None:
            one(db, "SELECT id FROM suppliers WHERE active=1 AND id=?", (number(supplier),))
        values = (text(data.get("code"), 48), text(data.get("name")),
                  number(data.get("price"), 1, 10_000_000), number(data.get("threshold"), 0), supplier)
        if record:
            db.execute("UPDATE products SET code=?,name=?,price=?,threshold=?,supplier=? WHERE id=?",
                       (*values, record))
        else:
            db.execute("INSERT INTO products(code,name,price,threshold,supplier) VALUES(?,?,?,?,?)", values)
    elif action == "archive":
        if data.get("kind") == "supplier":
            require(not db.execute("SELECT 1 FROM products WHERE supplier=?", (record,)).fetchone(),
                    "Reassign this supplier’s products first.")
            db.execute("UPDATE suppliers SET active=1-active WHERE id=?", (record,))
        else:
            p = one(db, "SELECT active,stock FROM products WHERE id=?", (record,))
            require(not p["active"] or not p["stock"], "Record stock out before archiving.")
            db.execute("UPDATE products SET active=1-active WHERE id=?", (record,))
    elif action == "stock":
        delta = number(data.get("delta"), -1_000_000)
        require(delta, "Quantity cannot be zero.")
        one(db, "SELECT id FROM products WHERE id=? AND active=1", (record,))
        move(db, uid, record, delta, text(data.get("reason")))
    else:
        raise Problem("Unknown operation.", 404)
    return {}


def snapshot(db, user):
    def rows(sql):
        return [dict(row) for row in db.execute(sql)]

    result = {"user": dict(user), "rate": TAX_PERCENT,
              "products": rows("SELECT * FROM products ORDER BY name"),
              "sales": rows("SELECT s.*,u.name AS cashier FROM sales s JOIN users u ON s.actor=u.id ORDER BY s.id DESC"),
              "lines": rows("SELECT * FROM lines"),
              "refunds": rows("""SELECT r.*,l.name,u.name AS cashier FROM refunds r JOIN lines l USING(sale,product)
                                 JOIN users u ON u.id=r.actor ORDER BY r.id DESC""")}
    if user["role"] == "admin":
        result.update(users=rows("SELECT id,name,active,role FROM users"),
                      suppliers=rows("SELECT * FROM suppliers ORDER BY name"),
                      movements=rows("""SELECT m.*,p.name,u.name AS staff FROM movements m
                                        JOIN products p ON p.id=m.product JOIN users u ON u.id=m.actor
                                        ORDER BY m.id DESC"""))
    return result


class Register(BaseHTTPRequestHandler):
    def reply(self, content, mime="application/json", status=200, cookie=None):
        if mime == "application/json":
            content = json.dumps(content).encode()
        self.send_response(status)
        self.send_header("Content-Type", mime + "; charset=utf-8")
        self.send_header("Content-Length", str(len(content)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Security-Policy", "default-src 'self'; frame-ancestors 'none'; base-uri 'none'")
        if cookie is not None:
            self.send_header("Set-Cookie", f"oak_{self.server.server_port}={cookie}; Path=/; HttpOnly; SameSite=Strict")
        self.end_headers()
        self.wfile.write(content)

    def do_GET(self):
        self.handle_request(False)

    def do_POST(self):
        self.handle_request(True)

    def handle_request(self, post):
        try:
            host = f"127.0.0.1:{self.server.server_port}"
            require(self.headers.get("Host") == host, "Use the local register URL.", 403)
            files = {"/": ("index.html", "text/html"), "/app.js": ("app.js", "text/javascript"),
                     "/style.css": ("style.css", "text/css")}
            if not post and self.path in files:
                name, mime = files[self.path]
                return self.reply((ROOT / name).read_bytes(), mime)
            require(self.path == "/api", "Not found.", 404)
            data = {}
            if post:
                require(self.headers.get("Origin") == "http://" + host and
                        self.headers.get_content_type() == "application/json", "Invalid request origin.", 403)
                size = number(int(self.headers.get("Content-Length", "0")), 1, 64000)
                data = json.loads(self.rfile.read(size))
                require(isinstance(data, dict), "Invalid request.")
            cookie = SimpleCookie(self.headers.get("Cookie", "")).get(f"oak_{self.server.server_port}")
            with closing(connect(self.server.path)) as db, db:
                db.execute("BEGIN IMMEDIATE" if post else "BEGIN")
                result, token = self.api(db, cookie.value if cookie else "", data if post else None)
            self.reply(result, cookie=token)
        except Problem as err:
            self.reply({"error": str(err)}, status=err.status)
        except (ValueError, TypeError, OverflowError):
            self.reply({"error": "Invalid request data."}, status=400)
        except sqlite3.IntegrityError:
            self.reply({"error": "Check for a duplicate name or barcode."}, status=409)
        except sqlite3.Error:
            self.reply({"error": "Database unavailable. Check disk space and permissions."}, status=500)

    def api(self, db, token, data):
        sessions = self.server.sessions
        for key, (_, expiry) in list(sessions.items()):
            if expiry < time.monotonic():
                sessions.pop(key)
        setup = not db.execute("SELECT 1 FROM users").fetchone()
        action = data.get("action") if data is not None else None
        if action == "logout":
            sessions.pop(token, None)
            return {}, ""
        if action in ("setup", "login"):
            if action == "setup":
                require(setup, "An administrator already exists.")
                uid = create_user(db, data, "admin")
                if data.get("sample") is True:
                    seed(db, uid)
            else:
                row = db.execute("SELECT * FROM users WHERE name=? AND active=1", (text(data.get("name")),)).fetchone()
                require(row and hmac.compare_digest(row["digest"], digest(data.get("password"), row["salt"])),
                        "Check the username and password.", 401)
                uid = row["id"]
            sessions.pop(token, None)
            token = secrets.token_urlsafe(32)
            sessions[token] = (uid, time.monotonic() + 28800)
            return {}, token
        uid = sessions.get(token, (None,))[0]
        user = db.execute("SELECT id,name,role FROM users WHERE id=? AND active=1", (uid,)).fetchone()
        if data is None:
            return (snapshot(db, user) if user else {"setup": setup}), None
        require(user, "Sign in again.", 401)
        result = change(db, user, action, data)
        if action == "access":
            for key, (owner, _) in list(sessions.items()):
                if owner == data["id"]:
                    sessions.pop(key)
        return result, None


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--db", type=Path, default=DATA / "shop.sqlite3")
    parser.add_argument("--port", type=int, default=8777)
    parser.add_argument("--open", action="store_true")
    args = parser.parse_args()
    initialise(args.db)
    with HTTPServer(("127.0.0.1", args.port), Register) as server:
        server.path = args.db
        server.sessions = {}
        url = f"http://127.0.0.1:{server.server_port}/"
        print(f"Oak Counter: {url}\nDatabase: {args.db}\nPress Ctrl+C to stop.", flush=True)
        if args.open:
            webbrowser.open(url)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
