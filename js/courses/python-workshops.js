(() => {
  const add = (...args) => ZTC.workshop("python", ...args);
  add("Comprehensions, unpacking & sorting", "Turn a list of sales into a sorted report while preserving the input.",
    "Each row on a shopping slip has a fruit and a quantity. We want a list of the fruit names with at least two units sold, in alphabetical order. Start by imagining how you would read each row aloud.",
    `sales = [("pear", 3), ("plum", 1), ("apple", 2)]
names = [name for name, qty in sales if qty >= 2]
print(sorted(names))
print(sales[0])`,
    ["Each pair is a tuple. The loop unpacks the pair into name and qty. For the first row, name is pear and qty is 3. The condition passes, so the expression at the front contributes pear. Plum fails the condition. Apple passes.",
     "Sorted returns a new list containing apple then pear. The source still begins with the pear tuple. To understand a comprehension, expand it into an empty list, a for loop, an if statement and an append."],
    ["What does names contain before sorting?", "pear then apple", "apple then pear", "All three names", "The loop keeps the original order and removes plum."],
    "Choose a useful output shape",
    ["Use <code>{name: qty for name, qty in sales}</code> for a dictionary keyed by name. Duplicate names would overwrite earlier values. Use a loop and accumulate quantities when duplicates represent different sales.",
     "To sort whole rows by quantity use <code>sorted(sales, key=lambda row: row[1], reverse=True)</code>. The small anonymous function extracts a comparison key. Rows with equal keys keep their original relative order."],
    "The list method .sort() changes a list in place and returns None. Do not assign that return value to your report.",
    ["Double quantities of 2 or more and print the resulting list in increasing order.", "amounts = [4, 1, 2, 0, 3]\nprint(amounts)", "[4, 6, 8]", "amounts = [4, 1, 2, 0, 3]\nreport = [n * 2 for n in amounts if n >= 2]\nprint(sorted(report))"],
    ["Which call creates a sorted copy?", "sorted(values)", "values.sort()", "values.append(2)", "Sorted builds a new list from the supplied iterable."],
    ["What does [n * 2 for n in [1, 3] if n > 1] produce?", "[6]", "[2, 6]", "[3]", "Only 3 passes the filter and its doubled value is 6."]);

  add("Modules, packages & project setup", "Read imports, organize reusable functions and understand isolated Python environments.",
    "Packing 13 apples into boxes of 5 takes two full boxes and one partly filled box. Python already provides a function to round a number upward. A module is a collection of names that a program can import.",
    `import math

def boxes(apples, capacity):
    if capacity <= 0:
        raise ValueError("Capacity must be positive")
    return math.ceil(apples / capacity)

print(boxes(13, 5))`,
    ["Import makes the math module available under its own name. The dot selects ceil, which returns the smallest integer greater than or equal to its input. Thirteen divided by five is 2.6, so the answer is 3.",
     "The check prevents division by zero or by a negative capacity. For nonnegative whole quantities, integer arithmetic <code>(apples + capacity - 1) // capacity</code> also rounds the quotient upward without a floating-point calculation."],
    ["How many boxes hold exactly 15 apples at 5 per box?", "3", "4", "2", "Ceil leaves an exact integer unchanged."],
    "Move from the browser to a local project",
    ["With desktop Python installed, save the import and function in packing.py. In main.py in the same folder write <code>from packing import boxes</code> followed by a print call. Run <code>python main.py</code> from that folder. Use <code>if __name__ == '__main__':</code> to guard demonstration code that should run only when a file is started directly.",
     "A package groups related modules. For third-party dependencies, create a project environment with <code>python -m venv .venv</code>. In Windows PowerShell use <code>.\\.venv\\Scripts\\python.exe -m pip list</code>; on macOS or Linux use <code>.venv/bin/python -m pip list</code>. These are terminal commands. The browser lab has a subset of the standard library and needs no setup."],
    "Naming your own file math.py can interfere with imports. Choose a name describing your project and keep demonstrations separate from reusable definitions.",
    ["Import math and calculate the number of 6-apple boxes required for 20 apples.", "apples = 20\ncapacity = 6\nprint(apples // capacity)", "4", "import math\napples = 20\ncapacity = 6\nprint(math.ceil(apples / capacity))"],
    ["After import math, how do you round 2.2 upward?", "math.ceil(2.2)", "math.floor(2.2)", "int(2.2)", "Ceil rounds toward positive infinity."],
    ["Why give each Python project a virtual environment?", "To isolate installed dependencies", "To sort all imports", "To change the meaning of print", "Projects can require different versions of the same package."]);

  add("Classes in Python & instance state", "Translate a JavaScript class into Python and keep each customer’s items separate.",
    "Maya buys apples and Leo buys pears. Both orders share the same operations but need different lists. Python passes the receiving instance to an ordinary method as its first argument, conventionally called self.",
    `class Order:
    def __init__(self, owner):
        self.owner = owner
        self.items = []

    def add(self, fruit):
        self.items.append(fruit)

maya = Order("Maya")
leo = Order("Leo")
maya.add("apple")
print(len(maya.items), len(leo.items))`,
    ["Calling Order creates an instance and invokes its initializer. Indentation shows which methods belong to the class. Each call to __init__ evaluates [] again, creating a fresh list.",
     "The expression maya.add('apple') passes maya as self. The list on that instance gains an item. Leo’s separate list stays empty, so the output is 1 0. Unlike JavaScript’s new Order(), Python calls the class directly."],
    ["Which object is self during leo.add('pear')?", "leo", "maya", "The string pear", "Python binds the method to the instance on the left of the dot."],
    "Distinguish shared and personal data",
    ["A class attribute declared directly under class is useful for a shared constant such as <code>MAX_ITEMS = 12</code>. A mutable list placed there is shared by instances unless they override it. Put personal lists in the initializer instead.",
     "A subclass starts with <code>class GiftOrder(Order):</code>. If it defines its own initializer, call <code>super().__init__(owner)</code> to reuse the parent setup. Add a message attribute only when a gift order needs one."],
    "Inside a method, items and self.items are different names. Assigning a local variable alone will not update the order.",
    ["Give each basket a starting count in its initializer. Add one apple to the first basket only and print both counts.", "class Basket:\n    def __init__(self, n):\n        pass\n\na = Basket(2)\nb = Basket(4)\n# Update a and print both", "3 4", "class Basket:\n    def __init__(self, n):\n        self.count = n\n\na = Basket(2)\nb = Basket(4)\na.count += 1\nprint(a.count, b.count)"],
    ["Where should an independent list for every customer be created?", "On self inside __init__", "Once in the class body", "In a shared global", "The initializer creates a new list for each customer."],
    ["In order.add('pear'), what supplies self?", "order", "The fruit string", "The return value", "An instance method receives the object on which it was called."]);

  add("Iterators, generators & large reports", "Produce values on demand and understand why a stream can run out.",
    "A year's sales might contain millions of rows. If you only want a total, you can process each row once and keep a running sum. A generator lets a function provide one result at a time.",
    `def costs(quantities):
    for qty in quantities:
        if qty > 0:
            yield qty * 3

stream = costs([2, 0, 4])
print(next(stream))
print(sum(stream))
print(sum(stream))`,
    ["Calling costs creates a generator. Next starts it and pauses at the first yield, giving 6. The loop remembers its position. When sum asks for more, zero is skipped and four yields 12.",
     "The first sum sees only 12. The last sum sees nothing and returns 0. A generator is an iterator: each request advances it. Calling next on an exhausted iterator normally raises StopIteration; next(stream, 0) supplies a default."],
    ["What is the total if we sum a fresh costs([2, 0, 4])?", "18", "12", "6", "A fresh stream includes both 6 and 12."],
    "Know when to keep a list",
    ["A list is convenient when you need indexing, sorting or multiple passes. An iterator is useful for one pass over a large data source. Wrapping a generator in list collects all the values, which also uses memory for the whole result.",
     "A generator expression such as <code>sum(q * 3 for q in quantities if q > 0)</code> describes the same calculation compactly. Reading a desktop file with <code>for line in file:</code> also lets you work through a stream one line at a time."],
    "Return ends a generator. Yield hands a value to the caller and keeps the function ready to continue.",
    ["Yield only positive quantities, then print their sum. Try an empty list too.", "def valid(values):\n    for n in values:\n        yield n\n\nprint(sum(valid([2, -1, 4])))", "6", "def valid(values):\n    for n in values:\n        if n > 0:\n            yield n\n\nprint(sum(valid([2, -1, 4])))"],
    ["Which keyword suspends a generator with a value?", "yield", "return", "break", "Yield preserves local state until the next request."],
    ["What remains after fully consuming a generator once?", "No further values", "A reusable list", "The first item", "To repeat the sequence, create a fresh generator or keep the values in a collection."]);

  add("Project: import, validate & test sales", "Read text rows, recover from bad records and check an inventory report with assertions.",
    "The market sends one fruit name and one quantity per line. Some lines are damaged. We want totals for each fruit and a count of rejected rows. Work in memory first so you can test without creating files.",
    `def report(lines):
    totals = {}
    rejected = 0
    for line in lines:
        try:
            name, text = line.strip().split(",")
            name = name.strip().lower()
            qty = int(text)
            if not name or qty < 0:
                raise ValueError("Invalid sale")
        except ValueError:
            rejected += 1
            continue
        totals[name] = totals.get(name, 0) + qty
    return totals, rejected

data = ["Apple,2", "apple,3", "pear,two"]
counts, bad = report(data)
assert counts == {"apple": 5}
assert bad == 1
print(counts["apple"], bad)`,
    ["Strip removes outer whitespace. Split divides the line at a comma, and unpacking expects exactly two fields. Lower makes Apple and apple share a key. Int converts the quantity. Invalid text, wrong field counts or an explicit validation error reach except.",
     "Continue skips the update for a bad row. Get starts an unseen fruit at zero. The first row stores 2, the next changes it to 5 and the last adds one rejection. Each assert checks a prediction and raises AssertionError if it is false."],
    ["What happens to a line containing apple,-2?", "It increments rejected", "It removes two apples", "It ends all processing", "The explicit negative check raises ValueError, which is caught within the loop."],
    "Connect a file and plan tests",
    ["On desktop Python use <code>with open('sales.txt', encoding='utf-8') as file:</code> and indent <code>counts, bad = report(file)</code> underneath. With closes the file even if an exception occurs. Handle a missing file outside the loop. The browser exercise uses a list in its place.",
     "Check an empty list, a zero quantity, duplicate names, an empty name, an extra column and an invalid number. For actual CSV with quoted commas, use Python’s csv.reader on desktop. For a larger suite group cases with unittest. A useful test includes expected output and the reason the case matters."],
    "Assertions can be disabled in optimized Python. Use explicit checks for real input validation and reserve assertions for development tests.",
    ["Sum nonnegative whole quantities. Skip invalid strings and negatives. Check your function with an assertion before printing the total.", 'rows = ["2", "bad", "-3", "4"]\n# Write a total function', "6", `def total(rows):
    result = 0
    for text in rows:
        try:
            n = int(text)
        except ValueError:
            continue
        if n >= 0:
            result += n
    return result

rows = ["2", "bad", "-3", "4"]
assert total([]) == 0
assert total(rows) == 6
print(total(rows))`],
    ["Why put the conversion try block inside the loop?", "One damaged row need not stop later rows", "It sorts the file", "It automatically closes files", "Each row has its own chance to succeed."],
    ["Why use totals.get(name, 0) before adding a quantity?", "It supplies a starting value for an unseen fruit", "It clears existing totals", "It always returns zero", "Get returns the stored total when present and the default only when absent."]);
})();
