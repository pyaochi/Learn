(() => {
  for (const c of ZTC_COURSES) {
    c.topicStart = c.lessons.length;
    c.exam.minutes += 6;
  }
  const add = ZTC.workshop;
  add("html", "Quotations, citations & description lists", "Mark up a customer quote and a glossary of market terms.",
    "A product page includes a review, the name of a cookbook and a list of unfamiliar words. They might all be plain text, but readers benefit from knowing which words someone else wrote.",
    `<blockquote cite="reviews.html">
  <p>These apples kept their shape in my pie.</p>
</blockquote>
<p>Maya, author of <cite>Orchard Recipes</cite></p>
<dl>
  <dt>Windfall</dt>
  <dd>Fruit that fell from the tree.</dd>
</dl>`,
    ["A blockquote contains an extended quotation. Its cite attribute can record a source URL. Browsers generally keep that URL out of the visible text, so add a normal link for readers who want the source.",
     "The cite element marks the title of a work. Maya is the person; Orchard Recipes is the work. For a few quoted words within a sentence, use &lt;q&gt; and let the browser supply quotation marks."],
    ["Which part names the cookbook?", "The cite element", "The cite attribute", "The dd element", "The element surrounds the visible work title."],
    "Pair a term with its meaning",
    ["A description list uses dl for the group, dt for a term and dd for its description. A term may have more than one description. A price list of unrelated items with no descriptions usually works better as a ul.",
     "For an abbreviation such as kg, explain it in surrounding text on first use. You can also use &lt;abbr title=\"kilogram\"&gt;kg&lt;/abbr&gt;. A hover tooltip alone is difficult to discover on touch screens."],
    "Browsers often indent a quotation. Use CSS margins for indentation when the words are your own.",
    ["Mark up the review as a quotation. Add a description list explaining the term Cider.", "<p>Lovely juice!</p>\n<p>Cider: A drink made from apples.</p>", null, "<blockquote><p>Lovely juice!</p></blockquote>\n<dl><dt>Cider</dt><dd>A drink made from apples.</dd></dl>"],
    ["Where does the definition go inside a description list?", "dd", "dt", "cite", "Dt identifies the term and dd supplies its description."],
    ["Which element marks a short quotation within a paragraph?", "&lt;q&gt;", "&lt;abbr&gt;", "&lt;dd&gt;", "Use q for a quotation that forms part of a sentence."]);

  add("html", "Inline frames, dialogs & popovers", "Decide when to embed a document, open a modal or show a small hint.",
    "A shopper wants to inspect a small delivery notice without leaving the checkout. Compare a tiny embedded page with extra information that belongs to the current page.",
    `<iframe title="Delivery notice" sandbox
  srcdoc="<p>Delivery from 9 am.</p>"></iframe>
<button popovertarget="tip">Packing tip</button>
<p id="tip" popover>Keep apples cool.</p>`,
    ["An iframe has its own document. Srcdoc supplies HTML directly; src points to another resource. Give the frame a title describing what it contains. The empty sandbox restricts actions such as running scripts.",
     "A popover stays in the same document. The button’s popovertarget matches the id of an element with popover. Activate the button, then press Escape or click elsewhere to dismiss it."],
    ["Which attribute identifies the hint to toggle?", "popovertarget", "srcdoc", "title", "Its value matches the popover’s id."],
    "Ask for a decision with a dialog",
    ["For a decision that requires attention, create &lt;dialog id=\"confirm\"&gt; with a heading and a close button. Calling <code>document.querySelector('#confirm').showModal()</code> temporarily makes the rest of the document unavailable for interaction.",
     "Call the dialog’s close() method from the close button. Test Escape and whether focus returns to the opener. The open attribute alone shows a nonmodal dialog. A short, optional tip rarely needs a modal."],
    "Some sites disallow embedding. Offer a normal link when embedding an external page is unnecessary or unavailable.",
    ["Make the button reveal the collection address as a native popover. Try Escape.", "<button>Where?</button>\n<p>Gate 2</p>", null, '<button popovertarget="place">Where?</button>\n<p id="place" popover>Gate 2</p>'],
    ["Which element displays a separate document?", "iframe", "dialog", "section", "An iframe creates a nested browsing context."],
    ["Which call opens a native modal dialog?", "dialog.showModal()", "dialog.close()", "dialog.focus()", "ShowModal opens the dialog and makes the rest of the document inert."]);

  add("html", "SVG shapes & coordinates", "Draw a two-apple sign using circles and an accessible SVG title.",
    "Imagine graph paper pinned at its upper left corner. Move right to increase x and down to increase y. An SVG describes shapes on this grid. The browser can redraw them sharply at many sizes.",
    `<svg viewBox="0 0 200 100" width="240" role="img" aria-labelledby="sign">
  <title id="sign">Two red apples</title>
  <circle cx="50" cy="50" r="30" fill="tomato"/>
  <circle cx="150" cy="50" r="30" fill="tomato"/>
</svg>`,
    ["The four viewBox numbers set the left edge, top edge, width and height of the drawing’s internal coordinate system. The first circle’s centre is 50 units right and 50 down. Its radius is 30, so its left edge is at 20.",
     "The second circle has the same cy and a larger cx. The centres are 100 units apart. Subtract both radii and the gap is 40 units. Changing width scales the whole drawing."],
    ["Which attribute moves a circle vertically?", "cy", "cx", "r", "Cy is the y coordinate of the centre."],
    "Layer shapes and describe the result",
    ["A rect uses x and y for its top left and width and height for its size. A line uses x1, y1, x2 and y2. Add stroke=\"green\" and stroke-width=\"4\" to make a stem visible.",
     "Later shapes normally paint over earlier ones. Draw a background first. Use title with aria-labelledby for an informative image; use aria-hidden=\"true\" for purely decorative art."],
    "A radius is half the diameter. A circle centred too close to an edge can be clipped.",
    ["Add a second circle at x=90 and y=30. Give both a radius of 20 and describe the pair.", '<svg width="240" viewBox="0 0 120 60">\n  <circle cx="30" cy="30" r="20" fill="red"/>\n</svg>', null, '<svg width="240" viewBox="0 0 120 60" role="img" aria-label="Two red apples">\n  <circle cx="30" cy="30" r="20" fill="red"/>\n  <circle cx="90" cy="30" r="20" fill="red"/>\n</svg>'],
    ["How wide is a circle with radius 15 in drawing units?", "30", "15", "45", "Its diameter is twice the radius."],
    ["What does viewBox define?", "The SVG coordinate rectangle", "The tab title", "A file path", "The viewBox maps drawing coordinates to the displayed area."]);

  add("html", "Canvas & a simple bar chart", "Draw a quantity chart with JavaScript and provide a readable text equivalent.",
    "A stall has two apples and four pears. Show one bar for each fruit, using 30 pixels per item. This lesson combines HTML with a little JavaScript. You can revisit it after learning variables and the DOM.",
    `<canvas id="stock" width="180" height="80"></canvas>
<p>Apples: 2. Pears: 4.</p>
<script>
  const ctx = document.querySelector("#stock").getContext("2d");
  ctx.fillStyle = "tomato";
  ctx.fillRect(10, 10, 2 * 30, 20);
  ctx.fillStyle = "green";
  ctx.fillRect(10, 45, 4 * 30, 20);
</script>`,
    ["The canvas is a blank drawing surface. GetContext returns the tools for painting in two dimensions. FillStyle sets the paint used by subsequent operations.",
     "FillRect takes x, y, width and height in that order. Both bars begin 10 pixels from the left. One width is 60 and the other is 120. Changing y moves the second bar down."],
    ["How wide should a bar for three apples be?", "90", "30", "60", "Three items times 30 pixels gives 90 pixels."],
    "Choose between pixels and elements",
    ["Canvas stores the painted result. To change a bar, clear the area with clearRect and redraw from your data. SVG keeps each shape as an element, so an individual shape can be selected and styled.",
     "Keep the numbers available as text or in a table. A browser cannot infer fruit names or values from painted rectangles. Use the width and height attributes to set drawing dimensions before painting."],
    "Resizing a canvas through its width or height attribute clears the drawing. Scaling just its CSS dimensions can stretch the pixels.",
    ["Draw a 90px-wide red bar for three apples. Keep its height at 20px and add a text label.", '<canvas id="c" width="150" height="50"></canvas>\n<script>\nconst ctx = document.querySelector("#c").getContext("2d");\n</script>', null, '<canvas id="c" width="150" height="50"></canvas>\n<p>Apples: 3</p>\n<script>\nconst ctx = document.querySelector("#c").getContext("2d");\nctx.fillStyle = "red";\nctx.fillRect(5, 5, 90, 20);\n</script>'],
    ["Which fillRect argument sets the width?", "Third", "First", "Fourth", "The order is x, y, width, height."],
    ["Why include a text version of canvas data?", "Painted pixels alone lack semantic values", "Text increases the bar width", "Canvas requires a paragraph to load", "A text equivalent makes the information available without interpreting the image."]);

  add("css", "Backgrounds, gradients & opacity", "Layer a static background, control repetition and keep foreground text readable.",
    "The market sign needs a pale background, a small apple in the corner and dark readable text. CSS can paint several backgrounds on one box.",
    `article {
  padding: 24px 72px 24px 16px;
  background: url("assets/apple.svg") right 12px center / 44px no-repeat,
              linear-gradient(90deg, ivory, peachpuff);
  color: #17352a;
}`,
    ["The first layer is closest to the viewer. The apple sits 12px from the right and is vertically centred. The slash separates position from size. No-repeat prevents a small picture from tiling.",
     "The gradient fills the lower layer. At 90 degrees its colour moves left to right. Padding leaves room for the icon. Unlike an img, a background has no alternative text, so use it for decoration."],
    ["What prevents repeated apple icons?", "no-repeat", "center", "44px", "Background-repeat controls tiling."],
    "Use transparency selectively",
    ["An RGB colour like <code>rgb(255 0 0 / 20%)</code> mixes a translucent red with whatever is behind it. The equivalent alpha channel in an eight-digit hex colour comes last. HSL uses hue, saturation and lightness.",
     "Opacity on a parent affects the whole rendered group, including its text. A translucent background colour leaves the letters fully opaque. Cover fills a box but can crop a picture; contain preserves the entire picture and may leave space."],
    "A later background shorthand resets omitted background properties to their initial values. Inspect the final computed background if a layer disappears.",
    ["Give the article a pale left-to-right gradient and dark green text. Keep the letters fully opaque.", "article { padding: 20px; }", "<article>Two apples for $3</article>", "article { padding: 20px; color: darkgreen; background: linear-gradient(90deg, ivory, peachpuff); }"],
    ["How can just the background become translucent?", "Use a background colour with alpha", "Set opacity on the entire card", "Use font-weight", "Colour alpha applies to that paint alone."],
    ["Which background-size fits the entire photo without cropping?", "contain", "cover", "repeat", "Contain fits both dimensions inside the available area."]);

  add("css", "Display, visibility & inline boxes", "Predict how a hidden price or an inline badge changes nearby layout.",
    "Two price labels should sit on the same line but have consistent widths. Changing display controls how their boxes participate in the surrounding page.",
    `span { display: inline-block; width: 80px; padding: 6px; }
.old { visibility: hidden; }
.gone { display: none; }`,
    ["A normal span is inline and follows text. An ordinary inline text box ignores a declared width. Inline-block keeps the box in the line while accepting width and height.",
     "Visibility hidden leaves a gap where the old price was. Display none removes the box from layout so other items move into the space. Both generally hide that content from assistive technology."],
    ["Which choice preserves a hidden label’s space?", "visibility: hidden", "display: none", "display: block", "Visibility hides the box’s contents without removing its layout footprint."],
    "Understand block flow and margin collapse",
    ["A block normally starts on a new line. Two adjacent block siblings in normal flow with positive vertical margins of 16px and 24px can have a combined gap of 24px. This is margin collapse.",
     "Flex and grid items do not collapse their margins this way. Use gap on their parent when you want predictable spacing. For inline-block labels, whitespace between tags can itself create a gap."],
    "Opacity zero can leave an invisible control clickable and reachable by keyboard. Remove unavailable controls from interaction deliberately.",
    ["Make each label 90px wide on one line. Hide Pears while preserving its space, then try removing its space.", "span { background: wheat; }", '<span>Apples</span><span class="pear">Pears</span><span>Plums</span>', "span { display: inline-block; width: 90px; background: wheat; }\n.pear { visibility: hidden; }\n/* Replace visibility: hidden with display: none to remove the gap. */"],
    ["Which display accepts width while staying in the text line?", "inline-block", "none", "An ordinary inline span", "Inline-block participates in inline flow as a sized box."],
    ["Two adjacent positive margins of 12px and 20px collapse. How large is the gap?", "20px", "32px", "8px", "The larger positive margin wins when those margins collapse."]);

  add("css", "Floats, clear & text wrapping", "Wrap a paragraph around a photo and contain it within its article.",
    "A recipe places a small apple picture on the left. The first lines of text should run beside it, and later lines should use the full width below it.",
    `article { display: flow-root; border: 1px solid; }
img { float: left; width: 72px; margin-right: 12px; }
footer { clear: both; }`,
    ["A float moves to one side of its containing block. Nearby lines shorten to make room for the image and its margin. Once the lines pass the image bottom they can use the full width again.",
     "If a short paragraph ends before the image does, flow-root makes the article contain its floating child. The border then encloses both the words and the photo."],
    ["What creates the space between the left photo and text?", "margin-right", "clear", "border alone", "The right margin extends the area the text wraps around."],
    "Recognize older layouts",
    ["Clear tells an element to start below relevant earlier floats in the same formatting context. Clear both handles floats on either side. Older stylesheets sometimes use a generated ::after element with clear: both, called a clearfix.",
     "For a photo surrounded by text, float is useful. For a row of product cards that must align with one another, use flex or grid so sizing and spacing can be managed by the parent."],
    "Putting clear on the paragraph you wanted beside the image forces that paragraph below it.",
    ["Float the apple right, leave a gap on its left and contain the image inside the article border.", "article { border: 1px solid; }\nimg { width: 72px; }", '<article><img src="assets/apple.svg" alt=""><p>Our orchard sells fresh apples every Saturday. Bring a bag and choose your favourite variety.</p></article>', "article { display: flow-root; border: 1px solid; }\nimg { width: 72px; float: right; margin-left: 12px; }"],
    ["How can a heading start below earlier left and right floats?", "clear: both", "float: right", "text-align: center", "Clear both avoids floats on both sides."],
    ["Which display creates a new block formatting context to enclose floats?", "flow-root", "inline", "none", "Flow-root contains internal floats."]);

  add("css", "Combinators & attribute selectors", "Target direct children, siblings and specific form controls without extra classes.",
    "A shop form has general instructions, help under an email field and labels nested inside a delivery section. Target the correct elements by reading the relationships in the HTML.",
    `form > p { font-weight: bold; }
input[type="email"] { border: 2px solid navy; }
input + small { color: darkgreen; }
form [required] { background: ivory; }`,
    ["The greater-than sign means direct child. A space means a descendant at any depth. Square brackets ask whether an attribute is present or whether its value matches a particular string.",
     "The plus selects the immediately following element sibling. In input + small the styled element is small. The tilde in input ~ small selects all later matching siblings under the same parent."],
    ["Would form > p match a paragraph inside a nested fieldset?", "No", "Yes", "Only if required", "The fieldset is that paragraph’s direct parent."],
    "Match parts of an attribute",
    ["Use <code>a[href^=\"https://\"]</code> for a prefix, <code>a[href$=\".pdf\"]</code> for a suffix and <code>a[href*=\"orchard\"]</code> for a substring. A URL ending in .pdf?download=1 no longer ends with .pdf.",
     "Read a complex selector from the right. First identify the type of element being styled, then check its attributes and relationship to neighbours. For a list of alternatives, separate complete selectors with commas."],
    "The selector form[required] looks for the attribute on the form itself. A space before [required] changes the target to a descendant.",
    ["Tint only required fields and colour only the help text directly after an input.", "form { padding: 12px; }", '<form><input required aria-label="Name"><small>Required</small><p>Optional:</p><input aria-label="Note"></form>', "form [required] { background: lightyellow; }\ninput + small { color: darkgreen; }"],
    ["Which selector matches an input with a required attribute?", "input[required]", "input required", "input + required", "The attribute selector attaches directly to the input."],
    ["Which selector targets every paragraph directly inside article?", "article > p", "article + p", "p > article", "The child combinator requires article to be the parent."]);
  add("js", "String methods, search & slicing", "Clean up a product label, find a separator and extract a price.",
    "A till receives one line of text per product. People type extra spaces, and names have different lengths. Find a separator instead of assuming every fruit name has five characters.",
    `const line = "  Pear: 12  ".trim();
const splitAt = line.indexOf(":");
const name = line.slice(0, splitAt).toLowerCase();
const amount = Number(line.slice(splitAt + 1).trim());
console.log(name, amount);`,
    ["Trim removes outer whitespace. In Pear: 12 the colon sits at index 4 because the first character is at 0. Slice starts at the first index and stops just before the second, leaving Pear.",
     "Start one position after the colon to get the quantity text. Trim again and convert to a number. The output is pear 12. String methods return values; they leave the original string unchanged."],
    ["Which character is at index 1 in Pear?", "e", "P", "a", "P occupies index 0."],
    "Choose a search method",
    ["Use includes to ask whether a word occurs, startsWith for a prefix and endsWith for a suffix. Use indexOf when you need the position. A missing separator returns -1, so guard that case before slicing.",
     "For a simple label with exactly one separator, <code>const [fruit, qty] = line.split(':');</code> gives two pieces. Check the number of pieces and reject a blank quantity before converting it."],
    "Checking if (line.indexOf(':')) treats index 0 as false and -1 as true. Compare the position explicitly with -1.",
    ["Read the quantity from the label, add 1 as a number and print it.", 'const label = "Plum: 3";\nconsole.log(label);', "4", 'const label = "Plum: 3";\nconst value = label.split(":")[1].trim();\nconsole.log(Number(value) + 1);'],
    ["What does indexOf return for missing text?", "-1", "0", "false", "Zero is a valid first position. Missing text uses -1."],
    ["What is 'apple'.slice(1, 4)?", "ppl", "pple", "app", "Indices 1, 2 and 3 are included."]);

  add("js", "Dates, time zones & timers", "Represent an instant, format dates consistently and schedule a callback.",
    "An order arrives just before midnight in London. A colleague overseas sees a different local time. Both views can represent exactly the same instant.",
    `const paid = new Date("2026-06-01T23:30:00Z");
const later = new Date(paid.getTime() + 60 * 60 * 1000);
console.log(later.toISOString());
console.log(later.getUTCDate());`,
    ["Z means UTC. GetTime returns milliseconds since the start of 1970 UTC. An hour contains 60 minutes, each with 60 seconds and 1000 milliseconds per second.",
     "Adding an hour crosses midnight. The ISO result is 2026-06-02T00:30:00.000Z. GetUTCDate reads the day of the month, here 2. GetUTCDay instead gives the weekday number."],
    ["How many milliseconds are in two seconds?", "2000", "120", "2", "Multiply seconds by 1000."],
    "Schedule work without blocking",
    ["SetTimeout schedules a callback after a minimum delay. The current code finishes first. In this lab use <code>await new Promise(resolve =&gt; setTimeout(resolve, 100));</code> to keep the exercise alive while waiting 100 milliseconds.",
     "SetInterval repeats until clearInterval receives its handle. A busy browser can delay callbacks, so compute remaining time from a deadline and Date.now(). For display, Intl.DateTimeFormat lets you choose a locale and time zone."],
    "Numeric month arguments in new Date(year, month, day) count January as 0. ISO date strings write January as 01.",
    ["Advance the instant by two seconds and print the ISO result.", 'const start = new Date("2026-01-01T00:00:00Z");\nconsole.log(start.toISOString());', "2026-01-01T00:00:02.000Z", 'const start = new Date("2026-01-01T00:00:00Z");\nconsole.log(new Date(start.getTime() + 2000).toISOString());'],
    ["What does Z at the end of this ISO timestamp indicate?", "UTC", "The computer’s current zone", "An invalid time", "The Z suffix represents a zero UTC offset."],
    ["Which schedules a single callback after a delay?", "setTimeout", "setInterval", "getTime", "SetTimeout schedules once. SetInterval repeats."]);

  add("js", "Sets, maps & iteration", "Count distinct products and tally sales using keyed collections.",
    "A shopping basket contains apple, pear, apple. The menu needs two distinct names while the receipt needs a quantity for each. Pick a collection for each question.",
    `const sales = ["apple", "pear", "apple"];
const names = new Set(sales);
const counts = new Map();
for (const fruit of sales) {
  counts.set(fruit, (counts.get(fruit) ?? 0) + 1);
}
console.log(names.size, counts.get("apple"));`,
    ["A Set stores each distinct value once. Add the same string twice and size stays the same. Has checks membership and delete removes one value.",
     "A Map links keys to values. The first get for apple returns undefined. The ?? operator supplies 0 for null or undefined, so set stores 1. On the next apple, get returns 1 and the new count becomes 2."],
    ["What is counts.size after all sales?", "2", "3", "1", "There are two keys regardless of their quantities."],
    "Iterate through key and value pairs",
    ["A for...of loop over a Map receives pairs. Use <code>for (const [name, qty] of counts)</code> to unpack them. Map and Set preserve insertion order. Convert a Set to an array with [...names] before using array methods.",
     "Map can even use an object as a key. Two separately created objects remain distinct even if their fields match. For product records, a stable product id is often a better key than an object."],
    "Map entries are managed by set and get. Writing counts.apple creates an ordinary property outside the map’s entries.",
    ["Remove repeated fruit names and print them in the original order separated by a comma and space.", 'const fruits = ["pear", "apple", "pear", "plum"];\nconsole.log(fruits.join(", "));', "pear, apple, plum", 'const fruits = ["pear", "apple", "pear", "plum"];\nconsole.log([...new Set(fruits)].join(", "));'],
    ["How do you check whether a Set named names contains pear?", 'names.has("pear")', 'names.get("pear")', 'names.length("pear")', "Has returns a boolean membership result."],
    ["Which collection stores one current quantity per product key?", "Map", "Set of product names", "A single boolean", "Map associates each key with a value."]);

  add("js", "Regular expressions & validation", "Read a text pattern and validate an entire product code.",
    "A shelf label must contain two uppercase letters, a hyphen and three digits. Examples include AP-002 and PE-130. A regular expression describes which characters may occur and how often.",
    `const code = /^[A-Z]{2}-[0-9]{3}$/;
console.log(code.test("AP-002"));
console.log(code.test("AP-2"));`,
    ["The slashes delimit the expression. The caret anchors the beginning. [A-Z] accepts one uppercase English letter and {2} asks for exactly two. The hyphen outside a character class is literal.",
     "Three digits must follow the hyphen. The dollar sign anchors the end. Test returns true then false because the second label has only one digit."],
    ["Would XX-1234 pass?", "No", "Yes", "Only on weekends", "The fourth digit prevents the end anchor from matching after three digits."],
    "Read flags, groups and replacements",
    ["The i flag allows case-insensitive matching. A plus means one or more occurrences, a star means zero or more and a question mark can make the preceding part optional. Parentheses group parts together.",
     "Use <code>'AP-002'.match(/^([A-Z]+)-([0-9]+)$/)</code> to capture the letters and digits. Check for null before reading groups 1 and 2. The g flag is useful for replacing every occurrence, for example removing all spaces with replace(/ /g, '')."],
    "A global expression used repeatedly with test remembers a search position. Omit g for a simple yes-or-no check on each label.",
    ["Accept exactly two uppercase letters followed by two digits. Reject any extra prefix.", 'const valid = /[A-Z]/;\nconsole.log(valid.test("AP12"), valid.test("xAP12"));', "true false", 'const valid = /^[A-Z]{2}[0-9]{2}$/;\nconsole.log(valid.test("AP12"), valid.test("xAP12"));'],
    ["Which quantifier requires exactly four characters of the preceding kind?", "{4}", "+", "*", "Braces with one number specify an exact count."],
    ["Which expression accepts only a complete sequence of one or more digits?", "/^[0-9]+$/", "/[0-9]/", "/^[A-Z]+$/", "Both anchors and the plus enforce a nonempty string of digits."]);

  // Python exercises in the OOP course use the same local Python runner.
  const pyClass = (...args) => {
    args[9].push("python");
    add("oop", ...args);
  };
  pyClass("Python magic methods: str, repr & len", "Give an object useful representations for customers and developers.",
    "Printing an unfamiliar object often gives little information about its contents. Python special methods let a class participate in built-in operations. This workshop uses Python: def defines a method, self receives the instance and indentation groups its lines.",
    `class Basket:
    def __init__(self, n):
        self.n = n
    def __str__(self):
        return f"{self.n} apples"
    def __repr__(self):
        return f"Basket({self.n})"
    def __len__(self):
        return self.n

b = Basket(2)
print(b, repr(b), len(b))`,
    ["Creating Basket(2) stores 2 in self.n. Print uses the friendly string returned by __str__. Repr uses __repr__, which often gives a precise description that helps someone debugging.",
     "Len calls __len__ to obtain a nonnegative integer. The output is 2 apples Basket(2) 2. There is no need to invoke the double-underscore methods directly."],
    ["What does len(Basket(5)) return?", "5", "Basket(5)", "5 apples", "The length method returns the integer n."],
    "Make a helpful representation",
    ["For a container, length should count the items it contains. With __len__ and no __bool__, an empty basket is also false in a condition. Only define operations that make sense for the class.",
     "For a developer representation include fields that distinguish objects. For a public label, choose clear words and handle the singular separately if needed."],
    "A __str__ method must return a string. Printing from inside the method leaves the caller with None.",
    ["Make printing a crate show Crate: 4. Use its stored size.", 'class Crate:\n    def __init__(self, size):\n        self.size = size\n\nprint(Crate(4))', "Crate: 4", 'class Crate:\n    def __init__(self, size):\n        self.size = size\n    def __str__(self):\n        return f"Crate: {self.size}"\n\nprint(Crate(4))'],
    ["Which method supplies a human-readable string?", "__str__", "__len__", "__init__", "Str requests the friendly string representation."],
    ["What should __len__ return?", "A nonnegative integer", "An item label", "A list", "Len reports a count."]);

  pyClass("Equality, ordering & membership", "Define when two products compare equal and how a collection recognizes them.",
    "Two separate deliveries can contain the same product. A product code identifies the variety, even if two Python objects were created at different times.",
    `class Fruit:
    def __init__(self, code):
        self.code = code
    def __eq__(self, other):
        if not isinstance(other, Fruit):
            return NotImplemented
        return self.code == other.code

a = Fruit("AP")
b = Fruit("AP")
print(a == b, a is b, b in [a])`,
    ["The == operator asks whether the objects are equal according to their comparison rule. The is operator asks whether both names identify the exact same instance. These objects share a code but have separate identities.",
     "List membership tests identity or equality against its elements. Here b is equal to a, so the three results are True, False and True."],
    ["If b has code PE instead, what does a == b return?", "False", "True", "AP", "The codes differ."],
    "Choose a meaningful order",
    ["Define __lt__ to express less-than comparisons, or sort with an explicit key such as <code>sorted(fruit, key=lambda f: f.code)</code>. A key is useful when one report sorts by name and another by price.",
     "A collection can implement __contains__ to control membership. For a shelf of codes it might return <code>code in self.codes</code>. Choose a clear meaning for membership and document it."],
    "An object with custom equality may be unhashable. Avoid mutable equality fields as dictionary keys; a stable string code is simpler.",
    ["Complete the shelf membership method so AP is present and PE is absent.", 'class Shelf:\n    def __contains__(self, code):\n        return False\n\ns = Shelf()\nprint("AP" in s, "PE" in s)', "True False", 'class Shelf:\n    def __contains__(self, code):\n        return code in ["AP", "PL"]\n\ns = Shelf()\nprint("AP" in s, "PE" in s)'],
    ["Which Python operator tests identity?", "is", "==", "in", "Is compares identity even when values compare equal."],
    ["Which special method defines the less-than operation?", "__lt__", "__eq__", "__len__", "Lt stands for less than."]);

  pyClass("Instance, class & static methods", "Choose a method based on whether it needs one instance, a class or neither.",
    "A product has a price. The shop also needs a convenient way to create a free sample and a general test for acceptable prices. These operations need different information.",
    `class Product:
    def __init__(self, price):
        self.price = price
    def pair(self):
        return self.price * 2
    @classmethod
    def sample(cls):
        return cls(0)
    @staticmethod
    def valid(price):
        return price >= 0

print(Product(3).pair(), Product.sample().price, Product.valid(-1))`,
    ["Pair receives one instance and reads its price. Sample receives the class as cls. The expression cls(0) creates a new instance priced at zero.",
     "Valid needs only the argument supplied by its caller. Staticmethod prevents an automatic self or cls argument. The output is 6 0 False."],
    ["Which operation needs one particular product’s price?", "pair", "sample", "valid", "Pair reads self.price."],
    "Use class-aware creation",
    ["If a subclass inherits sample and uses the same constructor signature, cls will be that subclass when called through it. Writing Product(0) instead would always build a base Product.",
     "A helper unrelated to the class can also live as a plain module function. Group a static method with a class when readers naturally look there for the rule."],
    "The @ line belongs directly above the method it modifies. A class method still needs a first parameter to receive the class.",
    ["Add an empty class method that creates a box with size 0.", "class Box:\n    def __init__(self, size):\n        self.size = size\n\nprint(Box.empty().size)", "0", "class Box:\n    def __init__(self, size):\n        self.size = size\n    @classmethod\n    def empty(cls):\n        return cls(0)\n\nprint(Box.empty().size)"],
    ["Which decorator supplies the class as the first argument?", "@classmethod", "@staticmethod", "@property", "The class method receives cls."],
    ["Which method type receives neither self nor cls automatically?", "Static method", "Instance method", "Class method", "A static method receives only explicit arguments."]);

  pyClass("Inner classes & callable objects", "Organize a related type inside a class and give an object a call operation.",
    "The market wants reusable discount rules. Each rule remembers an amount to subtract. Keeping the rule type under a pricing class gives it a descriptive path.",
    `class Pricing:
    class Discount:
        def __init__(self, amount):
            self.amount = amount
        def __call__(self, price):
            return max(0, price - self.amount)

coupon = Pricing.Discount(2)
print(coupon(7), coupon(1))`,
    ["Pricing.Discount looks up the nested class. Calling it with 2 builds a discount object. The inner class has its own self and does not automatically receive an instance of Pricing.",
     "The next pair of parentheses calls the object’s __call__ method. Seven minus two gives five. One minus two would be negative, so max returns zero."],
    ["What is coupon(2)?", "0", "2", "-2", "Subtracting the coupon leaves exactly zero."],
    "Choose a function or an object",
    ["For a fixed calculation a plain function may be enough. A callable object can keep configuration or count uses between calls. Create separate instances for rules with different amounts.",
     "Nesting gives the class a place in a namespace. If several unrelated parts of an application share the type, placing it at the top of a module can make imports simpler."],
    "An inner class is still a class. Construct an instance before expecting its instance methods to have state.",
    ["Implement a callable multiplier. One instance should multiply any supplied quantity by 3.", "class Pack:\n    def __init__(self, n):\n        self.n = n\n\ntriple = Pack(3)\nprint(triple(2), triple(4))", "6 12", "class Pack:\n    def __init__(self, n):\n        self.n = n\n    def __call__(self, qty):\n        return self.n * qty\n\ntriple = Pack(3)\nprint(triple(2), triple(4))"],
    ["Which method lets an instance behave like a function?", "__call__", "__str__", "__init__", "Parentheses on the instance invoke __call__."],
    ["How is an inner class called Discount accessed on Pricing?", "Pricing.Discount", "Pricing + Discount", "Discount.Pricing", "The nested type is an attribute of the outer class."]);
  const python = (...args) => add("python", ...args);
  python("Flexible arguments: *args & **kwargs", "Accept several quantities and named options in one function.",
    "One customer buys a single bag and another buys four. You can collect any number of positional arguments without adding another parameter for each bag.",
    `def receipt(owner, *bags, **options):
    fee = options.get("fee", 0)
    print(owner, sum(bags) + fee)

receipt("Maya", 2, 3, fee=1)
receipt("Leo", 4)`,
    ["The first positional argument fills owner. The extra positional arguments form a tuple named bags. Extra keyword arguments form a dictionary named options. For Maya the tuple is (2, 3) and the dictionary is {'fee': 1}.",
     "The first total is 6. Leo has a single bag and no fee, so get supplies 0 and his total is 4. With no bags the tuple is empty and sum starts at zero."],
    ["What type is options?", "dict", "tuple", "str", "The double star collects keyword arguments in a dictionary."],
    "Unpack values at the call site",
    ["At a call, a star does the reverse. Given <code>amounts = [2, 3]</code>, calling <code>receipt('Maya', *amounts)</code> passes 2 and 3 separately. A dictionary such as {'fee': 1} can supply named arguments through **.",
     "If fee is the only permitted option, prefer an explicit named parameter. It is easier to discover and Python can report misspellings instead of quietly accepting them."],
    "Passing the same parameter both positionally and by name causes a TypeError. Check which slots have already been filled.",
    ["Collect the extra bag quantities and print their sum. The function should also work with no quantities.", "def total(*bags):\n    return 0\n\nprint(total(2, 4, 1), total())", "7 0", "def total(*bags):\n    return sum(bags)\n\nprint(total(2, 4, 1), total())"],
    ["What does *bags collect in a function definition?", "Extra positional arguments", "Only strings", "Keyword names", "A single star gathers extra positional values into a tuple."],
    ["How do you pass a list of quantities as separate positional arguments?", "total(*amounts)", "total(**amounts)", "total('amounts')", "A star at the call site unpacks the iterable."]);

  python("Recursion & the call stack", "Break a calculation into smaller calls and identify the stopping condition.",
    "Imagine three nested boxes. The outer layer has three apples, the next has two, and the innermost has one. Each layer contributes its own apples plus everything inside.",
    `def count(n):
    if n == 0:
        return 0
    return n + count(n - 1)

print(count(3))`,
    ["The base case count(0) returns without calling itself. For a positive integer, n - 1 moves one step closer to zero. The pending calculations are 3 + count(2), then 2 + count(1), then 1 + count(0).",
     "The call stack remembers those unfinished additions. When zero returns, the additions finish in reverse order: 1, then 3, then 6. Draw a separate line for each call so you can see its own n."],
    ["What does count(4) return?", "10", "7", "4", "It adds 4 to count(3), which is 6."],
    "Recognize when a loop is simpler",
    ["For a straight sum, <code>sum(range(1, n + 1))</code> avoids building a long chain of calls. Recursion is useful for nested structures such as folders where each child folder has the same shape as its parent.",
     "Test the smallest input, one level and several levels. Decide what negative input means before recursing. In this example reject it, because subtracting one from a negative integer moves away from zero."],
    "A missing base case or a recursive call with an unchanged argument can exhaust the call stack. Trace a small input before running.",
    ["Write a recursive function that counts two apples per layer. Return zero for no layers.", "def apples(n):\n    if n == 0:\n        return 0\n    return 2\n\nprint(apples(3))", "6", "def apples(n):\n    if n == 0:\n        return 0\n    return 2 + apples(n - 1)\n\nprint(apples(3))"],
    ["What is the purpose of a base case?", "End the recursive chain", "Repeat the same call", "Import a module", "The base case supplies an answer without another recursive call."],
    ["Which call moves a positive n toward a base case of zero?", "count(n - 1)", "count(n + 1)", "count(n)", "Subtracting one reduces the remaining work."]);

  python("Decorators & function wrappers", "Add a receipt message around a function without changing its calculation.",
    "Two checkout functions need the same introductory message. A decorator accepts a function and supplies a replacement. The replacement can call the original and add behaviour before or after it.",
    `def announce(fn):
    def wrapper(qty):
        print("Calculating")
        return fn(qty)
    return wrapper

@announce
def cost(qty):
    return qty * 2

print(cost(3))`,
    ["The @announce line has the effect of <code>cost = announce(cost)</code> after defining cost. Announce receives the original function and returns wrapper without calling it.",
     "Calling cost(3) now calls wrapper(3). It prints Calculating, calls the original function and returns 6. The outer print then displays 6. The wrapper keeps access to fn through a closure."],
    ["What happens if wrapper calls fn(qty) but omits return?", "The caller gets None", "The caller gets 6", "The decorator runs twice", "A function that reaches its end without returning a value yields None."],
    "Preserve the original interface",
    ["A general wrapper can receive <code>*args, **kwargs</code> and forward them with <code>return fn(*args, **kwargs)</code>. This lets functions with different arguments use the same decorator.",
     "On desktop Python, <code>from functools import wraps</code> lets you place @wraps(fn) above wrapper to preserve the original name and documentation. Check both the result and any side effects when testing a decorated function."],
    "Return wrapper itself from the decorator. Returning wrapper() runs the wrapper while the function is being decorated.",
    ["Make a decorator that adds a $1 fee to a cost calculation. Keep the original cost function unchanged.", "def fee(fn):\n    return fn\n\n@fee\ndef cost(qty):\n    return qty * 2\n\nprint(cost(3))", "7", "def fee(fn):\n    def wrapper(qty):\n        return fn(qty) + 1\n    return wrapper\n\n@fee\ndef cost(qty):\n    return qty * 2\n\nprint(cost(3))"],
    ["What does a function decorator receive here?", "The original function", "Its printed result", "Only a quantity", "The decorator receives the function when it is defined."],
    ["Which statement returns a wrapper for later use?", "return wrapper", "return wrapper()", "print(wrapper())", "Omitting parentheses hands back the function itself."]);

  python("Set operations & membership tests", "Compare stock across two stalls and find missing products.",
    "The east stall stocks apples and pears. The west stall stocks pears and plums. To plan deliveries, answer three questions: which fruit can we buy anywhere, which is at both stalls, and which is missing in the west?",
    `east = {"apple", "pear"}
west = {"pear", "plum"}
print(sorted(east | west))
print(sorted(east & west))
print(sorted(east - west))`,
    ["Union, written |, includes every distinct value from either set. Intersection, written &amp;, includes values present in both. Difference, written minus, starts with the left set and removes anything on the right.",
     "The reports contain apple, pear and plum; then pear; then apple. Sorting before printing gives a repeatable order. Sets themselves do not offer a stable position for each item."],
    ["What is the only item in west - east?", "plum", "apple", "pear", "Plum is present in west and absent in east."],
    "Test a whole shopping list",
    ["Use <code>'apple' in east</code> to check one fruit and <code>wanted.issubset(east)</code> to check every requested fruit. Symmetric difference, written ^, keeps values present on exactly one side.",
     "Use set() for an empty set. The literal {} creates a dictionary. A frozenset is an immutable set; it can represent a fixed combination of items used as a dictionary key."],
    "Sets remove duplicates. Keep a list or a dictionary of counts when two apples should count as two units.",
    ["Print the missing fruit names in alphabetical order using a set difference.", 'wanted = {"apple", "pear", "plum"}\nstock = {"pear"}\nprint(sorted(stock))', "['apple', 'plum']", 'wanted = {"apple", "pear", "plum"}\nstock = {"pear"}\nprint(sorted(wanted - stock))'],
    ["Which operator finds common items?", "&amp;", "|", "-", "Intersection keeps only the items on both sides."],
    ["Which expression creates an empty Python set?", "set()", "{}", "[]", "Empty braces create a dictionary and square brackets create a list."]);
})();
