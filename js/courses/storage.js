/* JavaScript: where data lives and how a page remembers it. */
(() => {
  const add = ZTC.workshop;

  const js = ZTC_COURSES.find(course => course.id === "js");
  js.lateStart = js.lessons.length;
  js.lateHeading = "Data & storage";
  js.outcomes.push("Choose where data should live and persist a small basket safely");
  js.summary = "Teach your pages to think: store values, make decisions, repeat work, write functions, respond to clicks and remember data.";
  js.description += " The final lessons explain how data storage works, from memory and cookies to server databases, and help you build a page that remembers a basket.";
  js.exam.minutes += 2;

  add("js", "How data storage works", "Explain where data lives, how it travels, and choose between memory, browser storage, cookies and a server database.",
    "A shopper adds two apples to a basket. If the page reloads, the count disappears. JavaScript variables live in memory only while the page or worker is running. To keep the data, the program must write it somewhere outside memory. Different places suit different jobs, and some of them live on a server rather than in the browser.",
    `// Browser storage keeps text for this site on this device.
localStorage.setItem("basket", JSON.stringify({ apples: 2 }));

const text = localStorage.getItem("basket");
const basket = text ? JSON.parse(text) : { apples: 0 };
console.log(basket.apples); // 2`,
    ["Memory is fastest and disappears on reload. <code>localStorage</code> keeps a string for each key, survives closing the tab and reopening the browser, and is available only to pages from the same origin — the same scheme, host and port. It is synchronous and usually around 5 MB. There is no automatic expiry, and the user can clear it.",
     "<code>sessionStorage</code> has the same API but is cleared when the tab closes. Cookies are tiny strings that the browser sends automatically with every HTTP request to that site; they can expire, and an <code>HttpOnly</code> cookie cannot be read by JavaScript. <code>IndexedDB</code> is an asynchronous in-browser database for larger structured data. A real shop keeps its orders in a server database, not in the browser."],
    ["A shopper saves a basket with localStorage on a laptop, then opens the same site on a phone. Is the basket there?", "No — localStorage belongs to that browser and device", "Yes, it syncs automatically", "Only if the phone has cookies enabled", "localStorage is not shared between devices. Syncing requires a server account or an explicit export."],
    "Choose the right storage",
    [
      { table: {
        headers: ["Where", "Lifetime", "Good for"],
        rows: [
          ["JavaScript variable", "Until the page or worker ends", "Temporary screen state and calculations"],
          ["<code>sessionStorage</code>", "Until the tab closes", "A multi-step form in one tab"],
          ["<code>localStorage</code>", "Until cleared by code or the user", "Small preferences and a basket draft"],
          ["Cookie", "Until its expiry date", "Session IDs, preferably <code>HttpOnly</code> and <code>Secure</code>"],
          ["<code>IndexedDB</code>", "Until cleared", "Larger offline records and files"],
          ["Server database", "Until deleted or expired", "Orders, accounts and stock shared by everyone"]
        ]
      } },
      "A browser does not talk to a database directly. The page sends an HTTP request to a server or API, which checks who is allowed to do what, validates the data and writes it to the database. The server then sends a response, often JSON, and the page updates the screen. Memory and localStorage can make the interface feel instant, but the server database is the source of truth for money, stock and accounts.",
      "Sensitive data needs extra care. Passwords are stored as slow hashes, never as plain text and never in localStorage. Payment details go through a payment provider rather than your own storage. Use HTTPS so data is encrypted in transit, collect only what you need, and remember that anything in localStorage or a readable cookie can be seen by scripts running on the page."
    ],
    "Storing a password or payment card in localStorage. Any script on the page, and anyone with access to the device, can read it.",
    ["The lab uses a Map as an in-memory stand-in for a storage API. Save <code>{ qty: 2 }</code> under <code>order</code> as JSON text, load it back and print the quantity plus one.",
      `const store = new Map();
// Save { qty: 2 } under "order" as JSON text, then load it and print qty + 1.`,
      "3",
      `const store = new Map();
store.set("order", JSON.stringify({ qty: 2 }));
const order = JSON.parse(store.get("order"));
console.log(order.qty + 1);`],
    ["Which browser storage is sent automatically to the server with every HTTP request?", "A cookie", "localStorage", "sessionStorage", "Cookies are attached to matching requests; the Web Storage APIs stay in the browser."],
    ["Where should a real shop keep its orders and stock?", "In a server database behind an API", "In localStorage on each shopper’s device", "In an HTML comment", "A server database is shared, validated, backed up and visible to every device."]);

  add("js", "Build a page that remembers", "Design a small storage layer with a version, validation and a fallback so a saved basket survives reloads and bad data.",
    "The stall page should restore the basket after a refresh. Saved data can be missing, written by an older version of the page, or edited into the wrong shape. A small storage layer keeps that mess away from the buttons and totals that use the basket.",
    `const KEY = "basket-v1";

function saveBasket(items) {
  localStorage.setItem(KEY, JSON.stringify({ version: 1, items }));
}

function loadBasket() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (saved?.version === 1 && Array.isArray(saved.items)) {
      return saved.items.filter(item => typeof item === "string");
    }
  } catch (error) {
    // Damaged JSON: fall back to an empty basket.
  }
  return [];
}

saveBasket(["apple", "pear"]);
console.log(loadBasket().join(", ")); // apple, pear`,
    ["Storage holds strings, so we serialize the basket with <code>JSON.stringify</code> and parse it on the way back. The version number tells future code which shape to expect. Without it, an old record with a different structure could be mistaken for the current one.",
     "Reading can fail in several ways: the key may be missing, the text may not be valid JSON, or the parsed value may have the wrong fields. The <code>try/catch</code> handles broken text, the version and array checks handle the wrong shape, and <code>filter</code> drops items that are not strings. The caller always receives an array, even on the first visit."],
    ["The saved text is <code>{broken</code>. What does the loader return?", "An empty array", "null", "A syntax error", "The catch handles the damaged JSON and the function falls back to an empty basket."],
    "Keep storage at the edges",
    ["Let one small module own the key name, the JSON format and the version. The rest of the page asks for <code>loadBasket()</code> and calls <code>saveBasket(items)</code>; it never touches <code>localStorage</code> directly. If the format changes, bump the version and migrate the old records in one place.",
     "Writes can fail too. <code>setItem</code> throws if the quota is full or storage is disabled, so wrap it in <code>try/catch</code>. Keep the basket in memory and tell the shopper that changes may not survive a refresh. Do not save on every keystroke; save when an item is added, removed or the quantity changes. A <code>window.addEventListener('storage', ...)</code> listener can keep two open tabs in sync.",
     "Test the awkward cases: no saved value, damaged JSON, an old version, an array containing a number, a full quota and a user who clears site data. For a real account, treat the server as the source of truth and use localStorage only as an offline draft. Never store passwords, tokens or personal secrets here."],
    "Calling <code>JSON.parse</code> on saved text without a <code>try/catch</code>. Missing data is easy to check, but malformed text throws and stops the script.",
    ["The store below already holds a basket with a bad item. Complete <code>loadBasket</code> so it returns only the string items, or an empty array when the saved value is missing or invalid.",
      `const store = new Map([["basket-v1", JSON.stringify({ version: 1, items: ["apple", "pear", 4] })]]);

function loadBasket(store) {
  // Read, validate and return only string items, or [] if anything is wrong.
}

console.log(loadBasket(store).join(" "));`,
      "apple pear",
      `const store = new Map([["basket-v1", JSON.stringify({ version: 1, items: ["apple", "pear", 4] })]]);

function loadBasket(store) {
  try {
    const saved = JSON.parse(store.get("basket-v1"));
    if (saved?.version === 1 && Array.isArray(saved.items)) {
      return saved.items.filter(item => typeof item === "string");
    }
  } catch (error) {
    // Ignore damaged JSON and fall through to the empty basket.
  }
  return [];
}

console.log(loadBasket(store).join(" "));`],
    ["Why include a version number in saved data?", "To detect an old format and migrate it safely", "To make JSON parse faster", "To encrypt the contents", "The version lets new code recognize which shape it is reading."],
    ["What should happen if <code>localStorage.setItem</code> throws a quota error?", "Keep working in memory and tell the user changes may not be saved", "Let the whole page stop", "Delete the user’s other website data", "A storage failure should not break the basket; degrade gracefully and be honest about persistence."]);
})();
