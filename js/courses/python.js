(function () {
  const code = ZTC.code;

  ZTC_COURSES.push({
    id: "python",
    order: 5,
    title: "Python Programming",
    shortName: "Python",
    icon: "Py",
    accent: "#2c6b54",
    tint: "#dcebe3",
    level: "Beginner to Intermediate",
    kicker: "Programming · Course 05",
    summary: "Learn to program in Python from print() to dictionaries, functions, error handling and a real capstone project.",
    description: "Python is famous for being readable and beginner-friendly, yet it powers automation, data science, web apps and more. You will write real Python in the browser as you learn variables, strings, decisions, loops, lists, dictionaries, functions and error handling — finishing with an Apple Stand Inventory project.",
    outcomes: [
      "Write and run Python programs with variables and clear output",
      "Make decisions and repeat work with if statements and loops",
      "Store collections of data in lists, tuples, dictionaries and sets",
      "Break programs into reusable functions with parameters and return values",
      "Handle errors gracefully and combine everything in a capstone project"
    ],
    lessons: [
      {
        id: "py-1",
        title: "What is Python?",
        summary: "Meet one of the world's most readable programming languages and run your first line.",
        minutes: 5,
        goal: "Explain what Python is used for, write a print statement, and see why indentation matters.",
        sections: [
          {
            title: "A language designed to be read",
            blocks: [
              { p: "<strong>Python</strong> is a popular programming language known for reading almost like English. It is used for websites, automation, data analysis, artificial intelligence and plenty more. Unlike HTML, it is a real programming language: it can calculate, remember values and make decisions." },
              { p: "A Python program is a list of instructions stored in a <code>.py</code> file. Python runs them from top to bottom. To display something, call the <code>print()</code> function and put the text in quotes inside the parentheses." },
              { code: code('print("Hello, apples!")', "print(2 + 3)"), lang: "python", caption: "Your first Python program", result: "Hello, apples!\n5" },
              { p: "Text in quotes is called a <strong>string</strong>. Numbers do not need quotes, so <code>2 + 3</code> is calculated before it is printed. You can leave notes for humans with the <code>#</code> symbol; Python ignores everything after it on that line." },
              {
                quiz: {
                  id: "py-1-m1",
                  question: "Which function displays a value on the screen in Python?",
                  options: ["<code>console.log()</code>", "<code>print()</code>", "<code>display()</code>", "<code>echo()</code>"],
                  answer: 1,
                  explain: "<code>print()</code> shows values as text. <code>console.log()</code> is JavaScript, not Python."
                }
              }
            ]
          },
          {
            title: "Indentation is part of the grammar",
            blocks: [
              { p: "Python does not use curly braces to group lines. Instead, it uses <strong>indentation</strong> — spaces at the start of a line. Lines that belong together share the same indentation. By convention, one level is four spaces." },
              { code: code("apples = 2", "", "if apples > 0:", '    print("We have apples!")', "    print(f\"Count: {apples}\")", "", 'print("This line is outside the if.")'), lang: "python", caption: "Indented lines belong inside the if block", result: "We have apples!\nCount: 2\nThis line is outside the if." },
              { p: "If the indentation is missing or mixed up, Python raises an error. That strictness is a feature: Python code looks tidy everywhere, and blocks of logic are easy to spot." },
              {
                quiz: {
                  id: "py-1-m2",
                  question: "How does Python know which lines belong inside an <code>if</code> block?",
                  options: ["By curly braces <code>{ }</code>", "By indentation (leading spaces)", "By a semicolon at the end", "By the keyword <code>end</code>"],
                  answer: 1,
                  explain: "Python uses indentation to group lines into blocks. Curly braces are used by JavaScript and many other languages instead."
                }
              }
            ]
          },
          {
            title: "Running Python",
            blocks: [
              { p: "On a computer you might run a file with <code>python hello.py</code> or use an editor like VS Code or IDLE. In this course, your browser includes a small Python interpreter, so you can press <strong>Run code</strong> and see the output straight away." },
              { code: code("# This is a comment. Python ignores it.", 'print("Maya\'s Apple Stand")', 'print("We have 2 apples.")'), lang: "python", caption: "Comments explain the code to humans", result: "Maya's Apple Stand\nWe have 2 apples." },
              {
                note: {
                  kind: "tip",
                  title: "Type it, don't just read it",
                  html: "You learn programming with your fingers. After each lesson, retype one example yourself and change a value to see what happens."
                }
              }
            ]
          }
        ],
        playground: {
          mode: "python",
          title: "Your first Python program",
          task: "Change the <code>print()</code> line so the program prints exactly <code>Hello, Python!</code>. Press <strong>Run code</strong>.",
          python: code('print("Hello, basket!")'),
          expected: "Hello, Python!"
        },
        check: {
          question: "What is the job of Python's <code>print()</code> function?",
          options: ["It asks the user a question", "It displays a value on the screen", "It saves a file", "It repeats code"],
          answer: 1,
          explain: "<code>print()</code> displays whatever you pass to it. It does not ask for input; that is <code>input()</code>."
        }
      },

      {
        id: "py-2",
        title: "Variables & data types",
        summary: "Store numbers, text and true/false values in named variables and convert between types.",
        minutes: 7,
        goal: "Create variables without a declaration keyword, name them in snake_case, and check and convert their types.",
        sections: [
          {
            title: "Names for values",
            blocks: [
              { p: "A <strong>variable</strong> is a name that refers to a value. In Python you do not write <code>let</code> or <code>var</code> — just choose a name, write <code>=</code>, and put the value on the right. Python works out the type by itself." },
              { code: code("owner = 'Maya'", "apples = 2", "price = 1.5", "is_open = True", "", "print(owner, apples, price, is_open)"), lang: "python", caption: "Four variables of four different types", result: "Maya 2 1.5 True" },
              { p: "Use <strong>snake_case</strong> for variable names: lowercase words joined by underscores, such as <code>apple_count</code>. Names cannot start with a digit, cannot contain spaces, and are case-sensitive, so <code>Apples</code> and <code>apples</code> are different variables." },
              {
                quiz: {
                  id: "py-2-m1",
                  question: "Which of these is a valid Python variable name?",
                  options: ["<code>2apples</code>", "<code>apple-count</code>", "<code>apple_count</code>", "<code>apple count</code>"],
                  answer: 2,
                  explain: "<code>apple_count</code> uses snake_case, starts with a letter and contains only letters and underscores, which is the Python convention."
                }
              }
            ]
          },
          {
            title: "The core data types",
            blocks: [
              { p: "The four types you will use first are <code>int</code> (whole numbers like 2), <code>float</code> (numbers with a decimal point like 1.5), <code>str</code> (text inside quotes) and <code>bool</code> (<code>True</code> or <code>False</code>, with capital first letters)." },
              { code: code("print(type(2))        # <class 'int'>", "print(type(1.5))      # <class 'float'>", 'print(type("apple"))  # <class \'str\'>', "print(type(True))     # <class 'bool'>"), lang: "python", caption: "type() tells you what kind of value you have", result: "<class 'int'>\n<class 'float'>\n<class 'str'>\n<class 'bool'>" },
              { p: "Python is dynamically typed: the same variable can hold a number now and a string a moment later. That is flexible, but it means you should choose clear names and convert values on purpose when needed." },
              {
                quiz: {
                  id: "py-2-m2",
                  question: "What does <code>type(3.0)</code> return?",
                  options: ["<code>int</code>", "<code>float</code>", "<code>str</code>", "<code>bool</code>"],
                  answer: 1,
                  explain: "Any number written with a decimal point, even <code>3.0</code>, is a <code>float</code> in Python."
                }
              }
            ]
          },
          {
            title: "Converting between types",
            blocks: [
              { p: "Values from users or text files often arrive as strings, even when they look like numbers. Use <code>int()</code>, <code>float()</code> or <code>str()</code> to convert a value into the type you need." },
              { code: code('count_text = "2"', "count = int(count_text)", "print(count + 3)          # 5: now it is a number", "", "price = str(1.5)", 'print("Price: $" + price)  # Price: $1.5', "", 'print(int("2") + int("3")) # 5', 'print("2" + "3")           # 23: joining text'), lang: "python", caption: "int(), float() and str() convert values", result: "5\nPrice: $1.5\n5\n23" },
              { p: "<code>int(\"apple\")</code> fails with a <code>ValueError</code> because the text is not a number. Convert only values that really can be converted, and validate user input later when you learn about errors." },
              {
                note: {
                  kind: "warning",
                  title: "Quotes make text",
                  html: "<code>2</code> is a number you can do maths with. <code>\"2\"</code> is text; <code>\"2\" + 3</code> raises a TypeError because Python will not guess what you meant."
                }
              }
            ]
          }
        ],
        playground: {
          mode: "python",
          title: "Turn text into a number",
          task: "The apples count starts as the string <code>'2'</code>. Convert it to an integer with <code>int()</code>, add 3 more apples, and print the result. The goal output is <code>5</code>.",
          python: code("apples_text = '2'", "apples = apples_text", "", "# Convert apples to an int, then add 3", "print(apples + 3)"),
          expected: "5"
        },
        check: {
          question: "Which function converts the string <code>\"5\"</code> into a whole number?",
          options: ["<code>str(\"5\")</code>", "<code>int(\"5\")</code>", "<code>print(\"5\")</code>", "<code>float(\"five\")</code>"],
          answer: 1,
          explain: "<code>int()</code> converts a value to an integer when possible: <code>int(\"5\")</code> gives <code>5</code>."
        }
      },

      {
        id: "py-3",
        title: "Strings & input/output",
        summary: "Format messages beautifully with f-strings and ask the person using your program for input.",
        minutes: 8,
        goal: "Use f-strings, common string methods and input(), remembering to convert numeric input with int().",
        sections: [
          {
            title: "Strings are flexible",
            blocks: [
              { p: "A string is text inside single or double quotes. Once you have a string, you can find its length with <code>len()</code>, grab characters by index starting at 0, or use methods that return a changed copy: <code>.upper()</code>, <code>.lower()</code>, <code>.title()</code> and <code>.strip()</code>." },
              { code: code("name = 'maya'", "print(len(name))          # 4", "print(name.title())       # Maya", "print(name.upper())       # MAYA", "print(name[0])            # m  (first character)", "print(name[-1])           # a  (last character)", "print('  hi  '.strip())   # hi (spaces removed)"), lang: "python", caption: "Useful things to do with a string", result: "4\nMaya\nMAYA\nm\na\nhi" },
              {
                quiz: {
                  id: "py-3-m1",
                  question: "What is the index of the first character in a Python string?",
                  options: ["1", "0", "-1", "It depends on the length"],
                  answer: 1,
                  explain: "Like lists, strings count from index 0. Negative indexes count from the end, so <code>-1</code> is the last character."
                }
              }
            ]
          },
          {
            title: "f-strings: text with values inside",
            blocks: [
              { p: "An <strong>f-string</strong> starts with the letter <code>f</code> before the opening quote. Inside it, curly braces <code>{ }</code> hold expressions that Python replaces with their values. It is the clearest way to build a message from variables." },
              { code: code("name = 'Maya'", "apples = 2", 'print(f"{name} has {apples} apples.")', 'print(f"Next week: {apples + 3} apples.")'), lang: "python", caption: "Put values inside curly braces", result: "Maya has 2 apples.\nNext week: 5 apples." },
              {
                quiz: {
                  id: "py-3-m2",
                  question: "Which f-string correctly prints <code>2 apples</code>?",
                  options: ["<code>f\"{apples} apples\"</code>", "<code>f\"apples\"</code>", "<code>\"{apples} apples\".format</code>", "<code>print(apples + \" apples\")</code>"],
                  answer: 0,
                  explain: "<code>f\"{apples} apples\"</code> starts with <code>f</code> and wraps the variable name in curly braces so its value is inserted."
                }
              }
            ]
          },
          {
            title: "Asking for input",
            blocks: [
              { p: "The <code>input()</code> function pauses the program, shows a prompt, and waits for the user to type something. It <strong>always returns a string</strong> — even if the user types <code>2</code>. To do maths with it, wrap it in <code>int()</code> or <code>float()</code>." },
              { code: code('name = input("Your name: ")', 'apples = int(input("How many apples? "))', 'print(f"{name} has {apples} apples.")'), lang: "python", caption: "Reading text and a number from the user", result: "Your name: Maya\nHow many apples? 2\nMaya has 2 apples." },
              { p: "Without <code>int()</code>, <code>apples</code> would be the string <code>\"2\"</code>, and trying to add or compare it as a number would cause a TypeError. In our playground you will see a <strong>Program inputs</strong> box beneath the editor: type one answer per line instead of a keyboard prompt." },
              {
                note: {
                  kind: "tip",
                  title: "Input is always text",
                  html: "Remember this one sentence: <code>input()</code> gives you a string. Use <code>int(input(...))</code> for whole numbers and <code>float(input(...))</code> for decimals."
                }
              }
            ]
          }
        ],
        playground: {
          mode: "python",
          title: "Ask for a name and a number",
          task: "Fix the second input with <code>int()</code> and replace the last line with an f-string so the program prints <code>{name} has {apples} apples.</code> Use the two inputs already waiting in the box (Maya, then 2).",
          python: code('name = input("Your name: ")', 'print(f"Hello, {name}!")', 'apples = input("How many apples? ")', 'print(f"{name} has {apples + 2} apples.")'),
          inputs: "Maya\n2",
          expected: "Your name: Maya\nHello, Maya!\nHow many apples? 2\nMaya has 2 apples."
        },
        check: {
          question: "What type of value does <code>input()</code> always return?",
          options: ["<code>int</code>", "<code>float</code>", "<code>str</code>", "It depends on what the user types"],
          answer: 2,
          explain: "<code>input()</code> always returns a string. Convert it with <code>int()</code> or <code>float()</code> when you need a number."
        }
      },

      {
        id: "py-4",
        title: "Numbers & operators",
        summary: "Calculate with confidence: division, remainders, powers, comparisons and logical operators.",
        minutes: 7,
        goal: "Use Python's arithmetic, comparison and logical operators, and explain the difference between / and //.",
        sections: [
          {
            title: "Arithmetic in Python",
            blocks: [
              { p: "Python uses <code>+</code>, <code>-</code>, <code>*</code> and <code>/</code> for the usual arithmetic. Two operators are especially handy: <code>//</code> is <strong>floor division</strong> (it throws away the fraction) and <code>%</code> is the <strong>remainder</strong>. <code>**</code> raises a number to a power." },
              { code: code("print(7 / 2)    # 3.5  (true division always gives a float)", "print(7 // 2)   # 3    (how many whole times 2 fits)", "print(7 % 2)    # 1    (what is left over)", "print(2 ** 3)   # 8    (2 to the power of 3)", "print(2 + 3 * 4) # 14  (multiplication first)"), lang: "python", caption: "The arithmetic operators", result: "3.5\n3\n1\n8\n14" },
              { p: "Multiplication and division happen before addition and subtraction, unless parentheses change the order. <code>2 + 3 * 4</code> is 14, while <code>(2 + 3) * 4</code> is 20." },
              {
                quiz: {
                  id: "py-4-m1",
                  question: "What is the value of <code>7 // 2</code>?",
                  options: ["3.5", "3", "4", "1"],
                  answer: 1,
                  explain: "<code>//</code> performs floor division: 2 fits into 7 three whole times, so the result is 3 (an integer)."
                }
              }
            ]
          },
          {
            title: "Remainders and assignment shortcuts",
            blocks: [
              { p: "The remainder operator <code>%</code> is perfect for questions like “how many apples are left after sharing them equally?”. To update a variable using its old value, use <code>+=</code>, <code>-=</code>, <code>*=</code> or <code>/=</code>. Python has no <code>++</code> operator, so write <code>apples += 1</code>." },
              { code: code("apples = 9", "friends = 2", "", 'print(f"Each friend gets {apples // friends} apples")', 'print(f"Left over: {apples % friends}")', "", "total = 2", "total += 3    # same as total = total + 3", "total *= 2    # 10", "print(total)"), lang: "python", caption: "Sharing apples and updating variables", result: "Each friend gets 4 apples\nLeft over: 1\n10" },
              {
                quiz: {
                  id: "py-4-m2",
                  question: "Which operator gives the remainder after division?",
                  options: ["<code>/</code>", "<code>//</code>", "<code>%</code>", "<code>**</code>"],
                  answer: 2,
                  explain: "<code>%</code> returns the remainder. <code>//</code> gives the whole-number quotient, <code>/</code> gives a float, and <code>**</code> is a power."
                }
              }
            ]
          },
          {
            title: "Comparisons and logic",
            blocks: [
              { p: "Comparison operators — <code>==</code> (equal), <code>!=</code> (not equal), <code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code>, <code>&gt;=</code> — produce <code>True</code> or <code>False</code>. Combine them with <code>and</code>, <code>or</code> and <code>not</code>." },
              { code: code("apples = 2", "is_open = True", "", "print(apples == 2)              # True", "print(apples != 0)              # True", "print(apples > 0 and is_open)   # True", "print(apples == 0 or apples == 1) # False", "print(not is_open)              # False"), lang: "python", caption: "Comparisons and logical operators return booleans", result: "True\nTrue\nTrue\nFalse\nFalse" },
              { p: "Use <code>==</code> to compare values, not <code>=</code>, which assigns. In Python the words <code>and</code>, <code>or</code> and <code>not</code> are used instead of the symbols <code>&amp;&amp;</code>, <code>||</code> and <code>!</code> you may have seen in JavaScript." },
              {
                note: {
                  kind: "tip",
                  title: "Use Python's built-ins",
                  html: "Python has handy built-in functions like <code>round(3.14159, 2)</code>, <code>abs(-5)</code>, <code>min(2, 5, 1)</code> and <code>max(2, 5, 1)</code>. Reach for them before writing your own helper."
                }
              }
            ]
          }
        ],
        playground: {
          mode: "python",
          title: "Share 9 apples between 2 friends",
          task: "Use <code>//</code> and <code>%</code> to print the two lines shown in the goal. Each friend gets the whole apples; the remainder is left over.",
          python: code("apples = 9", "friends = 2", "", "# Print how many whole apples each friend gets", "# Then print how many are left over", ""),
          expected: "Each friend: 4\nLeft over: 1"
        },
        check: {
          question: "In Python 3, what type of result does <code>7 / 2</code> produce?",
          options: ["An integer, 3", "A float, 3.5", "A string, \"3.5\"", "A boolean, True"],
          answer: 1,
          explain: "The single slash <code>/</code> always performs true division and produces a float: <code>7 / 2</code> is <code>3.5</code>. Use <code>//</code> for whole-number division."
        }
      },

      {
        id: "py-5",
        title: "Conditionals",
        summary: "Teach your program to choose between paths with if, elif and else.",
        minutes: 7,
        goal: "Write if / elif / else statements with correct indentation and predict which branch runs.",
        sections: [
          {
            title: "If, elif, else",
            blocks: [
              { p: "Use an <code>if</code> statement when code should run only under a condition. Add <code>elif</code> (“else if”) for another condition to check when the first is false, and <code>else</code> for everything that is left. Each condition ends with a colon, and the indented lines below it form the block." },
              { code: code("apples = 2", "", "if apples == 0:", '    print("Sold out")', "elif apples == 1:", '    print("Last apple")', "else:", '    print("Plenty to share")'), lang: "python", caption: "One of these branches will run", result: "Plenty to share" },
              { p: "Python checks conditions from top to bottom and runs only the first matching block, then skips the rest. If no condition matches and there is no <code>else</code>, nothing in the chain runs." },
              {
                quiz: {
                  id: "py-5-m1",
                  question: "Which keyword checks another condition when the previous <code>if</code> was false?",
                  options: ["<code>else if</code>", "<code>elif</code>", "<code>elseif</code>", "<code>otherwise</code>"],
                  answer: 1,
                  explain: "Python spells “else if” as <code>elif</code>. You can use as many <code>elif</code> branches as you need, followed by at most one <code>else</code>."
                }
              }
            ]
          },
          {
            title: "Predicting the branch",
            blocks: [
              { p: "Read an <code>if</code> chain like a decision tree. Replace each comparison with <code>True</code> or <code>False</code>, then take the first true path. With <code>apples = 1</code>, the first condition is false, the second is true, so “Last apple” is printed." },
              { code: code("apples = 0", "is_open = True", "", "if not is_open:", '    print("The stand is closed")', "elif apples == 0:", '    print("Sold out for today")', "elif apples < 3:", '    print("Almost gone!")', "else:", '    print("Come and get them!")'), lang: "python", caption: "Only the first true branch runs", result: "Sold out for today" },
              {
                quiz: {
                  id: "py-5-m2",
                  question: "With <code>apples = 1</code> and <code>is_open = True</code> in the code above, what is printed?",
                  options: ["The stand is closed", "Sold out for today", "Almost gone!", "Come and get them!"],
                  answer: 2,
                  explain: "<code>not is_open</code> is false, <code>apples == 0</code> is false, and <code>apples &lt; 3</code> is true, so “Almost gone!” is printed."
                }
              }
            ]
          },
          {
            title: "Truthiness and shortcuts",
            blocks: [
              { p: "Python treats empty and zero values as false in a condition: <code>0</code>, <code>\"\"</code>, <code>[]</code>, <code>{}</code>, <code>None</code> and of course <code>False</code>. Non-empty strings, non-zero numbers and non-empty lists are truthy. That lets you write <code>if apples:</code> to mean “if apples is not zero”." },
              { code: code("apples = 2", "", "if apples:", '    print("We have apples")', "", "# Conditional expression (a one-line if/else)", 'status = "Available" if apples > 0 else "Sold out"', "print(status)", "", "# Combine conditions", 'if apples >= 2 and status == "Available":', '    print("Ready to share")'), lang: "python", caption: "Truthy values, a conditional expression and and", result: "We have apples\nAvailable\nReady to share" },
              {
                note: {
                  kind: "warning",
                  title: "Watch your colons and spaces",
                  html: "Every <code>if</code>, <code>elif</code> and <code>else</code> line needs a colon at the end, and the lines inside must be indented. Forgetting either causes a <code>SyntaxError</code> or <code>IndentationError</code>."
                }
              }
            ]
          }
        ],
        playground: {
          mode: "python",
          title: "Fix the stock sign",
          task: "There are 2 apples. Change the first condition so the program prints <code>2 or more apples</code> when there are 2 or more. The goal output is <code>2 or more apples</code>.",
          python: code("apples = 2", "", "if apples > 2:", '    print("2 or more apples")', "elif apples == 1:", '    print("One apple")', "else:", '    print("Sold out")'),
          expected: "2 or more apples"
        },
        check: {
          question: "Which value is falsy in a Python condition?",
          options: ["<code>\"apple\"</code>", "<code>[1, 2]</code>", "<code>0</code>", "<code>\"0\"</code>"],
          answer: 2,
          explain: "The number <code>0</code> is falsy. The non-empty string <code>\"0\"</code> and the non-empty list are truthy."
        }
      },

      {
        id: "py-6",
        title: "Loops",
        summary: "Repeat work with for loops and range(), count down with while, and build totals as you go.",
        minutes: 7,
        goal: "Write for loops with range() and for...in over lists, use while loops safely, and accumulate a result.",
        sections: [
          {
            title: "For loops and range()",
            blocks: [
              { p: "A <code>for</code> loop repeats a block once for each item in a sequence. <code>range(start, stop)</code> produces numbers from <code>start</code> up to, but <strong>not including</strong>, <code>stop</code>. So <code>range(1, 4)</code> gives 1, 2 and 3." },
              { code: code("for crate in range(1, 4):", '    print(f"Crate {crate}")', "", "total = 0", "for crate in range(1, 4):", "    total += 3", 'print(f"Total apples: {total}")'), lang: "python", caption: "Counting crates and adding them up", result: "Crate 1\nCrate 2\nCrate 3\nTotal apples: 9" },
              { p: "The loop variable (<code>crate</code> here) takes the next value in each round. After the loop finishes, the variable still holds the last value, but the real result you usually want is the accumulator <code>total</code>, built up inside the loop." },
              {
                quiz: {
                  id: "py-6-m1",
                  question: "Which numbers does <code>range(1, 4)</code> produce?",
                  options: ["1, 2, 3, 4", "1, 2, 3", "0, 1, 2, 3", "2, 3, 4"],
                  answer: 1,
                  explain: "<code>range</code> stops just before the second argument, so <code>range(1, 4)</code> gives 1, 2 and 3."
                }
              }
            ]
          },
          {
            title: "Looping over data and using while",
            blocks: [
              { p: "A <code>for</code> loop can walk through any sequence, including a list or a string. A <code>while</code> loop repeats as long as a condition stays true — perfect when you do not know how many rounds you need in advance." },
              { code: code("basket = ['apple', 'pear', 'apple']", "", "for fruit in basket:", '    print(f"Found: {fruit}")', "", "apples = 3", "while apples > 0:", '    print(f"Apples left: {apples}")', "    apples -= 1"), lang: "python", caption: "for...in visits each item; while counts down", result: "Found: apple\nFound: pear\nFound: apple\nApples left: 3\nApples left: 2\nApples left: 1" },
              { p: "With <code>range(5)</code> you get 0 to 4. With <code>range(0, 10, 2)</code> you get 0, 2, 4, 6, 8, because the third argument is the step. Make sure a <code>while</code> loop changes something that eventually makes its condition false." },
              {
                quiz: {
                  id: "py-6-m2",
                  question: "Which loop keeps repeating as long as its condition is true?",
                  options: ["<code>for</code>", "<code>while</code>", "<code>repeat</code>", "<code>until</code>"],
                  answer: 1,
                  explain: "A <code>while</code> loop checks its condition before every round and continues while it is true. If nothing changes the condition, it never ends."
                }
              }
            ]
          },
          {
            title: "break, continue and nested loops",
            blocks: [
              { p: "<code>break</code> exits a loop immediately; <code>continue</code> skips the rest of the current round and moves to the next one. A loop inside another loop is called nested, and the inner loop finishes completely for every round of the outer loop." },
              { code: code("for crate in range(1, 5):", "    if crate == 2:", "        continue   # skip crate 2", "    if crate == 4:", "        break      # stop before crate 4", '    print(f"Packing crate {crate}")', "", "# Nested loop: 2 rows of 3 apples", "for row in range(2):", "    for apple in range(3):", '        print("apple", end=" ")', "    print()"), lang: "python", caption: "Skipping, stopping and nesting", result: "Packing crate 1\nPacking crate 3\napple apple apple \napple apple apple " },
              {
                note: {
                  kind: "tip",
                  title: "Name your loop variable well",
                  html: "Use <code>for apple in basket</code> rather than <code>for x in basket</code>. The loop reads almost like a sentence and future-you will understand it faster."
                }
              }
            ]
          }
        ],
        playground: {
          mode: "python",
          title: "Count apples in four crates",
          task: "Each crate holds 3 apples. Change the loop so it packs 4 crates instead of 2, then print the total. The goal output is <code>12</code>.",
          python: code("total = 0", "", "for crate in range(1, 3):", "    total += 3", "", "print(total)"),
          expected: "12"
        },
        check: {
          question: "Which numbers does <code>range(1, 4)</code> produce?",
          options: ["1, 2, 3, 4", "1, 2, 3", "0, 1, 2, 3", "4"],
          answer: 1,
          explain: "<code>range(start, stop)</code> includes the start but excludes the stop, so it yields 1, 2 and 3."
        }
      },

      {
        id: "py-7",
        title: "Lists & tuples",
        summary: "Store many values in order, change lists freely, and use tuples for data that should stay fixed.",
        minutes: 8,
        goal: "Create and modify lists, use indexing and slicing, and explain when to use a tuple instead of a list.",
        sections: [
          {
            title: "Lists hold an ordered collection",
            blocks: [
              { p: "A <strong>list</strong> stores several values in order inside square brackets. Indexes start at 0, and negative indexes count from the end. Lists are <strong>mutable</strong>, so you can change, add and remove items after creating them." },
              { code: code("basket = ['apple', 'apple', 'pear']", "print(basket[0])      # apple", "print(basket[-1])     # pear (last item)", "print(len(basket))    # 3", "basket[1] = 'green apple'", "print(basket)         # ['apple', 'green apple', 'pear']"), lang: "python", caption: "Indexing, length and updating a list", result: "apple\npear\n3\n['apple', 'green apple', 'pear']" },
              { p: "A <strong>slice</strong> copies a range of items: <code>basket[0:2]</code> gives a new list with the items at indexes 0 and 1. The end index is not included. <code>basket[:2]</code> starts from the beginning, and <code>basket[1:]</code> runs to the end." },
              {
                quiz: {
                  id: "py-7-m1",
                  question: "Which method adds a single item to the end of a list?",
                  options: ["<code>.add()</code>", "<code>.append()</code>", "<code>.push()</code>", "<code>.insert()</code>"],
                  answer: 1,
                  explain: "<code>append()</code> adds one item to the end. <code>add()</code> is for sets, <code>push()</code> is JavaScript, and <code>insert()</code> needs an index."
                }
              }
            ]
          },
          {
            title: "Changing and inspecting lists",
            blocks: [
              { p: "Python lists come with useful methods: <code>.append(x)</code> adds one item at the end; <code>.extend([...])</code> adds several; <code>.insert(i, x)</code> puts an item at index <code>i</code>; <code>.remove(x)</code> removes the first matching value; <code>.pop()</code> removes and returns the last item. Use <code>x in list</code> to check membership." },
              { code: code("basket = ['apple', 'apple']", "basket.append('pear')", "basket.extend(['plum', 'pear'])", "print(basket)          # ['apple', 'apple', 'pear', 'plum', 'pear']", "print('plum' in basket) # True", "basket.remove('pear')  # removes the first 'pear' only", "last = basket.pop()    # removes and returns the last item", "print(last, len(basket)) # pear 3"), lang: "python", caption: "Common list methods", result: "['apple', 'apple', 'pear', 'plum', 'pear']\nTrue\npear 3" },
              { p: "You can sort a list of numbers or strings with <code>.sort()</code>, or get a sorted copy with <code>sorted(list)</code>. Lists can also contain other lists, which is how you build simple tables and grids." },
              {
                quiz: {
                  id: "py-7-m2",
                  question: "How do you access the FIRST item of <code>basket = [\"apple\", \"pear\"]</code>?",
                  options: ["<code>basket[1]</code>", "<code>basket[0]</code>", "<code>basket.first</code>", "<code>basket[-2]</code>"],
                  answer: 1,
                  explain: "Python indexes start at 0, so the first item is <code>basket[0]</code>. <code>basket[1]</code> is the second item."
                }
              }
            ]
          },
          {
            title: "Tuples: ordered and unchangeable",
            blocks: [
              { p: "A <strong>tuple</strong> looks like a list but uses parentheses. Once created, it cannot be changed — it is <strong>immutable</strong>. Use tuples for fixed groups of values, such as coordinates or a basket's size (width, height), and lists for collections that grow or change." },
              { code: code("size = (12, 8)          # width, height", "print(size[0])         # 12", "size[0] = 20           # TypeError: tuples cannot be changed", "", "point = (2, 5)", "apples, pears = point  # unpacking", "print(apples, pears)   # 2 5", "", "# Lists are for changing collections", "basket = list(size)    # [12, 8]", "basket.append(10)"), lang: "python", caption: "Tuples protect values from accidental change", result: "12\n2 5" },
              {
                note: {
                  kind: "tip",
                  title: "Choose by intent",
                  html: "If the collection should grow, shrink or be edited, use a list. If it is a fixed record that should never change, use a tuple."
                }
              }
            ]
          }
        ],
        playground: {
          mode: "python",
          title: "Add a pear to the basket",
          task: "Add <code>'pear'</code> to the end of the list with <code>append()</code>. Then print the last item (<code>basket[-1]</code>) and the length. The goal output is <code>pear</code> on line 1 and <code>3</code> on line 2.",
          python: code("basket = ['apple', 'apple']", "", "# Add a pear below", "", "print(basket[-1])", "print(len(basket))"),
          expected: "pear\n3"
        },
        check: {
          question: "Which statement about tuples is true?",
          options: ["Tuples can be changed after creation with append()", "Tuples are ordered but cannot be changed after creation", "Tuples can only hold numbers", "Tuples use square brackets"],
          answer: 1,
          explain: "Tuples are ordered and immutable. You cannot add, remove or replace items once a tuple is created; lists are used when you need to change things."
        }
      },

      {
        id: "py-8",
        title: "Dictionaries & sets",
        summary: "Look up values by name with dictionaries and keep only unique items with sets.",
        minutes: 8,
        goal: "Create dictionaries, read and update values safely with get(), loop through items, and use sets for unique collections.",
        sections: [
          {
            title: "Dictionaries: key → value",
            blocks: [
              { p: "A <strong>dictionary</strong> stores pairs of keys and values inside curly braces. Instead of looking up an item by its position, you look it up by its key. Dictionaries are perfect for labelled data, such as prices by fruit name or apple counts by basket." },
              { code: code("prices = {'apple': 1.0, 'pear': 1.5}", "print(prices['apple'])       # 1.0", "prices['apple'] = 1.2       # update a value", "prices['plum'] = 2.0        # add a new key", 'print("plum" in prices)       # True', "print(prices)"), lang: "python", caption: "Creating, reading and updating a dictionary", result: "1.0\nTrue\n{'apple': 1.2, 'pear': 1.5, 'plum': 2.0}" },
              { p: "Reading a missing key with square brackets raises a <code>KeyError</code>. Use <code>.get(key, default)</code> when a key might not exist: it returns the default instead of crashing." },
              {
                quiz: {
                  id: "py-8-m1",
                  question: "Which expression safely returns <code>0</code> if <code>\"plum\"</code> is not in the <code>prices</code> dictionary?",
                  options: ["<code>prices[\"plum\"]</code>", "<code>prices.get(\"plum\", 0)</code>", "<code>prices.plum</code>", "<code>prices.find(\"plum\")</code>"],
                  answer: 1,
                  explain: "<code>get(key, default)</code> returns the value if the key exists, or the default value if it does not. Square brackets would raise a KeyError for a missing key."
                }
              }
            ]
          },
          {
            title: "Looping through a dictionary",
            blocks: [
              { p: "To visit every entry, loop over <code>.items()</code>, which gives you each key and value together. Use <code>.keys()</code> for just the keys and <code>.values()</code> for just the values. <code>len()</code>, <code>in</code> and <code>.get()</code> work on dictionaries too." },
              { code: code("basket = {'apple': 2, 'pear': 1}", "", "for fruit, count in basket.items():", '    print(f"{fruit}: {count}")', "", 'basket["apple"] += 3', 'print(f"Total fruit: {sum(basket.values())}")', 'print(f"Apples: {basket.get(\'apple\', 0)}")'), lang: "python", caption: "Looping with items() and summing values", result: "apple: 2\npear: 1\nTotal fruit: 6\nApples: 5" },
              { p: "Dictionaries are mutable: assign to an existing key to update it, or to a new key to add it. Remove an entry with <code>del basket[\"pear\"]</code> or <code>basket.pop(\"pear\")</code>. Since Python 3.7, dictionaries remember the order in which keys were inserted." },
              {
                quiz: {
                  id: "py-8-m2",
                  question: "What does <code>basket.items()</code> give you when looping?",
                  options: ["Only the keys", "Only the values", "Both keys and values together", "A sorted copy of the dictionary"],
                  answer: 2,
                  explain: "<code>.items()</code> yields <code>(key, value)</code> pairs, so you can write <code>for fruit, count in basket.items():</code>."
                }
              }
            ]
          },
          {
            title: "Sets: only unique items",
            blocks: [
              { p: "A <strong>set</strong> is an unordered collection with no duplicates. Create one with curly braces containing values (no colons), or with <code>set()</code> for an empty set. Adding a value that already exists changes nothing, which makes sets perfect for removing duplicates and checking membership quickly." },
              { code: code("visitors = {'Maya', 'Leo', 'Maya', 'Ava'}", "print(len(visitors))         # 3: duplicate ignored", "print('Leo' in visitors)     # True", "visitors.add('Sam')", "visitors.discard('Maya')", "print(len(visitors))         # 3", "", "basket = ['apple', 'pear', 'apple']", "print(set(basket))           # {'apple', 'pear'} (order may vary)"), lang: "python", caption: "Sets remove duplicates automatically", result: "3\nTrue\n3\n{'apple', 'pear'}" },
              {
                note: {
                  kind: "tip",
                  title: "Which collection should I use?",
                  html: "Use a <strong>list</strong> for an ordered collection you may edit, a <strong>tuple</strong> for a fixed ordered record, a <strong>dictionary</strong> for labelled lookups by key, and a <strong>set</strong> when you only care about unique items or fast membership tests."
                }
              }
            ]
          }
        ],
        playground: {
          mode: "python",
          title: "Update the basket dictionary",
          task: "The basket dictionary starts with 2 apples and 1 pear. Add 3 more apples to <code>basket['apple']</code>, then let the existing print statement show the total number of fruit. The goal output is <code>6</code>.",
          python: code("basket = {'apple': 2, 'pear': 1}", "", "# Add 3 more apples below", "", "print(basket['apple'] + basket['pear'])"),
          expected: "6"
        },
        check: {
          question: "What does <code>prices.get(\"plum\", 0)</code> return when <code>\"plum\"</code> is not a key in <code>prices</code>?",
          options: ["It raises a KeyError", "<code>None</code>", "<code>0</code>", "<code>\"plum\"</code>"],
          answer: 2,
          explain: "<code>get(key, default)</code> returns the default value you supplied — here <code>0</code> — when the key is missing."
        }
      },

      {
        id: "py-9",
        title: "Functions",
        summary: "Package a job into a named function that takes inputs, returns a result and can be reused anywhere.",
        minutes: 8,
        goal: "Define functions with def, pass arguments, use defaults and keyword arguments, and return values.",
        sections: [
          {
            title: "Defining and calling a function",
            blocks: [
              { p: "A <strong>function</strong> is a named block of code that performs one job. Define it with <code>def</code>, a name, parentheses for parameters, and a colon. The indented body runs only when you <strong>call</strong> the function by writing its name with parentheses." },
              { code: code("def basket_total(crates, per_crate=3):", '    """Return the total number of apples."""', "    return crates * per_crate", "", "print(basket_total(4))        # 12 (uses default per_crate=3)", "print(basket_total(2, 5))     # 10", "print(basket_total(per_crate=2, crates=5))  # 10 (keyword arguments)"), lang: "python", caption: "A function with a default parameter and a docstring", result: "12\n10\n10" },
              { p: "The triple-quoted string under <code>def</code> is a <strong>docstring</strong>: a short description of what the function does. Parameters are placeholders in the definition; arguments are the real values you pass in each call. <code>return</code> sends a value back to the caller and ends the function." },
              {
                quiz: {
                  id: "py-9-m1",
                  question: "Which keyword starts a function definition in Python?",
                  options: ["<code>function</code>", "<code>def</code>", "<code>func</code>", "<code>lambda</code>"],
                  answer: 1,
                  explain: "Python defines functions with <code>def name(parameters):</code>. JavaScript uses <code>function</code>, while <code>lambda</code> only creates small anonymous expressions."
                }
              }
            ]
          },
          {
            title: "Return values and defaults",
            blocks: [
              { p: "A function without a <code>return</code> statement still finishes, but it returns <code>None</code>. Return a value whenever the caller needs the result for more work. A function can also return several values at once as a tuple." },
              { code: code("def split_apples(apples, friends):", "    each = apples // friends", "    left = apples % friends", "    return each, left", "", "each, left = split_apples(9, 2)", 'print(f"Each: {each}, left: {left}")  # Each: 4, left: 1', "", "def say_hi(name):", '    print(f"Hi, {name}!")        # prints, returns None', "", "result = say_hi('Maya')", "print(result)                 # None"), lang: "python", caption: "Returning multiple values and a function that returns None", result: "Each: 4, left: 1\nHi, Maya!\nNone" },
              {
                quiz: {
                  id: "py-9-m2",
                  question: "What does a Python function return if it has no <code>return</code> statement?",
                  options: ["<code>0</code>", "<code>\"\"</code>", "<code>None</code>", "The last line it printed"],
                  answer: 2,
                  explain: "A function without a return value returns <code>None</code>. Printing inside a function and returning a value are different actions."
                }
              }
            ]
          },
          {
            title: "Scope and good function habits",
            blocks: [
              { p: "Variables created inside a function are <strong>local</strong>: they exist only while the function runs. A function can read variables from the outer program, but it should not quietly change them. Instead, pass values in as parameters and send the result out with <code>return</code>." },
              { code: code("TAX_RATE = 0.1  # a constant outside the function", "", "def final_price(price):", "    tax = price * TAX_RATE   # local to final_price", "    return round(price + tax, 2)", "", "print(final_price(10))       # 11.0", "print(final_price(2.5))      # 2.75", "# print(tax)                 # NameError: tax only exists inside the function"), lang: "python", caption: "A pure-ish function: inputs go in, a result comes out", result: "11.0\n2.75" },
              {
                note: {
                  kind: "tip",
                  title: "Small, named, reusable",
                  html: "Give each function one clear job and a verb-like name: <code>add_fruit</code>, <code>total_apples</code>, <code>format_receipt</code>. If a function needs a long explanation, it is probably doing too much."
                }
              }
            ]
          }
        ],
        playground: {
          mode: "python",
          title: "Write apples_for()",
          task: "Complete the function so it returns the total apples for a number of people, using 2 apples per person by default. The call <code>apples_for(4)</code> should print <code>8</code>.",
          python: code("def apples_for(people, per_person=2):", "    # Return the total number of apples", "", "", "print(apples_for(4))"),
          expected: "8"
        },
        check: {
          question: "What does the <code>return</code> statement do in a function?",
          options: ["It prints a value to the screen", "It sends a value back to the caller and ends the function", "It creates a new variable", "It restarts the function from the top"],
          answer: 1,
          explain: "<code>return</code> hands a value back to whoever called the function and immediately stops executing the function. Use <code>print()</code> when you want to display text instead."
        }
      },

      {
        id: "py-10",
        title: "Errors, files & capstone project",
        summary: "Handle mistakes gracefully, save data to files, and bring every Python skill together in the Apple Stand Inventory project.",
        minutes: 10,
        goal: "Use try/except/finally to handle exceptions, read and write files safely with with open(), and understand the capstone project.",
        sections: [
          {
            title: "When things go wrong: exceptions",
            blocks: [
              { p: "Three kinds of errors show up in every programmer's life: <strong>syntax errors</strong> (the code is not valid Python), <strong>runtime errors</strong> (the code starts but something goes wrong, like dividing by zero), and <strong>logic errors</strong> (the code runs but gives the wrong answer)." },
              { p: "Runtime errors are raised as <strong>exceptions</strong>. Common ones include <code>ValueError</code> (right type, bad value, like <code>int(\"apple\")</code>), <code>TypeError</code> (wrong type, like <code>\"2\" + 2</code>), <code>ZeroDivisionError</code>, <code>IndexError</code> and <code>KeyError</code>." },
              { code: code("try:", '    apples = int(input("How many apples? "))', "    print(10 / apples)", "except ValueError:", '    print("Please enter a whole number.")', "except ZeroDivisionError:", '    print("You cannot divide apples among zero people.")', "else:", '    print("Calculation complete.")', "finally:", '    print("Thanks for visiting the stand.")'), lang: "python", caption: "A try block with specific handlers, else and finally", result: "How many apples? two\nPlease enter a whole number.\nThanks for visiting the stand." },
              { p: "Code inside <code>try</code> runs first. If a matching exception occurs, Python jumps to that <code>except</code> block. The <code>else</code> block runs only when no exception occurred, and <code>finally</code> always runs at the end. Catch specific exceptions so real bugs are not hidden." },
              {
                quiz: {
                  id: "py-10-m1",
                  question: "Which block always runs, whether or not an exception occurred?",
                  options: ["<code>try</code>", "<code>except</code>", "<code>else</code>", "<code>finally</code>"],
                  answer: 3,
                  explain: "<code>finally</code> always runs after the try/except structure, which makes it ideal for cleanup such as closing a file."
                }
              }
            ]
          },
          {
            title: "Reading and writing files",
            blocks: [
              { p: "Programs often need to save data between runs. Open a file with <code>open(path, mode, encoding=\"utf-8\")</code>. Use mode <code>\"r\"</code> to read (the default), <code>\"w\"</code> to write and replace existing contents, and <code>\"a\"</code> to append to the end. The <code>with</code> statement closes the file automatically, even if something goes wrong." },
              { code: code("with open('basket.txt', 'w', encoding='utf-8') as file:", '    file.write("2 apples\\n")', "", "with open('basket.txt', 'a', encoding='utf-8') as file:", '    file.write("1 pear\\n")', "", "with open('basket.txt', encoding='utf-8') as file:", "    for line in file:", "        print(line.strip())"), lang: "python", caption: "Writing, appending and then reading back a file", result: "2 apples\n1 pear" },
              { p: "Reading a missing file raises <code>FileNotFoundError</code>, so wrap file operations in <code>try/except</code> when the file might not exist. Remember that these file examples run on your own computer; the in-browser playground cannot access your real file system." },
              {
                quiz: {
                  id: "py-10-m2",
                  question: "Which file mode adds new text to the end of an existing file without erasing it?",
                  options: ["<code>\"r\"</code>", "<code>\"w\"</code>", "<code>\"a\"</code>", "<code>\"x\"</code>"],
                  answer: 2,
                  explain: "<code>\"a\"</code> opens the file for appending. Mode <code>\"w\"</code> replaces the file's contents, and <code>\"r\"</code> reads it."
                }
              }
            ]
          },
          {
            title: "Capstone project: Apple Stand Inventory",
            blocks: [
              { p: "Now combine everything: a dictionary holds the inventory, functions add fruit and calculate totals, and <code>try/except</code> protects the program from bad input. Read the program and trace what happens when the user enters 3." },
              { code: code("inventory = {'apple': 2, 'pear': 1}", "", "def add_fruit(name, count):", '    """Add count of a fruit to the inventory."""', "    if count <= 0:", '        raise ValueError("Count must be a positive number")', "    inventory[name] = inventory.get(name, 0) + count", "", "def total_fruit():", '    """Return the total number of fruit in stock."""', "    return sum(inventory.values())", "", 'print("Welcome to Maya\'s Apple Stand")', "try:", '    amount = int(input("How many apples are you adding? "))', '    add_fruit("apple", amount)', '    print(f"Total fruit in stock: {total_fruit()}")', '    print(f"Apples: {inventory[\'apple\']}")', "except ValueError as error:", '    print(f"Could not add apples: {error}")', "", 'print(f"Current stock: {inventory}")'), lang: "python", caption: "The complete Apple Stand Inventory program", result: "Welcome to Maya's Apple Stand\nHow many apples are you adding? 3\nTotal fruit in stock: 6\nApples: 5\nCurrent stock: {'apple': 5, 'pear': 1}" },
              { p: "If the user types <code>two</code> instead of a number, <code>int()</code> raises <code>ValueError</code>, the <code>except</code> block prints a friendly message, and the program continues to show the stock. If the user enters <code>0</code>, <code>add_fruit</code> raises a <code>ValueError</code> on purpose with <code>raise</code>, and the same handler catches it." },
              {
                note: {
                  kind: "tip",
                  title: "Where to go next",
                  html: "Try extending the inventory: accept a fruit name from input, add a <code>remove_fruit</code> function, or save the inventory to a text file. You now have the core of Python — the rest is practice and building."
                }
              }
            ]
          }
        ],
        playground: {
          mode: "python",
          title: "Handle bad input safely",
          task: "The input is <code>two</code>, which makes <code>int()</code> crash. Wrap the code in <code>try</code> / <code>except ValueError</code> so it prints <code>Please enter a whole number.</code> instead. Use the input already waiting in the box.",
          python: code('apples = int(input("How many apples? "))', 'print(f"Adding {apples} apples")'),
          inputs: "two",
          expected: "How many apples? two\nPlease enter a whole number."
        },
        check: {
          question: "Which clause of a try statement always runs, whether or not an exception occurred?",
          options: ["<code>try</code>", "<code>except</code>", "<code>else</code>", "<code>finally</code>"],
          answer: 3,
          explain: "<code>finally</code> always runs at the end of the try statement, which makes it perfect for cleanup code that must happen either way."
        }
      }
    ],
    exam: {
      title: "Python Exam",
      minutes: 20,
      passMark: 70,
      description: "Fourteen questions covering variables, types, strings, input, operators, conditionals, loops, collections, functions and error handling.",
      questions: [
        {
          lessonId: "py-1",
          question: "Which function displays a value on the screen in Python?",
          options: ["<code>console.log()</code>", "<code>print()</code>", "<code>input()</code>", "<code>display()</code>"],
          answer: 1,
          explain: "<code>print()</code> displays a value. <code>input()</code> asks for a value, and <code>console.log()</code> belongs to JavaScript."
        },
        {
          lessonId: "py-2",
          question: "Which of these is a valid Python variable name?",
          options: ["<code>2apples</code>", "<code>apple-count</code>", "<code>apple_count</code>", "<code>apple count</code>"],
          answer: 2,
          explain: "Python variable names use letters, digits and underscores, cannot start with a digit, and by convention use snake_case."
        },
        {
          lessonId: "py-2",
          question: "What does <code>type(3.0)</code> return?",
          options: ["<code>int</code>", "<code>float</code>", "<code>str</code>", "<code>bool</code>"],
          answer: 1,
          explain: "<code>3.0</code> has a decimal point, so Python treats it as a <code>float</code> even though its value is a whole number."
        },
        {
          lessonId: "py-2",
          question: "What is the value of <code>int(\"5\") + 2</code>?",
          options: ["<code>\"52\"</code>", "<code>7</code>", "<code>52</code>", "A TypeError is raised"],
          answer: 1,
          explain: "<code>int(\"5\")</code> converts the string to the number 5, then 5 + 2 gives 7."
        },
        {
          lessonId: "py-3",
          question: "What type of value does <code>input()</code> always return?",
          options: ["<code>int</code>", "<code>float</code>", "<code>str</code>", "The type the user typed"],
          answer: 2,
          explain: "<code>input()</code> always returns a string. Convert with <code>int()</code> or <code>float()</code> when you need a number."
        },
        {
          lessonId: "py-3",
          question: "If <code>apples = 2</code>, what does <code>print(f\"{apples} apples\")</code> display?",
          options: ["<code>{apples} apples</code>", "<code>2 apples</code>", "<code>apples 2</code>", "<code>f2 apples</code>"],
          answer: 1,
          explain: "In an f-string, Python replaces <code>{apples}</code> with the variable's value, so the output is <code>2 apples</code>."
        },
        {
          lessonId: "py-4",
          question: "What is the value of <code>7 // 2</code> in Python?",
          options: ["3.5", "3", "4", "1"],
          answer: 1,
          explain: "The <code>//</code> operator performs floor division, giving the whole number of times 2 fits into 7, which is 3."
        },
        {
          lessonId: "py-4",
          question: "What is the value of <code>2 ** 3</code>?",
          options: ["6", "8", "9", "23"],
          answer: 1,
          explain: "<code>**</code> is the power operator: 2 to the power of 3 is 2 × 2 × 2 = 8."
        },
        {
          lessonId: "py-5",
          question: "With <code>apples = 1</code>, what does this code print?<br><code>if apples == 0: print(\"Sold out\")<br>elif apples == 1: print(\"Last apple\")<br>else: print(\"Plenty\")</code> (imagine each branch properly indented)",
          options: ["Sold out", "Last apple", "Plenty", "Nothing"],
          answer: 1,
          explain: "The first condition is false, the <code>elif</code> condition <code>apples == 1</code> is true, so “Last apple” is printed and the rest is skipped."
        },
        {
          lessonId: "py-6",
          question: "Which numbers does <code>range(1, 4)</code> produce?",
          options: ["1, 2, 3, 4", "1, 2, 3", "0, 1, 2, 3", "2, 3, 4"],
          answer: 1,
          explain: "<code>range(start, stop)</code> includes the start value and stops before the end value, producing 1, 2 and 3."
        },
        {
          lessonId: "py-7",
          question: "Which method adds a single item to the end of a list?",
          options: ["<code>.add()</code>", "<code>.append()</code>", "<code>.push()</code>", "<code>.extend()</code>"],
          answer: 1,
          explain: "<code>.append(item)</code> adds one item to the end of a list. <code>.extend()</code> adds several items, and <code>.push()</code> is JavaScript."
        },
        {
          lessonId: "py-8",
          question: "What does <code>prices.get(\"plum\", 0)</code> return when \"plum\" is not in the dictionary?",
          options: ["It raises a KeyError", "<code>None</code>", "<code>0</code>", "<code>\"plum\"</code>"],
          answer: 2,
          explain: "<code>get(key, default)</code> returns the supplied default value when the key is missing, avoiding a KeyError."
        },
        {
          lessonId: "py-9",
          question: "Which keyword begins a function definition in Python?",
          options: ["<code>function</code>", "<code>def</code>", "<code>fn</code>", "<code>func</code>"],
          answer: 1,
          explain: "Functions are defined with <code>def name(parameters):</code> followed by an indented body."
        },
        {
          lessonId: "py-10",
          question: "Which block always runs, whether or not an exception occurred in the try block?",
          options: ["<code>try</code>", "<code>except</code>", "<code>else</code>", "<code>finally</code>"],
          answer: 3,
          explain: "<code>finally</code> always executes after the try/except structure, so it is used for cleanup that must happen in every case."
        }
      ]
    }
  });
})();
