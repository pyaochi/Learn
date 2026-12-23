/* Shared curriculum registry and tiny helpers.
   Course files attach themselves to window.ZTC_COURSES; the final exam lives on window.ZTC_FINAL.
   Practice drills, guided projects and the guided path live on their own globals. */
window.ZTC_COURSES = [];
window.ZTC_FINAL = null;
window.ZTC_DRILLS = [];
window.ZTC_PROJECTS = [];
window.ZTC_GUIDED_PATH = null;
window.ZTC = {
  /* Join code lines with real newlines so examples stay readable in source. */
  code: function () {
    return Array.prototype.slice.call(arguments).join("\n");
  },
  /* Register a hands-on practice drill. `subject` is a course id
     (html, css, js, oop, python); `kind` is "code" (default) or "quiz". */
  drill: function (spec) {
    var drill = Object.assign({ kind: "code", level: 1 }, spec);
    window.ZTC_DRILLS.push(drill);
    return drill;
  },
  /* Register a guided, real-world project made of ordered steps. */
  project: function (spec) {
    window.ZTC_PROJECTS.push(spec);
    return spec;
  }
};
