(function () {
  window.ZTC_FINAL = {
    id: "final",
    title: "Final Exam",
    minutes: 25,
    passMark: 70,
    description: "Fifteen questions that bring all five courses together — HTML, CSS, JavaScript, object-oriented programming and Python. Pass with 70% or more to finish the programme.",
    questions: [
      {
        courseId: "html",
        lessonId: "html-3",
        question: "Which element is the main heading of a page and should usually appear only once?",
        options: ["<code>&lt;h1&gt;</code>", "<code>&lt;h2&gt;</code>", "<code>&lt;heading&gt;</code>", "<code>&lt;title&gt;</code>"],
        answer: 0,
        explain: "<code>&lt;h1&gt;</code> is the top-level heading for the page's main topic. Lower levels such as <code>&lt;h2&gt;</code> introduce subsections."
      },
      {
        courseId: "html",
        lessonId: "html-4",
        question: "Which attribute on an anchor element holds the destination address of a link?",
        options: ["<code>src</code>", "<code>href</code>", "<code>link</code>", "<code>url</code>"],
        answer: 1,
        explain: "<code>href</code> (hypertext reference) tells the browser where the link goes: <code>&lt;a href=\"basket.html\"&gt;</code>."
      },
      {
        courseId: "html",
        lessonId: "html-5",
        question: "Why should every meaningful image have descriptive <code>alt</code> text?",
        options: [
          "It makes the image load faster",
          "It changes the image's width and height",
          "It describes the image for screen readers and when the image cannot load",
          "It turns the image into a link"
        ],
        answer: 2,
        explain: "<code>alt</code> gives a text alternative, so screen reader users and visitors with broken images still understand what the image shows."
      },
      {
        courseId: "css",
        lessonId: "css-2",
        question: "Which selector has the highest specificity?",
        options: ["<code>p</code>", "<code>.basket</code>", "<code>#basket</code>", "<code>main p</code>"],
        answer: 2,
        explain: "An id selector like <code>#basket</code> is more specific than any number of classes or element selectors, so it wins when rules compete."
      },
      {
        courseId: "css",
        lessonId: "css-4",
        question: "With <code>box-sizing: border-box</code>, how wide is an element that has <code>width: 260px</code>, <code>padding: 20px</code> and a <code>2px</code> border?",
        options: ["260px in total", "304px in total", "220px in total", "216px in total"],
        answer: 0,
        explain: "With <code>border-box</code>, the declared width includes padding and border, so the visible box stays exactly 260px wide."
      },
      {
        courseId: "css",
        lessonId: "css-5",
        question: "You want to lay out a navigation bar in one row with even spacing between items. Which display mode is designed for this one-dimensional layout?",
        options: ["<code>display: block</code>", "<code>display: flex</code>", "<code>display: inline</code>", "<code>display: table</code>"],
        answer: 1,
        explain: "Flexbox arranges items along one axis (a row or a column) and its alignment and <code>gap</code> properties make it ideal for nav bars and toolbars."
      },
      {
        courseId: "js",
        lessonId: "js-2",
        question: "Which keyword declares a variable that must keep the same value and cannot be reassigned?",
        options: ["<code>let</code>", "<code>var</code>", "<code>const</code>", "<code>static</code>"],
        answer: 2,
        explain: "<code>const</code> creates a binding that cannot be reassigned. Use <code>let</code> when a variable needs to change."
      },
      {
        courseId: "js",
        lessonId: "js-7",
        question: "What does a JavaScript function return if it finishes without executing a <code>return</code> statement?",
        options: ["<code>null</code>", "<code>0</code>", "<code>undefined</code>", "An empty string"],
        answer: 2,
        explain: "A function with no <code>return</code> (or a bare <code>return;</code>) gives back <code>undefined</code>."
      },
      {
        courseId: "js",
        lessonId: "js-10",
        question: "Which line makes the <code>addApples</code> function run every time the button is clicked?",
        options: [
          "<code>button.click = addApples;</code>",
          "<code>button.addEventListener(\"click\", addApples);</code>",
          "<code>button.onClick(addApples);</code>",
          "<code>addEventListener(button, \"click\");</code>"
        ],
        answer: 1,
        explain: "<code>addEventListener(\"click\", addApples)</code> registers the function as a callback that runs on every click of that button."
      },
      {
        courseId: "oop",
        lessonId: "oop-5",
        question: "What is encapsulation in object-oriented programming?",
        options: [
          "Creating a new class from an existing class",
          "Keeping an object's data and the methods that use it together, while hiding internal details",
          "Writing the same method name in several classes",
          "Converting a string into a number"
        ],
        answer: 1,
        explain: "Encapsulation bundles state and behaviour inside a class and hides internal fields (for example with private <code>#fields</code>) behind a safe public interface."
      },
      {
        courseId: "oop",
        lessonId: "oop-6",
        question: "In <code>class OrganicBasket extends Basket</code>, what does calling <code>super(apples)</code> inside the constructor do?",
        options: [
          "Creates a brand new unrelated class",
          "Calls the parent class's constructor with <code>apples</code>",
          "Deletes the parent's properties",
          "Returns the value of <code>apples</code>"
        ],
        answer: 1,
        explain: "<code>super(...)</code> calls the constructor of the parent class (<code>Basket</code>) and must run before the child uses <code>this</code>."
      },
      {
        courseId: "oop",
        lessonId: "oop-7",
        question: "What does polymorphism allow?",
        options: [
          "Only one object to exist at a time",
          "Different classes to respond to the same method call in their own way",
          "Variables to change type automatically",
          "A class to have more than one constructor name"
        ],
        answer: 1,
        explain: "Polymorphism means “many forms”: an <code>OrganicBasket</code> and a <code>Basket</code> can both be asked to <code>describe()</code>, and each returns its own appropriate version."
      },
      {
        courseId: "python",
        lessonId: "py-3",
        question: "What type of value does Python's <code>input()</code> function always return?",
        options: ["<code>int</code>", "<code>float</code>", "<code>str</code>", "It depends on what the user types"],
        answer: 2,
        explain: "<code>input()</code> always returns a string, even when the user types digits. Wrap it in <code>int()</code> or <code>float()</code> to do maths with it."
      },
      {
        courseId: "python",
        lessonId: "py-6",
        question: "Which numbers does <code>range(1, 4)</code> produce?",
        options: ["1, 2, 3, 4", "1, 2, 3", "0, 1, 2, 3", "2, 3, 4"],
        answer: 1,
        explain: "<code>range(start, stop)</code> stops just before the second value, so <code>range(1, 4)</code> gives 1, 2 and 3."
      },
      {
        courseId: "python",
        lessonId: "py-10",
        question: "In Python error handling, which keyword begins the block that runs when a matching exception has been raised?",
        options: ["<code>catch</code>", "<code>except</code>", "<code>finally</code>", "<code>throw</code>"],
        answer: 1,
        explain: "<code>try</code> holds the risky code and <code>except</code> handles a matching error, such as <code>except ValueError:</code>. <code>finally</code> runs no matter what happens."
      }
    ]
  };
})();
