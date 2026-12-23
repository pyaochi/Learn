/* Keep the original lesson IDs stable so returning learners keep their progress. */
(function () {
  const courses = ZTC_COURSES;
  const extensions = {
    html: "You will also connect files across folders, test keyboard navigation, trace form data, choose responsive media and build a market guide.",
    css: "You will then explore inheritance, custom properties, positioning, fluid sizing, accessible states and a printable product grid.",
    js: "You will also use closures, transform order data, read JSON, handle asynchronous requests and test a modular checkout.",
    oop: "The design workshops cover references, composition, validation, prototypes and automated inventory tests.",
    python: "You will also practise comprehensions, imports, classes, generators and sales reports that recover from invalid input."
  };
  courses.forEach(course => {
    course.exam.description = "Apply the ideas from each lesson to new examples. After the exam, use the answer review to revisit any topic.";
    course.exam.minutes += 7;
    course.description = course.description.replace("the final lesson builds", "one project builds")
      .replace(" — finishing with", ", including") + " " + extensions[course.id];
    course.workshopStart = course.lessons.length;
  });

  // The first option in the source is the answer. Vary its position on screen.
  function question([prompt, right, other, third, explain], seed) {
    const options = [other, third];
    const answer = seed % 3;
    options.splice(answer, 0, right);
    return { question: prompt, options, answer, explain };
  }

  ZTC.workshop = function (id, title, goal, story, example, trace, predict,
                            topic, detail, mistake, lab, check, exam) {
    const course = courses.find(c => c.id === id);
    const n = course.lessons.length + 1;
    const lessonId = (id === "python" ? "py" : id) + "-" + n;
    const lang = lab[4] || (id === "oop" ? "js" : id);
    const [task, starter, expected, solution] = lab;
    const playground = { mode: lang, title: "Your turn: " + title, task, [lang]: starter };
    if (id === "css") playground.html = expected;
    else if (id !== "html") playground.expected = expected;
    course.lessons.push({
      id: lessonId, title, goal, summary: goal, minutes: 15, playground,
      sections: [
        { title: "The problem", blocks: [{ p: story }, { code: example, lang, caption: title }] },
        { title: "Follow the example", blocks: [
          ...trace.map(item => (item && typeof item === "object" ? item : { p: item })),
          { quiz: { id: lessonId + "-predict", ...question(predict, n + course.order) } }
        ] },
        { title: topic, blocks: [
          ...detail.map(item => (item && typeof item === "object" ? item : { p: item })),
          { note: { kind: "warning", title: "Common mistake", html: mistake } }
        ] }
      ],
      check: question(check, n * 2 + course.order),
      solution: { code: solution, lang, caption: "One possible solution" }
    });
    course.exam.questions.push({ lessonId, ...question(exam, n + 2 * course.order) });
    if (n === course.workshopStart + 1 || n === course.workshopStart + 5) {
      course.outcomes.push(goal);
    }
  };
})();
