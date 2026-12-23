# Oak Counter · Business POS

Local cash register for the Zero to Code full-stack capstone. Python 3.10+ with SQLite and a modern browser are sufficient. No packages or online services are required.

## Start

1. Extract the whole archive before running it. On Windows double-click **Start POS.cmd**. Alternatively, in this folder run `python server.py --open` (`python3` on some systems).
2. Keep the terminal open and use **http://127.0.0.1:8777/**. The HTML file needs the Python server. If the port is busy, run `python server.py --port 8780 --open`.
3. Create the first administrator. Keep the credentials safe; there is no password recovery. Leave sample data checked for the lessons. Use fictitious information.
4. Sign out after use. Press Ctrl+C in the terminal to stop. Launch again to reopen the same shop. Sessions expire after eight hours or on restart.

## Try a shift

- **Suppliers:** record contact details. **Inventory:** add a product, then choose Stock in/out and enter a delivery reference. The reorder threshold includes equality. Archive zero-stock products to remove them from sale without losing old receipts. Restore to sell again. Reassign linked products before archiving a supplier.
- **Staff:** create a cashier. Cashiers can apply discounts, sell and view all receipts. Only the owner manages staff, stock, products, reports and refunds.
- **Register:** focus the scan field. Use a keyboard-mode USB or Bluetooth scanner with an Enter suffix, or type `101` and press Enter. Codes are strings, including leading zeros. Accept whole percentage discounts and cash in USD. The example uses 8% tax after discount. Change `TAX_PERCENT` in `server.py` and restart to change the example policy.
- **Sales:** search by receipt, date, product or cashier. Print through the browser or save to PDF. Return a line in part or in full. Untick restocking for damaged goods. Give back the displayed amount manually. For returns of archived products, restore the product to make returned units available.
- **Reports:** select inclusive local dates. Net cash is sales including tax less refunds issued during the period. This excludes opening float and other drawer activity.

## Code and data

`index.html` and `style.css` define the shell. `app.js` renders the screens, captures events and calls `/api`. `server.py` handles access and transactions. `schema.sql` creates the SQLite tables. Run `python -B -m unittest -v` here to test against fresh temporary databases.

The default database is `%LOCALAPPDATA%\ZeroToCode\BusinessPOS\shop.sqlite3` on Windows or `~/ZeroToCode/BusinessPOS/shop.sqlite3` elsewhere. The terminal shows the exact path. Stop the server before copying the file for backup. To practise with another database run `python server.py --db practice.sqlite3 --open` in a private directory using the script's full path if necessary. Keep databases and backups outside publicly served folders and source archives. Resetting course progress leaves shop data intact.

This is a local teaching app for one trusted computer. Do not expose the development server to a network. Use one active operator per browser profile. The interface loads shop history into memory; refresh to see another session's changes. No card processing, fiscal certification, automated cash drawer, production identity management, encrypted database or off-site backup is provided. Review local tax, privacy and receipt requirements before any business deployment.
