(function () {
  const code = ZTC.code;

  ZTC_COURSES.push({
    id: "js",
    order: 3,
    title: "JavaScript Essentials",
    shortName: "JavaScript",
    icon: "JS",
    accent: "#8a5b08",
    tint: "#f6e6bd",
    level: "Beginner to Intermediate",
    kicker: "Behavior · Course 03",
    summary: "Teach your pages to think: store values, make decisions, repeat work, write functions and respond to clicks.",
    description: "JavaScript adds behavior to HTML and CSS. You will start with a single console.log, then learn variables, logic, loops, functions, arrays, objects and the DOM. Each idea is practised in a safe code runner, and the final lesson builds a working apple counter.",
    outcomes: [
      "Store and update values with let and const",
      "Use types, operators, conditions and loops correctly",
      "Write reusable functions and work with arrays and objects",
      "Select and change page elements through the DOM",
      "Respond to clicks and build a small interactive app"
    ],
    lessons: [
      {
        id: "js-1",
        title: "What is JavaScript?",
        summary: "Meet the language that makes webpages respond, calculate and change.",
        minutes: 5,
        goal: "Explain what JavaScript adds to a page and run your first statement with console.log.",
        sections: [
          {
            title: "The third layer of the web",
            blocks: [
              { p: "HTML is the structure (the basket and apples), CSS is the look (the colors and spacing), and <strong>JavaScript</strong> is the behavior. It is a full programming language that runs inside your browser, so it can calculate, remember values, make decisions and change the page while someone is using it." },
              { p: "JavaScript code is made of <strong>statements</strong>, each doing one job. The browser runs them from top to bottom. A common first statement uses <code>console.log()</code>, which prints a message to the browser's developer console — a text notebook for coders." },
              { code: code('console.log("2 apples in the basket");', 'console.log("Welcome to Maya\'s stand!");'), lang: "js", caption: "Two statements, run from top to bottom", result: "2 apples in the basket\nWelcome to Maya's stand!" },
              { p: "You can add a note for humans with a comment. The browser ignores everything from <code>//</code> to the end of the line, or everything between <code>/*</code> and <code>*/</code>." },
              {
                quiz: {
                  id: "js-1-m1",
                  question: "What is JavaScript's main job on a webpage?",
                  options: ["To describe the page's structure", "To choose colors and fonts", "To add behavior such as logic and interactivity", "To store the website's images"],
                  answer: 2,
                  explain: "HTML gives structure, CSS gives style, and JavaScript adds behavior — calculations, decisions, updates and responses to user actions."
                }
              }
            ]
          },
          {
            title: "Putting JavaScript into a page",
            blocks: [
              { p: "You can place JavaScript inside a <code>&lt;script&gt;</code> element, or link an external file with <code>&lt;script src=\"app.js\" defer&gt;&lt;/script&gt;</code>. Placing the script just before the closing <code>&lt;/body&gt;</code> tag, or using <code>defer</code> in the head, means the HTML is ready before the script runs." },
              { code: code("<body>", "  <h1>Apple Basket</h1>", "", "  <script>", '    console.log("2 apples in the basket");', "  </script>", "</body>"), lang: "html", caption: "A script inside an HTML page" },
              {
                quiz: {
                  id: "js-1-m2",
                  question: "Which statement prints a message to the browser console?",
                  options: ["<code>print.log(\"hi\")</code>", "<code>console.log(\"hi\")</code>", "<code>console.print(\"hi\")</code>", "<code>log.console(\"hi\")</code>"],
                  answer: 1,
                  explain: "<code>console.log()</code> writes a value to the browser's developer console, which is perfect for checking what your code is doing."
                }
              }
            ]
          },
          {
            title: "Small steps, quick feedback",
            blocks: [
              { p: "Beginners often try to write a whole program at once. A better habit is to make one small change, run it, and check the result. If something goes wrong, read the error message carefully — it usually tells you the line and what confused the browser." },
              { code: code("// A comment explaining the next line", 'console.log("Step 1: open the basket");', 'console.log("Step 2: count the apples");'), lang: "js", caption: "Run a little, check a little", result: "Step 1: open the basket\nStep 2: count the apples" },
              {
                note: {
                  kind: "tip",
                  title: "The console is your friend",
                  html: "Open your browser's developer tools (usually with F12) and choose the Console tab to see messages and errors. In this course, the output panel shows the console for you."
                }
              }
            ]
          }
        ],
        playground: {
          mode: "js",
          title: "Say hello to the basket",
          task: "Change the code so it prints exactly <code>2 apples in the basket</code>. Press <strong>Run code</strong> and compare your output with the goal.",
          js: code('console.log("Hello, basket!");'),
          expected: "2 apples in the basket"
        },
        check: {
          question: "Which tool do coders use to print messages and inspect values while running JavaScript?",
          options: ["<code>console.log()</code>", "<code>&lt;console&gt;</code>", "<code>print()</code>", "<code>document.log()</code>"],
          answer: 0,
          explain: "<code>console.log()</code> prints values to the browser console. <code>print()</code> is used in other languages such as Python."
        }
      },

      {
        id: "js-2",
        title: "Variables",
        summary: "Give values a name so your program can remember and change them.",
        minutes: 6,
        goal: "Declare variables with let and const, reassign them when needed, and choose clear names.",
        sections: [
          {
            title: "Labels for values",
            blocks: [
              { p: "A <strong>variable</strong> is a named box that holds a value. You create one with <code>let</code> or <code>const</code>, then use the name whenever you need the value. Think of a label stuck on the apple basket: <code>apples</code> tells the browser which value you mean." },
              { code: code("let apples = 2;", "const owner = \"Maya\";", "", "apples = apples + 1;   // apples is now 3", 'console.log(apples);   // 3', 'console.log(owner);    // Maya'), lang: "js", caption: "A changeable count and a fixed owner", result: "3\nMaya" },
              { p: "Use <code>let</code> when the value will change, like the number of apples left in a basket. Use <code>const</code> when the value should stay the same after it is set, like the basket's owner. A <code>const</code> variable cannot be reassigned." },
              {
                quiz: {
                  id: "js-2-m1",
                  question: "Which keyword should you use for a value that must not be reassigned later?",
                  options: ["<code>let</code>", "<code>const</code>", "<code>var</code>", "<code>fixed</code>"],
                  answer: 1,
                  explain: "<code>const</code> creates a constant binding. Trying to assign a new value to it causes an error, which helps prevent accidental changes."
                }
              }
            ]
          },
          {
            title: "Naming things clearly",
            blocks: [
              { p: "JavaScript variable names are case-sensitive, cannot contain spaces, and cannot start with a number. Use <strong>camelCase</strong>: start lowercase and capitalize each new word, as in <code>appleCount</code> or <code>totalInBasket</code>." },
              { code: code("let appleCount = 2;       // clear", "let totalInBasket = 5;    // also clear", "// let 2apples = 2;       // error: starts with a number", "// let apple-count = 2;    // error: hyphen means minus", "", "AppleCount = 2;", "appleCount = 3;           // different variable: names are case-sensitive"), lang: "js", caption: "Good names lower the chance of mistakes" },
              { p: "The old keyword <code>var</code> still works, but modern JavaScript uses <code>let</code> and <code>const</code> because they have clearer, safer rules. You will almost never need <code>var</code>." },
              {
                quiz: {
                  id: "js-2-m2",
                  question: "Which of these is a valid, readable JavaScript variable name?",
                  options: ["<code>2apples</code>", "<code>apple-count</code>", "<code>appleCount</code>", "<code>let</code>"],
                  answer: 2,
                  explain: "<code>appleCount</code> uses camelCase, starts with a letter and is not a reserved word. Names cannot start with a digit, contain hyphens, or be keywords like <code>let</code>."
                }
              }
            ]
          },
          {
            title: "Reading and updating a variable",
            blocks: [
              { p: "The equals sign in JavaScript is an <strong>assignment</strong>: it stores the value on the right into the variable on the left. It does not mean “is always equal to” — that is the comparison operator <code>===</code>, which you will meet soon." },
              { code: code("let apples = 2;", "let pears = 3;", "let total = apples + pears;", 'console.log(total);   // 5', "", "apples = 0;           // reassign a let variable", 'console.log(apples);  // 0', 'console.log(total);   // still 5: total copied the old value'), lang: "js", caption: "Assignment stores a value; total does not update itself", result: "5\n0\n5" },
              {
                note: {
                  kind: "info",
                  title: "Read the right side first",
                  html: "In <code>apples = apples + 1;</code>, JavaScript first works out the current value of <code>apples + 1</code>, then stores the result back into <code>apples</code>."
                }
              }
            ]
          }
        ],
        playground: {
          mode: "js",
          title: "Add one more apple",
          task: "Start with 2 apples. Add one more to the variable using <code>apples = apples + 1;</code> (or <code>apples += 1;</code>), then print <code>apples</code>. The goal output is <code>3</code>.",
          js: code("let apples = 2;", "// Add one apple below this line", "", "console.log(apples);"),
          expected: "3"
        },
        check: {
          question: "Which keyword declares a variable whose value you plan to change later?",
          options: ["<code>const</code>", "<code>let</code>", "<code>fixed</code>", "<code>var</code> only"],
          answer: 1,
          explain: "Use <code>let</code> for values that will be reassigned. Use <code>const</code> when the value should stay the same."
        }
      },

      {
        id: "js-3",
        title: "Data types & strings",
        summary: "Numbers, text, true/false values and more: learn what kinds of data JavaScript can hold.",
        minutes: 7,
        goal: "Identify the basic JavaScript types, build strings with template literals, and check a value's type with typeof.",
        sections: [
          {
            title: "The basic types",
            blocks: [
              { p: "Every value in JavaScript has a <strong>type</strong>. The ones you will use most are <strong>number</strong> (like <code>2</code> or <code>1.5</code>), <strong>string</strong> (text inside quotes, like <code>\"apple\"</code>), and <strong>boolean</strong> (<code>true</code> or <code>false</code>)." },
              { code: code('const apples = 2;', 'const label = "apple";', "const isRipe = true;", "", "console.log(typeof apples); // number", "console.log(typeof label);  // string", "console.log(typeof isRipe);  // boolean", "", "let basket;                  // undefined: declared, no value yet", "const empty = null;          // null: deliberately empty"), lang: "js", caption: "The core types and two “empty” values", result: "number\nstring\nboolean" },
              { p: "<code>undefined</code> means a variable has been declared but not given a value. <code>null</code> is a value you assign on purpose to mean “nothing here”. The <code>typeof</code> operator tells you a value's type." },
              {
                quiz: {
                  id: "js-3-m1",
                  question: "What does <code>typeof \"2\"</code> return?",
                  options: ["<code>number</code>", "<code>string</code>", "<code>boolean</code>", "<code>undefined</code>"],
                  answer: 1,
                  explain: "Quotes make <code>\"2\"</code> a string, so <code>typeof</code> reports <code>\"string\"</code>. Without quotes, <code>2</code> is a number."
                }
              }
            ]
          },
          {
            title: "Building strings with template literals",
            blocks: [
              { p: "You can join text and values with the <code>+</code> operator, but modern JavaScript has a cleaner tool: <strong>template literals</strong>. Wrap the text in backticks (<code>`</code>) and put any expression inside <code>${...}</code>." },
              { code: code('const apples = 2;', 'const fruit = "apple";', "", 'console.log("We have " + apples + " " + fruit + "s.");', 'console.log(`We have ${apples} ${fruit}s.`);'), lang: "js", caption: "Concatenation vs a template literal", result: "We have 2 apples.\nWe have 2 apples." },
              { p: "The expression inside <code>${}</code> can be any value or calculation, including another variable or even <code>apples + 1</code>. Template literals also let you write text across multiple lines without special characters." },
              {
                quiz: {
                  id: "js-3-m2",
                  question: "What is the main advantage of a template literal?",
                  options: ["It runs faster than numbers", "It lets you insert expressions directly into a string", "It turns text into a boolean", "It removes the need for quotes"],
                  answer: 1,
                  explain: "Template literals let you embed expressions with <code>${...}</code>, which is much easier to read than joining many pieces with <code>+</code>."
                }
              }
            ]
          },
          {
            title: "Watch out for mixed types",
            blocks: [
              { p: "Adding a number and a number gives a number. Adding a number and a string joins them into text, because <code>+</code> with a string means “concatenate”." },
              { code: code("console.log(2 + 3);       // 5", 'console.log("2" + 3);     // \"23\"', 'console.log("2" + "3");   // \"23\"', "", 'console.log(Number("2") + 3); // 5  (convert text to a number first)'), lang: "js", caption: "The + operator does two different jobs", result: "5\n23\n23\n5" },
              {
                note: {
                  kind: "warning",
                  title: "Text is not a number",
                  html: "Values typed into a page's input field arrive as strings. Convert them with <code>Number(value)</code> before doing arithmetic."
                }
              }
            ]
          }
        ],
        playground: {
          mode: "js",
          title: "Make a sentence with a template literal",
          task: "Two apples are in the basket. Use one template literal inside <code>console.log()</code> so the program prints exactly <code>2 apples</code>. Change <code>count</code> to 2 first.",
          js: code('const fruit = "apple";', "const count = 1;", "// Print the count and the fruit using a template literal", "console.log(`${count} ${fruit}s`);"),
          expected: "2 apples"
        },
        check: {
          question: "What does <code>typeof 42</code> return?",
          options: ["<code>\"string\"</code>", "<code>\"number\"</code>", "<code>\"boolean\"</code>", "<code>\"integer\"</code>"],
          answer: 1,
          explain: "JavaScript has one main numeric type called <code>number</code>, used for both whole numbers and decimals. There is no separate integer type."
        }
      },

      {
        id: "js-4",
        title: "Numbers & operators",
        summary: "Do arithmetic, compare values and combine conditions with JavaScript's operators.",
        minutes: 7,
        goal: "Use arithmetic, assignment, comparison and logical operators, and explain the difference between == and ===.",
        sections: [
          {
            title: "Arithmetic and precedence",
            blocks: [
              { p: "The arithmetic operators are <code>+</code> (add), <code>-</code> (subtract), <code>*</code> (multiply), <code>/</code> (divide), <code>%</code> (remainder) and <code>**</code> (power). They follow the order you learned in school: multiplication and division before addition and subtraction." },
              { code: code("const price = 1.5;", "const apples = 2;", "const total = price * apples;", "", "console.log(total);       // 3", "console.log(10 % 3);      // 1  (what is left after dividing by 3)", "console.log(2 ** 3);      // 8  (2 to the power of 3)", "console.log(2 + 3 * 4);   // 14 (multiplication first)", "console.log((2 + 3) * 4); // 20 (parentheses first)"), lang: "js", caption: "Everyday arithmetic", result: "3\n1\n8\n14\n20" },
              {
                quiz: {
                  id: "js-4-m1",
                  question: "What is the value of <code>10 % 3</code>?",
                  options: ["3", "1", "0.333", "13"],
                  answer: 1,
                  explain: "The remainder operator <code>%</code> gives what is left over. 3 goes into 10 three times (9), leaving 1."
                }
              }
            ]
          },
          {
            title: "Comparison: === is your default",
            blocks: [
              { p: "Comparison operators answer a yes/no question. <code>===</code> checks that two values are equal <em>and</em> the same type; <code>!==</code> checks they are not. You can also use <code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code> and <code>&gt;=</code>." },
              { code: code('console.log(2 === 2);     // true', 'console.log(2 === "2");   // false: number vs string', 'console.log(2 == "2");    // true: == converts types, avoid it', 'console.log(3 !== 2);     // true', 'console.log(2 < 3);       // true'), lang: "js", caption: "Strict equality checks both value and type", result: "true\nfalse\ntrue\ntrue\ntrue" },
              { p: "Use <code>===</code> and <code>!==</code> almost everywhere. The older <code>==</code> and <code>!=</code> convert types before comparing, which can produce surprising results like <code>\"\" == 0</code> being true. Strict equality avoids those traps." },
              {
                quiz: {
                  id: "js-4-m2",
                  question: "Why does <code>\"2\" === 2</code> return <code>false</code>?",
                  options: ["Because 2 is too small", "Because strict equality compares both value and type", "Because strings are always false", "Because === only works with booleans"],
                  answer: 1,
                  explain: "<code>===</code> does not convert types. <code>\"2\"</code> is a string and <code>2</code> is a number, so they are not strictly equal."
                }
              }
            ]
          },
          {
            title: "Assignment shortcuts and logic",
            blocks: [
              { p: "To update a variable using its old value, use an assignment operator: <code>x += 2</code> means <code>x = x + 2</code>; <code>x++</code> adds 1; <code>x--</code> subtracts 1. For combining conditions, use <code>&amp;&amp;</code> (and), <code>||</code> (or) and <code>!</code> (not)." },
              { code: code("let apples = 2;", "apples += 3;      // apples = apples + 3 → 5", "apples++;         // add 1 → 6", "", 'console.log(apples > 0 && apples < 10); // true: both are true', 'console.log(apples === 0 || apples === 6); // true: one is true', 'console.log(!true); // false'), lang: "js", caption: "Update shortcuts and logical operators", result: "true\ntrue\nfalse" },
              {
                note: {
                  kind: "warning",
                  title: "= is not ===",
                  html: "<code>=</code> assigns a value. <code>===</code> compares two values. Writing <code>if (apples = 0)</code> assigns 0 instead of checking it — a classic bug."
                }
              }
            ]
          }
        ],
        playground: {
          mode: "js",
          title: "Share the apples fairly",
          task: "There are 5 apples and 2 friends. Print how many whole apples each friend gets on one line, then how many are left over on a second line. Use the goal output exactly.",
          js: code("const apples = 5;", "const friends = 2;", "// Hint: Math.floor(apples / friends) and apples % friends", "", "console.log(`Each friend: ${Math.floor(apples / friends)}`);", "console.log(`Left over: ${apples % friends}`);"),
          expected: "Each friend: 2\nLeft over: 1"
        },
        check: {
          question: "What is the result of <code>2 + 3 * 4</code>?",
          options: ["20", "14", "24", "9"],
          answer: 1,
          explain: "Multiplication happens before addition, so 3 * 4 = 12, then 2 + 12 = 14. Parentheses could change the order: (2 + 3) * 4 = 20."
        }
      },

      {
        id: "js-5",
        title: "Conditionals",
        summary: "Make programs choose what to do next with if, else if and else.",
        minutes: 6,
        goal: "Write if / else if / else chains and predict which branch runs for a given value.",
        sections: [
          {
            title: "If this, then that",
            blocks: [
              { p: "A <strong>condition</strong> is anything that evaluates to true or false. The <code>if</code> statement runs the code inside its curly braces only when the condition is true. You can add an <code>else</code> block to run when it is false." },
              { code: code("let apples = 2;", "", "if (apples === 0) {", '  console.log("Sold out");', "} else {", '  console.log("We have apples!");', "}"), lang: "js", caption: "Two possible paths", result: "We have apples!" },
              { p: "When there are more than two possibilities, chain conditions with <code>else if</code>. JavaScript checks them from top to bottom and runs only the first branch whose condition is true." },
              { code: code("let apples = 2;", "", "if (apples === 0) {", '  console.log("Sold out");', "} else if (apples === 1) {", '  console.log("Last apple!");', "} else {", '  console.log("Plenty to share");', "}"), lang: "js", caption: "Only the first true branch runs", result: "Plenty to share" },
              {
                quiz: {
                  id: "js-5-m1",
                  question: "With <code>apples = 2</code>, which message does the chain above print?",
                  options: ["Sold out", "Last apple!", "Plenty to share", "All three messages"],
                  answer: 2,
                  explain: "<code>apples === 0</code> is false and <code>apples === 1</code> is false, so the final <code>else</code> branch runs."
                }
              }
            ]
          },
          {
            title: "Truthy, falsy and the ternary shortcut",
            blocks: [
              { p: "Conditions do not have to use a comparison. JavaScript treats some values as <strong>falsy</strong> — <code>false</code>, <code>0</code>, <code>\"\"</code>, <code>null</code>, <code>undefined</code> and <code>NaN</code> — and almost everything else as <strong>truthy</strong>. So <code>if (apples)</code> means “if apples is not zero or empty”." },
              { code: code("let apples = 2;", 'const message = apples > 0 ? "Available" : "Sold out";', "console.log(message); // Available", "", 'console.log("0" ? "truthy" : "falsy"); // truthy: non-empty text'), lang: "js", caption: "A ternary chooses between two values", result: "Available\ntruthy" },
              {
                quiz: {
                  id: "js-5-m2",
                  question: "Which of these values is falsy in JavaScript?",
                  options: ["<code>\"0\"</code>", "<code>0</code>", "<code>\"apple\"</code>", "<code>[]</code>"],
                  answer: 1,
                  explain: "The number <code>0</code> is falsy. The string <code>\"0\"</code> is non-empty, so it is truthy — a common source of bugs."
                }
              }
            ]
          },
          {
            title: "Combining conditions",
            blocks: [
              { p: "Connect conditions with <code>&amp;&amp;</code> when both must be true, or <code>||</code> when at least one must be true. Keep each condition simple and give the branch a clear purpose." },
              { code: code("const apples = 4;", "const isOpen = true;", "", "if (isOpen && apples > 0) {", '  console.log("Come buy an apple!");', "} else if (!isOpen) {", '  console.log("The stand is closed.");', "} else {", '  console.log("No apples today.");', "}"), lang: "js", caption: "Both conditions must be true for the first branch", result: "Come buy an apple!" },
              {
                note: {
                  kind: "tip",
                  title: "Test the edges",
                  html: "When checking a condition, try edge values: zero, one, and a large number. Bugs love to hide at the boundaries."
                }
              }
            ]
          }
        ],
        playground: {
          mode: "js",
          title: "The apple supply sign",
          task: "Change the code so it prints <code>2 or more apples</code> when there are at least 2 apples. (It should print <code>Sold out</code> for 0 and <code>Last apple</code> for 1.)",
          js: code("const apples = 2;", "", "if (apples === 0) {", '  console.log("Sold out");', "} else {", '  console.log("Last apple");', "}"),
          expected: "2 or more apples"
        },
        check: {
          question: "Which operator means “not equal, comparing both value and type”?",
          options: ["<code>!=</code>", "<code>!==</code>", "<code>==</code>", "<code>=!</code>"],
          answer: 1,
          explain: "<code>!==</code> is strict inequality. It returns true when the values differ in value or type, without converting types."
        }
      },

      {
        id: "js-6",
        title: "Loops",
        summary: "Repeat a job without copy-pasting code, using for, while and for...of loops.",
        minutes: 7,
        goal: "Write a for loop with a counter, loop through an array with for...of, and avoid infinite loops.",
        sections: [
          {
            title: "The for loop: start, check, update",
            blocks: [
              { p: "A <strong>loop</strong> repeats a block of code. The classic <code>for</code> loop has three parts in its parentheses: where to start, how long to continue, and what to change after each round." },
              { code: code("for (let i = 1; i <= 4; i++) {", "  console.log(`Crate ${i}`);", "}"), lang: "js", caption: "Count from 1 to 4", result: "Crate 1\nCrate 2\nCrate 3\nCrate 4" },
              { p: "Here <code>let i = 1</code> runs once, <code>i &lt;= 4</code> is checked before every round, and <code>i++</code> runs after every round. The loop stops as soon as the condition becomes false." },
              {
                quiz: {
                  id: "js-6-m1",
                  question: "How many times does <code>for (let i = 1; i &lt;= 4; i++)</code> run its body?",
                  options: ["3 times", "4 times", "5 times", "Forever"],
                  answer: 1,
                  explain: "The values of <code>i</code> are 1, 2, 3 and 4. When <code>i</code> becomes 5, the condition is false and the loop ends."
                }
              }
            ]
          },
          {
            title: "Building up a result",
            blocks: [
              { p: "Loops become powerful when you combine them with a variable that collects a result. Start an accumulator at zero, add to it in each round, and read it after the loop." },
              { code: code("let total = 0;", "", "for (let crate = 1; crate <= 3; crate++) {", "  total += 4; // four apples per crate", "}", "", "console.log(total); // 12"), lang: "js", caption: "An accumulator adds 4 apples three times", result: "12" },
              {
                quiz: {
                  id: "js-6-m2",
                  question: "In the loop above, what is <code>total</code> after the loop finishes?",
                  options: ["4", "8", "12", "0"],
                  answer: 2,
                  explain: "The loop runs for crates 1, 2 and 3, adding 4 each time: 4 + 4 + 4 = 12."
                }
              }
            ]
          },
          {
            title: "for...of, while, break and continue",
            blocks: [
              { p: "When you simply want to visit every item in an array, <code>for...of</code> is cleaner than managing a counter yourself. A <code>while</code> loop repeats as long as its condition is true, which is handy when you do not know the number of rounds in advance." },
              { code: code('const basket = ["apple", "pear", "apple"];', "", "for (const fruit of basket) {", "  console.log(fruit);", "}", "", "let apples = 3;", "while (apples > 0) {", "  console.log(`Apples left: ${apples}`);", "  apples--;", "}"), lang: "js", caption: "Visiting items and counting down", result: "apple\npear\napple\nApples left: 3\nApples left: 2\nApples left: 1" },
              { p: "Inside a loop, <code>break</code> exits immediately and <code>continue</code> skips to the next round. Make sure something inside a <code>while</code> loop eventually makes its condition false — otherwise the loop never ends." },
              {
                note: {
                  kind: "warning",
                  title: "Infinite loops",
                  html: "If you forget to increase <code>i</code> or decrease <code>apples</code>, the condition stays true forever. Our code runner stops slow loops after a moment so you can fix the code safely."
                }
              }
            ]
          }
        ],
        playground: {
          mode: "js",
          title: "Count the apples in the crates",
          task: "Each crate holds 3 apples. Change the loop so it counts 4 crates and print the total. The goal output is <code>12</code>.",
          js: code("let total = 0;", "", "for (let crate = 1; crate <= 2; crate++) {", "  total += 3;", "}", "", "console.log(total);"),
          expected: "12"
        },
        check: {
          question: "What happens if a <code>while</code> loop's condition never becomes false?",
          options: ["The loop runs once and stops", "JavaScript automatically adds a counter", "The loop repeats forever (an infinite loop)", "The loop turns into a for loop"],
          answer: 2,
          explain: "A while loop keeps repeating until its condition is false. If nothing changes the condition, it never stops."
        }
      },

      {
        id: "js-7",
        title: "Functions",
        summary: "Package a job into a reusable block of code that takes inputs and gives back an answer.",
        minutes: 7,
        goal: "Define and call functions, use parameters and return values, and recognise local scope.",
        sections: [
          {
            title: "A reusable recipe",
            blocks: [
              { p: "A <strong>function</strong> is a named block of code that performs one job. You <strong>define</strong> it once, then <strong>call</strong> it whenever you need it. Inputs go in through <strong>parameters</strong>, and the result comes out with <code>return</code>." },
              { code: code("function basketTotal(crates, perCrate) {", "  return crates * perCrate;", "}", "", "const total = basketTotal(3, 4);", "console.log(total); // 12", "console.log(basketTotal(2, 5)); // 10"), lang: "js", caption: "One function, called twice with different inputs", result: "12\n10" },
              { p: "Here <code>crates</code> and <code>perCrate</code> are parameters. In <code>basketTotal(3, 4)</code>, the arguments are 3 and 4. <code>return</code> sends the answer back to wherever the function was called and stops the function immediately." },
              {
                quiz: {
                  id: "js-7-m1",
                  question: "Which keyword sends a value back from a function?",
                  options: ["<code>give</code>", "<code>send</code>", "<code>return</code>", "<code>output</code>"],
                  answer: 2,
                  explain: "<code>return</code> ends the function and hands a value back to the caller. Without it, a function returns <code>undefined</code>."
                }
              }
            ]
          },
          {
            title: "Arrow functions and defaults",
            blocks: [
              { p: "Arrow functions are a shorter way to write functions, especially for small jobs. A parameter can also have a default value, used when the caller leaves that argument out." },
              { code: code("const double = (n) => n * 2;", "console.log(double(5)); // 10", "", "function greet(name = \"friend\") {", "  return `Hello, ${name}!`;", "}", "", 'console.log(greet());        // Hello, friend!', 'console.log(greet("Maya")); // Hello, Maya!'), lang: "js", caption: "Arrow functions and default parameters", result: "10\nHello, friend!\nHello, Maya!" },
              {
                quiz: {
                  id: "js-7-m2",
                  question: "What does a function return if it finishes without executing a <code>return</code> statement?",
                  options: ["<code>0</code>", "<code>null</code>", "<code>undefined</code>", "Its last line of code"],
                  answer: 2,
                  explain: "A function without a return value gives back <code>undefined</code>. If you need a result, use <code>return</code>."
                }
              }
            ]
          },
          {
            title: "Scope: variables live where they are born",
            blocks: [
              { p: "A variable declared inside a function with <code>let</code> or <code>const</code> is <strong>local</strong> to that function. The rest of the program cannot see it. Variables declared outside functions are available inside them." },
              { code: code("const basketName = \"Today's basket\"; // outer scope", "", "function describeApples(count) {", "  const label = `${count} apples`;       // local to this function", "  return `${basketName}: ${label}`;", "}", "", "console.log(describeApples(2));", "// console.log(label); // Error: label is not defined out here"), lang: "js", caption: "Inner code can read outer variables; the reverse is not true", result: "Today's basket: 2 apples" },
              {
                note: {
                  kind: "tip",
                  title: "One job per function",
                  html: "A good function has a clear name, takes what it needs as parameters, and returns a result. That makes it easy to test and reuse."
                }
              }
            ]
          }
        ],
        playground: {
          mode: "js",
          title: "Write a function that counts apples",
          task: "Finish the <code>applesFor</code> function so it returns the total number of apples for the given number of people, with 2 apples each. The call with 4 people should print <code>8</code>.",
          js: code("function applesFor(people, applesPerPerson) {", "  // Return the total below", "", "}", "", "console.log(applesFor(4, 2));"),
          expected: "8"
        },
        check: {
          question: "What is the difference between a parameter and an argument?",
          options: ["There is no difference", "A parameter is the placeholder in the definition; an argument is the actual value passed in a call", "An argument is always a number; a parameter is always text", "A parameter is returned; an argument is not"],
          answer: 1,
          explain: "Parameters are the named inputs in the function definition. Arguments are the real values you supply when calling the function."
        }
      },

      {
        id: "js-8",
        title: "Arrays",
        summary: "Keep an ordered list of values and use built-in methods to add, remove, find and transform items.",
        minutes: 8,
        goal: "Create arrays, access items by index, use push and pop, and transform them with map and filter.",
        sections: [
          {
            title: "Lists that count from zero",
            blocks: [
              { p: "An <strong>array</strong> holds an ordered list of values inside square brackets. Each item has an <strong>index</strong>, and the first item's index is <strong>0</strong>, not 1. The <code>length</code> property tells you how many items there are." },
              { code: code('const basket = ["apple", "apple", "pear"];', "", 'console.log(basket[0]);      // "apple" (first item)', 'console.log(basket[2]);      // "pear" (last item)', "console.log(basket.length);  // 3", 'basket[1] = "green apple";   // replace an item', 'console.log(basket);         // ["apple", "green apple", "pear"]'), lang: "js", caption: "Indexing, length and updating", result: "apple\npear\n3\n[\"apple\",\"green apple\",\"pear\"]" },
              {
                quiz: {
                  id: "js-8-m1",
                  question: "What is the index of the first item in an array?",
                  options: ["1", "0", "-1", "It depends on the length"],
                  answer: 1,
                  explain: "Array indexes start at 0. The last index is always <code>array.length - 1</code>."
                }
              }
            ]
          },
          {
            title: "Adding and removing items",
            blocks: [
              { p: "Arrays are mutable, so you can change them after creation. <code>push()</code> adds to the end, <code>pop()</code> removes from the end, <code>unshift()</code> adds to the start, and <code>shift()</code> removes from the start." },
              { code: code("const basket = [\"apple\", \"apple\"];", 'basket.push("pear");', "console.log(basket.length); // 3", "console.log(basket.includes(\"pear\")); // true", "console.log(basket.indexOf(\"pear\"));  // 2", "const last = basket.pop(); // removes and returns \"pear\"", "console.log(last, basket.length); // pear 2"), lang: "js", caption: "push, pop, includes and indexOf", result: "3\ntrue\n2\npear 2" },
              {
                quiz: {
                  id: "js-8-m2",
                  question: "Which method adds a new item to the end of an array?",
                  options: ["<code>pop()</code>", "<code>push()</code>", "<code>shift()</code>", "<code>slice()</code>"],
                  answer: 1,
                  explain: "<code>push()</code> appends items to the end. <code>pop()</code> removes the last item, and <code>shift()</code> removes the first."
                }
              }
            ]
          },
          {
            title: "Loops, map and filter",
            blocks: [
              { p: "You can visit every item with <code>for...of</code>. For common transformations, array methods are even clearer: <code>map()</code> creates a new array by transforming each item, and <code>filter()</code> creates a new array with only the items that pass a test." },
              { code: code("const prices = [1, 2, 3];", "", "const doubled = prices.map((price) => price * 2);", "// [2, 4, 6]", "", "const cheap = prices.filter((price) => price < 3);", "// [1, 2]", "", "const total = prices.reduce((sum, price) => sum + price, 0);", "// 6", "", 'const fresh = [...prices, 4]; // spread copies the array and adds 4'), lang: "js", caption: "map, filter, reduce and spread", result: "" },
              { p: "<code>map</code> and <code>filter</code> do not change the original array; they return new ones. That makes your data easier to reason about. <code>reduce</code> combines all items into one value." },
              {
                note: {
                  kind: "tip",
                  title: "Read method names like English",
                  html: "<code>prices.map(price =&gt; price * 2)</code> reads as “map each price to twice its value”. Clear names make array code surprisingly readable."
                }
              }
            ]
          }
        ],
        playground: {
          mode: "js",
          title: "Fill the basket",
          task: "The basket starts with 2 apples. Add a pear using <code>push()</code>, then print <code>basket.length</code>. The goal output is <code>3</code>.",
          js: code('const basket = ["apple", "apple"];', "", "// Add a pear and print the length", "console.log(basket.length);"),
          expected: "3"
        },
        check: {
          question: "Which array method removes and returns the last item?",
          options: ["<code>push()</code>", "<code>shift()</code>", "<code>pop()</code>", "<code>remove()</code>"],
          answer: 2,
          explain: "<code>pop()</code> removes the last item and returns it. <code>shift()</code> removes the first item instead."
        }
      },

      {
        id: "js-9",
        title: "Objects",
        summary: "Group related values and actions into one tidy package with properties and methods.",
        minutes: 8,
        goal: "Create objects, read and update properties with dot and bracket notation, and write methods that use this.",
        sections: [
          {
            title: "Properties: named pieces of data",
            blocks: [
              { p: "An <strong>object</strong> groups related values under named <strong>properties</strong>. Create one with curly braces and <code>key: value</code> pairs. Access a property with dot notation, or with square brackets when the key has a space or is stored in a variable." },
              { code: code("const basket = {", '  owner: "Maya",', "  apples: 2,", '  "basket color": "brown"', "};", "", "console.log(basket.owner);            // Maya", "console.log(basket.apples);           // 2", 'console.log(basket["basket color"]); // brown', "", 'const key = "apples";', "console.log(basket[key]);             // 2"), lang: "js", caption: "Dot notation and bracket notation", result: "Maya\n2\nbrown\n2" },
              {
                quiz: {
                  id: "js-9-m1",
                  question: "Which expression reads the <code>owner</code> property of the <code>basket</code> object?",
                  options: ["<code>basket(owner)</code>", "<code>basket.owner</code>", "<code>basket[owner]</code>", "<code>owner.basket</code>"],
                  answer: 1,
                  explain: "<code>basket.owner</code> uses dot notation. <code>basket[owner]</code> would look for a variable named <code>owner</code>, and <code>basket[\"owner\"]</code> would also work."
                }
              }
            ]
          },
          {
            title: "Methods and this",
            blocks: [
              { p: "A function stored inside an object is called a <strong>method</strong>. Inside a method, <code>this</code> refers to the object the method was called on, so a method can read and update that object's own properties." },
              { code: code("const basket = {", "  apples: 2,", "  addApple() {", "    this.apples += 1;", "  },", "  describe() {", "    return `Basket: ${this.apples} apples`;", "  }", "};", "", "basket.addApple();", "console.log(basket.apples);   // 3", "console.log(basket.describe()); // Basket: 3 apples"), lang: "js", caption: "A method updates the object through this", result: "3\nBasket: 3 apples" },
              { p: "You can add new properties later with assignment, like <code>basket.owner = \"Maya\"</code>, or remove one with <code>delete basket.owner</code>. Objects are flexible, which is why they are everywhere in JavaScript." },
              {
                quiz: {
                  id: "js-9-m2",
                  question: "Inside a method, what does <code>this</code> usually refer to?",
                  options: ["The whole webpage", "The object on which the method was called", "Always the global window object", "The method's return value"],
                  answer: 1,
                  explain: "In an object method, <code>this</code> refers to the object that received the call. For <code>basket.addApple()</code>, <code>this</code> is <code>basket</code>."
                }
              }
            ]
          },
          {
            title: "Objects in arrays, and destructuring",
            blocks: [
              { p: "It is very common to have an array of similar objects, such as a list of products. You can loop through them and read each object's properties. <strong>Destructuring</strong> lets you pull properties into variables in one step." },
              { code: code("const shelf = [", '  { name: "Red apple", price: 1 },', '  { name: "Green apple", price: 1.2 }', "];", "", "for (const item of shelf) {", "  console.log(`${item.name}: $${item.price}`);", "}", "", "const { name, price } = shelf[0];", "console.log(name, price); // Red apple 1"), lang: "js", caption: "An array of objects and object destructuring", result: "Red apple: $1\nGreen apple: $1.2\nRed apple 1" },
              {
                note: {
                  kind: "tip",
                  title: "Dot for known names, brackets for dynamic ones",
                  html: "Use <code>object.property</code> when you know the property name while writing the code. Use <code>object[key]</code> when the key is stored in a variable or contains characters like spaces."
                }
              }
            ]
          }
        ],
        playground: {
          mode: "js",
          title: "Add apples to the basket object",
          task: "The basket has 2 apples and an <code>add</code> method. Call <code>basket.add(3)</code> and then print <code>basket.apples</code>. The goal output is <code>5</code>.",
          js: code("const basket = {", "  apples: 2,", "  add(amount) {", "    this.apples += amount;", "  }", "};", "", "// Call the method, then print the apple count", "console.log(basket.apples);"),
          expected: "5"
        },
        check: {
          question: "When must you use bracket notation instead of dot notation to read a property?",
          options: ["When the property name contains a space or is stored in a variable", "When the value is a number", "When the object is inside an array", "When the property was just created"],
          answer: 0,
          explain: "Dot notation only works with fixed, valid names. Brackets accept any string, including keys with spaces or keys held in a variable."
        }
      },

      {
        id: "js-10",
        title: "The DOM, events & mini project",
        summary: "Connect JavaScript to a real page: select elements, respond to clicks and build a working apple counter.",
        minutes: 10,
        goal: "Select elements with querySelector, change their content, listen for clicks and update the page in response.",
        sections: [
          {
            title: "The page as a tree",
            blocks: [
              { p: "When the browser loads HTML, it builds the <strong>DOM</strong> (Document Object Model): a tree of objects representing every element. JavaScript can read and change that tree, and the page updates instantly." },
              { p: "Use <code>document.querySelector()</code> to grab the first element that matches a CSS selector. <code>textContent</code> reads or replaces its text; <code>innerHTML</code> can replace HTML, but avoid it with user input because of security risks." },
              { code: code('<h1 id="title">Apple Basket</h1>', '<p>Apples: <span id="count">2</span></p>'), lang: "html", caption: "HTML with hooks for JavaScript" },
              { code: code('const count = document.querySelector("#count");', 'console.log(count.textContent); // "2"', 'count.textContent = "3";        // page now shows Apples: 3'), lang: "js", caption: "Select the span and update its text" },
              {
                quiz: {
                  id: "js-10-m1",
                  question: "Which method selects the first element that matches a CSS selector?",
                  options: ["<code>document.getElement()</code>", "<code>document.querySelector()</code>", "<code>document.find()</code>", "<code>window.select()</code>"],
                  answer: 1,
                  explain: "<code>document.querySelector(\"#count\")</code> returns the first element matching the selector, using the same selector syntax you learned in CSS."
                }
              }
            ]
          },
          {
            title: "Events: react to the visitor",
            blocks: [
              { p: "An <strong>event</strong> is something that happens: a click, a key press, a form submission. <code>addEventListener()</code> attaches a function to an element so that function runs whenever the event occurs." },
              { code: code('const button = document.querySelector("#add");', 'const count = document.querySelector("#count");', "let apples = 2;", "", 'button.addEventListener("click", () => {', "  apples += 1;", "  count.textContent = apples;", "});"), lang: "js", caption: "A click listener that updates the page" },
              { p: "The function passed to <code>addEventListener</code> is called a <strong>callback</strong>. It runs later, each time the event happens. To read what a visitor typed into an input, use <code>input.value</code>; to toggle a style class, use <code>element.classList.toggle(\"active\")</code>." },
              {
                quiz: {
                  id: "js-10-m2",
                  question: "What does <code>button.addEventListener(\"click\", updateCount)</code> do?",
                  options: ["Clicks the button immediately", "Calls <code>updateCount</code> once when the page loads", "Calls <code>updateCount</code> each time the button is clicked", "Changes the button's text to “click”"],
                  answer: 2,
                  explain: "<code>addEventListener</code> registers a callback. The callback runs every time the named event (here, a click) happens on that element."
                }
              }
            ]
          },
          {
            title: "Mini project: the apple counter",
            blocks: [
              { p: "Let's combine selectors, variables, functions and events. The page shows a count of 2 apples and a button. Each click adds one apple and updates the number on the page — no page reload needed." },
              { code: code('<p class="basket">Apples: <strong id="count">2</strong></p>', '<button id="add" type="button">Add an apple</button>'), lang: "html", caption: "HTML: a count and a button" },
              { code: code("let apples = 2;", 'const count = document.querySelector("#count");', 'const addButton = document.querySelector("#add");', "", 'addButton.addEventListener("click", () => {', "  apples += 1;", "  count.textContent = apples;", "});"), lang: "js", caption: "JavaScript: one click, one more apple" },
              { p: "Put the script at the end of the body or load it with <code>defer</code> so the elements exist before <code>querySelector</code> looks for them. Keeping HTML, CSS and JavaScript in separate files is a clean habit as projects grow." },
              {
                note: {
                  kind: "tip",
                  title: "Use textContent for plain text",
                  html: "<code>element.textContent = value</code> treats the value as plain text, so it is fast and safe. <code>innerHTML</code> parses HTML and should not be used with anything a visitor typed."
                }
              }
            ]
          }
        ],
        playground: {
          mode: "web",
          appleDemo: true,
          title: "Complete the apple counter",
          task: "Finish the click listener on <code>#add</code>: increase <code>apples</code> by 1 and set <code>count.textContent</code> to the new value. Press <strong>Run code</strong>, then click <strong>Add an apple</strong> in the preview.",
          html: code('<div class="basket-app">', "  <p class=\"eyebrow\">Today's basket</p>", "  <h1>Apple Basket</h1>", '  <p class="count">Apples: <strong id="count">2</strong></p>', '  <div class="actions">', '    <button id="add" type="button">Add an apple</button>', '    <button id="reset" type="button" class="secondary">Start over</button>', "  </div>", "</div>"),
          css: code("body {", "  margin: 0;", "  padding: 24px;", "  font-family: \"Segoe UI\", system-ui, sans-serif;", "  color: #1e2b24;", "  background: #fdf8ef;", "}", "", ".basket-app {", "  max-width: 360px;", "  padding: 22px;", "  border: 1px solid #e0d3be;", "  border-radius: 18px;", "  background: #fffdf8;", "}", "", ".eyebrow {", "  margin: 0 0 4px;", "  color: #993b26;", "  font-size: 11px;", "  font-weight: 700;", "  letter-spacing: 0.12em;", "  text-transform: uppercase;", "}", "", "h1 { margin: 0 0 10px; font-family: Georgia, serif; }", ".count { font-size: 20px; margin: 0 0 18px; }", "#count { color: #b84a32; font-size: 28px; }", ".actions { display: flex; flex-wrap: wrap; gap: 8px; }", "", "button {", "  padding: 10px 15px;", "  border: 0;", "  border-radius: 9px;", "  background: #1f3a2e;", "  color: #fff9ee;", "  font: inherit;", "  font-weight: 700;", "  cursor: pointer;", "}", "", "button.secondary {", "  background: transparent;", "  color: #1f3a2e;", "  border: 1px solid #c9bfae;", "}", "", "button:focus-visible { outline: 3px solid #d99a2b; outline-offset: 2px; }"),
          js: code("let apples = 2;", 'const count = document.querySelector("#count");', 'const addButton = document.querySelector("#add");', 'const resetButton = document.querySelector("#reset");', "", 'resetButton.addEventListener("click", () => {', "  apples = 2;", "  count.textContent = apples;", "});", "", 'addButton.addEventListener("click", () => {', "  // TODO: add 1 apple and update the count on the page", "", "});")
        },
        check: {
          question: "Which method selects the first element that matches a CSS selector?",
          options: ["<code>document.queryElement()</code>", "<code>document.querySelector()</code>", "<code>document.getFirst()</code>", "<code>window.findElement()</code>"],
          answer: 1,
          explain: "<code>document.querySelector(\"#add\")</code> returns the first element matching that selector, or <code>null</code> if none is found."
        }
      }
    ],
    exam: {
      title: "JavaScript Exam",
      minutes: 18,
      passMark: 70,
      description: "Twelve questions covering variables, types, operators, conditions, loops, functions, arrays, objects and the DOM.",
      questions: [
        {
          lessonId: "js-1",
          question: "Which statement prints a message to the console?",
          options: ["<code>print(\"hello\")</code>", "<code>console.log(\"hello\")</code>", "<code>console.print(\"hello\")</code>", "<code>log(\"hello\")</code>"],
          answer: 1,
          explain: "<code>console.log()</code> is the standard way to print a message for debugging in JavaScript."
        },
        {
          lessonId: "js-2",
          question: "Which keyword declares a variable that can be reassigned later?",
          options: ["<code>const</code>", "<code>let</code>", "<code>fixed</code>", "<code>final</code>"],
          answer: 1,
          explain: "<code>let</code> allows reassignment. <code>const</code> prevents reassignment after the initial value is set."
        },
        {
          lessonId: "js-2",
          question: "What is the value of <code>apples</code> after this code runs?<br><code>let apples = 2; apples += 3;</code>",
          options: ["2", "3", "5", "23"],
          answer: 2,
          explain: "<code>apples += 3</code> means <code>apples = apples + 3</code>, so 2 + 3 = 5."
        },
        {
          lessonId: "js-3",
          question: "What does <code>typeof \"2\"</code> return?",
          options: ["<code>\"number\"</code>", "<code>\"string\"</code>", "<code>\"boolean\"</code>", "<code>\"text\"</code>"],
          answer: 1,
          explain: "The quotes make \"2\" a string, so <code>typeof</code> returns \"string\"."
        },
        {
          lessonId: "js-4",
          question: "What is the value of <code>10 % 3</code>?",
          options: ["0", "1", "3", "3.33"],
          answer: 1,
          explain: "<code>%</code> gives the remainder after division. 10 divided by 3 leaves a remainder of 1."
        },
        {
          lessonId: "js-4",
          question: "Why does <code>\"2\" === 2</code> evaluate to <code>false</code>?",
          options: ["Because 2 is not a valid number", "Because strict equality compares both type and value", "Because strings are always false", "Because === ignores numbers"],
          answer: 1,
          explain: "Strict equality does not convert types. \"2\" is a string while 2 is a number, so they are not equal."
        },
        {
          lessonId: "js-5",
          question: "Which value is falsy in JavaScript?",
          options: ["<code>\"0\"</code>", "<code>\"apple\"</code>", "<code>0</code>", "<code>[]</code>"],
          answer: 2,
          explain: "The number 0 is falsy. The non-empty string \"0\" is truthy, which often surprises beginners."
        },
        {
          lessonId: "js-6",
          question: "How many times does <code>for (let i = 1; i &lt;= 3; i++)</code> run its body?",
          options: ["2 times", "3 times", "4 times", "0 times"],
          answer: 1,
          explain: "The body runs for i = 1, 2 and 3. When i becomes 4, the condition is false and the loop ends."
        },
        {
          lessonId: "js-7",
          question: "What is the purpose of the <code>return</code> keyword inside a function?",
          options: ["To print a value to the console", "To stop the whole program", "To send a value back to the code that called the function", "To create a new variable"],
          answer: 2,
          explain: "<code>return</code> ends the function and passes a value back to the caller. Printing is a separate action."
        },
        {
          lessonId: "js-8",
          question: "Which method adds a new item to the end of an array?",
          options: ["<code>pop()</code>", "<code>push()</code>", "<code>shift()</code>", "<code>unshift()</code>"],
          answer: 1,
          explain: "<code>push()</code> adds to the end. <code>unshift()</code> adds to the start, while <code>pop()</code> and <code>shift()</code> remove items."
        },
        {
          lessonId: "js-9",
          question: "Which expression correctly reads the <code>owner</code> property of an object named <code>basket</code>?",
          options: ["<code>basket.owner</code>", "<code>basket(owner)</code>", "<code>owner.basket</code>", "<code>basket[owner]</code> (where owner is not a variable)"],
          answer: 0,
          explain: "Dot notation <code>basket.owner</code> reads the property named owner. Bracket notation also works when written as <code>basket[\"owner\"]</code>."
        },
        {
          lessonId: "js-10",
          question: "Which code runs a function each time a button is clicked?",
          options: ["<code>button.click(fn)</code>", "<code>button.addEventListener(\"click\", fn)</code>", "<code>button.onClick = fn()</code>", "<code>document.click(button, fn)</code>"],
          answer: 1,
          explain: "<code>addEventListener(\"click\", fn)</code> registers fn as a callback that runs on every click of the element."
        }
      ]
    }
  });
})();
