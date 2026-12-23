/* Lessons that turn finished files into a published site and assemble common page patterns. */
(() => {
  const add = ZTC.workshop;

  /* HTML: publishing */
  const html = ZTC_COURSES.find(course => course.id === "html");
  html.lateStart = html.lessons.length;
  html.lateHeading = "Publish your work";
  html.outcomes.push("Put a finished site online with working links and a launch checklist");
  html.summary = "Build the skeleton of every webpage, from your first tag to a responsive site you can publish.";
  html.description += " Finally, you will choose a host, publish a finished site and check it on real devices.";

  add("html", "Publish your first website", "Put your HTML and CSS files online with working links, then test the live site on a phone and with a keyboard.",
    "You have built pages on your computer. A website becomes public when its files are copied to a web server with an address. The server sends each file to a visitor’s browser when that browser requests it. Nothing about the HTML changes — only where the files live and how visitors reach them. A small site usually has an <code>index.html</code>, other pages such as <code>contact.html</code>, a <code>css/</code> folder and an <code>assets/</code> folder.",
    `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Maya's Apple Stand</title>
  <meta name="description" content="Fresh apples and pears from the Saturday market.">
  <link rel="icon" href="assets/apple.svg" type="image/svg+xml">
  <link rel="stylesheet" href="css/styles.css">
</head>
<body>
  <main>
    <h1>Maya's Apple Stand</h1>
    <p>Fresh apples and pears every Saturday.</p>
    <a href="contact.html">Find the stall</a>
  </main>
</body>
</html>`,
    ["The folder keeps the same shape online. A host opens <code>index.html</code> when someone visits your address, so that file is your home page. Relative paths such as <code>css/styles.css</code> keep working after upload because the folders travel together.",
     "A typical page head adds a description for search results, a favicon for the tab and a stylesheet link. A static host such as GitHub Pages, Netlify or Cloudflare Pages can serve these files without a server-side language. You upload or connect a repository, and the host gives you an HTTPS address.",
     "<strong>Launch checklist:</strong> open every link, check every image, read the page on a narrow screen, zoom to 200%, tab through the controls, confirm the tab title and description, and make sure no private keys appear in the source."],
    ["A site folder contains <code>home.html</code> but no <code>index.html</code>. What happens at the site’s root address?", "Often a 404 or directory listing because the host looks for index.html", "The host automatically renames home.html", "The browser creates an index page", "index.html is the conventional default document; give the home page that exact lowercase name."],
    "Choose a host and a path strategy",
    ["For a first static site, create a free account on GitHub Pages, Netlify Drop or Cloudflare Pages. Upload the whole folder, not a single HTML file. If you use Git, put <code>index.html</code>, <code>css/</code> and <code>assets/</code> in the repository and enable Pages for the main branch.",
     "A custom domain is optional. Buy one from a registrar and point its DNS records to the host; the host then issues an HTTPS certificate. Without a custom domain, the host’s free subdomain is fine for learning. Keep a copy of the folder on your computer and redeploy after edits.",
     "Server-side behaviour is separate. A static host sends files; it cannot store a form submission or remember a login by itself. Use a form service, a serverless function or your own API for that. Never put an API key or password in HTML or JavaScript that visitors can download."],
    "Never upload a folder link or a path such as <code>file:///C:/Users/...</code>. Those work only on your own computer. Use relative paths inside the project.",
    ["Add a meta description and a footer to this page. The footer should contain a link to contact.html. Press Run code to check the preview.",
      '<main>\n  <h1>Maya\'s Apple Stand</h1>\n  <p>Fresh apples every Saturday.</p>\n</main>',
      null,
      '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>Maya\'s Apple Stand</title>\n  <meta name="description" content="Fresh apples and pears from the Saturday market.">\n</head>\n<body>\n  <main>\n    <h1>Maya\'s Apple Stand</h1>\n    <p>Fresh apples every Saturday.</p>\n  </main>\n  <footer>\n    <p><a href="contact.html">Find the stall</a></p>\n  </footer>\n</body>\n</html>'],
    ["Which file name does a web host normally open for the home page?", "index.html", "home-page.txt", "style.css", "index.html is the default document at the root of a folder."],
    ["Where is the safest place for an API key in a static website?", "Nowhere in the public HTML or JavaScript", "In an HTML comment", "In the stylesheet", "Anyone can read the files a static site serves, so secrets need a server or serverless function."]);

  /* CSS: common page patterns */
  const css = ZTC_COURSES.find(course => course.id === "css");
  css.lateStart = css.lessons.length;
  css.lateHeading = "Assemble a real page";
  css.outcomes.push("Combine header, hero and card patterns into a responsive page");
  css.summary = "Turn plain HTML into a clear, responsive design with selectors, the box model, Flexbox, Grid and real page patterns.";
  css.description += " You will finish by assembling a responsive header, hero and card grid.";

  const patternHtml = `<header class="site-head">
  <a class="brand" href="#">Maya's Apples</a>
  <nav aria-label="Main">
    <a href="#shop">Shop</a>
    <a href="#visit">Visit</a>
  </nav>
</header>
<main>
  <section class="hero">
    <h1>Fresh apples every Saturday</h1>
    <p>Two apples for $3. Grown a few miles away.</p>
    <a class="button" href="#shop">See this week's fruit</a>
  </section>
  <section class="cards" id="shop">
    <article><h2>Gala</h2><p>Crisp and sweet.</p></article>
    <article><h2>Fuji</h2><p>Firm and juicy.</p></article>
    <article><h2>Pears</h2><p>Soft and fragrant.</p></article>
  </section>
</main>`;

  add("css", "Common website patterns: navbar, hero & cards", "Assemble a responsive header, hero section and card grid using the flexbox, grid and media query skills you already know.",
    "Most small business pages repeat the same few shapes: a header with a brand and links, a large introduction with one clear action, and a grid of cards. Recognizing the pattern makes a new page faster to build because you can choose a layout for each section instead of guessing at the whole page.",
    `<style>
  .site-head {
    display: flex; flex-wrap: wrap; gap: 12px;
    align-items: center; justify-content: space-between;
    padding: 16px 24px;
  }
  .site-head nav { display: flex; gap: 18px; }
  .hero { max-width: 720px; margin: 0 auto; padding: 56px 24px; text-align: center; }
  .hero h1 { font-size: clamp(1.8rem, 5vw, 3rem); }
  .cards {
    display: grid; gap: 16px; padding: 0 24px 48px;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  }
  .cards article { padding: 20px; border: 1px solid #ddd; border-radius: 12px; }
</style>
<header class="site-head">
  <a class="brand" href="#">Maya's Apples</a>
  <nav aria-label="Main"><a href="#shop">Shop</a><a href="#visit">Visit</a></nav>
</header>
<section class="hero">
  <h1>Fresh apples every Saturday</h1>
  <p>Two apples for $3.</p>
</section>
<section class="cards" id="shop">
  <article><h2>Gala</h2><p>Crisp and sweet.</p></article>
  <article><h2>Fuji</h2><p>Firm and juicy.</p></article>
  <article><h2>Pears</h2><p>Soft and fragrant.</p></article>
</section>`,
    ["The header is one flex row. <code>justify-content: space-between</code> pushes the brand and navigation apart, and <code>flex-wrap: wrap</code> lets the navigation move to a second line when the viewport is narrow. The navigation itself is a flex row with a gap between links.",
     "The hero limits its line length with a maximum width, centers itself with auto margins and scales its heading with <code>clamp()</code>. The card grid uses <code>auto-fit</code> and <code>minmax()</code>, so the browser fits as many 220px-wide columns as it can and stretches them to fill the row.",
     "Resize the preview slowly. At narrow widths the cards stack; at wider widths they sit side by side. Add a fourth card and watch the columns rebalance without a new media query. If the navigation ever grows past a few links, a real menu button with JavaScript is clearer than squeezing links into a row."],
    ["A card container is 700px wide with three 16px gaps available. Each column must be at least 220px and can grow equally. How many columns fit?", "3", "2", "4", "Three minimums plus two gaps need 3 × 220 + 2 × 16 = 692px, which fits; four would need more than 700px."],
    "Keep the patterns accessible",
    ["Use a real <code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code> and <code>&lt;main&gt;</code>. Give the navigation an <code>aria-label</code> when there could be more than one. Each section gets one clear heading, and every link has text that makes sense out of context.",
     "A link styled as a button is still an anchor: use it to go somewhere. Use a real <code>&lt;button&gt;</code> for actions such as opening a menu or adding to a basket. Make sure <code>:focus-visible</code> outlines remain visible, contrast passes, and no information depends on hover alone. Cards should contain a normal link rather than an entire <code>&lt;div&gt;</code> with a click handler.",
     "If you add a mobile menu, use a button with <code>aria-expanded</code> and toggle a real hidden state. The <code>&lt;details&gt;</code> element offers a no-JavaScript disclosure when one menu is enough."],
    "Making a whole card clickable with a <code>&lt;div onclick&gt;</code> leaves keyboard and screen-reader users stuck. Put a normal link inside the card and let its text describe the destination.",
    ["Complete the header and card grid. The header should place the brand and navigation on one row with space between them, and the three cards should form columns automatically. Resize the preview.",
      `.site-head {
  padding: 16px 24px;
}
.site-head nav {
  gap: 18px;
}
.cards {
  padding: 0 24px 48px;
}
.cards article {
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 12px;
}`,
      patternHtml,
      `.site-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 16px 24px;
}
.site-head nav {
  display: flex;
  gap: 18px;
}
.cards {
  display: grid;
  gap: 16px;
  padding: 0 24px 48px;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
}
.cards article {
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 12px;
}`],
    ["Which declaration places the brand and navigation at opposite ends of a flex row?", "justify-content: space-between", "align-items: center", "flex-wrap: wrap", "space-between distributes the free space between the items along the main axis."],
    ["Which layout is best for a row of product cards that should wrap into as many columns as fit?", "Grid with repeat(auto-fit, minmax(220px, 1fr))", "A fixed three-column grid at every width", "Absolute positioning", "Auto-fit with a minimum lets the browser choose the column count from the available width."]);
})();
