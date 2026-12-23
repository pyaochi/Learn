/* Python applied to the web, data, AI and everyday automation. */
(() => {
  const add = ZTC.workshop;
  const python = (...args) => add("python", ...args);

  const course = ZTC_COURSES.find(c => c.id === "python");
  course.lateStart = course.lessons.length;
  course.lateHeading = "Python in the real world";
  course.summary = "Learn Python from print() to classes, then apply it to web APIs, data, AI and task automation.";
  course.description += " The final section applies Python to the real world: a small web API, CSV cleaning and statistics, pandas and NumPy, a tiny machine-learning model, file automation, safe API use, a weekly report project and a deployment checklist.";
  course.exam.minutes += 8;
  course.outcomes.push(
    "Build a small web API and work with JSON",
    "Clean data, summarize it and explain the data-science stack",
    "Describe how machine learning learns and evaluate a tiny model",
    "Automate files, APIs and reports responsibly"
  );

  python("Python for the web: HTTP, routes & JSON APIs", "Explain requests, responses and routes, and write the handler at the heart of a small JSON API.",
    "A browser asks for <code>/apples</code> and expects a reply. Python web frameworks map a method and a path to a function. Before learning a framework, build the mapping yourself with plain functions and dictionaries so the request and response are visible.",
    `inventory = {"apple": 2, "pear": 3}

def handle(method, path):
    if method == "GET" and path == "/apples":
        return 200, {"stock": inventory}
    if method == "POST" and path == "/apples":
        inventory["apple"] += 1
        return 201, {"added": "apple", "stock": inventory["apple"]}
    return 404, {"error": "Not found"}

print(handle("GET", "/apples"))
print(handle("POST", "/apples"))
print(handle("DELETE", "/apples"))`,
    ["A request has a method and a path. GET asks to read, POST asks to create or change something. The handler returns two things: a status code and a body. 200 means OK, 201 means created and 404 means the route was not found.",
     "The first call returns the whole stock dictionary. The second changes <code>inventory</code> and returns the new count. The third matches no branch, so it falls through to the 404 reply. A real server serializes the dictionary as JSON text; Python’s printed dictionary uses single quotes and is only a readable representation."],
    ["Which status code means a new record was created?", "201", "200", "404", "201 Created is the usual reply after a successful POST that creates a resource."],
    "From handler to framework",
    [
      "A framework such as Flask or FastAPI supplies the HTTP server, routing, request parsing and JSON helpers. Your handler still receives a request and returns a response, but the framework handles the plumbing. The example below needs a real Python install; it cannot run in the browser preview.",
      { code: `from flask import Flask, jsonify

app = Flask(__name__)
stock = {"apple": 2, "pear": 3}

@app.get("/apples")
def get_apples():
    return jsonify(stock)

@app.post("/apples")
def add_apple():
    stock["apple"] += 1
    return jsonify(added="apple", stock=stock["apple"]), 201`,
        lang: "python", caption: "The same two routes in Flask" },
      "FastAPI uses the same idea with type hints and automatic documentation, and runs on an ASGI server such as Uvicorn. Whichever you choose, validate the incoming JSON, return 400 for a bad request, use environment variables for secrets and store orders in a database. Templates render HTML pages, while static files serve CSS, JavaScript and images. Keep the API and the database behind it separate from the browser code."
    ],
    "Returning a Python dictionary from a real framework without converting it to JSON or a response object. The browser needs a status code and a body it can parse.",
    ["Complete <code>handle</code> so a POST to <code>/apples</code> returns <code>(201, {'added': 1})</code>. Any other request still returns 404.",
      `def handle(method, path):
    return 404, {"error": "Not found"}

print(handle("POST", "/apples"))`,
      "(201, {'added': 1})",
      `def handle(method, path):
    if method == "POST" and path == "/apples":
        return 201, {"added": 1}
    return 404, {"error": "Not found"}

print(handle("POST", "/apples"))`],
    ["Which HTTP method usually reads data without changing it?", "GET", "POST", "DELETE", "GET requests data; POST is normally used to create or change something."],
    ["What does a route handler return to the browser?", "A status code and a body, often JSON", "Only a Python dictionary", "An HTML file name", "The response carries a status such as 200 and a body such as JSON text."]);

  python("Data science: CSV, cleaning & summary statistics", "Parse CSV text into records, skip bad rows, and compute a mean and median with pure Python.",
    "A supplier sends a small sales file as text. One quantity is <code>oops</code>. If the program crashes, the report never runs; if it silently treats the bad value as zero, the average is wrong. Cleaning means making a deliberate decision about every bad row and recording it.",
    `text = """fruit,qty,price
apple,2,1.5
pear,oops,2
plum,4,1"""

rows = [line.split(",") for line in text.strip().splitlines()]
records = []
for fruit, qty, price in rows[1:]:
    try:
        records.append({"fruit": fruit, "qty": int(qty), "price": float(price)})
    except ValueError:
        print("Skipped", fruit)

print(records)
values = sorted(r["qty"] for r in records)
print("mean", sum(values) / len(values))
middle = len(values) // 2
if len(values) % 2 == 0:
    median = (values[middle - 1] + values[middle]) / 2
else:
    median = values[middle]
print("median", median)`,
    ["The first row is the header. Each remaining row becomes a dictionary with a name, a whole-number quantity and a decimal price. <code>int(\"oops\")</code> raises <code>ValueError</code>, so the pear row is skipped and reported instead of breaking the whole file.",
     "The quantities are 2 and 4, so the mean is 3.0. With an even number of values the median is the average of the two middle values: (2 + 4) / 2 = 3.0. Sorting first makes the middle positions easy to find. The mean uses every value; the median is less affected by one very large number."],
    ["Which summary is less affected by one very large outlier?", "The median", "The mean", "The count", "The median depends on position, so a single extreme value moves it less than it moves the mean."],
    "Clean first, then calculate",
    [
      "Real files are messier than this example. Names may have extra spaces, quantities may be missing, prices may use different currency formatting, and a quoted field can contain a comma. Python’s <code>csv</code> module handles quoting; pandas handles it too. Decide explicitly whether a missing quantity means unknown, zero or “drop this row” — do not let <code>fillna(0)</code> make that decision silently.",
      { code: `import pandas as pd

df = pd.read_csv("sales.csv")
df["qty"] = pd.to_numeric(df["qty"], errors="coerce")
df = df.dropna(subset=["qty", "price"])
df["revenue"] = df["qty"] * df["price"]
print(df.groupby("fruit")["revenue"].sum().sort_values(ascending=False))`,
        lang: "python", caption: "The same cleaning and grouping with pandas" },
      "A useful data-science workflow is: ask a question, load the data, inspect shape and types, clean it, derive new columns, group or summarize, visualize, and explain what the numbers do and do not prove. Report how many rows were dropped and why. An average without the sample size and spread can be misleading."
    ],
    "Reading a missing or invalid quantity as zero without deciding what it means. An unknown value is not the same as a measured zero.",
    ["The text below has a header and one bad row. Convert each valid line to an integer, skip invalid lines, and print the number of valid values and their total.",
      `text = """qty
2
x
5"""

count = 0
total = 0
for line in text.strip().splitlines()[1:]:
    # Convert line to int, skip bad values, then update count and total.

print(count, total)`,
      "2 7",
      `text = """qty
2
x
5"""

count = 0
total = 0
for line in text.strip().splitlines()[1:]:
    try:
        value = int(line)
    except ValueError:
        continue
    count += 1
    total += value

print(count, total)`],
    ["Which summary is less affected by a single extreme value?", "Median", "Mean", "Sum", "The median is positional and robust to one extreme observation."],
    ["Why clean data before summarizing it?", "Bad or missing values would distort the result", "It makes Python run faster", "Charts require clean text", "Cleaning protects the conclusion from invalid values and lets you report what was excluded."]);

  python("pandas, NumPy & plotting: your first analysis", "Understand the data-science stack and reproduce a grouped revenue analysis in pure Python before using pandas.",
    "A stall records every sale as a fruit name, a quantity and a price. The owner wants revenue per fruit, not a single grand total. Grouping means putting each row under a key and adding its revenue to that key’s running total.",
    `sales = [("apple", 2, 1.5), ("pear", 3, 2.0), ("apple", 1, 1.5)]
revenue = {}
for fruit, qty, price in sales:
    revenue[fruit] = revenue.get(fruit, 0) + qty * price
for fruit in sorted(revenue):
    print(fruit, round(revenue[fruit], 2))`,
    ["The dictionary uses the fruit name as a key. Each row computes quantity times price and adds it to the running total for that fruit. The first apple adds 3.0, the pear adds 6.0 and the second apple adds 1.5, making 4.5 for apples.",
     "NumPy adds arrays element by element, so multiplying two numeric arrays performs the same per-row calculation without a Python loop. pandas stores a whole table as a DataFrame with named columns and adds a derived revenue column the same way. <code>groupby</code> then splits the rows by fruit and sums each group."],
    ["Which pandas object stores a table with named columns?", "DataFrame", "ndarray", "list of strings", "DataFrame is pandas’ table; ndarray is NumPy’s n-dimensional array."],
    "The data-science workflow",
    [
      "NumPy gives Python fast numeric arrays. pandas builds named columns, filters, grouping and joins on top of it. matplotlib and seaborn draw charts, and Jupyter notebooks keep code, charts and notes beside each other while you explore. You do not need all of them on day one; start with a table, one question and one summary.",
      { code: `import numpy as np
import pandas as pd

df = pd.read_csv("sales.csv")
df["revenue"] = df["qty"] * df["price"]
summary = df.groupby("fruit")["revenue"].sum().sort_values(ascending=False)
print(summary)

# In a notebook or script with matplotlib installed:
# summary.plot.bar(title="Revenue by fruit")

qty = np.array([2, 3, 1])
price = np.array([1.5, 2.0, 1.5])
print(qty * price)   # [3.  6.  1.5]`,
        lang: "python", caption: "The grouped analysis in pandas, plus a tiny NumPy example" },
      "A chart should make the comparison easier, not hide it. Label both axes and the unit, start a bar chart at zero, show the sample size, and avoid 3D effects or a pie chart with many slices. A polished chart can still mislead if the data was selected unfairly or the axis is truncated. State your question before you start and write down what would change your mind."
    ],
    "Using a chart without labels or units. A reader cannot tell whether the numbers are apples, dollars or percentages.",
    ["Group revenue by fruit, then print each fruit and its rounded revenue in alphabetical order. Use the same pattern as the example: one loop to add to a dictionary, one loop to print.",
      `sales = [("apple", 2, 1.5), ("pear", 1, 2.0)]
revenue = {}
# Add qty * price for each fruit, then print the sorted summary.`,
      "apple 3.0\npear 2.0",
      `sales = [("apple", 2, 1.5), ("pear", 1, 2.0)]
revenue = {}
for fruit, qty, price in sales:
    revenue[fruit] = revenue.get(fruit, 0) + qty * price
for fruit in sorted(revenue):
    print(fruit, round(revenue[fruit], 2))`],
    ["Which pandas method groups rows by a column?", "groupby", "sort_values", "read_csv", "groupby splits the table into groups that can then be summarized."],
    ["What is a pandas DataFrame?", "A table with named columns and rows", "A chart type", "A web server", "DataFrame is the core two-dimensional table structure in pandas."]);

  python("AI & machine learning: train a tiny model", "Explain features, labels, training and testing, and implement a nearest-neighbour classifier in pure Python.",
    "A sorting machine sees fruit by weight in grams and a colour score. Nobody writes a rule for every possible fruit; instead the stall shows labelled examples. A new fruit is classified by whichever example is closest. That is the core idea behind a simple machine-learning model.",
    `def distance(a, b):
    return abs(a[0] - b[0]) + abs(a[1] - b[1])

def predict(point, data):
    best = min(data, key=lambda row: distance(point, row[:2]))
    return best[2]

train = [(150, 7, "apple"), (120, 5, "apple"), (180, 2, "pear"), (170, 3, "pear")]
print(predict((130, 6), train))
print(predict((175, 2), train))`,
    ["The first two numbers in each row are <strong>features</strong>: measurements the model may use. The word at the end is the <strong>label</strong>: the answer we want to predict. The distance function adds the gaps in both measurements. <code>min</code> with a <code>key</code> finds the training row with the smallest distance.",
     "The point (130, 6) is closest to the apple at (120, 5), so the prediction is apple. (175, 2) is closest to the pear at (180, 2). “Training” here just means storing the labelled examples. Prediction compares a new point with them. The model has no deeper understanding of fruit; it only uses the measurements and examples we gave it."],
    ["Using the training rows above, what is the predicted label for (140, 6)?", "apple", "pear", "It cannot be predicted", "Its distance to (120, 5) is 21, while (180, 2) is 44 away, so the nearest neighbour is an apple."],
    "From a tiny model to real AI",
    [
      "Real projects use libraries such as scikit-learn to fit models. The workflow is the same: split the labelled data into a training set and a test set, fit on the training set, predict on the test set and score the predictions. A model that memorizes the training rows but fails on new ones is <strong>overfitting</strong>. Always compare against a simple baseline and ask whether the data represents the people or situations the model will meet.",
      { code: `from sklearn.neighbors import KNeighborsClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score

X = [[150, 7], [120, 5], [180, 2], [170, 3], [160, 8], [185, 2]]
y = ["apple", "apple", "pear", "pear", "apple", "pear"]
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.33, random_state=1, stratify=y)

model = KNeighborsClassifier(n_neighbors=1)
model.fit(X_train, y_train)
predicted = model.predict(X_test)
print(accuracy_score(y_test, predicted))
print(model.predict([[130, 6]]))`,
        lang: "python", caption: "A scikit-learn model has the same train/predict shape" },
      "Modern AI also includes neural networks and large language models that power chatbots, image tools and code assistants. You usually use those through an API: send a request containing a prompt or data, receive a generated response, and check it before acting. Generated answers can be fluent and wrong, so keep a human review step for important decisions. Do not send private customer data to a service without permission, and follow the provider’s terms and data-retention rules.",
      "Bias and data quality matter. If the training examples only show perfect red apples, the model will misclassify bruised or green ones. Accuracy alone can hide poor performance on a rare class. For high-stakes decisions such as lending, hiring or medical screening, a person must remain accountable for the outcome."
    ],
    "Testing on the same examples used for training and assuming the model will work on new data. That measures memorization, not generalization.",
    ["Complete <code>predict</code> so it returns the label of the closest training row. The printed result should be <code>apple pear</code>.",
      `def distance(a, b):
    return abs(a[0] - b[0]) + abs(a[1] - b[1])

def predict(point, data):
    # Return the label of the closest training row.
    return ""

train = [(150, 7, "apple"), (120, 5, "apple"), (180, 2, "pear"), (170, 3, "pear")]
print(predict((125, 5), train), predict((175, 2), train))`,
      "apple pear",
      `def distance(a, b):
    return abs(a[0] - b[0]) + abs(a[1] - b[1])

def predict(point, data):
    best = min(data, key=lambda row: distance(point, row[:2]))
    return best[2]

train = [(150, 7, "apple"), (120, 5, "apple"), (180, 2, "pear"), (170, 3, "pear")]
print(predict((125, 5), train), predict((175, 2), train))`],
    ["What is a label in supervised learning?", "The answer we want the model to predict", "A measurement used as input", "The learning rate", "Features are inputs; labels are the target answers in the training examples."],
    ["Why keep a separate test set?", "To estimate how well the model works on unseen examples", "To make training slower", "To store the labels", "A held-out test set measures generalization instead of memorization."]);

  python("Task automation: files, folders & schedules", "Plan a safe automation script: find files, process each one, log results and schedule it to run again.",
    "Every Monday a folder receives sales files, invoices or backups. Renaming and moving them by hand is boring and easy to get wrong. Automation runs the same steps reliably, but it can also repeat a mistake reliably. The pattern is always: discover, filter, process, move or write, log.",
    `from datetime import date

files = ["report_2026-06-01.csv", "notes.txt", "report_2026-06-08.csv"]
reports = [name for name in files if name.endswith(".csv")]
print(len(reports))
for name in reports:
    print("Importing", name)
print("Run date", date(2026, 6, 8))`,
    ["The list comprehension keeps only names ending in <code>.csv</code>, then the loop handles each one. In a real folder you would not type the names: you would ask the operating system for the contents with <code>Path.glob()</code>. The loop should process one file at a time and log both success and failure so a single bad file does not hide the rest.",
     "A good automation is <strong>idempotent</strong>: running it twice should not duplicate work. Move processed files into a separate folder or record their names, so the next run skips them. Add a dry-run mode that prints what would happen without touching anything. Test on a copy of the folder before pointing it at the real data."],
    ["What does the cron schedule <code>0 8 * * 1</code> mean?", "Every Monday at 08:00", "Every day at 01:08", "The first day of each month at 08:00", "The five fields are minute, hour, day of month, month and weekday; weekday 1 is Monday."],
    "Dry run, log, then schedule",
    [
      "On your own computer, <code>pathlib</code> handles paths across Windows, macOS and Linux. <code>glob</code> finds matching files, <code>shutil</code> moves or copies them, and <code>logging</code> writes a timestamped record. The browser preview cannot touch your file system, so the code below is for a real Python install.",
      { code: `from pathlib import Path
import shutil

inbox = Path("inbox")
done = Path("processed")
done.mkdir(exist_ok=True)

for path in sorted(inbox.glob("*.csv")):
    print("Importing", path.name)       # dry run: print instead of moving
    # validate and read the file here
    # shutil.move(str(path), str(done / path.name))`,
        lang: "python", caption: "Discover matching files with pathlib (run on a real Python install)" },
      "Scheduling options depend on the machine. Cron on Linux and macOS, or Task Scheduler on Windows, can run <code>python report.py</code> every Monday at 08:00. A cloud runner or GitHub Actions schedule works when your computer is off. The Python <code>schedule</code> library can repeat work inside a long-running script, but it needs that script to stay open. Whichever you choose, make the script write a log file and exit with a useful error if something goes wrong.",
      "Safety rules: never delete on the first version; move to a backup folder instead. Build the list of files before moving them. Use absolute paths or paths relative to the script, not the folder you happened to be in when launching it. Handle <code>PermissionError</code> and <code>FileNotFoundError</code> per file. Keep passwords and API keys out of the script and in environment variables."
    ],
    "Moving files while iterating over the folder that is changing. List the matching paths first, then process the list.",
    ["Keep only the <code>.csv</code> names, sort them alphabetically and print each one on its own line.",
      `files = ["b.csv", "a.txt", "a.csv"]
# Keep only .csv files, sort them, and print each name.`,
      "a.csv\nb.csv",
      `files = ["b.csv", "a.txt", "a.csv"]
reports = sorted(name for name in files if name.endswith(".csv"))
for name in reports:
    print(name)`],
    ["Why add a dry-run mode to an automation script?", "To preview the actions without changing files", "To make the script run faster", "To delete old logs", "A dry run shows what would happen, so mistakes are caught before anything moves or writes."],
    ["What makes an automation safe to run twice?", "It checks whether the work was already done", "It uses a longer sleep", "It deletes the output first", "Idempotent automation detects processed items and skips them instead of duplicating work."]);

  python("APIs, scraping & the rules of automation", "Fetch structured data from an API, understand HTML scraping, and follow the rules that keep automation fair.",
    "You want a supplier’s prices every morning. If they offer an API, you send a request and receive structured JSON. If they do not, you might parse their HTML with a scraper — but scraping is more fragile and carries rules. Prefer the official route first.",
    `import json

reply = '{"name": "apple", "qty": 2, "price": 1.5}'
data = json.loads(reply)
total = data["qty"] * data["price"]
print(data["name"], total)`,
    ["An API reply is text. <code>json.loads</code> turns that text into a Python dictionary, and then you read the fields you need. In a real request you must also check the HTTP status, set a timeout and handle the case where the network or the supplier fails.",
     "Scraping reads the HTML a site sends to a browser. A library such as BeautifulSoup finds elements with CSS selectors, much like the selectors you used in the CSS course. It works, but a layout change can break your selectors, and the site may not allow it. An API is a promise about data shape; a web page is designed for people, not programs."],
    ["Which is usually more stable for automation: an official API or scraping HTML?", "The official API", "Scraping HTML", "They are equally stable", "An API has a documented contract; HTML structure can change without notice."],
    "Be a good citizen",
    [
      "Before scraping, check whether an API or CSV export exists. Read the site’s terms of service and its <code>robots.txt</code> file, which says which paths automated crawlers should avoid. Do not bypass logins, paywalls or rate limits. Identify your request with a clear user agent, cache results, and add a delay between requests. If you receive status 429 (too many requests) or a 5xx server error, back off and retry later rather than hammering the server.",
      { code: `import os
import requests

response = requests.get(
    "https://api.example.com/stock",
    headers={"Authorization": "Bearer " + os.environ["SHOP_API_KEY"]},
    timeout=10,
)
response.raise_for_status()
data = response.json()

# Scraping option (only when the site allows it):
# from bs4 import BeautifulSoup
# soup = BeautifulSoup(html, "html.parser")
# prices = [tag.get_text(strip=True) for tag in soup.select(".price")]`,
        lang: "python", caption: "A real API request reads its key from an environment variable" },
      "Never put an API key in a script you share or commit. Read it from an environment variable or a secret manager, keep <code>.env</code> out of version control, and rotate the key if it leaks. Collect only the data you genuinely need, follow privacy and copyright rules, and do not republish someone else’s content as your own. When a site asks you to stop, stop."
    ],
    "Putting an API key directly in a public script or repository. Anyone can copy it and spend your quota; rotate it immediately if it leaks.",
    ["Parse the JSON reply, multiply quantity by price and print the name and total on one line. The result should be <code>apple 3.0</code>.",
      `import json

reply = '{"name": "apple", "qty": 2, "price": 1.5}'
data = json.loads(reply)
# Print the name and the total (qty * price) on one line.`,
      "apple 3.0",
      `import json

reply = '{"name": "apple", "qty": 2, "price": 1.5}'
data = json.loads(reply)
print(data["name"], data["qty"] * data["price"])`],
    ["Which HTTP status code means you are sending requests too quickly?", "429", "404", "201", "429 Too Many Requests asks the client to slow down and retry later."],
    ["What should you check before scraping a website?", "robots.txt, its terms and whether an API exists", "Only the page title", "The colour of the buttons", "Rules and an official data route come before the technical parsing."]);

  python("Project: automate a weekly sales report", "Combine CSV parsing, cleaning, grouping and a best-seller calculation in one small report script.",
    "Three market stalls send weekly sales as lines of text. One row has a damaged quantity. The owner wants a short report: revenue per fruit, the best seller and a note about anything skipped. This is the kind of task a data scientist or automation engineer does every week.",
    `raw = """apple,2,1.5
pear,x,2
plum,4,1"""

revenue = {}
skipped = 0
for line in raw.strip().splitlines():
    fruit, qty, price = line.split(",")
    try:
        qty = int(qty)
    except ValueError:
        print("Skipped", fruit)
        skipped += 1
        continue
    revenue[fruit] = revenue.get(fruit, 0) + qty * float(price)

for fruit in sorted(revenue):
    print(fruit, round(revenue[fruit], 2))
print("Total", round(sum(revenue.values()), 2))
print("Best", max(revenue, key=revenue.get))
print("Skipped rows", skipped)`,
    ["Each line is split into three fields. A bad quantity raises <code>ValueError</code>; the row is reported and skipped, and the loop continues with the next line. Revenue is accumulated per fruit, so repeated sales of the same fruit add together.",
     "The output is: pear skipped; apple 3.0; plum 4.0; total 7.0; best plum; one skipped row. The report includes the skipped count because a reader needs to know the totals do not include every line. In a real script you would also include the report date and the source file name."],
    ["What is the total revenue in the example?", "7.0", "6.0", "4.0", "Apple brings 3.0 and plum brings 4.0, while the bad pear row is skipped."],
    "Make the report trustworthy",
    [
      "A report is more than a list of numbers. Start with a title and date, state where the data came from, show the totals and the skipped rows, and sort the summary so the most useful comparison is first. Write the result to a new file with a clear name; do not overwrite the source data. Keep raw input, processing code and output separate so anyone can rerun the steps.",
      { code: `from datetime import date

lines = ["Weekly sales report", f"Date: {date.today()}", ""]
for fruit in sorted(revenue, key=revenue.get, reverse=True):
    lines.append(f"{fruit}: \${revenue[fruit]:.2f}")
lines.append(f"Skipped rows: {skipped}")

with open("weekly-report.txt", "w", encoding="utf-8") as file:
    file.write("\\n".join(lines) + "\\n")`,
        lang: "python", caption: "Writing the report to a text file on a real Python install" },
      "Guard the empty case: <code>max()</code> on an empty dictionary raises <code>ValueError</code>, and dividing by zero rows would crash too. If no valid rows remain, write a report that says so instead of failing. When the data grows, switch from <code>split(\",\")</code> to the <code>csv</code> module or pandas so quoted fields and odd line endings are handled properly. Schedule the script weekly, and send or upload the report only to the people who need it."
    ],
    "Calling <code>max()</code> on an empty dictionary. A fully invalid file raises ValueError, so check whether any valid rows remain before finding a best seller.",
    ["Skip the invalid quantity, add up revenue for the valid rows, and print the total rounded to two decimal places. The result should be <code>4.0</code>.",
      `raw = """apple,2,1.5
pear,x,2
plum,1,1"""

total = 0
for line in raw.strip().splitlines():
    fruit, qty, price = line.split(",")
    # Convert qty, skip bad rows and add qty * price to total.

print(round(total, 2))`,
      "4.0",
      `raw = """apple,2,1.5
pear,x,2
plum,1,1"""

total = 0
for line in raw.strip().splitlines():
    fruit, qty, price = line.split(",")
    try:
        qty = int(qty)
    except ValueError:
        continue
    total += qty * float(price)

print(round(total, 2))`],
    ["Why include the number of skipped rows in the report?", "So readers know what was left out and can fix the source", "To make the file longer", "To replace the total", "A report should be transparent about excluded data, not silently hide it."],
    ["What should a report do with an invalid row?", "Skip it safely and record it", "Crash the whole run", "Treat it as zero silently", "A damaged row should not destroy the valid rows, but it must not disappear without a trace."]);

  python("Ship it: virtual environments, tests & deployment", "Set up a Python project, pin its dependencies, write a test and keep secrets out of the code you deploy.",
    "Your program works on your laptop but fails on a colleague’s machine because a package version differs. Or you deploy it and accidentally publish an API key. Shipping safely means another person — or a server — can rebuild the exact environment and run the same checks you did.",
    `def total(qty, price):
    return qty * price

assert total(2, 1.5) == 3.0
assert total(0, 2) == 0
print("All checks passed")`,
    ["An <code>assert</code> checks that a condition is true and stops the program if it is false. Those checks are the seed of a test suite: a test calls a function and compares the result with what you expect. A test runner such as pytest finds files named <code>test_*.py</code> and reports each test that passes or fails.",
     "A virtual environment is a folder holding its own Python interpreter link and installed packages. Activating it puts that folder first on your path, so <code>pip install</code> affects only this project. <code>pip freeze</code> writes the exact package versions to <code>requirements.txt</code>; another machine can recreate the environment from that file. The <code>.venv</code> folder itself is large and machine-specific, so it goes in <code>.gitignore</code>."],
    ["Which file should be committed so a teammate can install the same packages: <code>requirements.txt</code> or <code>.venv</code>?", "requirements.txt", "The .venv folder", "Neither", "requirements.txt is a short list of package versions; the .venv folder is local and should be recreated."],
    "A checklist before you share",
    [
      "Here is a typical setup on a real computer. Run one command per line in the project folder. On Windows PowerShell activate with <code>.venv\\Scripts\\Activate.ps1</code>; on macOS or Linux use <code>source .venv/bin/activate</code>.",
      { code: `python -m venv .venv
# Windows PowerShell: .venv\\Scripts\\Activate.ps1
# macOS / Linux:      source .venv/bin/activate
pip install flask requests pytest
pip freeze > requirements.txt
pytest`,
        lang: "text", caption: "Create an isolated environment and record dependencies" },
      "Add a README with the setup commands and how to run the tests. Keep <code>.venv/</code>, <code>.env</code>, <code>__pycache__/</code> and other secrets in <code>.gitignore</code>. Read configuration from environment variables, for example <code>os.environ[\"SHOP_API_KEY\"]</code>, and provide a `.env.example` with placeholder names only. If a real key is ever committed, treat it as leaked and rotate it; deleting the file from the latest commit is not enough because history may keep it.",
      { code: `# app.py (excerpt)
import os
from flask import Flask

app = Flask(__name__)
API_KEY = os.environ["SHOP_API_KEY"]

@app.get("/health")
def health():
    return {"status": "ok"}`,
        lang: "python", caption: "Configuration comes from the environment, not from source code" },
      "To deploy a Python web app, push the project to a host such as Render, Railway, Fly.io or PythonAnywhere, or run it on your own server. Set the build command to install <code>requirements.txt</code>, start it with a production server such as Gunicorn or Uvicorn rather than Flask’s development server, add the environment variables in the host’s dashboard, attach a database if needed, and check the logs after the first request. Keep debug mode off in production. A static HTML/CSS/JS site can use GitHub Pages or Netlify instead; it does not need a Python server."
    ],
    "Committing a <code>.env</code> file or an API key. Once a secret reaches a shared repository, rotate it immediately.",
    ["Complete <code>discount</code> so it returns the price after subtracting the given percent. The assertion should pass and the program should print <code>OK</code>.",
      `def discount(price, percent):
    return price

assert discount(20, 10) == 18.0
print("OK")`,
      "OK",
      `def discount(price, percent):
    return price - price * percent / 100

assert discount(20, 10) == 18.0
print("OK")`],
    ["Why commit <code>requirements.txt</code> but not <code>.venv</code>?", "requirements lists packages so another machine can recreate the environment", ".venv is needed by the browser", "requirements.txt contains the tests", "The virtual environment is machine-specific and large; the requirements file is portable."],
    ["Where should API keys live in a deployed app?", "In environment variables or a secret manager", "In the HTML source", "In a public repository", "Secrets belong in configuration the host supplies at runtime, not in code that can be downloaded."]);
})();
