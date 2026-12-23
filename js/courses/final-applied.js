/* Final exam: applied scenarios from publishing, design patterns, storage and Python in practice. */
(() => {
  const final = ZTC_FINAL;
  final.minutes += 8;
  final.description = "Twenty-five questions across all five courses, including applied scenarios from publishing, data storage, design patterns and Python in the real world. Score at least 70% to pass.";
  final.questions.push(
    { courseId: "html", lessonId: "html-18", question: "A page looks right on your computer, but after uploading it the images are broken. What should you check first?", options: ["The image file paths and upper/lower case of folder names", "The heading level", "The browser’s zoom setting"], answer: 0, explain: "Published sites need relative paths that match the uploaded folder structure and exact file name case." },
    { courseId: "css", lessonId: "css-18", question: "A 700px-wide grid uses repeat(auto-fit, minmax(220px, 1fr)) with 16px gaps. How many columns fit?", options: ["2", "3", "4"], answer: 1, explain: "Three 220px minimums plus two 16px gaps need 692px, so three columns fit." },
    { courseId: "js", lessonId: "js-20", question: "A shop’s basket must appear on the customer’s laptop and phone. Where should it be stored?", options: ["In localStorage on each device", "In a server database behind an account and API", "In a cookie on one browser"], answer: 1, explain: "Only server-side storage can be shared across devices; localStorage and cookies stay with one browser." },
    { courseId: "oop", lessonId: "oop-18", question: "A checkout must accept new fee rules without being edited each time. Which arrangement fits?", options: ["Pass an interchangeable fee function into Checkout", "Add an if statement for every possible fee", "Copy Checkout for each rule"], answer: 0, explain: "That is the strategy pattern: the rule is supplied from outside and can be swapped without changing Checkout." },
    { courseId: "python", lessonId: "py-24", question: "A weekly automation must be safe to run twice on the same folder. What property should it have?", options: ["It deletes every file before starting", "It detects files already processed and skips them", "It sleeps for a long time between runs"], answer: 1, explain: "Idempotent automation checks whether the work is already done instead of duplicating or destroying data." }
  );
})();
