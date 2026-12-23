/* Guided projects 1–3: a storefront, a responsive product grid and a checkout. */
(function () {
  const project = ZTC.project;
  const code = ZTC.code;
  const H = window.ZTC.projectHelpers;

  /* ======================================================================
     1. Launch a one-page storefront (HTML + CSS)
     ====================================================================== */

  const SF_SKELETON = code(
    "<header>",
    "  <h1>Hillside Apple Stand</h1>",
    "  <p>Fresh apples every Saturday, 8am–1pm.</p>",
    "</header>",
    "",
    "<main>",
    "  <!-- Products and the order form go here -->",
    "</main>",
    "",
    "<footer>",
    "  <p>Hillside Apple Stand · 12 Orchard Lane</p>",
    "</footer>"
  );

  const SF_PRODUCTS = code(
    "<header>",
    "  <h1>Hillside Apple Stand</h1>",
    "  <p>Fresh apples every Saturday, 8am–1pm.</p>",
    "</header>",
    "",
    "<main>",
    "  <section id=\"products\">",
    "    <h2>This week's apples</h2>",
    "    <p>Crisp, local and picked the day before market.</p>",
    "    <ul class=\"products\">",
    "      <li>Honeycrisp</li>",
    "      <li>Gala</li>",
    "      <li>Granny Smith</li>",
    "    </ul>",
    "    <p><a href=\"#order\">Reserve a bag</a></p>",
    "  </section>",
    "</main>",
    "",
    "<footer>",
    "  <p>Hillside Apple Stand · 12 Orchard Lane</p>",
    "</footer>"
  );

  const SF_FULL = code(
    "<header>",
    "  <h1>Hillside Apple Stand</h1>",
    "  <p>Fresh apples every Saturday, 8am–1pm.</p>",
    "</header>",
    "",
    "<main>",
    "  <section id=\"products\">",
    "    <h2>This week's apples</h2>",
    "    <p>Crisp, local and picked the day before market.</p>",
    "    <ul class=\"products\">",
    "      <li>Honeycrisp</li>",
    "      <li>Gala</li>",
    "      <li>Granny Smith</li>",
    "    </ul>",
    "  </section>",
    "",
    "  <section id=\"order\">",
    "    <h2>Reserve your apples</h2>",
    "    <form>",
    "      <label for=\"name\">Your name</label>",
    "      <input id=\"name\" name=\"name\" type=\"text\" required>",
    "      <label for=\"bags\">Bags of apples</label>",
    "      <input id=\"bags\" name=\"bags\" type=\"number\" min=\"1\" max=\"10\" value=\"1\">",
    "      <button type=\"submit\">Reserve</button>",
    "    </form>",
    "  </section>",
    "</main>",
    "",
    "<footer>",
    "  <p>Hillside Apple Stand · 12 Orchard Lane</p>",
    "</footer>"
  );

  const SF_CSS_START = code(
    "body {",
    "  margin: 0;",
    "  font-family: Georgia, serif;",
    "  color: #24332b;",
    "  background: #fffdf8;",
    "  line-height: 1.6;",
    "}",
    "",
    "/* 1. Header: forest background, cream text and 24px padding */",
    "header {",
    "",
    "}",
    "",
    "/* 2. Main: 720px maximum width, centred, with 24px padding */",
    "main {",
    "",
    "}",
    "",
    "/* 3. .products: remove bullets, three equal columns, 12px gap */",
    ".products {",
    "",
    "}",
    "",
    "footer {",
    "  padding: 24px;",
    "  font-size: 0.9rem;",
    "}"
  );

  const SF_CSS_FINAL = code(
    "body {",
    "  margin: 0;",
    "  font-family: Georgia, serif;",
    "  color: #24332b;",
    "  background: #fffdf8;",
    "  line-height: 1.6;",
    "}",
    "",
    "header {",
    "  padding: 24px;",
    "  background: #1f3a2e;",
    "  color: #fff9ee;",
    "}",
    "",
    "main {",
    "  max-width: 720px;",
    "  margin: 0 auto;",
    "  padding: 24px;",
    "}",
    "",
    ".products {",
    "  display: grid;",
    "  grid-template-columns: repeat(3, 1fr);",
    "  gap: 12px;",
    "  padding: 0;",
    "  list-style: none;",
    "}",
    "",
    ".products li {",
    "  padding: 12px;",
    "  border: 1px solid #d8cfbf;",
    "  border-radius: 10px;",
    "  background: #fff;",
    "}",
    "",
    "#order form {",
    "  display: grid;",
    "  gap: 10px;",
    "  max-width: 420px;",
    "}",
    "",
    "#order input,",
    "#order button {",
    "  padding: 10px 12px;",
    "  font: inherit;",
    "}",
    "",
    "footer {",
    "  padding: 24px;",
    "  font-size: 0.9rem;",
    "}"
  );

  project({
    id: "storefront",
    title: "Launch a one-page storefront",
    kicker: "Real-world project · HTML + CSS",
    summary: "Build and style a market page for Hillside Apple Stand, including a product list and an order form with input validation.",
    minutes: 45,
    level: "Beginner",
    subjects: ["html", "css"],
    skills: ["Semantic HTML", "Lists & links", "Accessible forms", "CSS layout"],
    accent: "#b84a32",
    tint: "#f6e4dc",
    steps: [
      {
        title: "Set up the page landmarks",
        summary: "Give the page a header, a main region and a footer.",
        body: [
          { p: "Every good page starts with structure. A <code>&lt;header&gt;</code> introduces the stand, a <code>&lt;main&gt;</code> holds the content people came for, and a <code>&lt;footer&gt;</code> closes with practical details." },
          { note: { kind: "tip", title: "Why landmarks?", html: "Screen readers can jump straight to <code>main</code>. Search engines also understand which part of the page is the main content." } }
        ],
        lab: {
          mode: "html",
          title: "Build the page skeleton",
          task: "Complete the starting code with a <code>&lt;header&gt;</code> around the heading and tagline, a <code>&lt;main&gt;</code> below it, and a <code>&lt;footer&gt;</code> around the address.",
          html: code("<div class=\"top\">", "  <h1>Hillside Apple Stand</h1>", "  <p>Fresh apples every Saturday, 8am–1pm.</p>", "</div>", "<div class=\"content\">", "  <!-- Products and the order form go here -->", "</div>", "<div class=\"bottom\">", "  <p>Hillside Apple Stand · 12 Orchard Lane</p>", "</div>"),
          checks: [
            { label: "A <header> wraps the heading and tagline", test: src => /<header[\s>][\s\S]*<h1[\s>][\s\S]*Hillside Apple Stand[\s\S]*<\/header>/i.test(src) },
            { label: "A <main> region exists for the page content", test: src => /<main[\s>][\s\S]*<\/main>/i.test(src) },
            { label: "A <footer> wraps the address", test: src => /<footer[\s>][\s\S]*12 Orchard Lane[\s\S]*<\/footer>/i.test(src) },
            { label: "The generic wrapper divs are gone", test: src => !/<div/i.test(src) }
          ],
          hint: "Keep the text exactly as it is and swap each wrapper: <code>&lt;div class=\"top\"&gt;</code> becomes <code>&lt;header&gt;</code>, and its closing tag becomes <code>&lt;/header&gt;</code>.",
          explain: "Landmarks describe the job of each region. The browser can now identify the introduction, the main content and the footer without guessing from class names.",
          solutionLang: "html",
          solution: SF_SKELETON
        }
      },
      {
        title: "Add the product section",
        summary: "Turn the product list into a real list and link it to the order form.",
        body: [
          { p: "Inside <code>main</code>, a <code>&lt;section&gt;</code> groups this week's apples. Use a heading, a short paragraph, an unordered list of three apples, and a link that jumps down to <code>#order</code>." }
        ],
        lab: {
          mode: "html",
          title: "Build the products section",
          task: "Inside <code>&lt;main&gt;</code>, add a <code>&lt;section id=\"products\"&gt;</code> with an <code>&lt;h2&gt;</code>, a <code>&lt;p&gt;</code>, a <code>&lt;ul class=\"products\"&gt;</code> of three apples (Honeycrisp, Gala, Granny Smith), and a link with <code>href=\"#order\"</code> that says “Reserve a bag”.",
          html: SF_SKELETON,
          checks: [
            { label: "A section with id=\"products\" sits inside <main>", test: src => { const m = /<main[\s>][\s\S]*<\/main>/i.exec(src); return !!m && /<section[^>]*id=["']products["']/i.test(m[0]); } },
            { label: "A heading and a paragraph introduce the apples", test: src => /<h2[^>]*>\s*This week's apples\s*<\/h2>/i.test(src) && /<p[^>]*>\s*Crisp, local and picked the day before market\.\s*<\/p>/i.test(src) },
            { label: "A <ul class=\"products\"> holds exactly three apples", test: src => /<ul[^>]*class=["']products["'][^>]*>/i.test(src) && H.blockCount(src, /<li[\s>]/gi) === 3 && ["Honeycrisp", "Gala", "Granny Smith"].every(name => new RegExp("<li[^>]*>\\s*" + name + "\\s*</li>", "i").test(src)) },
            { label: "A link points to #order", pattern: "<a[^>]*href=[\"']#order[\"'][^>]*>\\s*Reserve a bag\\s*</a>" }
          ],
          hint: "Lists and links nest: <code>&lt;ul class=\"products\"&gt;&lt;li&gt;Honeycrisp&lt;/li&gt;…&lt;/ul&gt;</code> and <code>&lt;a href=\"#order\"&gt;Reserve a bag&lt;/a&gt;</code>.",
          explain: "A list says “these items belong together” and a link creates a relationship between two sections of the page. Later, <code>#order</code> will scroll straight to the form.",
          solutionLang: "html",
          solution: SF_PRODUCTS
        }
      },
      {
        title: "Style the stand",
        summary: "Use CSS to give the page a calm, market-stall look.",
        body: [
          { p: "Now make it feel like a place. A forest-green header, a centred content column and a three-column product list turn plain markup into a designed page." }
        ],
        lab: {
          mode: "css",
          title: "Write the visual style",
          task: "Complete the CSS: give <code>header</code> the background <code>#1f3a2e</code>, colour <code>#fff9ee</code> and <code>24px</code> padding. Give <code>main</code> a <code>max-width: 720px</code>, <code>margin: 0 auto</code> and <code>padding: 24px</code>. Make <code>.products</code> a three-column grid with <code>12px</code> gaps, no bullets and no padding.",
          html: SF_PRODUCTS,
          css: SF_CSS_START,
          checks: [
            { label: "Header uses forest green, cream text and 24px padding", test: src => { const b = H.ruleText(src, "header"); return H.has(b, "background[^:]*:\\s*#1f3a2e") && H.has(b, "color\\s*:\\s*#fff9ee") && H.has(b, "padding\\s*:\\s*24px"); } },
            { label: "Main is centred and at most 720px wide", test: src => { const b = H.ruleText(src, "main"); return H.has(b, "max-width\\s*:\\s*720px") && H.has(b, "margin\\s*:\\s*0\\s+auto"); } },
            { label: ".products is a three-column grid with a 12px gap", test: src => { const b = H.ruleText(src, ".products"); return H.has(b, "display\\s*:\\s*grid") && (H.has(b, "repeat\\(\\s*3\\s*,\\s*1fr\\s*\\)") || H.has(b, "1fr\\s+1fr\\s+1fr")) && H.has(b, "gap\\s*:\\s*12px"); } },
            { label: "The product list has no bullets or extra padding", test: src => { const b = H.ruleText(src, ".products"); return H.has(b, "list-style\\s*:\\s*none") && H.has(b, "padding\\s*:\\s*0"); } }
          ],
          hint: "Inside <code>.products</code>, try <code>display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; padding: 0; list-style: none;</code>.",
          explain: "A grid with three <code>1fr</code> columns shares the free width equally. <code>margin: 0 auto</code> centres a block that has a maximum width, keeping lines comfortable to read on large screens.",
          solutionLang: "css",
          solution: SF_CSS_FINAL
        }
      },
      {
        title: "Add the order form",
        summary: "Let visitors reserve a bag with labelled, typed inputs.",
        body: [
          { p: "The products link points to <code>#order</code>, so now build that section. Every input needs a label connected with <code>for</code> and <code>id</code>. Use the right input types so phones show the right keyboard and the browser can validate values." }
        ],
        lab: {
          mode: "html",
          title: "Build an accessible reservation form",
          task: "Add a <code>&lt;section id=\"order\"&gt;</code> after the products section. Inside it, add a heading, then a <code>&lt;form&gt;</code> with: a label “Your name” connected to <code>&lt;input id=\"name\" name=\"name\" type=\"text\" required&gt;</code>; a label “Bags of apples” connected to <code>&lt;input id=\"bags\" name=\"bags\" type=\"number\" min=\"1\" max=\"10\" value=\"1\"&gt;</code>; and a <code>&lt;button type=\"submit\"&gt;Reserve&lt;/button&gt;</code>.",
          html: SF_PRODUCTS,
          checks: [
            { label: "A section with id=\"order\" follows the products section", test: src => /<section[^>]*id=["']order["']/i.test(src) && src.search(/id=["']products["']/i) < src.search(/id=["']order["']/i) },
            { label: "A <form> contains both labelled fields", test: src => { const m = /<form[\s>][\s\S]*<\/form>/i.exec(src); return !!m && /<label[^>]*for=["']name["'][^>]*>\s*Your name\s*<\/label>/i.test(m[0]) && /<input[^>]*id=["']name["'][^>]*>/i.test(m[0]) && /<label[^>]*for=["']bags["'][^>]*>\s*Bags of apples\s*<\/label>/i.test(m[0]) && /<input[^>]*id=["']bags["'][^>]*>/i.test(m[0]); } },
            { label: "The fields use the right types and limits", test: src => { const name = /<input[^>]*id=["']name["'][^>]*>/i.exec(src); const bags = /<input[^>]*id=["']bags["'][^>]*>/i.exec(src); return !!name && !!bags && /type=["']text["']/i.test(name[0]) && /required/i.test(name[0]) && /type=["']number["']/i.test(bags[0]) && /min=["']1["']/i.test(bags[0]) && /max=["']10["']/i.test(bags[0]); } },
            { label: "A submit button says Reserve", pattern: "<button[^>]*type=[\"']submit[\"'][^>]*>\\s*Reserve\\s*</button>" }
          ],
          hint: "Keep closing tags balanced: <code>&lt;form&gt; … &lt;/form&gt;</code> goes inside the section, and each <code>&lt;label&gt;</code> matches one input by <code>for</code>/<code>id</code>.",
          explain: "Connected labels enlarge the click target and give screen readers a name for each field. <code>type=\"number\"</code> with <code>min</code>/<code>max</code> and <code>required</code> lets the browser stop empty or out-of-range reservations before data is ever sent.",
          solutionLang: "html",
          solution: SF_FULL
        }
      },
      {
        title: "Polish, test and publish",
        summary: "Run the final accessibility checks, then put the page online.",
        body: [
          { p: "Your storefront now has all three layers: meaning (HTML), presentation (CSS) and a clear next action (the reservation form). Before sharing it, read the page with a keyboard only, zoom to 200%, and check the order of headings." },
          { code: SF_CSS_FINAL, lang: "css", caption: "The finished CSS — paste it into the <head> as a <style> block when you publish" },
          { table: { headers: ["Check", "What good looks like"], rows: [["Headings", "One <h1>, then <h2> sections in order"], ["Keyboard", "Tab reaches both inputs, the button and every link"], ["Small screens", "Text stays readable and nothing scrolls sideways"], ["Publishing", "Upload index.html and style.css to a static host"]] } },
          { note: { kind: "tip", title: "Publish it", html: "Everything on this page is static, so any static host works: GitHub Pages, Netlify Drop or Cloudflare Pages. Upload <code>index.html</code> with the CSS pasted into a <code>&lt;style&gt;</code> tag in the head, open the live URL, and test it on a phone. Lesson 18 of the HTML course walks through the full launch checklist." } },
          { p: "Want to keep going? Add an opening-hours section, a second apple variety, or a simple confirmation message with a little JavaScript." }
        ]
      }
    ]
  });

  /* ======================================================================
     2. Design a responsive product grid (CSS)
     ====================================================================== */

  const PG_HTML = code(
    "<main class=\"shop\">",
    "  <h1>Orchard shop</h1>",
    "  <div class=\"products\">",
    "    <article class=\"product\">",
    "      <p class=\"variety\">Honeycrisp</p>",
    "      <h2>Sweet &amp; crisp</h2>",
    "      <p class=\"price\">$3.20 / bag</p>",
    "      <button class=\"buy\" type=\"button\">Add to basket</button>",
    "    </article>",
    "    <article class=\"product\">",
    "      <p class=\"variety\">Gala</p>",
    "      <h2>Mild &amp; fragrant</h2>",
    "      <p class=\"price\">$2.80 / bag</p>",
    "      <button class=\"buy\" type=\"button\">Add to basket</button>",
    "    </article>",
    "    <article class=\"product\">",
    "      <p class=\"variety\">Granny Smith</p>",
    "      <h2>Sharp &amp; bright</h2>",
    "      <p class=\"price\">$3.00 / bag</p>",
    "      <button class=\"buy\" type=\"button\">Add to basket</button>",
    "    </article>",
    "    <article class=\"product\">",
    "      <p class=\"variety\">Braeburn</p>",
    "      <h2>Rich &amp; spicy</h2>",
    "      <p class=\"price\">$2.90 / bag</p>",
    "      <button class=\"buy\" type=\"button\">Add to basket</button>",
    "    </article>",
    "  </div>",
    "</main>"
  );

  const PG_STEP1 = code(
    "body {",
    "  margin: 0;",
    "  font-family: Georgia, serif;",
    "  color: #24332b;",
    "  background: #fffdf8;",
    "  line-height: 1.5;",
    "}",
    "",
    ".shop {",
    "  max-width: 960px;",
    "  margin: 0 auto;",
    "  padding: 24px;",
    "}",
    "",
    "/* 1. Card surface: 16px padding, 1px solid #d8cfbf border,",
    "   12px rounded corners and a #fffdf8 background */",
    ".product {",
    "",
    "}",
    "",
    ".variety {",
    "  margin: 0;",
    "  text-transform: uppercase;",
    "  letter-spacing: 0.08em;",
    "  font-size: 0.78rem;",
    "}",
    "",
    ".price {",
    "  font-weight: bold;",
    "}"
  );

  const PG_STEP2 = code(
    "body {",
    "  margin: 0;",
    "  font-family: Georgia, serif;",
    "  color: #24332b;",
    "  background: #fffdf8;",
    "  line-height: 1.5;",
    "}",
    "",
    ".shop {",
    "  max-width: 960px;",
    "  margin: 0 auto;",
    "  padding: 24px;",
    "}",
    "",
    "/* 1. Responsive grid: as many 220px columns as fit, 16px gap */",
    ".products {",
    "",
    "}",
    "",
    ".product {",
    "  padding: 16px;",
    "  border: 1px solid #d8cfbf;",
    "  border-radius: 12px;",
    "  background: #fffdf8;",
    "}",
    "",
    ".variety {",
    "  margin: 0;",
    "  text-transform: uppercase;",
    "  letter-spacing: 0.08em;",
    "  font-size: 0.78rem;",
    "}",
    "",
    ".price {",
    "  font-weight: bold;",
    "}"
  );

  const PG_STEP3 = code(
    "body {",
    "  margin: 0;",
    "  font-family: Georgia, serif;",
    "  color: #24332b;",
    "  background: #fffdf8;",
    "  line-height: 1.5;",
    "}",
    "",
    ".shop {",
    "  max-width: 960px;",
    "  margin: 0 auto;",
    "  padding: 24px;",
    "}",
    "",
    ".products {",
    "  display: grid;",
    "  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));",
    "  gap: 16px;",
    "}",
    "",
    ".product {",
    "  padding: 16px;",
    "  border: 1px solid #d8cfbf;",
    "  border-radius: 12px;",
    "  background: #fffdf8;",
    "}",
    "",
    ".variety {",
    "  margin: 0;",
    "  text-transform: uppercase;",
    "  letter-spacing: 0.08em;",
    "  font-size: 0.78rem;",
    "}",
    "",
    ".price {",
    "  font-weight: bold;",
    "}",
    "",
    "/* 1. .buy: #1f3a2e background, #fff9ee text, no border,",
    "   10px 16px padding, 9px radius */",
    ".buy {",
    "",
    "}",
    "",
    "/* 2. .buy:hover: #b84a32 background */",
    ".buy:hover {",
    "",
    "}",
    "",
    "/* 3. .product:focus-within: 3px solid #d9a441 outline, 2px offset */",
    ".product:focus-within {",
    "",
    "}"
  );

  const PG_STEP4 = code(
    "body {",
    "  margin: 0;",
    "  font-family: Georgia, serif;",
    "  color: #24332b;",
    "  background: #fffdf8;",
    "  line-height: 1.5;",
    "}",
    "",
    ".shop {",
    "  max-width: 960px;",
    "  margin: 0 auto;",
    "  padding: 24px;",
    "}",
    "",
    ".products {",
    "  display: grid;",
    "  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));",
    "  gap: 16px;",
    "}",
    "",
    ".product {",
    "  padding: 16px;",
    "  border: 1px solid #d8cfbf;",
    "  border-radius: 12px;",
    "  background: #fffdf8;",
    "}",
    "",
    ".variety {",
    "  margin: 0;",
    "  text-transform: uppercase;",
    "  letter-spacing: 0.08em;",
    "  font-size: 0.78rem;",
    "}",
    "",
    ".price {",
    "  font-weight: bold;",
    "}",
    "",
    ".buy {",
    "  padding: 10px 16px;",
    "  border: 0;",
    "  border-radius: 9px;",
    "  background: #1f3a2e;",
    "  color: #fff9ee;",
    "  font: inherit;",
    "  cursor: pointer;",
    "}",
    "",
    ".buy:hover {",
    "  background: #b84a32;",
    "}",
    "",
    ".product:focus-within {",
    "  outline: 3px solid #d9a441;",
    "  outline-offset: 2px;",
    "}",
    "",
    "/* Mobile: one column below 600px. Add a max-width: 600px media query",
    "   with .products { grid-template-columns: 1fr; } and",
    "   .product { padding: 12px; } */",
    ""
  );

  const PG_FINAL = PG_STEP4.replace(
    "/* Mobile: one column below 600px. Add a max-width: 600px media query\n   with .products { grid-template-columns: 1fr; } and\n   .product { padding: 12px; } */\n",
    "@media (max-width: 600px) {\n  .products {\n    grid-template-columns: 1fr;\n  }\n\n  .product {\n    padding: 12px;\n  }\n}\n"
  );

  project({
    id: "product-grid",
    title: "Design a responsive product grid",
    kicker: "Real-world project · CSS",
    summary: "Turn four product cards into a responsive shop grid with hover, keyboard focus and a small-screen layout.",
    minutes: 40,
    level: "Beginner",
    subjects: ["css"],
    skills: ["Box model", "CSS Grid", "Pseudo-classes", "Media queries"],
    accent: "#2f6690",
    tint: "#e1edf5",
    steps: [
      {
        title: "Give each card a surface",
        summary: "Use padding, border and radius so every product reads as one object.",
        body: [
          { p: "Cards work when their contents clearly belong together. Padding creates space <em>inside</em> the border, while a border and rounded corners define the edge. Start with one rule for every card." }
        ],
        lab: {
          mode: "css",
          title: "Style the product card",
          task: "Inside <code>.product</code>, add <code>padding: 16px</code>, a <code>1px solid #d8cfbf</code> border, <code>border-radius: 12px</code> and a <code>#fffdf8</code> background.",
          html: PG_HTML,
          css: PG_STEP1,
          checks: [
            { label: ".product has 16px padding", test: src => H.has(H.ruleText(src, ".product"), "padding\\s*:\\s*16px") },
            { label: ".product has a 1px solid #d8cfbf border", test: src => H.has(H.ruleText(src, ".product"), "border\\s*:\\s*1px\\s+solid\\s+#d8cfbf") },
            { label: ".product has 12px rounded corners", test: src => H.has(H.ruleText(src, ".product"), "border-radius\\s*:\\s*12px") },
            { label: ".product has a #fffdf8 background", test: src => H.has(H.ruleText(src, ".product"), "background(?:-color)?\\s*:\\s*#fffdf8") }
          ],
          hint: "Put all four declarations inside the same <code>.product { … }</code> rule, each ending with a semicolon.",
          explain: "Padding, border and background are all parts of the CSS box model. Because the browser sizes every card by the same rules, the row immediately looks deliberate instead of accidental.",
          solutionLang: "css",
          solution: PG_STEP1.replace("/* 1. Card surface: 16px padding, 1px solid #d8cfbf border,\n   12px rounded corners and a #fffdf8 background */\n.product {\n\n}", ".product {\n  padding: 16px;\n  border: 1px solid #d8cfbf;\n  border-radius: 12px;\n  background: #fffdf8;\n}")
        }
      },
      {
        title: "Lay the cards out with Grid",
        summary: "Let CSS decide how many columns fit the screen.",
        body: [
          { p: "A fixed three-column grid breaks on a phone. <code>repeat(auto-fit, minmax(220px, 1fr))</code> says: each column must be at least 220px wide, share the remaining space equally, and wrap onto the next row when they no longer fit." }
        ],
        lab: {
          mode: "css",
          title: "Create a responsive grid",
          task: "Inside <code>.products</code>, add <code>display: grid</code>, <code>grid-template-columns: repeat(auto-fit, minmax(220px, 1fr))</code> and <code>gap: 16px</code>. Keep the card styles from step 1.",
          html: PG_HTML,
          css: PG_STEP2,
          checks: [
            { label: ".products uses display: grid", test: src => H.has(H.ruleText(src, ".products"), "display\\s*:\\s*grid") },
            { label: "Columns auto-fit with a 220px minimum", test: src => H.has(H.ruleText(src, ".products"), "grid-template-columns\\s*:\\s*repeat\\(\\s*auto-fit\\s*,\\s*minmax\\(\\s*220px\\s*,\\s*1fr\\s*\\)\\s*\\)") },
            { label: "The grid has a 16px gap", test: src => H.has(H.ruleText(src, ".products"), "gap\\s*:\\s*16px") },
            { label: "The cards still have their surface styles", test: src => H.has(H.ruleText(src, ".product"), "border-radius\\s*:\\s*12px") && H.has(H.ruleText(src, ".product"), "padding\\s*:\\s*16px") }
          ],
          hint: "The whole value goes on one line: <code>grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));</code>. Leave no space between <code>minmax</code> and its opening bracket? A space is fine, a missing bracket is not.",
          explain: "This single declaration replaces several media queries. On a wide screen you get four columns; on a tablet two; on a phone one. The 16px gap keeps cards from touching without margins.",
          solutionLang: "css",
          solution: PG_STEP2.replace("/* 1. Responsive grid: as many 220px columns as fit, 16px gap */\n.products {\n\n}", ".products {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 16px;\n}")
        }
      },
      {
        title: "Style the button in every state",
        summary: "Hover is not enough — keyboard users need a visible focus ring.",
        body: [
          { p: "A button has several states. The normal state should look clickable, <code>:hover</code> gives mouse users feedback, and <code>:focus-within</code> on the card shows a ring when the button inside receives keyboard focus." },
          { note: { kind: "warning", title: "Do not remove focus outlines", html: "If you remove the browser's default outline, always replace it with one you can clearly see. Here the gold ring is 3px wide and offset from the button." } }
        ],
        lab: {
          mode: "css",
          title: "Bring the buy button to life",
          task: "Style <code>.buy</code> with <code>background: #1f3a2e</code>, <code>color: #fff9ee</code>, <code>border: 0</code>, <code>padding: 10px 16px</code>, <code>border-radius: 9px</code> and <code>cursor: pointer</code>. Add <code>.buy:hover</code> with background <code>#b84a32</code>, and <code>.product:focus-within</code> with <code>outline: 3px solid #d9a441</code> and <code>outline-offset: 2px</code>.",
          html: PG_HTML,
          css: PG_STEP3,
          checks: [
            { label: ".buy has the forest background, cream text and no border", test: src => { const b = H.ruleText(src, ".buy"); return H.has(b, "background[^:]*:\\s*#1f3a2e") && H.has(b, "color\\s*:\\s*#fff9ee") && H.has(b, "border\\s*:\\s*(0|none)"); } },
            { label: ".buy has comfortable padding and rounded corners", test: src => { const b = H.ruleText(src, ".buy"); return H.has(b, "padding\\s*:\\s*10px\\s+16px") && H.has(b, "border-radius\\s*:\\s*9px"); } },
            { label: "Hover turns the button apple red", test: src => H.has(H.ruleText(src, ".buy:hover"), "background[^:]*:\\s*#b84a32") },
            { label: "Keyboard focus shows a gold ring around the card", test: src => { const b = H.ruleText(src, ".product:focus-within"); return H.has(b, "outline\\s*:\\s*3px\\s+solid\\s+#d9a441") && H.has(b, "outline-offset\\s*:\\s*2px"); } }
          ],
          hint: "Pseudo-classes attach to the selector with a colon: <code>.buy:hover { background: #b84a32; }</code> and <code>.product:focus-within { outline: 3px solid #d9a441; outline-offset: 2px; }</code>.",
          explain: "<code>:hover</code> only helps people using a mouse. <code>:focus-within</code> reacts when the button inside the card receives keyboard focus, and the offset keeps the outline clear of the card border.",
          solutionLang: "css",
          solution: PG_STEP3
            .replace("/* 1. .buy: #1f3a2e background, #fff9ee text, no border,\n   10px 16px padding, 9px radius */\n.buy {\n\n}", ".buy {\n  padding: 10px 16px;\n  border: 0;\n  border-radius: 9px;\n  background: #1f3a2e;\n  color: #fff9ee;\n  font: inherit;\n  cursor: pointer;\n}")
            .replace("/* 2. .buy:hover: #b84a32 background */\n.buy:hover {\n\n}", ".buy:hover {\n  background: #b84a32;\n}")
            .replace("/* 3. .product:focus-within: 3px solid #d9a441 outline, 2px offset */\n.product:focus-within {\n\n}", ".product:focus-within {\n  outline: 3px solid #d9a441;\n  outline-offset: 2px;\n}")
        }
      },
      {
        title: "Add the small-screen rule",
        summary: "Stack cards into one column on narrow screens.",
        body: [
          { p: "Auto-fit already wraps the cards, but on a narrow phone we want a deliberate single column with slightly tighter padding. A media query applies rules only when its condition is true." }
        ],
        lab: {
          mode: "css",
          title: "Write the mobile media query",
          task: "At the end of the CSS, add <code>@media (max-width: 600px) { … }</code>. Inside it, make <code>.products</code> use <code>grid-template-columns: 1fr</code> and give <code>.product</code> <code>padding: 12px</code>.",
          html: PG_HTML,
          css: PG_STEP4,
          checks: [
            { label: "A media query targets max-width: 600px", pattern: "@media\\s*\\(\\s*max-width\\s*:\\s*600px\\s*\\)" },
            { label: "Inside the query, .products becomes one column", test: src => H.has(H.ruleText(H.mediaBody(src, 600), ".products"), "grid-template-columns\\s*:\\s*1fr") },
            { label: "Inside the query, .product uses 12px padding", test: src => H.has(H.ruleText(H.mediaBody(src, 600), ".product"), "padding\\s*:\\s*12px") },
            { label: "Desktop grid and card styles are still in place", test: src => H.has(H.ruleText(src, ".products"), "auto-fit") && H.has(H.ruleText(src, ".product"), "padding\\s*:\\s*16px") }
          ],
          hint: "Put the media query after the normal rules. The outer braces wrap both inner rules: <code>@media (max-width: 600px) { .products { grid-template-columns: 1fr; } .product { padding: 12px; } }</code>.",
          explain: "Order matters in the cascade: the later rule inside the media query overrides the earlier desktop padding and columns only while the viewport is 600px wide or less.",
          solutionLang: "css",
          solution: PG_FINAL
        }
      },
      {
        title: "Audit and ship the grid",
        summary: "Check accessibility, performance and responsiveness before sharing.",
        body: [
          { p: "Resize the preview slowly from wide to narrow. The cards should move from four columns to three, two and then one, with no sideways scroll at any width." },
          { code: PG_FINAL, lang: "css", caption: "The finished CSS" },
          { p: "<strong>Final checks:</strong> Tab through the page — every “Add to basket” button must show a clear gold ring. Zoom to 200% and confirm text still fits. Turn on a reduced-motion preference if you later add transitions. Finally, keep the class names descriptive: <code>.product</code>, <code>.price</code> and <code>.buy</code> will still make sense to you in six months." },
          { note: { kind: "tip", title: "Next challenge", html: "Add a badge to one card for a sale price, then make the grid two columns on tablets using a second media query. Try solving it yourself before searching for an answer." } }
        ]
      }
    ]
  });

  /* ======================================================================
     3. Build a Basket checkout (JavaScript)
     ====================================================================== */

  const CO_CART = code(
    "const cart = [",
    "  { name: \"apple\", qty: 2, price: 0.6 },",
    "  { name: \"pear\", qty: 1, price: 0.85 }",
    "];"
  );

  const CO_MONEY = code(
    "function money(amount) {",
    "  return \"$\" + amount.toFixed(2);",
    "}"
  );

  const CO_LINES = code(
    "function lineTotal(item) {",
    "  return item.qty * item.price;",
    "}",
    "",
    "function subtotal(items) {",
    "  return items.reduce((sum, item) => sum + lineTotal(item), 0);",
    "}"
  );

  const CO_DISCOUNT = code(
    "function discountRate(qty) {",
    "  return qty >= 4 ? 0.10 : 0;",
    "}",
    "",
    "function discount(items) {",
    "  const qty = items.reduce((sum, item) => sum + item.qty, 0);",
    "  return Math.round(subtotal(items) * discountRate(qty) * 100) / 100;",
    "}"
  );

  const CO_TAX = code(
    "function tax(amount) {",
    "  return Math.round(amount * 0.08 * 100) / 100;",
    "}",
    "",
    "function total(items) {",
    "  const sub = subtotal(items);",
    "  const off = discount(items);",
    "  const taxable = Math.round((sub - off) * 100) / 100;",
    "  return Math.round((taxable + tax(taxable)) * 100) / 100;",
    "}"
  );

  const CO_RECEIPT_START = code(
    CO_CART,
    "",
    CO_MONEY,
    "",
    CO_LINES,
    "",
    CO_DISCOUNT,
    "",
    CO_TAX,
    "",
    "function receipt(items) {",
    "  const lines = [\"Basket\"];",
    "  // 1. Add one line per item: \"2 x apple @ $0.60 = $1.20\"",
    "  // 2. Add \"Subtotal: $2.05\"",
    "  // 3. Add \"Discount: -$0.24\" only when the discount is above 0",
    "  // 4. Add \"Tax: $0.16\"",
    "  // 5. Add \"Total: $2.21\"",
    "  return lines;",
    "}",
    "",
    "console.log(receipt(cart).join(\"\\n\"));"
  );

  const CO_RECEIPT_FINAL = code(
    CO_CART,
    "",
    CO_MONEY,
    "",
    CO_LINES,
    "",
    CO_DISCOUNT,
    "",
    CO_TAX,
    "",
    "function receipt(items) {",
    "  const lines = [\"Basket\"];",
    "  for (const item of items) {",
    "    lines.push(`${item.qty} x ${item.name} @ ${money(item.price)} = ${money(lineTotal(item))}`);",
    "  }",
    "  const sub = subtotal(items);",
    "  const off = discount(items);",
    "  const taxable = Math.round((sub - off) * 100) / 100;",
    "  const taxAmount = tax(taxable);",
    "  lines.push(\"Subtotal: \" + money(sub));",
    "  if (off > 0) lines.push(\"Discount: -\" + money(off));",
    "  lines.push(\"Tax: \" + money(taxAmount));",
    "  lines.push(\"Total: \" + money(Math.round((taxable + taxAmount) * 100) / 100));",
    "  return lines;",
    "}",
    "",
    "console.log(receipt(cart).join(\"\\n\"));"
  );

  project({
    id: "checkout",
    title: "Build a Basket checkout",
    kicker: "Real-world project · JavaScript",
    summary: "Write the money logic behind a small shop: format prices, total a basket, apply a bulk discount, add tax and print a receipt.",
    minutes: 45,
    level: "Beginner",
    subjects: ["js"],
    skills: ["Functions", "Arrays & objects", "reduce()", "Money rounding"],
    accent: "#9a6a1b",
    tint: "#f6ecd8",
    steps: [
      {
        title: "Format money with a helper",
        summary: "Keep pence visible by formatting every amount with two decimals.",
        body: [
          { p: "Money bugs often come from mixing numbers and display text. Keep amounts as numbers while you calculate, and use one small function whenever an amount is shown to a customer." }
        ],
        lab: {
          mode: "js",
          title: "Write money(amount)",
          task: "Complete <code>money(amount)</code> so it returns a dollar sign followed by the amount with exactly two decimals. The program should print <code>$2.50</code>.",
          js: code(
            "function money(amount) {",
            "  // Return a dollar sign followed by amount with two decimals.",
            "  return String(amount);",
            "}",
            "",
            "console.log(money(2.5));"
          ),
          expected: "$2.50",
          checks: [
            { label: "money() uses toFixed(2)", pattern: "toFixed\\(\\s*2\\s*\\)" },
            { label: "money() adds a dollar sign", pattern: "[\"']\\$[\"']|`\\$" }
          ],
          hint: "<code>amount.toFixed(2)</code> turns 2.5 into the string “2.50”. Add <code>\"$\" +</code> in front and return the result.",
          explain: "<code>toFixed(2)</code> works only on numbers and always returns a string with fixed decimal places. Centralising the format in one function means every price, subtotal and total looks consistent.",
          solutionLang: "js",
          solution: CO_MONEY + "\n\nconsole.log(money(2.5));"
        }
      },
      {
        title: "Total the items in the basket",
        summary: "Give each item a line total, then add the lines together.",
        body: [
          { p: "Each item in <code>cart</code> has a <code>qty</code> and a <code>price</code>. A line total is <code>qty * price</code>. The basket subtotal is the sum of all line totals — the same calculation printed on any shop receipt." }
        ],
        lab: {
          mode: "js",
          title: "Write lineTotal() and subtotal()",
          task: "Complete <code>lineTotal(item)</code> and <code>subtotal(items)</code>. The program prints <code>subtotal(cart).toFixed(2)</code>; the output should be <code>2.05</code>.",
          js: code(
            CO_CART,
            "",
            "function lineTotal(item) {",
            "  // Return qty * price for one item.",
            "  return 0;",
            "}",
            "",
            "function subtotal(items) {",
            "  // Add up lineTotal(item) for every item.",
            "  return 0;",
            "}",
            "",
            "console.log(subtotal(cart).toFixed(2));"
          ),
          expected: "2.05",
          checks: [
            { label: "lineTotal() multiplies qty by price", pattern: "(?:qty\\s*\\*\\s*(?:item\\.)?price|price\\s*\\*\\s*(?:item\\.)?qty)" },
            { label: "subtotal() calls lineTotal() for items", pattern: "function\\s+subtotal[\\s\\S]*?lineTotal\\s*\\(" }
          ],
          hint: "Inside <code>subtotal</code>, try <code>return items.reduce((sum, item) =&gt; sum + lineTotal(item), 0);</code>. The second argument <code>0</code> is the starting sum.",
          explain: "<code>reduce()</code> walks the array once and carries a running value from item to item. Keeping the line calculation in its own function avoids repeating the formula and makes receipts easy to build next.",
          solutionLang: "js",
          solution: code(CO_CART, "", CO_LINES, "", "console.log(subtotal(cart).toFixed(2));")
        }
      },
      {
        title: "Add a bulk discount",
        summary: "Apply 10% off when the basket holds four or more items.",
        body: [
          { p: "Business rules belong in small functions. Orders of four or more items get 10% off. <code>discountRate(qty)</code> returns the rate, and <code>discount(items)</code> uses it to return the amount taken off." }
        ],
        lab: {
          mode: "js",
          title: "Write discountRate() and discount()",
          task: "Complete <code>discountRate(qty)</code> so it returns <code>0.1</code> when <code>qty &gt;= 4</code> and <code>0</code> otherwise. The rest of the program is already wired up: four apples should give a discount of <code>0.24</code>, while the normal cart gives <code>0.00</code>.",
          js: code(
            CO_CART,
            "",
            CO_LINES,
            "",
            "function discountRate(qty) {",
            "  // Orders of 4 or more items get 10% off.",
            "  return 0;",
            "}",
            "",
            "function discount(items) {",
            "  const qty = items.reduce((sum, item) => sum + item.qty, 0);",
            "  return Math.round(subtotal(items) * discountRate(qty) * 100) / 100;",
            "}",
            "",
            "console.log(discount([{ name: \"apple\", qty: 4, price: 0.6 }]).toFixed(2));",
            "console.log(discount(cart).toFixed(2));"
          ),
          expected: "0.24\n0.00",
          checks: [
            { label: "discountRate() checks for four or more items", pattern: "qty\\s*>=\\s*4" },
            { label: "discountRate() returns a rate of 0.1 (10%)", pattern: "0\\.1(?:0)?" }
          ],
          hint: "Use a ternary: <code>return qty &gt;= 4 ? 0.1 : 0;</code>. Make sure you return the decimal <code>0.1</code>, not 10.",
          explain: "The discount is calculated from the total quantity, not from the number of rows. <code>Math.round(… * 100) / 100</code> rounds to whole cents so floating-point noise such as 0.24000000000000002 never reaches the receipt.",
          solutionLang: "js",
          solution: code(CO_CART, "", CO_LINES, "", CO_DISCOUNT, "", "console.log(discount([{ name: \"apple\", qty: 4, price: 0.6 }]).toFixed(2));", "console.log(discount(cart).toFixed(2));")
        }
      },
      {
        title: "Add tax and the grand total",
        summary: "Tax applies after the discount, and the total must be rounded to cents.",
        body: [
          { p: "The order of operations matters: subtotal → subtract discount → add 8% tax on the discounted amount → round to cents. Writing <code>tax()</code> and <code>total()</code> as separate functions makes each rule easy to test." }
        ],
        lab: {
          mode: "js",
          title: "Write tax() and total()",
          task: "Complete <code>tax(amount)</code> so it returns 8% of the amount rounded to cents, and <code>total(items)</code> so it returns the discounted subtotal plus tax. The normal cart should give <code>2.21</code>; four apples at 0.60 should give <code>2.33</code> after the bulk discount.",
          js: code(
            CO_CART,
            "",
            CO_MONEY,
            "",
            CO_LINES,
            "",
            CO_DISCOUNT,
            "",
            "function tax(amount) {",
            "  // 8% tax, rounded to the nearest cent.",
            "  return 0;",
            "}",
            "",
            "function total(items) {",
            "  // Subtotal minus discount, plus tax on the discounted amount.",
            "  return 0;",
            "}",
            "",
            "console.log(total(cart).toFixed(2));",
            "console.log(total([{ name: \"apple\", qty: 4, price: 0.6 }]).toFixed(2));"
          ),
          expected: "2.21\n2.33",
          checks: [
            { label: "tax() applies an 8% rate and rounds to cents", test: src => /0\.08/.test(src) && /Math\.round\s*\(/.test(src) },
            { label: "total() subtracts the discount and adds tax", pattern: "function\\s+total[\\s\\S]*?discount\\s*\\([\\s\\S]*?tax\\s*\\(" }
          ],
          hint: "For tax: <code>return Math.round(amount * 0.08 * 100) / 100;</code>. In <code>total</code>, let <code>taxable = subtotal(items) - discount(items)</code>, then return <code>taxable + tax(taxable)</code> rounded to cents.",
          explain: "Following the business rule step by step prevents double-rounding surprises. Because <code>total()</code> reuses <code>subtotal()</code>, <code>discount()</code> and <code>tax()</code>, changing the tax rate later only means editing one line.",
          solutionLang: "js",
          solution: code(CO_CART, "", CO_MONEY, "", CO_LINES, "", CO_DISCOUNT, "", CO_TAX, "", "console.log(total(cart).toFixed(2));", "console.log(total([{ name: \"apple\", qty: 4, price: 0.6 }]).toFixed(2));")
        }
      },
      {
        title: "Print the final receipt",
        summary: "Combine everything into a readable, itemised receipt.",
        body: [
          { p: "A receipt is just an array of lines joined with newline characters. Loop over the items, add a line for each one, then append the summary. Include the discount line only when there is a discount." },
          { note: { kind: "tip", title: "Test with a second cart", html: "After the checks pass, try changing <code>cart</code> to four apples at 0.60. The receipt should show a discount and still end with a correctly rounded total." } }
        ],
        lab: {
          mode: "js",
          title: "Write receipt(items)",
          task: "Complete <code>receipt(items)</code> so it returns an array of lines: <code>Basket</code>, one line per item (<code>2 x apple @ $0.60 = $1.20</code>), then <code>Subtotal: $2.05</code>, <code>Tax: $0.16</code> and <code>Total: $2.21</code>. Add <code>Discount: -$0.24</code> between subtotal and tax only when the discount is above zero. The program prints the lines joined by newlines.",
          js: CO_RECEIPT_START,
          expected: code("Basket", "2 x apple @ $0.60 = $1.20", "1 x pear @ $0.85 = $0.85", "Subtotal: $2.05", "Tax: $0.16", "Total: $2.21"),
          checks: [
            { label: "receipt() loops over the items", pattern: "function\\s+receipt[\\s\\S]*?for\\s*\\(" },
            { label: "receipt() reuses money() for amounts", pattern: "function\\s+receipt[\\s\\S]*?money\\s*\\(" },
            { label: "receipt() calls discount() to decide the discount line", pattern: "function\\s+receipt[\\s\\S]*?discount\\s*\\(" }
          ],
          hint: "Template literals make each line easy: <code>`${item.qty} x ${item.name} @ ${money(item.price)} = ${money(lineTotal(item))}`</code>. Use the last three lines of the worked solution as a guide for the summary.",
          explain: "The receipt is a view of the same numbers the shop uses for charging. Because it calls the helpers rather than recalculating, the printed total can never drift away from the real total.",
          solutionLang: "js",
          solution: CO_RECEIPT_FINAL
        }
      }
    ]
  });
})();
