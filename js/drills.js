/* Hands-on practice drills: short, checkable exercises for every course.
   Code drills run in the same lab engine as lessons. `expected` drills compare
   printed output; `checks` drills test the source with patterns or functions. */
(function () {
  const drill = ZTC.drill;
  const code = ZTC.code;

  /* Pull the body of the first CSS rule that matches a selector. */
  function ruleText(css, selector) {
    const safe = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const match = new RegExp(safe + "\\s*\\{([^}]*)\\}", "i").exec(css || "");
    return match ? match[1] : "";
  }
  function has(text, pattern) {
    return new RegExp(pattern, "i").test(text || "");
  }
  function blockCount(src, pattern) {
    return (String(src || "").match(pattern) || []).length;
  }

  /* ======================================================================
     HTML
     ====================================================================== */

  drill({
    id: "html-heading", subject: "html", topic: "Headings & paragraphs", level: 1,
    title: "Mark up a heading and a paragraph",
    prompt: "The text below has no HTML yet. Wrap <strong>My Apple Stand</strong> in an <code>&lt;h1&gt;</code> element and the sentence in a <code>&lt;p&gt;</code> element.",
    code: { html: "My Apple Stand\n\nTwo apples, picked today." },
    checks: [
      { label: "A heading: <h1>My Apple Stand</h1>", pattern: "<h1>\\s*My Apple Stand\\s*</h1>" },
      { label: "A paragraph with the sentence", pattern: "<p>\\s*Two apples, picked today\\.\\s*</p>" }
    ],
    hint: "Tags come in pairs: an opening tag such as <code>&lt;h1&gt;</code> and a closing tag such as <code>&lt;/h1&gt;</code>. Put the text between them.",
    explain: "A heading names the section and a paragraph holds ordinary text. Browsers use the heading level to build a page outline, so every page should have one clear <code>&lt;h1&gt;</code>.",
    solutionLang: "html",
    solution: "<h1>My Apple Stand</h1>\n<p>Two apples, picked today.</p>"
  });

  drill({
    id: "html-list-link", subject: "html", topic: "Lists & links", level: 1,
    title: "Turn plain lines into a list and a link",
    prompt: "Make the three apple names a bulleted list: a <code>&lt;ul&gt;</code> containing three <code>&lt;li&gt;</code> items. Then close the link to <code>basket.html</code> so the whole sentence is clickable.",
    code: { html: "<p>Our apples:</p>\n- Honeycrisp\n- Gala\n- Granny Smith\n\n<p><a href=\"basket.html\">See the basket" },
    checks: [
      { label: "A <ul> list with exactly three <li> items", test: (src) => blockCount(src, /<li[\s>]/gi) === 3 && /<ul[\s>]/i.test(src) && /<\/ul>/i.test(src) },
      { label: "The items are Honeycrisp, Gala and Granny Smith", test: (src) => ["Honeycrisp", "Gala", "Granny Smith"].every(name => new RegExp("<li>\\s*" + name + "\\s*</li>", "i").test(src)) },
      { label: "The link targets basket.html and is closed", pattern: "<a\\s+href=[\"']basket\\.html[\"'][^>]*>\\s*See the basket\\s*</a>" }
    ],
    hint: "A list looks like <code>&lt;ul&gt; &lt;li&gt;Item&lt;/li&gt; &lt;/ul&gt;</code>. The closing anchor tag is <code>&lt;/a&gt;</code>, placed after the word “basket”.",
    explain: "Lists group related items and links use the <code>href</code> attribute to say where they go. Every element you open should be closed, or the browser has to guess where it ends.",
    solutionLang: "html",
    solution: "<p>Our apples:</p>\n<ul>\n  <li>Honeycrisp</li>\n  <li>Gala</li>\n  <li>Granny Smith</li>\n</ul>\n<p><a href=\"basket.html\">See the basket</a></p>"
  });

  drill({
    id: "html-semantic", subject: "html", topic: "Semantic HTML", level: 2,
    title: "Replace generic boxes with landmarks",
    prompt: "The page uses three <code>&lt;div&gt;</code> wrappers. Replace the outer <code>div</code> elements with <code>&lt;header&gt;</code>, <code>&lt;main&gt;</code> and <code>&lt;footer&gt;</code>, and wrap the sentence inside <code>main</code> in an <code>&lt;article&gt;</code>.",
    code: { html: "<div class=\"top\">\n  <h1>Hillside Apple Stand</h1>\n</div>\n<div class=\"content\">\n  <p>Fresh apples every Saturday.</p>\n</div>\n<div class=\"bottom\">\n  <p>12 Orchard Lane</p>\n</div>" },
    checks: [
      { label: "A <header> landmark", test: (src) => /<header[\s>]/i.test(src) && /<\/header>/i.test(src) },
      { label: "A <main> landmark", test: (src) => /<main[\s>]/i.test(src) && /<\/main>/i.test(src) },
      { label: "A <footer> landmark", test: (src) => /<footer[\s>]/i.test(src) && /<\/footer>/i.test(src) },
      { label: "An <article> around the sentence inside main", test: (src) => { const m = /<main[\s>][\s\S]*<\/main>/i.exec(src); return !!m && /<article[\s>][\s\S]*Fresh apples every Saturday\.[\s\S]*<\/article>/i.test(m[0]); } }
    ],
    hint: "Keep the text exactly where it is and swap only the wrapper tags, for example <code>&lt;div class=\"top\"&gt;</code> becomes <code>&lt;header&gt;</code>.",
    explain: "Semantic elements describe what a region <em>is</em>. Screen readers can jump straight to <code>header</code>, <code>main</code> and <code>footer</code>, and search engines understand the page structure far better than a pile of divs.",
    solutionLang: "html",
    solution: "<header>\n  <h1>Hillside Apple Stand</h1>\n</header>\n<main>\n  <article>\n    <p>Fresh apples every Saturday.</p>\n  </article>\n</main>\n<footer>\n  <p>12 Orchard Lane</p>\n</footer>"
  });

  drill({
    id: "html-form", subject: "html", topic: "Forms & labels", level: 2,
    title: "Connect a label to its input",
    prompt: "This sign-up form has three problems. Connect the label to the input with <code>for=\"email\"</code> and <code>id=\"email\"</code>, make the input <code>type=\"email\"</code>, and give the button <code>type=\"submit\"</code>.",
    code: { html: "<form>\n  <label>Email</label>\n  <input name=\"email\">\n  <button>Join the list</button>\n</form>" },
    checks: [
      { label: "The label points at email with for=\"email\"", pattern: "<label[^>]*for=[\"']email[\"'][^>]*>\\s*Email\\s*</label>" },
      { label: "The input has id=\"email\"", pattern: "<input[^>]*id=[\"']email[\"'][^>]*>" },
      { label: "The input is type=\"email\"", pattern: "<input[^>]*type=[\"']email[\"'][^>]*>" },
      { label: "The button is type=\"submit\"", pattern: "<button[^>]*type=[\"']submit[\"'][^>]*>\\s*Join the list\\s*</button>" }
    ],
    hint: "A label’s <code>for</code> value must match the input’s <code>id</code> exactly. Attributes sit inside the opening tag: <code>&lt;input id=\"email\" type=\"email\"&gt;</code>.",
    explain: "Connecting a label makes the whole label clickable and gives screen readers a name for the field. <code>type=\"email\"</code> brings up the right keyboard on phones and basic validation; <code>type=\"submit\"</code> makes the button send the form.",
    solutionLang: "html",
    solution: "<form>\n  <label for=\"email\">Email</label>\n  <input id=\"email\" name=\"email\" type=\"email\">\n  <button type=\"submit\">Join the list</button>\n</form>"
  });

  drill({
    id: "html-table", subject: "html", topic: "Tables", level: 2,
    title: "Add table sections and header scope",
    prompt: "Group the header row in a <code>&lt;thead&gt;</code> and the two price rows in a <code>&lt;tbody&gt;</code>. Then add <code>scope=\"col\"</code> to both <code>&lt;th&gt;</code> cells so assistive technology knows they label columns.",
    code: { html: "<table>\n  <caption>Today's prices</caption>\n  <tr><th>Item</th><th>Price</th></tr>\n  <tr><td>Apple</td><td>1.20</td></tr>\n  <tr><td>Pear</td><td>0.85</td></tr>\n</table>" },
    checks: [
      { label: "A <thead> around the header row", test: (src) => /<thead[\s>][\s\S]*<th[\s>][\s\S]*<\/thead>/i.test(src) },
      { label: "A <tbody> around the price rows", test: (src) => /<tbody[\s>][\s\S]*Apple[\s\S]*Pear[\s\S]*<\/tbody>/i.test(src) && blockCount(src, /<td[\s>]/gi) === 4 },
      { label: "Both header cells have scope=\"col\"", test: (src) => blockCount(src, /<th[\s>]/gi) === 2 && blockCount(src, /<th[^>]*scope=[\"']col[\"'][^>]*>/gi) === 2 }
    ],
    hint: "Put <code>&lt;thead&gt;</code> after <code>&lt;caption&gt;</code> and close it after the first row. The attribute goes inside the tag: <code>&lt;th scope=\"col\"&gt;Item&lt;/th&gt;</code>.",
    explain: "<code>thead</code> and <code>tbody</code> separate column headings from data, which helps styling, printing and screen readers. <code>scope=\"col\"</code> says “this heading describes the column below it”.",
    solutionLang: "html",
    solution: "<table>\n  <caption>Today's prices</caption>\n  <thead>\n    <tr><th scope=\"col\">Item</th><th scope=\"col\">Price</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>Apple</td><td>1.20</td></tr>\n    <tr><td>Pear</td><td>0.85</td></tr>\n  </tbody>\n</table>"
  });

  drill({
    id: "html-accessibility", subject: "html", topic: "Accessible HTML", level: 2,
    title: "Write alt text and use a real button",
    prompt: "Give the image a meaningful <code>alt</code> attribute of at least eight characters (describe the picture, do not just repeat the file name). Then replace the <code>&lt;div class=\"button\"&gt;</code> with a real <code>&lt;button type=\"button\"&gt;</code> that still says “Order now”.",
    code: { html: "<img src=\"assets/apple-basket.svg\" width=\"180\">\n<div class=\"button\">Order now</div>" },
    checks: [
      { label: "The image has descriptive alt text", test: (src) => { const m = /<img[^>]*alt=[\"']([^\"']+)[\"'][^>]*>/i.exec(src); return !!m && m[1].trim().length >= 8 && !/apple-basket\.svg|^image$|^photo$/i.test(m[1].trim()); } },
      { label: "A real <button type=\"button\"> says Order now", pattern: "<button[^>]*type=[\"']button[\"'][^>]*>\\s*Order now\\s*</button>" },
      { label: "The generic <div> button is gone", test: (src) => !/<div/i.test(src) }
    ],
    hint: "Alt text describes what a sighted person would need to know: <code>alt=\"A wicker basket filled with red apples\"</code>. A <code>div</code> cannot be focused or activated with the keyboard, but a <code>button</code> can.",
    explain: "Images that carry meaning need alt text so screen-reader users get the same information. A real <code>&lt;button&gt;</code> comes with keyboard focus, Enter and Space support, and the correct role for free.",
    solutionLang: "html",
    solution: "<img src=\"assets/apple-basket.svg\" width=\"180\" alt=\"Two red apples in a wicker basket\">\n<button type=\"button\">Order now</button>"
  });

  drill({
    id: "html-quiz-nav", subject: "html", kind: "quiz", topic: "Semantic HTML", level: 1,
    title: "Choosing a landmark element",
    question: "Which element best marks the main navigation links of a page?",
    options: ["<div>", "<nav>", "<aside>", "<section>"],
    answer: 1,
    explain: "<code>&lt;nav&gt;</code> describes a block of navigation links. <code>&lt;div&gt;</code> carries no meaning, <code>&lt;aside&gt;</code> is for tangential content and <code>&lt;section&gt;</code> is a generic themed section."
  });

  /* ======================================================================
     CSS
     ====================================================================== */

  const cssPriceHtml = "<p class=\"price\">2 apples — $1.20</p>\n<p>Fresh from the orchard today.</p>";
  drill({
    id: "css-selector", subject: "css", topic: "Selectors", level: 1,
    title: "Style one element by its class",
    prompt: "Without editing the HTML, make only the price bold and apple-red (<code>#b84a32</code>). Write the declarations inside the <code>.price</code> rule.",
    code: { html: cssPriceHtml, css: "/* Style only the price */\n.price {\n  \n}" },
    checks: [
      { label: ".price sets the colour to #b84a32", test: (src) => has(ruleText(src, ".price"), "color\\s*:\\s*#b84a32") },
      { label: ".price makes the text bold", test: (src) => has(ruleText(src, ".price"), "font-weight\\s*:\\s*(bold|700)") }
    ],
    hint: "Declarations look like <code>property: value;</code>. Try <code>color: #b84a32;</code> and <code>font-weight: bold;</code>.",
    explain: "A class selector such as <code>.price</code> targets every element with <code>class=\"price\"</code>. The second paragraph has no class, so it stays untouched.",
    solutionLang: "css",
    solution: ".price {\n  color: #b84a32;\n  font-weight: bold;\n}"
  });

  drill({
    id: "css-box", subject: "css", topic: "Box model", level: 1,
    title: "Give a card breathing room",
    prompt: "Turn the plain text into a card. On <code>.card</code>, add <code>16px</code> of padding on every side, a <code>1px solid</code> border, an <code>8px</code> border-radius and a <code>max-width</code> of <code>320px</code>.",
    code: { html: "<div class=\"card\">Two apples in a basket</div>", css: ".card {\n  /* padding, border, border-radius, max-width */\n}" },
    checks: [
      { label: "16px padding on all sides", test: (src) => has(ruleText(src, ".card"), "padding\\s*:\\s*16px") },
      { label: "A 1px solid border", test: (src) => has(ruleText(src, ".card"), "border\\s*:\\s*1px\\s+solid") },
      { label: "An 8px rounded corner", test: (src) => has(ruleText(src, ".card"), "border-radius\\s*:\\s*8px") },
      { label: "A maximum width of 320px", test: (src) => has(ruleText(src, ".card"), "max-width\\s*:\\s*320px") }
    ],
    hint: "One rule can hold all four declarations: <code>padding: 16px; border: 1px solid #c9bfae; border-radius: 8px; max-width: 320px;</code>.",
    explain: "Padding pushes content away from the inside edge of the border; margin would push other elements away on the outside. Border-radius rounds the corners, and max-width stops the card from stretching across a wide screen.",
    solutionLang: "css",
    solution: ".card {\n  padding: 16px;\n  border: 1px solid #c9bfae;\n  border-radius: 8px;\n  max-width: 320px;\n}"
  });

  drill({
    id: "css-flex", subject: "css", topic: "Flexbox", level: 2,
    title: "Space out a navigation bar",
    prompt: "Make <code>.bar</code> a flex container: lay the links in a row, push them apart with space between, and centre them vertically.",
    code: { html: "<nav class=\"bar\">\n  <a href=\"#\">Home</a>\n  <a href=\"#\">Apples</a>\n  <a href=\"#\">Contact</a>\n</nav>", css: ".bar {\n  /* display, justify-content, align-items */\n}" },
    checks: [
      { label: "display: flex", test: (src) => has(ruleText(src, ".bar"), "display\\s*:\\s*flex") },
      { label: "justify-content: space-between", test: (src) => has(ruleText(src, ".bar"), "justify-content\\s*:\\s*space-between") },
      { label: "align-items: center", test: (src) => has(ruleText(src, ".bar"), "align-items\\s*:\\s*center") }
    ],
    hint: "Inside <code>.bar</code> write <code>display: flex;</code> first. The default direction is already a row; <code>justify-content</code> works along that row.",
    explain: "Flexbox arranges children along one axis. <code>justify-content</code> places them along the main axis (the row here), while <code>align-items</code> lines them up on the cross axis (vertically).",
    solutionLang: "css",
    solution: ".bar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 16px;\n  padding: 12px 16px;\n  background: #fffdf8;\n}"
  });

  drill({
    id: "css-grid", subject: "css", topic: "CSS Grid", level: 2,
    title: "Build a three-column grid",
    prompt: "Arrange the four cells in three equal columns with a <code>12px</code> gap. Use <code>display: grid</code> and <code>grid-template-columns: repeat(3, 1fr)</code> (or three <code>1fr</code> values).",
    code: { html: "<div class=\"grid\">\n  <div class=\"cell\">1</div>\n  <div class=\"cell\">2</div>\n  <div class=\"cell\">3</div>\n  <div class=\"cell\">4</div>\n</div>", css: ".grid {\n  /* grid columns and gap */\n}\n\n.cell {\n  padding: 16px;\n  background: #dce9f1;\n  border-radius: 8px;\n  text-align: center;\n}" },
    checks: [
      { label: "display: grid", test: (src) => has(ruleText(src, ".grid"), "display\\s*:\\s*grid") },
      { label: "Three equal columns", test: (src) => { const b = ruleText(src, ".grid"); return has(b, "grid-template-columns\\s*:\\s*repeat\\(\\s*3\\s*,\\s*1fr\\s*\\)") || has(b, "grid-template-columns\\s*:\\s*1fr\\s+1fr\\s+1fr"); } },
      { label: "A 12px gap", test: (src) => has(ruleText(src, ".grid"), "gap\\s*:\\s*12px") }
    ],
    hint: "<code>repeat(3, 1fr)</code> means “three columns, each taking one equal share of the free space”.",
    explain: "Grid is two-dimensional: you describe tracks once and every child flows into the next cell. <code>1fr</code> shares the available width equally, and <code>gap</code> spaces tracks without margins.",
    solutionLang: "css",
    solution: ".grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 12px;\n}\n\n.cell {\n  padding: 16px;\n  background: #dce9f1;\n  border-radius: 8px;\n  text-align: center;\n}"
  });

  drill({
    id: "css-hover", subject: "css", topic: "States & focus", level: 2,
    title: "Style a button in every state",
    prompt: "Turn the link into a button: give <code>.btn</code> a dark green background (<code>#1f3a2e</code>), light text, padding and no underline. On <code>.btn:hover</code> use the apple background <code>#b84a32</code>. On <code>.btn:focus-visible</code> add a <code>3px solid</code> gold (<code>#d9a441</code>) outline.",
    code: { html: "<a class=\"btn\" href=\"#\">Add to basket</a>", css: ".btn {\n  display: inline-block;\n}\n\n/* Add :hover and :focus-visible states below */" },
    checks: [
      { label: ".btn has a background and no underline", test: (src) => { const b = ruleText(src, ".btn"); return has(b, "background[^:]*:\\s*#1f3a2e") && has(b, "text-decoration\\s*:\\s*none"); } },
      { label: "Hover changes the background to #b84a32", test: (src) => has(ruleText(src, ".btn:hover"), "background[^:]*:\\s*#b84a32") },
      { label: "Focus-visible shows a 3px solid #d9a441 outline", test: (src) => { const b = ruleText(src, ".btn:focus-visible"); return has(b, "outline\\s*:\\s*3px\\s+solid\\s+#d9a441") || (has(b, "outline\\s*:\\s*3px\\s+solid") && has(b, "outline-color\\s*:\\s*#d9a441")); } }
    ],
    hint: "Pseudo-classes attach to the selector with a colon: <code>.btn:hover { ... }</code>. Never remove the outline without replacing it — here you replace the default with a clear gold ring.",
    explain: "Hover gives mouse users feedback, but keyboard users never hover. <code>:focus-visible</code> shows a ring only when focus arrives from the keyboard, so your button stays usable without a mouse.",
    solutionLang: "css",
    solution: ".btn {\n  display: inline-block;\n  padding: 10px 16px;\n  background: #1f3a2e;\n  color: #fff9ee;\n  border-radius: 9px;\n  text-decoration: none;\n}\n\n.btn:hover {\n  background: #b84a32;\n}\n\n.btn:focus-visible {\n  outline: 3px solid #d9a441;\n  outline-offset: 2px;\n}"
  });

  drill({
    id: "css-responsive", subject: "css", topic: "Responsive design", level: 2,
    title: "Stack a row on small screens",
    prompt: "On wide screens the row should have three equal columns and a <code>12px</code> gap. Add a media query for screens up to <code>600px</code> wide that changes the row to a single column.",
    code: { html: "<div class=\"row\">\n  <div class=\"box\">One</div>\n  <div class=\"box\">Two</div>\n  <div class=\"box\">Three</div>\n</div>", css: ".row {\n  display: grid;\n  gap: 12px;\n  /* desktop: three equal columns */\n}\n\n.box {\n  padding: 16px;\n  background: #e6f0e7;\n  border-radius: 8px;\n}\n\n/* Mobile: one column below 600px */\n" },
    checks: [
      { label: "The row has three equal columns on desktop", test: (src) => { const b = ruleText(src, ".row"); return has(b, "grid-template-columns\\s*:\\s*repeat\\(\\s*3\\s*,\\s*1fr\\s*\\)") || has(b, "grid-template-columns\\s*:\\s*1fr\\s+1fr\\s+1fr"); } },
      { label: "A media query targets max-width: 600px", pattern: "@media\\s*\\(\\s*max-width\\s*:\\s*600px\\s*\\)" },
      { label: "Inside the media query .row becomes one column", test: (src) => { const m = /@media\s*\(\s*max-width\s*:\s*600px\s*\)\s*\{([\s\S]*)\}\s*$/i.exec(src.trim()); return !!m && /\.row\s*\{[^}]*grid-template-columns\s*:\s*1fr/i.test(m[1]); } }
    ],
    hint: "Put the mobile rule after the desktop rule so it can override it: <code>@media (max-width: 600px) { .row { grid-template-columns: 1fr; } }</code>.",
    explain: "A media query applies CSS only when a condition is true. Mobile-first design often starts with one column and widens, but overriding a desktop grid at a breakpoint works too — just keep the order right, because later rules win.",
    solutionLang: "css",
    solution: ".row {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 12px;\n}\n\n.box {\n  padding: 16px;\n  background: #e6f0e7;\n  border-radius: 8px;\n}\n\n@media (max-width: 600px) {\n  .row {\n    grid-template-columns: 1fr;\n  }\n}"
  });

  drill({
    id: "css-quiz-specificity", subject: "css", kind: "quiz", topic: "Specificity", level: 2,
    title: "Which rule wins?",
    question: "Four rules set a colour on the same paragraph and all have the same importance. Which selector wins?",
    options: ["p", "p.total", ".total", "#total"],
    answer: 3,
    explain: "Specificity compares selector types: an ID (<code>#total</code>) beats a class, attribute or pseudo-class, which beats any number of element selectors. Inline styles beat all three, and <code>!important</code> beats normal declarations."
  });

  /* ======================================================================
     JavaScript
     ====================================================================== */

  drill({
    id: "js-add-apples", subject: "js", topic: "Variables", level: 1,
    title: "Add three apples with +=",
    prompt: "The basket starts with 2 apples. Add 3 more using <code>+=</code> so the program prints <code>5</code>.",
    code: { js: "let apples = 2;\n\n// Add 3 more apples with +=, then print the total.\nconsole.log(apples);" },
    expected: "5",
    hint: "<code>+=</code> adds to the current value: <code>apples += 3;</code>.",
    explain: "<code>apples += 3</code> is shorthand for <code>apples = apples + 3</code>. Without it the variable is never changed, so the program still prints 2.",
    solution: "let apples = 2;\napples += 3;\nconsole.log(apples);"
  });

  drill({
    id: "js-template", subject: "js", topic: "Strings", level: 1,
    title: "Build a sentence with a template literal",
    prompt: "Use a template literal (backticks) to print the sentence <code>2 apples in the basket</code> using the two variables. Do not type the numbers and words directly.",
    code: { js: "const count = 2;\nconst fruit = \"apples\";\n\n// Print the sentence with a template literal.\nconsole.log(\"\");" },
    expected: "2 apples in the basket",
    hint: "Backticks look like this: <code>`${count} ${fruit} in the basket`</code>. Anything inside <code>${...}</code> is evaluated as JavaScript.",
    explain: "Template literals keep text and values together without lots of <code>+</code> signs. Inside <code>${...}</code> you can put any expression, including maths and function calls.",
    solution: code(
      "const count = 2;",
      "const fruit = \"apples\";",
      "",
      "console.log(`${count} ${fruit} in the basket`);"
    )
  });

  drill({
    id: "js-even-odd", subject: "js", topic: "Conditionals", level: 1,
    title: "Even or odd apples",
    prompt: "Use <code>if</code> and <code>else</code> to set <code>parity</code> to <code>\"even\"</code> when <code>apples</code> can be divided by 2, and <code>\"odd\"</code> otherwise. The program should print <code>odd</code>.",
    code: { js: "const apples = 7;\nlet parity = \"?\";\n\n// Use if / else to choose \"even\" or \"odd\".\n\nconsole.log(parity);" },
    expected: "odd",
    hint: "The remainder operator <code>%</code> gives what is left over: <code>apples % 2 === 0</code> is true for even numbers.",
    explain: "<code>===</code> compares both value and type and returns <code>true</code> or <code>false</code>. The <code>%</code> operator is perfect for “is it divisible by…?” checks.",
    solution: code(
      "const apples = 7;",
      "let parity = \"?\";",
      "",
      "if (apples % 2 === 0) {",
      "  parity = \"even\";",
      "} else {",
      "  parity = \"odd\";",
      "}",
      "",
      "console.log(parity);"
    )
  });

  drill({
    id: "js-loop-total", subject: "js", topic: "Loops", level: 1,
    title: "Add the numbers 1 to 5",
    prompt: "Use a <code>for</code> loop to add every whole number from 1 to 5 to <code>total</code>, then print the result. The output should be <code>15</code>.",
    code: { js: "let total = 0;\n\n// Add 1, 2, 3, 4 and 5 to total with a for loop.\n\nconsole.log(total);" },
    expected: "15",
    hint: "A loop has three parts: <code>for (let n = 1; n &lt;= 5; n++) { total += n; }</code>. The middle part is the condition that keeps it going.",
    explain: "The loop variable <code>n</code> starts at 1, the body runs while <code>n &lt;= 5</code>, and <code>n++</code> adds one after each pass. The loop stops as soon as the condition becomes false — no risk of running forever.",
    solution: code(
      "let total = 0;",
      "",
      "for (let n = 1; n <= 5; n++) {",
      "  total += n;",
      "}",
      "",
      "console.log(total);"
    )
  });

  drill({
    id: "js-double", subject: "js", topic: "Functions", level: 1,
    title: "Finish the double function",
    prompt: "Complete <code>double(n)</code> so it <strong>returns</strong> twice the number it is given. With 21 the program should print <code>42</code>.",
    code: { js: "function double(n) {\n  // Return twice n.\n  return n;\n}\n\nconsole.log(double(21));" },
    expected: "42",
    hint: "Replace <code>return n;</code> with <code>return n * 2;</code>. Printing inside the function is not the same as returning a value.",
    explain: "<code>return</code> hands a value back to whoever called the function. That is what lets you chain calls and store the result in a variable; <code>console.log</code> only displays it.",
    solution: code(
      "function double(n) {",
      "  return n * 2;",
      "}",
      "",
      "console.log(double(21));"
    )
  });

  drill({
    id: "js-cart-total", subject: "js", topic: "Arrays", level: 2,
    title: "Total a list of prices",
    prompt: "Add every price in the array to <code>total</code>, then print it with exactly two decimals. The output should be <code>4.50</code>.",
    code: { js: "const prices = [1.2, 0.8, 2.5];\nlet total = 0;\n\n// Add every price to total, then print it with two decimals.\nconsole.log(total.toFixed(2));" },
    expected: "4.50",
    hint: "Try <code>for (const price of prices) { total += price; }</code>. <code>toFixed(2)</code> turns 4.5 into the string \"4.50\".",
    explain: "A <code>for...of</code> loop visits each value in an array. <code>reduce()</code> does the same job in one expression: <code>prices.reduce((sum, price) =&gt; sum + price, 0)</code>. <code>toFixed()</code> returns a string, which is what you want for money on screen.",
    solution: code(
      "const prices = [1.2, 0.8, 2.5];",
      "let total = 0;",
      "",
      "for (const price of prices) {",
      "  total += price;",
      "}",
      "",
      "console.log(total.toFixed(2));"
    )
  });

  drill({
    id: "js-object-order", subject: "js", topic: "Objects", level: 2,
    title: "Format an order from an object",
    prompt: "Use the properties of <code>order</code> to print <code>3 x apple = $1.20</code>. The price is <code>qty * price</code> shown with two decimals.",
    code: { js: "const order = { item: \"apple\", qty: 3, price: 0.4 };\n\n// Print: 3 x apple = $1.20\nconsole.log(\"\");" },
    expected: "3 x apple = $1.20",
    hint: "Read properties with a dot: <code>order.qty</code>, <code>order.item</code>, <code>order.price</code>. A template literal keeps the pieces readable.",
    explain: "Objects group related values under named keys, which is far clearer than three separate variables. Dot notation reads a property, and <code>(order.qty * order.price).toFixed(2)</code> formats the money.",
    solution: code(
      "const order = { item: \"apple\", qty: 3, price: 0.4 };",
      "",
      "console.log(`${order.qty} x ${order.item} = $${(order.qty * order.price).toFixed(2)}`);"
    )
  });

  drill({
    id: "js-filter-stock", subject: "js", topic: "Array methods", level: 2,
    title: "List only what is in stock",
    prompt: "From the <code>stock</code> array, print the names of items with <code>qty</code> above 0, joined by a comma and a space. The output should be <code>apple, plum</code>.",
    code: { js: "const stock = [\n  { name: \"apple\", qty: 2 },\n  { name: \"pear\", qty: 0 },\n  { name: \"plum\", qty: 5 }\n];\n\n// Print the names of items with qty above 0, joined by \", \".\nconsole.log(\"\");" },
    expected: "apple, plum",
    hint: "Chain three methods: <code>filter()</code> keeps items, <code>map()</code> turns each item into its name, and <code>join(\", \")</code> builds one string.",
    explain: "<code>filter</code> and <code>map</code> return new arrays and leave the original untouched. Chaining them reads like a sentence: take the stocked items, take their names, join them into text.",
    solution: code(
      "const stock = [",
      "  { name: \"apple\", qty: 2 },",
      "  { name: \"pear\", qty: 0 },",
      "  { name: \"plum\", qty: 5 }",
      "];",
      "",
      "console.log(stock.filter(item => item.qty > 0).map(item => item.name).join(\", \"));"
    )
  });

  drill({
    id: "js-greet", subject: "js", topic: "Function defaults", level: 2,
    title: "Give a parameter a default value",
    prompt: "Add a default value of <code>\"friend\"</code> to the <code>name</code> parameter so the second call prints <code>Hello, friend!</code> while the first still greets Maya.",
    code: { js: "function greet(name) {\n  return \"Hello, \" + name + \"!\";\n}\n\nconsole.log(greet(\"Maya\"));\nconsole.log(greet());" },
    expected: "Hello, Maya!\nHello, friend!",
    hint: "Default values go in the parameter list: <code>function greet(name = \"friend\")</code>.",
    explain: "A default is used only when the argument is <code>undefined</code> — including when the call leaves it out. Without it, <code>name</code> is <code>undefined</code> and the sentence reads “Hello, undefined!”.",
    solution: code(
      "function greet(name = \"friend\") {",
      "  return \"Hello, \" + name + \"!\";",
      "}",
      "",
      "console.log(greet(\"Maya\"));",
      "console.log(greet());"
    )
  });

  drill({
    id: "js-receipt", subject: "js", topic: "Loops & formatting", level: 3,
    title: "Print an itemised receipt",
    prompt: "Loop over the rows of the basket, where each row is <code>[name, qty, price]</code>. Print one line per item in the form <code>2 x apple @ 0.60 = 1.20</code>, keep a running total, and finish with <code>Total: 2.05</code>.",
    code: { js: "const basket = [\n  [\"apple\", 2, 0.6],\n  [\"pear\", 1, 0.85]\n];\nlet total = 0;\n\n// 1. Loop over the rows and destructure [name, qty, price].\n// 2. Add qty * price to total and print the line.\n// 3. After the loop print \"Total: \" with two decimals." },
    expected: "2 x apple @ 0.60 = 1.20\n1 x pear @ 0.85 = 0.85\nTotal: 2.05",
    hint: "Destructure inside the loop: <code>for (const [name, qty, price] of basket) { ... }</code>. Call <code>.toFixed(2)</code> on the unit price, the line total and the grand total.",
    explain: "Destructuring names the three parts of each row in one line. Accumulating into <code>total</code> inside the loop means the grand total is always the sum of the lines you printed — the same pattern a real till uses.",
    solution: code(
      "const basket = [",
      "  [\"apple\", 2, 0.6],",
      "  [\"pear\", 1, 0.85]",
      "];",
      "let total = 0;",
      "",
      "for (const [name, qty, price] of basket) {",
      "  const line = qty * price;",
      "  total += line;",
      "  console.log(qty + \" x \" + name + \" @ \" + price.toFixed(2) + \" = \" + line.toFixed(2));",
      "}",
      "console.log(\"Total: \" + total.toFixed(2));"
    )
  });

  drill({
    id: "js-quiz-coercion", subject: "js", kind: "quiz", topic: "Data types", level: 1,
    title: "Adding a number and a string",
    question: "What does this program print?<br><code>console.log(2 + \"2\");</code>",
    options: ["4", "NaN", "22", "undefined"],
    answer: 2,
    explain: "When either side of <code>+</code> is a string, JavaScript converts the other side to text and joins them: <code>2</code> becomes <code>\"2\"</code>, giving <code>\"22\"</code>. Subtraction would convert the string to a number instead."
  });

  drill({
    id: "js-quiz-filter", subject: "js", kind: "quiz", topic: "Array methods", level: 2,
    title: "Pick the right array method",
    question: "Which array method returns a <em>new</em> array containing only the items that pass a test?",
    options: ["forEach()", "filter()", "push()", "find()"],
    answer: 1,
    explain: "<code>filter()</code> builds a new array from the items whose callback returns a truthy value. <code>forEach()</code> returns <code>undefined</code>, <code>push()</code> changes the original array and <code>find()</code> returns just the first matching item."
  });

  /* ======================================================================
     Object-oriented programming (JavaScript labs)
     ====================================================================== */

  drill({
    id: "oop-class-basket", subject: "oop", topic: "Classes & methods", level: 1,
    title: "Give a class a working method",
    prompt: "Complete the <code>add(amount)</code> method so it increases <code>this.apples</code>. The basket starts with 2 apples, adds 3, and should print <code>5</code>.",
    code: { js: "class Basket {\n  constructor(apples) {\n    this.apples = apples;\n  }\n\n  add(amount) {\n    // Add amount to this.apples\n  }\n}\n\nconst basket = new Basket(2);\nbasket.add(3);\nconsole.log(basket.apples);" },
    expected: "5",
    hint: "Inside the method, write <code>this.apples += amount;</code>. <code>this</code> is the specific basket the method was called on.",
    explain: "A class is a blueprint; <code>new Basket(2)</code> creates an instance with its own <code>apples</code> property. Methods read and change that instance through <code>this</code>.",
    solution: code(
      "class Basket {",
      "  constructor(apples) {",
      "    this.apples = apples;",
      "  }",
      "",
      "  add(amount) {",
      "    this.apples += amount;",
      "  }",
      "}",
      "",
      "const basket = new Basket(2);",
      "basket.add(3);",
      "console.log(basket.apples);"
    )
  });

  drill({
    id: "oop-method-this", subject: "oop", topic: "this & methods", level: 1,
    title: "Use this to return a tax-inclusive price",
    prompt: "Complete <code>withTax(rate)</code> so it returns the price plus tax as a number rounded to two decimals. With a price of 1.2 and a rate of 0.1 the program should print <code>1.32</code>.",
    code: { js: "class PriceTag {\n  constructor(price) {\n    this.price = price;\n  }\n\n  withTax(rate) {\n    // Return the price plus tax, rounded to 2 decimals as a number\n    return this.price;\n  }\n}\n\nconst tag = new PriceTag(1.2);\nconsole.log(tag.withTax(0.1));" },
    expected: "1.32",
    hint: "<code>Number((this.price * (1 + rate)).toFixed(2))</code> multiplies by 1 + rate, rounds to two decimals and converts the text back to a number.",
    explain: "A method can read any property of its own instance through <code>this</code>. Converting back with <code>Number()</code> matters because <code>toFixed()</code> returns a string, and <code>\"1.32\"</code> would print with quotes in some contexts.",
    solution: code(
      "class PriceTag {",
      "  constructor(price) {",
      "    this.price = price;",
      "  }",
      "",
      "  withTax(rate) {",
      "    return Number((this.price * (1 + rate)).toFixed(2));",
      "  }",
      "}",
      "",
      "const tag = new PriceTag(1.2);",
      "console.log(tag.withTax(0.1));"
    )
  });

  drill({
    id: "oop-encapsulation", subject: "oop", topic: "Encapsulation", level: 2,
    title: "Protect an invariant",
    prompt: "The basket must never go below its starting stock through <code>add()</code>. Change <code>add(amount)</code> so it only adds when <code>amount</code> is greater than 0. The program should print <code>5</code>, not <code>0</code>.",
    code: { js: "class Basket {\n  #apples;\n\n  constructor(apples) {\n    this.#apples = apples;\n  }\n\n  get apples() {\n    return this.#apples;\n  }\n\n  add(amount) {\n    // Only add when amount is greater than 0\n    this.#apples += amount;\n  }\n}\n\nconst basket = new Basket(2);\nbasket.add(3);\nbasket.add(-5);\nconsole.log(basket.apples);" },
    expected: "5",
    hint: "Wrap the change in a guard: <code>if (amount > 0) { this.#apples += amount; }</code>.",
    explain: "The private field <code>#apples</code> can only be changed by the class’s own methods, so <code>add()</code> is the single gatekeeper. Enforcing “never negative” there keeps every instance valid no matter who calls the method.",
    solution: code(
      "class Basket {",
      "  #apples;",
      "",
      "  constructor(apples) {",
      "    this.#apples = apples;",
      "  }",
      "",
      "  get apples() {",
      "    return this.#apples;",
      "  }",
      "",
      "  add(amount) {",
      "    if (amount > 0) {",
      "      this.#apples += amount;",
      "    }",
      "  }",
      "}",
      "",
      "const basket = new Basket(2);",
      "basket.add(3);",
      "basket.add(-5);",
      "console.log(basket.apples);"
    )
  });

  drill({
    id: "oop-inheritance", subject: "oop", topic: "Inheritance & super", level: 2,
    title: "Extend a parent method with super",
    prompt: "<code>SaleItem</code> inherits <code>label()</code> from <code>Product</code>. Complete the child’s <code>label()</code> so it reuses the parent’s text and adds <code>\" (sale)\"</code> at the end. The program should print <code>apple: $0.60 (sale)</code>.",
    code: { js: "class Product {\n  constructor(name, price) {\n    this.name = name;\n    this.price = price;\n  }\n\n  label() {\n    return this.name + \": $\" + this.price.toFixed(2);\n  }\n}\n\nclass SaleItem extends Product {\n  constructor(name, price, discount) {\n    super(name, price);\n    this.discount = discount;\n  }\n\n  label() {\n    // Reuse the parent label and add \" (sale)\"\n    return \"\";\n  }\n}\n\nconst item = new SaleItem(\"apple\", 0.6, 0.1);\nconsole.log(item.label());" },
    expected: "apple: $0.60 (sale)",
    hint: "Inside the overriding method, <code>super.label()</code> calls the parent version. Return <code>super.label() + \" (sale)\"</code>.",
    explain: "<code>super(...)</code> in the constructor runs the parent’s setup, and <code>super.method()</code> calls the parent’s version of a method. Overriding lets a child change one behaviour without duplicating the rest.",
    solution: code(
      "class Product {",
      "  constructor(name, price) {",
      "    this.name = name;",
      "    this.price = price;",
      "  }",
      "",
      "  label() {",
      "    return this.name + \": $\" + this.price.toFixed(2);",
      "  }",
      "}",
      "",
      "class SaleItem extends Product {",
      "  constructor(name, price, discount) {",
      "    super(name, price);",
      "    this.discount = discount;",
      "  }",
      "",
      "  label() {",
      "    return super.label() + \" (sale)\";",
      "  }",
      "}",
      "",
      "const item = new SaleItem(\"apple\", 0.6, 0.1);",
      "console.log(item.label());"
    )
  });

  drill({
    id: "oop-composition", subject: "oop", topic: "Composition", level: 2,
    title: "Let a basket calculate its own total",
    prompt: "A <code>Basket</code> holds plain item objects. Complete <code>total()</code> so it adds up <code>price * qty</code> for every item in <code>this.items</code>. The program should print <code>2.05</code>.",
    code: { js: "class Basket {\n  constructor() {\n    this.items = [];\n  }\n\n  add(item) {\n    this.items.push(item);\n  }\n\n  total() {\n    // Sum price * qty for every item in this.items\n    return 0;\n  }\n}\n\nconst basket = new Basket();\nbasket.add({ name: \"apple\", price: 0.6, qty: 2 });\nbasket.add({ name: \"pear\", price: 0.85, qty: 1 });\nconsole.log(basket.total().toFixed(2));" },
    expected: "2.05",
    hint: "<code>return this.items.reduce((sum, item) =&gt; sum + item.price * item.qty, 0);</code>",
    explain: "Composition means a <code>Basket</code> is built from other objects rather than inheriting from them. It delegates the arithmetic to its items, so adding a new kind of item needs no change to <code>Basket</code>.",
    solution: code(
      "class Basket {",
      "  constructor() {",
      "    this.items = [];",
      "  }",
      "",
      "  add(item) {",
      "    this.items.push(item);",
      "  }",
      "",
      "  total() {",
      "    return this.items.reduce((sum, item) => sum + item.price * item.qty, 0);",
      "  }",
      "}",
      "",
      "const basket = new Basket();",
      "basket.add({ name: \"apple\", price: 0.6, qty: 2 });",
      "basket.add({ name: \"pear\", price: 0.85, qty: 1 });",
      "console.log(basket.total().toFixed(2));"
    )
  });

  drill({
    id: "oop-quiz-when", subject: "oop", kind: "quiz", topic: "When to use OOP", level: 2,
    title: "Choosing the simplest tool",
    question: "A small script only needs to convert a price and format a label. Which design fits best?",
    options: ["A class hierarchy with three subclasses", "Two small functions", "A singleton with a private constructor", "An abstract factory"],
    answer: 1,
    explain: "OOP earns its keep when state and behaviour belong together and change over time. For two independent conversions, plain functions are easier to read, test and reuse. Reach for a class when the data and the rules that protect it should travel together."
  });

  drill({
    id: "oop-quiz-pattern", subject: "oop", kind: "quiz", topic: "Design patterns", level: 3,
    title: "Swapping shipping rules",
    question: "An order page must switch between several shipping calculators at runtime. Which pattern fits most naturally?",
    options: ["Singleton", "Strategy", "Observer", "Factory"],
    answer: 1,
    explain: "Strategy puts each algorithm behind the same interface so the order can swap calculators without a long if/else chain. Observer is about notifying subscribers, Factory is about creating objects, and Singleton restricts a class to one instance."
  });

  /* ======================================================================
     Python
     ====================================================================== */

  drill({
    id: "py-add-apples", subject: "python", topic: "Variables", level: 1,
    title: "Add apples in Python",
    prompt: "The basket starts with 2 apples. Add 3 more with <code>+=</code> so the program prints <code>5</code>.",
    code: { python: "apples = 2\n\n# Add 3 more apples, then print the total.\nprint(apples)" },
    expected: "5",
    hint: "Use <code>apples += 3</code> on its own line before <code>print</code>. Python uses indentation for blocks, but these lines are all at the top level.",
    explain: "Python variables do not need keywords such as <code>let</code>. <code>+=</code> adds to the existing value, and <code>print()</code> shows the result on its own line.",
    solution: "apples = 2\napples += 3\nprint(apples)"
  });

  drill({
    id: "py-fstring", subject: "python", topic: "f-strings", level: 1,
    title: "Print a sentence with an f-string",
    prompt: "Use an f-string to print <code>2 apples in the basket</code> using the two variables. Start the string with <code>f</code> and put variables in curly braces.",
    code: { python: "count = 2\nfruit = \"apples\"\n\n# Print the sentence with an f-string.\nprint(\"TODO\")" },
    expected: "2 apples in the basket",
    hint: "<code>print(f\"{count} {fruit} in the basket\")</code>",
    explain: "An f-string starts with <code>f</code> before the quote. Anything inside <code>{}</code> is replaced by its value, which keeps text and variables together without <code>+</code> or extra commas.",
    solution: "count = 2\nfruit = \"apples\"\n\nprint(f\"{count} {fruit} in the basket\")"
  });

  drill({
    id: "py-discount", subject: "python", topic: "Conditionals", level: 1,
    title: "Apply a bulk discount",
    prompt: "Orders of 4 or more get 10% off the whole order. Use an <code>if</code> statement to set <code>total</code> correctly. The program should print <code>2.16</code>.",
    code: { python: "price = 0.6\nqty = 4\n\n# Orders of 4 or more get 10% off the whole order.\ntotal = price * qty\n\nprint(f\"{total:.2f}\")" },
    expected: "2.16",
    hint: "Check <code>if qty &gt;= 4:</code> and multiply by <code>0.9</code> inside that branch. Remember the colon and the indented block.",
    explain: "<code>if</code> runs its indented block only when the condition is true; <code>else</code> handles every other case. The format spec <code>:.2f</code> prints exactly two decimal places.",
    solution: code(
      "price = 0.6",
      "qty = 4",
      "",
      "if qty >= 4:",
      "    total = price * qty * 0.9",
      "else:",
      "    total = price * qty",
      "",
      "print(f\"{total:.2f}\")"
    )
  });

  drill({
    id: "py-loop-total", subject: "python", topic: "Loops", level: 1,
    title: "Total a list with a for loop",
    prompt: "Add every price in the list to <code>total</code> using a <code>for</code> loop, then print it with two decimals. The output should be <code>4.50</code>.",
    code: { python: "prices = [1.2, 0.8, 2.5]\ntotal = 0\n\n# Add each price to total with a for loop.\nprint(f\"{total:.2f}\")" },
    expected: "4.50",
    hint: "<code>for price in prices:</code> followed by an indented <code>total += price</code>. Python’s loop ends when the indentation ends.",
    explain: "A <code>for</code> loop in Python walks directly through the values of a list — no index variable is needed. Python also has <code>sum(prices)</code>, which does the same thing in one call.",
    solution: code(
      "prices = [1.2, 0.8, 2.5]",
      "total = 0",
      "",
      "for price in prices:",
      "    total += price",
      "",
      "print(f\"{total:.2f}\")"
    )
  });

  drill({
    id: "py-count-items", subject: "python", topic: "Lists", level: 1,
    title: "Count apples and total items",
    prompt: "Without hard-coding the numbers, print how many apples are in the list and how many items it holds in total. The output should be two lines: <code>apples: 3</code> and <code>total: 5</code>.",
    code: { python: "basket = [\"apple\", \"pear\", \"apple\", \"plum\", \"apple\"]\n\n# Count the apples and the total items without hard-coding the numbers.\nprint(\"apples:\", 0)\nprint(\"total:\", 0)" },
    expected: "apples: 3\ntotal: 5",
    hint: "Lists have a <code>.count(value)</code> method, and <code>len(basket)</code> gives the number of items.",
    explain: "<code>basket.count(\"apple\")</code> counts matching values and <code>len()</code> measures any sequence. Print them with commas and Python adds a space between the label and the value.",
    solution: code(
      "basket = [\"apple\", \"pear\", \"apple\", \"plum\", \"apple\"]",
      "",
      "print(\"apples:\", basket.count(\"apple\"))",
      "print(\"total:\", len(basket))"
    )
  });

  drill({
    id: "py-function-total", subject: "python", topic: "Functions", level: 1,
    title: "Return a value from a function",
    prompt: "Complete <code>total(qty, price)</code> so it <strong>returns</strong> the cost. With 3 apples at 0.40 the program should print <code>1.20</code>.",
    code: { python: "def total(qty, price):\n    # Return qty * price\n    return 0\n\nprint(f\"{total(3, 0.4):.2f}\")" },
    expected: "1.20",
    hint: "Change the return line to <code>return qty * price</code>. A function without <code>return</code> hands back <code>None</code>, which cannot be formatted as a number.",
    explain: "Functions are defined with <code>def</code>, take parameters in brackets and send a value back with <code>return</code>. Because <code>total</code> returns a number, the caller can format it with <code>:.2f</code>.",
    solution: code(
      "def total(qty, price):",
      "    return qty * price",
      "",
      "print(f\"{total(3, 0.4):.2f}\")"
    )
  });

  drill({
    id: "py-price-list", subject: "python", topic: "Comprehensions", level: 2,
    title: "Apply 10% off with a list comprehension",
    prompt: "Build a new list, <code>sale_prices</code>, that takes 10% off each price and rounds to 2 decimals. The program should print <code>[1.08, 0.72, 2.25]</code>.",
    code: { python: "prices = [1.2, 0.8, 2.5]\n\n# Build a new list with 10% off each price, rounded to 2 decimals.\nsale_prices = []\n\nprint(sale_prices)" },
    expected: "[1.08, 0.72, 2.25]",
    hint: "A list comprehension looks like <code>[round(price * 0.9, 2) for price in prices]</code>. The expression comes first, then the loop.",
    explain: "A list comprehension builds a new list in one readable expression. <code>round(value, 2)</code> keeps money tidy, and the original <code>prices</code> list is left unchanged.",
    solution: code(
      "prices = [1.2, 0.8, 2.5]",
      "",
      "sale_prices = [round(price * 0.9, 2) for price in prices]",
      "",
      "print(sale_prices)"
    )
  });

  drill({
    id: "py-inventory-dict", subject: "python", topic: "Dictionaries", level: 2,
    title: "Update stock and filter a dictionary",
    prompt: "Add 3 apples to the <code>stock</code> dictionary. Then print a sorted list of the names that have a quantity above 0. The output should be <code>['apple', 'plum']</code>.",
    code: { python: "stock = {\"apple\": 2, \"pear\": 0, \"plum\": 5}\n\n# Add 3 apples to stock.\n\n# Print a sorted list of names that are in stock (qty above 0).\nprint(sorted(stock.keys()))" },
    expected: "['apple', 'plum']",
    hint: "Update with <code>stock[\"apple\"] += 3</code>. Build the list with <code>[name for name, qty in stock.items() if qty &gt; 0]</code> and wrap it in <code>sorted()</code>.",
    explain: "<code>stock[\"apple\"] += 3</code> reads the value, adds 3 and stores it back. Iterating over <code>stock.items()</code> gives both the key and the value, so a comprehension can keep only the names with stock left.",
    solution: code(
      "stock = {\"apple\": 2, \"pear\": 0, \"plum\": 5}",
      "",
      "stock[\"apple\"] += 3",
      "",
      "print(sorted([name for name, qty in stock.items() if qty > 0]))"
    )
  });

  drill({
    id: "py-report-lines", subject: "python", topic: "Looping over tuples", level: 2,
    title: "Print one sales line per item",
    prompt: "Each row in <code>sales</code> is a tuple <code>(name, qty, price)</code>. Loop over the rows and print one line per item, for example <code>apple: $1.20</code>, where the value is <code>qty * price</code> with two decimals.",
    code: { python: "sales = [(\"apple\", 3, 0.4), (\"pear\", 2, 0.55)]\n\n# For each row print: name: $value\n# Example: apple: $1.20" },
    expected: "apple: $1.20\npear: $1.10",
    hint: "Unpack each tuple in the loop: <code>for name, qty, price in sales:</code> and then <code>print(f\"{name}: ${qty * price:.2f}\")</code>.",
    explain: "Unpacking in the <code>for</code> line gives each part of the tuple a clear name. f-strings can format expressions directly, so no temporary variable is needed.",
    solution: code(
      "sales = [(\"apple\", 3, 0.4), (\"pear\", 2, 0.55)]",
      "",
      "for name, qty, price in sales:",
      "    print(f\"{name}: ${qty * price:.2f}\")"
    )
  });

  drill({
    id: "py-try-parse", subject: "python", topic: "Errors", level: 3,
    title: "Skip bad data without crashing",
    prompt: "Convert each value in <code>values</code> to an integer and add it to <code>total</code>. If <code>int()</code> fails, add 1 to <code>skipped</code> instead of stopping. The output should be <code>total: 8</code> and <code>skipped: 1</code>.",
    code: { python: "values = [\"3\", \"two\", \"5\"]\ntotal = 0\nskipped = 0\n\n# Convert each value to int and add it to total.\n# If int() fails, count it in skipped instead of crashing.\n\nprint(\"total:\", total)\nprint(\"skipped:\", skipped)" },
    expected: "total: 8\nskipped: 1",
    hint: "Put the conversion inside <code>try:</code> and catch <code>except ValueError:</code>. Both blocks must be indented under the loop, and the except block increments <code>skipped</code>.",
    explain: "<code>int(\"two\")</code> raises <code>ValueError</code>. Catching that specific error lets the loop continue with the next value — the pattern behind cleaning messy real-world data. Catch the narrowest error you expect, not every error.",
    solution: code(
      "values = [\"3\", \"two\", \"5\"]",
      "total = 0",
      "skipped = 0",
      "",
      "for value in values:",
      "    try:",
      "        total += int(value)",
      "    except ValueError:",
      "        skipped += 1",
      "",
      "print(\"total:\", total)",
      "print(\"skipped:\", skipped)"
    )
  });

  drill({
    id: "py-quiz-immutable", subject: "python", kind: "quiz", topic: "Lists & tuples", level: 1,
    title: "Which collection cannot change?",
    question: "Which Python collection cannot be changed after it is created?",
    options: ["A list", "A tuple", "A dictionary", "A set"],
    answer: 1,
    explain: "A tuple is immutable: once created, its items cannot be replaced, added or removed. Lists, dictionaries and sets are all mutable. Tuples are handy for fixed records such as a row of sales data."
  });

  drill({
    id: "py-quiz-truthy", subject: "python", kind: "quiz", topic: "Truthiness", level: 2,
    title: "What does an empty list evaluate to?",
    question: "What does <code>print(bool([]))</code> output?",
    options: ["True", "None", "An error", "False"],
    answer: 3,
    explain: "Empty collections (<code>[]</code>, <code>{}</code>, <code>\"\"</code>), <code>0</code> and <code>None</code> are all falsy in Python. That is why <code>if basket:</code> is a neat way to ask “is there anything in it?”."
  });
})();
