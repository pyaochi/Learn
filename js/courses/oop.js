(function () {
  const code = ZTC.code;

  ZTC_COURSES.push({
    id: "oop",
    order: 4,
    title: "Object-Oriented Programming",
    shortName: "OOP",
    icon: "OOP",
    accent: "#6b4e8a",
    tint: "#e9dff0",
    level: "Intermediate",
    kicker: "Design · Course 04",
    summary: "Organise bigger programs by bundling data and behavior into classes and objects — in JavaScript and Python.",
    description: "Object-oriented programming is a way of thinking about programs as a team of objects that each hold their own data and know how to behave. Starting from a simple Basket class, you will learn constructors, methods, encapsulation, inheritance and polymorphism. Examples are shown in JavaScript and Python so the ideas stick.",
    outcomes: [
      "Explain the difference between a class and an object",
      "Write classes with constructors, properties and methods",
      "Protect an object's state with encapsulation",
      "Reuse and specialise classes through inheritance",
      "Recognise polymorphism and abstraction in real code"
    ],
    lessons: [
      {
        id: "oop-1",
        title: "Why object-oriented programming?",
        summary: "Discover why bundling data together with the actions that use it makes bigger programs easier to manage.",
        minutes: 6,
        goal: "Explain what a class and an object are, and why OOP helps organise a growing program.",
        sections: [
          {
            title: "When separate pieces start to scatter",
            blocks: [
              { p: "Imagine software for Maya's apple stand. You need to track each basket's owner, how many apples it holds, and its capacity. You also need actions: add an apple, take an apple, describe the basket." },
              { p: "With only separate variables and functions, the data and the rules that protect it live in different places. Every function must receive the right pieces, and anyone can change a count to an impossible value like <code>-5</code>." },
              { p: "<strong>Object-oriented programming (OOP)</strong> solves this by keeping related data and behavior together. Each basket becomes an <strong>object</strong>: a small package with its own values and its own actions." },
              {
                quiz: {
                  id: "oop-1-m1",
                  question: "What does OOP bundle together inside an object?",
                  options: ["Only numbers", "Data (state) and the behavior (methods) that works with it", "HTML and CSS files", "Only functions, with no data"],
                  answer: 1,
                  explain: "An object holds its own data (properties) and behavior (methods). Keeping them together keeps the rules close to the values they protect."
                }
              }
            ]
          },
          {
            title: "Blueprint and real basket",
            blocks: [
              { p: "A <strong>class</strong> is a blueprint. It says which properties every basket has and what methods it can perform. An <strong>object</strong> (also called an <strong>instance</strong>) is one real basket built from that blueprint." },
              { p: "The blueprint is not the basket. A class <code>Basket</code> can describe millions of baskets; each object has its own apple count and owner. Making an object from a class is called <strong>instantiation</strong>." },
              { code: code("class Basket {", "  constructor(apples) {", "    this.apples = apples;", "  }", "", "  addApple() {", "    this.apples += 1;", "  }", "}", "", "const mayaBasket = new Basket(2);", "mayaBasket.addApple();", "", "console.log(mayaBasket.apples); // 3"), lang: "js", caption: "A class is the blueprint; mayaBasket is one real object" },
              {
                quiz: {
                  id: "oop-1-m2",
                  question: "Which of these best describes the relationship between a class and an object?",
                  options: ["They are two names for the same thing", "A class is a blueprint; an object is a real instance built from it", "An object is a blueprint; a class is a real instance", "A class can only ever create one object"],
                  answer: 1,
                  explain: "The class defines the shape and behavior. Each object is an independent instance created from that class, with its own property values."
                }
              }
            ]
          },
          {
            title: "Four ideas you will meet",
            blocks: [
              { p: "OOP is often described with four pillars. You do not need to master them yet — here is the plain-English version so the names feel familiar as you go." },
              {
                table: {
                  headers: ["Pillar", "Plain-English meaning"],
                  rows: [
                    ["<strong>Encapsulation</strong>", "Keep an object's data safe and let it be changed only through controlled methods"],
                    ["<strong>Inheritance</strong>", "Build a specialised class from a more general one, reusing what already works"],
                    ["<strong>Polymorphism</strong>", "Use the same method call on different objects and let each respond in its own way"],
                    ["<strong>Abstraction</strong>", "Offer a simple action like “checkout” while hiding the complicated steps inside"]
                  ]
                }
              },
              {
                note: {
                  kind: "info",
                  title: "OOP is a tool, not a rule",
                  html: "Small scripts are often clearer with plain variables and functions. Reach for classes when you have several similar things with their own state and behavior. We will practise both ways of thinking."
                }
              }
            ]
          }
        ],
        playground: {
          mode: "js",
          title: "Your first object",
          task: "The <code>Basket</code> class is ready. Create an object with <code>new Basket(2)</code>, then print the result of its <code>describe()</code> method. The goal output is <code>Basket: 2 apples</code>.",
          js: code("class Basket {", "  constructor(apples) {", "    this.apples = apples;", "  }", "  describe() {", "    return `Basket: ${this.apples} apples`;", "  }", "}", "", "// Create an object and print its description below", ""),
          expected: "Basket: 2 apples"
        },
        check: {
          question: "Which of these is an object (an instance), rather than a class?",
          options: ["The blueprint for a basket", "Maya's actual basket holding 2 apples", "The word <code>class</code>", "The idea of a basket"],
          answer: 1,
          explain: "Maya's actual basket is one real thing built from the blueprint, so it is an object. The blueprint is the class."
        }
      },

      {
        id: "oop-2",
        title: "Classes & objects",
        summary: "Write a class, build objects with new, and see how each object keeps its own data.",
        minutes: 7,
        goal: "Define a class with a constructor and create independent objects from it with new.",
        sections: [
          {
            title: "Defining a class",
            blocks: [
              { p: "In JavaScript, a class starts with the keyword <code>class</code> followed by a name (written with a capital letter by convention) and curly braces. Inside it, the special <code>constructor</code> method runs whenever a new object is created." },
              { code: code("class Basket {", "  constructor(apples) {", "    this.apples = apples;", "  }", "}", "", "const basket = new Basket(2);", "console.log(basket.apples); // 2"), lang: "js", caption: "A class with one property", result: "2" },
              { p: "Inside the constructor, <code>this</code> means “this new object being built”. So <code>this.apples = apples</code> creates an <code>apples</code> property on the object and gives it the value passed to <code>new Basket(2)</code>." },
              {
                quiz: {
                  id: "oop-2-m1",
                  question: "What does the <code>new</code> keyword do in <code>new Basket(2)</code>?",
                  options: ["Renames the class", "Creates a fresh object, runs the constructor on it, and returns the object", "Deletes the old basket", "Prints the basket to the console"],
                  answer: 1,
                  explain: "<code>new</code> creates a brand-new object, sets up its link to the class, runs the constructor with your arguments, and returns that object."
                }
              }
            ]
          },
          {
            title: "Every object is independent",
            blocks: [
              { p: "Each call to <code>new Basket(...)</code> creates a separate object with its own properties. Changing one basket's apple count has no effect on another basket." },
              { code: code("class Basket {", "  constructor(owner, apples) {", "    this.owner = owner;", "    this.apples = apples;", "  }", "}", "", 'const mayas = new Basket("Maya", 2);', 'const leos = new Basket("Leo", 5);', "", "mayas.apples += 1;", "", 'console.log(mayas.owner, mayas.apples); // Maya 3', 'console.log(leos.owner, leos.apples);  // Leo 5', "console.log(mayas instanceof Basket);   // true"), lang: "js", caption: "Two objects from one class, with separate state", result: "Maya 3\nLeo 5\ntrue" },
              { p: "The <code>instanceof</code> operator checks whether an object was created from a given class. <code>mayas instanceof Basket</code> is <code>true</code>; the object's properties are read with dot notation." },
              {
                quiz: {
                  id: "oop-2-m2",
                  question: "After the code above runs, how many apples does <code>leos</code> have?",
                  options: ["2", "3", "5", "8"],
                  answer: 2,
                  explain: "The two objects are independent. Changing <code>mayas.apples</code> does not touch <code>leos.apples</code>, which stays 5."
                }
              }
            ]
          },
          {
            title: "The same idea in Python",
            blocks: [
              { p: "You have seen Python mentioned throughout the course — now meet its class syntax. The ideas are identical, only the spelling changes: JavaScript's <code>constructor</code> becomes <code>__init__</code>, and Python writes <code>self</code> explicitly where JavaScript writes <code>this</code>." },
              { code: code("class Basket:", "    def __init__(self, apples):", "        self.apples = apples", "", "basket = Basket(2)", "print(basket.apples)  # 2"), lang: "python", caption: "The same Basket class in Python", result: "2" },
              {
                table: {
                  headers: ["Job", "JavaScript", "Python"],
                  rows: [
                    ["Start a class", "<code>class Basket { }</code>", "<code>class Basket:</code>"],
                    ["Set up a new object", "<code>constructor(apples) { }</code>", "<code>def __init__(self, apples):</code>"],
                    ["Refer to this object", "<code>this.apples</code>", "<code>self.apples</code>"],
                    ["Create an object", "<code>new Basket(2)</code>", "<code>Basket(2)</code>"]
                  ]
                }
              },
              {
                note: {
                  kind: "tip",
                  title: "Same concepts, different spelling",
                  html: "Once you understand classes in one language, learning the class syntax of another is mostly vocabulary. We will show Python versions alongside the main JavaScript examples."
                }
              }
            ]
          }
        ],
        playground: {
          mode: "js",
          title: "Two baskets, one class",
          task: "Create <code>basketA = new Basket(2)</code> and <code>basketB = new Basket(5)</code>. Print the sum of their apple counts. The goal output is <code>7</code>.",
          js: code("class Basket {", "  constructor(apples) {", "    this.apples = apples;", "  }", "}", "", "// Create two baskets and print the total apples below", ""),
          expected: "7"
        },
        check: {
          question: "Which Python method plays the role of JavaScript's <code>constructor</code>?",
          options: ["<code>__new__</code>", "<code>__init__</code>", "<code>__start__</code>", "<code>constructor</code>"],
          answer: 1,
          explain: "<code>__init__</code> is the initializer method Python runs when an object is created. Its first parameter is <code>self</code>, the new object."
        }
      },

      {
        id: "oop-3",
        title: "Properties, methods & this",
        summary: "Give objects actions and let them remember their own state from one method call to the next.",
        minutes: 7,
        goal: "Write methods that read and update the object's properties using this (and self in Python).",
        sections: [
          {
            title: "Properties hold the state",
            blocks: [
              { p: "<strong>Properties</strong> are the named values stored on an object. They are usually created in the constructor and can be read or changed later with dot notation. Together, an object's properties make up its <strong>state</strong>." },
              { code: code("const basket = {", "  owner: \"Maya\",", "  apples: 2", "};", "", 'console.log(basket.owner); // Maya', "basket.apples = 5;", 'console.log(basket.apples); // 5'), lang: "js", caption: "Reading and changing properties on an object", result: "Maya\n5" },
              {
                quiz: {
                  id: "oop-3-m1",
                  question: "What is an object's <strong>state</strong>?",
                  options: ["The values stored in its properties at a given moment", "The name of its class", "The number of methods it has", "The file it is saved in"],
                  answer: 0,
                  explain: "State is simply the current values of the object's properties — for example, that this basket currently holds 3 apples."
                }
              }
            ]
          },
          {
            title: "Methods put the rules in charge",
            blocks: [
              { p: "A <strong>method</strong> is a function that belongs to a class or object. Inside a method, <code>this</code> refers to the object the method was called on. That lets the method read and update its own properties." },
              { code: code("class Basket {", "  constructor(apples) {", "    this.apples = apples;", "  }", "", "  addApple() {", "    this.apples += 1;", "  }", "", "  takeApple() {", "    if (this.apples > 0) {", "      this.apples -= 1;", "      return \"Apple taken\";", "    }", "    return \"The basket is empty\";", "  }", "}", "", "const basket = new Basket(2);", "basket.addApple();           // 3 apples", "console.log(basket.takeApple()); // Apple taken", "console.log(basket.apples);      // 2"), lang: "js", caption: "Methods that update and protect the apple count", result: "Apple taken\n2" },
              { p: "Notice that <code>takeApple</code> checks before subtracting. If the basket is empty, it changes nothing and returns a clear message. The rule lives with the data it protects." },
              {
                quiz: {
                  id: "oop-3-m2",
                  question: "Inside <code>addApple()</code>, what does <code>this.apples</code> refer to?",
                  options: ["A global variable named apples", "The apples property of the object on which the method was called", "The class name", "The previous value of the method"],
                  answer: 1,
                  explain: "<code>this</code> is the current object when the method runs. So <code>this.apples</code> is that object's own apples property."
                }
              }
            ]
          },
          {
            title: "Python's self is the same idea",
            blocks: [
              { p: "In Python, every method's first parameter is named <code>self</code> by convention. Python passes the object automatically, so you write <code>basket.add_apple()</code> with no argument, but define it as <code>def add_apple(self):</code>." },
              { code: code("class Basket:", "    def __init__(self, apples):", "        self.apples = apples", "", "    def add_apple(self):", "        self.apples += 1", "", "    def take_apple(self):", "        if self.apples > 0:", "            self.apples -= 1", '            return "Apple taken"', '        return "The basket is empty"', "", "basket = Basket(2)", "basket.add_apple()", "print(basket.take_apple())  # Apple taken", "print(basket.apples)        # 2"), lang: "python", caption: "The same behavior in Python", result: "Apple taken\n2" },
              {
                note: {
                  kind: "warning",
                  title: "Forgetting this or self",
                  html: "Inside a method, a bare <code>apples</code> refers to a separate variable, not the object's property. Write <code>this.apples</code> in JavaScript and <code>self.apples</code> in Python when you mean the object's own data."
                }
              }
            ]
          }
        ],
        playground: {
          mode: "js",
          title: "Operate the basket",
          task: "Finish the <code>addApple(amount)</code> and <code>takeApple()</code> methods so they update <code>this.apples</code>. Then the code calls <code>addApple(2)</code> and <code>takeApple()</code> — the goal output is <code>3</code>.",
          js: code("class Basket {", "  constructor(apples) {", "    this.apples = apples;", "  }", "", "  addApple(amount) {", "    // Add amount to this.apples", "  }", "", "  takeApple() {", "    // Remove 1 apple if the basket is not empty", "  }", "}", "", "const basket = new Basket(2);", "basket.addApple(2);", "basket.takeApple();", "console.log(basket.apples);"),
          expected: "3"
        },
        check: {
          question: "In a JavaScript method, what does <code>this</code> refer to?",
          options: ["The class file", "The object on which the method was called", "The first parameter of the method", "The browser window only"],
          answer: 1,
          explain: "<code>this</code> is a reference to the receiver of the method call: the object before the dot, such as <code>basket</code> in <code>basket.addApple()</code>."
        }
      },

      {
        id: "oop-4",
        title: "Constructors in depth",
        summary: "Use parameters, defaults and validation so every new object starts with valid state.",
        minutes: 7,
        goal: "Write constructors with default values and validation, and create a collection of independent objects.",
        sections: [
          {
            title: "A reliable start for every object",
            blocks: [
              { p: "The constructor's job is to make sure a new object is ready to use. It receives the starting values as parameters, gives properties sensible defaults when values are omitted, and can reject or adjust invalid input right away." },
              { code: code("class Basket {", "  constructor(owner, apples = 0, capacity = 10) {", "    this.owner = owner;", "    this.capacity = capacity;", "    this.apples = Math.min(apples, capacity);", "  }", "}", "", 'const fresh = new Basket("Maya");', 'const full = new Basket("Leo", 14, 12);', "", "console.log(fresh.owner, fresh.apples); // Maya 0", "console.log(full.owner, full.apples);  // Leo 12"), lang: "js", caption: "Defaults and a simple guard in the constructor", result: "Maya 0\nLeo 12" },
              { p: "<code>apples = 0</code> and <code>capacity = 10</code> are <strong>default parameters</strong>: they are used when the caller does not supply a value. <code>Math.min(apples, capacity)</code> prevents a basket from starting with more apples than it can hold." },
              {
                quiz: {
                  id: "oop-4-m1",
                  question: "When does a class's constructor run?",
                  options: ["Every time any method is called", "Once, each time a new object is created with new", "Only when the class is first written", "Only when you print the object"],
                  answer: 1,
                  explain: "The constructor runs once per object, during <code>new Basket(...)</code>, to set up that object's initial properties."
                }
              }
            ]
          },
          {
            title: "Many objects, one tidy array",
            blocks: [
              { p: "Once a class exists, creating many objects is easy. Store them in an array, loop through it, and call each object's methods. Each object keeps its own state while sharing the same class behavior." },
              { code: code("const baskets = [", '  new Basket("Maya", 2),', '  new Basket("Leo", 5, 8),', '  new Basket("Ava")', "];", "", "let total = 0;", "for (const basket of baskets) {", "  total += basket.apples;", "  console.log(`${basket.owner}: ${basket.apples} apples`);", "}", "console.log(`Total: ${total} apples`);"), lang: "js", caption: "Three baskets, each with its own state" },
              { p: "The output would be <code>Maya: 2 apples</code>, <code>Leo: 5 apples</code>, <code>Ava: 0 apples</code>, and finally <code>Total: 7 apples</code>. If the constructor had a bug, every new basket could be wrong — so it deserves careful attention." },
              {
                quiz: {
                  id: "oop-4-m2",
                  question: "In <code>new Basket(\"Ava\")</code>, what value does <code>apples</code> receive if the constructor is <code>constructor(owner, apples = 0, capacity = 10)</code>?",
                  options: ["<code>undefined</code>", "<code>0</code>", "<code>10</code>", "An error is thrown"],
                  answer: 1,
                  explain: "Because no second argument is given, the default parameter <code>apples = 0</code> takes effect."
                }
              }
            ]
          },
          {
            title: "Python constructors: __init__",
            blocks: [
              { p: "Python's constructor is the <code>__init__</code> method. It receives <code>self</code> first, followed by any parameters, and Python also supports default argument values. You create an object simply by calling the class name, without <code>new</code>." },
              { code: code("class Basket:", "    def __init__(self, owner, apples=0, capacity=10):", "        self.owner = owner", "        self.capacity = capacity", "        self.apples = min(apples, capacity)", "", "fresh = Basket(\"Maya\")", "full = Basket(\"Leo\", 14, 12)", "print(fresh.owner, fresh.apples)  # Maya 0", "print(full.owner, full.apples)    # Leo 12"), lang: "python", caption: "Default parameters and validation in Python", result: "Maya 0\nLeo 12" },
              {
                note: {
                  kind: "tip",
                  title: "Validate once, rely everywhere",
                  html: "If the constructor guarantees a valid object, every method can trust that the object starts in a sensible state. This keeps bugs from spreading through the program."
                }
              }
            ]
          }
        ],
        playground: {
          mode: "js",
          title: "Create baskets with defaults",
          task: "Use the constructor to create <code>first = new Basket(\"Maya\")</code> and <code>second = new Basket(\"Leo\", 4)</code>. Print each as <code>owner: apples</code>. The goal output is two lines: <code>Maya: 0</code> then <code>Leo: 4</code>.",
          js: code("class Basket {", "  constructor(owner, apples = 0) {", "    this.owner = owner;", "    this.apples = apples;", "  }", "}", "", "// Create the two baskets and print them below", ""),
          expected: "Maya: 0\nLeo: 4"
        },
        check: {
          question: "What is the main purpose of a constructor?",
          options: ["To print the object to the screen", "To initialise a new object's properties when it is created", "To delete old objects", "To convert a class into an object automatically"],
          answer: 1,
          explain: "A constructor sets up each new object's starting state: it receives inputs, applies defaults, and assigns the initial properties."
        }
      },

      {
        id: "oop-5",
        title: "Encapsulation",
        summary: "Protect an object's data from careless changes by hiding it behind safe, well-named methods.",
        minutes: 8,
        goal: "Use private fields, getters and validating methods in JavaScript, and Python's underscore convention, to control access to state.",
        sections: [
          {
            title: "Why hide the apples?",
            blocks: [
              { p: "If anyone can write <code>basket.apples = -5</code> or <code>basket.apples = 999</code>, the basket's rules mean nothing. <strong>Encapsulation</strong> means keeping an object's data protected and letting outside code change it only through methods that check the rules." },
              { p: "Good encapsulation has two parts: <strong>bundling</strong> data with the methods that use it, and <strong>hiding</strong> the details so outside code cannot break the object's state. Callers ask the object to do things; they do not reach inside and rearrange its values." },
              {
                quiz: {
                  id: "oop-5-m1",
                  question: "What is the main goal of encapsulation?",
                  options: ["To make code run without variables", "To protect an object's state and control how it can change", "To make every property public", "To avoid writing methods"],
                  answer: 1,
                  explain: "Encapsulation keeps internal data safe and exposes a controlled set of operations, so the object can maintain valid state."
                }
              }
            ]
          },
          {
            title: "Private fields and getters in JavaScript",
            blocks: [
              { p: "In modern JavaScript, a class field that starts with <code>#</code> is truly private. It can be read and changed only inside the class. Outside code uses a <strong>getter</strong> to read the value safely, and methods to change it." },
              { code: code("class Basket {", "  #apples;", "", "  constructor(apples) {", "    this.#apples = 0;", "    this.add(apples);", "  }", "", "  get apples() {", "    return this.#apples;", "  }", "", "  add(amount) {", "    if (amount > 0) {", "      this.#apples += amount;", "    }", "  }", "}", "", "const basket = new Basket(2);", "basket.add(3);", "console.log(basket.apples); // 5  (the getter runs)", "// basket.apples = 99;      // silently ignored or throws in strict mode", "// basket.#apples           // SyntaxError: private field outside the class"), lang: "js", caption: "A private count, a getter, and a validating method" },
              { p: "A getter is declared with <code>get apples()</code> and used like a property: <code>basket.apples</code>, no parentheses. By providing only a getter (and no setter), the class allows reads but blocks direct writes. Changes must go through <code>add()</code>." },
              {
                quiz: {
                  id: "oop-5-m2",
                  question: "In <code>class Basket { get apples() { return this.#apples; } }</code>, how do you read the apple count from outside the class?",
                  options: ["<code>basket.apples()</code>", "<code>basket.getApples()</code>", "<code>basket.apples</code>", "<code>basket.#apples</code>"],
                  answer: 2,
                  explain: "A getter is accessed like a property, without parentheses: <code>basket.apples</code>. The private field <code>#apples</code> cannot be read from outside the class."
                }
              }
            ]
          },
          {
            title: "Python's convention: underscore and @property",
            blocks: [
              { p: "Python trusts programmers more than JavaScript here. A single underscore prefix, like <code>self._apples</code>, means “internal — please do not touch from outside”. It is a convention, not a hard lock. The <code>@property</code> decorator lets you expose a safe read-only attribute." },
              { code: code("class Basket:", "    def __init__(self, apples=0):", "        self._apples = 0", "        self.add(apples)", "", "    @property", "    def apples(self):", "        return self._apples", "", "    def add(self, amount):", "        if amount > 0:", "            self._apples += amount", "", "basket = Basket(2)", "basket.add(3)", "print(basket.apples)  # 5", "# basket.apples = 99  # AttributeError: property has no setter"), lang: "python", caption: "Encapsulation with a leading underscore and @property", result: "5" },
              {
                note: {
                  kind: "tip",
                  title: "Protect the rules, not just the variable",
                  html: "The point is not secrecy for its own sake. It is that every change goes through one place where rules like “no negative apples” and “never exceed capacity” are enforced."
                }
              }
            ]
          }
        ],
        playground: {
          mode: "js",
          title: "Guard the apple count",
          task: "Inside <code>add(amount)</code>, only add the amount when it is greater than 0. The code calls <code>add(3)</code> and then <code>add(-1)</code>; the goal output is <code>5</code>.",
          js: code("class Basket {", "  #apples;", "", "  constructor(apples) {", "    this.#apples = apples;", "  }", "", "  get apples() {", "    return this.#apples;", "  }", "", "  add(amount) {", "    // Only add if amount is greater than 0", "    this.#apples += amount;", "  }", "}", "", "const basket = new Basket(2);", "basket.add(3);", "basket.add(-1);", "console.log(basket.apples);"),
          expected: "5"
        },
        check: {
          question: "Why would a class keep its <code>apples</code> count in a private field instead of a public property?",
          options: ["Private fields make the program run faster", "So all changes go through methods that can enforce the rules", "So the apple count can be printed without code", "Private fields are required by JavaScript syntax"],
          answer: 1,
          explain: "A private field stops outside code from setting invalid values directly. The class can then validate every change inside its own methods."
        }
      },

      {
        id: "oop-6",
        title: "Inheritance",
        summary: "Build a new class from an existing one, reuse its features, and add or change only what is different.",
        minutes: 8,
        goal: "Use extends and super in JavaScript (and parent classes in Python) to create specialised subclasses that override methods.",
        sections: [
          {
            title: "A specialised kind of basket",
            blocks: [
              { p: "Suppose Maya now sells <strong>organic baskets</strong>. An organic basket is still a basket: it has an owner and an apple count, and it can add apples. But it also has a certification and describes itself differently." },
              { p: "<strong>Inheritance</strong> lets <code>OrganicBasket</code> reuse everything from <code>Basket</code> and add only the differences. We say <code>OrganicBasket</code> is the <strong>child</strong> (or subclass) and <code>Basket</code> is the <strong>parent</strong> (or superclass). The relationship should be an <strong>is-a</strong> relationship: an organic basket <em>is a</em> basket." },
              { code: code("class Basket {", "  constructor(owner, apples = 0) {", "    this.owner = owner;", "    this.apples = apples;", "  }", "", "  describe() {", "    return `${this.owner}'s basket: ${this.apples} apples`;", "  }", "}", "", "class OrganicBasket extends Basket {", "  constructor(owner, apples, certified = true) {", "    super(owner, apples);", "    this.certified = certified;", "  }", "}", "", 'const organic = new OrganicBasket("Maya", 2);', "console.log(organic.describe());       // inherited method", "console.log(organic.certified);        // true", "console.log(organic instanceof Basket); // true"), lang: "js", caption: "OrganicBasket inherits from Basket", result: "Maya's basket: 2 apples\ntrue\ntrue" },
              {
                quiz: {
                  id: "oop-6-m1",
                  question: "Which keyword makes one JavaScript class inherit from another?",
                  options: ["<code>inherits</code>", "<code>extends</code>", "<code>from</code>", "<code>super</code>"],
                  answer: 1,
                  explain: "<code>class OrganicBasket extends Basket</code> creates a child class that inherits from <code>Basket</code>. <code>super</code> is then used to call the parent's constructor or methods."
                }
              }
            ]
          },
          {
            title: "super and overriding",
            blocks: [
              { p: "A child class can <strong>override</strong> a parent method by defining a method with the same name. Inside the child's constructor, you must call <code>super(...)</code> before using <code>this</code>; that runs the parent constructor and sets up the inherited properties." },
              { code: code("class OrganicBasket extends Basket {", "  constructor(owner, apples, certified = true) {", "    super(owner, apples);", "    this.certified = certified;", "  }", "", "  describe() {", '    const status = this.certified ? "Certified organic" : "Organic";', "    return `${status} · ${super.describe()}`;", "  }", "}", "", 'const organic = new OrganicBasket("Maya", 2);', "console.log(organic.describe());", "// Certified organic · Maya's basket: 2 apples"), lang: "js", caption: "Overriding describe() while still reusing the parent version", result: "Certified organic · Maya's basket: 2 apples" },
              { p: "<code>super.describe()</code> calls the parent's version of <code>describe</code>, so the child does not have to repeat the formatting logic. Add the new behavior around it and return the combined result." },
              {
                quiz: {
                  id: "oop-6-m2",
                  question: "In a child class constructor, what does <code>super(owner, apples)</code> do?",
                  options: ["Deletes the parent class", "Creates a copy of the child object", "Calls the parent class's constructor with those arguments", "Makes the method static"],
                  answer: 2,
                  explain: "<code>super(...)</code> invokes the parent constructor, which initialises inherited properties such as <code>owner</code> and <code>apples</code>."
                }
              }
            ]
          },
          {
            title: "Inheritance in Python",
            blocks: [
              { p: "Python puts the parent class in parentheses in the class header, and calls <code>super().__init__(...)</code> inside the child's initializer. The rest of the idea is the same: reuse, extend, override." },
              { code: code("class Basket:", "    def __init__(self, owner, apples=0):", "        self.owner = owner", "        self.apples = apples", "", "    def describe(self):", "        return f\"{self.owner}'s basket: {self.apples} apples\"", "", "class OrganicBasket(Basket):", "    def __init__(self, owner, apples=0, certified=True):", "        super().__init__(owner, apples)", "        self.certified = certified", "", "    def describe(self):", "        status = \"Certified organic\" if self.certified else \"Organic\"", "        return f\"{status} · {super().describe()}\"", "", "organic = OrganicBasket(\"Maya\", 2)", "print(organic.describe())"), lang: "python", caption: "The same inheritance relationship in Python", result: "Certified organic · Maya's basket: 2 apples" },
              {
                note: {
                  kind: "warning",
                  title: "Prefer composition when it is not “is-a”",
                  html: "A basket <em>has a</em> label — it is not a kind of label. Do not force inheritance on a “has-a” relationship; give the basket a <code>label</code> property instead. Inheritance works best for true “is-a” cases."
                }
              }
            ]
          }
        ],
        playground: {
          mode: "js",
          title: "Make OrganicBasket work",
          task: "The <code>OrganicBasket</code> constructor must call <code>super(apples)</code> before setting <code>this.organic</code>. Fix the constructor, then run the code. The goal output is <code>2 apples true</code>.",
          js: code("class Basket {", "  constructor(apples) {", "    this.apples = apples;", "  }", "  describe() {", "    return `${this.apples} apples`;", "  }", "}", "", "class OrganicBasket extends Basket {", "  constructor(apples) {", "    // TODO: call the parent constructor first", "    this.organic = true;", "  }", "}", "", "const basket = new OrganicBasket(2);", "console.log(basket.describe(), basket.organic);"),
          expected: "2 apples true"
        },
        check: {
          question: "In <code>class OrganicBasket extends Basket</code>, which class is the parent (superclass)?",
          options: ["<code>OrganicBasket</code>", "<code>Basket</code>", "Both are parents", "Neither; they are unrelated"],
          answer: 1,
          explain: "The class after <code>extends</code> is the parent. <code>Basket</code> is the general class, and <code>OrganicBasket</code> is the specialised child."
        }
      },

      {
        id: "oop-7",
        title: "Polymorphism, abstraction & project",
        summary: "Use different objects through the same method call, hide complexity behind simple actions, and build the basket inventory.",
        minutes: 10,
        goal: "Explain polymorphism and abstraction, and combine classes, encapsulation and inheritance in a small inventory program.",
        sections: [
          {
            title: "One call, many behaviors",
            blocks: [
              { p: "<strong>Polymorphism</strong> means “many forms”. If several classes share a method name like <code>describe()</code>, you can call it on any of them without checking which kind of object you have. Each object supplies its own version of the behavior." },
              { code: code("const baskets = [", '  new Basket("Maya", 2),', '  new OrganicBasket("Leo", 4),', "];", "", "for (const basket of baskets) {", "  console.log(basket.describe());", "}", "// Maya's basket: 2 apples", "// Certified organic · Leo's basket: 4 apples"), lang: "js", caption: "The same call, two different results", result: "Maya's basket: 2 apples\nCertified organic · Leo's basket: 4 apples" },
              { p: "The loop does not need an <code>if</code> to check the type. It simply asks every basket to describe itself. This makes code easier to extend: add a new subclass tomorrow, and the loop still works." },
              {
                quiz: {
                  id: "oop-7-m1",
                  question: "Which situation best shows polymorphism?",
                  options: ["Two classes with different method names", "A loop calling <code>basket.describe()</code> on different kinds of baskets, each producing its own description", "Copying the same class into two files", "Making every property public"],
                  answer: 1,
                  explain: "Polymorphism lets one method call work across different classes. Each object responds using its own implementation of that method."
                }
              }
            ]
          },
          {
            title: "Abstraction: a simple front door",
            blocks: [
              { p: "<strong>Abstraction</strong> means showing only what callers need and hiding the complicated steps behind a clear method. A <code>checkout()</code> method might validate stock, calculate a total and update records — but the person using an object just calls <code>basket.checkout()</code>." },
              { code: code("class Basket {", "  #apples;", "  #capacity;", "", "  constructor(apples = 0, capacity = 10) {", "    this.#capacity = capacity;", "    this.#apples = Math.min(apples, capacity);", "  }", "", "  get apples() { return this.#apples; }", "", "  add(amount) {", "    if (amount <= 0) return;", "    this.#apples = Math.min(this.#apples + amount, this.#capacity);", "  }", "", "  take(amount) {", "    if (amount <= 0 || amount > this.#apples) return false;", "    this.#apples -= amount;", "    return true;", "  }", "}", "", "const basket = new Basket(2);", "basket.add(3);", "basket.take(1);", "console.log(basket.apples); // 4"), lang: "js", caption: "Callers use add and take; they never touch the private fields", result: "4" },
              { p: "Notice how <code>add</code> and <code>take</code> enforce the capacity and stock rules. The caller gets a simple action and a clear result, while the details stay inside the class." },
              {
                quiz: {
                  id: "oop-7-m2",
                  question: "What does abstraction mean in object-oriented design?",
                  options: ["Making every property private", "Exposing a simple operation while hiding the complex details behind it", "Writing all code in one long method", "Using inheritance for every class"],
                  answer: 1,
                  explain: "Abstraction focuses on what an object can do for you — its public methods — and hides how those methods work inside."
                }
              }
            ]
          },
          {
            title: "Project: Apple Stand Inventory",
            blocks: [
              { p: "Let's assemble the whole toolkit in one small program. <code>Basket</code> keeps its count private, validates additions, and describes itself. <code>OrganicBasket</code> extends it and overrides <code>describe</code>. The loop calls the same method on each object." },
              { code: code("class Basket {", "  #apples;", "  #capacity;", "", "  constructor(owner, apples = 0, capacity = 10) {", "    this.owner = owner;", "    this.#capacity = capacity;", "    this.#apples = Math.min(apples, capacity);", "  }", "", "  get apples() { return this.#apples; }", "", "  add(amount) {", "    if (amount <= 0) return;", "    this.#apples = Math.min(this.#apples + amount, this.#capacity);", "  }", "", "  describe() {", "    return `${this.owner}'s basket: ${this.#apples} apples`;", "  }", "}", "", "class OrganicBasket extends Basket {", "  describe() {", "    return `Organic · ${super.describe()}`;", "  }", "}", "", "const baskets = [", '  new Basket("Maya", 2),', '  new OrganicBasket("Leo", 4)', "];", "", "for (const basket of baskets) {", "  console.log(basket.describe());", "}", "// Maya's basket: 2 apples", "// Organic · Leo's basket: 4 apples"), lang: "js", caption: "The complete inventory program" },
              {
                table: {
                  headers: ["Concept", "Where it appears in the project"],
                  rows: [
                    ["Class & object", "<code>Basket</code> is the class; <code>mayasBasket</code> is an object"],
                    ["Encapsulation", "<code>#apples</code> and <code>#capacity</code> are private; <code>add()</code> controls changes"],
                    ["Inheritance", "<code>OrganicBasket extends Basket</code> reuses the owner, count and add method"],
                    ["Polymorphism", "The loop calls <code>describe()</code> on both objects; each answers in its own way"],
                    ["Abstraction", "Callers use <code>add()</code>, <code>take()</code> and <code>describe()</code> without managing the private fields"]
                  ]
                }
              },
              {
                note: {
                  kind: "tip",
                  title: "Try it yourself",
                  html: "Extend the project: add a <code>take(amount)</code> method that refuses to take more apples than the basket holds. Then add a <code>DiscountedBasket</code> subclass that overrides <code>describe()</code> in its own way."
                }
              }
            ]
          }
        ],
        playground: {
          mode: "js",
          title: "Put polymorphism to work",
          task: "Update <code>OrganicBasket.describe()</code> so it returns the parent description with <code>Organic · </code> in front. The goal output is two lines: <code>Maya's basket: 2 apples</code> and <code>Organic · Leo's basket: 4 apples</code>.",
          js: code("class Basket {", "  #apples;", "", "  constructor(owner, apples = 0) {", "    this.owner = owner;", "    this.#apples = apples;", "  }", "", "  get apples() { return this.#apples; }", "", "  describe() {", "    return `${this.owner}'s basket: ${this.#apples} apples`;", "  }", "}", "", "class OrganicBasket extends Basket {", "  describe() {", "    // Return \"Organic · \" followed by the parent description", "    return super.describe();", "  }", "}", "", "const baskets = [", '  new Basket("Maya", 2),', '  new OrganicBasket("Leo", 4)', "];", "", "for (const basket of baskets) {", "  console.log(basket.describe());", "}"),
          expected: "Maya's basket: 2 apples\nOrganic · Leo's basket: 4 apples"
        },
        check: {
          question: "A loop calls <code>describe()</code> on a <code>Basket</code> and on an <code>OrganicBasket</code>, and each returns a different description. Which OOP concept is this?",
          options: ["Encapsulation", "Polymorphism", "Variable hoisting", "Inheritance only"],
          answer: 1,
          explain: "Polymorphism is the ability to use the same method call on different types and have each object respond in its own way."
        }
      }
    ],
    exam: {
      title: "OOP Exam",
      minutes: 18,
      passMark: 70,
      description: "Twelve questions on classes, objects, constructors, methods, encapsulation, inheritance, polymorphism and abstraction.",
      questions: [
        {
          lessonId: "oop-1",
          question: "Which statement best describes a class?",
          options: ["A real object with 2 apples in it", "A blueprint that defines the properties and methods its objects will have", "A CSS rule for styling objects", "A list of variables with no behavior"],
          answer: 1,
          explain: "A class is the blueprint. Objects (instances) are the real things created from that blueprint."
        },
        {
          lessonId: "oop-1",
          question: "What is an object in object-oriented programming?",
          options: ["A file that stores classes", "An instance of a class with its own state and behavior", "A keyword used instead of var", "A type of loop"],
          answer: 1,
          explain: "An object is a real instance created from a class. It has its own property values and can use the class's methods."
        },
        {
          lessonId: "oop-2",
          question: "Which JavaScript method is the constructor of a class?",
          options: ["<code>init()</code>", "<code>constructor()</code>", "<code>new()</code>", "<code>create()</code>"],
          answer: 1,
          explain: "The special method named <code>constructor</code> runs when an object is created with <code>new</code>."
        },
        {
          lessonId: "oop-2",
          question: "What does <code>const b = new Basket(2)</code> do?",
          options: ["Renames the Basket class", "Creates a new Basket object, runs the constructor with 2, and assigns it to b", "Changes the class so every basket has 2 apples", "Prints 2 to the console"],
          answer: 1,
          explain: "<code>new</code> creates a fresh object, calls the constructor with the argument 2, and returns the object, which is stored in <code>b</code>."
        },
        {
          lessonId: "oop-2",
          question: "Which Python method is equivalent to JavaScript's constructor?",
          options: ["<code>__init__</code>", "<code>__main__</code>", "<code>__new__</code>", "<code>constructor</code>"],
          answer: 0,
          explain: "<code>__init__</code> initialises a newly created Python object. It receives <code>self</code> as its first parameter."
        },
        {
          lessonId: "oop-3",
          question: "Inside a JavaScript class method, what does <code>this</code> refer to?",
          options: ["The class name", "The object on which the method was called", "The first parameter", "Always the window object"],
          answer: 1,
          explain: "In an object or class method, <code>this</code> refers to the receiving object, so <code>this.apples</code> reads that object's own property."
        },
        {
          lessonId: "oop-3",
          question: "What is a method?",
          options: ["A property that can only be a number", "A function that belongs to a class or object", "Another name for an object", "A type of variable declaration"],
          answer: 1,
          explain: "A method is a function defined inside a class (or object) that describes something the object can do."
        },
        {
          lessonId: "oop-4",
          question: "In <code>constructor(owner, apples = 0)</code>, what happens when you call <code>new Basket(\"Maya\")</code>?",
          options: ["An error occurs because apples is missing", "<code>apples</code> becomes <code>undefined</code>", "<code>apples</code> takes its default value <code>0</code>", "<code>apples</code> becomes 1"],
          answer: 2,
          explain: "A default parameter is used when the matching argument is omitted, so <code>apples</code> is 0."
        },
        {
          lessonId: "oop-5",
          question: "What does a JavaScript field beginning with <code>#</code> mean inside a class?",
          options: ["It is a comment", "It is a private field accessible only inside that class", "It is a static number", "It is a getter"],
          answer: 1,
          explain: "The <code>#</code> prefix declares a truly private field. Code outside the class cannot read or change it directly."
        },
        {
          lessonId: "oop-5",
          question: "Why use a getter such as <code>get apples()</code> together with private data?",
          options: ["To let outside code read the value safely without allowing direct changes", "To make the field public", "To run the constructor again", "To convert the class into an object"],
          answer: 0,
          explain: "A getter exposes a read-only view of the value. Mutations still go through validating methods like <code>add()</code>, which protects the object's rules."
        },
        {
          lessonId: "oop-6",
          question: "What must a child class constructor call before using <code>this</code> in JavaScript?",
          options: ["<code>parent()</code>", "<code>extends()</code>", "<code>super()</code>", "<code>new()</code>"],
          answer: 2,
          explain: "<code>super(...)</code> runs the parent class's constructor, setting up inherited properties before the child constructor uses <code>this</code>."
        },
        {
          lessonId: "oop-7",
          question: "What is polymorphism?",
          options: ["Keeping data private inside a class", "Using the same method call on different objects and having each respond in its own way", "Copying a parent class into a child class", "Hiding all methods from other classes"],
          answer: 1,
          explain: "Polymorphism lets one interface work across different types. For example, <code>describe()</code> can behave differently on <code>Basket</code> and <code>OrganicBasket</code>."
        }
      ]
    }
  });
})();
