/* The browser exercises use small fixtures. The matching files in business-pos/
   run in a real browser, Python process and SQLite database. */
(function () {
  const steps = [];
  function lesson(title, summary, idea, file, example, lang, task, lab) {
    steps.push({title, summary, body:[
      {p:idea}, {code:example, lang, caption:file},
      {note:{kind:"tip", title:"Try it in the shop", html:task}}
    ], lab});
  }
  function exercise(mode, title, task, starter, solution, expected, hint, explain, extra = {}) {
    return {mode, title, task, [mode]:starter, solutionLang:mode, solution, expected, hint, explain, ...extra};
  }

  lesson("Set up a local shop", "Run the app, create your administrator and follow a request.",
    "The browser displays the counter. JavaScript sends a request to Python, which decides what the operator may do. SQLite stores the result in a file. Start from the supplied folder or unzip it. Keep a clean copy as a reference and edit a second copy as you go.",
    "Terminal · inside business-pos", "python server.py --open", "text",
    "Create an administrator with a new password and keep the sample products selected. Find Coffee (101) and Apple (104). Stop the server with Ctrl+C, restart and sign back in. Your account survives because it lives in the database. Use fictional shop details throughout.");

  const scanHtml = `<form id="scan">
  <label for="code">Barcode</label>
  <input id="code" name="code" required>
  <button type="submit">Add item</button>
</form>`;
  lesson("Build the cashier screen", "Start with a form a cashier can operate using the keyboard.",
    "Create a small page with a main area, a form for entering barcodes and a separate section for the cart. A label names the input for screen readers. The completed app puts the shared shell in index.html and generates the register in app.js.",
    "index.html · build a first screen", `<main>
  ${scanHtml}
  <section aria-label="Cart" id="basket"></section>
</main>`, "html",
    "Find register() in app.js. Change the input placeholder to “Scan or type product code” and refresh the shop. Check that Tab moves from the field to Add item.",
    exercise("html","Create a labelled scan form","Use a form with id scan. Add a label for code, a required input with id and name code, and a submit button labelled Add item.",
      '<form id="scan">\n  <!-- Add the controls -->\n</form>',scanHtml,null,
      "Use the same value for the label’s for and the input’s id.", "A scanner that sends Enter can submit the form like a keyboard.",
      {checks:["label[for=code]","input#code[name=code][required]","button[type=submit]"].map((selector,i)=>({
        label:["Visible label for code","Required code field","Add item submit button"][i],
        test:src=>{const el=new DOMParser().parseFromString(src,"text/html").querySelector("#scan"+(i === 0 ? "" : "")+" "+selector);
          return !!el?.closest("form#scan") && (i===1 || (i===0 ? !!el.textContent.trim() : el.textContent.trim()==="Add item"));}
      }))}));

  const layout = `.shop { display: grid; grid-template-columns: 2fr 1fr; gap: 16px; }
@media (max-width: 700px) {
  .shop { grid-template-columns: 1fr; }
}`;
  lesson("Lay out products and cart", "Keep both areas readable on small screens.",
    "CSS Grid lets the catalogue use twice the space of the cart. On a phone, stack the sections so the cashier can still read the total.",
    "style.css · start with two columns",layout,"css",
    "Resize the shop. Compare your layout with the minmax rules and the 850px breakpoint in style.css. Change the breakpoint and observe when the cart moves.",
    exercise("css","Make a responsive counter","Give .shop a grid with columns 2fr 1fr and a 16px gap. Inside a max-width: 700px media query switch to 1fr.",
      ".shop {\n}",layout,null,"Set display: grid before declaring the columns.","The narrow preview may already show the stacked layout.",
      {html:'<main class="shop"><section>Catalogue</section><section>Cart · $0.00</section></main>',checks:[
        {label:"Two columns and 16px gap",test:s=>{const b=ZTC.projectHelpers.ruleText(s,".shop");return /display:\s*grid/.test(b)&&/columns:\s*2fr\s+1fr/.test(b)&&/gap:\s*16px/.test(b);}},
        {label:"Stack at 700px",test:s=>/columns:\s*1fr/.test(ZTC.projectHelpers.ruleText(ZTC.projectHelpers.mediaBody(s,700),".shop"))}
      ]}));

  lesson("Create the SQLite tables", "Give stock, payments and returns separate records.",
    "Start with products. An integer ID stays fixed even if the name or barcode changes. Store the barcode as text to preserve leading zeros. Store money as whole cents. Each movement points to a product; each receipt line keeps a copy of the name and price at sale time.",
    "schema.sql · try this in an empty practice database",`CREATE TABLE products (
  id INTEGER PRIMARY KEY,
  code TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  price INTEGER NOT NULL CHECK(price > 0),
  stock INTEGER NOT NULL DEFAULT 0 CHECK(stock >= 0)
);
INSERT INTO products(code,name,price) VALUES ('001','Apple',85);
SELECT name, price FROM products WHERE code='001';`, "sql",
    "Save the example as practice.sql. Run <code>python -m sqlite3 :memory:</code> with Python 3.12+ and paste the statements, or use a SQLite editor. Try a second row with the same code. Compare the constraint error with the product form. The real server runs the full schema.sql at startup.");

  lesson("Connect Python and protect staff access", "Distinguish identity from permission.",
    "The register calls GET /api for the current shop and POST /api to change it. Python verifies the password against a salted password hash and stores an expiring session. A cashier may take payments; an administrator may also refund and adjust inventory. Python checks the role before writing.",
    "server.py · change()",`if action == "checkout":
    return checkout(db, uid, data)
require(user["role"] == "admin", "Administrator access required.", 403)`, "python",
    "Use Staff → Add cashier. Sign out and sign in as that cashier. Confirm that only Register and Sales appear, then sign back in as the owner.",
    exercise("python","Decide which operations to allow","Return True for an admin, or for a cashier performing checkout. Unknown roles get no access.",
      `def allowed(role, action):
    return False

print(allowed("cashier", "checkout"))
print(allowed("cashier", "refund"))
print(allowed("admin", "refund"))
print(allowed("guest", "checkout"))`,
      `def allowed(role, action):
    return role == "admin" or (role == "cashier" and action == "checkout")

print(allowed("cashier", "checkout"))
print(allowed("cashier", "refund"))
print(allowed("admin", "refund"))
print(allowed("guest", "checkout"))`,
      "True\nFalse\nTrue\nFalse","Combine the two cashier conditions with and.", "Hiding a button helps the cashier navigate. The server enforces the permission."));

  lesson("Manage suppliers and products", "Link a barcode, unit price and reorder threshold to a supplier.",
    "One supplier may provide many items. Store its ID on the product instead of copying contact information into every row. Use ? placeholders for values supplied by a user. Archiving removes a product from sale while preserving its references.",
    "server.py · add a product", `db.execute(
    "INSERT INTO products(code,name,price,threshold,supplier) VALUES(?,?,?,?,?)",
    ("00123", "Chocolate", 295, 2, supplier_id)
)`, "python",
    "Create a supplier called Café Labs. Add Chocolate with barcode 00123, unit price $2.95 and alert threshold 2. Select Café Labs. Edit the name, archive the zero-stock item, then restore it. Check that its barcode is unchanged.");

  const stockTest = `\nfor delta in [8, -2, -9, -4]:
    if stock + delta >= 0:
        stock += delta
    print(stock, stock <= threshold)`;
  lesson("Record stock in and out", "Keep a history of every change and flag low stock.",
    "A delivery adds units. Damage removes them. Each movement records a signed quantity, the resulting balance, the operator and a reason. Reject any change that would bring stock below zero.",
    "server.py · move()",`balance = row["stock"] + delta
require(balance >= 0, "Insufficient stock")
db.execute("UPDATE products SET stock=? WHERE id=?", (balance, product))`, "python",
    "In Inventory record 8 Chocolate units received, then 2 damaged units out. Attempt to remove 9. Check that 6 remain and the failed edit created no movement.",
    exercise("python","Protect the balance","Accept only changes that leave stock at or above zero. After each attempt print the balance and whether it is at or below the threshold.",
      "stock = 0\nthreshold = 2\nfor delta in [8, -2, -9, -4]:\n    stock += delta\n    print(stock, False)",
      "stock = 0\nthreshold = 2"+stockTest,"8 False\n6 False\n6 False\n2 True",
      "Check stock + delta before updating stock.", "A rejected movement leaves the last valid balance untouched."));

  const lookupTest = `\nconst items = [{code:"00123", name:"Chocolate", active:true}, {code:"104", name:"Apple", active:false}];
for (const code of [" 00123 ", "123", "104"]) console.log(lookup(items, code)?.name || "Unknown");`;
  lesson("Scan barcodes into the cart", "Handle typed and scanned codes using the same form.",
    "A keyboard-mode scanner types the barcode and sends Enter. Stop the form from reloading the page, trim whitespace and find the matching active product. Use a Map keyed by product ID so the second scan increases quantity.",
    "app.js · scan handler",`form.addEventListener("submit", event => {
  event.preventDefault();
  const code = input.value.trim();
  const item = products.find(p => p.active && p.code === code);
  if (item) adjust(item.id, 1);
});`,"js",
    "Focus the Register search field. Type 00123 and press Enter twice, or scan the matching barcode twice with an Enter suffix. Confirm the cart shows quantity 2. Try 123 and check that it is rejected.",
    exercise("js","Preserve leading zeros","Return the first active product with a code matching the trimmed input. Return undefined if none match.",
      "function lookup(items, code) { return undefined; }"+lookupTest,
      "function lookup(items, code) { return items.find(p => p.active && p.code === code.trim()); }"+lookupTest,
      "Chocolate\nUnknown\nUnknown","Use find and compare strings directly.", "Converting a barcode to a number would discard its leading zeros."));

  const bill = `const subtotal = 590;\nconst percent = 10;\n`;
  const print = "\nconsole.log(discount, tax, subtotal - discount + tax);";
  lesson("Apply discounts and tax", "Keep the preview and receipt amounts consistent.",
    "Two chocolates cost 590 cents. A 10% discount saves 59 cents. The example shop charges 8% on the remaining 531 cents, giving 42 cents of tax and a $5.73 total. Real tax rules depend on the location.",
    "app.js and server.py · payment calculation",`discount = share(subtotal, percent, 100)
tax = share(subtotal - discount, TAX_PERCENT, 100)
total = subtotal - discount + tax`,"python",
    "On the two-item cart enter 10 for Discount. Compare the preview with $5.73. Enter $5 and try to complete the sale. The cart should remain open.",
    exercise("js","Calculate in cents","Use Math.round on the discount and again on tax. Tax is 8% of the discounted amount.",
      bill+"const discount = 0;\nconst tax = 0;"+print,
      bill+"const discount = Math.round(subtotal * percent / 100);\nconst tax = Math.round((subtotal - discount) * 0.08);"+print,
      "59 42 573","Subtract the discount before multiplying by 0.08.", "The server checks the catalogue price again when recording the sale."));

  lesson("Save and print the sale", "Keep payment, stock and receipt details together.",
    "A transaction is an all-or-nothing change. Python checks the original prices and tender, creates the receipt, saves each line and decreases stock. If any item is unavailable, SQLite rolls everything back. A request ID prevents the same submission from creating two receipts.",
    "server.py · transaction boundary",`with closing(connect(path)) as db, db:
    db.execute("BEGIN IMMEDIATE")
    result = checkout(db, uid, data)
# A successful exit commits. An exception rolls back.`, "python",
    "Take $10.00 for the $5.73 order. Check $4.27 change and print the receipt or save it as a PDF. Inventory should show 4 chocolates. Change the current price and reopen the old receipt under Sales. It should still say $2.95.");

  const refundPrint = `\nfirst = cumulative(573, 1, 2)
second = cumulative(573, 2, 2) - first
print(first, second, first + second)`;
  lesson("Return part of a sale", "Refund the exact amount paid and decide if an item can be resold.",
    "Dividing 573 cents equally leaves half a cent. Rounding each unit separately would pay out 574 cents. Round the cumulative amount for all units returned so far, then subtract the amount already refunded.",
    "server.py · refund()",`amount = (share(line["amount"], old + qty, line["qty"])
          - share(line["amount"], old, line["qty"]))`, "python",
    "As administrator open the receipt in Sales. Return one item with restocking selected and the other as damaged without restocking. Check the $2.87 and $2.86 refunds. Inventory should show 5 chocolates. Further returns should be unavailable.",
    exercise("python","Split an odd cent","Implement cumulative with integer division: add half the divisor before dividing the proportional amount. Round halves up.",
      "def cumulative(amount, returned, sold):\n    return 0\n"+refundPrint,
      "def cumulative(amount, returned, sold):\n    return (2 * amount * returned + sold) // (2 * sold)\n"+refundPrint,
      "287 286 573","Double the numerator and denominator to avoid fractions.", "The final refund uses exactly the cents left on the receipt."));

  lesson("Reconcile and back up the shop", "Compare daily cash flow with receipts and run the automatic checks.",
    "Reports use the dates of the actual payments and refunds. A return tomorrow affects tomorrow’s cash flow. The original sale remains in history. Compare money taken with cash given back and inspect the movement log separately.",
    "Terminal · run the test suite in business-pos", "python -B -m unittest -v", "text",
    "In Reports select today. If you made only the example sale, collected and refunded are both $5.73 and net cash is $0.00. Run the tests in a second terminal. Stop the server before copying shop.sqlite3 from the path printed at startup. Keep the copy private. Read README.md before adapting the register.");

  ZTC.project({id:"business-pos",title:"Build a Business POS",kicker:"Full-stack capstone · Local app",
    summary:"Connect a cashier screen to Python and SQLite. Manage staff, suppliers and stock, scan barcodes, take cash, handle returns and reconcile daily sales.",
    subjects:["html","css","js","python"],skills:["HTML & CSS","JavaScript","Python API","SQLite","Inventory control","Cash reconciliation"],
    level:"Intermediate",minutes:180,accent:"#215944",tint:"#e2f0e7",steps});
})();
