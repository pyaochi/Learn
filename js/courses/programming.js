(() => {
  const add = ZTC.workshop;
  add("js", "Scope, closures & independent state", "Predict which variable a function reads and keep separate totals for different customers.",
    "Two customers use the same checkout. A single total shared by everyone would mix their orders. We need the same instructions with a separate place to remember each customer’s count.",
    `function makeCounter(start) {
  let count = start;
  return function () {
    count += 1;
    return count;
  };
}
const a = makeCounter(2);
const b = makeCounter(0);
console.log(a(), a(), b());`,
    ["Read this in two passes. Calling makeCounter(2) creates count with value 2 and returns a function. The return hands back instructions; the plus-one line has not run yet.",
     "The first a() finds count in its surrounding scope and changes it to 3. The next reaches the same binding and returns 4. The call to b() uses a different binding initialized to 0 and returns 1. A function together with access to its surrounding bindings is a closure."],
    ["After this example, what does the next b() return?", "2", "5", "1", "The previous b() left its own count at 1."],
    "Look up names from the inside out",
    ["When reading a name, look in the current block, then the enclosing scopes. An inner let with the same name hides the outer one. This is called shadowing. Moving the count declaration inside the returned function would initialize it on every click.",
     "Try <code>const copy = a;</code>. Both names refer to the same function, so calling copy advances a’s counter. To get independent state you must call the factory again."],
    "Returning the result of calling the inner function immediately gives the caller a number. Return the function itself when the caller needs to use it later.",
    ["Move the total so it survives between calls. Each sale earns $2. Print the running totals after two sales.", `function till() {
  return function () {
    let total = 0;
    total += 2;
    return total;
  };
}
const sell = till();
console.log(sell(), sell());`, "2 4", `function till() {
  let total = 0;
  return function () {
    total += 2;
    return total;
  };
}
const sell = till();
console.log(sell(), sell());`],
    ["Where should state live to survive calls but stay private to each counter?", "Inside the factory, outside its returned function", "Inside each call to the returned function", "In one global variable", "Each factory invocation creates a new binding that its closure keeps using."],
    ["What does const other = counter do to a function already stored in counter?", "Shares the same function", "Calls it", "Creates fresh private state", "Assignment copies the reference. Parentheses invoke a function."]);

  add("js", "Array transformations & callbacks", "Filter orders, transform values and combine them into a single total.",
    "The till records quantities of 2, 0 and 3 apples. Empty orders should disappear. Apples cost $4 each. A callback is a function passed to another function so it can run once per item.",
    `const orders = [2, 0, 3];
const filled = orders.filter(q => q > 0);
const costs = filled.map(q => q * 4);
const total = costs.reduce((sum, cost) => sum + cost, 0);
console.log(total);`,
    ["Read <code>q =&gt; q &gt; 0</code> as “given a quantity, return whether it is positive.” Filter keeps the original items whose tests pass: [2, 3]. Map returns one transformed value per retained item: [8, 12].",
     "Reduce carries a running result. The final argument 0 is the starting sum. First 0 + 8 becomes 8, then 8 + 12 becomes 20. With no items it returns the starting value."],
    ["How many items are in orders after these steps?", "3", "2", "1", "These callbacks leave the original array unchanged."],
    "Pick a method by the question",
    ["Use <code>find</code> to get the first matching item, <code>some</code> to ask if any item passes and <code>every</code> to check all items. Find returns undefined when there is no match; test for that before reading a property.",
     "For records, <code>const { qty, price } = order;</code> extracts two fields. To change one field without replacing the original record, use <code>{ ...order, qty: 4 }</code>. This is a shallow copy: any nested objects are still shared."],
    "An arrow with braces needs an explicit return. The callback <code>q =&gt; { q * 4; }</code> produces undefined.",
    ["Keep orders of at least 2 apples and calculate the combined cost at $3 per apple.", "const orders = [1, 2, 4, 0];\nconsole.log(orders.length);", "18", "const orders = [1, 2, 4, 0];\nconst costs = orders.filter(q => q >= 2).map(q => q * 3);\nconsole.log(costs.reduce((sum, cost) => sum + cost, 0));"],
    ["Which method keeps only orders matching a condition?", "filter", "map", "reduce with addition", "Filter selects a subset of the original items."],
    ["What is [2, 3].map(x =&gt; x + 1) followed by summing the results?", "7", "5", "6", "Mapping produces 3 and 4, which sum to 7."]);

  add("js", "JSON, storage & error handling", "Convert a saved basket into usable data and recover from missing or damaged records.",
    "A browser can store a shopping basket as text between visits. Your program needs an object to calculate with. JSON is a text format for values such as arrays, objects, numbers, booleans, strings and null.",
    `function readCount(text) {
  try {
    const basket = JSON.parse(text);
    if (Number.isInteger(basket?.count) && basket.count >= 0) {
      return basket.count;
    }
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
  }
  return 0;
}
console.log(readCount('{"count":2}'), readCount('oops'));`,
    ["The outer single quotes delimit a JavaScript string. The double quotes inside it belong to JSON. Parse turns the first string into an object. Optional chaining, written ?. here, safely yields undefined if basket is null.",
     "Parsing oops throws a SyntaxError, so control jumps to catch. We handle this expected problem and fall through to the default 0. Unexpected errors are thrown again so programming mistakes stay visible."],
    ["What does readCount('{\"count\":\"2\"}') return?", "0", "2", "A string", "The JSON is valid but the field is text, so Number.isInteger fails."],
    "Keep storage separate from conversion",
    ["On a regular webpage, <code>localStorage.setItem('basket', JSON.stringify({ count: 2 }))</code> writes text. Later, <code>localStorage.getItem('basket')</code> returns the string or null. The console exercises run in a worker, so practise with a text variable here.",
     "Store small preferences, never sensitive secrets. Storage can be disabled or full. Keep the current basket in memory if saving fails, and tell the shopper that a refresh may lose changes. Test missing, malformed and valid-but-unexpected inputs separately."],
    "JSON requires double-quoted keys and disallows trailing commas. Parsing successfully only confirms that the text obeys the format.",
    ["Read the price field. Return 0 when the text cannot be parsed or the price is not a number.", `function price(text) {
  return JSON.parse(text).price;
}
console.log(price('{"price":3}'), price('broken'));`, "3 0", `function price(text) {
  try {
    const value = JSON.parse(text)?.price;
    return Number.isFinite(value) ? value : 0;
  } catch (error) {
    if (error instanceof SyntaxError) return 0;
    throw error;
  }
}
console.log(price('{"price":3}'), price('broken'));`],
    ["Which method converts an object to JSON text?", "JSON.stringify", "JSON.parse", "Number.isInteger", "Stringify writes text; parse reads it."],
    ["What else must you check after parsing a saved basket?", "The expected fields and their types", "Whether its keys are alphabetized", "Whether the text used spaces", "Valid JSON can still describe the wrong kind of record."]);

  add("js", "Promises, async functions & requests", "Wait for a result, handle failure and distinguish a response from its data.",
    "Imagine asking a supplier for stock. You receive a promise to reply later. While you wait, the checkout can continue working. A JavaScript Promise starts pending and settles by fulfilling with a value or rejecting with a reason.",
    `async function supplier() {
  return { apples: 6 };
}
async function showStock() {
  console.log("Checking");
  const stock = await supplier();
  console.log(stock.apples);
}
const pending = showStock();
console.log("Shop open");
await pending;`,
    ["Calling showStock runs immediately as far as its first await. It prints Checking and returns a promise. The caller can therefore print Shop open before the continuation prints 6.",
     "An async function always returns a promise. Await pauses just the surrounding async work until the promise settles. At the top of this editor your code runs inside an async function, so the last await keeps the runner listening."],
    ["Which line prints second?", "Shop open", "Checking", "6", "The awaited continuation runs after the current synchronous statements."],
    "From a local supplier to a web API",
    ["A real page might use <code>const response = await fetch('/stock.json');</code>. Check <code>response.ok</code> first: even a 404 can fulfil the fetch promise. Then <code>const stock = await response.json();</code> reads and parses the body. Each step can fail for different reasons.",
     "Put the awaited steps inside try. In catch, show an understandable error. Use finally to remove a loading indicator on either path. For independent requests Promise.all waits for all results and rejects when one rejects. Our practice supplier stays offline."],
    "Without await you may be trying to read apples from a promise. A try block also cannot catch a later rejection from an unawaited promise just because it started there.",
    ["Await the supplier and print its quantity. Catch a failed request and print Unavailable. Test both cases in order.", `async function stock(open) {
  if (!open) throw new Error("Closed");
  return 4;
}
// Try true, then false`, "4\nUnavailable", `async function stock(open) {
  if (!open) throw new Error("Closed");
  return 4;
}
for (const open of [true, false]) {
  try { console.log(await stock(open)); }
  catch (error) { console.log("Unavailable"); }
}`],
    ["Which block runs after either success or a caught error?", "finally", "catch only", "An if that checks success", "Finally is designed for cleanup on either path."],
    ["A fetch request returns HTTP 404. What should you inspect?", "response.ok or response.status", "Only whether fetch rejected", "The array length", "HTTP error responses can still fulfil the fetch promise."]);

  add("js", "Project: modular checkout & tests", "Separate calculation from display and test an order before connecting it to a page.",
    "The fruit stand offers free delivery at $10. Below that, a nonempty order costs $2 extra. An empty basket costs nothing. Write these rules once so a webpage and a receipt can share the same calculation.",
    `function due(subtotal) {
  if (subtotal === 0) return 0;
  return subtotal >= 10 ? subtotal : subtotal + 2;
}
for (const [amount, expected] of [[0, 0], [9, 11], [10, 10]]) {
  if (due(amount) !== expected) throw new Error("Check " + amount);
}
console.log("Checks passed");`,
    ["The early return handles the special case before the delivery rule. A conditional expression uses the pattern condition ? valueIfTrue : valueIfFalse. At exactly 10 the first branch wins.",
     "Each test case pairs an input with an independently calculated answer. The loop unpacks the pair and throws on a mismatch. Change >= to > and notice which test exposes the error."],
    ["Which case detects a mistaken strict greater-than comparison?", "10", "9", "0", "Only equality changes between > and >=."],
    "Connect the parts of a larger app",
    ["In a multi-file project, put <code>export function due(...) { ... }</code> in pricing.js and <code>import { due } from './pricing.js';</code> in main.js. Load main.js with a script whose type is module, served over HTTP. In this single-file lab keep both parts together.",
     "A submit handler can call preventDefault, read the field, validate it, call due and display the result using textContent. Separating the calculation lets you test it without the DOM. For actual money use integer cents and decide where rounding happens."],
    "Number('') gives zero. Check for a blank string before conversion, then reject non-finite, negative and fractional quantities.",
    ["Write a checkout for apples costing $2 each with the same delivery rules. Print totals for 0, 4 and 5 apples.", "function checkout(qty) {\n  return qty * 2;\n}\nconsole.log(checkout(0), checkout(4), checkout(5));", "0 10 10", "function checkout(qty) {\n  const amount = qty * 2;\n  if (amount === 0) return 0;\n  return amount >= 10 ? amount : amount + 2;\n}\nconsole.log(checkout(0), checkout(4), checkout(5));"],
    ["Why keep pricing independent of the DOM?", "It can be tested with plain inputs", "It prevents all invalid orders", "It removes the need for tests", "A calculation with explicit inputs and outputs can be run by itself."],
    ["Which cases best test a discount beginning at 5 apples?", "4, 5 and 6", "1, 2 and 3", "8, 9 and 10", "Check below, at and above the boundary."]);

  add("oop", "Identity, references & copies", "Tell apart two equal-looking baskets and two names for the same basket.",
    "Maya shares an order with Leo. If Leo adds a pear, should Maya see it? That depends on whether they have one shared basket or independent copies.",
    `const original = { items: ["apple"] };
const shared = original;
const copy = { ...original };
shared.items.push("pear");
console.log(original === shared);
console.log(original === copy);
console.log(copy.items.length);`,
    ["Draw one box for the original object and another for the array inside it. Both original and shared point to the same outer box. Strict equality is true for those references.",
     "Spread creates a different outer box. Its items property still points to the same inner array. Pushing a pear therefore changes what all three names can see. The output is true, false, then 2."],
    ["What is original.items === copy.items here?", "true", "false", "undefined", "A shallow copy kept the inner reference."],
    "Define who owns a collection",
    ["If a class promises to protect its list, copy the input array in the constructor. Return another copy from a getter. Otherwise someone can mutate the list without using your validated methods.",
     "For a list of strings, <code>[...items]</code> is sufficient. For a list of objects, consider copying each record too. For structured data, structuredClone can copy many nested values, but it does not reproduce every class’s methods and private state."],
    "Const prevents reassignment of a binding. It still permits changes to the referenced object.",
    ["Make a separate list for Leo. Adding a pear should leave Maya with one item.", 'const maya = ["apple"];\nconst leo = maya;\nleo.push("pear");\nconsole.log(maya.length, leo.length);', "1 2", 'const maya = ["apple"];\nconst leo = [...maya];\nleo.push("pear");\nconsole.log(maya.length, leo.length);'],
    ["Which creates a separate array for a list of strings?", "[...items]", "const other = items", "items.push('pear')", "Array spread copies the elements into a new array."],
    ["Two separately created objects have identical fields. Does === consider them equal?", "No, they have distinct identities", "Always", "Only for numeric fields", "Object equality compares references."]);

  add("oop", "Composition & delegated work", "Build a checkout from cooperating objects instead of duplicating subclasses.",
    "Some customers pay a flat delivery fee. Others collect for free. Creating a separate basket subclass for each shipping rule would mix decisions about delivery with decisions about what the basket holds.",
    `class Pickup {
  fee() { return 0; }
}
class Courier {
  fee() { return 3; }
}
class Checkout {
  constructor(delivery) { this.delivery = delivery; }
  total(amount) { return amount + this.delivery.fee(); }
}
const till = new Checkout(new Courier());
console.log(till.total(6));`,
    ["The checkout has a delivery object. That relationship is composition. Passing the collaborator into the constructor is dependency injection: the caller chooses which helper to provide.",
     "Calling total(6) delegates the fee calculation to Courier. It returns 3, so the total is 9. Passing a Pickup instead changes the result to 6 without editing Checkout."],
    ["Which object decides the delivery charge?", "The supplied delivery object", "The numeric amount", "The console", "Checkout asks its delivery collaborator for a fee."],
    "Agree on a contract",
    ["The shared contract here is a method named fee that takes no arguments and returns a number in the same currency as amount. JavaScript can use any object that meets that expectation, including a simple object literal.",
     "Use inheritance when a subtype can stand in for the parent wherever it is expected. Use composition for behaviour you want to swap independently. A checkout can use a delivery service, but a checkout is not itself a delivery service."],
    "A method returning the string '3' can make 6 + '3' produce '63'. A method name alone does not specify its whole contract.",
    ["Keep Checkout unchanged. Provide a helper with a $2 delivery fee, then print the total for a $5 order.", "class Checkout {\n  constructor(service) { this.service = service; }\n  total(n) { return n + this.service.fee(); }\n}\n// Supply your service", "7", "class Checkout {\n  constructor(service) { this.service = service; }\n  total(n) { return n + this.service.fee(); }\n}\nconst local = { fee() { return 2; } };\nconsole.log(new Checkout(local).total(5));"],
    ["How can we swap delivery rules without changing Checkout?", "Supply another object with fee()", "Rename total", "Duplicate the order", "The checkout depends on the shared fee contract."],
    ["Which relationship suggests composition?", "An order has a payment service", "An apple is a fruit", "A courier is a delivery option", "A service can be supplied as a collaborator."]);

  add("oop", "Class methods, getters & invariants", "Keep an object valid through construction and later changes.",
    "A basket may hold zero apples but never a negative or fractional count. A condition that must stay true for every valid instance is called an invariant. Check all paths that can change the count.",
    `class Basket {
  #count;
  constructor(n) { this.count = n; }
  get count() { return this.#count; }
  set count(n) {
    if (!Number.isInteger(n) || n < 0) throw new RangeError("Invalid count");
    this.#count = n;
  }
  static empty() { return new Basket(0); }
}
const b = Basket.empty();
b.count = 2;
console.log(b.count);`,
    ["Static empty belongs to Basket itself. It creates an instance with zero apples. The constructor assigns through the setter, applying exactly the same validation used later.",
     "Reading b.count calls the getter without parentheses. Assigning to it runs the setter. The private field stores the actual value. Invalid changes throw before any write takes place."],
    ["If b.count = -1 throws and the caller catches it, what remains?", "2", "-1", "undefined", "Validation stopped the write."],
    "Model the operation a user is allowed to perform",
    ["If a checkout should only remove stock through a recorded sale, expose a sell(n) method and a read-only getter. A general setter may grant too much control. Method names can express business rules more clearly than raw assignment.",
     "A static method is useful for a named creation path, such as Basket.fromOrder. An instance method is appropriate when the result depends on a particular basket’s contents."],
    "Inside set count, assigning this.count calls the setter recursively. Write to a distinct field such as this.#count.",
    ["Add a getter named full that reports whether the basket holds at least 5 apples. Read it for baskets of size 4 and 5.", "class Basket {\n  constructor(n) { this.n = n; }\n}\nconsole.log(new Basket(4).full, new Basket(5).full);", "false true", "class Basket {\n  constructor(n) { this.n = n; }\n  get full() { return this.n >= 5; }\n}\nconsole.log(new Basket(4).full, new Basket(5).full);"],
    ["How do you read a getter called full?", "basket.full", "basket.full()", "new full()", "A getter uses property access syntax."],
    ["Where should a static named constructor empty be called?", "Basket.empty()", "basket.empty() on an instance", "basket.#empty", "Static methods belong to the class."]);

  add("oop", "Prototypes, binding & callbacks", "Explain how instances find methods and preserve the correct receiver in a callback.",
    "A basket method works when called directly, then fails after being passed to another function. The missing piece is which object the method receives as this.",
    `class Basket {
  constructor(n) { this.n = n; }
  describe() { return this.n + " apples"; }
}
const a = new Basket(2);
const b = new Basket(4);
console.log(a.describe === b.describe);
const label = a.describe.bind(a);
console.log(label());`,
    ["Each instance stores its own n. The describe method is shared through Basket.prototype. When the browser cannot find describe directly on a, it searches the prototype. The comparison prints true.",
     "Calling a.describe() supplies a as this. Saving just a.describe in a variable loses that call-site information. Bind creates a new function that remembers the receiver. The second line prints 2 apples."],
    ["What does b.describe() return?", "4 apples", "2 apples", "true", "A shared method reads state from the receiving instance."],
    "Pass behaviour safely",
    ["For a browser button, <code>button.addEventListener('click', () =&gt; a.describe())</code> wraps a method call in an arrow. The call still has a on the left of the dot. An arrow captures its enclosing this, so it behaves differently from an ordinary method.",
     "If you need to remove a listener later, store the bound function once. Repeating bind creates another function. You must pass the same function reference to removeEventListener."],
    "Calling a.describe() while registering the listener passes its result immediately. A callback must be a function to run later.",
    ["Bind the method so the detached callback can read its basket.", "class Basket { count() { return this.n; } }\nconst b = new Basket();\nb.n = 3;\nconst read = b.count;\nconsole.log(read());", "3", "class Basket { count() { return this.n; } }\nconst b = new Basket();\nb.n = 3;\nconst read = b.count.bind(b);\nconsole.log(read());"],
    ["Where are ordinary class instance methods normally shared?", "On the class prototype", "In a separate copy per call", "On the console", "Instances delegate method lookup to their prototype."],
    ["What does method.bind(basket) return?", "A function with basket as receiver", "The method’s immediate result", "A new basket", "Bind prepares a future call with a chosen this value."]);

  add("oop", "Project: inventory with automated tests", "Design a stock object and verify that failed sales leave its state intact.",
    "The shop has two apples. Two customers each request two. The second order must fail without making inventory negative. Plan the public operations and failure behaviour before writing fields.",
    `class Stock {
  #left = 2;
  get left() { return this.#left; }
  sell(n) {
    if (!Number.isInteger(n) || n <= 0 || n > this.#left) return false;
    this.#left -= n;
    return true;
  }
}
const box = new Stock();
console.log(box.sell(2), box.sell(2), box.left);`,
    ["The public contract says that a successful sale returns true and removes exactly n items. Failure returns false and makes no change. A read-only getter lets a receipt show what remains.",
     "The first call accepts 2 and reduces stock to zero. The second rejects 2 before subtraction. The output is true false 0. A test should check both the return value and the stock left behind."],
    ["What should sell(0) do on a fresh box?", "Return false and keep 2", "Return true and keep 2", "Throw away both apples", "This contract accepts only positive whole quantities."],
    "Arrange, act, assert",
    ["Arrange a fresh object, act by calling one operation, then assert the expected result. For example <code>if (box.left !== 0) throw new Error('Unexpected stock');</code>. Start independent tests with fresh instances so a previous sale cannot change the next test.",
     "Build a small test table: a normal sale of 1, exact stock 2, too many 3, zero, negative and fractional quantities. Keep receipt formatting in a different object so changes to wording cannot affect sales."],
    "Checking only the successful path misses partial updates. Validate the whole request before changing any field.",
    ["Implement sell for a box of 5. Accept a sale of 3, reject another 3, and report the remaining quantity.", "class Stock {\n  left = 5;\n  sell(n) { /* implement */ }\n}\nconst s = new Stock();\nconsole.log(s.sell(3), s.sell(3), s.left);", "true false 2", "class Stock {\n  #left = 5;\n  get left() { return this.#left; }\n  sell(n) {\n    if (!Number.isInteger(n) || n <= 0 || n > this.#left) return false;\n    this.#left -= n;\n    return true;\n  }\n}\nconst s = new Stock();\nconsole.log(s.sell(3), s.sell(3), s.left);"],
    ["What must a rejected sale preserve?", "The original stock", "A negative balance", "The requested quantity as the new stock", "A rejected request should have no effect on inventory."],
    ["Why create a fresh Stock for each independent test?", "To avoid carrying changes between tests", "To disable validation", "To share the previous balance", "Each test should begin from a known state."]);
})();
