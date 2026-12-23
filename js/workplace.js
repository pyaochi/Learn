/* Each field assignment pairs four independent warm-ups with a cumulative build. */
(function () {
  "use strict";
  const check = (label, test) => ({ label, test });
  const markup = (label, selector, matches = () => true) => check(label, src => {
    const template = document.createElement("template");
    template.innerHTML = src;
    return Array.from(template.content.querySelectorAll(selector)).some(matches);
  });
  const style = (selector, property, value) => check(`${selector} → ${property}: ${value}`, src => {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(src);
    return Array.from(sheet.cssRules).some(rule => rule.selectorText === selector &&
      rule.style.getPropertyValue(property).trim() === value);
  });
  const uses = (label, re) => check(label, src => re.test(src));
  const hasText = text => node => node.textContent.trim() === text;
  const page = (title, body) => `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <style>
    body { font: 1rem/1.6 system-ui; color: #18352c; background: #f5f3ec;
           max-width: 42rem; margin: auto; padding: 1rem; }
    main { background: white; padding: 1.2rem; border-radius: 1rem; }
    a { color: #994328; } summary { cursor: pointer; }
  </style>
</head>
<body>
${body}
</body>
</html>`;

  function assignment(id, subject, title, summary, skills, minutes, reuse) {
    const course = ZTC_COURSES.find(c => c.id === subject);
    const spec = { id, subjects: [subject], title, summary, skills, minutes, reuse,
      level: minutes < 40 ? "Beginner" : "Intermediate", accent: course.accent, tint: course.tint,
      kicker: "Workplace project · " + course.shortName, steps: [], warmups: [] };
    ZTC.project(spec);
    const lang = subject === "oop" ? "js" : subject;
    function drill(slug, title, prompt, starter, solution, hint, explain, checks, expected, html) {
      const id = subject + "-" + slug;
      spec.warmups.push(id);
      ZTC.drill({ id, subject, title, topic: skills[spec.warmups.length - 1],
        level: spec.warmups.length < 3 ? 2 : 3, projectId: spec.id,
        code: { ...(html ? { html } : {}), [lang]: starter }, prompt, solution, solutionLang: lang,
        hint, explain, checks, expected });
    }
    function step(title, summary, body, task, starter, solution, hint, explain, checks, expected, files = {}) {
      spec.steps.push({ title, summary, body: [{ p: body }], lab: {
        mode: lang, title: skills[spec.steps.length], task, [lang]: starter,
        solution, solutionLang: lang, hint, explain, checks, expected, ...files
      } });
    }
    return { drill, step };
  }

  {
    const { drill, step } = assignment("event-page", "html", "Publish a workshop invitation",
      "Give visitors a schedule, directions, answers to common questions and an email link to reserve a seat.",
      ["Page navigation", "Dates and times", "FAQs", "Email links"], 30,
      "Replace the venue, date and example email address. Open the HTML file on a phone and test every link before publishing. An email link opens a draft; a person still needs to confirm each seat.");
    drill("skip", "Skip repeated navigation", "Before the navigation, add a link labelled Skip to content that jumps to the main area.",
      '<nav>Home · News</nav>\n<main id="content">Today’s news</main>',
      '<a href="#content">Skip to content</a>\n<nav>Home · News</nav>\n<main id="content">Today’s news</main>',
      "Use a hash followed by the destination ID in href.", "Keyboard users can jump straight to the story.",
      [markup("Skip link before nav", 'a[href="#content"]', a => hasText("Skip to content")(a) && a.nextElementSibling?.matches("nav")),
       markup("Keep the destination", "main#content")]);
    drill("deadline", "Mark a delivery deadline", "Wrap 9 May in a time element with datetime set to 2027-05-09.",
      "<p>Order by 9 May</p>", '<p>Order by <time datetime="2027-05-09">9 May</time></p>',
      "Use year-month-day with leading zeros.", "Readers see a friendly label while software can read an exact date.",
      [markup("Machine-readable date and visible label", 'p time[datetime="2027-05-09"]', hasText("9 May"))]);
    drill("return-policy", "Make a collapsible return policy", "Use details and summary to show Returns as a clickable heading. Put the existing paragraph inside.",
      "<p>Return within 30 days.</p>", "<details>\n  <summary>Returns</summary>\n  <p>Return within 30 days.</p>\n</details>",
      "The first child of details should be summary.", "The browser handles opening, closing and keyboard input.",
      [markup("Returns disclosure with policy", "details", el => el.firstElementChild?.matches("summary") &&
        hasText("Returns")(el.firstElementChild) && el.querySelector("p")?.textContent.includes("30 days"))]);
    drill("contact", "Route a support request", "Link the words Email support to help@example.org with a subject of Order help.",
      "<p>Email support</p>", '<p><a href="mailto:help@example.org?subject=Order%20help">Email support</a></p>',
      "Use mailto: and append ?subject=Order%20help.", "Encoding the space keeps the subject intact across mail clients.",
      [markup("Support address, subject and link text", 'a[href^="mailto:help@example.org?"]', a =>
        new URL(a.href).searchParams.get("subject") === "Order help" && hasText("Email support")(a))]);

    const event = body => page("Bike repair morning", `<header><h1>Bike repair morning</h1>
<p>Learn to fix a flat with a local mechanic.</p>
${body}</main>`);
    const nav = `<nav><a href="#visit">Plan your visit</a></nav></header>
<main>
  <section id="visit"><h2>Plan your visit</h2>
    <p>Harbour Hall, 8 Lake Road</p>
  </section>`;
    const date = nav.replace("</section>", `<p><time datetime="2027-05-15T10:00">15 May at 10 am</time> · Local time</p>
    <a href="https://www.openstreetmap.org/search?query=8%20Lake%20Road">Get directions</a>
  </section>`);
    const faq = date + `
  <details>
    <summary>What should I bring?</summary>
    <p>Bring a bike. We provide tools.</p>
  </details>`;
    const contact = faq + '\n  <p><a href="mailto:club@example.org?subject=Bike%20workshop">Reserve a seat</a></p>';
    const navChecks = [markup("Plan your visit link", 'header nav a[href="#visit"]', hasText("Plan your visit")),
      markup("Matching section with a heading and venue", "main section#visit", e => e.querySelector("h2") && e.textContent.includes("Harbour Hall"))];
    const dateChecks = [...navChecks, markup("Date and local start time", '#visit time[datetime="2027-05-15T10:00"]', e => e.textContent.includes("15 May")),
      markup("Map search for the address", '#visit a[href^="https://www.openstreetmap.org/search?"]', a =>
        new URL(a.href).searchParams.get("query") === "8 Lake Road" && hasText("Get directions")(a))];
    const faqChecks = [...dateChecks, markup("Expandable question with a useful answer", "main details", e =>
      e.querySelector("summary:first-child")?.textContent.includes("?") && /bike/i.test(e.querySelector("p")?.textContent))];
    step("Guide a visitor to the venue", "Connect a navigation link to the right section.",
      "Imagine a guest checking the address from a bus. A link with a matching section ID takes them straight there.",
      "Inside the header add a nav with a Plan your visit link to #visit. Wrap the heading and address in a section with id visit.",
      event('</header>\n<main>\n<h2>Plan your visit</h2>\n<p>Harbour Hall, 8 Lake Road</p>'), event(nav),
      "Use href=\"#visit\" on the link and id=\"visit\" on the section.", "The hash belongs in the link only.", navChecks);
    step("Add the time and directions", "Make the invitation useful on the day.",
      "A time element pairs a readable date with a standard value. A map search needs a URL-encoded address.",
      "Inside #visit add a time showing 15 May at 10 am with datetime 2027-05-15T10:00. Link Get directions to https://www.openstreetmap.org/search?query=8%20Lake%20Road.",
      event(nav), event(date), "Put both elements before the closing section tag.", "The search URL can be reused with the full address of your venue.", dateChecks);
    step("Answer a common question", "Let guests check what to pack.",
      "The organiser keeps getting the same email. An expandable answer keeps the page short.",
      "Inside main add details with a summary question ending in ? and a paragraph explaining that guests must bring a bike.",
      event(date), event(faq), "Try What should I bring? as the summary.", "Test the disclosure with Enter and Space.", faqChecks);
    step("Invite reservations", "Create an email draft with a predictable subject.",
      "A shared subject lets the organiser filter reservation emails. This page does not store names or confirm availability.",
      "In main link Reserve a seat to club@example.org with the subject Bike workshop. Download the page to test the email link outside the sandbox.",
      event(faq), event(contact), "Use mailto:club@example.org?subject=Bike%20workshop.", "Replace the example inbox with an address monitored by the organiser.",
      [...faqChecks, markup("Reservation address and subject", 'main a[href^="mailto:club@example.org?"]', a =>
        hasText("Reserve a seat")(a) && new URL(a.href).searchParams.get("subject") === "Bike workshop")]);
  }

  {
    const { drill, step } = assignment("invoice", "css", "Design a printable invoice",
      "Turn a freelance invoice into a readable document with aligned amounts, a mobile layout and a clean print view.",
      ["Document sizing", "Flexible headers", "Financial tables", "Print styles"], 35,
      "Change the client details, services and amounts in the HTML tab. Recalculate the total yourself. Download the page, open it in a browser and use Print → Save as PDF.");
    drill("border-box", "Keep a form inside its card", "Set box-sizing to border-box on input so padding fits inside its 100% width.",
      "input { width: 100%; padding: 16px; }", "input { width: 100%; padding: 16px; box-sizing: border-box; }",
      "Add the declaration before the closing brace.", "The declared width includes the border and padding.",
      [style("input", "box-sizing", "border-box"), style("input", "width", "100%")], null, '<input placeholder="Client name">');
    drill("wrap", "Wrap a long toolbar", "Make .tools a flex container that wraps with a 12px gap.",
      ".tools { max-width: 180px; }", ".tools { max-width: 180px; display: flex; flex-wrap: wrap; gap: 12px; }",
      "Set flex-wrap to wrap.", "Secondary actions move to the next row when space runs out.",
      [style(".tools", "display", "flex"), style(".tools", "flex-wrap", "wrap"), style(".tools", "gap", "12px")],
      null, '<div class="tools"><button>Download PDF</button><button>Send email</button></div>');
    drill("amounts", "Align a price column", "Right-align .amount and use tabular-nums for font-variant-numeric.",
      ".amount {}", ".amount { text-align: right; font-variant-numeric: tabular-nums; }",
      "Set text-align and font-variant-numeric.", "Tabular digits have equal widths in supporting fonts.",
      [style(".amount", "text-align", "right"), style(".amount", "font-variant-numeric", "tabular-nums")],
      null, '<p class="amount">$111.00</p><p class="amount">$888.00</p>');
    const printRule = (selector, prop, value) => check(`Print: ${selector} → ${prop}: ${value}`, src => {
      const sheet = new CSSStyleSheet();
      sheet.replaceSync(src);
      return Array.from(sheet.cssRules).some(r => r.media?.mediaText === "print" &&
        Array.from(r.cssRules).some(x => x.selectorText === selector && x.style.getPropertyValue(prop) === value));
    });
    drill("print", "Hide controls on paper", "Inside @media print hide the .actions area using display: none.",
      "@media print {\n}", "@media print {\n  .actions { display: none; }\n}",
      "Nest the .actions rule inside the print block.", "The screen preview stays the same because the rule runs only for printing.",
      [printRule(".actions", "display", "none")], null, '<div class="actions">Edit document</div><h2>Estimate</h2>');

    const html = `<main class="invoice">
  <header><h1>Invoice #104</h1><strong>North Studio</strong></header>
  <p>Bill to: Willow Books<br>Due: 18 June 2027</p>
  <table>
    <thead><tr><th scope="col">Service</th><th scope="col">USD</th></tr></thead>
    <tbody>
      <tr><td>Cover design</td><td>400.00</td></tr>
      <tr><td>Proof review</td><td>85.00</td></tr>
    </tbody>
    <tfoot><tr><th scope="row">Total</th><td>485.00</td></tr></tfoot>
  </table>
  <p class="help">Use Print to save a PDF.</p>
</main>`;
    const base = `body { margin: 0; background: #eee; color: #17362e; font: 16px/1.5 system-ui; }
h1 { font-size: 1.4rem; }
table { width: 100%; border-collapse: collapse; text-align: left; }
td, th { padding: 8px 0; border-bottom: 1px solid #ccc; }
tfoot { font-weight: bold; }`;
    const layout = base + "\n.invoice { background: white; max-width: 720px; margin: 0 auto; padding: 24px; box-sizing: border-box; }";
    const head = layout + "\nheader { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; }";
    const amounts = head + "\ntable :last-child:is(td, th) { text-align: right; font-variant-numeric: tabular-nums; }";
    const final = amounts + "\n@media print {\n  .help { display: none; }\n  .invoice { padding: 0; }\n  tr { break-inside: avoid; }\n}";
    const box = [style(".invoice", "max-width", "720px"), style(".invoice", "margin", "0px auto"),
      style(".invoice", "padding", "24px"), style(".invoice", "box-sizing", "border-box"),
      check("White invoice background", src => /background(?:-color)?\s*:\s*(white|#fff(?:fff)?)\s*[;}]/i.test(src))];
    const header = [...box, style("header", "display", "flex"), style("header", "flex-wrap", "wrap"),
      style("header", "justify-content", "space-between"), style("header", "align-items", "center")];
    const prices = [...header, check("Align the last cells and use tabular numbers", src => {
      const sheet = new CSSStyleSheet();
      sheet.replaceSync(src);
      const doc = new DOMParser().parseFromString(html, "text/html");
      return Array.from(sheet.cssRules).some(r => r.selectorText && r.style.textAlign === "right" &&
        r.style.fontVariantNumeric === "tabular-nums" && Array.from(doc.querySelectorAll("th,td")).every(cell =>
          cell.matches(r.selectorText) === !cell.nextElementSibling));
    })];
    step("Set the page width", "Make one sheet that fits both laptops and phones.",
      "The HTML already holds the client and services. Edit the CSS tab to make the sheet look like paper.",
      "Give .invoice a white background, max-width 720px, margin 0 auto, padding 24px and border-box sizing.",
      base, layout, "Use box-sizing: border-box so the padding counts toward the width.", "Auto margins split spare space evenly.", box, null, { html });
    step("Separate the number and brand", "Let the studio name wrap on narrow screens.",
      "The invoice number and business name belong on opposite ends of a wide header.",
      "Set header to flex, wrap its children, justify with space-between and centre them vertically with align-items.",
      layout, head, "Use flex-wrap: wrap and align-items: center.", "Wrapping keeps the name readable when the page narrows.", header, null, { html });
    step("Format the amounts", "Make the column easy to scan.",
      "When the decimals line up, a client can compare fees and check the total at a glance.",
      "In one rule target the final th and td of each row. Set text-align to right and font-variant-numeric to tabular-nums.",
      head, amounts, "Try td:last-child, th:last-child as the selector.", "Only the final cells change, so the service names stay left-aligned.", prices, null, { html });
    step("Prepare the PDF", "Keep instructions off the printed invoice.",
      "The browser can save a PDF using a separate set of print rules. The editor preview shows the screen version.",
      "Inside @media print hide .help with display: none, remove .invoice padding and set break-inside: avoid on tr.",
      amounts, final, "Use padding: 0 inside the print block.", "Avoiding breaks within rows helps keep a description beside its price.",
      [...prices, printRule(".help", "display", "none"), printRule(".invoice", "padding", "0px"), printRule("tr", "break-inside", "avoid")], null, { html });
  }
  {
    const { drill, step } = assignment("ticket-desk", "js", "Build a support ticket dashboard",
      "Help a support team find open requests, sort urgent issues first and search a queue without exposing user text as HTML.",
      ["Status filters", "Priority sorting", "Search", "Rendering results"], 45,
      "Download step 4 as a web page. Replace the sample tickets with anonymised requests. Test an empty search, a partial title and a search with no matches. This demo uses a local array and has no server connection.");
    const filter = uses("Use filter to select rows", /\.filter\s*\(/);
    const sort = uses("Sort a copy of the array", /(?:\.slice\(\)|\[\s*\.\.\.\w+\s*\]|Array\.from\(\w+\))\.sort\s*\(|\.toSorted\s*\(/);
    const normal = uses("Trim and lowercase the query", /\.trim\(\)\.toLowerCase\(\)|\.toLowerCase\(\)\.trim\(\)/);
    const mapping = uses("Build labels with map", /\.map\s*\(/);
    const orders = `const orders = [{paid:true}, {paid:false}, {paid:true}];\n`;
    drill("unpaid", "Count unpaid orders", "Filter orders where paid is false and log the number of matches.",
      orders + "console.log(orders.length);", orders + "console.log(orders.filter(o => !o.paid).length);",
      "Use !o.paid to keep unpaid orders.", "Filtering leaves the original list available for other reports.", [filter], "1");
    const waits = "const waits = [5, 12, 2];\n";
    drill("waits", "Rank long waits first", "Sort a copy of waits from largest to smallest and print it joined with commas. Keep the original order on line two.",
      waits + "const ranked = waits;\nconsole.log(ranked.join(','));\nconsole.log(waits.join(','));",
      waits + "const ranked = [...waits].sort((a,b) => b-a);\nconsole.log(ranked.join(','));\nconsole.log(waits.join(','));",
      "Copy with [...waits] before calling sort.", "A numeric comparator avoids sorting 12 before 5 as text in ascending order.", [sort], "12,5,2\n5,12,2");
    drill("normalise", "Match a pasted email address", "Trim the address and lowercase it before comparing with the saved email. Print the boolean result.",
      `const email = "  SAM@Example.org ";\nconsole.log(email === "sam@example.org");`,
      `const email = "  SAM@Example.org ";\nconsole.log(email.trim().toLowerCase() === "sam@example.org");`,
      "Chain trim() and toLowerCase() on the string.", "Apply the same normalisation policy when saving and searching customer records.", [normal], "true");
    const ids = "const ids = [8, 21];\n";
    drill("labels", "Create ticket labels", "Use map to prefix every ID with #. Join the results with a space.",
      ids + "console.log(ids.join(' '));", ids + "console.log(ids.map(id => '#' + id).join(' '));",
      "Return a new string for each ID.", "A label can change without changing the underlying ID.", [mapping], "#8 #21");
    const data = `const tickets = [
  { title: "Refund request", priority: 2, open: true },
  { title: "Reset password", priority: 3, open: false },
  { title: "Payment failed", priority: 3, open: true },
  { title: "Update payment card", priority: 1, open: true }
];\n`;
    const open = data + "const active = tickets.filter(t => t.open);\n";
    const rank = open + "const queue = [...active].sort((a, b) => b.priority - a.priority);\n";
    const find = rank + `function search(query) {
  const term = query.trim().toLowerCase();
  return queue.filter(t => t.title.toLowerCase().includes(term));
}\n`;
    const test1 = "console.log(active.length, tickets.length);";
    const test2 = "console.log(queue.map(t => t.priority).join(','));\nconsole.log(active[0].title);";
    const test3 = "for (const q of [' PAY ', 'reset', '']) console.log(search(q).length);";
    step("Remove resolved requests", "Keep a separate view of work still waiting.",
      "Each ticket has a title, a priority from 1 to 3 and an open flag. The team still needs resolved tickets for reporting.",
      "Use filter to put only open tickets into active. The log compares the open count with the original total.",
      data + "const active = tickets;\n" + test1, open + test1, "Return t.open from the filter callback.", "The complete list still contains all four records.", [filter], "3 4");
    step("Prioritise urgent work", "Show priority 3 first without changing the active list.",
      "Another view still uses the original order. Sorting that array directly would silently rearrange both views.",
      "Sort a copy of active into queue by descending priority. Keep the original first ticket unchanged.",
      open + "const queue = active;\n" + test2, rank + test2, "Compare b.priority - a.priority.", "The test checks both the new order and the original first title.",
      [filter, sort], "3,2,1\nRefund request");
    const searchChecks = [filter, sort, normal, uses("Check a partial title using includes", /\.includes\s*\(/)];
    step("Find part of a title", "Handle extra spaces, mixed case and empty input.",
      "Someone looking for payment issues may type PAY. Searching should also work after they clear the input.",
      "In search, trim and lowercase query. Filter queue by whether the lowercase title includes that term.",
      rank + "function search(query) { return queue; }\n" + test3, find + test3,
      "A string includes the empty string, so clearing the box returns every open ticket.", "The three test searches cover two matches, no results and the full queue.", searchChecks, "2\n0\n3");
    const ui = find + `
const input = document.querySelector("#query");
const list = document.querySelector("#results");
const count = document.querySelector("#count");
function render() {
  const matches = search(input.value);
`;
    const render = `  count.textContent = matches.length + " open";
  list.replaceChildren();
  for (const t of matches) {
    const row = document.createElement("li");
    row.textContent = "P" + t.priority + " · " + t.title;
    list.append(row);
  }
}
input.addEventListener("input", render);
render();`;
    step("Connect the search field", "Turn the tested functions into a page the team can use.",
      "Use textContent for titles. A visitor may type angle brackets in a support request, and those characters must remain plain text.",
      "In render, set count.textContent to the number of matches followed by “ open”. Clear list with replaceChildren(). For each match create an li, set its textContent to priority and title, then append it. Call render initially and on every input event.",
      ui + "  // Update the counter and rebuild the list.\n}\n// Listen for input and render once.", ui + render,
      "Loop over matches with for…of. Use document.createElement('li'), list.append(row) and input.addEventListener('input', render).",
      "The same function runs when the page loads and when the query changes. A count of zero explains an empty list.",
      [...searchChecks, uses("Update the open count", /count\.textContent\s*=\s*matches\.length/),
        uses("Clear old rows", /list\.replaceChildren\(\)/), uses("Create list items", /createElement\(["']li["']\)/),
        check("Use plain text for the title and priority", s => /\.textContent\s*=[^;\n]*priority[^;\n]*title/.test(s) && !/innerHTML/.test(s)),
        uses("Append the rows", /list\.append(?:Child)?\(/), uses("Listen for input and render on load", /addEventListener\(["']input["'],\s*render\)[\s\S]*render\(\)/)],
      null, { mode: "web", html: '<main><h1>Support desk</h1><label>Search open tickets <input id="query" type="search"></label><p role="status" id="count"></p><ol id="results"></ol></main>',
        css: "body { font: 16px system-ui; color: #17362e; padding: 1rem; } input, li { padding: .6rem; } li { border-bottom: 1px solid #ccc; }",
        previewNote: "Type PAY to see two matches. Try reset for zero, then clear the search for three.",
        previewTest: function () {
          const field = document.querySelector("#query");
          for (const [query, expected] of [[" PAY ", 2], ["reset", 0], ["", 3]]) {
            field.value = query;
            field.dispatchEvent(new Event("input"));
            if (document.querySelectorAll("#results li").length !== expected ||
                document.querySelector("#count").textContent.trim() !== expected + " open") {
              throw new Error("Check the list and count for search: " + (query || "empty input"));
            }
          }
        } });
  }

  {
    const { drill, step } = assignment("room-booking", "oop", "Prevent meeting room double bookings",
      "Model one day of room reservations, reject overlaps, allow back-to-back meetings and cancel a booking by ID.",
      ["Time ranges", "Conflict detection", "Private state", "Cancellation"], 50,
      "Run the downloaded JavaScript with Node.js. Replace the demo calls with your own times in minutes since midnight. Use one calendar per room and day. A shared booking service also needs server-side storage and atomic conflict checks.");
    const guard = uses("Check the order of start and end", /start\s*(?:>=|<)\s*end/);
    const overlap = uses("Use strict comparisons at both ends", /<[^;\n]+&&[^;\n]+[<>]/);
    const hidden = uses("Use a private field", /this\.#\w+/);
    const byId = uses("Find the matching index", /\.findIndex\(/);
    const test = "\nconsole.log(valid(9,10), valid(9,9), valid(11,10));";
    drill("duration", "Reject a zero-length shift", "Return true only when start is strictly before end.",
      "function valid(start,end) { return true; }" + test, "function valid(start,end) { return start < end; }" + test,
      "Compare start and end with <code>&lt;</code>.", "Checking equality prevents empty time slots.", [guard], "true false false");
    const interval = "\nconsole.log(busy(8,9), busy(8,11), busy(10,12));";
    drill("overlap", "Spot a delivery conflict", "The loading dock is occupied from 9 until 10. Return whether another slot overlaps it. Touching endpoints are allowed.",
      "function busy(start,end) { return false; }" + interval, "function busy(start,end) { return start < 10 && end > 9; }" + interval,
      "The new slot must start before 10 and end after 9.", "Both conditions must hold, including when one interval contains the other.", [overlap], "false true false");
    const counter = "\nconst a = new Counter(), b = new Counter();\nconsole.log(a.next(), a.next(), b.next());";
    drill("counter", "Issue independent queue numbers", "Add a private field #n starting at zero. Each next() call should increment it and return the new value.",
      "class Counter {\n  next() { return 0; }\n}" + counter, "class Counter {\n  #n = 0;\n  next() { return ++this.#n; }\n}" + counter,
      "Declare #n inside the class but outside next().", "Each desk owns a separate counter, so the second starts at one.", [hidden], "1 2 1");
    const rows = "const rows = [{id:7}, {id:3}];\n";
    drill("lookup", "Find a booking by ID", "Use findIndex to log the position of ID 3 and then of missing ID 8.",
      rows + "for (const id of [3,8]) console.log(id);", rows + "for (const id of [3,8]) console.log(rows.findIndex(r => r.id === id));",
      "The callback should compare r.id with id.", "A missing record gives -1. Check that before splicing, because splice(-1,1) removes the last record.", [byId], "1\n-1");
    const valid = `function valid(start, end) {
  return Number.isInteger(start) && Number.isInteger(end)
    && start >= 0 && start < end && end <= 1440;
}\n`;
    const conflicts = valid + `function conflicts(start, end, slot) {
  return start < slot.end && end > slot.start;
}\n`;
    const room = conflicts + `class Room {
  #slots = [];
  book(id, start, end) {
    if (!valid(start, end)) return false;
    if (this.#slots.some(s => s.id === id || conflicts(start, end, s))) return false;
    this.#slots.push({ id, start, end });
    return true;
  }\n`;
    const verify = "for (const pair of [[0,1440],[1,1],[-1,20],[10,1441],[2.5,3]]) console.log(valid(...pair));";
    const times = "const slot = {start:540, end:600};\nfor (const [a,b] of [[480,540],[510,550],[540,600],[600,630]]) console.log(conflicts(a,b,slot));";
    const demo = `}\nconst room = new Room();
console.log(room.book("A", 540, 600));
console.log(room.book("B", 570, 630));
console.log(room.book("C", 600, 630));
console.log(room.book("C", 660, 690));
console.log(room.book("D", 30, 5));`;
    const cancel = demo + '\nconsole.log(room.cancel("X"), room.cancel("C"));\nconsole.log(room.cancel("A"), room.book("B", 570, 630));';
    const rules = [guard, uses("Require whole minutes", /Number\.isInteger\(/), uses("Check the day boundary", /1440/)];
    step("Validate a time slot", "Keep times inside one calendar day.",
      "Store times as whole minutes after midnight. For example, 9:00 is 9 × 60 = 540. The end may reach midnight at 1440.",
      "Return true for integer minutes with 0 ≤ start < end ≤ 1440. Run the five boundary examples.",
      "function valid(start,end) { return true; }\n" + verify, valid + verify, "Use Number.isInteger on both inputs and join the conditions with &&.",
      "A single validation function protects every booking method.", rules, "true\nfalse\nfalse\nfalse\nfalse");
    step("Detect overlaps", "Allow a new meeting to start exactly when another ends.",
      "A request overlaps a saved slot only if it starts before the saved end and finishes after the saved start.",
      "Complete conflicts using start, end, slot.start and slot.end. Check both conditions with &&.",
      valid + "function conflicts(start,end,slot) { return false; }\n" + times, conflicts + times,
      "Use strict inequalities: start < slot.end and end > slot.start.", "The four examples cover a meeting before, across, identical to and after an existing one.",
      [...rules, overlap], "false\ntrue\ntrue\nfalse");
    const bookChecks = [...rules, overlap, hidden, uses("Search for a duplicate ID or a conflict", /\.some\([^;\n]*\.id\s*===\s*id[^;\n]*conflicts\(/),
      uses("Store accepted bookings", /this\.#slots\.push\(/)];
    step("Protect the calendar", "Give each room its own private list.",
      "A caller should only change reservations through book and cancel. The class can then enforce the same rules for everyone.",
      "In book return false for invalid times. Use some to reject duplicate IDs or overlapping slots. Push { id, start, end } to this.#slots and return true otherwise.",
      conflicts + "class Room {\n  #slots = [];\n  book(id, start, end) { return false; }\n" + demo, room + demo,
      "Try this.#slots.some(s => s.id === id || conflicts(start, end, s)).", "Failed attempts leave the calendar unchanged.", bookChecks, "true\nfalse\ntrue\nfalse\nfalse");
    step("Cancel and rebook", "Release a slot without deleting the wrong meeting.",
      "The caller may submit an old reservation ID. The method needs to report whether anything actually changed.",
      "Implement cancel(id). Use findIndex on this.#slots, return false if missing, otherwise splice one slot and return true.",
      room + "  cancel(id) { return false; }\n" + cancel,
      room + `  cancel(id) {
    const i = this.#slots.findIndex(s => s.id === id);
    if (i < 0) return false;
    this.#slots.splice(i, 1);
    return true;
  }\n` + cancel, "Check for a negative index before splice(i, 1).",
      "The final calls cancel C and A, then retry B. The previously conflicting request now fits.",
      [...bookChecks, byId, uses("Remove one slot", /\.splice\(\w+,\s*1\)/)], "true\nfalse\ntrue\nfalse\nfalse\nfalse true\ntrue true");
  }
  {
    const { drill, step } = assignment("timesheet", "python", "Audit a freelance timesheet",
      "Clean exported work logs, flag broken rows, total minutes by client and produce a billable summary in dollars.",
      ["Text cleanup", "Row validation", "Grouping", "Billing"], 45,
      "Run the .py file with Python 3. Replace the sample lines and hourly rate in cents. For a real CSV with quoted commas use Python’s csv.reader and feed its fields into the same validation logic. Check rejected rows before invoicing.");
    const trim = uses("Strip unwanted whitespace", /\.strip\(\)/);
    const caught = uses("Catch conversion errors specifically", /except\s+ValueError\s*:/);
    const group = uses("Use get with a zero default", /\.get\([^,]+,\s*0\)/);
    const money = uses("Show two decimal places", /:\.2f/);
    drill("trim", "Clean client names", "Strip spaces from both ends of each name while keeping internal spaces.",
      'names = [" Lake Co ", " Elm "]\nfor name in names:\n    print(name)',
      'names = [" Lake Co ", " Elm "]\nfor name in names:\n    print(name.strip())',
      "Call strip on each string inside the loop.", "This prevents a trailing space from creating a second client entry.", [trim], "Lake Co\nElm");
    const minutes = 'for raw in ["45", "?", "0"]:\n';
    drill("minutes", "Read a faulty time entry", "Print each value as an integer. If int fails, print review and continue with the next value.",
      minutes + "    print(raw)", minutes + '    try:\n        print(int(raw))\n    except ValueError:\n        print("review")',
      "Wrap the conversion in try and put except ValueError at the same indentation.", "A bad entry is visible without stopping the rest of the import.", [caught], "45\nreview\n0");
    const jobs = 'counts = {}\nfor client in ["Elm", "Lake", "Elm"]:\n';
    drill("jobs", "Count jobs per client", "Use counts.get with a default of zero to count jobs. Leave the final print in place.",
      jobs + '    pass\nprint(counts.get("Elm"), counts.get("Lake"))',
      jobs + '    counts[client] = counts.get(client, 0) + 1\nprint(counts.get("Elm"), counts.get("Lake"))',
      "Assign the updated number to counts[client].", "Each key stores the running count for one client.", [group], "2 1");
    drill("cents", "Format an invoice amount", "Convert 905 cents to dollars and use an f-string with two decimal places and a leading dollar sign.",
      "cents = 905\nprint(cents)", 'cents = 905\nprint(f"${cents / 100:.2f}")',
      "Put <code>:.2f</code> after the expression in braces.", "Amounts stored in whole cents can be formatted consistently at the display boundary.", [money], "$9.05");
    const raw = `lines = ["Lake,45", " Elm ,30", "Lake,60", "Elm,?", "Lake,-5", "missing", "Elm,15"]
rows = []
rejected = 0
for line in lines:\n`;
    const split = raw + `    fields = line.split(",")
    if len(fields) != 2:
        rejected += 1
        continue
    name = fields[0].strip()
    text = fields[1].strip()\n`;
    const parsed = split + `    try:
        minutes = int(text)
        if not name or minutes <= 0:
            raise ValueError("invalid entry")
    except ValueError:
        rejected += 1
        continue
    rows.append((name, minutes))\n`;
    const totals = parsed + `totals = {}
for name, minutes in rows:
    totals[name] = totals.get(name, 0) + minutes\n`;
    const report = totals + `rate_cents = 7200
grand = 0
for name in sorted(totals):
    cents = (totals[name] * rate_cents + 30) // 60
    grand += cents
    print(f"{name}: \${cents / 100:.2f}")
print(f"Total: \${grand / 100:.2f}")
print("Review:", rejected)`;
    const show = 'print(len(rows), rejected)\nprint(rows[1][0])';
    const format = [trim, uses("Split each line on a comma", /\.split\(["'],["']\)/), uses("Check the field count", /len\(fields\)/)];
    step("Import simple rows", "Split a two-column text export and count incomplete rows.",
      "Each line contains a name, a comma and minutes. This sample has no quoted fields. One line has no comma, so check the field count before indexing.",
      "Split each line into fields. If its length is not 2, increment rejected and continue. Strip both fields into name and text and keep the append line.",
      raw + '    name, text = line, ""\n    rows.append((name, text))\n' + show,
      split + "    rows.append((name, text))\n" + show, 'Try fields = line.split(",") followed by if len(fields) != 2:.',
      "Six rows have the right shape. The second name now has no surrounding spaces.", format, "6 1\nElm");
    const tests = 'print(len(rows), rejected)\nprint(sum(m for n, m in rows))';
    const validation = [...format, caught, uses("Convert minutes to an integer", /int\(text\)/), uses("Reject empty names and non-positive minutes", /not name\s+or\s+minutes\s*<=\s*0/)];
    step("Flag unusable entries", "Check the contents of each row before billing.",
      "A question mark cannot be converted to minutes. A negative duration converts successfully but still violates the billing rules.",
      "Use try to parse int(text). Raise ValueError for an empty name or minutes ≤ 0. In except ValueError, increment rejected and continue. Append only valid (name, minutes) pairs.",
      split + "    # Parse and validate here\n    rows.append((name, 0))\n" + tests,
      parsed + tests, "Use if not name or minutes <= 0: inside try.", "Four valid entries total 150 minutes. Three need attention.", validation, "4 3\n150");
    const listing = 'for name in sorted(totals):\n    print(name, totals[name])';
    step("Combine repeat clients", "Collect each client’s minutes in one dictionary.",
      "A client can have several entries across the week. Add them before calculating fees so rounding happens once per invoice.",
      "Loop through rows as name, minutes. Add minutes to totals[name] using get with a default of 0.",
      parsed + "totals = {}\n# Group rows here\n" + listing, totals + listing, "Use totals.get(name, 0) + minutes.", "Alphabetical ordering makes repeated reports easier to compare.",
      [...validation, group], "Elm 45\nLake 105");
    step("Produce a billing summary", "Convert the grouped time into invoice amounts.",
      "At $72 an hour, 45 minutes costs $54. To round a non-negative fee to the nearest cent, add half the divisor (30) before dividing by 60 with //.",
      "For each client in sorted order, compute cents as (minutes × rate_cents + 30) // 60 using totals[name]. Add cents to grand and print each fee and the total as dollars with two decimals. Keep the review count.",
      totals + 'rate_cents = 7200\ngrand = 0\n# Calculate and print fees here\nprint("Review:", rejected)', report,
      'Use print(f"{name}: ${cents / 100:.2f}") inside the loop and a similar line for Total after it.',
      "The two fees add to $180.00. The separate review count alerts you to time that may still need correcting.",
      [...validation, group, money, uses("Round each fee in whole cents", /\+\s*30\s*\)\s*\/\/\s*60/)], "Elm: $54.00\nLake: $126.00\nTotal: $180.00\nReview: 3");
  }
  {
    const { drill, step } = assignment("pos", "js", "Build a point-of-sale (POS) register",
      "Run a small café counter. Look up products by code, manage stock, calculate tax, take cash and print an itemised receipt.",
      ["Product lookup", "Cart quantities", "Sales tax", "Cash and change"], 60,
      "Download step 4 and open the HTML file to try a full shift and print receipts. Edit the products array and tax rate for your own demo. Sales and stock reset on reload. This is a cash simulation; a live register needs durable transaction storage, local tax rules and appropriate payment hardware.");
    const lookup = uses("Find a product by its code", /\.find\s*\(/);
    const limits = uses("Clamp the quantity with min and max", /Math\.(?:min|max)\([\s\S]*Math\.(?:max|min)\(/);
    const rounding = uses("Round the tax to whole cents", /Math\.round\s*\(/);
    const short = uses("Compare the tender with the total", /paid\s*<\s*total|total\s*>\s*paid|paid\s*>=\s*total/);
    const products = `const products = [
  {code: "101", name: "Coffee", price: 250, stock: 8},
  {code: "102", name: "Tea", price: 175, stock: 6},
  {code: "103", name: "Bagel", price: 325, stock: 3},
  {code: "104", name: "Apple", price: 85, stock: 10}
];\n`;
    drill("sku", "Look up a scanned item", "Use find to select the product with code '103' and log its name. Codes are strings.",
      products + "const item = products[0];\nconsole.log(item.name);",
      products + "const item = products.find(p => p.code === '103');\nconsole.log(item.name);",
      "Compare p.code to a quoted string inside find.", "Product codes can start with zero. Storing them as strings keeps every digit.", [lookup], "Bagel");
    const samples = "\nfor (const n of [-1, 2, 9]) console.log(limit(n, 3));";
    drill("stock-limit", "Cap a sale at available stock", "Use Math.min and Math.max to keep the requested number between zero and stock.",
      "function limit(n, stock) { return n; }" + samples, "function limit(n, stock) { return Math.min(stock, Math.max(0, n)); }" + samples,
      "First take the larger of zero and n. Then take the smaller of that result and stock.",
      "The cart can never go negative or promise stock you do not have.", [limits], "0\n2\n3");
    drill("tax", "Round tax to the nearest cent", "An order costs 585 cents before tax. Multiply by 0.08 and round the tax to the nearest whole cent. Print the tax, then the total.",
      "const subtotal = 585;\nconst tax = 0;\nconsole.log(tax, subtotal + tax);",
      "const subtotal = 585;\nconst tax = Math.round(subtotal * 0.08);\nconsole.log(tax, subtotal + tax);",
      "Use Math.round on the tax before adding it.", "46.8 cents becomes 47 cents. This example rounds once for the entire sale.", [rounding], "47 632");
    const payments = "\nfor (const paid of [500,632,1000]) console.log(change(paid, 632));";
    drill("tender", "Detect short payment", "Return null when paid is less than total. Otherwise return the change in cents, including zero for exact payment.",
      "function change(paid, total) { return 0; }" + payments,
      "function change(paid, total) { return paid < total ? null : paid - total; }" + payments,
      "Check the short-payment case first.", "An explicit null distinguishes a failed payment from an exact payment.", [short], "null\n0\n368");

    const html = `<main>
  <header><strong>Orchard Café</strong><span>Cash demo · USD</span></header>
  <section id="counter">
    <form id="scan">
      <label for="sku">Product code</label>
      <div class="row"><input id="sku" inputmode="numeric" autocomplete="off" placeholder="e.g. 101" required><button>Add</button></div>
    </form>
    <div id="catalog" aria-label="Products"></div>
    <h2>Current sale</h2>
    <div id="cart"></div>
    <p>Subtotal <b id="subtotal"></b></p>
    <p>Tax <span id="rate"></span> <b id="tax"></b></p>
    <p class="total">Total <b id="due"></b></p>
    <form id="pay">
      <label for="cash">Cash received ($)</label>
      <div class="row"><input id="cash" type="number" min="0" step="0.01" required placeholder="0.00"><button id="charge">Take cash</button></div>
    </form>
    <button id="clear" class="light">Clear cart</button>
  </section>
  <div role="status" id="message"></div>
  <section id="receipt" hidden>
    <pre id="slip"></pre>
    <button id="print">Print receipt</button>
    <button id="next" class="light">Next sale</button>
  </section>
  <footer id="shift"></footer>
</main>`;
    const css = `body { margin: 0; padding: 12px; background: #edece4; color: #16382f; font: 15px/1.5 system-ui; }
main { margin: auto; padding: 16px; max-width: 480px; background: white; border-radius: 14px; }
header, .row, .line, .controls { display: flex; align-items: center; gap: 6px; }
header, .line { justify-content: space-between; flex-wrap: wrap; }
header { border-bottom: 1px solid #ddd; padding-bottom: 10px; margin-bottom: 12px; }
header strong, h2 { font-size: 1.1rem; }
header span, footer, small { font-size: .82rem; }
input, button { padding: 10px; font: inherit; border: 1px solid #afbeb5; border-radius: 8px; }
input { min-width: 0; flex: 1; }
button { cursor: pointer; background: #185440; color: white; border: 0; }
button:disabled { opacity: .55; cursor: default; }
#catalog { display: grid; grid-template-columns: repeat(auto-fit,minmax(min(100%,135px),1fr)); gap: 8px; margin: 14px 0; }
#catalog button, .light { background: #ebf3ed; color: #16382f; text-align: left; }
#catalog small { display: block; }
.line { padding: 8px 0; border-bottom: 1px solid #ddd; }
.controls button { min-width: 34px; padding: 6px; }
p { margin: 6px 0; }
b { float: right; font-variant-numeric: tabular-nums; }
.total { font-size: 1.25rem; border-top: 2px solid; padding: 8px 0; }
#clear, footer { margin-top: 10px; }
#message { color: #923719; font-weight: bold; }
pre { white-space: pre-wrap; font: 15px/1.7 monospace; }
@media print { button, footer, #message, #counter { display: none; } body { background: white; } }`;
    const start = products + `const taxRate = 0.08;
const cart = new Map();
let sales = 0, revenue = 0;
const el = id => document.getElementById(id);
const money = cents => "$" + (cents / 100).toFixed(2);
const notify = text => { el("message").textContent = text; };\n`;
    const find = `function findProduct(code) {
  return products.find(p => p.code === code.trim());
}\n`;
    const qty = `function quantity(current, delta, stock) {
  return Math.min(stock, Math.max(0, current + delta));
}\n`;
    const sum = `function totals(lines) {
  let subtotal = 0;
  for (const line of lines) subtotal += line.price * line.qty;
  const tax = Math.round(subtotal * taxRate);
  return { subtotal, tax, total: subtotal + tax };
}\n`;
    const change = `function makeChange(paid, total) {
  if (!Number.isSafeInteger(paid) || total <= 0 || paid < total) return null;
  return paid - total;
}\n`;
    const register = `
function add(code, delta) {
  const product = findProduct(code);
  if (!product) return notify("Unknown product code.");
  const old = cart.get(product.code) || 0;
  const next = quantity(old, delta, product.stock);
  if (next > 0) cart.set(product.code, next);
  else cart.delete(product.code);
  notify(next < old + delta ? "Stock limit reached." : "");
  render();
}
function lines() {
  return products.filter(p => cart.has(p.code))
    .map(p => ({ ...p, qty: cart.get(p.code) }));
}
function button(text, action) {
  const b = document.createElement("button");
  b.textContent = text;
  b.onclick = action;
  return b;
}
function render() {
  const items = lines();
  el("catalog").replaceChildren();
  for (const p of products) {
    const b = button(p.name + " " + money(p.price), () => add(p.code, 1));
    const info = document.createElement("small");
    info.textContent = "#" + p.code + " · " + p.stock + " in stock";
    b.append(info);
    b.disabled = p.stock === 0;
    el("catalog").append(b);
  }
  el("cart").textContent = items.length ? "" : "Choose a product to start.";
  for (const item of items) {
    const row = document.createElement("div");
    row.className = "line";
    row.textContent = item.name + " · " + money(item.price * item.qty);
    const controls = document.createElement("div");
    controls.className = "controls";
    const minus = button("−", () => add(item.code, -1));
    const plus = button("+", () => add(item.code, 1));
    minus.setAttribute("aria-label", "Remove one " + item.name);
    plus.setAttribute("aria-label", "Add one " + item.name);
    controls.append(minus, String(item.qty), plus);
    row.append(controls);
    el("cart").append(row);
  }
  const bill = totals(items);
  el("subtotal").textContent = money(bill.subtotal);
  el("tax").textContent = money(bill.tax);
  el("rate").textContent = (taxRate * 100) + "%";
  el("due").textContent = money(bill.total);
  el("charge").disabled = !items.length;
  el("shift").textContent = "Sales: " + sales + " · Collected: " + money(revenue);
}
el("scan").onsubmit = event => {
  event.preventDefault();
  add(el("sku").value, 1);
  el("sku").value = "";
  el("sku").focus();
};
el("clear").onclick = () => {
  cart.clear();
  el("cash").value = "";
  notify("");
  render();
};
el("pay").onsubmit = event => {
  event.preventDefault();
  const items = lines();
  if (!items.length) return;
  const bill = totals(items);
  const paid = Math.round(el("cash").valueAsNumber * 100);
  const change = makeChange(paid, bill.total);
  if (change === null) return notify("Check payment. Amount due: " + money(bill.total));
  for (const p of products) p.stock -= cart.get(p.code) || 0;
  revenue += bill.total;
  sales++;
  el("slip").textContent = [
    "Receipt #" + sales, new Date().toLocaleString(), "",
    ...items.map(p => p.qty + " × " + p.name + " @ " + money(p.price) + " = " + money(p.qty * p.price)),
    "", "Subtotal " + money(bill.subtotal), "Tax " + money(bill.tax),
    "Total " + money(bill.total), "Cash " + money(paid), "Change " + money(change)
  ].join("\\n");
  cart.clear();
  el("cash").value = "";
  notify("");
  render();
  el("counter").hidden = true;
  el("receipt").hidden = false;
  el("next").focus();
};
el("print").onclick = () => window.print();
el("next").onclick = () => {
  el("receipt").hidden = true;
  el("counter").hidden = false;
  el("sku").focus();
};
render();`;
    // Show the function under study first. The same UI supports all four milestones.
    const simpleQty = "function quantity(current, delta, stock) { return Math.max(0, current + delta); }\n";
    const simpleSum = `function totals(lines) {
  const subtotal = lines.reduce((s, p) => s + p.qty * p.price, 0);
  return {subtotal, tax: 0, total: subtotal};
}\n`;
    const unpaid = "function makeChange(paid, total) { return null; }\n";
    const lab = (previewNote, previewTest) => ({ mode: "web", html, css, previewNote, previewTest });
    const code1 = start + simpleQty + simpleSum + unpaid + register;
    step("Connect the product catalogue", "Make the code input and product buttons add the right item.",
      "The catalogue stores prices in cents and stock in whole units. The page and event handlers are supplied. Edit the first function in the JavaScript tab. Stock checks, tax and cash come later.",
      "In findProduct return the result of products.find. Match p.code against code.trim(). Unknown codes should return undefined.",
      "function findProduct(code) { return undefined; }\n" + code1, find + code1,
      "Use products.find(p => p.code === code.trim()).", "Buttons and typed codes use one lookup, so both show the same price.",
      [lookup, uses("Trim code input", /code\.trim\(\)/)], null,
      lab("Enter 101 and press Add. Try an unknown code such as 999.", function () {
        if (findProduct(" 101 ") !== products[0] || findProduct("103") !== products[2] || findProduct("999") !== undefined)
          throw Error("Check padded, known and missing codes.");
      }));
    const code2 = start + find + simpleSum + unpaid + register;
    step("Keep the cart within stock", "Handle repeated taps and remove a line at zero.",
      "The change in quantity is called delta: +1 adds an item, −1 removes one. The existing add function removes zero-quantity rows.",
      "In quantity clamp current + delta between zero and stock using Math.min and Math.max.",
      simpleQty + code2, qty + code2, "Start with Math.max(0, current + delta), then cap that at stock.",
      "Changing quantities reserves items in this cart. Only taking payment reduces the catalogue stock.",
      [limits], null, lab("Add four bagels. The cart should stop at three. Use − to remove all three.", function () {
        if (quantity(3,1,3) !== 3 || quantity(1,-2,3) !== 0 || quantity(0,1,0) !== 0 || quantity(1,1,3) !== 2)
          throw Error("Check zero stock, removing items and exceeding the stock limit.");
      }));
    const code3 = start + find + qty + unpaid + register;
    step("Price the sale", "Add the line totals and apply the café’s sample 8% tax.",
      "Two coffees and one apple cost 585 cents. The café rounds the tax once: 46.8 cents becomes 47 cents. The customer owes $6.32.",
      "In totals add price × qty for every line. Calculate tax with Math.round(subtotal * taxRate) and return an object with subtotal, tax and total.",
      simpleSum + code3, sum + code3, "Use a loop or reduce. Return { subtotal, tax, total: subtotal + tax }.",
      "Keeping every displayed amount in cents makes the receipt and the cash calculation agree.",
      [rounding, uses("Apply the configurable tax rate", /subtotal\s*\*\s*taxRate|taxRate\s*\*\s*subtotal/)], null,
      lab("Add two coffees and one apple. Look for $5.85, $0.47 and $6.32.", function () {
        const result = totals([{price:250, qty:2}, {price:85, qty:1}]);
        if (result.subtotal !== 585 || result.tax !== 47 || result.total !== 632 || totals([]).total !== 0)
          throw Error("Check the two-coffee example and an empty cart.");
      }));
    const code4 = start + find + qty + sum + register;
    step("Take cash and issue the receipt", "Reject short payments, give change and start another sale.",
      "The form converts cash to cents. The supplied checkout code updates stock and sales only when makeChange returns a valid amount. Zero means exact payment. Null stops the sale.",
      "Return null if paid fails Number.isSafeInteger, total is zero or negative, or paid is below total. Otherwise return paid minus total. Test a $10 payment on the $6.32 basket.",
      unpaid + code4, change + code4, "Combine the three rejection checks with ||. Return paid - total after the guard.",
      "A $10 payment gives $3.68 change. The shift total rises by $6.32, and Next sale keeps the reduced stock. Use the downloaded page to print.",
      [short, uses("Validate whole cents", /Number\.isSafeInteger\(paid\)/), uses("Calculate change", /paid\s*-\s*total/)], null,
      lab("Try $5, then $10. Confirm change, choose Next sale and check the new stock. Print from the downloaded page.", function () {
        if (makeChange(500,632) !== null || makeChange(632,632) !== 0 || makeChange(1000,632) !== 368 ||
            makeChange(NaN,632) !== null || makeChange(100,0) !== null || makeChange(900.5,632) !== null)
          throw Error("Check short, exact, excess and invalid payments.");
      }));
  }
})();
