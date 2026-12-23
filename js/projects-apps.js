/* Guided projects 4–5: an interactive to-do page and an OOP inventory manager. */
(function () {
  const project = ZTC.project;
  const code = ZTC.code;
  const H = window.ZTC.projectHelpers;

  /* ======================================================================
     4. Ship a to-do list (HTML + CSS + JavaScript in one page)
     ====================================================================== */

  const TODO_HTML = code(
    "<main class=\"app\">",
    "  <h1>Orchard tasks</h1>",
    "  <form id=\"task-form\">",
    "    <label class=\"sr-only\" for=\"task-input\">New task</label>",
    "    <input id=\"task-input\" type=\"text\" placeholder=\"Add a task...\" maxlength=\"80\" autocomplete=\"off\" required>",
    "    <button type=\"submit\">Add</button>",
    "  </form>",
    "  <p id=\"empty\">Nothing to do yet. Add your first task above.</p>",
    "  <ul id=\"task-list\"></ul>",
    "</main>"
  );

  const TODO_CSS = code(
    "body {",
    "  margin: 0;",
    "  font-family: Georgia, serif;",
    "  color: #24332b;",
    "  background: #fffdf8;",
    "  line-height: 1.5;",
    "}",
    "",
    ".sr-only {",
    "  position: absolute;",
    "  width: 1px;",
    "  height: 1px;",
    "  padding: 0;",
    "  margin: -1px;",
    "  overflow: hidden;",
    "  clip: rect(0, 0, 0, 0);",
    "  white-space: nowrap;",
    "  border: 0;",
    "}",
    "",
    ".app {",
    "  max-width: 520px;",
    "  margin: 0 auto;",
    "  padding: 24px;",
    "}",
    "",
    "#task-form {",
    "  display: flex;",
    "  gap: 8px;",
    "}",
    "",
    "#task-input {",
    "  flex: 1;",
    "  padding: 10px 12px;",
    "  border: 1px solid #c9bfae;",
    "  border-radius: 9px;",
    "  font: inherit;",
    "}",
    "",
    "#task-form button {",
    "  padding: 10px 16px;",
    "  border: 0;",
    "  border-radius: 9px;",
    "  background: #1f3a2e;",
    "  color: #fff9ee;",
    "  font: inherit;",
    "  cursor: pointer;",
    "}",
    "",
    "#task-list {",
    "  list-style: none;",
    "  padding: 0;",
    "  display: grid;",
    "  gap: 8px;",
    "}",
    "",
    ".task {",
    "  display: flex;",
    "  align-items: center;",
    "  gap: 8px;",
    "  padding: 10px 12px;",
    "  border: 1px solid #d8cfbf;",
    "  border-radius: 9px;",
    "  background: #ffffff;",
    "}",
    "",
    ".task.done .task-text {",
    "  text-decoration: line-through;",
    "  color: #7a817c;",
    "}",
    "",
    ".task button {",
    "  margin-left: auto;",
    "}"
  );

  const TODO_JS_STEP3 = code(
    "const form = document.getElementById(\"task-form\");",
    "const input = document.getElementById(\"task-input\");",
    "const list = document.getElementById(\"task-list\");",
    "const empty = document.getElementById(\"empty\");",
    "const tasks = [];",
    "",
    "function render() {",
    "  list.innerHTML = \"\";",
    "  empty.hidden = tasks.length > 0;",
    "  for (const task of tasks) {",
    "    const li = document.createElement(\"li\");",
    "    li.className = \"task\";",
    "    const span = document.createElement(\"span\");",
    "    span.className = \"task-text\";",
    "    span.textContent = task.text;",
    "    li.appendChild(span);",
    "    list.appendChild(li);",
    "  }",
    "}",
    "",
    "form.addEventListener(\"submit\", function (event) {",
    "  event.preventDefault();",
    "  const text = input.value.trim();",
    "  if (!text) return;",
    "  // TODO: push { id: Date.now(), text: text, done: false },",
    "  // clear the input and call render().",
    "});",
    "",
    "render();"
  );

  const TODO_JS_STEP3_FINAL = code(
    "const form = document.getElementById(\"task-form\");",
    "const input = document.getElementById(\"task-input\");",
    "const list = document.getElementById(\"task-list\");",
    "const empty = document.getElementById(\"empty\");",
    "const tasks = [];",
    "",
    "function render() {",
    "  list.innerHTML = \"\";",
    "  empty.hidden = tasks.length > 0;",
    "  for (const task of tasks) {",
    "    const li = document.createElement(\"li\");",
    "    li.className = \"task\";",
    "    const span = document.createElement(\"span\");",
    "    span.className = \"task-text\";",
    "    span.textContent = task.text;",
    "    li.appendChild(span);",
    "    list.appendChild(li);",
    "  }",
    "}",
    "",
    "form.addEventListener(\"submit\", function (event) {",
    "  event.preventDefault();",
    "  const text = input.value.trim();",
    "  if (!text) return;",
    "  tasks.push({ id: Date.now(), text: text, done: false });",
    "  input.value = \"\";",
    "  render();",
    "  input.focus();",
    "});",
    "",
    "render();"
  );

  const TODO_JS_STEP4_START = code(
    "const form = document.getElementById(\"task-form\");",
    "const input = document.getElementById(\"task-input\");",
    "const list = document.getElementById(\"task-list\");",
    "const empty = document.getElementById(\"empty\");",
    "const tasks = [];",
    "",
    "function render() {",
    "  list.innerHTML = \"\";",
    "  empty.hidden = tasks.length > 0;",
    "  for (const task of tasks) {",
    "    const li = document.createElement(\"li\");",
    "    li.className = \"task\";",
    "    const span = document.createElement(\"span\");",
    "    span.className = \"task-text\";",
    "    span.textContent = task.text;",
    "    li.appendChild(span);",
    "    // TODO: add a Done button that calls toggleTask(task.id)",
    "    // TODO: add a Remove button that calls removeTask(task.id)",
    "    // TODO: add the class \"done\" to li when task.done is true",
    "    list.appendChild(li);",
    "  }",
    "}",
    "",
    "form.addEventListener(\"submit\", function (event) {",
    "  event.preventDefault();",
    "  const text = input.value.trim();",
    "  if (!text) return;",
    "  tasks.push({ id: Date.now(), text: text, done: false });",
    "  input.value = \"\";",
    "  render();",
    "  input.focus();",
    "});",
    "",
    "function toggleTask(id) {",
    "  // TODO: find the task by id, flip task.done, then call render().",
    "}",
    "",
    "function removeTask(id) {",
    "  // TODO: remove the task with this id with splice(), then call render().",
    "}",
    "",
    "render();"
  );

  const TODO_JS_STEP4_FINAL = code(
    "const form = document.getElementById(\"task-form\");",
    "const input = document.getElementById(\"task-input\");",
    "const list = document.getElementById(\"task-list\");",
    "const empty = document.getElementById(\"empty\");",
    "const tasks = [];",
    "",
    "function render() {",
    "  list.innerHTML = \"\";",
    "  empty.hidden = tasks.length > 0;",
    "  for (const task of tasks) {",
    "    const li = document.createElement(\"li\");",
    "    li.className = \"task\";",
    "    const span = document.createElement(\"span\");",
    "    span.className = \"task-text\";",
    "    span.textContent = task.text;",
    "    li.appendChild(span);",
    "",
    "    const doneBtn = document.createElement(\"button\");",
    "    doneBtn.type = \"button\";",
    "    doneBtn.textContent = task.done ? \"Undo\" : \"Done\";",
    "    doneBtn.addEventListener(\"click\", function () { toggleTask(task.id); });",
    "    li.appendChild(doneBtn);",
    "",
    "    const removeBtn = document.createElement(\"button\");",
    "    removeBtn.type = \"button\";",
    "    removeBtn.textContent = \"Remove\";",
    "    removeBtn.addEventListener(\"click\", function () { removeTask(task.id); });",
    "    li.appendChild(removeBtn);",
    "",
    "    if (task.done) li.classList.add(\"done\");",
    "    list.appendChild(li);",
    "  }",
    "}",
    "",
    "form.addEventListener(\"submit\", function (event) {",
    "  event.preventDefault();",
    "  const text = input.value.trim();",
    "  if (!text) return;",
    "  tasks.push({ id: Date.now(), text: text, done: false });",
    "  input.value = \"\";",
    "  render();",
    "  input.focus();",
    "});",
    "",
    "function toggleTask(id) {",
    "  const task = tasks.find(item => item.id === id);",
    "  if (!task) return;",
    "  task.done = !task.done;",
    "  render();",
    "}",
    "",
    "function removeTask(id) {",
    "  const index = tasks.findIndex(item => item.id === id);",
    "  if (index !== -1) tasks.splice(index, 1);",
    "  render();",
    "}",
    "",
    "render();"
  );

  project({
    id: "task-app",
    title: "Ship a to-do list",
    kicker: "Real-world project · HTML + CSS + JavaScript",
    summary: "Build a small interactive app: a labelled form, a styled task list, adding tasks, marking them done and removing them.",
    minutes: 50,
    level: "Intermediate",
    subjects: ["html", "css", "js"],
    skills: ["Forms", "DOM manipulation", "Events", "Array methods"],
    accent: "#1f3a2e",
    tint: "#e6f0e7",
    steps: [
      {
        title: "Build the form and list",
        summary: "Start with accessible markup: a label, an input, a submit button and an empty list.",
        body: [
          { p: "Every interactive app starts with solid HTML. The form needs a real <code>&lt;button type=\"submit\"&gt;</code> so Enter works on a keyboard, and the visually hidden <code>&lt;label&gt;</code> gives screen readers a name for the input." }
        ],
        lab: {
          mode: "html",
          title: "Write the task markup",
          task: "Inside <code>&lt;main class=\"app\"&gt;</code>, add a <code>&lt;form id=\"task-form\"&gt;</code>. It needs a label with <code>for=\"task-input\"</code> that says “New task”, an <code>&lt;input id=\"task-input\" type=\"text\" maxlength=\"80\" required&gt;</code> and a <code>&lt;button type=\"submit\"&gt;Add&lt;/button&gt;</code>. Below the form add <code>&lt;p id=\"empty\"&gt;Nothing to do yet. Add your first task above.&lt;/p&gt;</code> and <code>&lt;ul id=\"task-list\"&gt;&lt;/ul&gt;</code>.",
          html: code("<main class=\"app\">", "  <h1>Orchard tasks</h1>", "  <!-- Build the form, empty message and task list here -->", "</main>"),
          checks: [
            { label: "A form with id=\"task-form\" exists", pattern: "<form[^>]*id=[\"']task-form[\"'][^>]*>" },
            { label: "The label is connected to the input", test: src => { const m = /<form[\s>][\s\S]*<\/form>/i.exec(src); return !!m && /<label[^>]*for=["']task-input["'][^>]*>\s*New task\s*<\/label>/i.test(m[0]) && /<input[^>]*id=["']task-input["'][^>]*>/i.test(m[0]); } },
            { label: "The input is required and limited to 80 characters", test: src => { const m = /<input[^>]*id=["']task-input["'][^>]*>/i.exec(src); return !!m && /type=["']text["']/i.test(m[0]) && /required/i.test(m[0]) && /maxlength=["']80["']/i.test(m[0]); } },
            { label: "A submit button says Add", pattern: "<button[^>]*type=[\"']submit[\"'][^>]*>\\s*Add\\s*</button>" },
            { label: "An empty-state paragraph and a task list follow", test: src => /<p[^>]*id=["']empty["'][^>]*>[\s\S]*?<\/p>/i.test(src) && /<ul[^>]*id=["']task-list["'][^>]*>\s*<\/ul>/i.test(src) }
          ],
          hint: "A label is connected by matching <code>for</code> to the input's <code>id</code>: <code>&lt;label for=\"task-input\"&gt;New task&lt;/label&gt;</code>. Put the placeholder comment between the opening and closing <code>main</code> tags.",
          explain: "Using a form means the browser handles Enter-key submissions for free. The empty paragraph will become a friendly empty state, and the list is where JavaScript will add one item per task.",
          solutionLang: "html",
          solution: TODO_HTML
        }
      },
      {
        title: "Style the form and task rows",
        summary: "Use flexbox for the input row and cards for each task.",
        body: [
          { p: "This step is mostly CSS. The form lays the input and button side by side, while each task becomes a card. A <code>.done .task-text</code> rule will draw a line through completed tasks." }
        ],
        lab: {
          mode: "css",
          title: "Style the task app",
          task: "Complete the CSS: make <code>#task-form</code> a flex row with an <code>8px</code> gap, give <code>#task-input</code> <code>flex: 1</code> and padding, make <code>#task-list</code> a grid with an <code>8px</code> gap and no bullets or padding, and give <code>.task</code> <code>display: flex</code>, <code>align-items: center</code> and a <code>1px solid #d8cfbf</code> border. Finally, line through and grey out <code>.task.done .task-text</code>.",
          html: TODO_HTML,
          css: code(
            "body { margin: 0; font-family: Georgia, serif; color: #24332b; background: #fffdf8; line-height: 1.5; }",
            ".sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }",
            ".app { max-width: 520px; margin: 0 auto; padding: 24px; }",
            "",
            "/* Form: flex row, 8px gap */",
            "#task-form {",
            "",
            "}",
            "",
            "/* Input: flex: 1, 10px 12px padding, 1px solid #c9bfae border, 9px radius */",
            "#task-input {",
            "",
            "}",
            "",
            "#task-form button {",
            "  padding: 10px 16px;",
            "  border: 0;",
            "  border-radius: 9px;",
            "  background: #1f3a2e;",
            "  color: #fff9ee;",
            "  font: inherit;",
            "  cursor: pointer;",
            "}",
            "",
            "/* List: no bullets, no padding, grid with 8px gap */",
            "#task-list {",
            "",
            "}",
            "",
            "/* Task row: flex, items centred, 8px gap, 10px 12px padding, 1px solid #d8cfbf border, 9px radius, white background */",
            ".task {",
            "",
            "}",
            "",
            "/* Completed task: line-through text in #7a817c */",
            ".task.done .task-text {",
            "",
            "}",
            "",
            ".task button {",
            "  margin-left: auto;",
            "}"
          ),
          checks: [
            { label: "#task-form is a flex row with an 8px gap", test: src => { const b = H.ruleText(src, "#task-form"); return H.has(b, "display\\s*:\\s*flex") && H.has(b, "gap\\s*:\\s*8px"); } },
            { label: "#task-input grows to fill the row", test: src => H.has(H.ruleText(src, "#task-input"), "flex\\s*:\\s*1") },
            { label: "#task-list has no bullets and uses an 8px grid gap", test: src => { const b = H.ruleText(src, "#task-list"); return H.has(b, "list-style\\s*:\\s*none") && H.has(b, "display\\s*:\\s*grid") && H.has(b, "gap\\s*:\\s*8px"); } },
            { label: ".task is a centred flex row with a border", test: src => { const b = H.ruleText(src, ".task"); return H.has(b, "display\\s*:\\s*flex") && H.has(b, "align-items\\s*:\\s*center") && H.has(b, "border\\s*:\\s*1px\\s+solid\\s+#d8cfbf"); } },
            { label: "Completed tasks are struck through and greyed out", test: src => { const b = H.ruleText(src, ".task.done .task-text"); return H.has(b, "text-decoration\\s*:\\s*line-through") && H.has(b, "color\\s*:\\s*#7a817c"); } }
          ],
          hint: "Use one declaration per line inside each rule. For the completed state, the selector is <code>.task.done .task-text</code> — no extra dot before <code>task-text</code>.",
          explain: "<code>flex: 1</code> lets the input take all remaining width, so the Add button keeps its natural size. Giving tasks a flex row means the text sits on the left and action buttons can be pushed to the right with <code>margin-left: auto</code>.",
          solutionLang: "css",
          solution: TODO_CSS
        }
      },
      {
        title: "Add tasks with JavaScript",
        summary: "Read the form, store a task object and render the list again.",
        body: [
          { p: "A small app follows a simple loop: an event happens, data changes, the page re-renders from the data. Here the data is an in-memory array called <code>tasks</code>." },
          { note: { kind: "info", title: "Preview tip", html: "Press <strong>Check code</strong> to load your page, then type a task and press Add. The preview runs in a sandbox, so each check starts with a fresh list." } }
        ],
        lab: {
          mode: "web",
          title: "Add a task on submit",
          task: "Complete the submit listener: push <code>{ id: Date.now(), text: text, done: false }</code> into <code>tasks</code>, clear the input and call <code>render()</code>. The starter already stops the page reloading and ignores blank text.",
          html: TODO_HTML,
          css: TODO_CSS,
          js: TODO_JS_STEP3,
          checks: [
            { label: "The submit listener is registered on the form", pattern: "form\\.addEventListener\\(\\s*[\"']submit[\"']" },
            { label: "The form's default reload is prevented", pattern: "preventDefault\\s*\\(\\s*\\)" },
            { label: "A new task object is pushed into the tasks array", test: src => /tasks\.push\s*\(/.test(src) && /id\s*:\s*Date\.now\s*\(\)/.test(src) && /done\s*:\s*false/.test(src) },
            { label: "The input is cleared and the list re-renders", test: src => /input\.value\s*=\s*[\"']{2}/.test(src) && /render\s*\(\s*\)/.test(src) }
          ],
          hint: "After <code>if (!text) return;</code>, write <code>tasks.push({ id: Date.now(), text, done: false });</code> (shorthand <code>text</code> is fine), then <code>input.value = \"\"; render();</code>.",
          explain: "Calling <code>preventDefault()</code> stops the browser from navigating away. Each task gets a unique id from <code>Date.now()</code>, which will let the Done and Remove buttons find the right object later.",
          solutionLang: "js",
          solution: TODO_JS_STEP3_FINAL
        }
      },
      {
        title: "Toggle and remove tasks",
        summary: "Add buttons for each task and keep every change going through render().",
        body: [
          { p: "Now make the list feel alive. Each rendered row gets a Done button and a Remove button. Both handlers change the array and then call <code>render()</code>, so the screen always reflects the data." }
        ],
        lab: {
          mode: "web",
          title: "Finish the task actions",
          task: "In <code>render()</code>, create a Done button (text <code>Done</code> or <code>Undo</code>) that calls <code>toggleTask(task.id)</code>, a Remove button that calls <code>removeTask(task.id)</code>, and add the <code>done</code> class to <code>li</code> when <code>task.done</code> is true. Then complete <code>toggleTask(id)</code> to flip <code>task.done</code> and re-render, and <code>removeTask(id)</code> to splice the task out and re-render.",
          html: TODO_HTML,
          css: TODO_CSS,
          js: TODO_JS_STEP4_START,
          checks: [
            { label: "Each row gets a Done button that calls toggleTask", test: src => /toggleTask\s*\(\s*task\.id\s*\)/.test(src) && /(?:textContent\s*=\s*[^;\n]*["']Done["']|Done<\/button>)/.test(src) },
            { label: "Each row gets a Remove button that calls removeTask", test: src => /removeTask\s*\(\s*task\.id\s*\)/.test(src) && /(?:textContent\s*=\s*[\"']Remove[\"']|Remove<\/button>)/.test(src) },
            { label: "Done tasks are marked with the done class", test: src => /classList\.add\s*\(\s*[\"']done[\"']\s*\)|classList\.toggle\s*\(\s*[\"']done[\"']|className\s*=\s*[^;]*task done/.test(src) },
            { label: "toggleTask flips done and calls render()", test: src => /task\.done\s*=\s*!task\.done/.test(src) && /function\s+toggleTask[\s\S]*?render\s*\(\s*\)/.test(src) },
            { label: "removeTask splices the task out and calls render()", test: src => /function\s+removeTask[\s\S]*?splice\s*\([\s\S]*?render\s*\(\s*\)/.test(src) }
          ],
          hint: "Inside <code>toggleTask</code>: <code>const task = tasks.find(item =&gt; item.id === id); if (!task) return; task.done = !task.done; render();</code>. Inside <code>removeTask</code>: <code>const index = tasks.findIndex(item =&gt; item.id === id); if (index !== -1) tasks.splice(index, 1); render();</code>.",
          explain: "Rebuilding the list from the array after every change is called rendering from state. It is a core idea behind larger frameworks too: describe how the data should appear, and let one function do the drawing. The array is the single source of truth.",
          solutionLang: "js",
          solution: TODO_JS_STEP4_FINAL
        }
      },
      {
        title: "Persist, review and ship",
        summary: "Learn how a real app remembers tasks between visits.",
        body: [
          { p: "Your to-do list works, but refresh the page and the array starts empty. That is because the tasks only live in memory. A real app saves them with <code>localStorage</code> and reads them back on load." },
          { code: code("const STORAGE_KEY = \"orchard-tasks\";", "", "function loadTasks() {", "  try {", "    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];", "  } catch (err) {", "    return [];", "  }", "}", "", "function saveTasks() {", "  try {", "    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));", "  } catch (err) {", "    /* storage may be blocked or full */", "  }", "}", "", "// Start with: const tasks = loadTasks();", "// Call saveTasks() after every push, toggle and remove."), lang: "js", caption: "Saving tasks between visits" },
          { note: { kind: "warning", title: "Why not here?", html: "The preview runs inside a sandboxed frame with an opaque origin, so <code>localStorage</code> is unavailable and would throw. That is why this project keeps tasks in memory while you learn. If you save this page as your own file, add the storage functions above." } },
          { p: "<strong>Project checklist:</strong> Can you add a task without a mouse? Does Remove work on the middle item of three? Does marking a task done leave the others alone? Does the empty message return after removing the last task? If the answer is yes to all four, this project is complete." },
          { note: { kind: "tip", title: "Next challenge", html: "Add a “Clear completed” button, or show how many tasks are left using the existing <code>empty</code> paragraph or a new counter element." } }
        ]
      }
    ]
  });

  /* ======================================================================
     5. Manage a Basket inventory (OOP in JavaScript)
     ====================================================================== */

  const INV_ITEM = code(
    "class StockItem {",
    "  constructor(name, price, qty) {",
    "    this.name = name;",
    "    this.price = price;",
    "    this.qty = qty;",
    "  }",
    "",
    "  get lineTotal() {",
    "    return this.price * this.qty;",
    "  }",
    "}"
  );

  const INV_BASKET_ADD = code(
    "class Basket {",
    "  #items = new Map();",
    "",
    "  add(item) {",
    "    if (item.qty <= 0 || item.price < 0) {",
    "      throw new RangeError(\"Item must have a positive quantity and a non-negative price\");",
    "    }",
    "    const existing = this.#items.get(item.name);",
    "    if (existing) existing.qty += item.qty;",
    "    else this.#items.set(item.name, item);",
    "  }",
    "",
    "  names() {",
    "    return [...this.#items.keys()].sort().join(\", \");",
    "  }",
    "}"
  );

  const INV_COUNT_START = code(
    INV_ITEM,
    "",
    INV_BASKET_ADD.replace(
      "  names() {",
      "  get count() {\n    let total = 0;\n    for (const item of this.#items.values()) {\n      // TODO: add item.qty to total\n    }\n    return total;\n  }\n\n  names() {"
    ),
    "",
    "const basket = new Basket();",
    "basket.add(new StockItem(\"apple\", 0.6, 3));",
    "basket.add(new StockItem(\"pear\", 0.85, 2));",
    "console.log(basket.names());",
    "console.log(basket.count);"
  );

  const INV_COUNT_FINAL = code(
    INV_ITEM,
    "",
    INV_BASKET_ADD.replace(
      "  names() {",
      "  get count() {\n    let total = 0;\n    for (const item of this.#items.values()) {\n      total += item.qty;\n    }\n    return total;\n  }\n\n  names() {"
    ),
    "",
    "const basket = new Basket();",
    "basket.add(new StockItem(\"apple\", 0.6, 3));",
    "basket.add(new StockItem(\"pear\", 0.85, 2));",
    "console.log(basket.names());",
    "console.log(basket.count);"
  );

  const INV_REMOVE_START = code(
    INV_ITEM,
    "",
    INV_BASKET_ADD.replace(
      "  names() {",
      "  get count() {\n    let total = 0;\n    for (const item of this.#items.values()) total += item.qty;\n    return total;\n  }\n\n  remove(name, qty) {\n    // TODO: find the item, guard against unknown names and too-large removals,\n    // then delete it (qty === item.qty) or reduce item.qty.\n  }\n\n  names() {"
    ),
    "",
    "const basket = new Basket();",
    "basket.add(new StockItem(\"apple\", 0.6, 3));",
    "basket.add(new StockItem(\"pear\", 0.85, 2));",
    "basket.remove(\"apple\", 2);",
    "console.log(basket.count);",
    "try {",
    "  basket.remove(\"apple\", 5);",
    "} catch (err) {",
    "  console.log(err.name + \": \" + err.message);",
    "}",
    "console.log(basket.names());"
  );

  const INV_REMOVE_FINAL = code(
    INV_ITEM,
    "",
    INV_BASKET_ADD.replace(
      "  names() {",
      "  get count() {\n    let total = 0;\n    for (const item of this.#items.values()) total += item.qty;\n    return total;\n  }\n\n  remove(name, qty) {\n    const item = this.#items.get(name);\n    if (!item) throw new Error(\"Unknown item: \" + name);\n    if (qty > item.qty) throw new RangeError(`Only ${item.qty} ${name} in stock`);\n    if (qty === item.qty) this.#items.delete(name);\n    else item.qty -= qty;\n  }\n\n  names() {"
    ),
    "",
    "const basket = new Basket();",
    "basket.add(new StockItem(\"apple\", 0.6, 3));",
    "basket.add(new StockItem(\"pear\", 0.85, 2));",
    "basket.remove(\"apple\", 2);",
    "console.log(basket.count);",
    "try {",
    "  basket.remove(\"apple\", 5);",
    "} catch (err) {",
    "  console.log(err.name + \": \" + err.message);",
    "}",
    "console.log(basket.names());"
  );

  const INV_VALUE_START = code(
    INV_ITEM,
    "",
    INV_BASKET_ADD.replace(
      "  names() {",
      "  get count() {\n    let total = 0;\n    for (const item of this.#items.values()) total += item.qty;\n    return total;\n  }\n\n  get value() {\n    // TODO: add every item's lineTotal and round to cents\n    return 0;\n  }\n\n  lowStock(limit) {\n    // TODO: return an array of names whose qty is at or below limit\n    return [];\n  }\n\n  names() {"
    ),
    "",
    "const basket = new Basket();",
    "basket.add(new StockItem(\"apple\", 0.6, 3));",
    "basket.add(new StockItem(\"pear\", 0.85, 2));",
    "console.log(basket.value.toFixed(2));",
    "console.log(basket.lowStock(2).join(\", \"));"
  );

  const INV_VALUE_FINAL = code(
    INV_ITEM,
    "",
    INV_BASKET_ADD.replace(
      "  names() {",
      "  get count() {\n    let total = 0;\n    for (const item of this.#items.values()) total += item.qty;\n    return total;\n  }\n\n  get value() {\n    let sum = 0;\n    for (const item of this.#items.values()) sum += item.lineTotal;\n    return Math.round(sum * 100) / 100;\n  }\n\n  lowStock(limit) {\n    const names = [];\n    for (const item of this.#items.values()) {\n      if (item.qty <= limit) names.push(item.name);\n    }\n    return names.sort();\n  }\n\n  names() {"
    ),
    "",
    "const basket = new Basket();",
    "basket.add(new StockItem(\"apple\", 0.6, 3));",
    "basket.add(new StockItem(\"pear\", 0.85, 2));",
    "console.log(basket.value.toFixed(2));",
    "console.log(basket.lowStock(2).join(\", \"));"
  );

  const INV_FULL = code(
    INV_ITEM,
    "",
    INV_BASKET_ADD.replace(
      "  names() {",
      "  get count() {\n    let total = 0;\n    for (const item of this.#items.values()) total += item.qty;\n    return total;\n  }\n\n  remove(name, qty) {\n    const item = this.#items.get(name);\n    if (!item) throw new Error(\"Unknown item: \" + name);\n    if (qty > item.qty) throw new RangeError(`Only ${item.qty} ${name} in stock`);\n    if (qty === item.qty) this.#items.delete(name);\n    else item.qty -= qty;\n  }\n\n  get value() {\n    let sum = 0;\n    for (const item of this.#items.values()) sum += item.lineTotal;\n    return Math.round(sum * 100) / 100;\n  }\n\n  lowStock(limit) {\n    const names = [];\n    for (const item of this.#items.values()) {\n      if (item.qty <= limit) names.push(item.name);\n    }\n    return names.sort();\n  }\n\n  names() {"
    )
  );

  const INV_TEST_START = code(
    INV_FULL,
    "",
    "const basket = new Basket();",
    "basket.add(new StockItem(\"apple\", 0.6, 3));",
    "basket.add(new StockItem(\"pear\", 0.85, 2));",
    "",
    "let passed = 0;",
    "function check(label, condition) {",
    "  if (!condition) throw new Error(\"Failed: \" + label);",
    "  passed += 1;",
    "}",
    "",
    "check(\"adds quantities\", basket.count === 5);",
    "check(\"values the basket\", Math.abs(basket.value - 3.5) < 0.001);",
    "",
    "// TODO: write two more checks — one that removing too many apples",
    "// throws a RangeError (catch it in try/catch), and one that the value",
    "// is still 2.90 after removing one apple.",
    "",
    "console.log(passed + \" tests passed\");"
  );

  const INV_TEST_FINAL = code(
    INV_FULL,
    "",
    "const basket = new Basket();",
    "basket.add(new StockItem(\"apple\", 0.6, 3));",
    "basket.add(new StockItem(\"pear\", 0.85, 2));",
    "",
    "let passed = 0;",
    "function check(label, condition) {",
    "  if (!condition) throw new Error(\"Failed: \" + label);",
    "  passed += 1;",
    "}",
    "",
    "check(\"adds quantities\", basket.count === 5);",
    "check(\"values the basket\", Math.abs(basket.value - 3.5) < 0.001);",
    "",
    "let guarded = false;",
    "try {",
    "  basket.remove(\"apple\", 99);",
    "} catch (err) {",
    "  guarded = err instanceof RangeError;",
    "}",
    "check(\"refuses to remove more than stock\", guarded);",
    "",
    "basket.remove(\"apple\", 1);",
    "check(\"value after removing one apple\", Math.abs(basket.value - 2.9) < 0.001);",
    "",
    "console.log(passed + \" tests passed\");"
  );

  project({
    id: "inventory",
    title: "Manage a Basket inventory",
    kicker: "Real-world project · OOP in JavaScript",
    summary: "Design StockItem and Basket classes, guard stock with private fields and errors, then prove the rules with tests.",
    minutes: 50,
    level: "Intermediate",
    subjects: ["oop", "js"],
    skills: ["Classes & getters", "Encapsulation", "Custom errors", "Unit testing"],
    accent: "#6b4e9a",
    tint: "#ece4f5",
    steps: [
      {
        title: "Model one stock item",
        summary: "Create a class whose getter calculates the value of a single line.",
        body: [
          { p: "A class bundles data with the behaviour that belongs to it. <code>StockItem</code> knows a product's name, price and quantity, and can calculate its own line total. A <strong>getter</strong> is a method that is used like a property: <code>apple.lineTotal</code>." }
        ],
        lab: {
          mode: "js",
          title: "Complete the StockItem getter",
          task: "Complete <code>get lineTotal()</code> so it returns <code>price * qty</code>. Three apples at 0.60 each should print <code>1.80</code>.",
          js: code(
            "class StockItem {",
            "  constructor(name, price, qty) {",
            "    this.name = name;",
            "    this.price = price;",
            "    this.qty = qty;",
            "  }",
            "",
            "  get lineTotal() {",
            "    // Return price * qty",
            "    return 0;",
            "  }",
            "}",
            "",
            "const apple = new StockItem(\"apple\", 0.6, 3);",
            "console.log(apple.lineTotal.toFixed(2));"
          ),
          expected: "1.80",
          checks: [
            { label: "StockItem defines a lineTotal getter", pattern: "get\\s+lineTotal\\s*\\(\\s*\\)" },
            { label: "The getter multiplies price by qty", pattern: "(?:price\\s*\\*\\s*(?:this\\.)?qty|qty\\s*\\*\\s*(?:this\\.)?price)" }
          ],
          hint: "Inside the getter, replace <code>return 0;</code> with <code>return this.price * this.qty;</code>. A getter needs no parentheses when you use it.",
          explain: "A getter computes a value from the object's current properties, so it can never fall out of date. After a later quantity change, <code>lineTotal</code> immediately reflects the new stock.",
          solutionLang: "js",
          solution: code(INV_ITEM, "", "const apple = new StockItem(\"apple\", 0.6, 3);", "console.log(apple.lineTotal.toFixed(2));")
        }
      },
      {
        title: "Let Basket hold many items",
        summary: "Use a private Map so duplicate fruit names merge into one row.",
        body: [
          { p: "The <code>Basket</code> class stores items in a private <code>Map</code> keyed by name. Adding a fruit that already exists increases its quantity instead of creating a duplicate row. The <code>count</code> getter should return the total number of individual items." }
        ],
        lab: {
          mode: "js",
          title: "Finish the count getter",
          task: "Inside the <code>for</code> loop of <code>get count()</code>, add <code>total += item.qty;</code>. With three apples and two pears, the program should print <code>apple, pear</code> and then <code>5</code>.",
          js: INV_COUNT_START,
          expected: "apple, pear\n5",
          checks: [
            { label: "The count getter loops over the stored items", pattern: "get\\s+count\\s*\\(\\)[\\s\\S]*?this\\.#items\\.values\\(\\)" },
            { label: "Each item's quantity is added to total", pattern: "total\\s*\\+=\\s*item\\.qty" }
          ],
          hint: "Delete the TODO comment and type <code>total += item.qty;</code> inside the loop, before its closing brace.",
          explain: "The <code>#items</code> field is private: code outside the class cannot reach in and corrupt the Map. Every read and write goes through methods such as <code>add</code>, <code>count</code> and <code>names</code>, which is encapsulation in practice.",
          solutionLang: "js",
          solution: INV_COUNT_FINAL
        }
      },
      {
        title: "Guard stock when removing",
        summary: "Throw clear errors and leave the basket unchanged when a rule is broken.",
        body: [
          { p: "Customers make mistakes, so a method must protect the object's rules. <code>remove(name, qty)</code> should throw an <code>Error</code> for an unknown fruit and a <code>RangeError</code> when asked for more than is in stock. Only after both checks pass may it change anything." },
          { note: { kind: "tip", title: "Read the output carefully", html: "The program removes 2 apples (leaving 1), prints the new count <code>3</code>, then tries to remove 5 apples. Your <code>RangeError</code> message becomes the second line." } }
        ],
        lab: {
          mode: "js",
          title: "Write the remove method",
          task: "Complete <code>remove(name, qty)</code>. If the item is missing, throw <code>new Error(\"Unknown item: \" + name)</code>. If <code>qty</code> is greater than <code>item.qty</code>, throw <code>new RangeError(`Only ${item.qty} ${name} in stock`)</code>. If <code>qty === item.qty</code>, delete the item from the Map; otherwise subtract <code>qty</code> from <code>item.qty</code>. The output should be <code>3</code>, <code>RangeError: Only 1 apple in stock</code>, and <code>apple, pear</code>.",
          js: INV_REMOVE_START,
          expected: code("3", "RangeError: Only 1 apple in stock", "apple, pear"),
          checks: [
            { label: "A missing item throws an Error", pattern: "throw\\s+new\\s+Error\\s*\\([^)]*Unknown item" },
            { label: "Removing too many throws a RangeError with the stock count", test: src => /throw\s+new\s+RangeError\s*\(/.test(src) && /Only\s+\$\{item\.qty\}\s+\$\{name\}\s+in stock/.test(src) },
            { label: "The item is deleted when its whole quantity is removed", pattern: "this\\.#items\\.delete\\s*\\(\\s*name\\s*\\)" },
            { label: "Partial removals subtract from item.qty", pattern: "item\\.qty\\s*-=\\s*qty" }
          ],
          hint: "Start with <code>const item = this.#items.get(name);</code>. Check <code>if (!item)</code> first, then <code>if (qty &gt; item.qty)</code>. The template literal uses backticks so <code>${item.qty}</code> and <code>${name}</code> are filled in.",
          explain: "Validating before mutating is what makes a method safe to call. If an error is thrown, the basket is exactly as it was before the call. The error type also tells callers what went wrong: <code>RangeError</code> means the value was out of range.",
          solutionLang: "js",
          solution: INV_REMOVE_FINAL
        }
      },
      {
        title: "Value the stock and find low stock",
        summary: "Add two read-only views built from the same private data.",
        body: [
          { p: "Managers need answers: what is the basket worth, and which items are running low? Add a <code>value</code> getter and a <code>lowStock(limit)</code> method. Neither changes the basket — they only read from it." }
        ],
        lab: {
          mode: "js",
          title: "Write value and lowStock()",
          task: "Complete <code>get value()</code> so it adds <code>item.lineTotal</code> for every item and rounds to cents. Complete <code>lowStock(limit)</code> so it returns a sorted array of names whose quantity is at or below <code>limit</code>. With 3 apples at 0.60 and 2 pears at 0.85, the program should print <code>3.50</code> and <code>pear</code>. Only pears are at the limit of 2.",
          js: INV_VALUE_START,
          expected: "3.50\npear",
          checks: [
            { label: "value adds each item's lineTotal", test: src => /get\s+value\s*\(\)\s*\{[\s\S]*?lineTotal/.test(src) },
            { label: "value rounds the sum to cents", pattern: "Math\\.round\\s*\\([\\s\\S]*?100\\s*\\)\\s*/\\s*100" },
            { label: "lowStock compares each quantity with the limit", pattern: "item\\.qty\\s*<=\\s*limit" }
          ],
          hint: "In <code>value</code>: <code>let sum = 0; for (const item of this.#items.values()) sum += item.lineTotal; return Math.round(sum * 100) / 100;</code>. In <code>lowStock</code>, push <code>item.name</code> when the condition holds, then return <code>names.sort()</code>.",
          explain: "<code>value</code> reuses <code>item.lineTotal</code> instead of repeating <code>price * qty</code>, so the pricing rule lives in exactly one place. Returning a new array from <code>lowStock</code> keeps the internal Map private.",
          solutionLang: "js",
          solution: INV_VALUE_FINAL
        }
      },
      {
        title: "Prove the rules with tests",
        summary: "Turn the invariants into small checks that fail loudly.",
        body: [
          { p: "A class is only as reliable as its tests. The starter has a tiny <code>check(label, condition)</code> helper and two passing checks. Add two more: one proving that removing 99 apples throws a <code>RangeError</code>, and one proving the value is 2.90 after removing one apple." },
          { note: { kind: "info", title: "Why catch the error?", html: "If the RangeError escapes, the whole program stops and the final line never prints. A <code>try/catch</code> lets the test inspect the error and then continue." } }
        ],
        lab: {
          mode: "js",
          title: "Add the missing tests",
          task: "Add two checks before the final <code>console.log</code>: use a <code>try/catch</code> to confirm that <code>basket.remove(\"apple\", 99)</code> throws an <code>instanceof RangeError</code>, then remove 1 apple and confirm <code>basket.value</code> is within 0.001 of 2.9. The output should be <code>4 tests passed</code>.",
          js: INV_TEST_START,
          expected: "4 tests passed",
          checks: [
            { label: "At least four named check() calls exist", test: src => H.blockCount(src, /\bcheck\s*\(\s*["']/g) >= 4 },
            { label: "A RangeError is caught and asserted", test: src => /catch\s*\(/.test(src) && /instanceof\s+RangeError/.test(src) },
            { label: "The value after removal is asserted", pattern: "2\\.9" }
          ],
          hint: "Set <code>let guarded = false;</code>, run <code>basket.remove(\"apple\", 99)</code> inside <code>try</code>, set <code>guarded = err instanceof RangeError</code> inside <code>catch</code>, then call <code>check(\"refuses to remove more than stock\", guarded)</code>. Next, <code>basket.remove(\"apple\", 1)</code> and check <code>Math.abs(basket.value - 2.9) &lt; 0.001</code>.",
          explain: "Tests are executable documentation: they state what the object promises. If someone later breaks the stock guard while adding a new feature, this script fails immediately instead of letting bad inventory data reach customers.",
          solutionLang: "js",
          solution: INV_TEST_FINAL
        }
      }
    ]
  });
})();
