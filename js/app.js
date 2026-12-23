/* Zero to Code — application shell, lesson renderer, code labs and exam engine. */
(function () {
  "use strict";

  var STORAGE_KEY = "ztc-progress-v1";
  var COURSES = (window.ZTC_COURSES || []).slice().sort(function (a, b) {
    return (a.order || 0) - (b.order || 0);
  });
  var FINAL = window.ZTC_FINAL || null;
  var DRILLS = (window.ZTC_DRILLS || []).slice();
  var PROJECTS = (window.ZTC_PROJECTS || []).slice();
  var GUIDED_PATH = window.ZTC_GUIDED_PATH || null;
  var DAILY_GOAL = 3;

  var sidebar = document.getElementById("sidebar");
  var topbar = document.getElementById("topbar");
  var app = document.getElementById("app");
  var backdrop = document.getElementById("sidebar-backdrop");
  var resetDialog = document.getElementById("reset-dialog");
  var announcer = document.getElementById("sr-announcer");

  var currentRoute = { name: "home" };
  var cleanups = [];
  var examSession = null;
  var state = loadState();

  /* ------------------------------------------------------------------------
     Storage
     ------------------------------------------------------------------------ */

  function defaultState() {
    return {
      lessons: {},
      quizzes: {},
      exams: {},
      certName: "",
      practice: { solved: {}, log: {} },
      projects: {}
    };
  }

  function loadState() {
    var base = defaultState();
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return base;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return base;
      if (parsed.lessons && typeof parsed.lessons === "object") base.lessons = parsed.lessons;
      if (parsed.quizzes && typeof parsed.quizzes === "object") base.quizzes = parsed.quizzes;
      if (parsed.exams && typeof parsed.exams === "object") base.exams = parsed.exams;
      if (typeof parsed.certName === "string") base.certName = parsed.certName;
      if (Number.isFinite(parsed.completedAt)) base.completedAt = parsed.completedAt;
      if (parsed.practice && typeof parsed.practice === "object") {
        if (parsed.practice.solved && typeof parsed.practice.solved === "object" && !Array.isArray(parsed.practice.solved)) {
          base.practice.solved = parsed.practice.solved;
        }
        if (parsed.practice.log && typeof parsed.practice.log === "object" && !Array.isArray(parsed.practice.log)) {
          base.practice.log = parsed.practice.log;
        }
      }
      if (parsed.projects && typeof parsed.projects === "object" && !Array.isArray(parsed.projects)) {
        base.projects = parsed.projects;
      }
    } catch (err) {
      /* Storage may be blocked or contain damaged data: start clean. */
    }
    return base;
  }

  function saveState() {
    if (!state.completedAt && certEligible()) state.completedAt = Date.now();
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      /* Ignore quota or privacy-mode errors; the lesson still works in memory. */
    }
  }

  /* ------------------------------------------------------------------------
     Small helpers
     ------------------------------------------------------------------------ */

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* Authored lesson text may use <code>, <strong>, <em> and <br>. Any other
     tag-like text (for example an example element such as <body>) is escaped
     so it is shown to the learner instead of being parsed as markup. */
  function rich(value) {
    if (value == null) return "";
    var s = String(value);
    var allowed = /^(?:code|strong|em|br)$/i;
    s = s.replace(/<(\/?)([A-Za-z][A-Za-z0-9]*)\b[^>]*>/g, function (match, slash, name) {
      return allowed.test(name) ? "<" + slash + name.toLowerCase() + ">" : esc(match);
    });
    s = s.replace(/<(?!(?:code|strong|em|br)>|\/(?:code|strong|em|br)>)/gi, "&lt;");
    return s;
  }

  function icon(name, cls) {
    return '<svg class="icon' + (cls ? " " + cls : "") + '" aria-hidden="true" focusable="false"><use href="#i-' + name + '"></use></svg>';
  }

  function letter(index) {
    return String.fromCharCode(65 + index);
  }

  function plural(count, word) {
    return count + " " + word + (count === 1 ? "" : "s");
  }

  function clampPercent(value) {
    value = Math.round(Number(value) || 0);
    return Math.max(0, Math.min(100, value));
  }

  function percent(part, whole) {
    if (!whole) return 0;
    return Math.round((part / whole) * 100);
  }

  function normalizeOutput(text) {
    return String(text == null ? "" : text)
      .replace(/\r\n?/g, "\n")
      .replace(/[ \t]+$/gm, "")
      .replace(/\n+$/g, "");
  }

  /* ------------------------------------------------------------------------
     Curriculum helpers
     ------------------------------------------------------------------------ */

  function getCourse(id) {
    for (var i = 0; i < COURSES.length; i++) {
      if (COURSES[i].id === id) return COURSES[i];
    }
    return null;
  }

  function getFinalExam() {
    if (!FINAL) return null;
    return FINAL;
  }

  function getExamInfo(examId) {
    if (FINAL && (examId === "final" || examId === FINAL.id)) {
      return {
        id: "final",
        exam: FINAL,
        isFinal: true,
        course: null,
        accent: "#1f3a2e",
        tint: "#e7e0d1",
        kicker: "Final exam · All five courses",
        backHref: "#/",
        backLabel: "Back to home"
      };
    }
    var course = getCourse(examId);
    if (!course) return null;
    return {
      id: course.id,
      exam: course.exam,
      isFinal: false,
      course: course,
      accent: course.accent,
      tint: course.tint,
      kicker: "Course exam · " + course.title,
      backHref: "#/course/" + course.id,
      backLabel: "Back to " + course.title
    };
  }

  function findLesson(courseId, lessonId) {
    var course = getCourse(courseId);
    if (!course) return null;
    for (var i = 0; i < course.lessons.length; i++) {
      if (course.lessons[i].id === lessonId) {
        return { course: course, lesson: course.lessons[i], index: i };
      }
    }
    return null;
  }

  function findLessonById(lessonId) {
    for (var c = 0; c < COURSES.length; c++) {
      for (var l = 0; l < COURSES[c].lessons.length; l++) {
        if (COURSES[c].lessons[l].id === lessonId) {
          return { course: COURSES[c], lesson: COURSES[c].lessons[l], index: l };
        }
      }
    }
    return null;
  }

  function courseMinutes(course) {
    return course.lessons.reduce(function (sum, lesson) {
      return sum + (lesson.minutes || 0);
    }, 0);
  }

  function totalLessons() {
    return COURSES.reduce(function (sum, course) {
      return sum + course.lessons.length;
    }, 0);
  }

  function lessonDone(lessonId) {
    return !!(state.lessons[lessonId] && state.lessons[lessonId].completed);
  }

  function courseDoneCount(course) {
    return course.lessons.reduce(function (count, lesson) {
      return count + (lessonDone(lesson.id) ? 1 : 0);
    }, 0);
  }

  function totalDoneLessons() {
    return COURSES.reduce(function (count, course) {
      return count + courseDoneCount(course);
    }, 0);
  }

  function firstIncompleteLesson() {
    for (var c = 0; c < COURSES.length; c++) {
      var course = COURSES[c];
      for (var l = 0; l < course.lessons.length; l++) {
        if (!lessonDone(course.lessons[l].id)) {
          return { course: course, lesson: course.lessons[l], index: l };
        }
      }
    }
    return null;
  }

  function examRec(examId) {
    return state.exams[examId] || null;
  }

  function examPassed(examId) {
    return !!(state.exams[examId] && state.exams[examId].passed);
  }

  function allCourseExamsPassed() {
    return COURSES.every(function (course) {
      return examPassed(course.id);
    });
  }

  function finalPassed() {
    return !!(FINAL && examPassed("final"));
  }

  function certEligible() {
    return allLessonsDone() && allCourseExamsPassed() && finalPassed();
  }

  function allLessonsDone() {
    return totalLessons() > 0 && totalDoneLessons() === totalLessons();
  }

  function quizCount() {
    var count = 0;
    COURSES.forEach(function (course) {
      course.lessons.forEach(function (lesson) {
        if (lesson.check) count += 1;
        (lesson.sections || []).forEach(function (section) {
          (section.blocks || []).forEach(function (block) {
            if (block.quiz) count += 1;
          });
        });
      });
    });
    return count;
  }

  function examAverage() {
    var ids = COURSES.map(function (c) { return c.id; });
    if (FINAL) ids.push("final");
    var total = 0, count = 0;
    ids.forEach(function (id) {
      var rec = examRec(id);
      if (rec) {
        total += Number(rec.best) || 0;
        count += 1;
      }
    });
    return count ? Math.round(total / count) : 0;
  }

  var TAG_BY_COURSE = { html: "tag-html", css: "tag-css", js: "tag-js", oop: "tag-oop", python: "tag-py" };

  /* ------------------------------------------------------------------------
     Practice, projects and guided path helpers
     ------------------------------------------------------------------------ */

  function levelLabel(level) {
    return ["Starter", "Developing", "Challenge"][Math.max(0, Math.min(2, (Number(level) || 1) - 1))];
  }

  function subjectCourse(subject) {
    return getCourse(subject) || { id: subject, shortName: String(subject || "").toUpperCase(), title: subject, accent: "#1f3a2e", tint: "#e7e0d1" };
  }

  function getDrill(id) {
    for (var i = 0; i < DRILLS.length; i++) if (DRILLS[i].id === id) return DRILLS[i];
    return null;
  }

  function drillsForSubject(subject) {
    return DRILLS.filter(function (d) { return d.subject === subject; });
  }

  function drillMode(drill) {
    if (drill.mode) return drill.mode;
    var c = drill.code || {};
    if (c.python != null) return "python";
    if (c.js != null) return "js";
    if (c.css != null) return "css";
    return "html";
  }

  /* ---- Dates and daily practice ---- */

  function localDateKey(date) {
    return date.getFullYear() + "-" + pad2(date.getMonth() + 1) + "-" + pad2(date.getDate());
  }

  function todayKey() {
    return localDateKey(new Date());
  }

  function shiftDate(date, days) {
    var d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    d.setDate(d.getDate() + days);
    return d;
  }

  function hashString(text) {
    var h = 2166136261;
    for (var i = 0; i < text.length; i++) {
      h ^= text.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function seededRandom(seed) {
    var x = seed >>> 0;
    return function () {
      x = (Math.imul(x, 1664525) + 1013904223) >>> 0;
      return x / 4294967296;
    };
  }

  function shuffled(list, rand) {
    var arr = list.slice();
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(rand() * (i + 1));
      var tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  /* A fresh, deterministic five-drill mix for the local date: one recall quiz
     plus one code drill from four different subjects. */
  function dailyDrillIds() {
    var rand = seededRandom(hashString("daily-" + todayKey()));
    var picked = [];
    var quizzes = DRILLS.filter(function (d) { return d.kind === "quiz"; });
    if (quizzes.length) picked.push(shuffled(quizzes, rand)[0].id);
    var subjects = ["html", "css", "js", "oop", "python"];
    shuffled(subjects, rand).forEach(function (subject) {
      if (picked.length >= 5) return;
      var pool = drillsForSubject(subject).filter(function (d) { return d.kind !== "quiz"; });
      if (pool.length) picked.push(shuffled(pool, rand)[0].id);
    });
    if (picked.length < 5) {
      shuffled(DRILLS.filter(function (d) { return d.kind !== "quiz"; }), rand).forEach(function (d) {
        if (picked.length < 5 && picked.indexOf(d.id) === -1) picked.push(d.id);
      });
    }
    return picked;
  }

  function getPracticeSet(setId) {
    var project = getProject(setId);
    if (project && project.warmups) {
      return {
        id: project.id, kind: "workplace", subject: project.subjects[0],
        title: project.title, summary: "Practise these four skills, then use them together in the project.",
        drills: project.warmups.map(getDrill)
      };
    }
    if (setId === "daily") {
      var ids = dailyDrillIds();
      return {
        id: "daily",
        kind: "daily",
        subject: null,
        title: "Today's mix",
        summary: "Five short drills chosen for today: one quick recall quiz and four code exercises from different subjects.",
        drills: ids.map(getDrill).filter(Boolean)
      };
    }
    var course = getCourse(setId);
    if (!course) return null;
    var list = drillsForSubject(setId).filter(d => !d.projectId);
    if (!list.length) return null;
    return {
      id: setId,
      kind: "subject",
      subject: setId,
      title: (course.shortName || course.title) + " practice",
      summary: "Short, checkable exercises that cover the " + (course.shortName || course.title) + " course from first principles to real code.",
      drills: list
    };
  }

  function drillSolvedOnce(id) {
    return !!(state.practice.solved && state.practice.solved[id]);
  }

  function drillSolvedToday(id) {
    var rec = state.practice.solved && state.practice.solved[id];
    return !!(rec && rec.lastDay === todayKey());
  }

  function isDrillSolvedInSet(drill, set) {
    return set && set.kind === "daily" ? drillSolvedToday(drill.id) : drillSolvedOnce(drill.id);
  }

  function subjectSolvedCount(subject) {
    return getPracticeSet(subject).drills.filter(d => drillSolvedOnce(d.id)).length;
  }

  function totalSolvedDrills() {
    return DRILLS.filter(function (d) { return drillSolvedOnce(d.id); }).length;
  }

  function todayDrillCount() {
    return Number(state.practice.log && state.practice.log[todayKey()]) || 0;
  }

  function practiceStreak() {
    var count = 0;
    var day = new Date();
    if (!(Number(state.practice.log && state.practice.log[localDateKey(day)]) > 0)) day = shiftDate(day, -1);
    while ((Number(state.practice.log && state.practice.log[localDateKey(day)]) || 0) > 0) {
      count += 1;
      day = shiftDate(day, -1);
    }
    return count;
  }

  function markDrillSolved(drill) {
    if (!drill) return;
    if (!state.practice.solved) state.practice.solved = {};
    if (!state.practice.log) state.practice.log = {};
    var day = todayKey();
    var rec = state.practice.solved[drill.id];
    if (!rec || typeof rec !== "object") rec = { count: 0 };
    if (rec.lastDay !== day) {
      state.practice.log[day] = (Number(state.practice.log[day]) || 0) + 1;
    }
    rec.count = (Number(rec.count) || 0) + 1;
    rec.lastDay = day;
    rec.solvedAt = Date.now();
    state.practice.solved[drill.id] = rec;
    saveState();
  }

  function firstUnsolvedIndex(set, todayOnly) {
    for (var i = 0; i < set.drills.length; i++) {
      var drill = set.drills[i];
      var done = todayOnly ? drillSolvedToday(drill.id) : drillSolvedOnce(drill.id);
      if (!done) return i;
    }
    return 0;
  }

  /* ---- Guided projects ---- */

  function getProject(id) {
    for (var i = 0; i < PROJECTS.length; i++) if (PROJECTS[i].id === id) return PROJECTS[i];
    return null;
  }

  function projectsForSubject(subject) {
    return PROJECTS.filter(function (p) { return (p.subjects || []).indexOf(subject) !== -1; });
  }

  function projectStepDone(projectId, index) {
    var rec = state.projects && state.projects[projectId];
    var step = rec && rec.steps && rec.steps[String(index + 1)];
    return !!(step && step.done);
  }

  function projectDoneCount(project) {
    var count = 0;
    for (var i = 0; i < project.steps.length; i++) if (projectStepDone(project.id, i)) count += 1;
    return count;
  }

  function projectComplete(projectId) {
    var project = getProject(projectId);
    return !!project && project.steps.length > 0 && projectDoneCount(project) === project.steps.length;
  }

  function totalCompleteProjects() {
    return PROJECTS.filter(function (p) { return projectComplete(p.id); }).length;
  }

  function markProjectStep(project, index) {
    if (!state.projects) state.projects = {};
    var rec = state.projects[project.id];
    if (!rec || typeof rec !== "object") rec = { steps: {} };
    if (!rec.steps || typeof rec.steps !== "object") rec.steps = {};
    state.projects[project.id] = rec;
    if (!projectStepDone(project.id, index)) {
      rec.steps[String(index + 1)] = { done: true, doneAt: Date.now() };
      if (projectDoneCount(project) === project.steps.length) rec.completedAt = Date.now();
      saveState();
      return true;
    }
    return false;
  }

  function firstIncompleteProjectStep(project) {
    for (var i = 0; i < project.steps.length; i++) {
      if (!projectStepDone(project.id, i)) return i;
    }
    return 0;
  }

  /* ---- Guided path ---- */

  function pathStages() {
    return GUIDED_PATH && Array.isArray(GUIDED_PATH.stages) ? GUIDED_PATH.stages : [];
  }

  function pathFlatTasks() {
    var list = [];
    pathStages().forEach(function (stage, stageIndex) {
      (stage.tasks || []).forEach(function (task, taskIndex) {
        list.push({ stage: stage, stageIndex: stageIndex, task: task, taskIndex: taskIndex });
      });
    });
    return list;
  }

  function pathTaskTitle(task) {
    if (task.label) return task.label;
    if (task.kind === "lesson") {
      var found = findLesson(task.courseId, task.lessonId);
      return found ? found.lesson.title : "Lesson";
    }
    if (task.kind === "practice") {
      var set = getPracticeSet(task.setId);
      return set ? set.title : "Practice";
    }
    if (task.kind === "project") {
      var p = getProject(task.projectId);
      return p ? p.title : "Project";
    }
    if (task.kind === "exam") {
      if (task.examId === "final" && FINAL) return FINAL.title;
      var c = getCourse(task.examId);
      return c ? c.exam.title : "Exam";
    }
    return "Task";
  }

  function pathTaskDone(task) {
    if (!task) return false;
    if (task.kind === "lesson") {
      var found = findLesson(task.courseId, task.lessonId);
      return !!(found && lessonDone(found.lesson.id));
    }
    if (task.kind === "practice") {
      var set = getPracticeSet(task.setId);
      return !!set && set.drills.length > 0 && set.drills.every(function (d) { return drillSolvedOnce(d.id); });
    }
    if (task.kind === "project") return projectComplete(task.projectId);
    if (task.kind === "exam") return examPassed(task.examId);
    return false;
  }

  function firstIncompletePathTask() {
    var tasks = pathFlatTasks();
    for (var i = 0; i < tasks.length; i++) if (!pathTaskDone(tasks[i].task)) return tasks[i];
    return null;
  }

  function pathTaskHref(task) {
    if (!task) return "#/path";
    if (task.kind === "lesson") {
      var found = findLesson(task.courseId, task.lessonId);
      return found ? "#/lesson/" + found.course.id + "/" + found.lesson.id : "#/path";
    }
    if (task.kind === "practice") {
      var set = getPracticeSet(task.setId);
      if (!set) return "#/practice";
      var idx = firstUnsolvedIndex(set, false);
      return "#/practice/" + set.id + "/" + (idx + 1);
    }
    if (task.kind === "project") {
      var project = getProject(task.projectId);
      if (!project) return "#/projects";
      if (projectComplete(project.id)) return "#/project/" + project.id + "/complete";
      return "#/project/" + project.id + "/" + (firstIncompleteProjectStep(project) + 1);
    }
    if (task.kind === "exam") {
      return task.examId === "final" ? "#/exam/final" : "#/exam/" + task.examId;
    }
    return "#/path";
  }

  function pathKindMeta(kind) {
    if (kind === "lesson") return { label: "Lesson", icon: "book" };
    if (kind === "practice") return { label: "Practice", icon: "bolt" };
    if (kind === "project") return { label: "Build", icon: "layers" };
    return { label: "Exam", icon: "exam" };
  }

  function pathStats() {
    var tasks = pathFlatTasks();
    var done = 0;
    tasks.forEach(function (entry) { if (pathTaskDone(entry.task)) done += 1; });
    return { tasks: tasks, done: done, total: tasks.length, pct: percent(done, tasks.length) };
  }

  /* ------------------------------------------------------------------------
     Syntax highlighting (safe: all text is escaped before spans are added)
     ------------------------------------------------------------------------ */

  function span(cls, text) {
    return '<span class="' + cls + '">' + esc(text) + "</span>";
  }

  function highlightHtml(src) {
    var out = "", i = 0, len = src.length;
    while (i < len) {
      var lt = src.indexOf("<", i);
      if (lt === -1) { out += esc(src.slice(i)); break; }
      out += esc(src.slice(i, lt));
      if (src.substr(lt, 4) === "<!--") {
        var cEnd = src.indexOf("-->", lt + 4);
        var cStop = cEnd === -1 ? len : cEnd + 3;
        out += span("tok-com", src.slice(lt, cStop));
        i = cStop;
        continue;
      }
      if (/^<!doctype/i.test(src.slice(lt, lt + 9))) {
        var dEnd = src.indexOf(">", lt);
        var dStop = dEnd === -1 ? len : dEnd + 1;
        out += span("tok-at", src.slice(lt, dStop));
        i = dStop;
        continue;
      }
      var tagMatch = /^<\/?[A-Za-z][\w:-]*/.exec(src.slice(lt));
      if (!tagMatch) { out += "&lt;"; i = lt + 1; continue; }
      out += span("tok-tag", tagMatch[0]);
      i = lt + tagMatch[0].length;
      while (i < len) {
        if (src[i] === ">") { out += span("tok-tag", ">"); i += 1; break; }
        if (src.slice(i, i + 2) === "/>") { out += span("tok-tag", "/>"); i += 2; break; }
        var ws = /^\s+/.exec(src.slice(i));
        if (ws) { out += esc(ws[0]); i += ws[0].length; continue; }
        if (src[i] === "=") {
          out += span("tok-punc", "=");
          i += 1;
          var vLead = /^\s*/.exec(src.slice(i))[0];
          out += esc(vLead);
          i += vLead.length;
          var val = /^("[^"]*"|'[^']*'|[^\s>]+)/.exec(src.slice(i));
          if (val) { out += span("tok-str", val[0]); i += val[0].length; }
          continue;
        }
        var nm = /^[^\s=/>]+/.exec(src.slice(i));
        if (!nm) { out += esc(src[i]); i += 1; continue; }
        out += span("tok-attr", nm[0]);
        i += nm[0].length;
        var mid = /^(\s*)(=)/.exec(src.slice(i));
        if (mid) {
          out += esc(mid[1]) + span("tok-punc", "=");
          i += mid[0].length;
          var vLead2 = /^\s*/.exec(src.slice(i))[0];
          out += esc(vLead2);
          i += vLead2.length;
          var val2 = /^("[^"]*"|'[^']*'|[^\s>]+)/.exec(src.slice(i));
          if (val2) { out += span("tok-str", val2[0]); i += val2[0].length; }
        }
      }
    }
    return out;
  }

  function cssSelectorHtml(text) {
    var re = /(\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|([.#][\w-]+|::?[\w-]+(?:\([^)]*\))?|@[\w-]+|\b[A-Za-z][\w-]*\b)|(\d+(?:\.\d+)?)|([^\s])/g;
    var out = "", last = 0, m;
    while ((m = re.exec(text))) {
      if (m.index > last) out += esc(text.slice(last, m.index));
      if (m[1]) out += span("tok-com", m[1]);
      else if (m[2]) out += span("tok-str", m[2]);
      else if (m[3]) out += span(m[3].charAt(0) === "@" ? "tok-at" : "tok-selector", m[3]);
      else if (m[4]) out += span("tok-num", m[4]);
      else out += esc(m[5]);
      last = re.lastIndex;
    }
    out += esc(text.slice(last));
    return out;
  }

  function cssValueHtml(text) {
    var re = /(\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(#[0-9a-fA-F]{3,8}\b)|(-?\d*\.?\d+(?:px|rem|em|%|vh|vw|vmin|vmax|s|ms|deg|fr|ch|ex|pt)?)|(!important\b)|(--[\w-]+)|([A-Za-z-]+)(?=\()/g;
    var out = "", last = 0, m;
    while ((m = re.exec(text))) {
      if (m.index > last) out += esc(text.slice(last, m.index));
      if (m[1]) out += span("tok-com", m[1]);
      else if (m[2]) out += span("tok-str", m[2]);
      else if (m[3] || m[4]) out += span("tok-num", m[3] || m[4]);
      else if (m[5]) out += span("tok-kw", m[5]);
      else if (m[6]) out += span("tok-const", m[6]);
      else out += span("tok-fn", m[7]);
      last = re.lastIndex;
    }
    out += esc(text.slice(last));
    return out;
  }

  function cssDeclHtml(text) {
    var colon = text.indexOf(":");
    if (colon === -1) return esc(text);
    var before = text.slice(0, colon);
    var lead = /^\s*/.exec(before)[0];
    var name = before.trim();
    var after = text.slice(colon + 1);
    return esc(lead) + span("tok-prop", name) + span("tok-punc", ":") + cssValueHtml(after);
  }

  function highlightCss(src) {
    var out = "", i = 0, len = src.length, stack = [], buf = "";

    function inRules() {
      return stack.length === 0 || stack[stack.length - 1] === "rules";
    }

    while (i < len) {
      if (src.slice(i, i + 2) === "/*") {
        var end = src.indexOf("*/", i + 2);
        var stop = end === -1 ? len : end + 2;
        if (buf) {
          out += inRules() ? cssSelectorHtml(buf) : esc(buf);
          buf = "";
        }
        out += span("tok-com", src.slice(i, stop));
        i = stop;
        continue;
      }
      var ch = src[i];
      if (inRules()) {
        if (ch === "{") {
          var trimmed = buf.trim();
          var isAtRule = /^@(media|supports|keyframes|container|layer|document|scope)\b/i.test(trimmed);
          out += cssSelectorHtml(buf) + span("tok-punc", "{");
          buf = "";
          stack.push(isAtRule ? "rules" : "decls");
          i += 1;
          continue;
        }
        if (ch === "}") {
          out += cssSelectorHtml(buf) + span("tok-punc", "}");
          buf = "";
          if (stack.length) stack.pop();
          i += 1;
          continue;
        }
        if (ch === ";" && buf.trim().charAt(0) === "@") {
          out += cssSelectorHtml(buf) + span("tok-punc", ";");
          buf = "";
          i += 1;
          continue;
        }
        buf += ch;
        i += 1;
      } else {
        if (ch === ";") {
          out += cssDeclHtml(buf) + span("tok-punc", ";");
          buf = "";
          i += 1;
          continue;
        }
        if (ch === "}") {
          out += cssDeclHtml(buf) + span("tok-punc", "}");
          buf = "";
          stack.pop();
          i += 1;
          continue;
        }
        buf += ch;
        i += 1;
      }
    }
    if (buf) out += inRules() ? cssSelectorHtml(buf) : cssDeclHtml(buf);
    return out;
  }

  var JS_KEYWORDS = "const|let|var|function|return|if|else|for|while|do|switch|case|break|continue|new|class|extends|super|this|typeof|instanceof|in|of|try|catch|finally|throw|delete|void|yield|async|await|static|import|export|from|default|debugger";

  function highlightJs(src) {
    var re = new RegExp(
      "(\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/)" +
      "|(\"(?:\\\\.|[^\"\\\\\\n])*\"|'(?:\\\\.|[^'\\\\\\n])*'|`(?:\\\\.|[^`\\\\])*`)" +
      "|(\\b(?:" + JS_KEYWORDS + ")\\b)" +
      "|(\\b(?:true|false|null|undefined|NaN|Infinity)\\b)" +
      "|(#[A-Za-z_$][\\w$]*)" +
      "|(\\b\\d+(?:\\.\\d+)?\\b)" +
      "|(\\b(?:console|Math|document|window|Object|Array|String|Number|Boolean|JSON|Promise|Set|Map|Date|Error|RegExp|parseInt|parseFloat)\\b)" +
      "|(\\b[A-Za-z_$][\\w$]*(?=\\s*\\())" +
      "|([A-Za-z_$][\\w$]*)" +
      "|([{}()\\[\\];,.])" +
      "|([+\\-*/%=<>!&|?:~^]+)", "g");
    var out = "", last = 0, m;
    while ((m = re.exec(src))) {
      if (m.index > last) out += esc(src.slice(last, m.index));
      if (m[1]) out += span("tok-com", m[1]);
      else if (m[2]) out += span("tok-str", m[2]);
      else if (m[3]) out += span("tok-kw", m[3]);
      else if (m[4]) out += span("tok-const", m[4]);
      else if (m[5]) out += span("tok-prop", m[5]);
      else if (m[6]) out += span("tok-num", m[6]);
      else if (m[7]) out += span("tok-builtin", m[7]);
      else if (m[8]) out += span("tok-fn", m[8]);
      else if (m[9]) out += esc(m[9]);
      else if (m[10]) out += span("tok-punc", m[10]);
      else out += span("tok-op", m[11]);
      last = re.lastIndex;
    }
    out += esc(src.slice(last));
    return out;
  }

  var PY_KEYWORDS = "and|as|assert|async|await|break|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|nonlocal|not|or|pass|raise|return|try|while|with|yield";
  var PY_CONSTS = "True|False|None";
  var PY_BUILTINS = "print|input|len|int|float|str|bool|list|dict|tuple|set|range|type|sum|min|max|abs|round|enumerate|zip|open|sorted|reversed|isinstance|super|object|Exception|ValueError|TypeError|IndexError|KeyError|ZeroDivisionError|FileNotFoundError";

  function highlightPy(src) {
    var re = new RegExp(
      "(#[^\\n]*)" +
      "|((?:[fFrRbBuU]{1,2})?(?:\"\"\"[\\s\\S]*?\"\"\"|'''[\\s\\S]*?'''|\"(?:\\\\.|[^\"\\\\\\n])*\"|'(?:\\\\.|[^'\\\\\\n])*'))" +
      "|(\\b(?:" + PY_KEYWORDS + ")\\b)" +
      "|(\\b(?:" + PY_CONSTS + ")\\b)" +
      "|(\\b\\d+(?:\\.\\d+)?\\b)" +
      "|(\\b(?:" + PY_BUILTINS + ")\\b)" +
      "|(\\b[A-Za-z_]\\w*(?=\\s*\\())" +
      "|(\\b[A-Za-z_]\\w*\\b)" +
      "|([{}()\\[\\];,.:])" +
      "|([+\\-*/%=<>!&|^~]+)", "g");
    var out = "", last = 0, m;
    while ((m = re.exec(src))) {
      if (m.index > last) out += esc(src.slice(last, m.index));
      if (m[1]) out += span("tok-com", m[1]);
      else if (m[2]) out += span("tok-str", m[2]);
      else if (m[3]) out += span("tok-kw", m[3]);
      else if (m[4]) out += span("tok-const", m[4]);
      else if (m[5]) out += span("tok-num", m[5]);
      else if (m[6]) out += span("tok-builtin", m[6]);
      else if (m[7]) out += span("tok-fn", m[7]);
      else if (m[8]) out += esc(m[8]);
      else if (m[9]) out += span("tok-punc", m[9]);
      else out += span("tok-op", m[10]);
      last = re.lastIndex;
    }
    out += esc(src.slice(last));
    return out;
  }

  function highlightCode(src, lang) {
    lang = String(lang || "").toLowerCase();
    if (lang === "html") return highlightHtml(src);
    if (lang === "css") return highlightCss(src);
    if (lang === "js" || lang === "javascript") return highlightJs(src);
    if (lang === "python" || lang === "py") return highlightPy(src);
    return esc(src);
  }

  /* ------------------------------------------------------------------------
     Routing
     ------------------------------------------------------------------------ */

  function parseHash() {
    var raw = window.location.hash || "#/";
    if (raw.charAt(0) === "#") raw = raw.slice(1);
    var parts = raw.split("/").filter(Boolean).map(function (part) {
      try { return decodeURIComponent(part); } catch (err) { return part; }
    });
    if (!parts.length) return { name: "home" };
    if (parts[0] === "course" && parts[1]) return { name: "course", courseId: parts[1] };
    if (parts[0] === "lesson" && parts[1] && parts[2]) return { name: "lesson", courseId: parts[1], lessonId: parts[2] };
    if (parts[0] === "exam" && parts[1]) return { name: "exam", examId: parts[1] };
    if (parts[0] === "certificate") return { name: "certificate" };
    if (parts[0] === "path") return { name: "path" };
    if (parts[0] === "practice") {
      if (parts[1] === "drill" && parts[2]) return { name: "drill", drillId: parts[2] };
      if (parts[1]) return { name: "practice", setId: parts[1], pos: parts[2] ? Number(parts[2]) : 1 };
      return { name: "practiceHub" };
    }
    if (parts[0] === "projects") return { name: "projects" };
    if (parts[0] === "project" && parts[1]) {
      if (parts[2] === "complete") return { name: "projectComplete", projectId: parts[1] };
      return { name: "project", projectId: parts[1], step: parts[2] ? Number(parts[2]) : 0 };
    }
    return { name: "notfound" };
  }

  function runCleanups() {
    while (cleanups.length) {
      var fn = cleanups.pop();
      try { fn(); } catch (err) { /* ignore */ }
    }
  }

  function handleRoute() {
    runCleanups();
    examSession = null;
    closeSidebar(false);
    currentRoute = parseHash();
    renderRoute();
  }

  function renderRoute() {
    var route = currentRoute;
    if (route.name === "home") {
      renderHome();
    } else if (route.name === "course") {
      var course = getCourse(route.courseId);
      if (course) renderCourse(course); else renderNotFound();
    } else if (route.name === "lesson") {
      var found = findLesson(route.courseId, route.lessonId);
      if (found) renderLesson(found.course, found.lesson, found.index); else renderNotFound();
    } else if (route.name === "exam") {
      var info = getExamInfo(route.examId);
      if (info) renderExamIntro(info); else renderNotFound();
    } else if (route.name === "certificate") {
      renderCertificate();
    } else if (route.name === "path") {
      renderPath();
    } else if (route.name === "practiceHub") {
      renderPracticeHub();
    } else if (route.name === "practice") {
      renderPracticeSet(route.setId, route.pos);
    } else if (route.name === "drill") {
      renderDrillPage(route.drillId);
    } else if (route.name === "projects") {
      renderProjects();
    } else if (route.name === "project") {
      renderProject(route.projectId, route.step);
    } else if (route.name === "projectComplete") {
      renderProjectComplete(route.projectId);
    } else {
      renderNotFound();
    }
  }

  function rerenderRoute() {
    runCleanups();
    examSession = null;
    closeSidebar(false);
    renderRoute();
  }

  function announce(message) {
    if (!announcer) return;
    announcer.textContent = "";
    window.setTimeout(function () {
      announcer.textContent = message;
    }, 60);
  }

  function footerHtml() {
    return '<footer class="site-footer">' +
      '<p>Zero to Code — learn a step, practise it, build something real.</p>' +
      '<p>Progress is stored only in this browser.</p>' +
      '</footer>';
  }

  /* ------------------------------------------------------------------------
     Shell: sidebar, topbar, breadcrumbs
     ------------------------------------------------------------------------ */

  function crumbCurrent(text) {
    return '<span class="current" aria-current="page">' + esc(text) + "</span>";
  }

  function crumbsFor(route) {
    var home = '<a href="#/">Home</a>';
    var sep = '<span class="sep" aria-hidden="true">/</span>';
    if (route.name === "home") return crumbCurrent("Home");
    if (route.name === "course") {
      var course = getCourse(route.courseId);
      return course ? home + sep + crumbCurrent(course.title) : home + sep + crumbCurrent("Not found");
    }
    if (route.name === "lesson") {
      var found = findLesson(route.courseId, route.lessonId);
      if (!found) return home + sep + crumbCurrent("Not found");
      return home + sep + '<a href="#/course/' + esc(found.course.id) + '">' + esc(found.course.shortName || found.course.title) + "</a>" + sep + crumbCurrent(found.lesson.title);
    }
    if (route.name === "exam") {
      var info = getExamInfo(route.examId);
      if (!info) return home + sep + crumbCurrent("Not found");
      if (info.isFinal) return home + sep + crumbCurrent(info.exam.title);
      return home + sep + '<a href="#/course/' + esc(info.course.id) + '">' + esc(info.course.shortName || info.course.title) + "</a>" + sep + crumbCurrent("Exam");
    }
    if (route.name === "certificate") return home + sep + crumbCurrent("Certificate");
    if (route.name === "path") return home + sep + crumbCurrent("Guided path");
    if (route.name === "practiceHub") return home + sep + crumbCurrent("Practice");
    if (route.name === "practice") {
      var set = getPracticeSet(route.setId);
      if (!set) return home + sep + crumbCurrent("Not found");
      return home + sep + '<a href="#/practice">Practice</a>' + sep + crumbCurrent(set.title);
    }
    if (route.name === "drill") {
      var drill = getDrill(route.drillId);
      if (!drill) return home + sep + crumbCurrent("Not found");
      return home + sep + '<a href="#/practice">Practice</a>' + sep + crumbCurrent(drill.title);
    }
    if (route.name === "projects") return home + sep + crumbCurrent("Projects");
    if (route.name === "project" || route.name === "projectComplete") {
      var project = getProject(route.projectId);
      if (!project) return home + sep + crumbCurrent("Not found");
      var base = home + sep + '<a href="#/projects">Projects</a>' + sep;
      if (route.name === "projectComplete") return base + '<a href="#/project/' + esc(project.id) + '">' + esc(project.title) + "</a>" + sep + crumbCurrent("Complete");
      return base + crumbCurrent(project.title);
    }
    return home + sep + crumbCurrent("Not found");
  }

  function activeSidebarCourseId() {
    var route = currentRoute;
    if (!route) return null;
    if (route.name === "course" || route.name === "lesson") return route.courseId;
    if (route.name === "exam" && route.examId !== "final") return route.examId;
    return null;
  }

  function renderSidebar() {
    var route = currentRoute || { name: "home" };
    var activeCourse = activeSidebarCourseId();
    var html = '<div class="sidebar-top">' +
      '<a class="brand" href="#/">' +
        '<span class="brand-mark">' + icon("apple-logo") + "</span>" +
        '<span class="brand-text"><strong>Zero to Code</strong><small>Learn by building</small></span>' +
      "</a>" +
      '<button type="button" class="sidebar-close" id="sidebar-close" aria-label="Close lessons menu">' + icon("close") + "</button>" +
      "</div>";

    html += '<nav class="side-nav" aria-label="Learning path">';
    var homeActive = route.name === "home";
    html += '<a class="side-link' + (homeActive ? " is-active" : "") + '" href="#/"' + (homeActive ? ' aria-current="page"' : "") + ">" +
      '<span class="side-link-icon">' + icon("home", "icon-sm") + "</span><span>Home</span></a>";
    html += '<p class="side-label">Learn by doing</p>';
    var pathInfo = pathStats();
    var pathActive = route.name === "path";
    html += '<a class="side-link' + (pathActive ? " is-active" : "") + '" href="#/path"' + (pathActive ? ' aria-current="page"' : "") + ">" +
      '<span class="side-link-icon">' + icon("path", "icon-sm") + "</span>" +
      '<span class="side-course-name">Guided path</span>' +
      '<span class="side-count' + (pathInfo.total && pathInfo.done === pathInfo.total ? " is-complete" : "") + '">' + pathInfo.done + "/" + pathInfo.total + "</span></a>";
    var practiceActive = route.name === "practiceHub" || route.name === "practice" || route.name === "drill";
    var solvedTotal = totalSolvedDrills();
    html += '<a class="side-link' + (practiceActive ? " is-active" : "") + '" href="#/practice"' + (practiceActive ? ' aria-current="page"' : "") + ">" +
      '<span class="side-link-icon">' + icon("bolt", "icon-sm") + "</span>" +
      '<span class="side-course-name">Practice</span>' +
      '<span class="side-count' + (DRILLS.length && solvedTotal === DRILLS.length ? " is-complete" : "") + '">' + solvedTotal + "/" + DRILLS.length + "</span></a>";
    var projectsActive = route.name === "projects" || route.name === "project" || route.name === "projectComplete";
    var completeProjects = totalCompleteProjects();
    html += '<a class="side-link' + (projectsActive ? " is-active" : "") + '" href="#/projects"' + (projectsActive ? ' aria-current="page"' : "") + ">" +
      '<span class="side-link-icon">' + icon("layers", "icon-sm") + "</span>" +
      '<span class="side-course-name">Projects</span>' +
      '<span class="side-count' + (PROJECTS.length && completeProjects === PROJECTS.length ? " is-complete" : "") + '">' + completeProjects + "/" + PROJECTS.length + "</span></a>";
    html += '<p class="side-label">Courses</p>';

    COURSES.forEach(function (course) {
      var done = courseDoneCount(course);
      var total = course.lessons.length;
      var complete = total > 0 && done === total;
      var isActive = activeCourse === course.id;
      html += '<a class="side-course' + (isActive ? " is-active" : "") + '" href="#/course/' + esc(course.id) + '"' +
        (route.name === "course" && route.courseId === course.id ? ' aria-current="page"' : "") + ">" +
        '<span class="side-badge" style="background:' + esc(course.tint) + ";color:" + esc(course.accent) + '">' + esc(course.icon) + "</span>" +
        '<span class="side-course-name">' + esc(course.shortName || course.title) + "</span>" +
        '<span class="side-count' + (complete ? " is-complete" : "") + '">' + done + "/" + total + "</span>" +
        "</a>";
      html += '<div class="side-lessons">';
      course.lessons.forEach(function (lesson, idx) {
        var active = route.name === "lesson" && route.courseId === course.id && route.lessonId === lesson.id;
        html += '<a class="side-lesson' + (active ? " is-active" : "") + '" href="#/lesson/' + esc(course.id) + "/" + esc(lesson.id) + '"' +
          (active ? ' aria-current="page"' : "") + ">" +
          '<span class="side-lesson-num">' + (idx + 1) + "</span>" +
          '<span class="side-lesson-title">' + esc(lesson.title) + "</span>" +
          (lessonDone(lesson.id) ? '<svg class="icon side-done" aria-hidden="true" focusable="false"><use href="#i-check"></use></svg><span class="sr-only">Completed</span>' : "") +
          "</a>";
      });
      html += "</div>";
    });

    html += '<div class="side-divider"></div>';
    if (FINAL) {
      var finalActive = route.name === "exam" && route.examId === "final";
      var frec = examRec("final");
      html += '<a class="side-link' + (finalActive ? " is-active" : "") + '" href="#/exam/final"' + (finalActive ? ' aria-current="page"' : "") + ">" +
        '<span class="side-link-icon">' + icon("exam", "icon-sm") + "</span>" +
        '<span class="side-course-name">Final exam</span>' +
        '<span class="side-count' + (examPassed("final") ? " is-complete" : "") + '">' + (frec ? clampPercent(frec.best) + "%" : "Not yet") + "</span>" +
        "</a>";
    }
    var certActive = route.name === "certificate";
    var eligible = certEligible();
    html += '<a class="side-link' + (certActive ? " is-active" : "") + '" href="#/certificate"' + (certActive ? ' aria-current="page"' : "") + ">" +
      '<span class="side-link-icon">' + icon("award", "icon-sm") + "</span>" +
      '<span class="side-course-name">Certificate</span>' +
      '<span class="side-count' + (eligible ? " is-complete" : "") + '">' + (eligible ? "Ready" : "Locked") + "</span>" +
      "</a>";
    html += "</nav>";

    var doneTotal = totalDoneLessons();
    var all = totalLessons();
    var pct = percent(doneTotal, all);
    html += '<div class="side-progress">' +
      '<div class="side-progress-top"><strong>Your progress</strong><span>' + pct + "%</span></div>" +
      '<div class="bar" role="progressbar" aria-label="Overall lesson progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><span style="width:' + pct + '%"></span></div>' +
      "<p>" + doneTotal + " of " + all + " lessons complete. Saved in this browser.</p>" +
      '<button type="button" class="side-reset" id="reset-progress">Reset progress</button>' +
      "</div>";

    sidebar.innerHTML = html;
  }

  function renderTopbar(crumbsHtml) {
    topbar.innerHTML =
      '<div class="topbar-left">' +
        '<button type="button" class="menu-btn" id="menu-btn" aria-label="Lessons" aria-controls="sidebar" aria-expanded="false">' +
          icon("menu") + "<span>Lessons</span>" +
        "</button>" +
        '<nav class="crumbs" aria-label="Breadcrumb">' + crumbsHtml + "</nav>" +
        '<a class="topbar-home" href="#/" aria-label="Zero to Code home">Zero to Code</a>' +
      "</div>" +
      '<div class="topbar-meta"><span class="saved-dot" aria-hidden="true"></span><span>Saved in this browser</span></div>';
  }

  function openSidebar() {
    sidebar.classList.add("is-open");
    if (backdrop) backdrop.hidden = false;
    document.body.classList.add("sidebar-open");
    var btn = document.getElementById("menu-btn");
    if (btn) btn.setAttribute("aria-expanded", "true");
    var close = document.getElementById("sidebar-close");
    if (close) close.focus({ preventScroll: true });
  }

  function closeSidebar(returnFocus) {
    sidebar.classList.remove("is-open");
    if (backdrop) backdrop.hidden = true;
    document.body.classList.remove("sidebar-open");
    var btn = document.getElementById("menu-btn");
    if (btn) {
      btn.setAttribute("aria-expanded", "false");
      if (returnFocus) btn.focus({ preventScroll: true });
    }
  }

  function sidebarIsOpen() {
    return sidebar.classList.contains("is-open");
  }

  /* ------------------------------------------------------------------------
     Reset dialog
     ------------------------------------------------------------------------ */

  function openResetDialog() {
    closeSidebar(false);
    document.body.classList.add("modal-open");
    if (resetDialog && typeof resetDialog.showModal === "function") {
      resetDialog.showModal();
    } else if (resetDialog) {
      resetDialog.setAttribute("open", "");
    }
  }

  function closeResetDialog() {
    document.body.classList.remove("modal-open");
    if (!resetDialog) return;
    if (typeof resetDialog.close === "function" && resetDialog.open) resetDialog.close();
    else resetDialog.removeAttribute("open");
  }

  function confirmReset() {
    state = defaultState();
    try { window.localStorage.removeItem(STORAGE_KEY); } catch (err) { /* ignore */ }
    saveState();
    closeResetDialog();
    closeSidebar(false);
    rerenderRoute();
    announce("All progress has been reset.");
  }

  /* ------------------------------------------------------------------------
     Shared page helpers
     ------------------------------------------------------------------------ */

  function wireCopyButtons(root) {
    var buttons = root.querySelectorAll("[data-copy]");
    Array.prototype.forEach.call(buttons, function (btn) {
      btn.addEventListener("click", function () {
        var block = btn.closest(".code-block");
        var codeEl = block ? block.querySelector("pre code") : null;
        var text = codeEl ? codeEl.textContent : "";
        copyText(text).then(function (ok) {
          btn.textContent = ok ? "Copied!" : "Press Ctrl+C";
          window.setTimeout(function () { btn.textContent = "Copy"; }, 1500);
        });
      });
    });
  }

  function legacyCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "-1000px";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
    document.body.removeChild(area);
    return ok;
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }

  function setPage(html, opts) {
    opts = opts || {};
    runCleanups();
    app.innerHTML = html + (opts.footer === false ? "" : footerHtml());
    renderTopbar(crumbsFor(currentRoute));
    renderSidebar();
    wireCopyButtons(app);
    document.title = (opts.title || "Learn to code") + " · Zero to Code";
    window.scrollTo(0, 0);
    if (opts.focusSelector) {
      var target = app.querySelector(opts.focusSelector);
      if (target && typeof target.focus === "function") {
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
        if (opts.announce) announce(opts.announce);
        return;
      }
    }
    app.focus({ preventScroll: true });
    if (opts.announce) announce(opts.announce);
  }

  /* ------------------------------------------------------------------------
     Home page
     ------------------------------------------------------------------------ */

  function pad2(number) {
    return (number < 10 ? "0" : "") + number;
  }

  function projectCardHtml(project) {
    var done = projectDoneCount(project);
    var total = project.steps.length;
    var complete = done === total;
    var pct = percent(done, total);
    var cta = complete ? "Review project" : (done > 0 ? "Continue project" : "Start project");
    var tags = (project.subjects || []).map(function (subject) {
      var c = subjectCourse(subject);
      return '<span class="pill" style="background:' + esc(c.tint) + ";color:" + esc(c.accent) + '">' + esc(c.shortName || c.title) + "</span>";
    }).join("");
    return '<a class="project-card" href="#/project/' + esc(project.id) + '" style="--accent:' + esc(project.accent || "#1f3a2e") + ";--tint:" + esc(project.tint || "#e7e0d1") + '">' +
      '<div class="project-card-top">' +
        '<span class="project-card-level">' + esc(project.level || "Guided") + "</span>" +
        (complete ? '<span class="pill pill-success">' + icon("check", "icon-sm") + "Complete</span>" : (done > 0 ? '<span class="pill pill-warn">' + done + "/" + total + " steps</span>" : "")) +
      "</div>" +
      '<p class="project-card-kicker">' + esc(project.kicker || "Real-world project") + "</p>" +
      "<h3>" + esc(project.title) + "</h3>" +
      '<p class="project-card-desc">' + esc(project.summary) + "</p>" +
      '<small class="project-requirements">Browser practice · No installation needed</small>' +
      '<div class="project-card-tags">' + tags + '<span class="pill">' + plural(total, "step") + '</span><span class="pill">' + esc(project.minutes || 30) + " min</span></div>" +
      '<div class="project-card-bar"><div class="bar"><span style="width:' + pct + '%"></span></div><span>' + pct + "%</span></div>" +
      '<div class="project-card-cta"><span>' + cta + '</span><span class="cta-arrow">' + (done > 0 || complete ? "Open" : "Build it") + " " + icon("arrow-right", "icon-sm") + "</span></div>" +
      "</a>";
  }

  function relatedDoingHtml(course) {
    var links = [];
    var set = getPracticeSet(course.id);
    if (set) {
      var solved = subjectSolvedCount(course.id);
      links.push('<a class="doing-link" href="#/practice/' + esc(set.id) + "/" + (firstUnsolvedIndex(set, false) + 1) + '">' +
        '<span class="doing-link-icon">' + icon("bolt", "icon-sm") + "</span>" +
        '<span class="doing-link-main"><strong>' + esc(set.title) + "</strong><small>" + solved + " of " + set.drills.length + " drills solved</small></span>" +
        '<span class="doing-link-go">Practise</span></a>');
    }
    projectsForSubject(course.id).forEach(function (project) {
      var done = projectDoneCount(project);
      var complete = done === project.steps.length;
      links.push('<a class="doing-link" href="#/project/' + esc(project.id) + '">' +
        '<span class="doing-link-icon">' + icon("layers", "icon-sm") + "</span>" +
        '<span class="doing-link-main"><strong>' + esc(project.title) + "</strong><small>" + (complete ? "Complete" : done + " of " + project.steps.length + " steps done") + " · " + esc(project.level || "Guided") + "</small></span>" +
        '<span class="doing-link-go">' + (complete ? "Review" : (done > 0 ? "Continue" : "Build")) + "</span></a>");
    });
    return links.length ? '<div class="doing-links">' + links.join("") + "</div>" : "";
  }

  function courseCardHtml(course) {
    var done = courseDoneCount(course);
    var total = course.lessons.length;
    var pct = percent(done, total);
    var cta = done === 0 ? "Start course" : (done === total ? "Review course" : "Continue course");
    var status = done === 0 ? "Not started" : (done === total ? "All lessons complete" : done + " of " + total + " lessons done");
    var passed = examPassed(course.id);
    var rec = examRec(course.id);
    return '<a class="path-card" href="#/course/' + esc(course.id) + '" style="--accent:' + esc(course.accent) + ";--tint:" + esc(course.tint) + '">' +
      '<div class="path-top">' +
        '<span class="icon-tile">' + esc(course.icon) + "</span>" +
        '<span class="path-index">Course ' + pad2(course.order || 1) + "</span>" +
      "</div>" +
      "<h3>" + esc(course.title) + "</h3>" +
      '<p class="path-desc">' + esc(course.summary) + "</p>" +
      '<div class="path-meta">' +
        '<span class="pill">' + esc(course.level) + "</span>" +
        '<span class="pill">' + plural(total, "lesson") + "</span>" +
        '<span class="pill">' + courseMinutes(course) + " min</span>" +
        (passed ? '<span class="pill pill-success">' + icon("check", "icon-sm") + " Exam passed" + (rec ? " · " + clampPercent(rec.best) + "%" : "") + "</span>" : "") +
      "</div>" +
      '<div class="path-progress">' +
        '<div class="path-progress-top"><strong>' + status + "</strong><span>" + pct + "%</span></div>" +
        '<div class="bar"><span style="width:' + pct + '%"></span></div>' +
      "</div>" +
      '<div class="path-cta"><span>' + cta + '</span><span class="cta-arrow">Open ' + icon("arrow-right", "icon-sm") + "</span></div>" +
      "</a>";
  }

  function renderHome() {
    var pathInfo = pathStats();
    var nextTask = firstIncompletePathTask();
    var primary;
    if (nextTask) {
      primary = { href: "#/path", label: pathInfo.done > 0 ? "Continue the guided path" : "Start the guided path" };
    } else if (GUIDED_PATH) {
      primary = { href: "#/certificate", label: certEligible() ? "Open your certificate" : "See certificate progress" };
    } else {
      primary = { href: "#/practice", label: "Start practising" };
    }

    var html = '<section class="hero">' +
      '<div class="hero-copy">' +
        '<p class="eyebrow"><span class="dot"></span>Beginner to intermediate · Learn, practise, build</p>' +
        "<h1>Start from zero. <em>Build real things.</em></h1>" +
        '<p class="lead">Learn one small step, practise it straight away, then build something real. Start with two apples in a basket and finish with a storefront, a checkout, a to-do app and a Python sales report.</p>' +
        '<div class="hero-actions">' +
          '<a class="btn btn-accent" href="' + primary.href + '">' + esc(primary.label) + icon("arrow-right", "icon-sm") + "</a>" +
          '<a class="btn btn-ghost" href="#/practice">Practice for five minutes</a>' +
        "</div>" +
        (nextTask ? '<p class="hero-next">Up next on your path: <strong>' + esc(pathTaskTitle(nextTask.task)) + "</strong></p>" : "") +
        '<div class="hero-stats">' +
          '<div class="hero-stat"><strong>' + COURSES.length + "</strong><span>Courses</span></div>" +
          '<div class="hero-stat"><strong>' + totalLessons() + "</strong><span>Lessons</span></div>" +
          '<div class="hero-stat"><strong>' + DRILLS.length + "</strong><span>Practice drills</span></div>" +
          '<div class="hero-stat"><strong>' + PROJECTS.length + "</strong><span>Projects</span></div>" +
          '<div class="hero-stat"><strong>' + (COURSES.length + (FINAL ? 1 : 0)) + "</strong><span>Exams</span></div>" +
        "</div>" +
      "</div>" +
      '<div class="hero-art">' +
        '<div class="hero-art-frame">' +
          '<img src="assets/apple-basket.svg" width="520" height="400" alt="A wicker basket holding exactly two red apples, with a small tag that reads 2 apples.">' +
        "</div>" +
        '<div class="art-note one"><span class="tag tag-html">&lt;h1&gt;</span> My Apple Basket</div>' +
        '<div class="art-note two"><span class="tag tag-js">JS</span> apples += 1;</div>' +
      "</div>" +
      "</section>";

    var dailyPreview = getPracticeSet("daily");
    var todayDone = todayDrillCount();
    var streak = practiceStreak();
    var goalPct = clampPercent((todayDone / DAILY_GOAL) * 100);
    var dailyNext = dailyPreview ? firstUnsolvedIndex(dailyPreview, true) : 0;

    html += '<section class="pillars" aria-label="How Zero to Code works">' +
      '<article class="pillar">' +
        '<span class="pillar-icon">' + icon("book") + "</span>" +
        '<p class="pillar-kicker">Learn</p>' +
        "<h2>Short steps, plain words</h2>" +
        "<p>Each lesson is split into numbered steps with a clear goal, a worked example and one key takeaway to remember.</p>" +
        '<a class="text-link" href="#/course/html">Browse the lessons ' + icon("arrow-right", "icon-sm") + "</a>" +
      "</article>" +
      '<article class="pillar">' +
        '<span class="pillar-icon">' + icon("bolt") + "</span>" +
        '<p class="pillar-kicker">Practice</p>' +
        "<h2>Try it and get instant feedback</h2>" +
        "<p>Try a short drill and compare your output with the goal. Come back tomorrow for a fresh mix of questions.</p>" +
        '<a class="text-link" href="#/practice">Open the practice hub ' + icon("arrow-right", "icon-sm") + "</a>" +
      "</article>" +
      '<article class="pillar">' +
        '<span class="pillar-icon">' + icon("layers") + "</span>" +
        '<p class="pillar-kicker">Build</p>' +
        "<h2>Real projects, step by step</h2>" +
        "<p>Build a storefront, design a printable invoice or help a support team manage requests. Download your code to adapt it for your own work.</p>" +
        '<a class="text-link" href="#/projects">See the projects ' + icon("arrow-right", "icon-sm") + "</a>" +
      "</article>" +
      "</section>";

    html += '<section class="section" aria-labelledby="courses-title">' +
      '<div class="section-head">' +
        '<p class="eyebrow"><span class="dot"></span>The path</p>' +
        '<h2 id="courses-title">Five courses, one step at a time</h2>' +
        "<p>Each course starts from scratch with plain-English explanations and two apples in a basket. Work through them in order or jump to the topic you need.</p>" +
      "</div>" +
      '<div class="topic-search" role="search"><label for="topic">Find a lesson or topic</label>' +
      '<input id="topic" type="search" placeholder="Try SVG, closures or recursion" aria-controls="topic-results">' +
      '<small role="status" id="topic-count"></small><div id="topic-results"></div></div>' +
      '<div class="paths-grid">' + COURSES.map(courseCardHtml).join("") + "</div>" +
      "</section>";

    var dailyRows = dailyPreview ? dailyPreview.drills.map(function (drill, idx) {
      var done = drillSolvedToday(drill.id);
      var course = subjectCourse(drill.subject);
      return '<li><a class="daily-row' + (done ? " is-done" : "") + '" href="#/practice/daily/' + (idx + 1) + '">' +
        '<span class="daily-num">' + (done ? icon("check", "icon-sm") : (idx + 1)) + "</span>" +
        '<span class="daily-main"><strong>' + esc(drill.title) + '</strong><small>' + esc(course.shortName || course.title) + " · " + esc(drill.topic || "") + " · " + (drill.kind === "quiz" ? "Recall quiz" : levelLabel(drill.level)) + "</small></span>" +
        '<span class="daily-go">' + (done ? "Done" : "Start") + "</span>" +
        "</a></li>";
    }).join("") : "";

    html += '<section class="section practice-home" aria-labelledby="practice-title">' +
      '<div class="practice-home-copy">' +
        '<p class="eyebrow"><span class="dot"></span>Practice</p>' +
        '<h2 id="practice-title">Five minutes. Instant feedback.</h2>' +
        "<p>Reading is not the same as knowing. Short drills let you write real code and check it immediately. Come back each day for a fresh mix of five drills, or focus on one subject.</p>" +
        '<ul class="practice-home-points">' +
          "<li>" + icon("check") + "<span>One quiz and four code drills in every daily mix</span></li>" +
          "<li>" + icon("check") + "<span>Checklists for markup and styles, output checks for programs</span></li>" +
          "<li>" + icon("check") + "<span>Hints and worked solutions for code exercises</span></li>" +
        "</ul>" +
        '<div class="hero-actions">' +
          (dailyPreview ? '<a class="btn btn-accent" href="#/practice/daily/' + (dailyNext + 1) + '">' + (todayDone > 0 ? "Continue today's mix" : "Start today's mix") + icon("arrow-right", "icon-sm") + "</a>" : "") +
          '<a class="btn btn-ghost" href="#/practice">All practice sets</a>' +
        "</div>" +
      "</div>" +
      '<div class="practice-preview panel">' +
        '<div class="practice-preview-head"><div><p class="eyebrow"><span class="dot"></span>Today\'s mix</p><h3>' + todayDone + " of " + DAILY_GOAL + " drills done</h3></div>" +
          '<span class="pill' + (streak > 0 ? " pill-warn" : "") + '">' + icon("bolt", "icon-sm") + " " + streak + "-day streak</span></div>" +
        '<div class="bar" role="progressbar" aria-label="Daily practice goal" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + goalPct + '"><span style="width:' + goalPct + '%"></span></div>' +
        '<p class="practice-preview-note">' + (todayDone >= DAILY_GOAL ? "Daily goal complete — keep going if you like." : "Solve " + plural(Math.max(0, DAILY_GOAL - todayDone), "more drill") + " to hit today's goal.") + "</p>" +
        '<ol class="daily-list">' + dailyRows + "</ol>" +
      "</div>" +
      "</section>";

    html += '<section class="section" aria-labelledby="projects-title">' +
      '<div class="section-head section-head-row">' +
        "<div>" +
          '<p class="eyebrow"><span class="dot"></span>Build</p>' +
          '<h2 id="projects-title">Real projects, one step at a time</h2>' +
          "<p>Each project breaks a real build into small steps. You always know what to do next, and code checkpoints tell you when a step is done.</p>" +
        "</div>" +
        '<a class="btn btn-ghost" href="#/projects">All ' + PROJECTS.length + " projects " + icon("arrow-right", "icon-sm") + "</a>" +
      "</div>" +
      capstoneCard() +
      '<div class="project-grid">' + workplaceProjects().map(projectCardHtml).join("") + "</div>" +
      "</section>";

    var goalPaths = [
      { title: "Build and publish my first website",
        desc: "Learn the structure with HTML, the design with CSS and the behaviour with JavaScript. Finish with a market guide, a product grid, a checkout and a live launch checklist.",
        links: [["html", "html-1", "Start HTML"], ["css", "css-1", "Start CSS"], ["js", "js-1", "Start JavaScript"], ["html", "html-18", "Publish your site"]] },
      { title: "Understand OOP by designing",
        desc: "Move from classes and encapsulation to composition, invariants and tests. Then learn when a function is the better choice and how factory, strategy and observer patterns keep larger programs flexible.",
        links: [["oop", "oop-1", "Start OOP"], ["oop", "oop-12", "Inventory project"], ["oop", "oop-17", "When to use OOP"], ["oop", "oop-18", "Design patterns"]] },
      { title: "Python for the web & automation",
        desc: "Write the handler behind a JSON API, automate folders and scheduled reports, fetch data responsibly and package a project so it runs on another machine.",
        links: [["python", "py-20", "Web routes & JSON"], ["python", "py-24", "File automation"], ["python", "py-25", "APIs & scraping"], ["python", "py-27", "Tests & deployment"]] },
      { title: "Python for data & AI",
        desc: "Clean CSV data, compute summaries, understand pandas, NumPy and charts, train a tiny model and learn how to judge whether a prediction is trustworthy.",
        links: [["python", "py-21", "CSV & statistics"], ["python", "py-22", "pandas & NumPy"], ["python", "py-23", "Train a tiny model"], ["python", "py-26", "Report project"]] }
    ];
    html += '<section class="section" aria-labelledby="goals-title">' +
      '<div class="section-head">' +
        '<p class="eyebrow"><span class="dot"></span>Choose a goal</p>' +
        '<h2 id="goals-title">What do you want to build?</h2>' +
        "<p>Follow a course in order, or use these routes to reach a specific goal. Every link opens a lesson you can read and practise immediately.</p>" +
      "</div>" +
      '<div class="goal-grid">' + goalPaths.map(function (goal) {
        return '<article class="goal-card"><h3>' + esc(goal.title) + "</h3><p>" + esc(goal.desc) + "</p>" +
          '<div class="goal-links">' + goal.links.map(function (link) {
            return '<a href="#/lesson/' + link[0] + "/" + link[1] + '">' + esc(link[2]) + "</a>";
          }).join("") + "</div></article>";
      }).join("") + "</div></section>";

    html += '<section class="section" aria-labelledby="method-title">' +
      '<div class="section-head">' +
        '<p class="eyebrow"><span class="dot"></span>How it works</p>' +
        '<h2 id="method-title">Learn, practise, build</h2>' +
        "<p>Every part of Zero to Code follows the same simple rhythm, so you always know what to do next.</p>" +
      "</div>" +
      '<div class="steps-grid">' +
        '<div class="step-card"><span class="step-num">01</span><h3>Learn a small step</h3><p>Read one focused explanation, follow the example and predict what will happen. Each lesson is split into numbered steps with a key takeaway.</p></div>' +
        '<div class="step-card"><span class="step-num">02</span><h3>Practise straight away</h3><p>Answer the quick check, then solve short code drills. Checklists give instant feedback, and hints are there when you need a nudge.</p></div>' +
        '<div class="step-card"><span class="step-num">03</span><h3>Build something real</h3><p>Apply what you learned in guided projects. Finish each step, pass the course exams and the final, then print your certificate.</p></div>' +
      "</div>" +
      "</section>";

    var checks = COURSES.map(function (course) {
      var ok = examPassed(course.id);
      return '<li class="' + (ok ? "is-done" : "") + '">' + icon("check") + esc(course.shortName || course.title) + " exam</li>";
    }).join("");
    if (FINAL) {
      checks += '<li class="' + (finalPassed() ? "is-done" : "") + '">' + icon("check") + "Final exam</li>";
    }
    var finalLabel = finalPassed() ? "Retake final exam" : "Start final exam";
    var certNote = certEligible() ? "Your certificate is ready" : "See certificate requirements";

    html += '<section class="final-banner" aria-labelledby="final-title">' +
      "<div>" +
        '<p class="eyebrow"><span class="dot"></span>The last page</p>' +
        '<h2 id="final-title">One final exam. One certificate.</h2>' +
        "<p>The final exam combines all five subjects in " + FINAL.questions.length + " questions. Complete every lesson and pass all six exams to unlock your printable certificate.</p>" +
      "</div>" +
      '<div class="final-side">' +
        '<ul class="final-checks" aria-label="Exams passed so far">' + checks + "</ul>" +
        (FINAL ? '<a class="btn btn-light" href="#/exam/final">' + finalLabel + icon("arrow-right", "icon-sm") + "</a>" : "") +
        '<a class="text-link" href="#/certificate">' + certNote + "</a>" +
      "</div>" +
      "</section>";

    setPage(html, { title: "Learn to code, one apple at a time", announce: "Home. Zero to Code learning path." });
    const compact = value => value.replace(/[^a-z0-9]+/g, "");
    const spelling = value => value
      .replace(/neighbou?r/g, "neighbor")
      .replace(/colou?r/g, "color")
      .replace(/behaviou?r/g, "behavior")
      .replace(/favourit[eu]/g, "favorite")
      .replace(/organis(e|ed|ing|ation)/g, "organiz$1")
      .replace(/practis(e|ed|ing)/g, "practic$1");
    const index = COURSES.flatMap(course => course.lessons.map(lesson => {
      const heading = spelling([course.shortName, lesson.title, lesson.goal, ZTC_TAKEAWAYS[lesson.id]].join(" ").toLowerCase());
      const sections = lesson.sections.map(section => {
        const text = spelling([section.title, ...section.blocks.map(b => b.code || b.p || b.practice ||
          b.note?.html || b.quiz?.question || b.table?.rows.flat().join(" "))].join(" ")
          .replace(/<\/?(code|strong|em|br)>/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").toLowerCase());
        return { title: section.title, text, compact: compact(text) };
      });
      return { course, lesson, heading, headingCompact: compact(heading), sections };
    }));
    const stripRich = value => String(value == null ? "" : value)
      .replace(/<[^>]+>/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
      .replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
    const extraIndex = [];
    PROJECTS.forEach(project => {
      const raw = spelling([project.title, project.summary, project.kicker, project.level,
        (project.skills || []).join(" "),
        ...(project.steps || []).flatMap(step => [step.title, step.summary, step.lab && step.lab.task])]
        .map(stripRich).join(" ").toLowerCase());
      extraIndex.push({
        href: "#/project/" + project.id, kind: "Project", label: project.title,
        small: project.kicker + " · " + plural(project.steps.length, "step"),
        text: raw, compactText: compact(raw)
      });
    });
    DRILLS.forEach(drill => {
      const raw = spelling([drill.title, drill.topic, drill.prompt, drill.question, drill.explain,
        (drill.options || []).join(" "), drill.hint, drill.solution]
        .map(stripRich).join(" ").toLowerCase());
      const course = subjectCourse(drill.subject);
      extraIndex.push({
        href: "#/practice/drill/" + drill.id, kind: "Practice", label: drill.title,
        small: (course.shortName || course.title) + " · " + (drill.topic || "Drill"),
        text: raw, compactText: compact(raw)
      });
    });
    const results = document.getElementById("topic-results");
    document.getElementById("topic").oninput = function () {
      const raw = spelling(this.value.trim().toLowerCase());
      const query = raw.replace(/[-_/]+/g, " ").replace(/\s+/g, " ");
      const compactQuery = compact(raw);
      const useCompact = compactQuery.length >= 4;
      const hits = [];
      if (raw) for (const entry of index) {
        const direct = entry.heading.includes(query) || (useCompact && entry.headingCompact.includes(compactQuery));
        const section = entry.sections.find(s => s.text.includes(query) || (useCompact && s.compact.includes(compactQuery)));
        if (direct || section) hits.push({ ...entry, section, direct });
      }
      const extras = raw ? extraIndex.filter(item =>
        item.text.includes(query) || (useCompact && item.compactText.includes(compactQuery))) : [];
      document.getElementById("topic-count").textContent = raw
        ? plural(hits.length, "matching lesson") + (extras.length ? " · " + extras.length + (extras.length === 1 ? " matching drill or project" : " matching drills or projects") : "")
        : "";
      results.innerHTML = hits.sort((a, b) => b.direct - a.direct).map(({ course, lesson, section }) =>
        `<a href="#/lesson/${course.id}/${lesson.id}">${esc(course.shortName)} · ${esc(lesson.title)}
         <small>${esc(section?.title || lesson.goal)}</small></a>`).join("") +
        extras.map(item =>
          `<a href="${item.href}">${esc(item.kind)} · ${esc(item.label)}
           <small>${esc(item.small)}</small></a>`).join("");
    };
  }

  /* ------------------------------------------------------------------------
     Course overview
     ------------------------------------------------------------------------ */

  function renderCourse(course) {
    var done = courseDoneCount(course);
    var total = course.lessons.length;
    var pct = percent(done, total);
    var minutes = courseMinutes(course);
    var rec = examRec(course.id);
    var exam = course.exam;
    var firstIncomplete = null;
    for (var i = 0; i < course.lessons.length; i++) {
      if (!lessonDone(course.lessons[i].id)) { firstIncomplete = course.lessons[i]; break; }
    }

    var rows = course.lessons.map(function (lesson, idx) {
      var isDone = lessonDone(lesson.id);
      var isNext = firstIncomplete && firstIncomplete.id === lesson.id;
      return (idx === course.workshopStart ? '<h3 class="workshop-heading">Intermediate workshops</h3>' :
        idx === course.topicStart ? '<h3 class="workshop-heading">More topics to master</h3>' :
        idx === course.lateStart ? '<h3 class="workshop-heading">' + esc(course.lateHeading || "Real-world projects") + '</h3>' : '') +
        '<a class="lesson-row' + (isDone ? " is-done" : "") + (isNext ? " is-next" : "") + '" href="#/lesson/' + esc(course.id) + "/" + esc(lesson.id) + '">' +
        '<span class="lesson-num" aria-hidden="true">' + (isDone ? icon("check", "icon-sm") : (idx + 1)) + "</span>" +
        '<div class="lesson-row-main">' +
          "<h3>" + esc(lesson.title) + (isDone ? ' <span class="sr-only">(completed)</span>' : "") + "</h3>" +
          "<p>" + esc(lesson.summary) + "</p>" +
        "</div>" +
        '<span class="lesson-row-side">' +
          '<span class="meta-text side-minutes">' + icon("clock", "icon-sm") + lesson.minutes + " min</span>" +
          (isDone ? '<span class="pill pill-success">' + icon("check", "icon-sm") + "Done</span>" : (isNext ? '<span class="pill pill-warn">Up next</span>' : "")) +
        "</span>" +
        "</a>";
    }).join("");

    var html = '<div style="--accent:' + esc(course.accent) + ";--tint:" + esc(course.tint) + '">' +
      '<section class="course-hero">' +
        '<div class="course-hero-top">' +
          '<span class="icon-tile is-large">' + esc(course.icon) + "</span>" +
          "<div>" +
            '<p class="course-kicker">' + esc(course.kicker) + "</p>" +
            "<h1>" + esc(course.title) + "</h1>" +
          "</div>" +
        "</div>" +
        '<p class="course-desc">' + esc(course.description) + "</p>" +
        '<div class="course-meta">' +
          '<span class="pill">' + esc(course.level) + "</span>" +
          '<span class="pill">' + plural(total, "lesson") + "</span>" +
          '<span class="pill">' + minutes + " min total</span>" +
          '<span class="pill">' + plural(exam.questions.length, "exam question") + "</span>" +
          (examPassed(course.id) ? '<span class="pill pill-success">' + icon("check", "icon-sm") + "Exam passed</span>" : "") +
        "</div>" +
        '<div class="course-progress">' +
          '<div class="course-progress-top"><span><strong>' + done + "</strong> of " + total + " lessons complete</span><span>" + pct + "%</span></div>" +
          '<div class="bar" role="progressbar" aria-label="Course lesson progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><span style="width:' + pct + '%"></span></div>' +
        "</div>" +
      "</section>" +
      '<details class="solution course-notes"><summary>Review all ' + total + ' key takeaways</summary><ol>' +
      course.lessons.map(function (lesson) {
        return '<li><a href="#/lesson/' + course.id + '/' + lesson.id + '">' + esc(lesson.title) +
          '</a><p>' + rich(ZTC_TAKEAWAYS[lesson.id]) + '</p></li>';
      }).join("") + '</ol></details>' +
      '<div class="course-layout">' +
        '<section class="panel" aria-labelledby="lessons-title">' +
          '<div class="panel-head"><h2 id="lessons-title">Lessons</h2><span>' + done + " of " + total + " done</span></div>" +
          '<div class="lesson-list">' + rows + "</div>" +
        "</section>" +
        '<aside class="aside-stack" aria-label="Course details">' +
          (relatedDoingHtml(course) ? '<section class="aside-card is-doing">' +
            '<p class="eyebrow"><span class="dot"></span>Practice &amp; build</p>' +
            "<h3>Turn this course into skill</h3>" +
            "<p>Solve short drills for instant feedback, then apply the ideas in a guided project.</p>" +
            relatedDoingHtml(course) +
          "</section>" : "") +
          '<section class="aside-card is-exam">' +
            '<p class="eyebrow"><span class="dot"></span>Course exam</p>' +
            "<h3>" + esc(exam.title) + "</h3>" +
            "<p>" + esc(exam.description) + "</p>" +
            '<ul class="exam-facts">' +
              "<li>" + icon("exam") + "<span>" + plural(exam.questions.length, "multiple-choice question") + "</span></li>" +
              "<li>" + icon("clock") + "<span>" + exam.minutes + " minutes to finish</span></li>" +
              "<li>" + icon("check") + "<span>" + exam.passMark + "% or more to pass</span></li>" +
            "</ul>" +
            (rec ? '<div class="best-score"><span>' + (rec.passed ? "Passed · best score" : "Best score so far") + "</span><strong>" + clampPercent(rec.best) + "%</strong></div>" : "") +
            '<a class="btn btn-accent" href="#/exam/' + esc(course.id) + '">' + (rec ? (rec.passed ? "Retake exam" : "Try the exam again") : "Start the exam") + icon("arrow-right", "icon-sm") + "</a>" +
            '<p class="aside-note">You can retake the exam as often as you like. Your best score is saved in this browser.</p>' +
          "</section>" +
          '<section class="aside-card">' +
            '<p class="eyebrow"><span class="dot"></span>What you will learn</p>' +
            "<h3>By the end of this course</h3>" +
            '<ul class="outcome-list">' +
              (course.outcomes || []).map(function (outcome) {
                return "<li>" + icon("check") + "<span>" + esc(outcome) + "</span></li>";
              }).join("") +
            "</ul>" +
          "</section>" +
        "</aside>" +
      "</div>" +
      "</div>";

    setPage(html, {
      title: course.title,
      announce: course.title + " course overview. " + done + " of " + total + " lessons complete."
    });
  }

  /* ------------------------------------------------------------------------
     Not found
     ------------------------------------------------------------------------ */

  function renderNotFound() {
    var html = '<div class="not-found">' +
      '<p class="eyebrow"><span class="dot"></span>Page not found</p>' +
      "<h1>That page is not in the workbook.</h1>" +
      "<p>The link may be out of date. Head back to the home page or pick a course from the menu.</p>" +
      '<div class="hero-actions" style="justify-content:center;margin:18px 0 0">' +
        '<a class="btn btn-primary" href="#/">Back to home</a>' +
      "</div>" +
      "</div>";
    setPage(html, { title: "Page not found", announce: "Page not found." });
  }

  /* ------------------------------------------------------------------------
     Practice hub and drill runner
     ------------------------------------------------------------------------ */

  function formatTodayLong() {
    try {
      return new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
    } catch (err) {
      return todayKey();
    }
  }

  function drillLabConfig(drill) {
    var c = drill.code || {};
    return {
      mode: drillMode(drill),
      title: drill.title,
      task: drill.prompt || "",
      html: c.html,
      css: c.css,
      js: c.js,
      python: c.python,
      expected: drill.expected,
      checks: drill.checks,
      appleDemo: false
    };
  }

  function drillSuccessHtml(drill, nextHtml, previous) {
    return '<div class="drill-success-main">' +
        '<span class="success-mark">' + icon("check") + "</span>" +
        "<div><strong>" + (previous ? "Solved earlier today" : "Correct!") + "</strong>" + (drill.explain ? "<p>" + rich(drill.explain) + "</p>" : "") + "</div>" +
      "</div>" +
      (nextHtml ? '<div class="drill-success-actions">' + nextHtml + "</div>" : "");
  }

  function drillQuizHtml(drill, solved) {
    var options = drill.options.map(function (opt, i) {
      var cls = "quiz-option drill-option";
      if (solved) {
        if (i === drill.answer) cls += " is-correct";
        else cls += " is-muted";
      }
      return '<button type="button" class="' + cls + '" data-drill-option="' + i + '"' + (solved ? " disabled" : "") + ">" +
        '<span class="quiz-letter">' + letter(i) + "</span><span>" + rich(opt) + "</span></button>";
    }).join("");
    return '<div class="drill-quiz' + (solved ? " is-solved" : "") + '" data-drill-quiz>' +
      '<p class="drill-question">' + rich(drill.question) + "</p>" +
      '<div class="quiz-options" role="group" aria-label="Answer options">' + options + "</div>" +
      '<div class="drill-quiz-result" data-drill-quiz-result role="status" hidden></div>' +
      "</div>";
  }

  function drillCardHtml(drill, key, opts) {
    opts = opts || {};
    var course = subjectCourse(drill.subject);
    var solved = !!opts.solved;
    var isQuiz = drill.kind === "quiz";
    var body = isQuiz
      ? drillQuizHtml(drill, solved)
      : labHtml(drillLabConfig(drill), key, "Practice drill", { runLabel: "Check code", headless: true });
    var extras = "";
    if (drill.hint) extras += '<details class="solution drill-hint"><summary>Show a hint</summary><p>' + rich(drill.hint) + "</p></details>";
    if (!isQuiz && drill.solution) {
      extras += '<details class="solution drill-solution"><summary>Show a worked solution</summary>' +
        codeBlockHtml({ code: drill.solution, lang: drill.solutionLang || drillMode(drill), caption: "One correct answer" }) + "</details>";
    }
    return '<section class="drill-card panel" style="--accent:' + esc(course.accent) + ";--tint:" + esc(course.tint) + '" data-drill-card="' + esc(drill.id) + '">' +
      '<div class="drill-head">' +
        '<div class="drill-tags">' +
          '<span class="pill" style="background:' + esc(course.tint) + ";color:" + esc(course.accent) + '">' + esc(course.shortName || course.title) + "</span>" +
          '<span class="pill">' + esc(drill.topic || "Practice") + "</span>" +
          '<span class="pill">' + esc(isQuiz ? "Recall quiz" : levelLabel(drill.level)) + "</span>" +
          '<span class="pill' + (solved ? " pill-success" : "") + '" data-drill-solved-pill>' + (solved ? icon("check", "icon-sm") + "Solved today" : drillSolvedOnce(drill.id) ? "Previously solved · Try again" : "Not solved yet") + "</span>" +
        "</div>" +
        "<h2>" + esc(drill.title) + "</h2>" +
        '<p class="drill-prompt">' + rich(isQuiz ? "Choose the best answer below." : drill.prompt) + "</p>" +
      "</div>" +
      '<div class="drill-body">' +
        body +
        '<div class="drill-success" data-drill-success' + (solved ? "" : " hidden") + ">" + (solved ? drillSuccessHtml(drill, opts.nextHtml, true) : "") + "</div>" +
        extras +
      "</div>" +
      "</section>";
  }

  function mountDrillExercise(drill, key, solved, nextHtml, onSolved) {
    var card = app.querySelector(".drill-card");
    if (!card) return;

    function reveal() {
      var pill = card.querySelector("[data-drill-solved-pill]");
      if (pill) {
        pill.className = "pill pill-success";
        pill.innerHTML = icon("check", "icon-sm") + "Solved";
      }
      var success = card.querySelector("[data-drill-success]");
      if (success) {
        success.innerHTML = drillSuccessHtml(drill, nextHtml);
        success.hidden = false;
      }
    }

    if (drill.kind === "quiz") {
      var quiz = card.querySelector("[data-drill-quiz]");
      var result = card.querySelector("[data-drill-quiz-result]");
      var options = card.querySelectorAll("[data-drill-option]");
      if (solved) return;
      Array.prototype.forEach.call(options, function (btn, i) {
        btn.addEventListener("click", function () {
          if (quiz.classList.contains("is-solved")) return;
          if (i === drill.answer) {
            quiz.classList.add("is-solved");
            Array.prototype.forEach.call(options, function (other, j) {
              other.disabled = true;
              other.classList.add(j === drill.answer ? "is-correct" : "is-muted");
              other.classList.remove("is-wrong");
            });
            if (result) {
              result.hidden = true;
              result.textContent = "";
            }
            reveal();
            onSolved(drill);
            announce("Correct! " + plainText(drill.explain));
          } else {
            btn.classList.add("is-wrong");
            btn.disabled = true;
            if (result) {
              result.hidden = false;
              result.className = "drill-quiz-result is-wrong";
              result.textContent = "Not quite. That option is not the best answer — read the other choices and try again.";
            }
            announce("Not quite. Try another option.");
          }
        });
      });
      return;
    }

    var lab = card.querySelector(".lab");
    if (!lab) return;
    initLab(drillLabConfig(drill), {
      lab: lab,
      runLabel: "Check code",
      onResult: function (info) {
        if (!info.ok) {
          card.querySelector("[data-drill-success]").hidden = true;
          return;
        }
        reveal();
        if (!drillSolvedToday(drill.id)) onSolved(drill);
      }
    });
  }

  function refreshPracticeChrome(set, solvedDrill) {
    markDrillSolved(solvedDrill);
    renderSidebar();
    var solvedCount = 0;
    var links = app.querySelectorAll("[data-set-drill]");
    if (links.length) {
      Array.prototype.forEach.call(links, function (link) {
        var d = getDrill(link.getAttribute("data-set-drill"));
        if (!d) return;
        var done = isDrillSolvedInSet(d, set);
        link.classList.toggle("is-done", done);
        var num = link.querySelector(".set-drill-num");
        if (num) num.innerHTML = done ? icon("check", "icon-sm") : String(set.drills.indexOf(d) + 1);
        if (done) solvedCount += 1;
      });
    } else {
      solvedCount = set.drills.filter(function (d) { return isDrillSolvedInSet(d, set); }).length;
    }
    var pct = percent(solvedCount, set.drills.length);
    var textEl = app.querySelector("[data-set-progress-text]");
    if (textEl) textEl.innerHTML = "<strong>" + solvedCount + "</strong> of " + set.drills.length + (set.kind === "daily" ? " drills solved today" : " drills solved");
    var pctEl = app.querySelector("[data-set-progress-pct]");
    if (pctEl) pctEl.textContent = pct;
    var barEl = app.querySelector("[data-set-progress-bar]");
    if (barEl) {
      barEl.style.width = pct + "%";
      if (barEl.parentNode && barEl.parentNode.setAttribute) barEl.parentNode.setAttribute("aria-valuenow", String(pct));
    }
  }

  function workplaceProjects() {
    return PROJECTS.filter(p => p.warmups).sort((a, b) => Number(b.id === "pos") - Number(a.id === "pos"));
  }

  function workplacePracticeHtml() {
    var cards = workplaceProjects().map(function (project) {
      var set = getPracticeSet(project.id);
      var done = set.drills.filter(d => drillSolvedOnce(d.id)).length;
      var course = subjectCourse(set.subject);
      return `<article class="panel work-set">
        <p class="eyebrow">${esc(course.shortName)} · ${done}/${set.drills.length} solved</p>
        <h3>${esc(project.title)}</h3>
        <div class="doing-links">${set.drills.map((d, i) =>
          `<a class="doing-link" href="#/practice/${project.id}/${i+1}">
            <span class="doing-link-icon">${drillSolvedOnce(d.id) ? icon("check","icon-sm") : i+1}</span>
            <span class="doing-link-main"><strong>${esc(d.title)}</strong></span>
          </a>`).join("")}</div>
        <a class="btn btn-ghost btn-sm" href="#/project/${project.id}">Open project ${icon("arrow-right","icon-sm")}</a>
      </article>`;
    });
    return `<section class="section" aria-labelledby="work-title">
      <div class="section-head"><p class="eyebrow">Project practice</p><h2 id="work-title">Practise a workplace task</h2>
      <p>Each group prepares you for a project. Start with a single exercise or go straight to the build.</p></div>
      <div class="practice-set-grid">${cards.join("")}</div></section>`;
  }

  function renderPracticeHub() {
    var daily = getPracticeSet("daily");
    var todayDone = todayDrillCount();
    var streak = practiceStreak();
    var goalPct = clampPercent((todayDone / DAILY_GOAL) * 100);
    var dailyNext = daily ? firstUnsolvedIndex(daily, true) : 0;
    var totalSolved = totalSolvedDrills();

    var dailyRows = daily ? daily.drills.map(function (drill, idx) {
      var done = drillSolvedToday(drill.id);
      var course = subjectCourse(drill.subject);
      return '<li><a class="daily-row' + (done ? " is-done" : "") + '" href="#/practice/daily/' + (idx + 1) + '">' +
        '<span class="daily-num">' + (done ? icon("check", "icon-sm") : (idx + 1)) + "</span>" +
        '<span class="daily-main"><strong>' + esc(drill.title) + '</strong><small>' + esc(course.shortName || course.title) + " · " + esc(drill.topic || "") + " · " + (drill.kind === "quiz" ? "Recall quiz" : levelLabel(drill.level)) + "</small></span>" +
        '<span class="daily-go">' + (done ? "Done" : "Start") + "</span>" +
        "</a></li>";
    }).join("") : "";

    var setCards = COURSES.map(function (course) {
      var set = getPracticeSet(course.id);
      if (!set) return "";
      var total = set.drills.length;
      var solved = subjectSolvedCount(course.id);
      var pct = percent(solved, total);
      var nextIdx = firstUnsolvedIndex(set, false);
      return '<a class="practice-set-card" href="#/practice/' + esc(set.id) + "/" + (nextIdx + 1) + '" style="--accent:' + esc(course.accent) + ";--tint:" + esc(course.tint) + '">' +
        '<div class="practice-set-top"><span class="icon-tile">' + esc(course.icon) + '</span><span class="pill">' + total + " drills</span></div>" +
        "<h3>" + esc(set.title) + "</h3>" +
        '<p class="practice-set-desc">' + esc(course.shortName || course.title) + " from the first lesson to the last, split into short checkable exercises.</p>" +
        '<div class="path-progress-top"><strong>' + solved + " of " + total + " solved</strong><span>" + pct + "%</span></div>" +
        '<div class="bar"><span style="width:' + pct + '%"></span></div>' +
        '<div class="path-cta"><span>' + (solved === 0 ? "Start practising" : (solved === total ? "Review drills" : "Keep practising")) + '</span><span class="cta-arrow">Open ' + icon("arrow-right", "icon-sm") + "</span></div>" +
        "</a>";
    }).join("");

    var html = '<div class="practice-hub">' +
      '<header class="page-hero">' +
        '<p class="eyebrow"><span class="dot"></span>Practice</p>' +
        "<h1>Practise a little, every day.</h1>" +
        '<p class="page-lead">Short exercises with instant feedback. Write real code, press Check code, and fix whatever the checklist marks. Your streak and solved drills are saved in this browser.</p>' +
        '<div class="practice-stats">' +
          '<span class="pill">' + icon("bolt", "icon-sm") + " " + streak + "-day streak</span>" +
          '<span class="pill">' + totalSolved + " of " + DRILLS.length + " drills solved</span>" +
          '<span class="pill">Daily goal: ' + todayDone + " of " + DAILY_GOAL + "</span>" +
        "</div>" +
      "</header>" +
      '<section class="daily-feature" aria-labelledby="daily-title">' +
        '<div class="daily-feature-copy">' +
          '<p class="eyebrow"><span class="dot"></span>Today · ' + esc(formatTodayLong()) + "</p>" +
          '<h2 id="daily-title">Today\'s mix</h2>' +
          "<p>Five drills picked for today: one quick recall quiz and four code exercises from different subjects. Solve " + DAILY_GOAL + " to complete your daily goal.</p>" +
          '<div class="daily-goal-row">' +
            '<div class="bar" role="progressbar" aria-label="Daily practice goal" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + goalPct + '"><span style="width:' + goalPct + '%"></span></div>' +
            "<span>" + todayDone + " / " + DAILY_GOAL + "</span>" +
          "</div>" +
          '<p class="practice-preview-note">' + (todayDone >= DAILY_GOAL ? "Daily goal complete — come back tomorrow for a new mix." : "Solve " + plural(Math.max(0, DAILY_GOAL - todayDone), "more drill") + " to hit today's goal.") + "</p>" +
          (daily ? '<div class="hero-actions"><a class="btn btn-accent" href="#/practice/daily/' + (dailyNext + 1) + '">' + (todayDone > 0 ? "Continue today's mix" : "Start today's mix") + icon("arrow-right", "icon-sm") + "</a></div>" : "") +
        "</div>" +
        '<div class="daily-feature-list panel"><ol class="daily-list">' + dailyRows + "</ol></div>" +
      "</section>" +
      workplacePracticeHtml() +
      '<section class="section" aria-labelledby="sets-title">' +
        '<div class="section-head"><p class="eyebrow"><span class="dot"></span>Choose a subject</p><h2 id="sets-title">Focus on one course</h2><p>Each subject set follows the course in order, from first principles to challenge drills. Solve them at your own pace.</p></div>' +
        '<div class="practice-set-grid">' + setCards + "</div>" +
      "</section>" +
      '<section class="section" aria-labelledby="practice-how-title">' +
        '<div class="section-head"><p class="eyebrow"><span class="dot"></span>How practice works</p><h2 id="practice-how-title">Three habits that make code stick</h2></div>' +
        '<div class="steps-grid">' +
          '<div class="step-card"><span class="step-num">01</span><h3>Try before you peek</h3><p>Read the prompt, write your best attempt and press Check code. Being wrong once is part of learning.</p></div>' +
          '<div class="step-card"><span class="step-num">02</span><h3>Use the checklist</h3><p>Each requirement turns green when your code satisfies it. The hint points at the right idea without giving the answer away.</p></div>' +
          '<div class="step-card"><span class="step-num">03</span><h3>Read the why</h3><p>When you solve a drill, the explanation tells you why the answer works. Compare it with a worked solution if you are stuck.</p></div>' +
        "</div>" +
      "</section>" +
      "</div>";

    setPage(html, { title: "Practice hub", announce: "Practice hub. " + totalSolved + " of " + DRILLS.length + " drills solved. " + todayDone + " of " + DAILY_GOAL + " daily goal." });
  }

  function renderPracticeSet(setId, pos) {
    var set = getPracticeSet(setId);
    if (!set || !set.drills.length) { renderNotFound(); return; }
    var count = set.drills.length;
    var index = Math.max(0, Math.min(count - 1, (Math.floor(Number(pos)) || 1) - 1));
    var drill = set.drills[index];
    var course = set.subject ? subjectCourse(set.subject) : null;
    var accent = course ? course.accent : "#1f3a2e";
    var tint = course ? course.tint : "#e7e0d1";
    quizRegistry = {};

    var solvedCount = 0;
    var sideItems = set.drills.map(function (d, i) {
      var done = isDrillSolvedInSet(d, set);
      if (done) solvedCount += 1;
      var c = subjectCourse(d.subject);
      return '<a class="set-drill-link' + (done ? " is-done" : "") + (i === index ? " is-current" : "") + '" href="#/practice/' + esc(set.id) + "/" + (i + 1) + '" data-set-drill="' + esc(d.id) + '"' + (i === index ? ' aria-current="step"' : "") + ">" +
        '<span class="set-drill-num">' + (done ? icon("check", "icon-sm") : (i + 1)) + "</span>" +
        '<span class="set-drill-main"><strong>' + esc(d.title) + "</strong><small>" + esc(c.shortName || c.title) + " · " + esc(d.kind === "quiz" ? "Recall quiz" : levelLabel(d.level)) + "</small></span>" +
        "</a>";
    }).join("");
    var pct = percent(solvedCount, count);

    var nextHtml;
    if (index + 1 < count) {
      nextHtml = '<a class="btn btn-primary" href="#/practice/' + esc(set.id) + "/" + (index + 2) + '">Next drill' + icon("arrow-right", "icon-sm") + "</a>";
    } else if (set.kind === "workplace") {
      nextHtml = '<a class="btn btn-primary" href="#/project/' + set.id + '">Build the project' + icon("arrow-right", "icon-sm") + "</a>";
    } else {
      nextHtml = '<a class="btn btn-primary" href="#/practice">Back to practice hub' + icon("arrow-right", "icon-sm") + "</a>" +
        '<a class="btn btn-ghost" href="#/path">Open the guided path</a>';
    }
    var solved = drillSolvedToday(drill.id);

    var html = '<div class="practice-page" style="--accent:' + esc(accent) + ";--tint:" + esc(tint) + '">' +
      '<header class="practice-head">' +
        '<p class="eyebrow"><span class="dot"></span>' + (set.kind === "daily" ? "Daily mix · " + esc(formatTodayLong()) : "Subject practice") + "</p>" +
        "<h1>" + esc(set.title) + "</h1>" +
        '<p class="practice-lead">' + esc(set.summary) + "</p>" +
        '<div class="practice-progress">' +
          '<div class="practice-progress-top"><span data-set-progress-text><strong>' + solvedCount + "</strong> of " + count + (set.kind === "daily" ? " drills solved today" : " drills solved") + '</span><span><span data-set-progress-pct>' + pct + "</span>%</span></div>" +
          '<div class="bar" role="progressbar" aria-label="Set progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><span data-set-progress-bar style="width:' + pct + '%"></span></div>' +
        "</div>" +
      "</header>" +
      '<div class="practice-layout">' +
        '<div class="practice-main">' +
          '<p class="drill-position">Drill ' + (index + 1) + " of " + count + (set.kind === "daily" ? " · Today's mix" : "") + "</p>" +
          drillCardHtml(drill, "drill-" + drill.id, { solved: solved, nextHtml: nextHtml }) +
        "</div>" +
        '<aside class="practice-side" aria-label="More drills">' +
          '<div class="practice-side-head"><p class="eyebrow"><span class="dot"></span>' + (set.kind === "daily" ? "Today's five" : "In this set") + "</p><h2>" + count + " drills</h2></div>" +
          '<nav class="set-drill-list" aria-label="Drills in this set">' + sideItems + "</nav>" +
          '<p class="aside-note">' + (set.kind === "daily" ? "Today's mix is chosen from your local date. A new set of five arrives tomorrow." : "Drills can be solved in any order. Solved marks and streaks are saved in this browser.") + "</p>" +
          (set.kind === "workplace" ? '<p><a class="text-link" href="#/project/' + set.id + '/' + (index + 1) + '">Try the matching project step</a></p>' : "") +
          '<a class="text-link" href="#/practice">All practice sets ' + icon("arrow-right", "icon-sm") + "</a>" +
        "</aside>" +
      "</div>" +
      "</div>";

    setPage(html, {
      title: set.title + " · Drill " + (index + 1),
      announce: (set.kind === "daily" ? "Today's mix" : set.title) + ". Drill " + (index + 1) + " of " + count + ": " + drill.title
    });
    mountDrillExercise(drill, "drill-" + drill.id, solved, nextHtml, function (solvedDrill) {
      refreshPracticeChrome(set, solvedDrill);
    });
  }

  function renderDrillPage(drillId) {
    var drill = getDrill(drillId);
    if (!drill) { renderNotFound(); return; }
    var course = subjectCourse(drill.subject);
    var solved = drillSolvedToday(drill.id);
    var set = getPracticeSet(drill.projectId || drill.subject);
    quizRegistry = {};
    var nextDrill = null;
    var setIdx = 0;
    if (set) {
      setIdx = set.drills.indexOf(drill);
      for (var i = 1; i <= set.drills.length; i++) {
        var candidate = set.drills[(setIdx + i) % set.drills.length];
        if (candidate && candidate.id !== drill.id) { nextDrill = candidate; break; }
      }
    }
    var setHref = set ? "#/practice/" + set.id + "/" + (firstUnsolvedIndex(set, false) + 1) : "#/practice";
    var nextHtml = (nextDrill ? '<a class="btn btn-primary" href="#/practice/drill/' + esc(nextDrill.id) + '">Next drill' + icon("arrow-right", "icon-sm") + "</a>" : "") +
      '<a class="btn btn-ghost" href="' + setHref + '">' + esc(set ? set.title : "Practice hub") + "</a>";

    var html = '<div class="practice-page" style="--accent:' + esc(course.accent) + ";--tint:" + esc(course.tint) + '">' +
      '<header class="practice-head">' +
        '<p class="eyebrow"><span class="dot"></span>Practice drill · ' + esc(course.shortName || course.title) + "</p>" +
        "<h1>Focused practice</h1>" +
        '<p class="practice-lead">Solve this single drill, or open the full ' + esc(set ? set.title : "practice hub") + " to keep going.</p>" +
      "</header>" +
      '<div class="practice-layout is-single">' +
        '<div class="practice-main">' +
          drillCardHtml(drill, "drill-" + drill.id, { solved: solved, nextHtml: nextHtml }) +
        "</div>" +
        '<aside class="practice-side" aria-label="Practice links">' +
          '<div class="practice-side-head"><p class="eyebrow"><span class="dot"></span>Keep going</p><h2>More practice</h2></div>' +
          '<div class="doing-links">' +
            (set ? '<a class="doing-link" href="' + setHref + '"><span class="doing-link-icon">' + icon("bolt", "icon-sm") + '</span><span class="doing-link-main"><strong>' + esc(set.title) + "</strong><small>" + plural(set.drills.length, "drill") + ' in this set</small></span><span class="doing-link-go">Open</span></a>' : "") +
            '<a class="doing-link" href="#/practice"><span class="doing-link-icon">' + icon("bolt", "icon-sm") + '</span><span class="doing-link-main"><strong>Practice hub</strong><small>Daily mix and every subject</small></span><span class="doing-link-go">Open</span></a>' +
            '<a class="doing-link" href="#/path"><span class="doing-link-icon">' + icon("path", "icon-sm") + '</span><span class="doing-link-main"><strong>Guided path</strong><small>See the full route</small></span><span class="doing-link-go">Open</span></a>' +
          "</div>" +
        "</aside>" +
      "</div>" +
      "</div>";

    setPage(html, {
      title: drill.title + " · Practice",
      announce: "Practice drill: " + drill.title + ". " + (course.shortName || course.title) + "."
    });
    mountDrillExercise(drill, "drill-" + drill.id, solved, nextHtml, function (solvedDrill) {
      markDrillSolved(solvedDrill);
      renderSidebar();
    });
  }

  /* ------------------------------------------------------------------------
     Guided projects
     ------------------------------------------------------------------------ */

  function projectStepHref(project, stepIndex) {
    return "#/project/" + project.id + "/" + (stepIndex + 1);
  }

  function projectAsideHtml(project, stepIndex) {
    var items = project.steps.map(function (step, i) {
      var done = projectStepDone(project.id, i);
      return '<a class="set-drill-link' + (done ? " is-done" : "") + (i === stepIndex ? " is-current" : "") + '" href="' + projectStepHref(project, i) + '" data-project-step="' + i + '"' + (i === stepIndex ? ' aria-current="step"' : "") + ">" +
        '<span class="set-drill-num">' + (done ? icon("check", "icon-sm") : (i + 1)) + "</span>" +
        '<span class="set-drill-main"><strong>' + esc(step.title) + "</strong><small>" + (step.lab ? "Code checkpoint" : "Read & reflect") + "</small></span>" +
        "</a>";
    }).join("");
    return '<div class="practice-side-head"><p class="eyebrow"><span class="dot"></span>Project steps</p><h2>' + esc(project.title) + "</h2></div>" +
      '<nav class="set-drill-list" aria-label="Project steps">' + items + "</nav>" +
      '<p class="aside-note">Complete each step to finish the project. Your progress is saved in this browser.</p>' +
      '<a class="text-link" href="#/projects">All projects ' + icon("arrow-right", "icon-sm") + "</a>";
  }

  function projectFooterInner(project, stepIndex) {
    var done = projectStepDone(project.id, stepIndex);
    var step = project.steps[stepIndex];
    var isLast = stepIndex === project.steps.length - 1;
    var prevHref = stepIndex > 0 ? projectStepHref(project, stepIndex - 1) : "#/projects";
    var prevLabel = stepIndex > 0 ? "Previous step" : "All projects";
    var nextHref = isLast ? "#/project/" + project.id + "/complete" : projectStepHref(project, stepIndex + 1);
    var nextLabel = isLast ? "Finish project" : "Next step";
    var nextControl = done
      ? '<a class="btn btn-primary" href="' + nextHref + '">' + nextLabel + icon("arrow-right", "icon-sm") + "</a>"
      : '<button type="button" class="btn btn-primary" disabled>' + nextLabel + icon("arrow-right", "icon-sm") + "</button>";
    var middle = "";
    if (!done && !step.lab) {
      middle = '<button type="button" class="btn btn-accent" data-project-complete>Mark step complete' + icon("check", "icon-sm") + "</button>";
    }
    var status = done
      ? '<span class="pill pill-success">' + icon("check", "icon-sm") + "Step complete</span>"
      : (step.lab
        ? '<span class="project-footer-hint">Pass the checkpoint above with <strong>Check code</strong> to unlock the next step.</span>'
        : '<span class="project-footer-hint">Happy with this step? Mark it complete to unlock the next one.</span>');
    return '<a class="btn btn-ghost" href="' + prevHref + '">' + icon("arrow-left", "icon-sm") + prevLabel + "</a>" +
      '<div class="project-footer-actions">' + status + middle + nextControl + "</div>";
  }

  function bindProjectFooter(project, stepIndex) {
    var btn = document.querySelector("[data-project-complete]");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var marked = markProjectStep(project, stepIndex);
      refreshProjectChrome(project, stepIndex);
      if (marked) announce("Step complete: " + project.steps[stepIndex].title);
    });
  }

  function refreshProjectChrome(project, stepIndex) {
    var count = projectDoneCount(project);
    var total = project.steps.length;
    var pct = percent(count, total);
    var text = app.querySelector("[data-project-progress-text]");
    if (text) text.innerHTML = "<strong>" + count + "</strong> of " + total + " steps complete";
    var pctEl = app.querySelector("[data-project-progress-pct]");
    if (pctEl) pctEl.textContent = pct;
    var bar = app.querySelector("[data-project-progress-bar]");
    if (bar) {
      bar.style.width = pct + "%";
      if (bar.parentNode && bar.parentNode.setAttribute) bar.parentNode.setAttribute("aria-valuenow", String(pct));
    }
    Array.prototype.forEach.call(app.querySelectorAll("[data-project-step]"), function (link, i) {
      var done = projectStepDone(project.id, i);
      link.classList.toggle("is-done", done);
      var num = link.querySelector(".set-drill-num");
      if (num) num.innerHTML = done ? icon("check", "icon-sm") : String(i + 1);
    });
    var footer = document.getElementById("project-footer");
    if (footer) {
      footer.innerHTML = projectFooterInner(project, stepIndex);
      bindProjectFooter(project, stepIndex);
    }
    renderSidebar();
  }

  function capstoneCard() {
    const project = getProject("business-pos");
    if (!project) return "";
    return `<section class="business-feature">
      <div><p class="eyebrow">Full-stack capstone · Python + SQLite</p>
      <h2>${esc(project.title)}</h2><p>${esc(project.summary)}</p>
      <p>Browser practice · Full shop requires Python 3.10+ with built-in SQLite</p>
      <strong>${projectDoneCount(project)} of ${project.steps.length} steps complete</strong></div>
      <a class="btn btn-light" href="#/project/business-pos">Open capstone ${icon("arrow-right","icon-sm")}</a>
    </section>`;
  }

  const projectToolTips = {
    storefront: "Open the page in a browser and use Tab to check the order of the links.",
    "product-grid": "Resize the browser window to check when the product cards move to a new row.",
    checkout: "Use the output panel to compare basket totals before and after a discount.",
    "task-app": "Use the preview to add and remove tasks. Try the optional localStorage code in your own page, since the embedded preview blocks storage.",
    inventory: "Run the Basket class in the editor and check the printed item count. This inventory lives in memory, so you do not need a database.",
    "sales-report": "The sample rows are in the script. No spreadsheet software is needed. For automatic daily runs on Windows, use Task Scheduler after testing the script locally.",
    "event-page": "Check the invitation links in the browser. A hosting service is only needed if you want to share a public web address.",
    invoice: "Open the downloaded page and press Ctrl+P (Mac: Command+P). Choose Save as PDF to check page breaks without a printer.",
    "ticket-desk": "Use the output panel for the first three steps. In the final step, try the dashboard controls in the live preview.",
    "room-booking": "Change the meeting times and check the output for conflicts. The sample bookings are in the code, so no calendar account is needed.",
    timesheet: "The hours and rates are in the script. Check the printed totals without installing Excel or any Python packages.",
    pos: "Type a product code to simulate a scan. This practice register resets when reloaded. No scanner, Python or database is needed.",
    "business-pos": "Use the browser for checkpoints. Run the full shop on your computer to save sales, manage staff and practise returns."
  };

  function projectTools(project, stepIndex) {
    const shop = project.id === "business-pos";
    const python = project.subjects.includes("python");
    const lab = project.steps[stepIndex]?.lab;
    const mode = lab?.mode;
    const filename = lab ? esc(projectFilename(project, stepIndex)) : "";
    const tools = [];
    if (python) {
      tools.push(`<li><strong>${shop ? "Required for the full shop" : "Only for downloaded scripts"}: Python ${shop ? "3.10+" : "3"}.</strong>
        Open PowerShell on Windows or Terminal on macOS/Linux. Run <code>python --version</code> (macOS/Linux: <code>python3 --version</code>).
        If missing or too old, <a href="https://www.python.org/downloads/" target="_blank" rel="noopener">install Python</a>, reopen the terminal and check again.
        Use <code>python3</code> instead of <code>python</code> below if needed. No pip packages are required.</li>`);
    }
    if (shop) {
      tools.push(`<li><strong>SQLite comes with standard Python.</strong> Check it with <code>python -c "import sqlite3; print(sqlite3.sqlite_version)"</code>.
        A version number means you’re ready. The server creates <code>shop.sqlite3</code> on first launch. No database server or separate SQLite app is required.</li>
        <li><strong>Optional: <a href="https://sqlitebrowser.org/dl/" target="_blank" rel="noopener">DB Browser for SQLite</a>.</strong>
        To inspect records visually, stop the server with Ctrl+C, copy the database from the path shown in the terminal, then choose Open Database → select the copy → Browse Data → products.
        For the SQL exercise, use New Database with a separate practice file and paste the statements into Execute SQL.</li>
        <li><strong>Optional hardware:</strong> a keyboard-mode barcode scanner configured to send Enter. You can type 101 and press Enter with the sample catalogue. Use Save as PDF instead of a receipt printer.</li>`);
    }
    if (mode === "python") {
      tools.push(`<li><strong>Run this step:</strong> open a terminal in the folder containing the download and run <code>python ${filename}</code>. ${shop ? "This exercise runs separately from the shop." : "Read the printed results in the terminal."}</li>`);
    } else if (mode === "js") {
      tools.push(`<li><strong>Test the JavaScript:</strong> use the built-in editor and output panel. To run <code>${filename}</code> separately, open a blank tab in Chrome or Edge, press F12 and select Console. Enter your own code there and press Enter. No Node.js installation is needed.</li>`);
    } else if (lab) {
      tools.push(`<li><strong>View this step:</strong> choose Download current code, then open <code>${filename}</code> in a browser. ${mode === "html" ? "The browser displays the HTML directly." : "The download includes the page and its styles in one file."}</li>`);
    }
    tools.push(`<li><strong>Optional editor:</strong> use <a href="https://code.visualstudio.com/download" target="_blank" rel="noopener">Visual Studio Code</a> or a plain text editor to change downloaded files.</li>`);
    return `<details class="project-tools"><summary>Tools &amp; setup · ${shop ? "Python 3.10+ for the full shop" : "Browser only for practice"}</summary>
      <p><strong>On this site:</strong> use a modern browser such as Chrome, Edge, Firefox or Safari. The editor and preview are included.${python ? " Python checkpoints run here without installing Python." : ""}</p>
      <p>${esc(projectToolTips[project.id] || "")}</p>
      <ul>${tools.join("")}</ul></details>`;
  }

  function shopLinks(project) {
    if (project.id === "pos") return `<p><a class="btn btn-ghost btn-sm" href="#/project/business-pos">Next: Business POS with a database ${icon("arrow-right","icon-sm")}</a></p>`;
    if (project.id !== "business-pos") return "";
    return `<aside class="shop-links panel">
      <strong>Run the complete shop on your computer</strong>
      <p>Open the <code>business-pos</code> folder beside index.html or extract the ZIP. On Windows, double-click <strong>Start POS.cmd</strong>. Keep the terminal open. Requires Python 3.10+.</p>
      <div class="shop-buttons">
        <a class="btn btn-primary btn-sm" target="_blank" rel="noopener" href="http://127.0.0.1:8777/">Open local register ↗</a>
        <a class="btn btn-ghost btn-sm" download href="business-pos.zip">Download source ZIP</a>
      </div><small>The register uses a separate SQLite database. The exercises below run independently in this page. Resetting lessons leaves shop records intact.</small>
    </aside>`;
  }

  function renderProjects() {
    var complete = totalCompleteProjects();
    var stepsDone = 0, stepsTotal = 0;
    PROJECTS.forEach(function (p) { stepsTotal += p.steps.length; stepsDone += projectDoneCount(p); });
    var nextProject = null;
    for (var i = 0; i < PROJECTS.length; i++) if (!projectComplete(PROJECTS[i].id)) { nextProject = PROJECTS[i]; break; }
    var ctaHref = nextProject ? "#/project/" + nextProject.id : "#/certificate";
    var ctaLabel = nextProject
      ? (projectDoneCount(nextProject) > 0 ? "Continue project" : (complete ? "Start the next project" : "Start your first project"))
      : (certEligible() ? "Open your certificate" : "See certificate progress");

    var html = '<div class="projects-page">' +
      '<header class="page-hero">' +
        '<p class="eyebrow"><span class="dot"></span>Build · Real-world projects</p>' +
        "<h1>Learn by building real things.</h1>" +
        '<p class="page-lead">Choose a brief, practise the skills and build a working example. Download the code from any checkpoint and adapt it for your own project.</p>' +
        '<div class="hero-actions">' +
          '<a class="btn btn-accent" href="' + ctaHref + '">' + esc(ctaLabel) + icon("arrow-right", "icon-sm") + "</a>" +
          '<a class="btn btn-ghost" href="#/path">See the guided path</a>' +
        "</div>" +
        '<div class="hero-stats">' +
          '<div class="hero-stat"><strong>' + PROJECTS.length + "</strong><span>Guided projects</span></div>" +
          '<div class="hero-stat"><strong>' + stepsDone + " / " + stepsTotal + "</strong><span>Steps complete</span></div>" +
          '<div class="hero-stat"><strong>' + complete + "</strong><span>Projects finished</span></div>" +
        "</div>" +
      "</header>" +
      capstoneCard() +
      '<section class="section" aria-labelledby="project-grid-title">' +
        '<div class="section-head"><p class="eyebrow">Workplace projects</p><h2 id="project-grid-title">What will you build?</h2><p>Each project includes four practice exercises and a final file you can adapt.</p></div>' +
        '<div class="project-grid">' + workplaceProjects().map(projectCardHtml).join("") + "</div>" +
      "</section>" +
      '<section class="section" aria-labelledby="core-projects"><div class="section-head"><h2 id="core-projects">Guided path projects</h2><p>Apply the core lessons in HTML, CSS, JavaScript, OOP and Python.</p></div>' +
        '<div class="project-grid">' + PROJECTS.filter(p => !p.warmups && p.id !== "business-pos").map(projectCardHtml).join("") + "</div>" +
      "</section>" +
      '<section class="section" aria-labelledby="project-method-title">' +
        '<div class="section-head"><p class="eyebrow"><span class="dot"></span>How projects work</p><h2 id="project-method-title">Four small steps, repeated until it ships</h2></div>' +
        '<div class="steps-grid">' +
          '<div class="step-card"><span class="step-num">01</span><h3>Read the step</h3><p>A short explanation tells you the goal for this step and why it matters.</p></div>' +
          '<div class="step-card"><span class="step-num">02</span><h3>Write the code</h3><p>Use the editor and live preview. Starter code and a clear task keep you moving.</p></div>' +
          '<div class="step-card"><span class="step-num">03</span><h3>Pass the checkpoint</h3><p>Press Check code. The checklist shows what passes and what still needs work.</p></div>' +
          '<div class="step-card"><span class="step-num">04</span><h3>Complete the project</h3><p>Finish every step to complete the project. Your progress is saved in this browser.</p></div>' +
        "</div>" +
      "</section>" +
      "</div>";

    setPage(html, { title: "Projects", announce: "Projects. " + PROJECTS.length + " guided projects, " + complete + " complete." });
  }

  function projectFilename(project, index) {
    var mode = project.steps[index].lab.mode;
    var ext = mode === "python" ? "py" : mode === "js" ? "js" : "html";
    return project.id + "-step-" + (index + 1) + "." + ext;
  }

  function projectFile(project, index, values) {
    var mode = project.steps[index].lab.mode;
    var code = values[mode];
    if (mode === "web" || mode === "css") {
      code = '<!doctype html>\n<html lang="en"><head><meta charset="utf-8">\n' +
        '<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>' +
        esc(project.title) + '</title>\n<style>\n' + values.css + '\n</style></head>\n<body>\n' +
        values.html + (mode === "web" ? '\n<script>\n' + values.js.replace(/<\/script/gi, "<\\/script") + '\n<\/script>' : "") +
        '\n</body></html>';
    }
    return { name: projectFilename(project, index), code: code };
  }

  function downloadProjectFile(file) {
    var link = document.createElement("a");
    var url = URL.createObjectURL(new Blob([file.code], { type: "text/plain;charset=utf-8" }));
    link.href = url;
    link.download = file.name;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function projectExample(project) {
    if (!project.reuse) return null;
    const index = project.steps.length - 1;
    const lab = project.steps[index].lab;
    const file = projectFile(project, index, { ...lab, [lab.solutionLang]: lab.solution });
    file.name = project.id + "-example." + file.name.split(".").pop();
    const interactive = file.name.endsWith(".html");
    const preview = interactive
      ? `<iframe title="${esc(project.title)} example" sandbox="allow-scripts"></iframe>`
      : codeBlockHtml({ code: file.code, lang: lab.solutionLang, result: lab.expected, caption: "Finished example" });
    const html = `<details class="solution project-demo">
      <summary>${interactive ? "Try the finished example" : "See the finished example and output"}</summary>
      <p>${esc(lab.previewNote || project.reuse)}</p>
      ${preview}
      <button class="btn btn-ghost btn-sm" type="button" data-example>Download example (${file.name.split(".").pop().toUpperCase()})</button>
    </details>`;
    return { file, html };
  }

  function renderProject(projectId, stepParam) {
    var project = getProject(projectId);
    if (!project) { renderNotFound(); return; }
    if (projectComplete(project.id) && !stepParam) { renderProjectComplete(project.id); return; }
    var count = project.steps.length;
    var stepIndex = stepParam
      ? Math.max(0, Math.min(count - 1, (Math.floor(Number(stepParam)) || 1) - 1))
      : firstIncompleteProjectStep(project);
    var step = project.steps[stepIndex];
    var example = projectExample(project);
    var done = projectStepDone(project.id, stepIndex);
    var stepNum = stepIndex + 1;
    var doneCount = projectDoneCount(project);
    var pct = percent(doneCount, count);
    quizRegistry = {};

    var bodyHtml = (step.body || []).map(function (block, bIdx) {
      return blockHtml(block, "proj-" + project.id + "-" + stepNum, "b" + bIdx);
    }).join("");

    var labBlock = "";
    if (step.lab) {
      labBlock = '<div class="project-lab">' +
        labHtml(step.lab, "project-" + project.id + "-" + stepNum, "Project checkpoint", { runLabel: "Check code" }) +
        '<div class="project-export"><button type="button" class="btn btn-ghost btn-sm" data-export>Download current code</button>' +
        '<small>Each step starts with sample code. Download your edits before leaving.</small></div>' +
        (step.lab.hint ? '<details class="solution drill-hint"><summary>Show a hint</summary><p>' + rich(step.lab.hint) + "</p></details>" : "") +
        (step.lab.solution ? '<details class="solution drill-solution"><summary>Show a worked solution</summary>' + codeBlockHtml({ code: step.lab.solution, lang: step.lab.solutionLang || "text", caption: "One way to finish this step" }) + "</details>" : "") +
        "</div>";
    }

    var subjectPills = (project.subjects || []).map(function (subject) {
      var c = subjectCourse(subject);
      return '<span class="pill" style="background:' + esc(c.tint) + ";color:" + esc(c.accent) + '">' + esc(c.shortName || c.title) + "</span>";
    }).join("");

    var html = '<div class="practice-page project-page" style="--accent:' + esc(project.accent || "#1f3a2e") + ";--tint:" + esc(project.tint || "#e7e0d1") + '">' +
      '<header class="practice-head project-head">' +
        '<p class="eyebrow"><span class="dot"></span>' + esc(project.kicker || "Real-world project") + "</p>" +
        "<h1>" + esc(project.title) + "</h1>" +
        '<p class="practice-lead">' + esc(project.summary) + "</p>" +
        '<div class="practice-progress">' +
          '<div class="practice-progress-top"><span data-project-progress-text><strong>' + doneCount + "</strong> of " + count + ' steps complete</span><span><span data-project-progress-pct>' + pct + "</span>%</span></div>" +
          '<div class="bar" role="progressbar" aria-label="Project progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><span data-project-progress-bar style="width:' + pct + '%"></span></div>' +
        "</div>" +
        '<div class="project-meta">' + subjectPills + '<span class="pill">' + esc(project.level || "Guided") + '</span><span class="pill">' + count + ' steps</span><span class="pill">' + esc(project.minutes || 30) + " min</span></div>" +
        projectTools(project, stepIndex) +
        (example ? example.html : "") +
        shopLinks(project) +
      "</header>" +
      '<div class="practice-layout">' +
        '<div class="practice-main">' +
          '<p class="drill-position">Step ' + stepNum + " of " + count + (done ? " · Complete" : "") + "</p>" +
          '<article class="project-step panel' + (done ? " is-done" : "") + '">' +
            '<div class="project-step-head">' +
              "<h2>" + esc(step.title) + "</h2>" +
              (done ? '<span class="pill pill-success">' + icon("check", "icon-sm") + "Step complete</span>" : "") +
            "</div>" +
            '<p class="project-step-summary">' + esc(step.summary || "") + "</p>" +
            '<div class="project-step-body">' + bodyHtml + "</div>" +
            (project.warmups ? `<a class="btn btn-ghost btn-sm" href="#/practice/${project.id}/${stepNum}">Warm-up: ${esc(getDrill(project.warmups[stepIndex]).title)}</a>` : "") +
            labBlock +
            (project.reuse && stepNum === count ? '<p class="project-explain"><strong>Use it in your work:</strong> ' + esc(project.reuse) + "</p>" : "") +
            (step.lab && step.lab.explain ? '<p class="project-explain"><strong>Why it works:</strong> ' + rich(step.lab.explain) + "</p>" : "") +
            '<div class="project-footer" id="project-footer">' + projectFooterInner(project, stepIndex) + "</div>" +
          "</article>" +
        "</div>" +
        '<aside class="practice-side" aria-label="Project steps">' + projectAsideHtml(project, stepIndex) + "</aside>" +
      "</div>" +
      "</div>";

    setPage(html, {
      title: project.title + " · Step " + stepNum,
      announce: project.title + ". Step " + stepNum + " of " + count + ": " + step.title
    });

    bindProjectFooter(project, stepIndex);

    if (example) {
      const demo = app.querySelector(".project-demo");
      const frame = demo.querySelector("iframe");
      if (frame) demo.addEventListener("toggle", function () {
        if (demo.open && !frame.hasAttribute("srcdoc")) frame.srcdoc = example.file.code;
      });
      demo.querySelector("[data-example]").onclick = () => downloadProjectFile(example.file);
    }

    if (step.lab) {
      var labEl = app.querySelector(".project-lab .lab");
      if (labEl) {
        app.querySelector("[data-export]").onclick = function () {
          var files = {};
          labEl.querySelectorAll("[data-lab-editor]").forEach(el => { files[el.dataset.labEditor] = el.value; });
          downloadProjectFile(projectFile(project, stepIndex, files));
        };
        initLab(step.lab, {
          lab: labEl,
          runLabel: "Check code",
          onResult: function (info) {
            if (!info.ok) return;
            if (!projectStepDone(project.id, stepIndex)) {
              markProjectStep(project, stepIndex);
              refreshProjectChrome(project, stepIndex);
              announce("Checkpoint passed. Step complete: " + step.title);
            }
            if (project.reuse && stepNum === count) {
              state.projects[project.id].finalFiles = info.files;
              saveState();
            }
          }
        });
      }
    }
  }

  function renderProjectComplete(projectId) {
    var project = getProject(projectId);
    if (!project) { renderNotFound(); return; }
    var total = project.steps.length;
    var done = projectDoneCount(project);

    if (done < total) {
      var nextIdx = firstIncompleteProjectStep(project);
      var progressHtml = '<div class="practice-page project-page" style="--accent:' + esc(project.accent || "#1f3a2e") + ";--tint:" + esc(project.tint || "#e7e0d1") + '">' +
        '<section class="complete-card panel">' +
          '<p class="eyebrow"><span class="dot"></span>Project in progress</p>' +
          "<h1>" + esc(project.title) + "</h1>" +
          "<p>You have completed " + done + " of " + total + " steps. Finish the remaining steps to complete this project.</p>" +
          '<div class="bar"><span style="width:' + percent(done, total) + '%"></span></div>' +
          '<div class="hero-actions"><a class="btn btn-accent" href="' + projectStepHref(project, nextIdx) + '">Continue step ' + (nextIdx + 1) + icon("arrow-right", "icon-sm") + '</a><a class="btn btn-ghost" href="#/projects">All projects</a></div>' +
        "</section></div>";
      setPage(progressHtml, { title: project.title + " · In progress", announce: project.title + " is " + done + " of " + total + " steps complete." });
      return;
    }

    var saved = state.projects[project.id].finalFiles;
    var others = PROJECTS.filter(function (p) { return p.id !== project.id; });
    var nextProject = null;
    for (var i = 0; i < others.length; i++) if (!projectComplete(others[i].id)) { nextProject = others[i]; break; }
    if (!nextProject) nextProject = others[0] || null;
    var skills = (project.skills || []).map(function (s) {
      return '<span class="pill">' + icon("check", "icon-sm") + esc(s) + "</span>";
    }).join("");
    var primarySubject = (project.subjects || [])[0] || "daily";
    var practiceHref = getPracticeSet(primarySubject) ? "#/practice/" + primarySubject : "#/practice";

    var html = '<div class="practice-page project-page complete-page" style="--accent:' + esc(project.accent || "#1f3a2e") + ";--tint:" + esc(project.tint || "#e7e0d1") + '">' +
      '<section class="complete-card panel">' +
        '<span class="complete-mark">' + icon("award") + "</span>" +
        '<p class="eyebrow"><span class="dot"></span>Project complete · ' + esc(project.kicker || "Real-world project") + "</p>" +
        "<h1>" + esc(project.title) + " — complete!</h1>" +
        '<p class="complete-lead">' + esc(project.summary) + "</p>" +
        projectTools(project, project.steps.length - 1) +
        shopLinks(project) +
        (project.reuse ? '<p>' + esc(project.reuse) + '</p>' : "") +
        (saved ? '<div class="hero-actions"><button type="button" class="btn btn-primary" data-final-file>Download last passing version</button></div>' : "") +
        '<div class="complete-skills">' + skills + "</div>" +
        '<div class="complete-facts">' +
          "<span>" + icon("check", "icon-sm") + " " + total + " steps finished</span>" +
          "<span>" + icon("clock", "icon-sm") + " About " + esc(project.minutes || 30) + " minutes</span>" +
          "<span>" + icon("layers", "icon-sm") + " " + esc(project.level || "Guided") + " level</span>" +
        "</div>" +
        '<div class="hero-actions">' +
          '<a class="btn btn-accent" href="#/project/' + esc(project.id) + '/1">Review project steps' + icon("arrow-right", "icon-sm") + "</a>" +
          '<a class="btn btn-ghost" href="#/projects">All projects</a>' +
          (nextProject ? '<a class="btn btn-ghost" href="#/project/' + esc(nextProject.id) + '">' + (projectComplete(nextProject.id) ? "Review " : "Try next: ") + esc(nextProject.title) + "</a>" : "") +
        "</div>" +
        '<div class="complete-next">' +
          "<h2>Keep the momentum going</h2>" +
          '<div class="doing-links">' +
            '<a class="doing-link" href="#/path"><span class="doing-link-icon">' + icon("path", "icon-sm") + '</span><span class="doing-link-main"><strong>Guided path</strong><small>See what is next on your route</small></span><span class="doing-link-go">Open</span></a>' +
            '<a class="doing-link" href="' + practiceHref + '"><span class="doing-link-icon">' + icon("bolt", "icon-sm") + '</span><span class="doing-link-main"><strong>Practice drills</strong><small>Keep the ideas fresh with short exercises</small></span><span class="doing-link-go">Practise</span></a>' +
          "</div>" +
        "</div>" +
      "</section>" +
      "</div>";
    setPage(html, { title: project.title + " · Complete", announce: "Project complete: " + project.title + "." });
    if (saved) app.querySelector("[data-final-file]").onclick = function () {
      downloadProjectFile(projectFile(project, total - 1, saved));
    };
  }

  /* ------------------------------------------------------------------------
     Guided path
     ------------------------------------------------------------------------ */

  function pathTaskSub(task) {
    if (task.kind === "lesson") {
      var found = findLesson(task.courseId, task.lessonId);
      if (!found) return "";
      return (found.course.shortName || found.course.title) + " · Lesson " + (found.index + 1) + " · " + found.lesson.minutes + " min";
    }
    if (task.kind === "practice") {
      var set = getPracticeSet(task.setId);
      return set ? "Practice set · " + plural(set.drills.length, "drill") : "";
    }
    if (task.kind === "project") {
      var p = getProject(task.projectId);
      return p ? "Guided project · " + p.steps.length + " steps · " + p.minutes + " min" : "";
    }
    if (task.kind === "exam") {
      var info = getExamInfo(task.examId);
      return info ? "Exam · " + plural(info.exam.questions.length, "question") + " · pass mark " + info.exam.passMark + "%" : "";
    }
    return "";
  }

  function renderPath() {
    var stages = pathStages();
    if (!GUIDED_PATH || !stages.length) { renderNotFound(); return; }
    var stats = pathStats();
    var next = firstIncompletePathTask();

    var stageCards = stages.map(function (stage, sIdx) {
      var tasks = stage.tasks || [];
      var doneCount = tasks.filter(function (t) { return pathTaskDone(t); }).length;
      var stageComplete = tasks.length > 0 && doneCount === tasks.length;
      var isCurrent = !!next && next.stageIndex === sIdx;
      var rows = tasks.map(function (task, tIdx) {
        var done = pathTaskDone(task);
        var meta = pathKindMeta(task.kind);
        var isNext = !!next && next.stageIndex === sIdx && next.taskIndex === tIdx;
        return '<a class="stage-task' + (done ? " is-done" : "") + (isNext ? " is-next" : "") + '" href="' + pathTaskHref(task) + '">' +
          '<span class="stage-task-icon">' + icon(meta.icon, "icon-sm") + "</span>" +
          '<span class="stage-task-main">' +
            '<span class="stage-task-kind">' + meta.label + (isNext ? " · Up next" : "") + "</span>" +
            "<strong>" + esc(pathTaskTitle(task)) + "</strong>" +
            "<small>" + esc(pathTaskSub(task)) + "</small>" +
          "</span>" +
          '<span class="stage-task-side">' + (done ? '<span class="pill pill-success">' + icon("check", "icon-sm") + "Done</span>" : '<span class="cta-arrow">' + (isNext ? "Start" : "Open") + " " + icon("arrow-right", "icon-sm") + "</span>") + "</span>" +
          "</a>";
      }).join("");
      return '<section class="stage-card' + (stageComplete ? " is-complete" : "") + (isCurrent ? " is-current" : "") + '">' +
        '<div class="stage-head">' +
          '<span class="stage-num">' + (stageComplete ? icon("check") : pad2(sIdx + 1)) + "</span>" +
          '<div class="stage-head-main">' +
            '<p class="eyebrow"><span class="dot"></span>Stage ' + (sIdx + 1) + " of " + stages.length + (isCurrent ? " · You are here" : "") + "</p>" +
            "<h2>" + esc(stage.title) + "</h2>" +
            "<p>" + esc(stage.blurb || "") + "</p>" +
          "</div>" +
          '<div class="stage-progress"><span>' + doneCount + " / " + tasks.length + '</span><div class="bar"><span style="width:' + percent(doneCount, tasks.length) + '%"></span></div></div>' +
        "</div>" +
        '<div class="stage-tasks">' + rows + "</div>" +
        "</section>";
    }).join("");

    var nextLabel = next ? (stats.done > 0 ? "Continue where you left off" : "Start stage 1") : (certEligible() ? "Open your certificate" : "See certificate progress");
    var nextHref = next ? pathTaskHref(next.task) : "#/certificate";

    var html = '<div class="path-page">' +
      '<header class="page-hero">' +
        '<p class="eyebrow"><span class="dot"></span>Guided path · Learn, practise, build</p>' +
        "<h1>" + esc(GUIDED_PATH.title || "Your guided path") + "</h1>" +
        '<p class="page-lead">' + esc(GUIDED_PATH.summary || "") + "</p>" +
        '<div class="path-hero-progress">' +
          '<div class="path-progress-top"><strong>' + stats.done + " of " + stats.total + " steps complete</strong><span>" + stats.pct + "%</span></div>" +
          '<div class="bar" role="progressbar" aria-label="Guided path progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + stats.pct + '"><span style="width:' + stats.pct + '%"></span></div>' +
        "</div>" +
        '<div class="hero-actions">' +
          '<a class="btn btn-accent" href="' + nextHref + '">' + esc(nextLabel) + icon("arrow-right", "icon-sm") + "</a>" +
          '<a class="btn btn-ghost" href="#/projects">Browse projects</a>' +
        "</div>" +
        (next
          ? '<p class="hero-next">Up next: <strong>' + esc(pathTaskTitle(next.task)) + "</strong> · Stage " + (next.stageIndex + 1) + ", " + esc(next.stage.title) + "</p>"
          : '<p class="hero-next">You have completed every step on the path.</p>') +
      "</header>" +
      '<div class="path-summary-row">' +
        '<div class="path-summary"><strong>' + stats.done + "</strong><span>Path steps done</span></div>" +
        '<div class="path-summary"><strong>' + totalDoneLessons() + " / " + totalLessons() + "</strong><span>All lessons complete</span></div>" +
        '<div class="path-summary"><strong>' + totalSolvedDrills() + " / " + DRILLS.length + "</strong><span>Drills solved</span></div>" +
        '<div class="path-summary"><strong>' + totalCompleteProjects() + " / " + PROJECTS.length + "</strong><span>Projects built</span></div>" +
      "</div>" +
      '<div class="stage-list">' + stageCards + "</div>" +
      "</div>";

    setPage(html, { title: "Guided path", announce: "Guided path. " + stats.done + " of " + stats.total + " steps complete." });
  }

  /* ------------------------------------------------------------------------
     Certificate
     ------------------------------------------------------------------------ */

  function formatDate(date) {
    try {
      return date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
    } catch (err) {
      return String(date.getFullYear());
    }
  }

  function certRequirements() {
    var reqs = [];
    var firstIncompleteCourse = null;
    for (var i = 0; i < COURSES.length; i++) {
      if (courseDoneCount(COURSES[i]) < COURSES[i].lessons.length) {
        firstIncompleteCourse = COURSES[i];
        break;
      }
    }
    reqs.push({
      label: "All " + totalLessons() + " lessons completed",
      done: allLessonsDone(),
      href: firstIncompleteCourse ? "#/course/" + firstIncompleteCourse.id : "#/"
    });
    COURSES.forEach(function (course) {
      reqs.push({
        label: course.shortName + " exam passed (" + course.exam.passMark + "% or more)",
        done: examPassed(course.id),
        href: "#/exam/" + course.id
      });
    });
    if (FINAL) {
      reqs.push({
        label: FINAL.title + " passed (" + FINAL.passMark + "% or more)",
        done: finalPassed(),
        href: "#/exam/final"
      });
    }
    return reqs;
  }

  function renderCertificate() {
    var eligible = certEligible();
    var reqs = certRequirements();
    var html = "";

    if (!eligible) {
      var doneLessons = totalDoneLessons();
      var all = totalLessons();
      var pct = percent(doneLessons, all);
      var examTotal = COURSES.length + (FINAL ? 1 : 0);
      html += '<div class="cert-locked">' +
        '<div class="cert-locked-head">' +
          '<span class="icon-tile is-large">' + icon("lock", "icon-lg") + "</span>" +
          "<div>" +
            '<p class="eyebrow"><span class="dot"></span>Certificate</p>' +
            "<h1>Certificate requirements</h1>" +
            "<p>Complete every lesson and pass all " + examTotal + " exams (the five course exams plus the final) to unlock your printable Certificate of Completion.</p>" +
          "</div>" +
        "</div>" +
        '<div class="course-progress" style="max-width:none;margin-bottom:20px">' +
          '<div class="course-progress-top"><span><strong>' + doneLessons + "</strong> of " + all + " lessons complete</span><span>" + pct + "%</span></div>" +
          '<div class="bar" role="progressbar" aria-label="Lessons completed" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><span style="width:' + pct + '%"></span></div>' +
        "</div>" +
        '<ul class="cert-req-list">' +
          reqs.map(function (req) {
            return '<li class="cert-req' + (req.done ? " is-done" : "") + '">' +
              '<span class="req-mark">' + (req.done ? icon("check") : icon("lock")) + "</span>" +
              "<span>" + esc(req.label) + "</span>" +
              '<a href="' + req.href + '">' + (req.done ? "Review" : "Open") + "</a>" +
              "</li>";
          }).join("") +
        "</ul>" +
        '<a class="btn btn-primary" href="#/">Back to the course path</a>' +
        "</div>";
      setPage(html, {
        title: "Certificate",
        announce: "Certificate locked. Complete all lessons and pass every exam to unlock it."
      });
      return;
    }

    var name = (state.certName || "").trim();
    var display = name || "Zero to Code Graduate";
    var examTotal = COURSES.length + (FINAL ? 1 : 0);
    html += '<div class="cert-controls">' +
      '<div class="cert-name-field">' +
        '<label for="cert-name">Name on the certificate</label>' +
        '<input id="cert-name" type="text" maxlength="60" value="' + esc(name) + '" placeholder="Type your name" autocomplete="name">' +
        "<small>Saved only in this browser. Leave blank to print “Zero to Code Graduate”.</small>" +
      "</div>" +
      '<button type="button" class="btn btn-accent" id="cert-print">' + icon("award", "icon-sm") + "Print certificate</button>" +
      "</div>" +
      '<article class="certificate" aria-labelledby="cert-title">' +
        '<div class="certificate-inner">' +
          '<div class="cert-seal">' + icon("award") + "</div>" +
          '<p class="cert-kicker">Zero to Code · Certificate of Completion</p>' +
          '<h1 id="cert-title">Certificate of Completion</h1>' +
          '<p class="cert-sub">This certifies that</p>' +
          '<p class="cert-recipient" id="cert-recipient">' + esc(display) + "</p>" +
          '<p class="cert-body">has completed all <strong>' + totalLessons() + " lessons</strong> and passed all <strong>" + examTotal + " exams</strong> in Zero to Code — building a foundation in <strong>HTML, CSS, JavaScript, object-oriented programming and Python</strong>, with an average exam score of <strong>" + examAverage() + "%</strong>.</p>" +
          '<div class="cert-bottom">' +
            '<div class="cert-sign"><div class="cert-sign-line">Zero to Code</div><small>Learning Programme</small></div>' +
            '<div class="cert-sign"><div class="cert-sign-line">' + esc(formatDate(new Date(state.completedAt || Date.now()))) + "</div><small>Date of completion</small></div>" +
          "</div>" +
        "</div>" +
      "</article>" +
      '<p class="cert-note">Tip: choose “Save as PDF” in the print dialog to keep a digital copy. Only the certificate is printed.</p>';

    setPage(html, {
      title: "Certificate",
      announce: "Certificate page. Your certificate is ready to print."
    });

    var input = document.getElementById("cert-name");
    if (input) {
      input.addEventListener("input", function () {
        state.certName = input.value.slice(0, 60);
        saveState();
        var recipient = document.getElementById("cert-recipient");
        if (recipient) recipient.textContent = state.certName.trim() || "Zero to Code Graduate";
      });
    }
    var printBtn = document.getElementById("cert-print");
    if (printBtn) {
      printBtn.addEventListener("click", function () {
        window.print();
      });
    }
  }

  /* ------------------------------------------------------------------------
     Lesson page
     ------------------------------------------------------------------------ */

  var quizRegistry = {};

  function plainText(html) {
    var holder = document.createElement("div");
    holder.innerHTML = rich(html);
    return holder.textContent || "";
  }

  function codeBlockHtml(block) {
    var lang = block.lang || "text";
    var caption = block.caption || "";
    return '<div class="code-block">' +
      '<div class="code-head">' +
        '<span class="code-lang">' + esc(lang) + "</span>" +
        '<span class="code-caption">' + esc(caption) + "</span>" +
        '<button type="button" class="copy-btn" data-copy aria-label="Copy ' + esc(caption || lang) + ' code">Copy</button>' +
      "</div>" +
      '<pre tabindex="0"><code>' + highlightCode(block.code == null ? "" : block.code, lang) + "</code></pre>" +
      (block.result != null && block.result !== "" ? '<div class="code-result"><span class="result-label">Output</span><pre>' + esc(block.result) + "</pre></div>" : "") +
      "</div>";
  }

  function tableBlockHtml(table) {
    var headers = table.headers || [];
    var rows = table.rows || [];
    return '<div class="table-wrap"><table>' +
      "<thead><tr>" + headers.map(function (h) { return '<th scope="col">' + rich(h) + "</th>"; }).join("") + "</tr></thead>" +
      "<tbody>" + rows.map(function (row) {
        return "<tr>" + row.map(function (cell) { return "<td>" + rich(cell) + "</td>"; }).join("") + "</tr>";
      }).join("") + "</tbody>" +
      "</table></div>";
  }

  function quizHtml(quiz, quizId) {
    var picked = state.quizzes[quizId];
    var answered = typeof picked === "number";
    var correct = answered && picked === quiz.answer;
    var options = quiz.options.map(function (opt, i) {
      var cls = "quiz-option";
      if (answered) {
        if (i === quiz.answer) cls += " is-correct";
        else if (i === picked) cls += " is-wrong";
        else cls += " is-muted";
      }
      return '<button type="button" class="' + cls + '" data-quiz-id="' + esc(quizId) + '" data-quiz-option="' + i + '"' + (answered ? " disabled" : "") + ">" +
        '<span class="quiz-letter">' + letter(i) + "</span><span>" + rich(opt) + "</span></button>";
    }).join("");
    var stateText = answered ? (correct ? "Solved" : "Review the answer") : "Not answered yet";
    var feedback = answered
      ? '<div class="quiz-feedback ' + (correct ? "is-correct" : "is-wrong") + '"><strong>' + (correct ? "Correct!" : "Not quite — here is why:") + "</strong>" + rich(quiz.explain) + "</div>"
      : "";
    return '<div class="inline-quiz" data-quiz="' + esc(quizId) + '">' +
      '<div class="quiz-top"><p class="quiz-kicker"><span class="dot"></span>Memory check</p><span class="quiz-state' + (correct ? " is-solved" : "") + '">' + stateText + "</span></div>" +
      "<h3>" + rich(quiz.question) + "</h3>" +
      '<div class="quiz-options">' + options + "</div>" +
      feedback +
      "</div>";
  }

  function blockHtml(block, lessonId, suffix) {
    if (block.practice) return '<details class="solution"><summary>Show the reasoning</summary><p>' + rich(block.practice) + '</p></details>';
    if (block.p != null) return "<p>" + rich(block.p) + "</p>";
    if (block.code != null) return codeBlockHtml(block);
    if (block.table) return tableBlockHtml(block.table);
    if (block.note) {
      var note = block.note;
      var kind = note.kind || "info";
      var iconName = kind === "tip" ? "bulb" : (kind === "warning" ? "warning" : "info");
      return '<div class="callout is-' + esc(kind) + '">' + icon(iconName) + "<div>" +
        '<span class="callout-title">' + esc(note.title || "Note") + "</span>" +
        "<p>" + rich(note.html) + "</p>" +
        "</div></div>";
    }
    if (block.quiz) {
      var quizId = block.quiz.id || (lessonId + "-quiz-" + suffix);
      var quiz = block.quiz;
      quizRegistry[quizId] = quiz;
      return quizHtml(quiz, quizId);
    }
    return "";
  }

  function handleQuizClick(btn) {
    var quizId = btn.getAttribute("data-quiz-id");
    var chosen = Number(btn.getAttribute("data-quiz-option"));
    var quiz = quizRegistry[quizId];
    if (!quiz || typeof state.quizzes[quizId] === "number") return;
    state.quizzes[quizId] = chosen;
    saveState();
    var container = btn.closest(".inline-quiz");
    if (!container || !container.parentNode) return;
    var holder = document.createElement("div");
    holder.innerHTML = quizHtml(quiz, quizId);
    var fresh = holder.firstElementChild;
    container.parentNode.replaceChild(fresh, container);
    fresh.setAttribute("tabindex", "-1");
    fresh.focus({ preventScroll: true });
    if (chosen === quiz.answer) announce("Correct! " + plainText(quiz.explain));
    else announce("Not quite. " + plainText(quiz.explain));
  }

  /* ------------------------------------------------------------------------
     Lesson navigation and quick check
     ------------------------------------------------------------------------ */

  function nextLessonStep(course, index) {
    if (index + 1 < course.lessons.length) {
      var next = course.lessons[index + 1];
      return { href: "#/lesson/" + course.id + "/" + next.id, label: "Next lesson", title: next.title, isExam: false };
    }
    return { href: "#/exam/" + course.id, label: "Course exam", title: course.exam.title, isExam: true };
  }

  function previousLessonStep(course, index) {
    if (index > 0) {
      var prev = course.lessons[index - 1];
      return { href: "#/lesson/" + course.id + "/" + prev.id, label: "Previous lesson", title: prev.title };
    }
    return { href: "#/course/" + course.id, label: "Course overview", title: course.title };
  }

  function lessonNavHtml(course, index) {
    var prev = previousLessonStep(course, index);
    var next = nextLessonStep(course, index);
    return '<nav class="lesson-nav" aria-label="Lesson navigation">' +
      '<a class="lesson-nav-link" href="' + prev.href + '"><span>' + icon("arrow-left", "icon-sm") + esc(prev.label) + "</span><strong>" + esc(prev.title) + "</strong></a>" +
      '<a class="lesson-nav-link is-next" href="' + next.href + '"><span>' + esc(next.label) + icon("arrow-right", "icon-sm") + "</span><strong>" + esc(next.title) + "</strong></a>" +
      "</nav>";
  }

  function completedCheckCardHtml(course, lesson, index) {
    var check = lesson.check;
    var next = nextLessonStep(course, index);
    var doingHtml = relatedDoingHtml(course);
    var upcoming = firstIncompletePathTask();
    var pathLink = upcoming && pathTaskHref(upcoming.task) !== next.href
      ? '<a class="btn btn-accent" href="' + pathTaskHref(upcoming.task) + '">Next on your path: ' + esc(pathTaskTitle(upcoming.task)) + '</a>' : "";
    return '<section class="check-card" id="quick-check" data-lesson="' + esc(lesson.id) + '" tabindex="-1">' +
      '<p class="eyebrow"><span class="dot"></span>Quick check</p>' +
      "<h2>You have completed this lesson</h2>" +
      '<div class="check-complete">' +
        '<div class="check-success">' +
          '<span class="success-mark">' + icon("check") + "</span>" +
          "<div><strong>Lesson complete!</strong><p>You answered the quick check correctly. This lesson is now marked complete in your progress.</p></div>" +
        "</div>" +
        '<p class="check-explain"><strong>Quick check:</strong> ' + rich(check.question) + "<br>" +
          "<strong>Correct answer:</strong> " + letter(check.answer) + ". " + rich(check.options[check.answer]) + "<br>" +
          "<strong>Why:</strong> " + rich(check.explain) + "</p>" +
        '<div class="check-next">' +
          pathLink +
          '<a class="btn btn-primary" href="' + next.href + '">' + (next.isExam ? "Go to the course exam" : "Next lesson") + icon("arrow-right", "icon-sm") + "</a>" +
          '<a class="btn btn-ghost" href="#/course/' + esc(course.id) + '">Back to course</a>' +
        "</div>" +
        (doingHtml ? '<div class="check-doing"><p class="eyebrow"><span class="dot"></span>Keep going: practise &amp; build</p>' + doingHtml + "</div>" : "") +
      "</div>" +
      "</section>";
  }

  function checkCardHtml(course, lesson, index) {
    if (lessonDone(lesson.id)) return completedCheckCardHtml(course, lesson, index);
    var check = lesson.check;
    var qid = "check-q-" + lesson.id;
    return '<section class="check-card" id="quick-check" data-lesson="' + esc(lesson.id) + '">' +
      '<p class="eyebrow"><span class="dot"></span>Quick check</p>' +
      "<h2>Show what you remember</h2>" +
      '<p class="check-intro">Answer this one question to mark the lesson complete. If you miss it, read the explanation and try again.</p>' +
      '<p class="check-question" id="' + esc(qid) + '">' + rich(check.question) + "</p>" +
      '<div class="check-options" role="radiogroup" aria-labelledby="' + esc(qid) + '">' +
        check.options.map(function (opt, i) {
          return '<label class="check-opt" data-check-opt="' + i + '">' +
            '<input type="radio" name="check-' + esc(lesson.id) + '" value="' + i + '">' +
            '<span class="quiz-letter">' + letter(i) + "</span>" +
            "<span>" + rich(opt) + "</span>" +
            "</label>";
        }).join("") +
      "</div>" +
      '<div class="check-actions">' +
        '<button type="button" class="btn btn-primary" id="check-submit" disabled>Check answer</button>' +
        '<span class="check-note">You can retry if you miss it.</span>' +
      "</div>" +
      '<p class="check-result" id="check-result" role="status" hidden></p>' +
      "</section>";
  }

  function initCheckCard(course, lesson, index) {
    var card = document.getElementById("quick-check");
    if (!card) return;
    var submit = document.getElementById("check-submit");
    if (!submit) return;
    var options = card.querySelectorAll(".check-opt");
    var result = document.getElementById("check-result");
    var selected = null;

    function clearWrong() {
      Array.prototype.forEach.call(options, function (opt) { opt.classList.remove("is-wrong"); });
    }

    Array.prototype.forEach.call(options, function (opt, i) {
      var input = opt.querySelector("input");
      if (!input) return;
      input.addEventListener("change", function () {
        selected = i;
        Array.prototype.forEach.call(options, function (other) {
          other.classList.toggle("is-selected", other === opt);
        });
        clearWrong();
        if (result) {
          result.hidden = true;
          result.textContent = "";
          result.className = "check-result";
        }
        submit.disabled = false;
      });
    });

    submit.addEventListener("click", function () {
      if (selected === null) return;
      var check = lesson.check;
      if (selected === check.answer) {
        state.lessons[lesson.id] = {
          completed: true,
          check: selected,
          completedAt: Date.now()
        };
        saveState();
        var holder = document.createElement("div");
        holder.innerHTML = completedCheckCardHtml(course, lesson, index);
        var fresh = holder.firstElementChild;
        if (fresh && card.parentNode) {
          card.parentNode.replaceChild(fresh, card);
          fresh.focus({ preventScroll: true });
        }
        renderSidebar();
        announce("Correct! Lesson complete: " + lesson.title + ".");
        return;
      }
      var chosenOpt = options[selected];
      if (chosenOpt) chosenOpt.classList.add("is-wrong");
      if (result) {
        result.hidden = false;
        result.className = "check-result is-wrong";
        result.innerHTML = "<strong>Not quite.</strong> " + rich(check.explain) + " Read the explanation, then choose again.";
      }
      submit.disabled = true;
      announce("Not quite. Read the explanation and try again.");
    });
  }

  /* ------------------------------------------------------------------------
     Code labs
     ------------------------------------------------------------------------ */

  function labButtonLabel(pg, opts) {
    if (opts && opts.runLabel) return opts.runLabel;
    return pg.checks && pg.checks.length ? "Check code" : "Run code";
  }

  function labSideHtml(pg, mode, runLabel) {
    var verb = runLabel || "Run code";
    if (mode === "html" || mode === "css") {
      return '<div class="lab-side-head"><span>Live preview</span><span class="live-dot">Updates when you ' + (verb === "Check code" ? "check" : "run") + "</span></div>" +
        '<iframe class="lab-frame" data-lab-frame title="Preview of your code" sandbox="allow-scripts"></iframe>';
    }
    if (mode === "web") {
      var tip = pg.appleDemo
        ? "Click “Add an apple”: the count should go from 2 to 3, then 4. “Start over” should reset it to 2."
        : (pg.previewNote || "In the preview, try the form and buttons. Then edit the code and press " + verb + " to load your changes.");
      return '<div class="lab-side-head"><span>Live preview</span><span class="live-dot">Interactive</span></div>' +
        '<iframe class="lab-frame" data-lab-frame title="Interactive preview of your page" sandbox="allow-scripts"></iframe>' +
        '<div class="lab-console" data-lab-console>' +
          '<div class="lab-console-title">Console</div>' +
          '<div class="lab-console-lines" data-lab-console-lines aria-live="polite"><span class="lab-console-empty">Messages from your page appear here.</span></div>' +
        "</div>" +
        '<div class="lab-goal"><span class="lab-goal-label">Try it in the preview</span><pre>' + esc(tip) + "</pre></div>";
    }
    var heading = mode === "python" ? "Program output" : "Console output";
    var live = mode === "python" ? "Runs in your browser" : "Captured live";
    var placeholder = mode === "python"
      ? "Press " + verb + " to run your Python program."
      : "Press " + verb + " to see what your program prints.";
    return '<div class="lab-side-head"><span>' + heading + '</span><span class="live-dot">' + live + "</span></div>" +
      '<div class="lab-output" data-lab-output tabindex="0" aria-label="' + heading + '"><span class="out-placeholder">' + placeholder + "</span></div>" +
      (pg.expected != null ? '<div class="lab-goal"><span class="lab-goal-label">Goal output</span><pre>' + esc(pg.expected) + "</pre></div>" : "");
  }

  function labHtml(pg, key, eyebrow, opts) {
    opts = opts || {};
    var mode = pg.mode || "html";
    var safeKey = String(key || "lab").replace(/[^A-Za-z0-9_-]/g, "-");
    var runLabel = labButtonLabel(pg, opts);
    var checks = Array.isArray(pg.checks) ? pg.checks : [];
    var editors = [];
    if (mode === "html") editors.push({ key: "html", label: "HTML", value: pg.html });
    else if (mode === "css") editors.push({ key: "html", label: "HTML", value: pg.html }, { key: "css", label: "CSS", value: pg.css });
    else if (mode === "web") editors.push({ key: "html", label: "HTML", value: pg.html }, { key: "css", label: "CSS", value: pg.css }, { key: "js", label: "JavaScript", value: pg.js });
    else if (mode === "js") editors.push({ key: "js", label: "JavaScript", value: pg.js });
    else if (mode === "python") editors.push({ key: "python", label: "Python", value: pg.python });

    var activeTab = mode === "web" ? "js" : mode;
    var tabsHtml = editors.length > 1
      ? '<div class="lab-tabs" role="tablist" aria-label="Code files">' + editors.map(function (ed) {
          return '<button type="button" class="lab-tab' + (ed.key === activeTab ? " is-active" : "") + '" role="tab" id="lab-tab-' + esc(safeKey) + "-" + ed.key + '" aria-selected="' + (ed.key === activeTab ? "true" : "false") + '" aria-controls="lab-ed-' + esc(safeKey) + "-" + ed.key + '" data-lab-tab="' + ed.key + '">' + esc(ed.label) + "</button>";
        }).join("") + "</div>"
      : '<div class="lab-tabs"><span class="lab-tab is-active">' + esc(editors[0] ? editors[0].label : "Code") + "</span></div>";

    var panes = editors.map(function (ed) {
      return '<textarea class="lab-code" id="lab-ed-' + esc(safeKey) + "-" + ed.key + '" data-lab-editor="' + ed.key + '" aria-label="' + esc(ed.label) + ' code editor" spellcheck="false" autocomplete="off" autocapitalize="off" autocorrect="off" wrap="off"' + (ed.key !== activeTab ? " hidden" : "") + ">" + esc(ed.value == null ? "" : ed.value) + "</textarea>";
    }).join("");

    var inputsHtml = "";
    if (mode === "python") {
      if (pg.inputs != null) {
        inputsHtml = '<div class="lab-inputs">' +
          '<label for="lab-inputs-' + esc(safeKey) + '">Program inputs <span>— one answer per line, in the order input() asks</span></label>' +
          '<textarea id="lab-inputs-' + esc(safeKey) + '" data-lab-inputs spellcheck="false" autocomplete="off" autocapitalize="off">' + esc(pg.inputs) + "</textarea>" +
          "</div>";
      } else {
        inputsHtml = '<div class="lab-inputs">' +
          '<label for="lab-inputs-' + esc(safeKey) + '">Program inputs <span>— optional: one answer per line if your program calls input()</span></label>' +
          '<textarea id="lab-inputs-' + esc(safeKey) + '" data-lab-inputs spellcheck="false" autocomplete="off" autocapitalize="off" placeholder="No inputs needed for this program"></textarea>' +
          "</div>";
      }
    }

    var headHtml = opts.headless ? "" :
      '<div class="lab-head">' +
        '<p class="eyebrow"><span class="dot"></span>' + esc(eyebrow || "Code lab") + "</p>" +
        '<h2 id="lab-title-' + esc(safeKey) + '">' + esc(pg.title || "Try it yourself") + "</h2>" +
        "<p>" + rich(pg.task || "") + "</p>" +
      "</div>";

    var checksHtml = checks.length
      ? '<div class="lab-checks-panel">' +
          '<p class="lab-checks-title">' + icon("check", "icon-sm") + " Checklist <span>" + checks.length + " requirement" + (checks.length === 1 ? "" : "s") + " — all must pass</span></p>" +
          '<ul class="lab-checks" data-lab-checks>' + checks.map(function (check, i) {
            return '<li data-lab-check="' + i + '"><span class="lab-check-mark" aria-hidden="true"></span><span>' + esc(check.label || ("Requirement " + (i + 1))) + "</span></li>";
          }).join("") + "</ul>" +
        "</div>"
      : "";

    var aria = opts.headless
      ? ' aria-label="' + esc(pg.title || "Code exercise") + '"'
      : ' aria-labelledby="lab-title-' + esc(safeKey) + '"';

    return '<section class="lab" data-lab data-lab-mode="' + esc(mode) + '"' + aria + ">" +
      headHtml +
      '<div class="lab-shell">' +
        '<div class="lab-editor">' +
          '<div class="lab-bar">' +
            tabsHtml +
            '<div class="lab-actions">' +
              '<button type="button" class="lab-reset" data-lab-reset>Reset</button>' +
              '<button type="button" class="lab-run" data-lab-run>' + esc(runLabel) + "</button>" +
            "</div>" +
          "</div>" +
          '<div class="lab-pane">' + panes + "</div>" +
          inputsHtml +
        "</div>" +
        '<div class="lab-side' + (mode === "web" ? " lab-has-console" : "") + '">' + labSideHtml(pg, mode, runLabel) + "</div>" +
      "</div>" +
      checksHtml +
      '<p class="lab-status" data-lab-status role="status" aria-live="polite"></p>' +
      "</section>";
  }

  function setLabStatus(el, message, kind) {
    if (!el) return;
    el.textContent = message || "";
    el.className = "lab-status" + (kind ? " is-" + kind : "");
  }

  function renderLabOutput(el, output, error, emptyMessage) {
    if (!el) return;
    var text = output == null ? "" : String(output);
    var html = "";
    if (text) html += esc(text);
    if (error) html += (html ? "\n" : "") + '<span class="out-error">' + esc(error) + "</span>";
    if (!html) html = '<span class="out-placeholder">' + esc(emptyMessage || "The program printed nothing.") + "</span>";
    el.innerHTML = html;
  }

  function formatJsError(err) {
    if (!err) return "Unknown error";
    if (typeof err === "string") return err;
    var name = err.name || "Error";
    var msg = err.message != null ? err.message : String(err);
    return name + ": " + msg;
  }

  function formatPythonError(err) {
    if (err && err.name === "EvalError" && /Content Security Policy/i.test(err.message)) {
      return "This preview blocks the Python runtime. Open index.html directly in a regular browser to run Python.";
    }
    if (!err) return "Unknown Python error";
    var text = "";
    try {
      text = typeof err === "string" ? err : String(err);
    } catch (e) {
      text = "";
    }
    if (!text) text = "Python error";
    return text.replace(/\s+$/, "");
  }

  function sameOutput(actual, expected) {
    if (expected == null) return false;
    return normalizeOutput(actual) === normalizeOutput(expected);
  }

  function buildHtmlDoc(pg, values, mode, runId) {
    if (mode === "html") return values.html || "";
    if (mode === "css") {
      return '<!DOCTYPE html><html><head><meta charset="utf-8"><style>' + (values.css || "") + "</style></head><body>" + (values.html || "") + "</body></html>";
    }
    var js = (values.js || "").replace(/<\/script/gi, "<\\/script");
    var bridge = "<script>(function(){" +
      'function fmt(a){ if(typeof a==="string") return a; if(a===undefined) return "undefined"; if(a===null) return "null"; if(typeof a==="object"){ try { return JSON.stringify(a); } catch(e){ return String(a); } } return String(a); }' +
      'function send(level,args){ try { parent.postMessage({ type:"ztc-lab-console", level: level, text: Array.prototype.map.call(args, fmt).join(" ") }, "*"); } catch(e){} }' +
      '["log","info","warn","error"].forEach(function(k){ var orig = console[k]; console[k] = function(){ send(k, arguments); if(orig) orig.apply(console, arguments); }; });' +
      'window.addEventListener("error", function(e){ try { parent.postMessage({ type:"ztc-lab-error", message: e.message || "Script error" }, "*"); } catch(err){} });' +
      "})();<\/script>";
    // Run the lesson's examples only in the sandbox. Downloads contain just the app.
    var tests = runId && pg.previewTest ? "\n;(" + pg.previewTest.toString() + ")();" : "";
    var userScript = "<script>(function(){ try {\n" + js + tests + "\n} catch (err) { parent.postMessage({ type: \"ztc-lab-error\", message: (err && err.name ? err.name + \": \" : \"\") + (err && err.message ? err.message : String(err)) }, \"*\"); } })();<\/script>";
    var instrument = "<script>(function(){" +
      'function report(){ var el = document.getElementById("count"); if(!el) return; try { parent.postMessage({ type:"ztc-lab-count", value: String(el.textContent).trim() }, "*"); } catch(e){} }' +
      'document.addEventListener("click", function(e){ var t = e.target && e.target.closest ? e.target.closest("#add, #reset") : null; if(!t) return; setTimeout(report, 30); }, false);' +
      "})();<\/script>";
    return '<!DOCTYPE html><html><head><meta charset="utf-8"><style>' + (values.css || "") + "</style>" + bridge + "</head><body>" +
      (values.html || "") + userScript + (pg.appleDemo ? instrument :
        '<script>parent.postMessage({type:"ztc-lab-ready",runId:' + (runId || 0) + '},"*");<\/script>') + "</body></html>";
  }

  function initLab(pg, opts) {
    opts = opts || {};
    var lab = opts.lab || app.querySelector(".lab");
    if (!lab) return;
    var mode = pg.mode || "html";
    var runLabel = labButtonLabel(pg, opts);
    var checksList = Array.isArray(pg.checks) ? pg.checks : [];
    var checksEl = lab.querySelector("[data-lab-checks]");
    var onResult = typeof opts.onResult === "function" ? opts.onResult : null;
    var editors = {};
    Array.prototype.forEach.call(lab.querySelectorAll("[data-lab-editor]"), function (ta) {
      editors[ta.getAttribute("data-lab-editor")] = ta;
    });
    var initial = {};
    Object.keys(editors).forEach(function (key) { initial[key] = editors[key].value; });

    var runBtn = lab.querySelector("[data-lab-run]");
    var resetBtn = lab.querySelector("[data-lab-reset]");
    var statusEl = lab.querySelector("[data-lab-status]");
    var frame = lab.querySelector("[data-lab-frame]");
    var outputEl = lab.querySelector("[data-lab-output]");
    var consoleLines = lab.querySelector("[data-lab-console-lines]");
    var inputsEl = lab.querySelector("[data-lab-inputs]");
    var initialInputs = inputsEl ? inputsEl.value : "";
    var disposed = false;
    var running = false;

    addCleanup(function () { disposed = true; });

    function currentValues() {
      var values = {};
      Object.keys(editors).forEach(function (key) { values[key] = editors[key].value; });
      return values;
    }

    // Keep the output, checklist and exported file tied to the same run.
    var submitted;
    runBtn.addEventListener("click", function () { submitted = currentValues(); });

    function renderPreview() {
      if (!frame) return;
      frame.srcdoc = buildHtmlDoc(pg, currentValues(), mode);
    }

    /* ---- Checklist support (practice drills and project checkpoints) ---- */

    function checkSource() {
      return submitted[mode === "web" ? "js" : mode] || "";
    }

    function paintChecklist(results) {
      if (!checksEl) return;
      var items = checksEl.querySelectorAll("[data-lab-check]");
      Array.prototype.forEach.call(items, function (li, i) {
        var r = results[i];
        if (!r) return;
        li.classList.toggle("is-pass", !!r.ok);
        li.classList.toggle("is-fail", !r.ok);
        var mark = li.querySelector(".lab-check-mark");
        if (mark) mark.innerHTML = r.ok ? icon("check", "icon-sm") : icon("x", "icon-sm");
        li.setAttribute("aria-label", (r.ok ? "Passed: " : "Not yet: ") + r.label);
      });
    }

    function clearChecklist() {
      if (!checksEl) return;
      Array.prototype.forEach.call(checksEl.querySelectorAll("[data-lab-check]"), function (li) {
        li.classList.remove("is-pass", "is-fail");
        var mark = li.querySelector(".lab-check-mark");
        if (mark) mark.innerHTML = "";
        li.removeAttribute("aria-label");
      });
    }

    function runChecks() {
      if (!checksList.length) return { total: 0, passed: 0, ok: true, results: [] };
      var src = checkSource();
      var passed = 0;
      var results = checksList.map(function (check, i) {
        var ok = false;
        try {
          if (typeof check.test === "function") ok = !!check.test(src);
          else if (check.pattern) ok = new RegExp(check.pattern, check.flags != null ? check.flags : "i").test(src);
        } catch (err) {
          ok = false;
        }
        if (ok) passed += 1;
        return { label: check.label || ("Requirement " + (i + 1)), ok: ok };
      });
      paintChecklist(results);
      return { total: checksList.length, passed: passed, ok: passed === checksList.length, results: results };
    }

    function checkSummary(c) {
      return c.passed + " of " + c.total + " checklist items pass";
    }

    function notify(info) {
      info.files = submitted;
      if (onResult) onResult(info);
    }

    /* Editor tabs */
    Array.prototype.forEach.call(lab.querySelectorAll("[data-lab-tab]"), function (tab) {
      tab.addEventListener("click", function () {
        var key = tab.getAttribute("data-lab-tab");
        Array.prototype.forEach.call(lab.querySelectorAll("[data-lab-tab]"), function (other) {
          var on = other === tab;
          other.classList.toggle("is-active", on);
          other.setAttribute("aria-selected", on ? "true" : "false");
        });
        Object.keys(editors).forEach(function (k) { editors[k].hidden = k !== key; });
        if (editors[key]) editors[key].focus({ preventScroll: true });
      });
    });

    /* Reset button */
    resetBtn.addEventListener("click", function () {
      Object.keys(editors).forEach(function (key) { editors[key].value = initial[key]; });
      if (inputsEl) inputsEl.value = initialInputs;
      clearChecklist();
      if (mode === "html" || mode === "css") {
        renderPreview();
        setLabStatus(statusEl, "Editors reset to the starting code and the preview was refreshed.", "");
      } else if (mode === "js") {
        renderLabOutput(outputEl, "", "", "Press " + runLabel + " to see what your program prints.");
        setLabStatus(statusEl, "Editor reset to the starting code.", "");
      } else if (mode === "python") {
        renderLabOutput(outputEl, "", "", "Press " + runLabel + " to run your Python program.");
        setLabStatus(statusEl, "Editor and inputs reset to the starting code.", "");
      }
      announce("Code lab reset to the starting code.");
    });

    /* JavaScript labs */
    async function evaluateProgram(program) {
      var lines = [];
      var size = 0;
      var error = "";

      function fmt(arg) {
        if (typeof arg === "string") return arg;
        if (arg === undefined) return "undefined";
        if (arg === null) return "null";
        if (typeof arg === "object") {
          try { return JSON.stringify(arg); } catch (e) { return String(arg); }
        }
        return String(arg);
      }

      var shim = {};
      ["log", "info", "warn", "error"].forEach(function (level) {
        shim[level] = function () {
          var parts = [];
          for (var i = 0; i < arguments.length; i++) parts.push(fmt(arguments[i]));
          var line = parts.join(" ");
          size += line.length + 1;
          if (size > 64000) throw new Error("Too much output. Check your loop.");
          lines.push(line);
        };
      });
      shim.clear = function () { lines.length = 0; };

      try {
        await program(shim);
      } catch (err) {
        error = formatJsError(err);
      }

      return { output: lines.join("\n"), error: error };
    }

    // Keep accidental endless loops in console exercises off the UI thread.
    function runJsLab() {
      var source = formatJsError.toString() + "\n" + evaluateProgram.toString() +
        '\nevaluateProgram(async function(console) {\n"use strict";\n' +
        editors.js.value + "\n}).then(result => postMessage(result));";
      var url = URL.createObjectURL(new Blob([source], { type: "text/javascript" }));
      var worker;
      function stop() {
        clearTimeout(timeout);
        if (worker) worker.terminate();
        URL.revokeObjectURL(url);
        runBtn.disabled = resetBtn.disabled = false;
      }
      function finish(result) {
        stop();
        showJsResult(result.output, result.error);
      }
      var timeout = setTimeout(function () {
        finish({ error: "Time limit reached. Check that your loop has a stopping condition." });
      }, 4000);
      try {
        worker = new Worker(url);
        addCleanup(stop);
        runBtn.disabled = resetBtn.disabled = true;
        setLabStatus(statusEl, "Running…");
        worker.onmessage = function (e) { finish(e.data); };
        worker.onerror = function (e) { finish({ error: e.message || "Unable to run JavaScript." }); };
      } catch (err) {
        finish({ error: formatJsError(err) });
      }
    }

    function showJsResult(output, error) {
      renderLabOutput(outputEl, output, error, "The program printed nothing.");
      var c = runChecks();
      var hasExpected = pg.expected != null;
      if (error) {
        setLabStatus(statusEl, "Your code stopped with an error. Read the message in the console output and fix it.", "error");
        announce("Your JavaScript stopped with an error.");
        notify({ ok: false, output: output, error: error, mode: mode, checks: c });
        return;
      }
      var outputOk = !hasExpected || sameOutput(output, pg.expected);
      var checksOk = !checksList.length || c.ok;
      var ok = (hasExpected || checksList.length > 0) && outputOk && checksOk;
      if (ok) {
        var msg = hasExpected && c.total
          ? "Correct! Your output matches the goal and every checklist item passes."
          : (hasExpected ? "Correct! Your output matches the goal." : "Correct! Every checklist item passes.");
        setLabStatus(statusEl, msg, "ok");
        announce(msg);
      } else {
        var parts = [];
        if (!outputOk) parts.push("your output does not match the goal yet");
        if (!checksOk) parts.push(checkSummary(c));
        setLabStatus(statusEl, "Not quite yet — " + parts.join(" and ") + ". Adjust your code and press " + runLabel + " again.", "warn");
        announce("Not quite yet. " + parts.join("; ") + ".");
      }
      notify({ ok: ok, output: output, error: error, mode: mode, checks: c });
    }

    /* Python labs (Skulpt) */
    function runPythonLab() {
      if (running) return;
      var code = editors.python ? editors.python.value : "";
      var rawInputs = inputsEl ? inputsEl.value : "";
      var inputLines = rawInputs.replace(/\r\n?/g, "\n").split("\n");
      if (inputLines.length && inputLines[inputLines.length - 1] === "") inputLines.pop();
      var inputIndex = 0;
      var inputError = "";
      var output = "";

      if (typeof window.Sk === "undefined") {
        renderLabOutput(outputEl, "", "The Python runtime did not load. Check that vendor/skulpt.min.js is present.", "");
        setLabStatus(statusEl, "Python could not start because its runtime did not load.", "error");
        return;
      }

      running = true;
      runBtn.disabled = true;
      setLabStatus(statusEl, "Running your Python program…", "");

      function finish(err) {
        if (disposed) return;
        running = false;
        runBtn.disabled = false;
        var errorText = "";
        if (err) errorText = inputError || formatPythonError(err);
        renderLabOutput(outputEl, output, errorText, "The program printed nothing.");
        var c = runChecks();
        var hasExpected = pg.expected != null;
        if (errorText) {
          setLabStatus(statusEl, "Your Python program stopped with an error. Read the message in the output panel and try again.", "error");
          announce("Your Python program stopped with an error.");
          notify({ ok: false, output: output, error: errorText, mode: mode, checks: c });
          return;
        }
        var outputOk = !hasExpected || sameOutput(output, pg.expected);
        var checksOk = !checksList.length || c.ok;
        var ok = (hasExpected || checksList.length > 0) && outputOk && checksOk;
        if (ok) {
          var msg = hasExpected && c.total
            ? "Correct! Your Python program matches the goal output and every checklist item passes."
            : (hasExpected ? "Correct! Your Python program matches the goal output." : "Correct! Every checklist item passes.");
          setLabStatus(statusEl, msg, "ok");
          announce(msg);
        } else {
          var parts = [];
          if (!outputOk) parts.push("your output does not match the goal yet");
          if (!checksOk) parts.push(checkSummary(c));
          setLabStatus(statusEl, "Not quite yet — " + parts.join(" and ") + ". Adjust your code and press " + runLabel + " again.", "warn");
          announce("Not quite yet. " + parts.join("; ") + ".");
        }
        notify({ ok: ok, output: output, error: "", mode: mode, checks: c });
      }

      var promise;
      try {
        window.Sk.configure({
          output: function (text) {
            if (output.length > 64000) throw new Error("Too much output. Check your loop.");
            output += String(text);
          },
          read: function (file) {
            if (window.Sk.builtinFiles === undefined || window.Sk.builtinFiles.files[file] === undefined) {
              throw "File not found: '" + file + "'";
            }
            return window.Sk.builtinFiles.files[file];
          },
          python3: true,
          __future__: window.Sk.python3
        });
        window.Sk.inputfunTakesPrompt = true;
        window.Sk.inputfun = function (prompt) {
          var promptText = prompt == null ? "" : String(prompt);
          if (inputIndex >= inputLines.length) {
            inputError = "The program called input(), but the Program inputs box has no more lines. Add another answer (one per line) and press " + runLabel + " again.";
            throw new Error(inputError);
          }
          var answer = inputLines[inputIndex];
          inputIndex += 1;
          output += promptText + answer + "\n";
          return answer;
        };
        window.Sk.execLimit = 6000;
        window.Sk.yieldLimit = 100;
        promise = window.Sk.misceval.asyncToPromise(function () {
          return window.Sk.importMainWithBody("<stdin>", false, code, true);
        });
      } catch (syncErr) {
        finish(syncErr);
        return;
      }

      Promise.resolve(promise).then(function () { finish(null); }, function (err) { finish(err); });
    }

    /* Web labs: HTML + CSS + JS in a sandboxed preview with a console bridge */
    var webState = { worked: false, lastValue: null, hadError: false };

    function webResetState() {
      webState = { worked: false, lastValue: null, hadError: false };
    }

    function webClearConsole() {
      if (!consoleLines) return;
      consoleLines.innerHTML = '<span class="lab-console-empty">Messages from your page appear here.</span>';
    }

    function webAppendConsole(text, isError) {
      if (!consoleLines || text == null || text === "") return;
      var empty = consoleLines.querySelector(".lab-console-empty");
      if (empty) consoleLines.innerHTML = "";
      var line = document.createElement("div");
      if (isError) line.className = "out-error";
      line.textContent = String(text);
      consoleLines.appendChild(line);
    }

    function webHandleCount(value) {
      if (webState.hadError) return;
      var prev = webState.lastValue;
      if (prev === null) {
        if (value === "2") {
          setLabStatus(statusEl, "Nothing changed yet — the count is still 2. Open the JavaScript tab, finish the click listener on #add and press " + runLabel + ".", "warn");
        } else if (value === "3") {
          webState.worked = true;
          setLabStatus(statusEl, "It works! The preview now shows 3 apples. Click “Add an apple” again — it should show 4.", "ok");
        } else {
          webState.worked = true;
          setLabStatus(statusEl, "The count changed to “" + value + "”. Check that each click adds exactly 1 apple.", "warn");
        }
      } else if (value === "2") {
        if (webState.worked) setLabStatus(statusEl, "Reset works too! Click “Add an apple” to keep testing.", "ok");
        else setLabStatus(statusEl, "The count is back to 2. Click “Add an apple” to test whether it increases.", "");
      } else if (value === prev) {
        setLabStatus(statusEl, "The count stayed at " + value + ". Each click should add 1 apple — remember to update apples with apples += 1.", "warn");
      } else if (!isNaN(Number(value)) && !isNaN(Number(prev)) && Number(value) === Number(prev) + 1) {
        webState.worked = true;
        setLabStatus(statusEl, "It works! Each click adds one apple — now showing " + value + ".", "ok");
      } else if (!isNaN(Number(value)) && !isNaN(Number(prev))) {
        setLabStatus(statusEl, "The count jumped from " + prev + " to " + value + ". Each click should add just 1 apple.", "warn");
      } else {
        webState.worked = true;
        setLabStatus(statusEl, "The count changed from “" + prev + "” to “" + value + "”.", "warn");
      }
      webState.lastValue = value;
    }

    var webRun = 0;
    var pendingChecks = null;
    var webTimeout;

    function finishPreview(error) {
      if (!pendingChecks) return;
      clearTimeout(webTimeout);
      var c = pendingChecks;
      pendingChecks = null;
      runBtn.disabled = resetBtn.disabled = false;
      if (error) setLabStatus(statusEl, error, "error");
      else if (c.ok) setLabStatus(statusEl, "Checklist passed. Test the controls in the preview before continuing.", "ok");
      else setLabStatus(statusEl, checkSummary(c) + ". Fix the remaining items and check again.", "warn");
      notify({ ok: !error && c.ok, output: "", error: error || "", mode: mode, checks: c });
    }

    function initWebLab() {
      addCleanup(function () { clearTimeout(webTimeout); });
      function receiveMessage(event) {
        if (!frame || !frame.contentWindow || event.source !== frame.contentWindow) return;
        var data = event.data || {};
        if (data.type === "ztc-lab-console") {
          webAppendConsole(data.text, data.level === "error");
        } else if (data.type === "ztc-lab-error") {
          webState.hadError = true;
          webAppendConsole(data.message, true);
          setLabStatus(statusEl, "JavaScript error: " + data.message, "error");
          finishPreview("JavaScript error: " + data.message);
        } else if (data.type === "ztc-lab-ready" && data.runId === webRun) {
          finishPreview();
        } else if (pg.appleDemo && data.type === "ztc-lab-count") {
          webHandleCount(String(data.value == null ? "" : data.value));
        }
      }
      window.addEventListener("message", receiveMessage);
      addCleanup(function () { window.removeEventListener("message", receiveMessage); });
      webResetState();
      webClearConsole();
      renderPreview();
    }

    /* Mode-specific wiring */
    if (mode === "html" || mode === "css") {
      renderPreview();
      runBtn.addEventListener("click", function () {
        renderPreview();
        if (checksList.length) {
          var c = runChecks();
          if (c.ok) {
            var okMsg = checksList.length === 1 ? "Correct! The checklist item passes." : "Correct! Every checklist item passes.";
            setLabStatus(statusEl, okMsg, "ok");
            announce(okMsg);
          } else {
            setLabStatus(statusEl, "Not quite yet. " + checkSummary(c) + ". Fix the remaining items and press " + runLabel + " again.", "warn");
            announce("Not quite. " + checkSummary(c) + ".");
          }
          notify({ ok: c.ok, output: "", error: "", mode: mode, checks: c });
        } else {
          setLabStatus(statusEl, "Preview updated. Compare it with the task above.", "");
          announce("Preview updated.");
        }
      });
    } else if (mode === "js") {
      runBtn.addEventListener("click", runJsLab);
    } else if (mode === "python") {
      runBtn.addEventListener("click", runPythonLab);
    } else if (mode === "web") {
      initWebLab();
      runBtn.addEventListener("click", function () {
        webResetState();
        webClearConsole();
        if (pg.appleDemo) {
          setLabStatus(statusEl, "Preview updated. Click “Add an apple” in the preview to test your click listener.", "");
          frame.srcdoc = buildHtmlDoc(pg, currentValues(), "web");
          announce("Preview updated. Test the Add an apple button.");
          return;
        }
        pendingChecks = runChecks();
        runBtn.disabled = resetBtn.disabled = true;
        setLabStatus(statusEl, "Loading preview…");
        webTimeout = setTimeout(function () { finishPreview("Preview did not load. Check your code and try again."); }, 5000);
        frame.srcdoc = buildHtmlDoc(pg, currentValues(), "web", ++webRun);
      });
      resetBtn.addEventListener("click", function () {
        webResetState();
        webClearConsole();
        setLabStatus(statusEl, "Editors reset to the starting code. Press " + runLabel + ", then test the preview.", "");
        frame.srcdoc = buildHtmlDoc(pg, currentValues(), "web");
      });
    }
  }

  function initFlashcards(cards) {
    const dialog = app.querySelector("#flashcards");
    const face = dialog.querySelector(".flash-face");
    const controls = dialog.querySelector(".modal-actions");
    let round = cards, retry = [], index = 0;

    function button(action, label, primary) {
      return `<button type="button" class="btn ${primary ? "btn-primary" : "btn-ghost"}" data-card="${action}">${label}</button>`;
    }

    function show(revealed = false) {
      if (index === round.length) {
        face.innerHTML = `<span class="eyebrow">Round complete</span>
          <h2 tabindex="-1">${round.length - retry.length} of ${round.length} remembered</h2>
          <p>${retry.length ? "Try the marked cards again while the ideas are fresh." : "You remembered every card in this round."}</p>`;
        controls.innerHTML = (retry.length ? button("retry", `Review marked (${retry.length})`, true) : "") +
          button("restart", "Practise all", !retry.length) + button("close", "Back to lesson");
      } else {
        const [question, answer] = round[index];
        face.innerHTML = `<span class="eyebrow" id="flash-count">Card ${index + 1} of ${round.length}</span>
          <h2 tabindex="-1" aria-describedby="flash-count">${esc(question)}</h2>
          ${revealed ? `<div tabindex="-1" class="flash-answer"><strong>Answer</strong><p>${rich(answer)}</p></div>` :
            "<p>Try answering from memory first.</p>"}`;
        controls.innerHTML = revealed ? button("again", "Review again") + button("known", "Got it", true) :
          button("reveal", "Show answer", true);
      }
      if (!dialog.open) dialog.showModal();
      face.querySelector(revealed ? ".flash-answer" : "h2").focus();
    }

    app.querySelector("[data-flashcards]").addEventListener("click", () => show(!!face.querySelector(".flash-answer")));
    dialog.addEventListener("click", event => {
      const action = event.target.closest("[data-card]")?.dataset.card;
      if (!action) return;
      if (action === "close") return dialog.close();
      if (action === "reveal") return show(true);
      if (action === "restart" || action === "retry") {
        round = action === "restart" ? cards : retry;
        retry = [];
        index = 0;
      } else {
        if (action === "again") retry.push(round[index]);
        index++;
      }
      show();
    });
  }

  function renderLesson(course, lesson, index) {
    var total = course.lessons.length;
    var done = lessonDone(lesson.id);
    quizRegistry = {};

    var sectionsHtml = (lesson.sections || []).map(function (section, sIdx) {
      var blocks = (section.blocks || []).map(function (block, bIdx) {
        return blockHtml(block, lesson.id, sIdx + "-" + bIdx);
      }).join("");
      return '<section class="lesson-section" id="section-' + sIdx + '">' +
        '<p class="step-label">Step ' + (sIdx + 1) + " of " + lesson.sections.length + "</p>" +
        "<h2>" + esc(section.title) + "</h2>" + blocks + "</section>";
    }).join("");

    const cards = ZTC_FLASHCARDS[lesson.id];
    var jumps = lesson.sections.map(function (section, i) {
      return '<button data-jump="#section-' + i + '"><span class="jump-num">' + (i + 1) + "</span>" + esc(section.title) + "</button>";
    }).join("") +
      (lesson.playground ? '<button data-jump=".lab"><span class="jump-num">' + icon("bolt", "icon-sm") + '</span>Hands-on lab</button>' : "") +
      (cards ? `<button type="button" data-flashcards aria-haspopup="dialog" aria-controls="flashcards">${icon("book", "icon-sm")} Flashcards (${cards.length})</button>` : "") +
      '<button data-jump="#quick-check"><span class="jump-num">' + icon("check", "icon-sm") + "</span>Quick check</button>";

    var html = '<article class="lesson" style="--accent:' + esc(course.accent) + ";--tint:" + esc(course.tint) + '">' +
      '<header class="lesson-head">' +
        '<div class="lesson-meta">' +
          '<a class="course-chip" href="#/course/' + esc(course.id) + '">' +
            '<span class="chip-icon">' + esc(course.icon) + "</span>" + esc(course.shortName || course.title) +
          "</a>" +
          '<span class="meta-text">' + icon("book", "icon-sm") + "Lesson " + (index + 1) + " of " + total + "</span>" +
          '<span class="meta-text">' + icon("clock", "icon-sm") + lesson.minutes + " min</span>" +
          (done ? '<span class="pill pill-success">' + icon("check", "icon-sm") + "Completed</span>" : "") +
        "</div>" +
        "<h1>" + esc(lesson.title) + "</h1>" +
        (lesson.summary !== lesson.goal ? '<p class="lesson-summary">' + esc(lesson.summary) + "</p>" : "") +
        '<div class="goal">' + icon("bulb") + "<div><strong>Your goal</strong><p>" + rich(lesson.goal) + "</p></div></div>" +
        '<aside class="takeaway" aria-label="Key takeaway"><strong>Key takeaway</strong><p>' +
          rich(ZTC_TAKEAWAYS[lesson.id]) + '</p></aside>' +
        '<nav class="lesson-jumps" aria-label="In this lesson">' + jumps + '</nav>' +
        (cards ? `<dialog id="flashcards" class="modal" aria-labelledby="flash-title">
          <div class="modal-body">
            <div class="flash-head"><strong id="flash-title">Flashcards · ${esc(lesson.title)}</strong>
              <button type="button" class="btn btn-ghost btn-sm" data-card="close">Close</button></div>
            <div class="flash-face"></div><div class="modal-actions"></div>
          </div></dialog>` : "") +
      "</header>" +
      sectionsHtml +
      (lesson.playground ? labHtml(lesson.playground, lesson.id, "Hands-on lab") : "") +
      (lesson.solution ? '<details class="solution"><summary>Compare your code with a worked solution</summary>' + codeBlockHtml(lesson.solution) + '</details>' : '') +
      checkCardHtml(course, lesson, index) +
      lessonNavHtml(course, index) +
      "</article>";

    setPage(html, {
      title: lesson.title,
      announce: "Lesson " + (index + 1) + " of " + total + ": " + lesson.title
    });

    if (lesson.playground) initLab(lesson.playground);
    if (cards) initFlashcards(cards);
    app.querySelector(".lesson-jumps").addEventListener("click", function (event) {
      var selector = event.target.closest("[data-jump]")?.dataset.jump;
      if (!selector) return;
      var section = app.querySelector(selector);
      section.tabIndex = -1;
      section.focus({ preventScroll: true });
      window.scrollTo(0, window.scrollY + section.getBoundingClientRect().top - topbar.offsetHeight - 16);
    });
    initCheckCard(course, lesson, index);
  }

  /* ------------------------------------------------------------------------
     Exam engine
     ------------------------------------------------------------------------ */

  function addCleanup(fn) {
    if (typeof fn === "function") cleanups.push(fn);
  }

  function examIdOf(info) {
    return info.isFinal ? "final" : info.course.id;
  }

  /* Works out which course, lesson and colours a single exam question
     belongs to. Course exams only carry a lesson id; the final exam carries
     both a course id and a lesson id. */
  function examQuestionContext(info, exam, q, idx) {
    var courseId = info.isFinal ? q.courseId : info.course.id;
    var course = getCourse(courseId) || (info.course || null);
    var lessonId = q.lessonId || null;
    var found = course && lessonId ? findLesson(course.id, lessonId) : null;
    return {
      key: info.isFinal ? (course ? course.id : String(courseId || "other")) : String(lessonId || "other"),
      label: info.isFinal
        ? (course ? (course.shortName || course.title) : String(courseId || "Other"))
        : (found ? found.lesson.title : "Review"),
      tag: course ? (course.shortName || course.title) : "Review",
      tagBg: course ? course.tint : "#efe7d8",
      tagFg: course ? course.accent : "#3a423c",
      lessonHref: found ? "#/lesson/" + found.course.id + "/" + found.lesson.id : (course ? "#/course/" + course.id : "#/"),
      lessonTitle: found ? found.lesson.title : (course ? course.title : "Course overview")
    };
  }

  /* Groups questions by lesson (course exam) or by course (final exam). */
  function examBreakdown(info, exam, answers) {
    var groups = [], map = {};
    exam.questions.forEach(function (q, i) {
      var ctx = examQuestionContext(info, exam, q, i);
      var group = map[ctx.key];
      if (!group) {
        group = map[ctx.key] = { key: ctx.key, label: ctx.label, correct: 0, total: 0 };
        groups.push(group);
      }
      group.total += 1;
      if (answers && answers[i] === q.answer) group.correct += 1;
    });
    return groups;
  }

  function scoreExam(exam, answers) {
    var correct = 0;
    var total = exam.questions.length;
    exam.questions.forEach(function (q, i) {
      if (answers[i] === q.answer) correct += 1;
    });
    var score = total ? Math.round((correct / total) * 100) : 0;
    return {
      answers: answers.slice(),
      correct: correct,
      total: total,
      score: score,
      passed: score >= exam.passMark
    };
  }

  function formatClock(ms) {
    var sec = Math.max(0, Math.ceil(ms / 1000));
    return pad2(Math.floor(sec / 60)) + ":" + pad2(sec % 60);
  }

  /* ------------------------------------------------------------------------
     Exam intro
     ------------------------------------------------------------------------ */

  function renderExamIntro(info) {
    var exam = info.exam;
    var examId = examIdOf(info);
    var rec = examRec(examId);
    var total = exam.questions.length;
    var topics = examBreakdown(info, exam, null);

    var html = '<div class="exam-page" style="--accent:' + esc(info.accent) + ";--tint:" + esc(info.tint) + '">' +
      '<section class="exam-intro">' +
        '<p class="eyebrow"><span class="dot"></span>' + esc(info.kicker) + "</p>" +
        "<h1>" + esc(exam.title) + "</h1>" +
        '<p class="exam-lead">' + esc(exam.description) + "</p>" +
        '<div class="exam-stats">' +
          '<div class="exam-stat"><strong>' + total + '</strong><span>Multiple-choice questions</span></div>' +
          '<div class="exam-stat"><strong>' + exam.minutes + ' min</strong><span>Time limit</span></div>' +
          '<div class="exam-stat"><strong>' + exam.passMark + '%</strong><span>Pass mark</span></div>' +
          '<div class="exam-stat"><strong>' + (rec ? clampPercent(rec.best) + "%" : "—") + "</strong><span>" + (rec ? "Your best score" : "No attempt yet") + "</span></div>" +
        "</div>";

    if (rec) {
      html += '<div class="exam-prev">' +
        "<div><strong>" + (rec.passed ? "Passed" : "Not passed yet") + " · best score " + clampPercent(rec.best) + "%</strong>" +
        "<span>" + plural(Number(rec.attempts) || 1, "attempt") + " so far" +
        (rec.last != null ? " · most recent " + clampPercent(rec.last) + "%" : "") +
        ". You need " + exam.passMark + "% or more to pass.</span></div>" +
        (Array.isArray(rec.lastAnswers) && rec.lastAnswers.length === total
          ? '<button type="button" class="btn btn-ghost btn-sm" id="exam-review-last">Review last attempt</button>'
          : "") +
        "</div>";
    }

    html += '<div class="exam-topics">' +
      "<h2>What the " + total + " questions cover</h2>" +
      '<ul class="exam-topic-list">' +
        topics.map(function (topic) {
          return "<li>" + icon("check") + "<span>" + esc(topic.label) + " — " + plural(topic.total, "question") + "</span></li>";
        }).join("") +
      "</ul>" +
      "</div>" +
      '<div class="exam-actions">' +
        '<button type="button" class="btn btn-accent" id="exam-start">' +
          (rec ? (rec.passed ? "Retake exam" : "Try the exam again") : "Start exam") + icon("arrow-right", "icon-sm") +
        "</button>" +
        '<a class="btn btn-ghost" href="' + esc(info.backHref) + '">' + esc(info.backLabel) + "</a>" +
      "</div>" +
      '<p class="exam-rules">The timer starts when you press Start exam and submits your answers automatically if it reaches zero. You can move between questions and change answers before you submit. After submitting you will see your score, a breakdown and an explanation for every question. You can retake the exam as often as you like; your best score is kept in this browser.</p>' +
      "</section>" +
      "</div>";

    setPage(html, {
      title: exam.title,
      announce: info.kicker + ": " + exam.title + ". " + total + " questions, " + exam.minutes + " minutes, pass mark " + exam.passMark + " percent."
    });

    var startBtn = document.getElementById("exam-start");
    if (startBtn) startBtn.addEventListener("click", function () { startExam(info); });

    var reviewBtn = document.getElementById("exam-review-last");
    if (reviewBtn) {
      reviewBtn.addEventListener("click", function () {
        var latest = examRec(examId);
        if (!latest || !Array.isArray(latest.lastAnswers)) return;
        renderExamResult(info, scoreExam(exam, latest.lastAnswers), latest);
      });
    }
  }

  /* ------------------------------------------------------------------------
     Exam runner
     ------------------------------------------------------------------------ */

  function startExam(info) {
    runCleanups();
    var exam = info.exam;
    examSession = {
      info: info,
      exam: exam,
      index: 0,
      answers: exam.questions.map(function () { return null; }),
      deadline: Date.now() + exam.minutes * 60 * 1000,
      submitted: false
    };
    renderExamRunner();
  }

  function renderExamRunner() {
    var s = examSession;
    if (!s) return;
    var info = s.info;
    var exam = s.exam;
    var total = exam.questions.length;

    var html = '<div class="exam-runner" style="--accent:' + esc(info.accent) + ";--tint:" + esc(info.tint) + '">' +
      '<div class="exam-bar">' +
        '<div class="exam-bar-title">' +
          "<h1>" + esc(exam.title) + "</h1>" +
          '<span class="pill">' + (info.isFinal ? "Final exam" : "Course exam") + "</span>" +
        "</div>" +
        '<div class="exam-bar-count"><span id="exam-pos"></span> · <span class="pill" id="exam-timer" role="timer" aria-label="Time remaining"></span></div>' +
      "</div>" +
      '<div class="exam-progress" id="exam-progress" role="progressbar" aria-label="Questions answered" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="0"><span style="width:0%"></span></div>' +
      '<div id="exam-card-host"></div>' +
      '<div id="exam-warning-host"></div>' +
      '<nav class="exam-nav" id="exam-nav" aria-label="Question navigator"></nav>' +
      "</div>";

    setPage(html, {
      title: exam.title + " · in progress",
      announce: "Exam started. You have " + exam.minutes + " minutes for " + plural(total, "question") + "."
    });

    var runner = app.querySelector(".exam-runner");
    if (!runner) return;
    var host = document.getElementById("exam-card-host");
    var warningHost = document.getElementById("exam-warning-host");
    var nav = document.getElementById("exam-nav");
    var pos = document.getElementById("exam-pos");
    var timerEl = document.getElementById("exam-timer");
    var progressEl = document.getElementById("exam-progress");

    function paintCard() {
      var q = exam.questions[s.index];
      var picked = s.answers[s.index];
      var ctx = examQuestionContext(info, exam, q, s.index);
      var isLast = s.index === total - 1;

      var optionsHtml = q.options.map(function (opt, i) {
        var selected = picked === i;
        return '<label class="exam-opt' + (selected ? " is-selected" : "") + '" data-exam-opt="' + i + '">' +
          '<input type="radio" name="exam-q" value="' + i + '"' + (selected ? " checked" : "") + ">" +
          '<span class="quiz-letter">' + letter(i) + "</span>" +
          "<span>" + rich(opt) + "</span>" +
          "</label>";
      }).join("");

      host.innerHTML = '<section class="exam-card" aria-labelledby="exam-q-title">' +
        '<p class="exam-card-label">' +
          "<span>Question " + (s.index + 1) + " of " + total + "</span>" +
          '<span class="pill" style="background:' + esc(ctx.tagBg) + ";color:" + esc(ctx.tagFg) + '">' + esc(ctx.tag) + "</span>" +
        "</p>" +
        '<h2 class="exam-question" id="exam-q-title" tabindex="-1">' + rich(q.question) + "</h2>" +
        '<div class="exam-options" role="radiogroup" aria-labelledby="exam-q-title">' + optionsHtml + "</div>" +
        '<div class="exam-card-foot">' +
          '<span class="exam-foot-note">Select one answer. You can change it until you submit the exam.</span>' +
          '<div class="exam-foot-actions">' +
            '<button type="button" class="btn btn-ghost btn-sm" data-exam-prev' + (s.index === 0 ? " disabled" : "") + ">" + icon("arrow-left", "icon-sm") + "Previous</button>" +
            (isLast
              ? '<button type="button" class="btn btn-accent" data-exam-submit>Submit exam' + icon("check", "icon-sm") + "</button>"
              : '<button type="button" class="btn btn-primary" data-exam-next>Next question' + icon("arrow-right", "icon-sm") + "</button>") +
          "</div>" +
        "</div>" +
        "</section>";
    }

    function paintMeta() {
      var answered = 0;
      s.answers.forEach(function (a) { if (a !== null) answered += 1; });
      var pct = percent(answered, total);
      if (pos) pos.innerHTML = "Question <strong>" + (s.index + 1) + "</strong> of <strong>" + total + "</strong>";
      if (progressEl) {
        progressEl.setAttribute("aria-valuenow", String(answered));
        progressEl.setAttribute("aria-valuetext", answered + " of " + total + " questions answered");
        var bar = progressEl.firstElementChild;
        if (bar) bar.style.width = pct + "%";
      }
      if (nav) {
        var buttons = exam.questions.map(function (q, i) {
          var isCurrent = i === s.index;
          var isAnswered = s.answers[i] !== null;
          var cls = "exam-nav-btn" + (isCurrent ? " is-current" : "") + (isAnswered ? " is-answered" : "");
          return '<button type="button" class="' + cls + '" data-exam-jump="' + i + '" aria-label="Question ' + (i + 1) + (isAnswered ? ", answered" : ", not answered") + '"' + (isCurrent ? ' aria-current="true"' : "") + ">" + (i + 1) + "</button>";
        }).join("");
        nav.innerHTML = '<span class="exam-nav-label">Jump to a question · ' + answered + " of " + total + " answered</span>" + buttons;
      }
      if (timerEl) {
        var left = s.deadline - Date.now();
        timerEl.textContent = formatClock(left) + " left";
        timerEl.className = "pill" + (left <= 60000 ? " pill-warn" : "");
      }
    }

    function goTo(index) {
      if (index < 0 || index >= total || index === s.index) return;
      s.index = index;
      if (warningHost) warningHost.innerHTML = "";
      paintCard();
      paintMeta();
      var y = runner.getBoundingClientRect().top + window.scrollY - topbar.offsetHeight - 16;
      window.scrollTo(0, Math.max(0, y));
      var heading = document.getElementById("exam-q-title");
      if (heading) heading.focus({ preventScroll: true });
    }

    function unansweredIndexes() {
      var list = [];
      s.answers.forEach(function (a, i) { if (a === null) list.push(i); });
      return list;
    }

    function showWarning() {
      if (!warningHost) return;
      var missing = unansweredIndexes();
      if (!missing.length) { warningHost.innerHTML = ""; return; }
      var list = missing.map(function (i) { return i + 1; }).join(", ");
      warningHost.innerHTML = '<div class="exam-warning" role="alert">' +
        "<strong>" + plural(missing.length, "question") + " still unanswered</strong>" +
        "Question" + (missing.length > 1 ? "s " : " ") + list + (missing.length > 1 ? " have" : " has") + " no answer yet, and unanswered questions score zero. Go back to finish them, or submit anyway." +
        '<div class="exam-warning-actions">' +
          '<button type="button" class="btn btn-accent btn-sm" data-exam-force>Submit anyway</button>' +
          '<button type="button" class="btn btn-ghost btn-sm" data-exam-dismiss>Keep working</button>' +
        "</div>" +
        "</div>";
      var force = warningHost.querySelector("[data-exam-force]");
      if (force) force.focus({ preventScroll: true });
      announce(plural(missing.length, "question") + " still unanswered.");
    }

    function requestSubmit() {
      if (unansweredIndexes().length) { showWarning(); return; }
      submitExam(false);
    }

    function submitExam(auto) {
      if (!examSession || examSession !== s || s.submitted) return;
      s.submitted = true;
      window.clearInterval(timerId);
      var result = scoreExam(exam, s.answers);
      result.auto = !!auto;
      var id = examIdOf(info);
      var prev = state.exams[id] || { best: 0, attempts: 0, passed: false };
      var rec = {
        best: Math.max(Number(prev.best) || 0, result.score),
        last: result.score,
        attempts: (Number(prev.attempts) || 0) + 1,
        passed: !!(prev.passed || result.passed),
        lastAnswers: result.answers,
        updatedAt: Date.now()
      };
      state.exams[id] = rec;
      saveState();
      examSession = null;
      renderExamResult(info, result, rec);
    }

    function tick() {
      if (!examSession || examSession !== s) return;
      var left = s.deadline - Date.now();
      if (left <= 0) {
        submitExam(true);
        return;
      }
      if (timerEl) {
        timerEl.textContent = formatClock(left) + " left";
        timerEl.className = "pill" + (left <= 60000 ? " pill-warn" : "");
      }
    }

    runner.addEventListener("change", function (e) {
      var input = e.target;
      if (!input || input.name !== "exam-q") return;
      var value = Number(input.value);
      if (isNaN(value)) return;
      s.answers[s.index] = value;
      var opts = host.querySelectorAll(".exam-opt");
      Array.prototype.forEach.call(opts, function (opt) {
        opt.classList.toggle("is-selected", opt.getAttribute("data-exam-opt") === String(value));
      });
      if (warningHost) warningHost.innerHTML = "";
      paintMeta();
    });

    runner.addEventListener("click", function (e) {
      var target = e.target && e.target.closest ? e.target : null;
      if (!target) return;
      var jump = target.closest("[data-exam-jump]");
      if (jump) { goTo(Number(jump.getAttribute("data-exam-jump"))); return; }
      if (target.closest("[data-exam-prev]")) { goTo(s.index - 1); return; }
      if (target.closest("[data-exam-next]")) { goTo(s.index + 1); return; }
      if (target.closest("[data-exam-submit]")) { requestSubmit(); return; }
      if (target.closest("[data-exam-force]")) { submitExam(false); return; }
      if (target.closest("[data-exam-dismiss]")) {
        if (warningHost) warningHost.innerHTML = "";
        var heading = document.getElementById("exam-q-title");
        if (heading) heading.focus({ preventScroll: true });
      }
    });

    var timerId = window.setInterval(tick, 250);
    addCleanup(function () { window.clearInterval(timerId); });

    paintCard();
    paintMeta();
  }

  /* ------------------------------------------------------------------------
     Exam result and answer review
     ------------------------------------------------------------------------ */

  function renderExamResult(info, result, rec) {
    var exam = info.exam;
    var examId = examIdOf(info);
    if (!rec) rec = examRec(examId) || { best: result.score, attempts: 1, passed: result.passed };
    var passed = !!result.passed;
    var total = result.total;
    var score = clampPercent(result.score);
    var radius = 60;
    var circumference = 2 * Math.PI * radius;
    var dash = (circumference * score / 100).toFixed(1);

    /* How many more correct answers would have been needed to pass? */
    var neededCorrect = 0;
    while (neededCorrect <= total && Math.round((neededCorrect / total) * 100) < exam.passMark) neededCorrect += 1;
    var shortBy = Math.max(0, neededCorrect - result.correct);

    var kicker = info.isFinal ? "Final exam result" : "Course exam result";
    var headline, copy;
    if (passed) {
      headline = info.isFinal ? "You passed the final exam!" : "You passed!";
      copy = "You scored " + score + "%, at or above the " + exam.passMark + "% pass mark." +
        (info.isFinal
          ? (certEligible()
              ? " That completes every course exam and the final — your Certificate of Completion is unlocked and ready to print."
              : " Your final exam is done. Finish any remaining lessons and course exams to unlock your Certificate of Completion.")
          : " Well done. You can retake the exam whenever you like; your best score is kept.");
    } else {
      headline = "Not passed yet";
      copy = "You scored " + score + "%. You need " + exam.passMark + "% or more — " +
        (shortBy > 0 ? plural(shortBy, "more correct answer") : "one more correct answer") +
        " would have done it. Read the explanations below, revisit the lessons and try again when you are ready.";
    }
    if (result.auto) copy += " Time ran out, so your answers were submitted automatically.";

    var ringHtml = '<div class="score-ring" role="img" aria-label="Score ' + score + ' percent' + (passed ? ", passed" : ", not passed") + '">' +
      '<svg viewBox="0 0 148 148" aria-hidden="true" focusable="false">' +
        '<circle class="ring-track" cx="74" cy="74" r="' + radius + '"></circle>' +
        '<circle class="ring-value" cx="74" cy="74" r="' + radius + '" stroke-dasharray="' + circumference.toFixed(1) + '" stroke-dashoffset="' + (circumference - circumference * score / 100).toFixed(1) + '"></circle>' +
      "</svg>" +
      '<div class="score-ring-copy"><strong>' + score + '%</strong><span>' + (passed ? "Passed" : "Try again") + "</span></div>" +
      "</div>";

    var nextHtml = "";
    if (passed) {
      if (info.isFinal) {
        nextHtml = certEligible()
          ? '<a class="btn btn-accent" href="#/certificate">' + icon("award", "icon-sm") + "Open your certificate</a>"
          : '<a class="btn btn-accent" href="#/certificate">See certificate progress' + icon("arrow-right", "icon-sm") + "</a>";
      } else {
        var next = firstIncompletePathTask();
        if (next) nextHtml = '<a class="btn btn-accent" href="' + pathTaskHref(next.task) + '">Next on your path: ' + esc(pathTaskTitle(next.task)) + icon("arrow-right", "icon-sm") + "</a>";
        else nextHtml = '<a class="btn btn-accent" href="#/certificate">See certificate progress</a>';
      }
    }

    var actionsHtml = '<div class="result-actions">' +
      nextHtml +
      '<button type="button" class="btn btn-primary" id="exam-review-jump">Review answers</button>' +
      '<button type="button" class="btn btn-ghost" id="exam-retake">' + (passed ? "Retake exam" : "Try again") + "</button>" +
      '<a class="btn btn-ghost" href="' + esc(info.backHref) + '">' + esc(info.backLabel) + "</a>" +
      "</div>";

    var groups = examBreakdown(info, exam, result.answers);
    var breakdownHtml = '<section class="breakdown" aria-labelledby="breakdown-title">' +
      '<h2 id="breakdown-title">' + (info.isFinal ? "Results by course" : "Results by lesson") + "</h2>" +
      '<div class="breakdown-grid">' +
        groups.map(function (group) {
          var gp = percent(group.correct, group.total);
          return '<div class="breakdown-item">' +
            '<div class="breakdown-item-top"><strong>' + esc(group.label) + "</strong><span>" + group.correct + "/" + group.total + "</span></div>" +
            '<div class="bar"><span style="width:' + gp + '%"></span></div>' +
            "</div>";
        }).join("") +
      "</div>" +
      "</section>";

    var reviewHtml = '<section id="exam-review" aria-labelledby="review-title" tabindex="-1" style="margin-top:28px">' +
      '<div class="review-head"><h2 id="review-title">Review every question</h2><span>' + result.correct + " correct · " + (total - result.correct) + " to review</span></div>" +
      '<div class="review-list">' +
        exam.questions.map(function (q, i) {
          var ctx = examQuestionContext(info, exam, q, i);
          var picked = result.answers[i];
          var ok = picked === q.answer;
          var yours = typeof picked === "number" && q.options[picked] != null ? letter(picked) + ". " + q.options[picked] : "No answer";
          var right = letter(q.answer) + ". " + q.options[q.answer];
          return '<article class="review-item' + (ok ? "" : " is-wrong") + '">' +
            '<div class="review-top">' +
              '<span class="review-mark">' + icon(ok ? "check" : "close") + "</span>" +
              '<p class="review-q">' + (i + 1) + ". " + rich(q.question) + "</p>" +
              '<span class="review-tag" style="background:' + esc(ctx.tagBg) + ";color:" + esc(ctx.tagFg) + '">' + esc(ctx.tag) + "</span>" +
            "</div>" +
            '<div class="review-answers">' +
              '<div><span class="ans-label">Your answer</span><span class="' + (ok ? "ans-right" : "ans-wrong") + '">' + rich(yours) + "</span></div>" +
              (ok ? "" : '<div><span class="ans-label">Correct answer</span><span class="ans-right">' + rich(right) + "</span></div>") +
            "</div>" +
            '<p class="review-explain"><strong>Why:</strong> ' + rich(q.explain) + "</p>" +
            '<a class="review-lesson" href="' + ctx.lessonHref + '">' + icon("book", "icon-sm") + "Review lesson: " + esc(ctx.lessonTitle) + "</a>" +
            "</article>";
        }).join("") +
      "</div>" +
      "</section>";

    var html = '<div class="exam-page" style="--accent:' + esc(info.accent) + ";--tint:" + esc(info.tint) + '">' +
      '<div class="result-card">' +
        '<div class="result-head">' +
          '<div class="result-copy">' +
            '<p class="eyebrow"><span class="dot"></span>' + kicker + (result.auto ? " · time expired" : "") + "</p>" +
            "<h1>" + esc(headline) + "</h1>" +
            "<p>" + esc(copy) + "</p>" +
          "</div>" +
          ringHtml +
        "</div>" +
        '<div class="result-summary">' +
          '<div class="result-stat"><strong>' + result.correct + " / " + total + "</strong><span>Correct answers</span></div>" +
          '<div class="result-stat"><strong>' + score + "%</strong><span>Your score</span></div>" +
          '<div class="result-stat"><strong>' + exam.passMark + "%</strong><span>Pass mark</span></div>" +
          '<div class="result-stat"><strong>' + clampPercent(rec.best) + "%</strong><span>Best score</span></div>" +
        "</div>" +
        actionsHtml +
        breakdownHtml +
      "</div>" +
      reviewHtml +
      "</div>";

    setPage(html, {
      title: exam.title + " result",
      announce: "Exam result: " + score + " percent. " + (passed ? "Passed." : "Not passed yet."),
      focusSelector: ".result-card h1"
    });

    var reviewJump = document.getElementById("exam-review-jump");
    if (reviewJump) {
      reviewJump.addEventListener("click", function () {
        var review = document.getElementById("exam-review");
        if (!review) return;
        var y = review.getBoundingClientRect().top + window.scrollY - topbar.offsetHeight - 16;
        window.scrollTo(0, Math.max(0, y));
        review.focus({ preventScroll: true });
        announce("Review of every question.");
      });
    }
    var retake = document.getElementById("exam-retake");
    if (retake) retake.addEventListener("click", function () { startExam(info); });
  }

  /* ------------------------------------------------------------------------
     Shell events and boot
     ------------------------------------------------------------------------ */

  function initShell() {
    window.addEventListener("hashchange", handleRoute);

    sidebar.addEventListener("click", function (e) {
      var target = e.target && e.target.closest ? e.target : null;
      if (!target) return;
      if (target.closest("#reset-progress")) { openResetDialog(); return; }
      if (target.closest("#sidebar-close")) { closeSidebar(true); return; }
      /* Close the mobile drawer when a link is chosen, even if it points to
         the page that is already open (no hashchange would fire). */
      if (target.closest("a") && sidebarIsOpen()) closeSidebar(false);
    });

    if (backdrop) {
      backdrop.addEventListener("click", function () { closeSidebar(true); });
    }

    topbar.addEventListener("click", function (e) {
      var btn = e.target && e.target.closest ? e.target.closest("#menu-btn") : null;
      if (!btn) return;
      if (sidebarIsOpen()) closeSidebar(true); else openSidebar();
    });

    document.addEventListener("keydown", function (e) {
      if ((e.key === "Escape" || e.key === "Esc") && sidebarIsOpen()) {
        closeSidebar(true);
      }
    });

    window.addEventListener("resize", function () {
      if (sidebarIsOpen() && window.innerWidth > 1023) closeSidebar(false);
    });

    app.addEventListener("click", function (e) {
      var target = e.target && e.target.closest ? e.target : null;
      if (!target) return;
      var quizBtn = target.closest("[data-quiz-id]");
      if (quizBtn) handleQuizClick(quizBtn);
    });

    var skip = document.getElementById("skip-link");
    if (skip) {
      skip.addEventListener("click", function (e) {
        e.preventDefault();
        if (sidebarIsOpen()) closeSidebar(false);
        app.focus({ preventScroll: true });
        app.scrollIntoView({ block: "start" });
      });
    }

    if (resetDialog) {
      resetDialog.addEventListener("cancel", function () {
        window.setTimeout(function () { document.body.classList.remove("modal-open"); }, 0);
      });
      resetDialog.addEventListener("close", function () {
        document.body.classList.remove("modal-open");
      });
      resetDialog.addEventListener("click", function (e) {
        if (e.target === resetDialog) closeResetDialog();
      });
      var cancel = document.getElementById("reset-cancel");
      var confirm = document.getElementById("reset-confirm");
      if (cancel) {
        cancel.addEventListener("click", function () {
          closeResetDialog();
          var trigger = document.getElementById("reset-progress");
          if (trigger) trigger.focus({ preventScroll: true });
        });
      }
      if (confirm) confirm.addEventListener("click", confirmReset);
    }
  }

  initShell();
  handleRoute();
})();
