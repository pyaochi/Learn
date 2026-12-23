/* Key takeaways for the publishing, storage, design-pattern and applied Python lessons. */
Object.assign(window.ZTC_TAKEAWAYS, {
  "html-18": "Name the home page <code>index.html</code>, keep folder names and capitals consistent, and test the live site — not only the copy on your computer. A static host cannot keep secrets or store form data by itself.",
  "css-18": "Build pages from recognizable sections: a flex header, a centered hero and an auto-fitting card grid. Use real links and buttons, keep focus outlines, and let content decide the breakpoints.",
  "js-20": "Memory disappears on reload. localStorage, sessionStorage, cookies and IndexedDB stay in one browser; orders, accounts and stock belong in a server database. Never store passwords or payment details in browser storage.",
  "js-21": "Wrap saved data behind a small module with a version, a try/catch and shape checks. Always return a safe default, and keep working in memory if saving fails.",
  "oop-17": "Use a class when several operations share state and must protect the same rules. For a one-off calculation, a plain function is simpler and easier to test.",
  "oop-18": "Factory chooses what to create, strategy swaps a rule and observer notifies subscribers. Add a pattern when the variation is real, not to make a small program look sophisticated.",
  "py-20": "A route maps a method and path to a handler that returns a status code and a body. GET reads, POST creates, 200/201/404 tell the client what happened, and real frameworks convert your data to JSON.",
  "py-21": "Clean data before summarizing it. Parse numbers carefully, skip invalid rows with a record of what was excluded, and remember that the median resists outliers better than the mean.",
  "py-22": "Grouping means adding each row to a running total under a key. pandas gives you named columns and groupby; NumPy gives fast arrays; charts should have labels, units and an honest axis.",
  "py-23": "Features are inputs and labels are the answers. Training shows examples; prediction compares new data; a held-out test set tells you whether the model generalizes. AI outputs still need human review.",
  "py-24": "Automation follows discover → filter → process → move/write → log. Make it idempotent, add a dry run, test on a copy and move files to a backup instead of deleting them.",
  "py-25": "Prefer an API to scraping, check robots.txt and terms, and respect rate limits. A 429 means slow down. Keep API keys in environment variables, never in shared code.",
  "py-26": "A trustworthy report includes its date, source, totals and skipped rows. Guard empty data before calling max(), and keep raw input, processing and output separate.",
  "py-27": "A virtual environment isolates packages; requirements.txt records them. Commit tests and configuration examples, ignore .venv and .env, and rotate any secret that leaks. Debug mode stays off in production."
});
