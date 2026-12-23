"""Run with python -B -m unittest -v in the business-pos folder."""
import sqlite3
import tempfile
import unittest
from pathlib import Path

from server import Problem, change, connect, create_user, initialise, seed, snapshot


class RegisterTests(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.path = Path(folder.name) / "test.sqlite3"
        initialise(self.path)
        self.db = connect(self.path)
        self.addCleanup(self.db.close)
        with self.db:
            uid = create_user(self.db, {"name": "Owner", "password": "test-only-12345"}, "admin")
            self.owner = {"id": uid, "role": "admin"}
            seed(self.db, uid)

    def post(self, action, user=None, **data):
        with self.db:
            self.db.execute("BEGIN IMMEDIATE")
            return change(self.db, user or self.owner, action, data)

    def stock(self, pid=1):
        return self.db.execute("SELECT stock FROM products WHERE id=?", (pid,)).fetchone()[0]

    def sale(self, **changes):
        order = dict(request="order1", paid=1000, percent=10,
                     items=[{"id": 1, "qty": 2, "price": 250}, {"id": 4, "qty": 1, "price": 85}])
        return self.post("checkout", **{**order, **changes})

    def test_rollback(self):
        with self.assertRaises(Problem):
            self.sale(items=[{"id": 1, "qty": 1, "price": 250}, {"id": 3, "qty": 4, "price": 325}], paid=2000)
        self.assertEqual(self.stock(), 8)
        self.assertEqual(snapshot(self.db, self.owner)["sales"], [])
        self.assertEqual(self.db.execute("SELECT count(*) FROM movements").fetchone()[0], 4)

    def test_invalid_payment_and_stale_price(self):
        with self.assertRaises(Problem):
            self.sale(paid=1)
        with self.assertRaises(Problem):
            self.sale(items=[{"id": 1, "qty": 1, "price": 1}])
        self.assertEqual(self.stock(), 8)

    def test_refund_rounding_retry_and_persistence(self):
        self.assertEqual(self.sale(), self.sale())
        self.assertEqual(self.stock(), 6)
        sale = snapshot(self.db, self.owner)["sales"][0]
        self.assertEqual((sale["subtotal"], sale["discount"], sale["tax"], sale["total"]), (585,59,42,568))
        cash = 0
        for pid, returned, restock in [(1,0,True),(1,1,False),(4,0,True)]:
            data = dict(sale=1, product=pid, qty=1, returned=returned, restock=restock,
                        reason="Test", request=f"return-{pid}-{returned}")
            result = self.post("refund", **data)
            self.assertEqual(result, self.post("refund", **data))
            cash += result["amount"]
        self.assertEqual(cash, sale["total"])
        with self.assertRaises(Problem):
            self.post("refund", **{**data, "returned":1, "request":"extra"})
        self.assertEqual(self.stock(), 7)
        other = connect(self.path)
        self.addCleanup(other.close)
        self.assertEqual(len(snapshot(other, self.owner)["refunds"]), 3)

    def test_roles(self):
        self.post("cashier", name="Clerk", password="test-only-12345")
        clerk = {"id":2, "role":"cashier"}
        self.assertNotIn("users", snapshot(self.db, clerk))
        for operation in ("stock","supplier","product","cashier","access","refund","archive"):
            with self.assertRaises(Problem) as failure:
                self.post(operation, clerk)
            self.assertEqual(failure.exception.status, 403)
        self.sale(user=clerk)
        self.assertEqual(snapshot(self.db, self.owner)["sales"][0]["cashier"], "Clerk")

    def test_product_lifecycle(self):
        self.post("supplier", name="Fresh", contact="Store")
        item = dict(name="Mango", code="0005", price=125, threshold=2, supplier=2)
        self.post("product", **item)
        with self.assertRaises(sqlite3.IntegrityError):
            self.post("product", **item)
        self.post("stock", id=5, delta=4, reason="Delivery")
        with self.assertRaises(Problem):
            self.post("archive", id=5)
        self.post("stock", id=5, delta=-4, reason="Spoilage")
        self.post("archive", id=5)
        with self.assertRaises(Problem):
            self.sale(items=[{"id":5, "qty":1, "price":125}])
        self.post("archive", id=5)
        self.post("product", id=5, **{**item, "price":150})
        self.assertEqual(self.stock(5), 0)
        self.assertEqual(self.db.execute("SELECT price FROM products WHERE code='0005'").fetchone()[0],150)
