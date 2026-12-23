/* OOP: choosing objects deliberately and using three practical design patterns. */
(() => {
  const add = ZTC.workshop;

  const oop = ZTC_COURSES.find(course => course.id === "oop");
  oop.lateStart = oop.lessons.length;
  oop.lateHeading = "Design in practice";
  oop.outcomes.push("Decide when objects help and apply factory, strategy and observer patterns");
  oop.summary = "Organise bigger programs by bundling data and behavior into classes and objects — in JavaScript and Python — and learn when objects are the right tool.";
  oop.description += " The final design lessons show when plain functions are simpler, and how factory, strategy and observer patterns keep larger programs flexible.";
  oop.exam.minutes += 2;

  add("oop", "When to use OOP — and when not to", "Recognize when objects make a program clearer and when plain functions and data are simpler.",
    "A neighbour asks for a quick total of three prices. Building a PriceCalculator class with a constructor, a getter and an interface is more machinery than the job needs. OOP is a way to organize state and behaviour, not a rule that every noun in the problem deserves a class.",
    `const prices = [1.5, 2, 3];
const total = prices.reduce((sum, price) => sum + price, 0);
console.log(total.toFixed(2)); // 6.50`,
    ["For a single calculation on a list, a function is easy to read, easy to test and needs no setup. Passing the list in and getting a number back keeps the data and the calculation separate. There is no hidden state to remember between calls.",
     "OOP earns its place when several operations must keep shared state consistent. An inventory with stock and reserved counts is a good example: adding stock, reserving an item and completing a sale all change the same numbers, and the rule “available stock never goes negative” must hold after every operation. One class can own those numbers and expose methods that preserve the rule. Multiple baskets, each with its own contents, are another natural fit."],
    ["Which task is the best fit for a class?", "Tracking many baskets, each with its own items and total", "Adding three prices once", "Changing the text of a heading", "Reading one field from a JSON object", "Many independent instances with their own state and behaviour are what objects are designed for."],
    "Start simple, then refactor",
    ["Start with plain data and functions. Move to a class when you notice the same group of values being passed to several functions, when several operations must protect the same rule, or when several variants need to respond to the same method call. A class is a boundary around state and its rules; if there is no state and no rule, a function is usually enough.",
     "Signals that a class may help: many instances with separate state, invariants that must hold after every change, interchangeable behaviours behind one method name, and a concept that lives long enough to have an identity. Signals that it may not: a one-off transformation, a single instance used everywhere, data records with no behaviour, or a class that only holds fields with getters and setters. You can mix styles: classes for the domain state and pure functions for calculations such as totals, formatting and sorting.",
     "Watch for over-engineering: a class for every noun, deep inheritance trees, singletons that hide global state, and methods that exist only to expose private fields. Refactoring a small class into a function, or a tangle of flags into a class, is normal. Choose the model that makes the current program easiest to change."],
    "Creating a class for every noun (a Price class, a Quantity class, a BasketItemFactory) when plain numbers, objects and functions would be shorter and clearer.",
    ["The starter uses a class for a one-off sum. Replace it with a single function <code>totalPrice(prices)</code> that returns the sum, then print the result for 1.5, 2 and 3. The output should be 6.5.",
      `class PriceList {
  constructor(prices) {
    this.prices = prices;
  }
  total() {
    return this.prices.reduce((sum, price) => sum + price, 0);
  }
}
console.log(new PriceList([1.5, 2, 3]).total());`,
      "6.5",
      `function totalPrice(prices) {
  return prices.reduce((sum, price) => sum + price, 0);
}
console.log(totalPrice([1.5, 2, 3]));`],
    ["What is a strong sign that a class may be justified?", "Several operations must keep the same state consistent", "The program has only one calculation", "The data is a list of numbers", "A class helps when state and the rules protecting it belong together."],
    ["You need a one-off total from a JSON array. What is the simplest tool?", "A function that takes the array and returns the total", "A class with getters and setters", "A singleton object", "A pure function needs no instance and is easiest to test."]);

  add("oop", "Design patterns: factory, strategy & observer", "Use three small patterns — factory, strategy and observer — to keep object creation, interchangeable rules and notifications tidy.",
    "A checkout supports several fee rules and wants to notify email and a dashboard when an order completes. A growing if/elif chain for fees and direct calls to every notification service would make each new rule touch the checkout. Three common arrangements keep the pieces independent.",
    `class Checkout:
    def __init__(self, fee):
        self.fee = fee
    def total(self, price):
        return price + self.fee(price)

def standard(price):
    return 2.0
def free(price):
    return 0.0

def make_fee(kind):
    return {"standard": standard, "free": free}[kind]

class Notifier:
    def __init__(self):
        self.listeners = []
    def subscribe(self, fn):
        self.listeners.append(fn)
    def publish(self, event):
        for fn in self.listeners:
            fn(event)

shop = Checkout(make_fee("standard"))
print(shop.total(10))
alerts = Notifier()
alerts.subscribe(lambda event: print("Email:", event))
alerts.publish("order complete")`,
    ["<strong>Strategy:</strong> Checkout receives a fee function when it is created and calls it without knowing which rule it is. Swapping the rule means passing a different function, not editing Checkout. <strong>Factory:</strong> <code>make_fee</code> turns a name into the right function, so callers do not need a chain of if statements. The output is 12.0 and then the notification line.",
     "<strong>Observer:</strong> Notifier keeps a list of subscribers and calls each one when something happens. Checkout does not need to know about email, dashboards or future services; each service subscribes its own function. A <code>lambda</code> is simply a short anonymous function used here as a callback.",
     "Patterns are names for arrangements that already appear in code. They are not goals to force into a small program. Add one when the variation is real: a second fee rule, a second notification channel, a second way to create an object. For a single fixed rule, a plain function or one line of code is clearer."],
    ["What does <code>make_fee('free')(10)</code> return?", "0.0", "2.0", "10.0", "make_fee returns the free function, which returns 0.0 for any price."],
    "Patterns you will meet next",
    [
      { table: {
        headers: ["Pattern", "Problem it solves", "Shape in Python"],
        rows: [
          ["Factory", "Choose which object or function to create from a name or configuration", "A function that returns another function or object"],
          ["Strategy", "Swap one rule or algorithm without editing the code that uses it", "Pass a callable or an object with a method into the user"],
          ["Observer", "Notify many interested listeners when something happens", "A list of callbacks with subscribe and publish methods"],
          ["Adapter", "Make an existing class fit an interface the caller already expects", "A small wrapper class that translates method names"],
          ["Decorator", "Add behaviour around a function or object without changing it", "A function that returns a wrapper, or a class that wraps another"]
        ]
      } },
      "Two related habits make patterns work well. <strong>Dependency injection</strong> means passing collaborators in (as Checkout receives its fee) instead of creating them inside. That makes the class easy to test with a fake fee and easy to extend. An <strong>adapter</strong> is useful when a new payment provider uses different method names from the one your checkout expects.",
      "Keep the observer honest: provide an <code>unsubscribe</code> method, iterate over a copy of the listener list so a listener can remove itself during publish, and decide whether one failing listener should stop the others. If a listener raises an exception, the remaining listeners should normally still run. In larger programs these ideas appear in frameworks and libraries, but the core shapes are the small ones shown here."],
    "Using a global list of subscribers with no way to unsubscribe. Long-lived pages keep stale listeners alive, so one event triggers old handlers.",
    ["Checkout already receives a fee function. Complete the lambda so it applies a 10% discount, and print the discounted price for 20. The output should be 18.0.",
      `def checkout(price, discount):
    return price - discount(price)

print(checkout(20, lambda price: 0))`,
      "18.0",
      `def checkout(price, discount):
    return price - discount(price)

print(checkout(20, lambda price: price * 0.1))`, "python"],
    ["Which pattern lets a checkout accept a different fee rule without changing the Checkout class?", "Strategy", "Observer", "Factory", "Strategy passes the interchangeable rule in from outside."],
    ["A newsletter must notify both email and SMS when an order ships. Which pattern fits best?", "Observer", "Factory", "Strategy", "Observer keeps a list of subscribers and publishes one event to all of them."]);
})();
