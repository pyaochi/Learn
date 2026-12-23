(function () {
  const code = ZTC.code;

  ZTC_COURSES.push({
    id: "html",
    order: 1,
    title: "HTML Foundations",
    shortName: "HTML",
    icon: "</>",
    accent: "#b84a32",
    tint: "#f6e0d7",
    level: "Beginner",
    kicker: "Structure · Course 01",
    summary: "Build the skeleton of every webpage, from your first tag to a complete apple stand page.",
    description: "HTML is the language that gives a webpage its structure and meaning. In this course you will label text, add lists, links, images, forms and tables, then combine everything into a clean, accessible page. No experience needed — we begin with two apples in a basket.",
    outcomes: [
      "Read and write the skeleton of any HTML page",
      "Use headings, paragraphs, lists, links and images correctly",
      "Structure pages with semantic elements like header, nav, main and footer",
      "Build accessible forms and data tables",
      "Create a complete multi-section page from scratch"
    ],
    lessons: [
      {
        id: "html-1",
        title: "What is HTML?",
        summary: "Meet the language that labels the parts of a webpage — using a basket with two apples.",
        minutes: 5,
        goal: "Explain what HTML does, spot a tag and an element, and write your first heading and paragraph.",
        sections: [
          {
            title: "A webpage is like a labelled basket",
            blocks: [
              { p: "Imagine an empty basket and two apples. On their own, the apples are just… apples. To explain them to someone else, you label what each thing is: <em>“this is the basket”</em>, <em>“this is a paragraph about two apples”</em>." },
              { p: "HTML does the same job for a webpage. The name stands for <strong>HyperText Markup Language</strong>. Markup means we wrap content in labels so the browser knows what each part means. HTML is not a programming language: it does not calculate or make decisions. It describes structure." },
              { code: code('<h1>My Apple Basket</h1>', '<p>There are 2 apples in the basket.</p>'), lang: "html", caption: "Two HTML elements: a heading and a paragraph" },
              { p: "A label written in angle brackets, like <code>&lt;h1&gt;</code>, is called a <strong>tag</strong>. The opening tag <code>&lt;h1&gt;</code> starts the label, the closing tag <code>&lt;/h1&gt;</code> ends it, and everything together — opening tag, content, closing tag — is an <strong>element</strong>." },
              {
                quiz: {
                  id: "html-1-m1",
                  question: "In the element <code>&lt;p&gt;2 apples&lt;/p&gt;</code>, which part is the closing tag?",
                  options: ["<code>&lt;p&gt;</code>", "2 apples", "<code>&lt;/p&gt;</code>", "apples"],
                  answer: 2,
                  explain: "A closing tag starts with a forward slash: <code>&lt;/p&gt;</code>. It tells the browser where the paragraph ends."
                }
              }
            ]
          },
          {
            title: "Tags give content a job",
            blocks: [
              { p: "Different tags give content different jobs. <code>&lt;h1&gt;</code> marks the most important heading on the page. <code>&lt;p&gt;</code> marks a paragraph of text. The browser uses those jobs to lay the page out, and tools like screen readers use them to help people navigate." },
              { p: "That is why we choose tags by <strong>meaning</strong>, not by how they look. A heading is a heading because it introduces a section — not simply because we want big bold text." },
              {
                quiz: {
                  id: "html-1-m2",
                  question: "What does HTML mainly describe?",
                  options: ["Colors, fonts and spacing", "The structure and meaning of content", "Logic and calculations", "Records in a database"],
                  answer: 1,
                  explain: "HTML labels the structure and meaning of content. Colors and layout come later with CSS, and logic comes with JavaScript or Python."
                }
              }
            ]
          },
          {
            title: "From tags to a real page",
            blocks: [
              { p: "A browser reads HTML from top to bottom and turns each element into part of the page. A file ending in <code>.html</code> can be opened by any browser — no special software needed." },
              { code: code("<!DOCTYPE html>", "<html lang=\"en\">", "  <head>", "    <title>My Apple Basket</title>", "  </head>", "  <body>", "    <h1>My Apple Basket</h1>", "    <p>There are 2 apples in the basket.</p>", "  </body>", "</html>"), lang: "html", caption: "A complete (if minimal) HTML page", result: "My Apple Basket" },
              {
                note: {
                  kind: "info",
                  title: "Keep it simple for now",
                  html: "You do not need to memorize every tag today. Start with this one habit: every piece of content gets the tag that best describes what it is."
                }
              }
            ]
          }
        ],
        playground: {
          mode: "html",
          title: "Your first HTML label",
          task: "Edit the paragraph so it says <code>There are 2 apples in my basket.</code> Then press <strong>Run code</strong> and check the preview.",
          html: code("<h1>My Apple Basket</h1>", "<p>There are 2 apples.</p>")
        },
        check: {
          question: "Which tag tells the browser that text is the main heading of a page?",
          options: ["<code>&lt;p&gt;</code>", "<code>&lt;h1&gt;</code>", "<code>&lt;head&gt;</code>", "<code>&lt;title&gt;</code>"],
          answer: 1,
          explain: "<code>&lt;h1&gt;</code> marks the main heading. <code>&lt;p&gt;</code> is a paragraph, <code>&lt;head&gt;</code> holds page information, and <code>&lt;title&gt;</code> sets the browser tab title."
        }
      },

      {
        id: "html-2",
        title: "The skeleton of a page",
        summary: "Learn the standard parts every HTML document starts with, and what each part is for.",
        minutes: 6,
        goal: "Write a complete HTML skeleton from memory and explain the job of the doctype, head, title and body.",
        sections: [
          {
            title: "The standard starting shape",
            blocks: [
              { p: "Every proper HTML page begins with the same basic skeleton. Think of it like a letter: an envelope (<code>&lt;html&gt;</code>), some information written on the back (<code>&lt;head&gt;</code>), and the message itself (<code>&lt;body&gt;</code>)." },
              { code: code("<!DOCTYPE html>", "<html lang=\"en\">", "  <head>", "    <meta charset=\"UTF-8\">", "    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">", "    <title>Maya's Apple Stand</title>", "  </head>", "  <body>", "    <h1>Fresh apples</h1>", "  </body>", "</html>"), lang: "html", caption: "The skeleton you will use in every page" },
              { p: "<code>&lt;!DOCTYPE html&gt;</code> is not a tag; it is a declaration that tells the browser to use modern HTML rules. <code>&lt;html lang=\"en\"&gt;</code> wraps the whole document and tells browsers and screen readers the page language is English." },
              {
                quiz: {
                  id: "html-2-m1",
                  question: "Where does the <code>&lt;title&gt;</code> element belong?",
                  options: ["Inside <code>&lt;body&gt;</code>", "Inside <code>&lt;head&gt;</code>", "After <code>&lt;/html&gt;</code>", "Inside the <code>&lt;h1&gt;</code>"],
                  answer: 1,
                  explain: "<code>&lt;title&gt;</code> lives in the <code>&lt;head&gt;</code>. The browser shows it in the tab or window title, not in the page content."
                }
              }
            ]
          },
          {
            title: "Head vs body",
            blocks: [
              { p: "The <code>&lt;head&gt;</code> holds information <em>about</em> the page: character encoding, the viewport setting for phones, the tab title, and links to stylesheets. The <code>&lt;body&gt;</code> holds everything a visitor actually sees." },
              { p: "Only one <code>&lt;head&gt;</code> and one <code>&lt;body&gt;</code> should appear in a normal page, and they are siblings inside <code>&lt;html&gt;</code>. Indenting nested elements makes this family tree easy to read." },
              { code: code("<!-- This is a comment. The browser ignores it. -->", "<body>", "  <h1>2 apples</h1>", "  <!-- We will add a list here later -->", "</body>"), lang: "html", caption: "Comments leave notes for humans" },
              {
                quiz: {
                  id: "html-2-m2",
                  question: "Which element holds everything a visitor can see on the page?",
                  options: ["<code>&lt;head&gt;</code>", "<code>&lt;html&gt;</code>", "<code>&lt;title&gt;</code>", "<code>&lt;body&gt;</code>"],
                  answer: 3,
                  explain: "The <code>&lt;body&gt;</code> holds the visible content. The <code>&lt;head&gt;</code> holds page information, and <code>&lt;html&gt;</code> wraps both."
                }
              }
            ]
          },
          {
            title: "Habits that prevent problems",
            blocks: [
              { p: "Use lowercase tag and attribute names, close every element you open, and indent children one step inside their parent. The browser is forgiving of small slips, but clean structure makes mistakes easier to spot." },
              { code: code("<body>", "  <h1>Maya's Apple Stand</h1>", "  <p>Two apples, picked this morning.</p>", "</body>"), lang: "html", caption: "Well-indented HTML is easier to scan" },
              {
                note: {
                  kind: "warning",
                  title: "The head is not for content",
                  html: "If you put a heading or paragraph inside <code>&lt;head&gt;</code>, it will not appear on the page. Visible content belongs in <code>&lt;body&gt;</code>."
                }
              }
            ]
          }
        ],
        playground: {
          mode: "html",
          title: "Build a clean skeleton",
          task: "Change the tab title to <code>My First Page</code>. Inside the body, keep the heading and add one paragraph of your own. Press <strong>Run code</strong> to see the result.",
          html: code("<!DOCTYPE html>", "<html lang=\"en\">", "  <head>", "    <meta charset=\"UTF-8\">", "    <title>Apple Basket</title>", "  </head>", "  <body>", "    <h1>My Apple Basket</h1>", "  </body>", "</html>")
        },
        check: {
          question: "What is the job of <code>&lt;!DOCTYPE html&gt;</code>?",
          options: ["It creates the visible heading", "It tells the browser the document uses modern HTML", "It links a CSS file", "It adds the page title to the tab"],
          answer: 1,
          explain: "The doctype is a declaration at the top of the file that tells the browser to render the page using modern HTML rules."
        }
      },

      {
        id: "html-3",
        title: "Headings, paragraphs & text",
        summary: "Give writing a clear outline with headings, readable paragraphs, and meaningful emphasis.",
        minutes: 6,
        goal: "Use the six heading levels in order and choose the right inline text element for emphasis.",
        sections: [
          {
            title: "Headings create an outline",
            blocks: [
              { p: "HTML gives you six heading levels, from <code>&lt;h1&gt;</code> (most important) to <code>&lt;h6&gt;</code> (least important). Together they form an outline, like the chapter and section titles of a book." },
              { code: code("<h1>Maya's Apple Stand</h1>", "<h2>Today's basket</h2>", "<p>Two red apples, picked this morning.</p>", "<h2>Prices</h2>", "<h3>Single apples</h3>", "<p>One apple costs $1.</p>"), lang: "html", caption: "A clear heading hierarchy" },
              { p: "Use one <code>&lt;h1&gt;</code> for the page's main topic, then move down in order: <code>&lt;h2&gt;</code> for main sections, <code>&lt;h3&gt;</code> for subsections. Do not skip from <code>&lt;h1&gt;</code> straight to <code>&lt;h4&gt;</code> just to make text smaller." },
              {
                quiz: {
                  id: "html-3-m1",
                  question: "Which heading element is the most important?",
                  options: ["<code>&lt;h4&gt;</code>", "<code>&lt;h1&gt;</code>", "<code>&lt;h6&gt;</code>", "<code>&lt;h3&gt;</code>"],
                  answer: 1,
                  explain: "<code>&lt;h1&gt;</code> is the highest-level heading. The numbers go from 1 (most important) to 6 (least important)."
                }
              }
            ]
          },
          {
            title: "Paragraphs and emphasis",
            blocks: [
              { p: "A paragraph goes inside <code>&lt;p&gt;</code>. Browsers ignore extra spaces and line breaks in your source code, so you do not need to worry about how the HTML is wrapped — only where you place your paragraph tags." },
              { p: "For emphasis inside text, use <code>&lt;strong&gt;</code> when something is important, and <code>&lt;em&gt;</code> when stress changes the meaning. Both carry meaning for screen readers as well as changing how they look." },
              { code: code("<p><strong>Only 2 apples left!</strong> They are <em>very</em> fresh.</p>"), lang: "html", caption: "Strong importance and spoken emphasis", result: "Only 2 apples left! They are very fresh." },
              {
                quiz: {
                  id: "html-3-m2",
                  question: "Which element says that text is important, not just visually bold?",
                  options: ["<code>&lt;em&gt;</code>", "<code>&lt;strong&gt;</code>", "<code>&lt;br&gt;</code>", "<code>&lt;big&gt;</code>"],
                  answer: 1,
                  explain: "<code>&lt;strong&gt;</code> conveys importance. <code>&lt;em&gt;</code> conveys emphasis in speech, and <code>&lt;br&gt;</code> is only a line break."
                }
              }
            ]
          },
          {
            title: "Line breaks, entities and tidy text",
            blocks: [
              { p: "Use <code>&lt;br&gt;</code> for a line break inside a single piece of text, such as a postal address or a poem. Do not stack several <code>&lt;br&gt;</code> tags to create space between sections — use separate paragraphs or CSS margins later." },
              { p: "What if you need to write a literal angle bracket or ampersand? HTML has <strong>character entities</strong>: <code>&amp;lt;</code> displays <code>&lt;</code>, <code>&amp;gt;</code> displays <code>&gt;</code>, and <code>&amp;amp;</code> displays <code>&amp;</code>." },
              { code: code("<p>We sell apples &amp; pears.</p>", "<p>Use &lt;strong&gt; for important words.</p>", "<p>Maya's Apple Stand<br>12 Orchard Lane</p>"), lang: "html", caption: "Entities and a sensible line break" },
              {
                note: {
                  kind: "tip",
                  title: "Structure first, style later",
                  html: "Never pick a heading level because it looks the right size. Pick the level that fits the outline; CSS will control the size later."
                }
              }
            ]
          }
        ],
        playground: {
          mode: "html",
          title: "Outline the apple stand",
          task: "Fix the heading order so there is one <code>&lt;h1&gt;</code> followed by an <code>&lt;h2&gt;</code>. Then wrap <em>fresh</em> in <code>&lt;em&gt;</code> and the words <em>two apples</em> in <code>&lt;strong&gt;</code>.",
          html: code("<h2>Maya's Apple Stand</h2>", "<h1>Today's basket</h1>", "<p>We have two apples and they are fresh.</p>")
        },
        check: {
          question: "What is the main difference between <code>&lt;strong&gt;</code> and <code>&lt;b&gt;</code>?",
          options: ["<code>&lt;b&gt;</code> makes text larger", "<code>&lt;strong&gt;</code> adds meaning (importance), while <code>&lt;b&gt;</code> only changes appearance", "<code>&lt;strong&gt;</code> creates a paragraph", "There is no difference"],
          answer: 1,
          explain: "<code>&lt;strong&gt;</code> tells browsers and assistive tools that the text is important. <code>&lt;b&gt;</code> only draws attention visually."
        }
      },

      {
        id: "html-4",
        title: "Lists & links",
        summary: "Organise items with lists and connect pages together with links that make sense.",
        minutes: 6,
        goal: "Build ordered, unordered and nested lists, and write clear links using the href attribute.",
        sections: [
          {
            title: "Two kinds of lists",
            blocks: [
              { p: "When items do not need a particular order, put them in an <strong>unordered list</strong> with <code>&lt;ul&gt;</code> (bullets). When order matters — like steps in a recipe — use an <strong>ordered list</strong> with <code>&lt;ol&gt;</code> (numbers)." },
              { p: "Every list item goes inside <code>&lt;li&gt;</code>, and every <code>&lt;li&gt;</code> must sit directly inside a <code>&lt;ul&gt;</code> or <code>&lt;ol&gt;</code>. Never put loose text directly between <code>&lt;ul&gt;</code> and <code>&lt;/ul&gt;</code>." },
              { code: code("<h2>Today's basket</h2>", "<ul>", "  <li>2 red apples</li>", "  <li>1 green apple</li>", "</ul>", "<h2>How to eat an apple</h2>", "<ol>", "  <li>Wash it.</li>", "  <li>Take a bite.</li>", "</ol>"), lang: "html", caption: "Unordered and ordered lists" },
              {
                quiz: {
                  id: "html-4-m1",
                  question: "Which element creates a numbered list?",
                  options: ["<code>&lt;ul&gt;</code>", "<code>&lt;ol&gt;</code>", "<code>&lt;li&gt;</code>", "<code>&lt;list&gt;</code>"],
                  answer: 1,
                  explain: "<code>&lt;ol&gt;</code> means ordered list. Inside it, each <code>&lt;li&gt;</code> becomes a numbered item."
                }
              }
            ]
          },
          {
            title: "Links connect the web",
            blocks: [
              { p: "A link uses the anchor element <code>&lt;a&gt;</code> and an <code>href</code> attribute that says where to go. The text between the opening and closing tags is what the visitor clicks." },
              { code: code('<a href="basket.html">Open the basket</a>', '<a href="https://example.com">Visit Example</a>', '<a href="https://example.com" target="_blank" rel="noopener">Open in a new tab</a>'), lang: "html", caption: "Relative link, absolute link, and a new-tab link" },
              { p: "A <strong>relative</strong> link like <code>basket.html</code> points to a file in your own site. An <strong>absolute</strong> link starts with <code>https://</code> and points to a full web address. Add <code>target=\"_blank\"</code> only when a new tab truly helps, and pair it with <code>rel=\"noopener\"</code> for safety." },
              {
                quiz: {
                  id: "html-4-m2",
                  question: "Which attribute holds a link's destination?",
                  options: ["<code>src</code>", "<code>href</code>", "<code>alt</code>", "<code>link</code>"],
                  answer: 1,
                  explain: "<code>href</code> stands for hypertext reference. <code>src</code> is used for resources like images and scripts, not for links."
                }
              }
            ]
          },
          {
            title: "Lists of links and nested lists",
            blocks: [
              { p: "Navigation menus are usually lists of links. This gives screen reader users a clear list of where they can go. To add a sub-list, place a whole new <code>&lt;ul&gt;</code> inside an <code>&lt;li&gt;</code> — never directly inside another <code>&lt;ul&gt;</code>." },
              { code: code("<ul>", '  <li><a href="index.html">Home</a></li>', '  <li><a href="basket.html">Basket</a></li>', '  <li><a href="contact.html">Contact</a></li>', "</ul>", "", "<ul>", "  <li>Apples", "    <ul>", "      <li>Red apples</li>", "      <li>Green apples</li>", "    </ul>", "  </li>", "</ul>"), lang: "html", caption: "A navigation list and a nested list" },
              {
                note: {
                  kind: "tip",
                  title: "Good link text is descriptive",
                  html: "Write “See today's basket”, not “Click here”. Link text should make sense on its own, especially for people who listen to the page."
                }
              }
            ]
          }
        ],
        playground: {
          mode: "html",
          title: "Link the apple stand",
          task: "Add a second list item that links to <code>https://example.com</code> with the text <code>Visit our farm</code>. Keep the existing basket item.",
          html: code("<h1>Maya's Apple Stand</h1>", "<ul>", '  <li><a href="basket.html">Today\'s basket</a></li>', "</ul>")
        },
        check: {
          question: "Which element must sit directly inside a <code>&lt;ul&gt;</code> or <code>&lt;ol&gt;</code>?",
          options: ["<code>&lt;p&gt;</code>", "<code>&lt;li&gt;</code>", "<code>&lt;a&gt;</code>", "<code>&lt;div&gt;</code>"],
          answer: 1,
          explain: "Lists contain list items. Each <code>&lt;li&gt;</code> can hold text, links, or even another nested list."
        }
      },

      {
        id: "html-5",
        title: "Images & attributes",
        summary: "Add pictures with the img element and use attributes to make them useful and accessible.",
        minutes: 6,
        goal: "Insert an image with a correct path, helpful alt text and sensible dimensions.",
        sections: [
          {
            title: "The img element and its attributes",
            blocks: [
              { p: "The <code>&lt;img&gt;</code> element displays a picture. It does not wrap text content, so it has no closing tag. Instead, we give it extra information using <strong>attributes</strong> written inside the opening tag as <code>name=\"value\"</code>." },
              { code: code('<img src="assets/apple.svg" alt="A shiny red apple with a green leaf" width="120">'), lang: "html", caption: "An image with source, alternative text and width" },
              { p: "<code>src</code> is the path to the image file. <code>alt</code> is the text alternative shown if the image fails to load and read aloud by screen readers. <code>width</code> (and optionally <code>height</code>) sets the displayed size in pixels." },
              {
                quiz: {
                  id: "html-5-m1",
                  question: "Which attribute describes an image for someone who cannot see it?",
                  options: ["<code>src</code>", "<code>alt</code>", "<code>title</code>", "<code>width</code>"],
                  answer: 1,
                  explain: "<code>alt</code> provides a text alternative. Make it describe the image's content or purpose in a few useful words."
                }
              }
            ]
          },
          {
            title: "Paths and alt text that work",
            blocks: [
              { p: "A relative path like <code>assets/apple.svg</code> looks for an <code>assets</code> folder next to your HTML file. File names are case-sensitive on many web servers, so match upper and lower case exactly." },
              { p: "Write alt text as if you were describing the image over the phone. Avoid “image of…” because screen readers already announce that it is an image. If a picture is purely decorative, use an empty attribute: <code>alt=\"\"</code>." },
              { code: code('<img src="assets/apple.svg" alt="" width="40">', '<p>Fresh apples are back in stock.</p>'), lang: "html", caption: "A decorative apple icon: empty alt, so it is skipped" },
              {
                quiz: {
                  id: "html-5-m2",
                  question: "What is the main problem with leaving out the <code>alt</code> attribute on a meaningful image?",
                  options: ["The image will never load", "The image automatically becomes a link", "Screen reader users lose the information the image carries", "CSS cannot style the image"],
                  answer: 2,
                  explain: "Without <code>alt</code>, assistive technology may read the file name instead of useful text, so the image's meaning is lost."
                }
              }
            ]
          },
          {
            title: "Figures and captions",
            blocks: [
              { p: "If an image needs a visible caption, wrap it in <code>&lt;figure&gt;</code> and put the caption in <code>&lt;figcaption&gt;</code>. The caption is visible to everyone, while <code>alt</code> describes the image itself." },
              { code: code("<figure>", '  <img src="assets/apple.svg" alt="A red apple with a green leaf" width="140">', "  <figcaption>Today's pick: one crisp red apple.</figcaption>", "</figure>"), lang: "html", caption: "A figure with a caption" },
              {
                note: {
                  kind: "tip",
                  title: "Scale with one dimension",
                  html: "If you set only <code>width</code>, the browser keeps the image's proportions. If you set both width and height, make sure the ratio matches or the picture will look squashed."
                }
              }
            ]
          }
        ],
        playground: {
          mode: "html",
          title: "Picture the perfect apple",
          task: "The image file already exists at <code>assets/apple.svg</code>. Give the image a width of <code>140</code>, improve its alt text, and add a short caption using <code>&lt;figure&gt;</code> and <code>&lt;figcaption&gt;</code>.",
          html: code("<h1>Apple of the day</h1>", '<img src="assets/apple.svg" alt="An apple">')
        },
        check: {
          question: "Which alt text is best for a photo of a child holding a basket of apples?",
          options: ["image", "photo.jpg", "A child holding a wicker basket full of red apples.", "basket"],
          answer: 2,
          explain: "Good alt text describes the meaningful content in a short phrase. File names and single words do not help someone who cannot see the image."
        }
      },

      {
        id: "html-6",
        title: "Semantic HTML & structure",
        summary: "Replace generic boxes with meaningful landmarks that help people and search engines understand your page.",
        minutes: 6,
        goal: "Choose the right semantic element for a page header, navigation, main content, article, section and footer.",
        sections: [
          {
            title: "Boxes with meaning",
            blocks: [
              { p: "Two elements are used purely as generic containers: <code>&lt;div&gt;</code> for a block of content and <code>&lt;span&gt;</code> for a small piece of text inside a line. They say nothing about what is inside. Modern HTML gives us better-named containers, called <strong>semantic elements</strong>." },
              { code: code("<header>", "  <h1>Maya's Apple Stand</h1>", "  <nav>", '    <a href="#basket">Basket</a>', '    <a href="#order">Order</a>', "  </nav>", "</header>", "<main>", "  <section id=\"basket\">", "    <h2>Today's basket</h2>", "    <p>Two apples, picked this morning.</p>", "  </section>", "</main>", "<footer>", "  <p>Open daily, 9 to 5.</p>", "</footer>"), lang: "html", caption: "A page built from meaningful landmarks" },
              { p: "A screen reader can jump straight to <code>&lt;main&gt;</code>, list the links in <code>&lt;nav&gt;</code>, or skip to <code>&lt;footer&gt;</code>. Search engines also get a clearer picture of the page." },
              {
                quiz: {
                  id: "html-6-m1",
                  question: "Which element should wrap the main content unique to this page?",
                  options: ["<code>&lt;div&gt;</code>", "<code>&lt;main&gt;</code>", "<code>&lt;section&gt;</code>", "<code>&lt;header&gt;</code>"],
                  answer: 1,
                  explain: "<code>&lt;main&gt;</code> holds the page's primary content and should normally appear once per page."
                }
              }
            ]
          },
          {
            title: "Section, article or div?",
            blocks: [
              { p: "Use <code>&lt;section&gt;</code> for a themed group of content, usually with a heading. Use <code>&lt;article&gt;</code> for something that makes sense on its own, like a blog post, a review, or a product card. Use <code>&lt;div&gt;</code> only when no semantic element fits." },
              { code: code("<main>", '  <section aria-labelledby="basket-title">', '    <h2 id="basket-title">Today\'s basket</h2>', "    <article>", "      <h3>Red apples</h3>", "      <p>Sweet, crisp and picked today.</p>", "    </article>", "    <article>", "      <h3>Green apples</h3>", "      <p>Sharp, juicy and great for pies.</p>", "    </article>", "  </section>", "</main>"), lang: "html", caption: "A section containing two self-contained articles" },
              {
                quiz: {
                  id: "html-6-m2",
                  question: "A product card that would still make sense if shared on its own is best wrapped in which element?",
                  options: ["<code>&lt;article&gt;</code>", "<code>&lt;span&gt;</code>", "<code>&lt;footer&gt;</code>", "<code>&lt;nav&gt;</code>"],
                  answer: 0,
                  explain: "<code>&lt;article&gt;</code> is for self-contained content. A product card qualifies; a small inline word would use <code>&lt;span&gt;</code>."
                }
              }
            ]
          },
          {
            title: "Other helpful landmarks",
            blocks: [
              { p: "Here is a quick reference you can come back to. You do not have to use every element on every page — choose the ones that match your content." },
              {
                table: {
                  headers: ["Element", "Use it for"],
                  rows: [
                    ["<code>&lt;header&gt;</code>", "Introductory content or navigation for the page or a section"],
                    ["<code>&lt;nav&gt;</code>", "A major group of navigation links"],
                    ["<code>&lt;main&gt;</code>", "The unique main content of the page"],
                    ["<code>&lt;section&gt;</code>", "A themed grouping of content, usually with a heading"],
                    ["<code>&lt;article&gt;</code>", "Self-contained content that could stand alone"],
                    ["<code>&lt;aside&gt;</code>", "Content related to the main idea, like a sidebar or tip"],
                    ["<code>&lt;footer&gt;</code>", "Closing information: contact details, copyright, related links"]
                  ]
                }
              },
              {
                note: {
                  kind: "info",
                  title: "No div soup",
                  html: "A <code>&lt;div&gt;</code> is not wrong — it is simply the last choice. Reach for a semantic element first, and use <code>&lt;div&gt;</code> when you only need a box for styling."
                }
              }
            ]
          }
        ],
        playground: {
          mode: "html",
          title: "Add landmarks to the stand",
          task: "The page already has a <code>&lt;header&gt;</code> and <code>&lt;main&gt;</code>. Wrap the tagline inside the header in <code>&lt;nav&gt;</code>, and add a <code>&lt;footer&gt;</code> with a paragraph saying <code>Open daily from 9 to 5.</code>",
          html: code("<header>", "  <h1>Maya's Apple Stand</h1>", "  <p>Fresh fruit every day</p>", "</header>", "<main>", "  <article>", "    <h2>Today's basket</h2>", "    <p>2 apples, picked this morning.</p>", "  </article>", "</main>")
        },
        check: {
          question: "Which element is the best choice for the closing section of a page, with opening hours and contact details?",
          options: ["<code>&lt;div class=\"footer\"&gt;</code>", "<code>&lt;section&gt;</code>", "<code>&lt;footer&gt;</code>", "<code>&lt;bottom&gt;</code>"],
          answer: 2,
          explain: "<code>&lt;footer&gt;</code> is the semantic element for closing information such as hours, contact details and copyright."
        }
      },

      {
        id: "html-7",
        title: "Forms & inputs",
        summary: "Collect information from visitors with labelled fields, useful input types and clear buttons.",
        minutes: 7,
        goal: "Build an accessible form with properly connected labels, the right input types and required fields.",
        sections: [
          {
            title: "A form is a conversation",
            blocks: [
              { p: "A form asks the visitor for information. Every field sits inside a <code>&lt;form&gt;</code> element. HTML describes the fields and basic rules; JavaScript or a server is needed later to actually send or store the answers." },
              { p: "Always pair an <code>&lt;input&gt;</code> with a <code>&lt;label&gt;</code>. Give the input an <code>id</code> and set the label's <code>for</code> attribute to the same value. That tells the browser — and screen readers — which label belongs to which field." },
              { code: code('<form action="/order" method="post">', '  <label for="customer">Your name</label>', '  <input id="customer" name="customer" type="text" placeholder="Maya" required>', '  <button type="submit">Order apples</button>', "</form>"), lang: "html", caption: "A labelled text field and submit button" },
              {
                quiz: {
                  id: "html-7-m1",
                  question: "How do you connect a <code>&lt;label&gt;</code> to an input?",
                  options: ["Give both the same <code>class</code>", "Make the label's <code>for</code> match the input's <code>id</code>", "Put them in the same <code>&lt;form&gt;</code> only", "Make the <code>name</code> match the <code>type</code>"],
                  answer: 1,
                  explain: "The label's <code>for</code> attribute must equal the input's <code>id</code>. Clicking the label then focuses the field, and screen readers announce them together."
                }
              }
            ]
          },
          {
            title: "Pick the right input type",
            blocks: [
              { p: "The <code>type</code> attribute changes how an input behaves. <code>email</code> checks for an email shape, <code>number</code> allows numeric input (with optional <code>min</code> and <code>max</code>), and on phones the keyboard adapts to the expected answer." },
              { code: code("<form>", '  <label for="apples">How many apples?</label>', '  <input id="apples" name="apples" type="number" min="1" max="12" value="2" required>', "", '  <label for="kind">Which kind?</label>', '  <select id="kind" name="kind">', '    <option value="red">Red apples</option>', '    <option value="green">Green apples</option>', "  </select>", "", '  <label for="note">Delivery note</label>', '  <textarea id="note" name="note" rows="3"></textarea>', '  <button type="submit">Send order</button>', "</form>"), lang: "html", caption: "Number, select and textarea fields" },
              { p: "<code>placeholder</code> shows a faint hint inside the field, but it disappears once typing starts and is not a label. Use a real <code>&lt;label&gt;</code> every time. Add <code>required</code> when the browser should block an empty submission." },
              {
                quiz: {
                  id: "html-7-m2",
                  question: "Which input type is best for the question “How many apples do you want?”",
                  options: ["<code>text</code>", "<code>email</code>", "<code>number</code>", "<code>password</code>"],
                  answer: 2,
                  explain: "<code>type=\"number\"</code> gives a numeric keyboard, spinner controls and validation, and works with <code>min</code> and <code>max</code>."
                }
              }
            ]
          },
          {
            title: "Grouping and good form habits",
            blocks: [
              { p: "For a small set of choices, wrap each option in its own label so the text is clickable. Buttons inside a form default to submitting it, so give other buttons <code>type=\"button\"</code>." },
              { code: code("<form>", "  <fieldset>", "    <legend>Packaging</legend>", '    <label><input type="radio" name="pack" value="bag" checked> Paper bag</label>', '    <label><input type="radio" name="pack" value="box"> Gift box</label>', "  </fieldset>", '  <label><input type="checkbox" name="newsletter"> Send me apple news</label>', '  <button type="submit">Place order</button>', "</form>"), lang: "html", caption: "Radio buttons and a checkbox, each with a label" },
              {
                note: {
                  kind: "warning",
                  title: "name matters when submitting",
                  html: "An input without a <code>name</code> attribute is left out of the form data. <code>id</code> connects the label; <code>name</code> names the value that gets sent."
                }
              }
            ]
          }
        ],
        playground: {
          mode: "html",
          title: "Take an apple order",
          task: "Fix the form: connect each label to its input with matching <code>for</code> and <code>id</code> values. Change the apple field to <code>type=\"number\"</code> with <code>min=\"1\"</code>, and add <code>name</code> attributes to both inputs.",
          html: code("<h1>Order apples</h1>", "<form>", '  <label for="name">Your name</label>', '  <input id="name" type="text">', '  <label for="count">How many apples?</label>', '  <input id="count" type="text">', '  <button type="submit">Send order</button>', "</form>")
        },
        check: {
          question: "Which attribute gives an input its key in the data that is sent when a form is submitted?",
          options: ["<code>id</code>", "<code>for</code>", "<code>name</code>", "<code>placeholder</code>"],
          answer: 2,
          explain: "The <code>name</code> attribute is used as the key when form data is sent. <code>id</code> is for connecting labels and JavaScript; <code>for</code> belongs on the label."
        }
      },

      {
        id: "html-8",
        title: "Tables & your first full page",
        summary: "Present rows and columns clearly, then combine everything into Maya's Apple Stand page.",
        minutes: 8,
        goal: "Build an accessible data table and assemble a complete page using semantic elements, a table and a form.",
        sections: [
          {
            title: "Tables are for data",
            blocks: [
              { p: "Use a table when information naturally has rows and columns — like a price list. Do not use tables to lay out a whole page; CSS will handle layout. A clear table starts with <code>&lt;table&gt;</code>, an optional <code>&lt;caption&gt;</code>, and rows made with <code>&lt;tr&gt;</code>." },
              { p: "Header cells use <code>&lt;th&gt;</code>; ordinary data cells use <code>&lt;td&gt;</code>. Group header rows in <code>&lt;thead&gt;</code> and data rows in <code>&lt;tbody&gt;</code>. Add <code>scope=\"col\"</code> to column headers so screen readers can connect each value to its heading." },
              { code: code("<table>", "  <caption>Apple prices</caption>", "  <thead>", "    <tr>", '      <th scope="col">Apple</th>', '      <th scope="col">Price</th>', "    </tr>", "  </thead>", "  <tbody>", "    <tr>", "      <td>Red apple</td>", "      <td>$1</td>", "    </tr>", "    <tr>", "      <td>Green apple</td>", "      <td>$1.20</td>", "    </tr>", "  </tbody>", "</table>"), lang: "html", caption: "A small, accessible price table" },
              {
                quiz: {
                  id: "html-8-m1",
                  question: "In a table, which element creates a header cell?",
                  options: ["<code>&lt;td&gt;</code>", "<code>&lt;th&gt;</code>", "<code>&lt;tr&gt;</code>", "<code>&lt;caption&gt;</code>"],
                  answer: 1,
                  explain: "<code>&lt;th&gt;</code> is a table header cell. <code>&lt;td&gt;</code> is a data cell, <code>&lt;tr&gt;</code> is a row, and <code>&lt;caption&gt;</code> titles the table."
                }
              }
            ]
          },
          {
            title: "Spanning cells",
            blocks: [
              { p: "Sometimes one cell should stretch across multiple columns or rows. <code>colspan</code> stretches across columns; <code>rowspan</code> stretches down rows. Use them sparingly — simple tables are easier to read." },
              { code: code("<table>", "  <caption>Basket total</caption>", "  <tbody>", "    <tr>", '      <th scope="row">Red apples</th>', "      <td>2</td>", "      <td>$2.00</td>", "    </tr>", "    <tr>", '      <th scope="row">Green apples</th>', "      <td>1</td>", "      <td>$1.20</td>", "    </tr>", "    <tr>", '      <th scope="row" colspan="2">Total</th>', "      <td>$3.20</td>", "    </tr>", "  </tbody>", "</table>"), lang: "html", caption: "A row header and a colspan total" },
              {
                quiz: {
                  id: "html-8-m2",
                  question: "Which attribute makes a table cell stretch across two columns?",
                  options: ["<code>rowspan=\"2\"</code>", "<code>colspan=\"2\"</code>", "<code>span=\"2\"</code>", "<code>width=\"2\"</code>"],
                  answer: 1,
                  explain: "<code>colspan=\"2\"</code> makes a cell span two columns. <code>rowspan</code> spans rows instead."
                }
              }
            ]
          },
          {
            title: "Putting it together: Maya's Apple Stand",
            blocks: [
              { p: "You now know enough HTML to build a real page. Read this complete example from top to bottom. Notice how each semantic element has a clear job: header and navigation, main content, a price table, an order form, and a footer." },
              { code: code("<!DOCTYPE html>", "<html lang=\"en\">", "<head>", '  <meta charset="UTF-8">', '  <meta name="viewport" content="width=device-width, initial-scale=1.0">', "  <title>Maya's Apple Stand</title>", "</head>", "<body>", "  <header>", "    <h1>Maya's Apple Stand</h1>", "    <nav>", '      <a href="#basket">Basket</a>', '      <a href="#prices">Prices</a>', '      <a href="#order">Order</a>', "    </nav>", "  </header>", "", "  <main>", '    <section id="basket">', "      <h2>Today's basket</h2>", "      <p>We have <strong>2 apples</strong> in the basket today.</p>", "    </section>", "", '    <section id="prices">', "      <h2>Prices</h2>", "      <table>", "        <caption>Apple prices</caption>", "        <thead>", "          <tr><th scope=\"col\">Apple</th><th scope=\"col\">Price</th></tr>", "        </thead>", "        <tbody>", "          <tr><td>Red apple</td><td>$1</td></tr>", "          <tr><td>Green apple</td><td>$1.20</td></tr>", "        </tbody>", "      </table>", "    </section>", "", '    <section id="order">', "      <h2>Order apples</h2>", '      <form action="/order" method="post">', '        <label for="name">Your name</label>', '        <input id="name" name="name" type="text" required>', '        <label for="count">How many apples?</label>', '        <input id="count" name="count" type="number" min="1" value="2" required>', '        <button type="submit">Send order</button>', "      </form>", "    </section>", "  </main>", "", "  <footer>", "    <p>Open daily from 9 to 5. 12 Orchard Lane.</p>", "  </footer>", "</body>", "</html>"), lang: "html", caption: "The complete Apple Stand page" },
              {
                note: {
                  kind: "tip",
                  title: "Your turn to improve it",
                  html: "Try adding an image of an apple in the basket section, a second paragraph, or a link in the footer. When you are ready, move on to CSS to make the page look beautiful."
                }
              }
            ]
          }
        ],
        playground: {
          mode: "html",
          title: "Finish the Apple Stand",
          task: "Add a price table inside the main section with two columns (Apple, Price) and two apples, then add a <code>&lt;footer&gt;</code> with opening hours. Use semantic elements.",
          html: code("<!DOCTYPE html>", "<html lang=\"en\">", "<head>", "  <title>Maya's Apple Stand</title>", "</head>", "<body>", "  <header>", "    <h1>Maya's Apple Stand</h1>", "    <nav>", '      <a href="#basket">Basket</a>', '      <a href="#order">Order</a>', "    </nav>", "  </header>", "  <main>", '    <section id="basket">', "      <h2>Today's basket</h2>", "      <p>We have <strong>2 apples</strong> in the basket today.</p>", "    </section>", "  </main>", "</body>", "</html>")
        },
        check: {
          question: "Which element gives a table a short title that describes what the data is about?",
          options: ["<code>&lt;thead&gt;</code>", "<code>&lt;caption&gt;</code>", "<code>&lt;th&gt;</code>", "<code>&lt;title&gt;</code>"],
          answer: 1,
          explain: "<code>&lt;caption&gt;</code> is placed right after <code>&lt;table&gt;</code> and gives the table a title. <code>&lt;thead&gt;</code> groups header rows, and <code>&lt;th&gt;</code> is a single header cell."
        }
      }
    ],
    exam: {
      title: "HTML Exam",
      minutes: 15,
      passMark: 70,
      description: "A 12-question check of everything from page structure and text to links, images, semantics, forms and tables.",
      questions: [
        {
          lessonId: "html-1",
          question: "What does HTML stand for?",
          options: ["HyperText Markup Language", "High-level Text Machine Language", "Hyperlink and Text Management Language", "Home Tool Markup Language"],
          answer: 0,
          explain: "HTML stands for HyperText Markup Language. It marks up content with tags that describe structure and meaning."
        },
        {
          lessonId: "html-2",
          question: "Which element contains everything a visitor can see on the page?",
          options: ["<head>", "<title>", "<body>", "<meta>"],
          answer: 2,
          explain: "Visible page content lives inside <body>. The <head> holds information about the page, such as its title and character set."
        },
        {
          lessonId: "html-2",
          question: "Where should the <title> element go?",
          options: ["At the bottom of <body>", "Inside <head>", "Inside the first <h1>", "After </html>"],
          answer: 1,
          explain: "The page title belongs in <head>. It appears in the browser tab and is not part of the visible page content."
        },
        {
          lessonId: "html-3",
          question: "Which heading level is the most important on a page?",
          options: ["<h6>", "<h4>", "<h2>", "<h1>"],
          answer: 3,
          explain: "<h1> is the top-level heading. Use it for the page's main topic and use lower levels for subsections."
        },
        {
          lessonId: "html-3",
          question: "Which element shows that a phrase is important, not merely styled in bold?",
          options: ["&lt;strong&gt;", "&lt;b&gt;", "&lt;big&gt;", "&lt;br&gt;"],
          answer: 0,
          explain: "&lt;strong&gt; marks important text. &lt;b&gt; draws attention to text without giving it extra importance."
        },
        {
          lessonId: "html-4",
          question: "Which element creates a bulleted list?",
          options: ["<ol>", "<ul>", "<li>", "<dl>"],
          answer: 1,
          explain: "<ul> creates an unordered (bulleted) list. Each item inside it is an <li>."
        },
        {
          lessonId: "html-4",
          question: "Which attribute holds the destination of a link?",
          options: ["src", "alt", "href", "target"],
          answer: 2,
          explain: "The href attribute holds the URL or path the link points to. The src attribute is for resources such as images."
        },
        {
          lessonId: "html-5",
          question: "What is the main purpose of the alt attribute on an image?",
          options: ["To set the image width", "To provide a text alternative for people who cannot see the image", "To choose the image file type", "To make the image load faster"],
          answer: 1,
          explain: "alt gives a meaningful text alternative for screen reader users and is shown if the image fails to load."
        },
        {
          lessonId: "html-6",
          question: "Which element is best for a self-contained blog post or product card?",
          options: ["<article>", "<span>", "<nav>", "<footer>"],
          answer: 0,
          explain: "<article> is for self-contained content that would still make sense on its own, such as a blog post or product card."
        },
        {
          lessonId: "html-7",
          question: "How do you correctly connect a label to a text input?",
          options: ["Use the same class on both", "Set the label's for attribute to the input's id", "Set the label's name to the input's type", "Place the label after the form"],
          answer: 1,
          explain: "The label's for attribute must match the input's id. This links them for mouse clicks and assistive technology."
        },
        {
          lessonId: "html-7",
          question: "Which input type is best for entering the number of apples in an order?",
          options: ["type=\"text\"", "type=\"email\"", "type=\"number\"", "type=\"password\""],
          answer: 2,
          explain: "type=\"number\" is designed for numeric values and supports min, max and step."
        },
        {
          lessonId: "html-8",
          question: "Which element creates a header cell in a table?",
          options: ["<td>", "<tr>", "<caption>", "<th>"],
          answer: 3,
          explain: "<th> marks a header cell. <td> marks a data cell, <tr> marks a row, and <caption> titles the table."
        }
      ]
    }
  });
})();
