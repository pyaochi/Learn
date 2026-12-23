(() => {
  const add = ZTC.workshop;
  add("html", "Files, paths & site navigation", "Connect pages in different folders and link to a precise spot on a page.",
    "You saved a home page as <code>index.html</code>. Beside it sits a folder called <code>shop</code> containing <code>fruit.html</code> and <code>hours.html</code>. A shopper reading fruit.html wants to see Saturday hours or return home. Picture yourself standing inside the shop folder.",
    `<nav aria-label="Shop">
  <a href="../index.html">Home</a>
  <a href="hours.html#sat">Saturday hours</a>
</nav>
<main>
  <h1>Fruit</h1>
  <a href="#prices">See prices</a>
  <h2 id="prices">Prices</h2>
  <p>Two apples cost $3.</p>
</main>`,
    ["<code>../</code> moves up one folder. From there, the browser looks for index.html. Without that step it would look inside shop. A plain filename such as hours.html stays in the current folder.",
     "The part after <code>#</code> is a fragment. Once hours.html loads, the browser seeks an element with <code>id=\"sat\"</code>. A fragment alone stays on the current page. The preview is small enough that a jump can be hard to see."],
    ["From shop/fruit.html, where does ../logo.svg lead?", "logo.svg beside index.html", "shop/logo.svg", "A section called logo", "One ../ returns to the folder containing shop."],
    "Publish without breaking links",
    ["A path starting with <code>/</code> starts at the website root. If the whole stand moves under /market/, a root path like /shop/fruit.html may point outside it. Relative paths keep working when the folders move together.",
     "To practise outside the preview, create those three files with a text editor, save them as plain text and open index.html. Link to shop/fruit.html there. Test the full round trip with Tab and Enter. Check spelling and capital letters if a link fails."],
    "Use a unique id for each destination. If two headings share one id, the first can capture both links.",
    ["Add a link labelled Pickup times before the heading. Connect it to the heading with the id pickup.", "<h2>Saturday</h2>\n<p>9 to 12</p>", null, '<a href="#pickup">Pickup times</a>\n<h2 id="pickup">Saturday</h2>\n<p>9 to 12</p>'],
    ["What does #prices identify?", "A location in the current document", "A folder", "A CSS file", "The fragment points to an element by id."],
    ["From shop/list.html, link to shop/pay.html.", 'href="pay.html"', 'href="../pay.html"', 'href="#pay.html"', "The two files are siblings, so the filename alone is enough."]);

  add("html", "Accessible controls & keyboard use", "Choose controls by their purpose and provide names and instructions that work without sight.",
    "A customer cannot use a mouse. They want to jump past a long menu, open delivery details and choose a quantity. Try following the path using Tab to move forward and Shift+Tab to move back.",
    `<a href="#order">Skip to order</a>
<nav><a href="#delivery">Delivery</a></nav>
<main id="order">
  <h1>Order fruit</h1>
  <label for="qty">Apples</label>
  <input id="qty" type="number" min="1"
         aria-describedby="hint">
  <p id="hint">Enter a number from 1 to 10.</p>
  <details id="delivery">
    <summary>Delivery times</summary>
    <p>Saturdays before noon.</p>
  </details>
</main>`.replace('min="1"', 'min="1" max="10"'),
    ["A link moves you somewhere. A button performs an action. The browser already knows how to focus these controls and activate them from the keyboard. A plain div with a click handler lacks these built-in behaviours.",
     "The label supplies the field’s name. The description refers to a separate instruction by id. Notice how the instruction stays visible after typing. The summary toggles the delivery panel without JavaScript."],
    ["Which element lets a shopper expand extra information?", "summary inside details", "A paragraph", "A label alone", "The summary is the keyboard-operable control for details."],
    "Test the path through a page",
    ["Click inside the preview and put the mouse aside. Can you see where focus is? Can you reach every control once, in reading order? Enter follows links. Space activates a focused button. Check the reverse direction too.",
     "An icon-only button needs a name. Visible text such as Remove apple is usually clearest. When a design only permits an icon, use <code>aria-label=\"Remove apple\"</code>. Keep the action specific when several similar controls appear."],
    "A placeholder disappears as soon as you type. Keep a visible label, and avoid positive tabindex values that reorder the page for keyboard users.",
    ["Replace the two paragraphs with a keyboard-operable disclosure. Test opening and closing it with the keyboard.", "<p>Where do I collect?</p>\n<p>Gate 2</p>", null, "<details>\n  <summary>Where do I collect?</summary>\n  <p>Gate 2</p>\n</details>"],
    ["Which choice suits a link to another page?", "An anchor with href", "A div", "An input", "A real link has navigation semantics and supports keyboard activation."],
    ["Which attribute associates an input with a separate hint?", "aria-describedby", "placeholder", "name", "aria-describedby refers to the id of the explanatory text."]);

  add("html", "Form data & validation", "Trace how a browser turns controls into named values and checks an order.",
    "A form looks complete but the shop receives no quantity. To find out why, imagine writing the order on paper. Each value needs a heading so the person reading it knows what it means.",
    `<form method="get" action="/orders">
  <label for="amount">Number of apples</label>
  <input id="amount" name="qty" type="number"
         min="1" max="12" step="1" required>
  <fieldset>
    <legend>Collection</legend>
    <label><input type="radio" name="day"
      value="sat" required> Saturday</label>
    <label><input type="radio" name="day"
      value="sun"> Sunday</label>
  </fieldset>
  <button>Review order</button>
</form>`,
    ["The id connects the label. The name becomes the data key. Type 2 and pick Saturday: a GET request would include <code>?qty=2&amp;day=sat</code>. The label says Saturday, but the value sent is sat.",
     "Both radio buttons use the same name, so choosing one clears the other. The fieldset groups related controls, and the legend names the group. A checkbox allows independent choices. An unchecked checkbox usually contributes no entry."],
    ["An input has id quantity and name qty. Which key is sent?", "qty", "quantity", "Both", "The browser serializes the name and current value."],
    "Choose a method and check boundaries",
    ["GET is useful for a search you might bookmark. POST places data in the request body and is commonly used to create an order. Use HTTPS for privacy in transit. A server must process the request; HTML alone cannot store orders.",
     "Try empty, 0, 1, 12, 13 and 2.5. Required covers empty; min and max include their endpoints; step controls increments. Browser checks help people correct mistakes. The server must check again because it may receive requests from other clients."],
    "Disabled controls are omitted from form data. The workbook preview also blocks actual form submissions. Use it to practise controls; no order will be placed.",
    ["Give the field a name and accept only even quantities from 2 to 10. Make it required. Try the number arrows.", '<label>Apples <input type="number"></label>', null, '<label>Apples <input type="number" name="qty" min="2" max="10" step="2" required></label>'],
    ["Which input passes min=2, max=10 and step=2?", "8", "3", "12", "Starting at 2, the allowed values are 2, 4, 6, 8 and 10."],
    ["How do you make three radio buttons mutually exclusive in one form?", "Give them the same name", "Give them the same id", "Add a placeholder", "A shared name forms one choice group. Each id should remain unique."]);

  add("html", "Responsive images, audio & video", "Select appropriate media, reserve space and include alternatives.",
    "A phone user wants a small photo. A large display can show more detail. Sending every visitor the largest file wastes data. HTML can describe the available choices and let the browser decide.",
    `<figure>
  <img src="basket-480.jpg"
       srcset="basket-480.jpg 480w, basket-960.jpg 960w"
       sizes="(max-width: 600px) 90vw, 480px"
       width="480" height="320" loading="lazy"
       alt="Two red apples in a wicker basket">
  <figcaption>Saturday picking, 8 am</figcaption>
</figure>`,
    ["The example filenames stand for two real photos you would supply. The w values describe actual pixel widths. Sizes estimates the width the photo will occupy. At a viewport width of 400 pixels, 90vw is 360 CSS pixels.",
     "On a screen using two device pixels per CSS pixel, 360 × 2 suggests about 720 pixels of detail. The browser may choose the 960w version. Width and height establish a ratio so other text has room before the photo arrives."],
    ["What does 480w describe?", "The source image’s actual pixel width", "A download limit", "The screen height", "A width descriptor describes the file, while sizes describes its intended display slot."],
    "Include people who cannot hear or see the media",
    ["For a short recording use <code>&lt;audio controls src=\"tour.mp3\"&gt;&lt;/audio&gt;</code> and provide a transcript. For video, put a <code>&lt;track kind=\"captions\" src=\"tour.vtt\" srclang=\"en\" label=\"English\"&gt;</code> inside the video element with controls. A WebVTT file pairs text with times.",
     "Use alt text for the information the picture conveys. Use empty alt for decoration. A figcaption can add context such as the date. To save bandwidth, lazy-load photos further down the page and let the first important image load normally."],
    "A caption under a video cannot replace synchronized captions that identify speech and important sounds.",
    ["Wrap the supplied illustration in a figure. Add meaningful alt text, its 520 by 400 dimensions, and a caption with the pickup day.", '<img src="assets/apple-basket.svg" style="max-width:100%;height:auto">', null, '<figure>\n  <img src="assets/apple-basket.svg" width="520" height="400" style="max-width:100%;height:auto" alt="Two apples in a basket">\n  <figcaption>Collect on Saturday</figcaption>\n</figure>'],
    ["What should the alt text of a purely decorative flourish be?", 'alt=""', 'alt="image"', "Omit alt", "Empty alt marks an image as decorative for assistive technology."],
    ["Which element provides timed captions inside video?", "&lt;track&gt;", "&lt;figure&gt;", "&lt;source&gt;", "A captions track supplies timed text for the video."]);

  add("html", "Project: a searchable market guide", "Plan, build and audit a page with metadata, landmarks and native search controls.",
    "A visitor searching for weekend markets needs three things: a useful browser tab title, a way to find produce and clear opening times. Sketch these in reading order before deciding on tags.",
    `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Saturday produce | Orchard Market</title>
  <meta name="description" content="Find local fruit and pickup times.">
</head>
<body>
  <main>
    <h1>Saturday produce</h1>
    <form role="search" action="/find">
      <label for="fruit">Find fruit</label>
      <input id="fruit" name="q" type="search" list="stock">
      <datalist id="stock"><option value="Apple"><option value="Pear"></datalist>
      <button>Search</button>
    </form>
    <h2>Collection</h2>
    <p>Doors open at <time datetime="09:00">9 am</time>.</p>
  </main>
</body>
</html>`,
    ["The title distinguishes this tab from other pages. The description is a possible search result snippet. The h1 gives the visible page topic. Lang helps a screen reader pronounce words in the appropriate language.",
     "The input’s list points to the datalist id. Try typing A. Suggestions help visitors spell names but allow other entries. A real results page requires an implementation of /find; here we only build the interface."],
    ["Can someone type Plum if it is absent from the datalist?", "Yes", "No", "Only on desktop", "A datalist suggests values. A select constrains the choices."],
    "Run a pre-publication review",
    ["Read only the headings. Do they outline the information? Navigate by keyboard, click every label and check every local link. Then zoom to 200% and see whether any content becomes unreachable.",
     "Inspect the page in browser developer tools. The Elements view shows the tree the browser constructed. Compare it with your source: browsers can repair invalid nesting, for example closing a paragraph before a heading. Correct the source even if the result looks plausible."],
    "The viewport tag should allow zoom. Disabling zoom makes small text difficult to read.",
    ["Build a collection guide. Add a specific title, a labelled dropdown for two pickup sites and a machine-readable closing time. Check the keyboard path.", '<!doctype html>\n<html lang="en">\n<head><title>Page</title></head>\n<body><main><h1>Collection</h1></main></body>\n</html>', null,
      `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>Collection | Orchard Market</title></head>
<body><main>
  <h1>Collection</h1>
  <label for="site">Pickup site</label>
  <select id="site" name="site">
    <option>Gate 1</option><option>Gate 2</option>
  </select>
  <p>Closes at <time datetime="17:00">5 pm</time>.</p>
</main></body>
</html>`],
    ["Which element limits pickup sites to supplied options?", "select", "datalist", "textarea", "A select offers a defined set of choices."],
    ["Where should a page description for search engines go?", "A meta element in head", "An input placeholder", "The first link", "Document metadata belongs in the head."]);

  const card = '<article><h2>Apples</h2><p>Two for $3</p><button>Choose apples</button></article>';
  add("css", "The cascade, inheritance & custom properties", "Trace a computed style back to its source and create reusable theme values.",
    "The shop has twenty cards. Changing the ink colour in twenty places invites mistakes. Store it under a name and give each card the chance to override it.",
    `:root { --ink: darkgreen; }
body { color: var(--ink); }
article { --ink: maroon; }
h2 { color: var(--ink); }
button { color: inherit; }`,
    ["The root element supplies the default. Body resolves its own colour to darkgreen. Article inherits that computed colour and sets its own custom property. These are separate values.",
     "The heading asks for --ink where it lives, so it becomes maroon. The paragraph simply inherits darkgreen. Button explicitly inherits its parent’s colour, overriding the browser’s usual button colour."],
    ["What colour does the paragraph inherit here?", "Dark green", "Maroon", "Transparent", "Article changed a variable, but never recalculated its own color."],
    "Find the winning rule",
    ["Inspect the heading in developer tools. In Styles, crossed-out declarations lost the cascade. Computed shows the final value. Compare importance, origin and cascade layer before comparing selector specificity and source order. A declaration on a child beats an inherited value.",
     "Use <code>var(--notice, navy)</code> to supply a fallback if the property is absent. Put shared defaults on :root and local differences on components. Borders and margins do not normally inherit."],
    "A defined --ink value of 12px is unusable as a colour. The var fallback will not rescue a value that becomes invalid only after substitution.",
    ["Set --ink on article, then use it for both the heading and button text. Change the variable once to verify that both update.", "article { --ink: teal; }", card, "article { --ink: maroon; }\nh2, button { color: var(--ink); }"],
    ["Where should a variable shared across the whole page usually be defined?", ":root", "Only the last paragraph", "Inside a comment", "Descendants inherit ordinary custom properties from the root."],
    ["With no --price defined, what does color: var(--price, purple) use?", "purple", "black in all cases", "The word price", "The second argument is the fallback."]);

  add("css", "Positioning, stacking & overflow", "Anchor a badge to a card and predict how it affects surrounding content.",
    "A sale badge should sit inside the top corner of the apple card even as the card moves. First identify the box the badge should measure from.",
    `article {
  position: relative;
  margin: 24px;
  padding: 36px 16px 12px;
  border: 1px solid;
}
strong {
  position: absolute;
  top: 8px; right: 8px;
  background: gold;
}`,
    ["Relative positioning leaves the card in normal flow and establishes a reference for the absolutely positioned child. Top and right measure inward from that reference box.",
     "The badge leaves normal flow, so siblings reserve no space for it. The card’s top padding creates space deliberately. Remove that padding and try a long heading to understand overlap."],
    ["What happens to the badge’s old space when it becomes absolute?", "Other content can occupy it", "An empty line remains", "It becomes a margin", "An absolute box does not reserve normal layout space."],
    "Choose scrolling and layering deliberately",
    ["Fixed positioning usually measures from the viewport. Sticky starts in the flow and follows a scroll boundary once an inset such as top: 0 is reached. Check ancestors with overflow if a sticky heading seems trapped.",
     "When boxes overlap, z-index can change their order. A positioned element with a numeric z-index creates a stacking context: its children are ordered inside that group. A child with a huge number may still sit below a neighbouring group."],
    "Overflow hidden can clip a badge, text or a focus outline. Try wrapping text or using overflow: auto when visitors need to reach the extra content.",
    ["Pin Sale 10px from the top left of the bordered card. Reserve space so the title stays readable.", "article { margin: 24px; border: 1px solid; }\nstrong { background: gold; }", "<article><strong>Sale</strong><h2>Apple box</h2></article>", "article { position: relative; margin: 24px; border: 1px solid; padding: 32px 12px 0; }\nstrong { position: absolute; top: 10px; left: 10px; background: gold; }"],
    ["Which property makes an ordinary card a reference for its absolute badge?", "position: relative", "text-align: right", "margin: auto", "A positioned parent establishes the containing block in this example."],
    ["A sticky header should stop at the top. What inset is missing?", "top: 0", "gap: 0", "padding: auto", "Sticky needs an inset along the scrolling axis."]);

  add("css", "Fluid sizing & intrinsic layouts", "Make a layout adapt to the space it has, including long text and narrow containers.",
    "A market card appears full width on a phone and inside a narrow column on a desktop. The window width alone does not tell you how much room the card has.",
    `body { margin: 0; }
article {
  width: min(90%, 36rem);
  margin-inline: auto;
  overflow-wrap: anywhere;
}
h2 { font-size: clamp(1.25rem, 1rem + 2vw, 2rem); }`,
    ["Min picks the smaller candidate. At 16px per rem, 36rem is 576px. If the parent is 400px wide, 90% is 360px, which wins. In a 1000px parent the cap wins. Auto inline margins split the spare space.",
     "Clamp takes a minimum, preference and maximum. At a 400px viewport, 2vw is 8px. Add 16px to get 24px, between the 20px floor and 32px ceiling."],
    ["At a 1000px parent and 16px root, how wide is the article?", "576px", "900px", "1000px", "The smaller of 900px and 576px wins."],
    "Make a grid respond to its container",
    ["Try <code>grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr))</code>. Read inside out: the minimum is at most the available width, each track can grow, and the grid fits as many tracks as it can.",
     "Use <code>min-width: 0</code> on a flex or grid item that refuses to shrink and allow long words to wrap. For photos, max-width: 100% and height: auto shrink the image while preserving its ratio."],
    "A fixed height can cut off translations or enlarged text. Prefer a minimum height when content may grow.",
    ["Centre the card, cap it at 28rem and leave 10% free on small screens. Keep heading text between 1.2rem and 2rem.", "article { border: 1px solid; }", card, "article { border: 1px solid; width: min(90%, 28rem); margin-inline: auto; }\nh2 { font-size: clamp(1.2rem, 1rem + 2vw, 2rem); }"],
    ["What does the third argument of clamp set?", "Upper bound", "Preferred value", "Lower bound", "The order is minimum, preferred, maximum."],
    ["Which rule preserves an image’s proportions as it shrinks?", "max-width: 100%; height: auto", "height: 10px; width: 100%", "overflow: hidden", "Automatic height follows the intrinsic ratio."]);

  add("css", "Pseudo-elements & accessible states", "Style repeated items, focus and unavailable options while keeping their meaning clear.",
    "Customers need to distinguish available items, unavailable items and the current keyboard target. A colour alone may be missed, especially outdoors.",
    `li:nth-child(even) { background: #eef4ed; }
li::marker { color: darkgreen; }
button:focus-visible {
  outline: 3px solid navy;
  outline-offset: 3px;
}
button:disabled { text-decoration: line-through; }`,
    ["A single colon here selects a condition. Even counts sibling elements from 1, so the second and fourth rows get a tint. A double colon targets a particular part, such as the list marker.",
     "Focus-visible normally appears while navigating with a keyboard. Outline does not change box dimensions. Disabled matches buttons that actually carry the disabled attribute. Styling alone cannot disable a button."],
    ["Which selector affects the list bullet?", "li::marker", "li:disabled", "li:hover", "The marker pseudo-element represents the bullet or number."],
    "Check readability and meaning",
    ["Use a contrast checker when selecting text colours. Aim for at least 4.5:1 for normal text and 3:1 for large text. Pair colour with wording or a shape. A sold-out item should say Sold out in its HTML.",
     "Generated content with ::before or ::after is useful for decorative separators. Keep prices, warnings and instructions in the document. Try the controls with a keyboard and a touch screen; hover may never happen."],
    "Removing outlines globally can leave keyboard users unable to tell which control will activate.",
    ["Style the second row using nth-child, give available buttons a visible keyboard outline, and strike through unavailable buttons.", "li { padding: 8px; }", "<ul><li><button>Buy apples</button></li><li><button disabled>Pears sold out</button></li><li><button>Buy plums</button></li></ul>", "li { padding: 8px; }\nli:nth-child(2) { background: #eee; }\nbutton:focus-visible { outline: 3px solid blue; }\nbutton:disabled { text-decoration: line-through; }"],
    ["What gives a button a real unavailable state?", "The disabled attribute", "Grey text", "A ::before icon", "Native disabled changes interaction as well as exposing the state."],
    ["Which selector styles a keyboard focus indicator?", "button:focus-visible", "button::marker", "button:visited", "Focus-visible identifies a focus state that needs a visible cue."]);

  add("css", "Project: a reusable product grid", "Combine layout, component styles, modifiers and print rules in one maintainable stylesheet.",
    "A designer asks for three product cards and a printable price list. One item is featured. Instead of styling by position, give the special item an extra class so its appearance follows it when the list changes.",
    `.products {
  display: grid; gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr));
}
.product {
  display: flex; flex-direction: column;
  border: 2px solid var(--edge, silver);
  padding: 1rem;
}
.featured { --edge: darkgreen; }
.product button { margin-top: auto; }
@media print { .product button { display: none; } }`,
    ["Grid arranges cards across the shelf. Each card becomes a separate vertical flex container. In a row of equal-height cards the shorter content leaves free vertical space. The button’s auto top margin takes that space.",
     "The ordinary border uses silver. Adding featured to one product changes its local edge variable. A print query removes controls from paper while keeping names and prices."],
    ["Which container arranges products across the shelf?", ".products", ".featured", ".product button", "Grid belongs on the parent whose direct children are the cards."],
    "Stress-test before publishing",
    ["Duplicate a card, change its heading to a long name and remove a description. Try one card, then five. Check small widths and larger font settings. An unexpected horizontal scrollbar often signals an item with a minimum width larger than its container.",
     "Use the browser’s Grid overlay to see tracks and gaps. If a rule appears to be ignored, inspect the computed display of the parent first. Check print rules in print preview on a standalone copy of the page."],
    "Avoid styling the featured item with :first-child. Sorting the list could promote the wrong fruit.",
    ["Create a wrapping grid with 12px gaps. Give every product a border and mark the featured one with a heavier border. Hide buttons in print.", ".products { display: grid; }", '<main class="products"><article class="product"><h2>Pears</h2><p>$2</p><button>Buy</button></article><article class="product featured"><h2>Orchard apples</h2><p>$3</p><button>Buy</button></article></main>', ".products { display: grid; gap: 12px; grid-template-columns: repeat(auto-fit, minmax(min(100%, 10rem), 1fr)); }\n.product { border: 1px solid; padding: 12px; }\n.featured { border: 3px solid green; }\n@media print { button { display: none; } }"],
    ["Which selector stays with a featured product after sorting?", ".featured", ":first-child", ":last-child", "The class belongs to the item wherever it moves."],
    ["How can a price list hide Buy buttons only on paper?", "@media print", "@media screen", "display: none on every button globally", "A print query scopes declarations to printed output."]);
})();
