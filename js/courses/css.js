(function () {
  const code = ZTC.code;

  ZTC_COURSES.push({
    id: "css",
    order: 2,
    title: "CSS Styling",
    shortName: "CSS",
    icon: "{ }",
    accent: "#2f6790",
    tint: "#dce9f1",
    level: "Beginner",
    kicker: "Presentation · Course 02",
    summary: "Turn plain HTML into a clear, attractive and responsive design with selectors, the box model, Flexbox and Grid.",
    description: "CSS decides how your HTML looks. Starting from a single color change, you will learn selectors, typography, spacing, Flexbox, Grid and responsive design — then style the Apple Stand page from the HTML course. Every idea is practised in a live preview.",
    outcomes: [
      "Connect CSS to HTML and read any CSS rule",
      "Target elements with classes, ids and combinators",
      "Control color, typography and spacing with confidence",
      "Build layouts with Flexbox and CSS Grid",
      "Make pages responsive and keyboard-friendly"
    ],
    lessons: [
      {
        id: "css-1",
        title: "What is CSS?",
        summary: "Meet Cascading Style Sheets: the language that paints and arranges your HTML.",
        minutes: 5,
        goal: "Write a CSS rule, attach CSS to an HTML page, and name the three parts of a rule.",
        sections: [
          {
            title: "HTML is the basket, CSS is the paint",
            blocks: [
              { p: "HTML tells the browser <em>what</em> something is. CSS — <strong>Cascading Style Sheets</strong> — tells the browser <em>how it should look</em>. If HTML is a basket holding two apples, CSS chooses the basket's color, the apple's size and how far apart they sit." },
              { p: "CSS is written as a list of <strong>rules</strong>. Each rule has a <strong>selector</strong> (who to style) and one or more <strong>declarations</strong> inside curly braces. A declaration is a <strong>property</strong>, a colon, a <strong>value</strong>, and a semicolon." },
              { code: code("h1 {", "  color: #b84a32;", "  font-size: 2.5rem;", "}"), lang: "css", caption: "One rule styling every h1 on the page" },
              { p: "Here <code>h1</code> is the selector, <code>color</code> and <code>font-size</code> are properties, and <code>#b84a32</code> and <code>2.5rem</code> are values. The semicolon ends each declaration." },
              {
                quiz: {
                  id: "css-1-m1",
                  question: "In the rule <code>p { color: navy; }</code>, what is <code>color</code>?",
                  options: ["A selector", "A property", "A value", "A class"],
                  answer: 1,
                  explain: "<code>color</code> is the property being set. <code>p</code> is the selector and <code>navy</code> is the value."
                }
              }
            ]
          },
          {
            title: "Three ways to attach CSS",
            blocks: [
              { p: "You can put CSS directly on one element with the <code>style</code> attribute, inside a <code>&lt;style&gt;</code> element in the page's head, or in a separate <code>.css</code> file linked from the head. The separate file is the usual choice because one stylesheet can style every page in a site." },
              { code: code("<!-- 1. External stylesheet (best for real sites) -->", '<link rel="stylesheet" href="css/styles.css">', "", "<!-- 2. Internal styles (handy for small demos) -->", "<style>", "  body { background-color: #fdf6e8; }", "</style>", "", '<!-- 3. Inline style (avoid unless necessary) -->', '<p style="color: #b84a32;">2 apples</p>'), lang: "html", caption: "Three places CSS can live" },
              {
                quiz: {
                  id: "css-1-m2",
                  question: "Which method is best when the same styles should apply to many pages?",
                  options: ["An external .css file linked with <code>&lt;link&gt;</code>", "Inline style attributes on every element", "A separate <code>&lt;style&gt;</code> block in each page", "Writing colors directly in the HTML tags"],
                  answer: 0,
                  explain: "An external stylesheet is downloaded once and shared by every page, which keeps styles consistent and easy to update."
                }
              }
            ]
          },
          {
            title: "Why it is called “cascading”",
            blocks: [
              { p: "When several rules style the same element, the browser follows the cascade: the most specific rule wins, and if two rules are equally specific, the one written later wins. Browser defaults sit at the bottom of the pile. That is why a later rule can safely override an earlier one." },
              { code: code("p {", "  color: #1f3a2e;", "}", "", "p {", "  color: #b84a32; /* this one wins: same selector, later in the file */", "}"), lang: "css", caption: "Later rules override earlier rules of equal specificity" },
              {
                note: {
                  kind: "info",
                  title: "Cascading is a feature",
                  html: "You can set a general style for every paragraph, then override just the special ones. Later lessons on specificity will show you how the browser decides exactly which rule wins."
                }
              }
            ]
          }
        ],
        playground: {
          mode: "css",
          title: "Your first style rule",
          task: "Change the <code>h1</code> color to <code>#b84a32</code> and give the <code>body</code> a <code>background-color</code> of <code>#fdf6e8</code>. Press <strong>Run code</strong> to see the page change.",
          html: code("<h1>My Apple Basket</h1>", "<p>There are 2 apples in the basket.</p>"),
          css: code("body {", "  font-family: sans-serif;", "}", "", "h1 {", "  color: #1f3a2e;", "}")
        },
        check: {
          question: "Which part of a CSS rule selects the elements to be styled?",
          options: ["The property", "The value", "The selector", "The semicolon"],
          answer: 2,
          explain: "The selector (for example <code>h1</code> or <code>.note</code>) chooses which elements the declarations apply to."
        }
      },

      {
        id: "css-2",
        title: "Selectors & specificity",
        summary: "Choose exactly which elements to style, and understand which rule wins when two rules disagree.",
        minutes: 7,
        goal: "Use element, class, id, grouped and descendant selectors, and predict which rule wins in a conflict.",
        sections: [
          {
            title: "Element, class and id selectors",
            blocks: [
              { p: "An <strong>element selector</strong> like <code>p</code> targets every paragraph. A <strong>class selector</strong> like <code>.note</code> targets elements with <code>class=\"note\"</code> and can be reused as much as you like. An <strong>id selector</strong> like <code>#basket</code> targets the single element with that id." },
              { code: code(".note {", "  color: #5e6b63;", "}", "", "#basket {", "  border: 2px solid #b84a32;", "}", "", "h1, h2 {", "  font-family: Georgia, serif;", "}"), lang: "css", caption: "Class, id and grouped selectors" },
              { p: "Classes are your everyday tool because they are reusable. Ids must be unique on a page, so save them for one specific landmark or for anchoring. You can also group selectors with a comma when they share the same declarations." },
              {
                quiz: {
                  id: "css-2-m1",
                  question: "Which selector targets every element with <code>class=\"apple\"</code>?",
                  options: ["<code>#apple</code>", "<code>apple</code>", "<code>.apple</code>", "<code>*apple</code>"],
                  answer: 2,
                  explain: "A class selector starts with a dot: <code>.apple</code>. A hash (<code>#apple</code>) selects an id, and <code>apple</code> alone selects an element named apple."
                }
              }
            ]
          },
          {
            title: "Combining selectors",
            blocks: [
              { p: "Leave a space between selectors to target elements <em>inside</em> something: <code>.basket p</code> means “every paragraph inside any element with class basket”. You can stack classes on one element: <code>.apple.red</code> matches an element that has both classes." },
              { code: code('.basket p {', '  margin: 4px 0;', '}', '', '.apple.red {', '  color: #b84a32;', '}', '', '.basket > li {', '  list-style: square;', '}'), lang: "css", caption: "Descendant, combined-class and direct-child selectors" },
              {
                quiz: {
                  id: "css-2-m2",
                  question: "What does the selector <code>.basket p</code> select?",
                  options: ["Every paragraph on the page", "Only a paragraph with class basket", "Every paragraph inside an element with class basket", "The basket element itself"],
                  answer: 2,
                  explain: "The space means “descendant of”. So <code>.basket p</code> selects paragraphs at any depth inside an element that has <code>class=\"basket\"</code>."
                }
              }
            ]
          },
          {
            title: "Specificity: which rule wins?",
            blocks: [
              { p: "Specificity is the browser's scoring system for conflicting rules. An id is worth more than any number of classes, and a class is worth more than any number of elements. Inline styles beat normal selectors, and later rules win ties." },
              {
                table: {
                  headers: ["Selector", "Specificity", "Why"],
                  rows: [
                    ["<code>p</code>", "Lowest", "One element"],
                    ["<code>.note</code>", "Medium", "One class"],
                    ["<code>#basket</code>", "High", "One id"],
                    ["<code>style=\"...\"</code>", "Very high", "Inline style on the element"]
                  ]
                }
              },
              { code: code("p { color: #5e6b63; }          /* one element */", ".note { color: #2f6790; }      /* one class: wins over p */", "#special { color: #b84a32; }  /* one id: wins over both */"), lang: "css", caption: "The more specific rule takes the prize" },
              {
                note: {
                  kind: "tip",
                  title: "Keep specificity low",
                  html: "Prefer classes over ids and avoid <code>!important</code>. Simple selectors are easier to override later and easier to read."
                }
              }
            ]
          }
        ],
        playground: {
          mode: "css",
          title: "Style each paragraph correctly",
          task: "Make every <code>.note</code> paragraph muted grey (<code>#5e6b63</code>), and make <code>#special</code> apple red (<code>#b84a32</code>). Add a rule so paragraphs inside <code>.basket</code> have <code>line-height: 1.7</code>.",
          html: code('<div class="basket">', '  <p class="note">2 apples</p>', '  <p id="special">Today\'s special: apple pie</p>', '  <p class="note">Fresh every morning</p>', "</div>"),
          css: code("p {", "  color: #1f3a2e;", "}", "", "/* Add your rules below */")
        },
        check: {
          question: "Which selector has the highest specificity?",
          options: ["<code>p</code>", "<code>.note</code>", "<code>#special</code>", "<code>.basket p</code>"],
          answer: 2,
          explain: "An id selector such as <code>#special</code> outranks element and class selectors, even when several of them are combined."
        }
      },

      {
        id: "css-3",
        title: "Color, text & fonts",
        summary: "Choose readable colors, comfortable type and spacing that makes writing a pleasure to read.",
        minutes: 6,
        goal: "Set colors, font stacks, sizes, weights and line heights that keep text clear and accessible.",
        sections: [
          {
            title: "Color and contrast",
            blocks: [
              { p: "Use <code>color</code> for text and <code>background-color</code> for the surface behind it. CSS accepts named colors like <code>tomato</code>, hex codes like <code>#b84a32</code>, <code>rgb(184, 74, 50)</code>, and <code>hsl(12, 57%, 46%)</code>." },
              { code: code("body {", "  color: #1e2b24;", "  background-color: #fffdf8;", "}", "", "a {", "  color: #993b26;", "}"), lang: "css", caption: "Dark ink on a warm, light surface", result: "2 apples in the basket." },
              { p: "Always check contrast: text and its background should be easy to tell apart. Dark text on a light background (or light text on a dark background) is a reliable starting point." },
              {
                quiz: {
                  id: "css-3-m1",
                  question: "Which property changes the color of the text itself?",
                  options: ["<code>background-color</code>", "<code>color</code>", "<code>font-color</code>", "<code>text-fill</code>"],
                  answer: 1,
                  explain: "<code>color</code> sets the text color. <code>background-color</code> sets the color behind the text, and CSS has no <code>font-color</code> property."
                }
              }
            ]
          },
          {
            title: "Fonts and readable sizes",
            blocks: [
              { p: "<code>font-family</code> lists fonts in order of preference, ending with a generic family such as <code>sans-serif</code> or <code>serif</code>. If the first font is missing, the browser tries the next one — that list is called a <strong>font stack</strong>." },
              { code: code("body {", "  font-family: \"Segoe UI\", system-ui, Arial, sans-serif;", "  font-size: 1rem;", "  line-height: 1.65;", "}", "", "h1 {", "  font-size: 2.5rem;", "  font-weight: 700;", "}"), lang: "css", caption: "A font stack and a comfortable reading rhythm" },
              { p: "<code>rem</code> is relative to the root (usually the visitor's base font size), so <code>1rem</code> and <code>1.5rem</code> scale if someone increases their browser text size. <code>line-height</code> of about <code>1.5</code> to <code>1.7</code> gives paragraphs room to breathe." },
              {
                quiz: {
                  id: "css-3-m2",
                  question: "Why put several fonts in a <code>font-family</code> list?",
                  options: ["To make the text bigger", "So the browser can fall back to the next font if one is not installed", "To make all fonts load faster", "Because CSS requires exactly four fonts"],
                  answer: 1,
                  explain: "The browser uses the first available font in the list, so fallbacks keep your page readable on different devices."
                }
              }
            ]
          },
          {
            title: "Align, emphasize and space",
            blocks: [
              { p: "Small text utilities make a big difference: <code>text-align</code> aligns text inside its box, <code>text-transform</code> changes capitalization visually, <code>font-weight</code> controls boldness, and <code>letter-spacing</code> opens up small uppercase labels." },
              { code: code(".label {", "  font-size: 0.75rem;", "  font-weight: 700;", "  letter-spacing: 0.08em;", "  text-transform: uppercase;", "  color: #8a6a2f;", "}", "", ".center {", "  text-align: center;", "}"), lang: "css", caption: "A small uppercase label and centered text" },
              {
                note: {
                  kind: "tip",
                  title: "Fewer fonts, more consistency",
                  html: "Pick one body font and one heading font at most. Set them on <code>body</code> and headings, then let inheritance do the rest."
                }
              }
            ]
          }
        ],
        playground: {
          mode: "css",
          title: "Make the page comfortable to read",
          task: "Give the <code>body</code> a system font stack, set <code>h1</code> to <code>#b84a32</code>, make the paragraph <code>line-height: 1.8</code>, and turn <code>.label</code> into small uppercase text.",
          html: code('<p class="label">Today\'s basket</p>', "<h1>2 Apples</h1>", "<p>Two crisp red apples, picked this morning from the orchard.</p>"),
          css: code("body {", "  color: #1e2b24;", "  /* add a font-family */", "}", "", "h1 {", "  /* add a color */", "}", "", "p {", "  /* add a line-height */", "}")
        },
        check: {
          question: "Which unit scales with the visitor's root font size, making text more accessible?",
          options: ["<code>px</code>", "<code>rem</code>", "<code>cm</code>", "<code>pt</code>"],
          answer: 1,
          explain: "<code>rem</code> is relative to the root font size, so text sized in <code>rem</code> grows when a visitor increases their browser text size."
        }
      },

      {
        id: "css-4",
        title: "The box model",
        summary: "Every element is a rectangular box. Learn its four layers and your layouts will stop surprising you.",
        minutes: 7,
        goal: "Explain content, padding, border and margin, and use box-sizing: border-box to control an element's real width.",
        sections: [
          {
            title: "Four layers around every element",
            blocks: [
              { p: "Imagine a framed photo. The picture is the <strong>content</strong>. Space between the picture and the frame is <strong>padding</strong>. The frame itself is the <strong>border</strong>. Space between the frame and other photos is <strong>margin</strong>." },
              { code: code(".basket-card {", "  width: 260px;", "  padding: 20px;", "  border: 2px solid #b84a32;", "  margin: 24px;", "  background-color: #fff8ea;", "}"), lang: "css", caption: "A padded, bordered, spaced card" },
              { p: "Padding is <em>inside</em> the border and shares the element's background. Margin is <em>outside</em> the border and pushes neighboring elements away." },
              {
                quiz: {
                  id: "css-4-m1",
                  question: "Which layer creates space <strong>inside</strong> an element's border?",
                  options: ["Margin", "Padding", "Outline", "Border"],
                  answer: 1,
                  explain: "Padding sits between the content and the border, inside the element. Margin sits outside the border."
                }
              }
            ]
          },
          {
            title: "content-box vs border-box",
            blocks: [
              { p: "By default, CSS uses <code>box-sizing: content-box</code>. A <code>width: 260px</code> then applies only to the content — padding and border are added on top, so the visible box becomes wider than 260px." },
              { code: code("/* Default: real width = 260 + 20 + 20 + 2 + 2 = 304px */", ".card { width: 260px; padding: 20px; border: 2px solid; }", "", "/* border-box: real width = 260px (padding and border included) */", ".card {", "  box-sizing: border-box;", "  width: 260px;", "  padding: 20px;", "  border: 2px solid;", "}"), lang: "css", caption: "The same width, two very different results" },
              { p: "Most modern projects apply <code>border-box</code> to everything at the top of the stylesheet. Then <code>width</code> always means the final size you see, which makes layouts far easier to predict." },
              {
                quiz: {
                  id: "css-4-m2",
                  question: "With <code>box-sizing: border-box</code>, an element has <code>width: 260px</code>, <code>padding: 20px</code> and a <code>2px</code> border. How wide is the visible box?",
                  options: ["260px", "304px", "220px", "264px"],
                  answer: 0,
                  explain: "With <code>border-box</code>, the width includes content, padding and border, so the visible box stays 260px wide."
                }
              }
            ]
          },
          {
            title: "Centering, corners and shorthand",
            blocks: [
              { p: "A block element with a set width and <code>margin-left: auto; margin-right: auto;</code> centers horizontally inside its parent. The shorthand <code>margin: 24px auto;</code> sets 24px top and bottom, and automatic space on the left and right." },
              { code: code(".card {", "  max-width: 420px;", "  margin: 24px auto;", "  padding: 18px 22px;", "  border-radius: 14px;", "  overflow: hidden;", "}"), lang: "css", caption: "Centered card with rounded corners" },
              { p: "Shorthand values run clockwise: top, right, bottom, left. So <code>padding: 10px 18px 12px 18px</code> is 10px top, 18px right, 12px bottom and 18px left. <code>border-radius</code> softens corners, and <code>overflow: hidden</code> clips anything poking outside a rounded box." },
              {
                note: {
                  kind: "warning",
                  title: "Margin collapse",
                  html: "When two vertical margins meet (for example, a paragraph's bottom margin and the next paragraph's top margin), the browser often uses only the larger one instead of adding them together. Use padding or <code>gap</code> when you need exact spacing."
                }
              }
            ]
          }
        ],
        playground: {
          mode: "css",
          title: "Build a well-behaved card",
          task: "Give <code>.basket-card</code> <code>box-sizing: border-box</code>, a width of <code>260px</code>, <code>padding: 20px</code>, a <code>2px solid #b84a32</code> border, <code>border-radius: 14px</code>, and center it with <code>margin: 24px auto</code>.",
          html: code('<div class="basket-card">', "  <h2>Today's basket</h2>", "  <p>2 apples</p>", "</div>"),
          css: code("body {", "  font-family: sans-serif;", "}", "", ".basket-card {", "  background-color: #fff8ea;", "  /* your styles here */", "}")
        },
        check: {
          question: "Which property creates space <strong>outside</strong> an element's border, between it and its neighbors?",
          options: ["<code>padding</code>", "<code>border</code>", "<code>margin</code>", "<code>border-radius</code>"],
          answer: 2,
          explain: "<code>margin</code> is the outer space around an element. <code>padding</code> is the inner space between the content and the border."
        }
      },

      {
        id: "css-5",
        title: "Flexbox",
        summary: "Arrange items in a row or column, share space fairly, and center almost anything with a few lines.",
        minutes: 7,
        goal: "Use display: flex, justify-content, align-items, gap and flex-wrap to arrange items along one axis.",
        sections: [
          {
            title: "One axis at a time",
            blocks: [
              { p: "Flexbox is a layout method for arranging items in a single direction: a row or a column. Put <code>display: flex</code> on a <strong>container</strong>, and its direct children become <strong>flex items</strong> that line up along the <strong>main axis</strong>." },
              { code: code(".shelf {", "  display: flex;", "  gap: 16px;", "  justify-content: center;", "  align-items: center;", "}"), lang: "css", caption: "A centered row of flex items with gaps" },
              { p: "<code>justify-content</code> moves items along the main axis (left to right in a normal row). <code>align-items</code> moves them along the cross axis (top to bottom). <code>gap</code> adds space between items without touching the outside edges." },
              {
                quiz: {
                  id: "css-5-m1",
                  question: "Which property spreads flex items along the main axis, for example with <code>space-between</code>?",
                  options: ["<code>align-items</code>", "<code>justify-content</code>", "<code>flex-wrap</code>", "<code>text-align</code>"],
                  answer: 1,
                  explain: "<code>justify-content</code> works along the main axis. <code>align-items</code> works across it, and <code>flex-wrap</code> lets items move to another line."
                }
              }
            ]
          },
          {
            title: "Direction, wrapping and growth",
            blocks: [
              { p: "By default, a flex container lays items out in a row. Add <code>flex-direction: column</code> to stack them vertically. If items would get too squeezed in a row, <code>flex-wrap: wrap</code> lets them move onto the next line." },
              { code: code(".nav {", "  display: flex;", "  flex-wrap: wrap;", "  justify-content: space-between;", "  align-items: center;", "  gap: 12px;", "}", "", ".nav .grow {", "  flex: 1;", "}"), lang: "css", caption: "A navigation bar that wraps gracefully" },
              { p: "The shorthand <code>flex: 1</code> on an item lets it grow or shrink to share the available space. Use <code>align-self</code> on one item when it needs different cross-axis alignment from its siblings." },
              {
                quiz: {
                  id: "css-5-m2",
                  question: "What does <code>flex-wrap: wrap</code> do?",
                  options: ["It reverses the order of the items", "It moves items onto a new line when they run out of room", "It centers every item", "It turns the row into a grid"],
                  answer: 1,
                  explain: "Without wrapping, flex items shrink to stay on one line. With <code>flex-wrap: wrap</code>, overflowing items continue on the next line."
                }
              }
            ]
          },
          {
            title: "Patterns worth memorizing",
            blocks: [
              { p: "Three Flexbox recipes cover a huge share of real layouts: a centered box, a row with space between items, and a row of equal-width cards. All three start with <code>display: flex</code>." },
              { code: code("/* Center anything horizontally and vertically */", ".center {", "  display: flex;", "  justify-content: center;", "  align-items: center;", "  min-height: 200px;", "}", "", "/* Equal-width cards */", ".cards { display: flex; gap: 14px; }", ".cards > * { flex: 1; }"), lang: "css", caption: "Two everyday Flexbox patterns" },
              {
                note: {
                  kind: "tip",
                  title: "Gap beats margins here",
                  html: "Use <code>gap</code> for space between flex items. It keeps spacing consistent and avoids leftover margins on the last item."
                }
              }
            ]
          }
        ],
        playground: {
          mode: "css",
          title: "Line up the apples",
          task: "Make <code>.shelf</code> a flex row with <code>gap: 14px</code>, centered with <code>justify-content: center</code> and <code>align-items: center</code>. Give each <code>.apple</code> some padding, a background color and rounded corners.",
          html: code('<h1>The shelf</h1>', '<div class="shelf">', '  <div class="apple">Red</div>', '  <div class="apple">Green</div>', '  <div class="apple">Gold</div>', "</div>"),
          css: code("body {", "  font-family: sans-serif;", "  padding: 18px;", "}", "", ".shelf {", "  /* make this a flex container */", "  border: 2px dashed #c9bfae;", "  padding: 16px;", "}", "", ".apple {", "  /* style each apple */", "}")
        },
        check: {
          question: "In a normal flex row, which property aligns items along the vertical (cross) axis?",
          options: ["<code>justify-content</code>", "<code>align-items</code>", "<code>flex-direction</code>", "<code>text-align</code>"],
          answer: 1,
          explain: "<code>align-items</code> aligns flex items on the cross axis. In a row, the cross axis runs vertically."
        }
      },

      {
        id: "css-6",
        title: "CSS Grid",
        summary: "Lay out rows and columns together to build galleries, dashboards and full page layouts.",
        minutes: 7,
        goal: "Create a grid with columns, rows and gaps, use fr units and repeat(), and make items span multiple tracks.",
        sections: [
          {
            title: "Rows and columns together",
            blocks: [
              { p: "Where Flexbox works along one axis, CSS Grid works in two dimensions at once. Put <code>display: grid</code> on a container, describe the columns with <code>grid-template-columns</code>, and the children fill the cells in order." },
              { code: code(".gallery {", "  display: grid;", "  grid-template-columns: 1fr 1fr 1fr;", "  gap: 14px;", "}"), lang: "css", caption: "A three-column gallery with even columns" },
              { p: "Each value in <code>grid-template-columns</code> defines one column. Rows are created automatically as items are placed, or you can set them with <code>grid-template-rows</code>." },
              {
                quiz: {
                  id: "css-6-m1",
                  question: "Which property defines the columns of a grid container?",
                  options: ["<code>grid-template-columns</code>", "<code>justify-content</code>", "<code>grid-gap</code>", "<code>flex-direction</code>"],
                  answer: 0,
                  explain: "<code>grid-template-columns</code> sets the number and size of the grid's columns."
                }
              }
            ]
          },
          {
            title: "fr units, repeat() and spanning",
            blocks: [
              { p: "The <code>fr</code> unit means “a share of the available space”. In <code>grid-template-columns: 1fr 2fr</code>, the second column gets twice the space of the first. <code>repeat(3, 1fr)</code> is shorthand for <code>1fr 1fr 1fr</code>." },
              { code: code(".gallery {", "  display: grid;", "  grid-template-columns: repeat(3, 1fr);", "  gap: 12px;", "}", "", ".featured {", "  grid-column: span 2;", "}"), lang: "css", caption: "repeat() and a featured card spanning two columns" },
              { p: "Use <code>grid-column: span 2</code> on an item to stretch it across two columns, or <code>grid-column: 1 / -1</code> to stretch across the whole row. Items flow into the next available cell automatically." },
              {
                quiz: {
                  id: "css-6-m2",
                  question: "In <code>grid-template-columns: 1fr 2fr</code>, how wide is the second column compared with the first?",
                  options: ["Half as wide", "The same width", "Twice as wide", "Three times as wide"],
                  answer: 2,
                  explain: "<code>2fr</code> receives two shares of the available space for every one share given to <code>1fr</code>, so the second column is twice as wide."
                }
              }
            ]
          },
          {
            title: "Grid vs Flexbox — and using both",
            blocks: [
              { p: "Use Grid when you need control over rows and columns together, such as a photo gallery or a page layout. Use Flexbox for a row or column of items that should share space, such as a navigation bar or a button group. Real pages often combine both." },
              { code: code(".card-grid {", "  display: grid;", "  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));", "  gap: 16px;", "}", "", ".card {", "  display: flex;", "  flex-direction: column;", "  gap: 8px;", "}"), lang: "css", caption: "A responsive grid of flexible cards" },
              { p: "<code>repeat(auto-fit, minmax(200px, 1fr))</code> is a favorite responsive pattern: each column is at least 200px wide, extra space is shared evenly, and columns wrap when the container gets narrow." },
              {
                note: {
                  kind: "tip",
                  title: "When in doubt",
                  html: "If you are arranging items in a single direction, reach for Flexbox. If you are thinking in rows and columns, reach for Grid."
                }
              }
            ]
          }
        ],
        playground: {
          mode: "css",
          title: "Build an apple gallery",
          task: "Turn <code>.gallery</code> into a three-column grid with <code>repeat(3, 1fr)</code> and a <code>12px</code> gap. Then make <code>.featured</code> span two columns.",
          html: code('<h1>Apple gallery</h1>', '<div class="gallery">', '  <div class="card featured">Red apples</div>', '  <div class="card">Green apples</div>', '  <div class="card">Golden apples</div>', '  <div class="card">Apple pie</div>', '  <div class="card">Apple juice</div>', "</div>"),
          css: code("body {", "  font-family: sans-serif;", "  padding: 18px;", "}", "", ".gallery {", "  display: grid;", "  gap: 12px;", "  /* add columns */", "}", "", ".card {", "  padding: 16px 10px;", "  border-radius: 10px;", "  background-color: #f6e0d7;", "  text-align: center;", "}", "", ".featured {", "  background-color: #b84a32;", "  color: #ffffff;", "  /* make this span two columns */", "}")
        },
        check: {
          question: "Which layout tool is designed to arrange items in rows and columns at the same time?",
          options: ["Flexbox", "CSS Grid", "Inline-block", "Floats"],
          answer: 1,
          explain: "CSS Grid is two-dimensional: it controls rows and columns together. Flexbox is best for one-direction layouts."
        }
      },

      {
        id: "css-7",
        title: "Responsive design & states",
        summary: "Make pages adapt to phones and laptops, and respond clearly when people hover, click or use a keyboard.",
        minutes: 7,
        goal: "Use the viewport meta tag, fluid sizing, media queries and focus styles to build a responsive, accessible page.",
        sections: [
          {
            title: "Start with the viewport",
            blocks: [
              { p: "Phones assume a desktop-width page unless you tell them otherwise. The viewport meta tag in the HTML <code>&lt;head&gt;</code> tells mobile browsers to match the device width and use normal zoom:" },
              { code: code('<meta name="viewport" content="width=device-width, initial-scale=1.0">'), lang: "html", caption: "The line every responsive page needs" },
              { p: "Next, prefer fluid sizes: <code>max-width: 100%</code> for images, percentages or <code>fr</code> units for containers, and <code>rem</code> for text. Start with a single-column mobile layout, because that is the simplest place to begin." },
              {
                quiz: {
                  id: "css-7-m1",
                  question: "Which HTML element tells mobile browsers to use the device's width for the page?",
                  options: ["<code>&lt;meta name=\"viewport\" ...&gt;</code>", "<code>&lt;meta charset=\"UTF-8\"&gt;</code>", "<code>&lt;link rel=\"stylesheet\"&gt;</code>", "<code>&lt;title&gt;</code>"],
                  answer: 0,
                  explain: "The viewport meta tag sets the layout width to the device width and scales the page correctly on phones."
                }
              }
            ]
          },
          {
            title: "Media queries",
            blocks: [
              { p: "A <strong>media query</strong> applies a block of CSS only when the browser matches a condition, such as a minimum screen width. Write the small-screen styles first, then add columns for wider screens — this is called <strong>mobile-first</strong> design." },
              { code: code(".cards {", "  display: grid;", "  grid-template-columns: 1fr;", "  gap: 14px;", "}", "", "@media (min-width: 700px) {", "  .cards {", "    grid-template-columns: repeat(3, 1fr);", "  }", "}"), lang: "css", caption: "One column on phones, three on wider screens" },
              { p: "The styles inside <code>@media (min-width: 700px)</code> apply when the viewport is 700px wide <em>or wider</em>. Keep breakpoints few and choose them where your content starts to feel cramped, not at random device sizes." },
              {
                quiz: {
                  id: "css-7-m2",
                  question: "What does <code>@media (min-width: 700px) { ... }</code> mean?",
                  options: ["The styles apply only on screens narrower than 700px", "The styles apply when the viewport is 700px wide or wider", "The styles apply only when printing", "The styles apply to images that are 700px wide"],
                  answer: 1,
                  explain: "<code>min-width: 700px</code> matches viewports 700px and wider, which is why it works so well in mobile-first stylesheets."
                }
              }
            ]
          },
          {
            title: "State styles and keyboard focus",
            blocks: [
              { p: "Interactive elements should visibly react. <code>:hover</code> applies while the pointer is over an element, and <code>:focus-visible</code> applies when an element is focused by keyboard. Never remove a focus outline unless you replace it with an obvious one." },
              { code: code("a {", "  color: #215d45;", "  text-decoration: underline;", "  text-underline-offset: 3px;", "}", "", "a:hover {", "  color: #163f2f;", "}", "", "a:focus-visible {", "  outline: 3px solid #d99a2b;", "  outline-offset: 2px;", "  border-radius: 4px;", "}"), lang: "css", caption: "Clear link styles for mouse and keyboard users" },
              {
                note: {
                  kind: "tip",
                  title: "No animation needed",
                  html: "Good hover and focus styles can be instant. Colors, underlines and outlines are enough to make a page feel responsive without any moving parts."
                }
              }
            ]
          }
        ],
        playground: {
          mode: "css",
          title: "A grid that adapts",
          task: "Give <code>.cards</code> a responsive grid with <code>grid-template-columns: repeat(auto-fit, minmax(140px, 1fr))</code> and <code>gap: 10px</code>. Then add a visible <code>:focus-visible</code> outline to the links.",
          html: code('<h1>Apple cards</h1>', '<div class="cards">', '  <a class="card" href="#red">Red apples</a>', '  <a class="card" href="#green">Green apples</a>', '  <a class="card" href="#gold">Golden apples</a>', '  <a class="card" href="#pie">Apple pie</a>', "</div>"),
          css: code("body {", "  font-family: sans-serif;", "  padding: 18px;", "}", "", ".cards {", "  /* make this a responsive grid */", "}", "", ".card {", "  display: block;", "  padding: 16px 12px;", "  border: 1px solid #d9c9b2;", "  border-radius: 10px;", "  background-color: #fff8ea;", "  color: #1e2b24;", "  text-align: center;", "  text-decoration: none;", "}", "", "/* add a :focus-visible style for .card */")
        },
        check: {
          question: "Which CSS feature applies styles only when the browser meets a condition such as a minimum width?",
          options: ["A class selector", "A media query", "A CSS variable", "A font stack"],
          answer: 1,
          explain: "Media queries wrap CSS in a condition, most commonly a viewport width, so styles change at different screen sizes."
        }
      },

      {
        id: "css-8",
        title: "Project: style the apple stand",
        summary: "Bring every CSS skill together to style the Apple Stand page — with variables, layout and responsive touches.",
        minutes: 9,
        goal: "Use custom properties, Flexbox and Grid, and responsive rules to style a complete page cleanly.",
        sections: [
          {
            title: "Plan with custom properties",
            blocks: [
              { p: "Before writing lots of rules, choose your colors and spacing once. <strong>Custom properties</strong> (also called CSS variables) start with two dashes and are usually declared on <code>:root</code> so the whole page can use them with <code>var(--name)</code>." },
              { code: code(":root {", "  --apple: #b84a32;", "  --ink: #1e2b24;", "  --paper: #fffdf8;", "  --sand: #f1e7d7;", "}", "", "body {", "  color: var(--ink);", "  background-color: var(--paper);", "}", "", "h1 {", "  color: var(--apple);", "}"), lang: "css", caption: "Declare colors once, reuse them everywhere" },
              { p: "Changing <code>--apple</code> in one place now updates every element that uses it. This keeps a design consistent and makes experimenting quick." },
              {
                quiz: {
                  id: "css-8-m1",
                  question: "How do you use a custom property named <code>--apple</code>?",
                  options: ["<code>color: --apple;</code>", "<code>color: var(--apple);</code>", "<code>color: custom(--apple);</code>", "<code>color: $apple;</code>"],
                  answer: 1,
                  explain: "Custom properties are read with the <code>var()</code> function: <code>var(--apple)</code>."
                }
              }
            ]
          },
          {
            title: "Shape the layout",
            blocks: [
              { p: "With the colors decided, build from the outside in: a centered page container, a flex header, a grid of product cards, and a tidy form. Use classes for reusable pieces and keep selectors short." },
              { code: code(".stand {", "  max-width: 820px;", "  margin: 0 auto;", "  padding: 24px 18px;", "}", "", "header {", "  display: flex;", "  flex-wrap: wrap;", "  justify-content: space-between;", "  align-items: center;", "  gap: 12px;", "}", "", "nav { display: flex; gap: 16px; }", "", ".cards {", "  display: grid;", "  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));", "  gap: 14px;", "}"), lang: "css", caption: "Core layout rules for the stand" },
              {
                quiz: {
                  id: "css-8-m2",
                  question: "Which pair of declarations puts navigation links in a row with space between them?",
                  options: ["<code>display: block; text-align: center;</code>", "<code>display: flex; justify-content: space-between;</code>", "<code>display: grid; gap: 0;</code>", "<code>position: absolute; right: 0;</code>"],
                  answer: 1,
                  explain: "<code>display: flex</code> turns the nav into a row, and <code>justify-content: space-between</code> pushes the first and last items to opposite ends."
                }
              }
            ]
          },
          {
            title: "Polish, contrast and check",
            blocks: [
              { p: "Small details finish the page: consistent gap sizes, rounded card corners, padding inside buttons, and a clear focus outline. Check that every interactive element can be reached with Tab and that text is readable." },
              { code: code(".card {", "  padding: 18px;", "  border: 1px solid #e1d3be;", "  border-radius: 14px;", "  background-color: #fffaf1;", "}", "", "button, a {", "  font: inherit;", "}", "", "a:focus-visible, button:focus-visible {", "  outline: 3px solid #d99a2b;", "  outline-offset: 2px;", "}"), lang: "css", caption: "Finishing touches" },
              {
                note: {
                  kind: "tip",
                  title: "A simple finishing checklist",
                  html: "Readable contrast, obvious focus states, no horizontal scrolling on a small screen, and spacing that follows a small set of reusable values. That is what polished CSS looks like."
                }
              }
            ]
          }
        ],
        playground: {
          mode: "css",
          title: "Finish the Apple Stand stylesheet",
          task: "Style the page: set the <code>:root</code> variables, center <code>.stand</code> with <code>max-width: 640px; margin: 0 auto</code>, make <code>header</code> a flex row with space between, turn <code>.cards</code> into a responsive grid, and give <code>.card</code> padding, a border and rounded corners.",
          html: code('<div class="stand">', "  <header>", "    <h1>Maya's Apple Stand</h1>", "    <nav>", '      <a href="#basket">Basket</a>', '      <a href="#prices">Prices</a>', "    </nav>", "  </header>", '  <main id="basket">', "    <p>Two crisp apples, picked this morning.</p>", '    <div class="cards">', '      <div class="card"><h2>Red apple</h2><p>$1 each</p></div>', '      <div class="card"><h2>Green apple</h2><p>$1.20 each</p></div>', '      <div class="card"><h2>Apple pie</h2><p>$4 a slice</p></div>', "    </div>", "  </main>", "</div>"),
          css: code(":root {", "  --apple: #b84a32;", "  --ink: #1e2b24;", "  --paper: #fdf8ef;", "  --sand: #fffaf1;", "}", "", "body {", "  margin: 0;", "  font-family: \"Segoe UI\", system-ui, sans-serif;", "  color: var(--ink);", "  background-color: var(--paper);", "  line-height: 1.6;", "}", "", ".stand {", "  /* center the page content */", "}", "", "header {", "  /* lay out the title and nav */", "}", "", "h1 {", "  color: var(--apple);", "  margin: 0;", "}", "", "nav a {", "  color: var(--ink);", "}", "", ".cards {", "  /* make a responsive grid */", "}", "", ".card {", "  /* style each card */", "}")
        },
        check: {
          question: "Which declaration creates a reusable color variable called <code>--apple</code>?",
          options: ["<code>.apple { color: #b84a32; }</code>", "<code>:root { --apple: #b84a32; }</code>", "<code>var(--apple: #b84a32);</code>", "<code>root { apple: #b84a32; }</code>"],
          answer: 1,
          explain: "Custom properties are declared with two leading dashes, usually on <code>:root</code>, for example <code>:root { --apple: #b84a32; }</code>."
        }
      }
    ],
    exam: {
      title: "CSS Exam",
      minutes: 15,
      passMark: 70,
      description: "Twelve questions covering selectors, the cascade, the box model, Flexbox, Grid and responsive design.",
      questions: [
        {
          lessonId: "css-1",
          question: "In a CSS rule, what is the part before the curly braces called?",
          options: ["The property", "The selector", "The value", "The declaration"],
          answer: 1,
          explain: "The selector chooses which elements the rule styles. Properties and values sit inside the curly braces."
        },
        {
          lessonId: "css-1",
          question: "Which HTML element links an external CSS file to a page?",
          options: ["<style src=\"styles.css\">", "<link rel=\"stylesheet\" href=\"styles.css\">", "<css href=\"styles.css\">", "<script src=\"styles.css\">"],
          answer: 1,
          explain: "The <link> element with rel=\"stylesheet\" and href pointing to the CSS file loads an external stylesheet."
        },
        {
          lessonId: "css-2",
          question: "Which selector targets elements with class=\"basket\"?",
          options: ["#basket", "basket", ".basket", "*basket"],
          answer: 2,
          explain: "A class selector begins with a dot: .basket. An id selector uses a hash: #basket."
        },
        {
          lessonId: "css-2",
          question: "Two rules target the same element with equal specificity. Which one wins?",
          options: ["The one written first", "The one written later", "The shorter one", "Neither applies"],
          answer: 1,
          explain: "When specificity is equal, the later rule in source order wins. This is a core part of the cascade."
        },
        {
          lessonId: "css-3",
          question: "Which property controls the space between lines of text?",
          options: ["line-height", "letter-spacing", "font-weight", "text-align"],
          answer: 0,
          explain: "line-height sets the height of each line box, which controls the vertical space between lines of text."
        },
        {
          lessonId: "css-4",
          question: "Which layer of the box model sits OUTSIDE the border?",
          options: ["Content", "Padding", "Margin", "Background"],
          answer: 2,
          explain: "Margin is the outer space around the border. Padding is between the content and the border."
        },
        {
          lessonId: "css-4",
          question: "With box-sizing: border-box, what does width: 300px include?",
          options: ["Only the content area", "Content, padding and border", "Content and margin", "The border only"],
          answer: 1,
          explain: "Under border-box, the width includes content, padding and border, so the visible box is exactly 300px wide."
        },
        {
          lessonId: "css-5",
          question: "Which property adds space between flex items along the main axis?",
          options: ["gap", "padding", "margin-top", "border-spacing"],
          answer: 0,
          explain: "gap adds space between flex or grid items. Unlike margins, it does not add space around the outer edges."
        },
        {
          lessonId: "css-5",
          question: "In a flex row, which property centers items vertically?",
          options: ["justify-content: center", "align-items: center", "text-align: center", "flex-wrap: center"],
          answer: 1,
          explain: "align-items works across the cross axis, which is vertical in a row. justify-content works along the horizontal main axis."
        },
        {
          lessonId: "css-6",
          question: "What does grid-template-columns: 1fr 2fr create?",
          options: ["Two equal columns", "A first column half the width of the second", "Two rows", "A single column"],
          answer: 1,
          explain: "The available space is split into three shares: 1 for the first column and 2 for the second, so the second is twice as wide."
        },
        {
          lessonId: "css-7",
          question: "Which CSS rule applies only when the viewport is 600px wide or wider?",
          options: ["@media (max-width: 600px) { ... }", "@media (min-width: 600px) { ... }", "@media screen { ... }", "media: width >= 600px;"],
          answer: 1,
          explain: "@media (min-width: 600px) matches viewports 600px and above. max-width would match 600px and below."
        },
        {
          lessonId: "css-8",
          question: "Which line correctly uses a custom property called --apple?",
          options: ["color: --apple;", "color: var(--apple);", "color: custom(--apple);", "color: root(--apple);"],
          answer: 1,
          explain: "Custom properties are declared with --name and read with the var() function."
        }
      ]
    }
  });
})();
