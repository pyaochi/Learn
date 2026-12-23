/* Guided project 6: automate a daily sales report with Skulpt-safe Python. */
(function () {
  const project = ZTC.project;
  const code = ZTC.code;

  const SALES = "sales = [(\"apple\", 3, 0.4), (\"pear\", 2, 0.55), (\"plum\", 4, 0.25)]";

  const TOTALS = code(
    SALES,
    "",
    "totals = {}",
    "for name, qty, price in sales:",
    "    totals[name] = round(totals.get(name, 0) + qty * price, 2)"
  );

  const RAW_ROWS = code(
    "raw = [",
    "    (\"apple\", \"3\", \"0.40\"),",
    "    (\"pear\", \"two\", \"0.55\"),",
    "    (\"plum\", \"4\", \"0.25\"),",
    "    (\"apple\", \"1\", \"-0.40\"),",
    "]",
    "totals = {}",
    "valid = 0",
    "",
    "for name, qty_text, price_text in raw:"
  );
  const CLEANED = code(
    RAW_ROWS,
    "    try:",
    "        qty = int(qty_text)",
    "        price = float(price_text)",
    "        if qty <= 0 or price < 0:",
    "            raise ValueError(\"out of range\")",
    "    except ValueError:",
    "        continue",
    "    totals[name] = totals.get(name, 0) + qty * price",
    "    valid += 1"
  );

  project({
    id: "sales-report",
    title: "Automate a daily sales report",
    kicker: "Real-world project · Python",
    summary: "Turn rows of market sales into a tidy report: totals, revenue per fruit, a best seller, messy-data recovery and a dated filename.",
    minutes: 50,
    level: "Intermediate",
    subjects: ["python"],
    skills: ["Tuples & dictionaries", "Loops", "f-strings", "Exception handling"],
    accent: "#2c6e7f",
    tint: "#e0eff2",
    steps: [
      {
        title: "Total the day's revenue",
        summary: "Walk through sales rows and add quantity times price.",
        body: [
          { p: "Each row in <code>sales</code> is a tuple: <code>(fruit, quantity, price)</code>. Unpacking the tuple in a <code>for</code> loop gives each value a clear name, and a running total collects the revenue." }
        ],
        lab: {
          mode: "python",
          title: "Add up every sales row",
          task: "Complete the loop so each row adds <code>qty * price</code> to <code>total</code>. The program prints the total with two decimals; the output should be <code>3.30</code>.",
          python: code(
            SALES,
            "",
            "total = 0",
            "# TODO: loop over sales and add qty * price to total.",
            "",
            "print(f\"{total:.2f}\")"
          ),
          expected: "3.30",
          checks: [
            { label: "A for loop walks through sales", pattern: "for\\s+[^:\\n]+\\s+in\\s+sales\\s*:" },
            { label: "Quantity times price is added to total", pattern: "total\\s*\\+=\\s*[^\\n]*\\*\\s*[^\\n]*" },
            { label: "The total is printed with two decimals", pattern: "print\\(\\s*f[\"']\\{total:\\.2f\\}[\"']\\s*\\)" }
          ],
          hint: "Write <code>for name, qty, price in sales:</code> and indent <code>total += qty * price</code> underneath. Indentation is what marks the body of the loop in Python.",
          explain: "Unpacking keeps the code readable: <code>qty</code> and <code>price</code> are easier to follow than <code>row[1]</code> and <code>row[2]</code>. Adding to <code>total</code> inside the loop produces a running sum.",
          solutionLang: "python",
          solution: code(
            SALES,
            "",
            "total = 0",
            "for name, qty, price in sales:",
            "    total += qty * price",
            "",
            "print(f\"{total:.2f}\")"
          )
        }
      },
      {
        title: "Group revenue by fruit",
        summary: "Use a dictionary to combine rows that share a name.",
        body: [
          { p: "A shop sells more than one row of the same fruit in a day. A dictionary maps each fruit name to its revenue so all rows for “apple” add up in one place." }
        ],
        lab: {
          mode: "python",
          title: "Accumulate totals in a dictionary",
          task: "Inside the loop, add each row's <code>qty * price</code> to <code>totals[name]</code>. The starter then prints every fruit in alphabetical order, one per line: <code>apple: 1.20</code>, <code>pear: 1.10</code>, <code>plum: 1.00</code>.",
          python: code(
            SALES,
            "",
            "totals = {}",
            "",
            "# Group revenue by fruit name.",
            "for name, qty, price in sales:",
            "    # TODO: add qty * price to totals[name]",
            "    pass",
            "",
            "# Print one line per fruit in alphabetical order.",
            "for name in sorted(totals):",
            "    print(f\"{name}: {totals[name]:.2f}\")"
          ),
          expected: code("apple: 1.20", "pear: 1.10", "plum: 1.00"),
          checks: [
            { label: "Each row stores a value under totals[name]", pattern: "totals\\s*\\[\\s*name\\s*\\]\\s*=" },
            { label: "Existing totals are read with totals.get()", pattern: "totals\\.get\\s*\\(" },
            { label: "Rows are rounded to avoid floating-point noise", pattern: "round\\s*\\(" }
          ],
          hint: "Replace <code>pass</code> with <code>totals[name] = round(totals.get(name, 0) + qty * price, 2)</code>. <code>get(name, 0)</code> returns 0 the first time a fruit appears.",
          explain: "<code>dict.get(key, default)</code> handles the first occurrence without an <code>if</code> statement. Rounding each addition to two decimals keeps the printed values tidy, and iterating over <code>sorted(totals)</code> makes the output order predictable.",
          solutionLang: "python",
          solution: code(SALES, "", TOTALS, "", "for name in sorted(totals):", "    print(f\"{name}: {totals[name]:.2f}\")")
        }
      },
      {
        title: "Find the best seller",
        summary: "Ask questions of the dictionary with max() and a generator expression.",
        body: [
          { p: "Now that revenue is grouped, a few one-line expressions answer management's questions: which fruit earned the most, and how many fruits crossed the $1.00 mark?" }
        ],
        lab: {
          mode: "python",
          title: "Compute the headline numbers",
          task: "Complete <code>best</code> so it is the fruit name with the highest revenue (use <code>max(totals, key=totals.get)</code>) and <code>over_one</code> so it counts fruits whose revenue is strictly greater than 1.00 (use <code>sum(1 for value in totals.values() if value &gt; 1)</code>). The output should be <code>Best seller: apple ($1.20)</code> and <code>2 lines over $1.00</code>.",
          python: code(
            TOTALS,
            "",
            "best = \"apple\"  # TODO: replace with the fruit with the highest revenue",
            "over_one = 0  # TODO: count fruits whose revenue is greater than 1.00",
            "",
            "print(f\"Best seller: {best} (${totals[best]:.2f})\")",
            "print(f\"{over_one} lines over $1.00\")"
          ),
          expected: code("Best seller: apple ($1.20)", "2 lines over $1.00"),
          checks: [
            { label: "best uses max() with totals.get as the key", pattern: "max\\s*\\(\\s*totals\\s*,\\s*key\\s*=\\s*totals\\.get\\s*\\)" },
            { label: "over_one sums a generator that tests value > 1", pattern: "sum\\s*\\(\\s*1\\s+for\\s+\\w+\\s+in\\s+totals\\.values\\s*\\(\\s*\\)\\s+if\\s+[^\\n]+>\\s*1(?:\\.0)?\\s*\\)" }
          ],
          hint: "Replace the placeholders with <code>best = max(totals, key=totals.get)</code> and <code>over_one = sum(1 for value in totals.values() if value &gt; 1)</code>. Note the condition is <code>&gt;</code>, not <code>&gt;=</code>, because plum earned exactly 1.00.",
          explain: "<code>max()</code> with <code>key=</code> compares items by the value the key function returns. A generator expression inside <code>sum()</code> counts matches without building an intermediate list. Both scale to hundreds of fruits without changing a line.",
          solutionLang: "python",
          solution: code(TOTALS, "", "best = max(totals, key=totals.get)", "over_one = sum(1 for value in totals.values() if value > 1)", "", "print(f\"Best seller: {best} (${totals[best]:.2f})\")", "print(f\"{over_one} lines over $1.00\")")
        }
      },
      {
        title: "Clean messy data without crashing",
        summary: "Parse text into numbers and skip bad rows with try/except.",
        body: [
          { p: "Real exports are rarely perfect. The rows below arrive as text, including <code>\"two\"</code> where a number should be and a negative price. One bad row must not stop the whole report." },
          { note: { kind: "warning", title: "Catch the narrowest error", html: "Catch <code>ValueError</code>, the error raised by <code>int()</code> and <code>float()</code> for bad text, and by your own range check. Avoid a bare <code>except:</code> that would also hide unrelated bugs." } }
        ],
        lab: {
          mode: "python",
          title: "Parse, validate and skip",
          task: "Inside the loop, convert <code>qty_text</code> with <code>int()</code> and <code>price_text</code> with <code>float()</code>. Raise a <code>ValueError</code> if <code>qty &lt;= 0</code> or <code>price &lt; 0</code>, and catch <code>ValueError</code> to skip the row with <code>continue</code>. Rows that survive add <code>qty * price</code> to <code>totals[name]</code> and increase <code>valid</code> by 1. The output should be <code>valid rows: 2</code> and <code>total: 2.20</code>.",
          python: code(
            RAW_ROWS,
            "    # Parse and validate this row, then update totals and valid.",
            "    pass",
            "",
            "print(\"valid rows:\", valid)",
            "print(f\"total: {sum(totals.values()):.2f}\")"
          ),
          expected: code("valid rows: 2", "total: 2.20"),
          checks: [
            { label: "A try block parses and validates each row", pattern: "try\\s*:" },
            { label: "ValueError is caught and the row is skipped", pattern: "except\\s+ValueError\\s*:\\s*\\n\\s+continue" },
            { label: "Reject non-positive quantities and negative prices", pattern: "qty\\s*<=\\s*0\\s+or\\s+price\\s*<\\s*0" },
            { label: "Valid rows update totals and the valid counter", test: src => /totals\s*\[\s*name\s*\]\s*=/.test(src) && /valid\s*\+=\s*1/.test(src) }
          ],
          hint: "In the <code>try</code> block, parse with <code>int(qty_text)</code> and <code>float(price_text)</code>, then <code>if qty &lt;= 0 or price &lt; 0: raise ValueError(\"out of range\")</code>. In <code>except ValueError:</code> write <code>continue</code>. Keep the accumulation after the try/except so it only runs for valid rows.",
          explain: "String methods such as <code>int()</code> fail loudly with <code>ValueError</code> when given something like “two”. Raising the same error for impossible values means one handler cleans both malformed text and out-of-range numbers. The loop continues with the next row instead of abandoning the report.",
          solutionLang: "python",
          solution: code(
            CLEANED,
            "",
            "print(\"valid rows:\", valid)",
            "print(f\"total: {sum(totals.values()):.2f}\")"
          )
        }
      },
      {
        title: "Name the report and schedule it",
        summary: "Create a dated filename, then learn how to run the script every morning.",
        body: [
          { p: "A good report filename includes its date so yesterday's report is never overwritten. Python's <code>datetime</code> module formats dates with <code>isoformat()</code> — the same standard used by databases and spreadsheets." }
        ],
        lab: {
          mode: "python",
          title: "Build a dated filename",
          task: "Use the imported <code>date</code> to build the filename <code>report-2026-12-22.txt</code> from <code>day.isoformat()</code> and print it.",
          python: code(
            "from datetime import date",
            "",
            "day = date(2026, 12, 22)",
            "# TODO: build the filename with day.isoformat() and print it.",
            "print(\"report-TODO.txt\")"
          ),
          expected: "report-2026-12-22.txt",
          checks: [
            { label: "date is imported from datetime", pattern: "from\\s+datetime\\s+import\\s+date|import\\s+datetime" },
            { label: "The filename uses day.isoformat()", pattern: "isoformat\\s*\\(\\s*\\)" },
            { label: "The filename starts with report- and ends with .txt", pattern: "report-[\\s\\S]*\\.txt" }
          ],
          hint: "Try <code>filename = f\"report-{day.isoformat()}.txt\"</code> followed by <code>print(filename)</code>.",
          explain: "ISO dates (year-month-day) sort correctly as plain text, which makes filenames easy to scan and archive. Because <code>date.isoformat()</code> always returns the same shape, tomorrow's run will create a new file without any extra formatting work.",
          solutionLang: "python",
          solution: code(
            "from datetime import date",
            "",
            "day = date(2026, 12, 22)",
            "filename = f\"report-{day.isoformat()}.txt\"",
            "print(filename)"
          )
        }
      },
      {
        title: "Run it for real",
        summary: "Take the script beyond the browser preview.",
        body: [
          { p: "You have built the whole flow: total revenue, per-fruit totals, the best seller, resilient parsing and a dated filename. On a real computer, the last step is writing the report into a folder." },
          { code: code("from datetime import date", "from pathlib import Path", "", "reports = Path(\"reports\")", "reports.mkdir(exist_ok=True)", "filename = f\"report-{date.today().isoformat()}.txt\"", "(reports / filename).write_text(report_text, encoding=\"utf-8\")", "print(\"Saved\", reports / filename)"), lang: "python", caption: "Saving the report on a real computer" },
          { note: { kind: "info", title: "Browser preview vs. a real computer", html: "This site's Python runner cannot write files, read your folders, or reach the network. The two lines above are for running on your own machine with Python installed. The logic you practised here is identical." } },
          { table: { headers: ["Schedule", "How to run it every morning"], rows: [["Windows", "Task Scheduler → Create Basic Task → Daily → start python.exe with the script path"], ["macOS / Linux", "cron: add 0 7 * * * /usr/bin/python3 /path/to/report.py"], ["GitHub Actions", "A scheduled workflow with cron: \"0 7 * * *\" and a commit or artifact step"]] } },
          { p: "<strong>Project checklist:</strong> Does the script still produce a total when one row contains bad text? Can you add a second day of sales and see the report update? Can you explain why the discount-for-plums bug is impossible when totals are grouped by name? You are ready to automate a real report." }
        ]
      }
    ]
  });
})();
