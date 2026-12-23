/* Use the course order and titles so every lesson appears once on the path. */
(function () {
  function lessons(courseId, start, end) {
    const course = ZTC_COURSES.find(c => c.id === courseId);
    return course.lessons.slice(start - 1, end).map(lesson => ({
      kind: "lesson", courseId, lessonId: lesson.id
    }));
  }
  const practice = setId => ({ kind: "practice", setId });
  const project = projectId => ({ kind: "project", projectId });
  const exam = examId => ({ kind: "exam", examId });

  window.ZTC_GUIDED_PATH = {
    title: "Your guided path",
    summary: "Follow ten stages from your first HTML tag to the final exam. Each stage pairs lessons with practice or a project. For the printable certificate, complete all lessons and pass the five course exams and the final.",
    stages: [
      {
        id: "html-start", title: "Start with HTML",
        blurb: "Turn plain text into a page with headings, links, a form and a table.",
        tasks: [...lessons("html", 1, 8), practice("html")]
      },
      {
        id: "html-page", title: "Build your first website",
        blurb: "Link pages, make controls accessible and prepare a site for publishing.",
        tasks: [...lessons("html", 9), exam("html")]
      },
      {
        id: "css-core", title: "Style a storefront",
        blurb: "Choose colours and spacing, arrange products with Grid and give customers a way to reserve a bag.",
        tasks: [...lessons("css", 1, 8), practice("css"), project("storefront")]
      },
      {
        id: "css-responsive", title: "Design for every screen",
        blurb: "Build a product grid that adapts to smaller screens and works with a keyboard.",
        tasks: [...lessons("css", 9, 13), project("product-grid"), ...lessons("css", 14), exam("css")]
      },
      {
        id: "js-foundations", title: "Think in JavaScript",
        blurb: "Use variables, conditions, loops and functions to turn a basket of items into a total.",
        tasks: [...lessons("js", 1, 12), practice("js")]
      },
      {
        id: "js-build", title: "Build interactive apps",
        blurb: "Calculate a receipt, respond to clicks and keep a task list up to date.",
        tasks: [...lessons("js", 13, 15), project("checkout"), ...lessons("js", 16), project("task-app"), exam("js")]
      },
      {
        id: "python-core", title: "Write Python step by step",
        blurb: "Read input, group items in dictionaries and handle errors in a small program.",
        tasks: [...lessons("python", 1, 10), practice("python")]
      },
      {
        id: "python-report", title: "Automate a sales report",
        blurb: "Clean messy rows, analyse sales and learn to schedule a daily report.",
        tasks: [...lessons("python", 11, 26), project("sales-report"), ...lessons("python", 27), exam("python")]
      },
      {
        id: "oop-design", title: "Design with objects",
        blurb: "Model stock items and give each object responsibility for its own data.",
        tasks: [...lessons("oop", 1, 12), project("inventory")]
      },
      {
        id: "certify", title: "Choose a design and test your skills",
        blurb: "Compare design patterns, practise choosing an approach and finish with the final exam.",
        tasks: [...lessons("oop", 13), practice("oop"), exam("oop"), exam("final")]
      }
    ]
  };
})();
