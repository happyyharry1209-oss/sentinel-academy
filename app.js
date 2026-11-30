(()=>{
  "use strict";

  const iconPaths = {
    dashboard: '<rect x="3.5" y="3.5" width="7" height="7" rx="1"/><rect x="13.5" y="3.5" width="7" height="7" rx="1"/><rect x="3.5" y="13.5" width="7" height="7" rx="1"/><rect x="13.5" y="13.5" width="7" height="7" rx="1"/>',
    book: '<path d="M12 6.5c-2.5-2-5.8-2.5-9-1.6v13.8c3.2-.9 6.5-.4 9 1.6 2.5-2 5.8-2.5 9-1.6V4.9c-3.2-.9-6.5-.4-9 1.6Zm0 0v13.8"/>',
    flag: '<path d="M5 21V4m0 1c5-4 9 4 14 0v10c-5 4-9-4-14 0"/>',
    chart: '<path d="M3 3v17h18M8 16v-4m5 4V8m5 8V5"/>',
    globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3.3 12h17.4"/>',
    user: '<circle cx="12" cy="8" r="3.1"/><path d="M5 20v-1a7 5 0 0 1 14 0v1"/>',
    chevron: '<path d="m6 9 6 6 6-6"/>',
    chevronRight: '<path d="m9 6 6 6-6 6"/>',
    shield: '<path d="M12 3 4 6.5v5c0 4.7 3.2 7.7 8 9.5 4.8-1.8 8-4.8 8-9.5v-5L12 3Z"/><path d="m9 12 2 2 4-4"/>',
    key: '<circle cx="8" cy="15.5" r="4.3"/><path d="m11 12.5 8-8 2 2-1.6 1.6 1.4 1.4-2.1 2.1-1.4-1.4-4.2 4.2"/>',
    activity: '<path d="M3 12h4.5l2.5-6 3.2 12 2.5-6H21"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    trophy: '<path d="M8 4h8v6a4 4 0 0 1-8 0V4Zm0 2H4v2a4 4 0 0 0 4 4m8-6h4v2a4 4 0 0 1-4 4m-4 2v5m-4 1h8"/>',
    star: '<path d="m12 3 2.7 5.7 6.3.8-4.6 4.4 1.2 6.2-5.6-3.1-5.6 3.1 1.2-6.2L3 9.5l6.3-.8L12 3Z"/>',
    spark: '<path d="M12 2.8c.8 5.9 3.3 8.4 9.2 9.2-5.9.8-8.4 3.3-9.2 9.2-.8-5.9-3.3-8.4-9.2-9.2 5.9-.8 8.4-3.3 9.2-9.2Z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
    fingerprint: '<path d="M5 10a7 7 0 0 1 14-.5M4 13v2m3-3v2c0 2-.4 3.5-1.2 4.7M10 19c.6-1.1 1-3.2 1-6a1 1 0 0 1 2 0c0 3.4-.5 5.9-1.5 8m5.5-3c.4-1.7.5-3.3.5-5a5.5 5.5 0 0 0-5.5-5.5"/><path d="M20 13a16 16 0 0 1-.5 4"/>',
    archive: '<path d="M5 8v12h14V8M3 4h18v4H3zm6 8h6"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    search: '<circle cx="10.5" cy="10.5" r="5.8"/><path d="m15 15 5 5"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>'
  };

  const pages = { dashboard: "dashboard", paths: "book", courses: "search", challenges: "flag", cylab: "globe", progress: "chart" };
  const cylabResources = [
    { title: "cylabPaths", description: "cylabPathsDesc", icon: "book", color: "violet", url: "https://learn.cylabacademy.org/learning-paths" },
    { title: "cylabLibrary", description: "cylabLibraryDesc", icon: "flag", color: "teal", url: "https://learn.cylabacademy.org/library" },
    { title: "cylabGuide", description: "cylabGuideDesc", icon: "shield", color: "blue", url: "https://www.cylabacademy.org/learners.html" },
    { title: "cylabAI", description: "cylabAIDesc", icon: "spark", color: "gold", url: "https://www.cylab.cmu.edu/news/2026/07/17-ai-learning-pathway.html" }
  ];
  const cylabLibrary = cylabResources[1];
  const pathById = new Map(LEARNING_PATHS.map(path => [path.id, path]));
  const challengeById = new Map(DEFENSIVE_CHALLENGES.map(challenge => [challenge.id, challenge]));
  const challengeTopics = new Set(DEFENSIVE_CHALLENGES.map(challenge => challenge.topic));
  const challengeLevels = ["beginner", "intermediate", "advanced"];
  const challengesPerPage = 12;
  const lessonById = new Map(LEARNING_PATHS.flatMap(path => path.lessons.map(lesson => [lesson.id, lesson])));
  const featuredChallenges = ["phishing", "web-session-review", "forensics-session-evidence"].map(id => challengeById.get(id));
  const labWorkspaces = new Map();
  const main = document.querySelector("#main");
  const language = document.querySelector("#language");
  const navigation = document.querySelector("#navigation");
  const sidebar = document.querySelector("#sidebar");
  const mobileMenu = document.querySelector("#mobile-menu");
  const detail = document.querySelector("#detail");
  const storageKey = "sentinel-academy-v1";

  let state = readState();
  let activeDetail = null;
  let page = selectedPage();
  let challengeFilters = readChallengeFilters();
  let opener = null;
  const workshops = createWorkshopView({ main, language: () => state.language, escapeHtml, number, icon, tile, progressBar });

  function readState() {
    try {
      const value = JSON.parse(localStorage.getItem(storageKey)) ?? {};
      return {
        language: Object.hasOwn(LANGUAGE_NAMES, value.language) ? value.language : "zh-Hant",
        history: Array.isArray(value.history) ? value.history.filter(id => lessonById.has(id) || challengeById.has(id)) : [],
        labs: Array.isArray(value.labs) ? value.labs.filter(id => challengeById.has(id)) : [],
        current: pathById.has(value.current) ? value.current : null
      };
    } catch {
      return { language: "zh-Hant", history: [], labs: [], current: null };
    }
  }

  function storeState() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
    } catch {
      // The site remains usable while this tab is open if storage is blocked.
    }
  }

  function translate(key, values = {}) {
    const message = MESSAGES[state.language][key] ?? LAB_MESSAGES[state.language][key] ?? WORKSHOP_TEXT[state.language][key];
    return message.replace(/\{(\w+)\}/g, (_, name) => values[name]);
  }

  function content(item) {
    return item.text[state.language];
  }

  function number(value) {
    return new Intl.NumberFormat(state.language).format(value);
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  }

  function icon(name) {
    return `<svg class="glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name]}</svg>`;
  }

  function tile(name, color) {
    return `<span class="tile ${color}" aria-hidden="true">${icon(name)}</span>`;
  }

  function selectedPage() {
    const route = location.hash.slice(1).split("?")[0];
    return Object.hasOwn(pages, route) ? route : "dashboard";
  }

  function readChallengeFilters() {
    const params = new URLSearchParams(page === "challenges" ? location.hash.split("?")[1] : "");
    const topic = params.get("topic");
    const level = params.get("level");
    return {
      topic: challengeTopics.has(topic) ? topic : "",
      level: challengeLevels.includes(level) ? level : "",
      q: (params.get("q") ?? "").slice(0, 160),
      p: Math.max(1, Number.parseInt(params.get("p"), 10) || 1)
    };
  }

  function isDone(id) {
    return state.history.includes(id);
  }

  function complete(id, lab = false) {
    if (lab ? state.labs.includes(id) : isDone(id)) return;
    const persisted = readState();
    state.history = [...new Set([id, ...state.history, ...persisted.history])];
    state.labs = [...new Set([...state.labs, ...persisted.labs, ...(lab ? [id] : [])])];
    storeState();
  }

  function currentLesson(path) {
    const firstIncomplete = path.lessons.findIndex(lesson => !isDone(lesson.id));
    return firstIncomplete < 0 ? 0 : firstIncomplete;
  }

  function heading(title, description, values) {
    return `<div class="page-heading"><h1>${translate(title)}</h1><p>${translate(description, values)}</p></div>`;
  }

  function section(title, description, href, link) {
    return `<div class="section-heading"><div><h2>${translate(title)}</h2><p>${translate(description)}</p></div><a class="text-link" href="#${href}">${translate(link)}</a></div>`;
  }

  function cylabLink(resource, label) {
    const text = translate(label);
    const accessibleName = label === resource.title ? text : `${text} · ${translate(resource.title)}`;
    return `<a class="button" href="${resource.url}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(accessibleName)}">${icon("globe")}${text}</a>`;
  }

  function cylab() {
    return `${heading("cylab", "cylabIntro")}
      <div class="card-grid resource-grid">${cylabResources.map(resource => `
        <article class="challenge-card resource-card">
          ${tile(resource.icon, resource.color)}
          <h2>${translate(resource.title)}</h2>
          <p>${translate(resource.description)}</p>
          ${cylabLink(resource, "cylabOpen")}
        </article>`).join("")}</div>
      <p class="resource-note">${translate("cylabNote")}</p>`;
  }

  function progressBar(done, total) {
    const info = translate("pathCompletion", { done: number(done), total: number(total) });
    return `<div class="bar" role="progressbar" aria-label="${translate("courseProgress")}" aria-valuenow="${done}" aria-valuemin="0" aria-valuemax="${total}" aria-valuetext="${info}"><span style="width:${done / total * 100}%"></span></div>`;
  }

  function stats() {
    const history = new Set(state.history);
    const lessonCount = [...lessonById.keys()].filter(id => history.has(id)).length;
    const solved = DEFENSIVE_CHALLENGES.filter(item => history.has(item.id));
    const points = solved.reduce((sum, item) => sum + item.score, 0);
    const cells = [
      { label: "completedCourses", value: workshops.completionList().length, icon: "book", color: "violet" },
      { label: "lessonsDone", value: lessonCount, icon: "check", color: "blue" },
      { label: "challengesDone", value: solved.length, icon: "flag", color: "teal" },
      { label: "points", value: points, icon: "trophy", color: "gold" }
    ];
    return `<div class="stats study-stats">${cells.map(cell => `<div class="stat">${tile(cell.icon, cell.color)}<dl><dt>${workshops.text(cell.label)}</dt><dd>${number(cell.value)}</dd></dl></div>`).join("")}</div>`;
  }

  function pathCard(path) {
    const { title, description } = content(path);
    const done = path.lessons.filter(lesson => isDone(lesson.id)).length;
    const label = done === 0 ? "explore" : done === path.lessons.length ? "review" : "resume";
    return `<article class="path-card">
      <div class="card-art ${path.color}">${tile(path.icon, path.color)}${icon(path.icon)}</div>
      <div class="card-body">
        <span class="category">${translate(path.level)}</span>
        <h3>${escapeHtml(title)}</h3>
        <p>${escapeHtml(description)}</p>
        <div class="card-meta">
          <span>${icon("book")}${translate("lessons", { n: number(path.lessons.length) })}</span>
          <span>${icon("clock")}${translate("minutes", { n: number(path.minutes) })}</span>
        </div>
        ${progressBar(done, path.lessons.length)}
        <button type="button" class="button" data-path="${path.id}">${translate(label)}</button>
        ${relatedExercises(path)}
      </div>
    </article>`;
  }

  function challengeCard(challenge) {
    const lab = ACADEMY_LABS[challenge.id];
    const title = challengeTitle(challenge);
    const done = state.labs.includes(challenge.id);
    return `<article class="challenge-card">
      <div class="challenge-top">
        ${tile(challenge.icon, challenge.color)}
        <span class="badge ${done ? "teal" : challenge.level === "beginner" ? "violet" : "gold"}">${translate(done ? "labComplete" : challenge.level)}</span>
      </div>
      <span class="category">${translate(challenge.topic)}</span>
      <h3>${escapeHtml(title)}</h3>
      <p>${escapeHtml(lab.goal[state.language])}</p>
      <div class="card-meta"><span>${icon("star")}+${number(challenge.score)}</span></div>
      <button type="button" class="button" data-challenge="${challenge.id}">${translate(done ? "review" : "labOpen")}</button>
    </article>`;
  }

  function challengeTitle(challenge) {
    return ACADEMY_LABS[challenge.id].title?.[state.language] ?? content(challenge).title;
  }

  function dashboard() {
    const resume = workshops.resume();
    const shortPath = pathById.get(state.current);
    const resumeAction = resume
      ? `<a class="button primary" href="${workshops.route("courses", { course: resume.id, track: resume.track, from: "paths" })}">${icon("book")}${translate("resume")}</a>`
      : shortPath?.lessons.some(lesson => !isDone(lesson.id))
        ? `<button type="button" class="button primary" data-path="${shortPath.id}">${icon("book")}${translate("resume")}</button>`
        : `<a class="button primary" href="#paths">${icon("book")}${translate("start")}</a>`;
    return `<div class="page-heading"><h1>${translate("dashboard")}</h1><p>${workshops.text("overviewIntro")}</p></div>
      <section class="hero">
        <div class="hero-content">
          ${resume ? "" : `<span class="hero-eyebrow">${icon("spark")}${translate("heroLabel")}</span>`}
          ${resume ? `<h2 class="hero-course-title">${escapeHtml(workshops.courseTitle(resume))}</h2>` : `<h2>${translate("heroOne")}<span>${translate("heroTwo")}</span></h2><p>${translate("heroCopy")}</p>`}
          ${resumeAction}
        </div>
      </section>
      ${stats()}
      <section class="section">
        <div class="section-heading"><div><h2>${workshops.text("trackHeading")}</h2></div><a class="text-link" href="#paths">${translate("allPaths")}</a></div>
        ${workshops.trackGrid(true)}
      </section>
      <section class="section">
        ${section("challengeHeading", "challengeCaption", "challenges", "allChallenges")}
        <div class="card-grid">${featuredChallenges.map(challengeCard).join("")}</div>
      </section>
      <section class="resource-banner">
        ${tile("globe", "violet")}
        <div><h2>${translate("cylab")}</h2><p>${translate("cylabShort")}</p></div>
        <a class="button" href="#cylab">${translate("cylabBrowse")}</a>
      </section>`;
  }

  function paths() {
    const track = workshops.pathDetail();
    if (track) return track;
    return `<div class="page-heading"><h1>${translate("paths")}</h1><p>${workshops.text("tracksIntro")}</p></div>
      ${workshops.trackGrid()}
      <details class="foundation-readings"><summary>${workshops.text("foundation")}</summary>
        <p>${workshops.text("foundationIntro")}</p>
        <div class="card-grid">${LEARNING_PATHS.map(pathCard).join("")}</div>
      </details>`;
  }

  function relatedExercises(path) {
    const text = translate("relatedExercises");
    const name = `${text} · ${content(path).title}`;
    return `<a class="text-link practice-link" href="#challenges?topic=${encodeURIComponent(path.id)}" aria-label="${escapeHtml(name)}">${text}</a>`;
  }

  function challenges() {
    const { q, topic, level } = challengeFilters;
    return `<section class="study-heading teal">${tile("flag", "teal")}<div>
        <h1>${translate("challenges")}</h1><p>${translate("labIntro")}</p>
        <div class="study-meta"><span>${translate("practiceTotal", { n: number(DEFENSIVE_CHALLENGES.length) })}</span>
          <span>${translate("practiceTopics", { n: number(challengeTopics.size) })}</span></div>
      </div></section>
      <div class="filters">
        <label class="search-box">${icon("search")}<input type="search" id="search" maxlength="160" aria-label="${translate("searchLabel")}" value="${escapeHtml(q)}" placeholder="${translate("search")}" autocomplete="off"></label>
        <label class="locale-control">
          <select class="filter-select" id="topic" aria-label="${translate("filterTopic")}">
            <option value="">${translate("allTopics")}</option>
            ${[...challengeTopics].map(id => `<option value="${id}"${topic === id ? " selected" : ""}>${translate(id)}</option>`).join("")}
          </select>
          <span class="select-arrow">${icon("chevron")}</span>
        </label>
        <label class="locale-control">
          <select class="filter-select" id="difficulty" aria-label="${translate("filter")}">
            <option value="">${translate("anyLevel")}</option>
            ${challengeLevels.map(value => `<option value="${value}"${level === value ? " selected" : ""}>${translate(value)}</option>`).join("")}
          </select>
          <span class="select-arrow">${icon("chevron")}</span>
        </label>
      </div>
      <p class="result-count" id="result-count" role="status"></p>
      <div id="results"></div>
      <div class="resource-entry practice-resources">${cylabLink(cylabLibrary, "cylabLibrary")}</div>`;
  }

  function searchTerm(value) {
    return value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLocaleLowerCase(state.language).trim();
  }

  function renderResults() {
    const results = document.querySelector("#results");
    const { q, level, topic, p } = challengeFilters;
    const term = searchTerm(q);
    const filtered = [...DEFENSIVE_CHALLENGES].reverse().filter(challenge => {
      if ((topic && topic !== challenge.topic) || (level && level !== challenge.level)) return false;
      const lab = ACADEMY_LABS[challenge.id];
      return searchTerm(`${challengeTitle(challenge)} ${translate(challenge.topic)} ${lab.goal[state.language]} ${lab.source}`).includes(term);
    });
    const totalPages = Math.ceil(filtered.length / challengesPerPage);
    const current = Math.min(p, Math.max(1, totalPages));
    const offset = (current - 1) * challengesPerPage;
    const subset = filtered.slice(offset, offset + challengesPerPage);
    const link = next => escapeHtml(workshops.route("challenges", { q, level, topic, p: next > 1 ? next : "" }));
    document.querySelector("#result-count").textContent = totalPages > 1
      ? translate("practiceShowing", { first: number(offset + 1), last: number(offset + subset.length), total: number(filtered.length) })
      : translate("resultCount", { n: number(filtered.length) });
    results.innerHTML = filtered.length
      ? `<div class="card-grid">${subset.map(challengeCard).join("")}</div>
        ${totalPages > 1 ? `<nav class="course-pagination" aria-label="${translate("challenges")}">
          ${current > 1 ? `<a class="button" href="${link(current - 1)}">${translate("previousPage")}</a>` : ""}
          <span>${translate("pageCount", { current: number(current), total: number(totalPages) })}</span>
          ${current < totalPages ? `<a class="button" href="${link(current + 1)}">${translate("nextPage")}</a>` : ""}
        </nav>` : ""}`
      : `<p role="status" class="empty">${translate("emptyResults")}</p>`;
  }

  function progress() {
    const entries = [...new Set(state.history)].map(id => {
      const lesson = lessonById.get(id);
      const title = lesson ? content(lesson).title : challengeTitle(challengeById.get(id));
      return `<li>${icon("check")}${escapeHtml(title)}</li>`;
    });
    const courses = workshops.completionList().map(course => `<li>${icon("check")}<a href="${workshops.route("courses", { course: course.id, track: course.track })}">${escapeHtml(workshops.courseTitle(course))}</a></li>`);
    const history = [...courses, ...entries];
    return `${heading("progress", "progressIntro")}
      ${stats()}
      <section class="section">
        <div class="section-heading"><h2>${translate("history")}</h2></div>
        ${history.length ? `<ul class="history-list">${history.join("")}</ul>` : `<p class="empty">${translate("noHistory")}</p>`}
      </section>
      <aside class="section detail-block"><p>${translate("localLong")}</p></aside>`;
  }

  const renderPage = { dashboard, paths, courses: workshops.view, challenges, cylab, progress };

  function pageLabel(name) {
    return name === "courses" ? workshops.text("catalog") : translate(name);
  }

  function render() {
    document.documentElement.lang = state.language;
    document.title = `${workshops.pageTitle(page) ?? pageLabel(page)} · Sentinel Academy`;
    document.querySelector('meta[name="description"]').content = translate("subtitle");
    document.querySelectorAll("[data-text]").forEach(node => {
      node.textContent = translate(node.dataset.text);
    });
    language.setAttribute("aria-label", translate("language"));
    language.value = state.language;
    mobileMenu.setAttribute("aria-label", translate("menu"));
    const avatar = document.querySelector(".avatar");
    avatar.setAttribute("aria-label", translate("progress"));
    avatar.title = translate("progress");
    navigation.setAttribute("aria-label", translate("navLabel"));
    navigation.innerHTML = `<p class="nav-caption">${translate("workspace")}</p>${Object.entries(pages).map(([name, glyph]) =>
      `<a class="nav-link" href="#${name}"${page === name ? ' aria-current="page"' : ""}>${icon(glyph)}${pageLabel(name)}</a>`
    ).join("")}`;
    document.querySelector("#breadcrumb").textContent = pageLabel(page);
    main.innerHTML = renderPage[page]();
    if (page === "challenges") renderResults();
    workshops.afterRender(page);
  }

  function closeMenu() {
    sidebar.classList.remove("open");
    mobileMenu.setAttribute("aria-expanded", "false");
  }

  function changeLanguage(code) {
    if (!Object.hasOwn(LANGUAGE_NAMES, code)) return;
    state.language = code;
    storeState();
    render();
  }

  function updatePage() {
    page = selectedPage();
    challengeFilters = readChallengeFilters();
    closeMenu();
    if (detail.open) detail.close();
    opener = null;
    render();
    window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
  }

  function dialogHeader(title, subtitle) {
    return `<header class="dialog-heading">
      <div><span class="category">${escapeHtml(subtitle)}</span><h2 id="detail-title" tabindex="-1">${escapeHtml(title)}</h2></div>
      <div class="detail-controls">
        <label class="locale-control">
          <span data-icon="globe">${icon("globe")}</span>
          <select id="detail-language" aria-label="${translate("language")}">${languageOptions()}</select>
          <span class="select-arrow">${icon("chevron")}</span>
        </label>
        <form method="dialog"><button class="icon-button" aria-label="${translate("close")}">${icon("close")}</button></form>
      </div>
    </header>`;
  }

  function pathDetail(path) {
    const { title, description } = content(path);
    const step = activeDetail.step;
    const lesson = path.lessons[step];
    const done = isDone(lesson.id);
    const { title: lessonTitle, body, practice } = content(lesson);
    const completeCount = path.lessons.filter(item => isDone(item.id)).length;
    return `${dialogHeader(title, translate(path.level))}
      <p>${escapeHtml(description)}</p>
      ${progressBar(completeCount, path.lessons.length)}
      <p class="category">${translate("pathCompletion", { done: number(completeCount), total: number(path.lessons.length) })}</p>
      <ol class="lesson-list">${path.lessons.map((item, index) =>
        `<li><button type="button" class="button" data-step="${index}"${index === step ? ' aria-current="step"' : ""}>${icon(isDone(item.id) ? "check" : "book")}${escapeHtml(content(item).title)}</button></li>`
      ).join("")}</ol>
      <div class="reading">
        <h3 id="lesson-title" tabindex="-1">${escapeHtml(lessonTitle)}</h3>
        <p>${escapeHtml(body)}</p>
        ${practice ? `<div class="lesson-practice"><h4>${translate("lessonPractice")}</h4><p>${escapeHtml(practice)}</p></div>` : ""}
        <div class="dialog-actions">
          ${done ? `<span class="badge teal">${translate("completed")}</span>` : `<button type="button" class="button primary" data-action="complete-lesson">${icon("check")}${translate("lessonComplete")}</button>`}
          ${done && step + 1 < path.lessons.length ? `<button type="button" class="button" data-step="${step + 1}">${translate("nextLesson")}</button>` : ""}
        </div>
        <p class="feedback success" role="status" tabindex="-1">${activeDetail.justSaved ? translate("saved") : ""}</p>
      </div>
      ${relatedExercises(path)}`;
  }

  function labInput(name, label, value) {
    return `<label class="lab-input" for="lab-${name}">${translate(label)}
      <input id="lab-${name}" name="${name}" data-lab-field value="${escapeHtml(value)}" maxlength="200" required autocomplete="off" spellcheck="false">
    </label>`;
  }

  function labFields(lab, work) {
    if (lab.mode === "workflow") {
      return `<label class="lab-input" for="lab-draft">${translate("script")}</label>
        <textarea id="lab-draft" name="draft" data-lab-field spellcheck="false" autocapitalize="off" maxlength="2000" rows="7">${escapeHtml(work.draft)}</textarea>`;
    }
    if (lab.mode === "editor") {
      return `<label class="lab-input" for="lab-draft">${translate("labEditor")} · <code>${escapeHtml(lab.filename)}</code></label>
        <textarea id="lab-draft" name="draft" data-lab-field spellcheck="false" maxlength="12000" rows="8" required>${escapeHtml(work.draft)}</textarea>`;
    }
    if (lab.mode === "restore") {
      return labInput("snapshot", "labSnapshot", work.snapshot) + labInput("path", "labPath", work.path);
    }
    const samples = Object.keys(lab.fileSamples).map(name => `
      <button type="button" class="button" data-lab-sample="${escapeHtml(name)}" aria-pressed="${!work.file && work.fileName === name}">${escapeHtml(name)}</button>`
    ).join("");
    return `${lab.mode === "signature" ? labInput("keyId", "labKeyId", work.keyId) : ""}
      <div class="lab-input"><span>${translate("labFile")}</span><div class="dialog-actions">${samples}</div></div>
      <label class="lab-input" for="lab-file">${translate("labChooseFile")}
        <input id="lab-file" type="file" aria-describedby="lab-local">
      </label>
      <p class="category" id="lab-local">${translate("labLocal")}</p>
      ${work.fileName ? `<p class="lab-selected"><code>${escapeHtml(work.fileName)}</code></p>` : ""}`;
  }

  function labResult(work) {
    const result = work.result;
    const feedback = result ? `<div class="feedback ${result.ok ? "success" : result.checks ? "retry" : ""}">
      ${result.notes.map(note => `<p>${result.line ? `${translate("line", { n: number(result.line) })} · ` : ""}${translate(note)}</p>`).join("")}
      ${result.digest ? `<code>${escapeHtml(result.digest)}</code>` : ""}
      ${result.output !== undefined ? `<figure class="challenge-evidence lab-output"><figcaption>${translate("output")}</figcaption><pre><code>${escapeHtml(result.output)}</code></pre></figure>` : ""}
      ${result.checks ? `<ul class="lab-checks">${result.checks.map(check => `
        <li class="${check.pass ? "passed" : "failed"}">${check.pass ? "✓" : "✕"} ${escapeHtml(check.label ?? translate(check.labelKey))}</li>`
      ).join("")}</ul>` : ""}
      ${result.artifact ? `<button type="button" class="button" data-action="lab-download">${translate("labDownload")} · ${escapeHtml(result.artifact.name)}</button>` : ""}
    </div>` : "";
    const trials = [...work.trials.values()].map(trial => `<li><strong>${escapeHtml(trial.name)}</strong><span>${translate(trial.note)}</span><code>${escapeHtml(trial.digest)}</code></li>`).join("");
    return `<div id="lab-result" role="status" tabindex="-1">${feedback}${trials ? `<ul class="lab-trials">${trials}</ul>` : ""}</div>`;
  }

  function challengeDetail(challenge) {
    const lab = ACADEMY_LABS[challenge.id];
    const { work, hint } = activeDetail;
    const workflow = lab.workflow;
    const action = { editor: "labValidate", hash: "labHash", signature: "labVerify", restore: "labRestore", workflow: "validate" }[lab.mode];
    const evidence = lab.workingFile ? `<div class="lab-evidence-tools">
      <div class="dialog-actions">
        <button type="button" class="button" data-action="lab-original">${translate("labDownloadOriginal")}</button>
        <button type="button" class="button" data-action="lab-copy"${work.pending ? " disabled" : ""}>${translate("labCopyHash")}</button>
      </div>
      ${work.evidence ? `<p class="lab-copy-result" tabindex="-1"><code>${escapeHtml(work.evidence.digest)}</code></p>
        <button type="button" class="button" data-action="lab-working">${translate("labDownload")} · ${escapeHtml(work.evidence.artifact.name)}</button>` : ""}
    </div>` : "";
    return `${dialogHeader(challengeTitle(challenge), `${translate(challenge.topic)} · ${translate(challenge.level)} · +${number(challenge.score)}`)}
      <p>${escapeHtml(lab.goal[state.language])}</p>
      ${state.labs.includes(challenge.id) ? `<span class="badge teal">${translate("labComplete")}</span>` : ""}
      ${workflow ? `<section class="lab-requirements"><h3>${translate("goal")}</h3>
        <ol>${workshops.objectives(workflow).map(step => `<li>${escapeHtml(step)}</li>`).join("")}</ol></section>` : ""}
      <div class="lab-workbench">
        <section class="lab-reference">
          <figure class="challenge-evidence"><figcaption>${translate(workflow ? "practiceSource" : "labSource")}</figcaption><pre><code>${escapeHtml(lab.source)}</code></pre></figure>
          ${evidence}
          ${workflow ? `<details class="lab-command-reference"${hint ? " open" : ""}><summary>${translate("reference")}</summary><pre><code>${escapeHtml(workshops.examples(workflow))}</code></pre></details>`
            : `<button type="button" class="button" data-action="hint" aria-expanded="${hint}" aria-controls="hint-text">${translate("hint")}</button>
          <p class="feedback" id="hint-text"${hint ? "" : " hidden"}>${escapeHtml(content(challenge).hint)}</p>`}
        </section>
        <div class="lab-work">
          <form id="lab-form">
            <fieldset${work.pending ? " disabled" : ""}>
              ${labFields(lab, work)}
              <div class="dialog-actions">
                <button type="submit" class="button primary">${translate(work.pending ? "labBusy" : action)}</button>
                ${workflow ? `<button type="button" class="button" data-action="lab-preview">${translate("run")}</button>` : ""}
                <button type="button" class="button" data-action="lab-reset">${translate("labReset")}</button>
              </div>
            </fieldset>
          </form>
          ${labResult(work)}
        </div>
      </div>`;
  }

  function renderDetail(focus) {
    const { type, id } = activeDetail;
    detail.classList.toggle("lab-dialog", type === "challenge");
    const body = type === "path" ? pathDetail(pathById.get(id)) : challengeDetail(challengeById.get(id));
    detail.innerHTML = `<div class="dialog-content">${body}</div>`;
    if (focus) detail.querySelector(focus)?.focus();
  }

  function openDetail(button) {
    const { path, challenge } = button.dataset;
    if (path) {
      activeDetail = { type: "path", id: path, step: currentLesson(pathById.get(path)), justSaved: false };
      state.current = path;
      storeState();
    } else {
      if (!labWorkspaces.has(challenge)) {
        labWorkspaces.set(challenge, ACADEMY_LAB_TOOLS.createWorkspace(ACADEMY_LABS[challenge]));
      }
      activeDetail = { type: "challenge", id: challenge, hint: false, work: labWorkspaces.get(challenge) };
    }
    const attribute = path ? "data-path" : "data-challenge";
    const selector = `[${attribute}="${path ?? challenge}"]`;
    opener = { selector, index: [...main.querySelectorAll(selector)].indexOf(button) };
    renderDetail();
    detail.showModal();
    detail.querySelector("#detail-title").focus();
  }

  function downloadLabArtifact(artifact) {
    const url = URL.createObjectURL(new Blob([artifact.data]));
    const link = document.createElement("a");
    link.href = url;
    link.download = artifact.name;
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function clearLabFeedback(work) {
    work.result = null;
    detail.querySelector("#lab-result > .feedback")?.remove();
  }

  async function runLab(attempt, { copyEvidence = false, validate = true } = {}) {
    const { id, work } = attempt;
    if (work.pending) return;
    const lab = ACADEMY_LABS[id];
    work.pending = true;
    work.result = null;
    renderDetail();
    try {
      if (copyEvidence) {
        work.evidence = await ACADEMY_LAB_TOOLS.prepareEvidence(lab.workingFile);
      } else {
        work.result = await ACADEMY_LAB_TOOLS.run(lab, work, validate);
        if (work.result.ok) {
          complete(id, true);
          render();
        }
      }
    } catch (error) {
      const key = error?.key;
      const known = lab.workflow && Object.hasOwn(WORKSHOP_TEXT[state.language], key);
      work.result = { notes: [known ? key : "labInvalid"], line: known ? error.line : null };
    } finally {
      work.pending = false;
      if (activeDetail?.work === work && detail.open) {
        renderDetail(copyEvidence && work.evidence ? ".lab-copy-result" : "#lab-result");
      }
    }
  }

  document.querySelectorAll("[data-icon]").forEach(node => {
    node.innerHTML = icon(node.dataset.icon);
  });
  function languageOptions() {
    return Object.entries(LANGUAGE_NAMES).map(([code, name]) =>
      `<option value="${code}" lang="${code}"${code === state.language ? " selected" : ""}>${escapeHtml(name)}</option>`
    ).join("");
  }

  language.innerHTML = languageOptions();
  language.addEventListener("change", () => changeLanguage(language.value));
  mobileMenu.addEventListener("click", () => {
    const open = sidebar.classList.toggle("open");
    mobileMenu.setAttribute("aria-expanded", String(open));
    if (open) navigation.querySelector('[aria-current="page"]')?.focus();
  });
  sidebar.addEventListener("keydown", event => {
    if (event.key !== "Escape" || !sidebar.classList.contains("open")) return;
    closeMenu();
    mobileMenu.focus();
  });
  navigation.addEventListener("click", event => {
    if (!event.target.closest('a[aria-current="page"]')) return;
    if (sidebar.classList.contains("open")) {
      closeMenu();
      main.focus({ preventScroll: true });
    }
  });
  document.querySelector(".skip").addEventListener("click", event => {
    event.preventDefault();
    main.focus();
  });
  window.addEventListener("hashchange", updatePage);
  main.addEventListener("click", event => {
    const button = event.target.closest("button[data-path], button[data-challenge]");
    if (button) openDetail(button);
  });
  main.addEventListener("input", event => {
    if (event.target.id !== "search") return;
    updateChallengeFilters({ q: event.target.value });
  });
  main.addEventListener("change", event => {
    if (event.target.id === "difficulty") {
      updateChallengeFilters({ level: event.target.value });
    } else if (event.target.id === "topic") {
      updateChallengeFilters({ topic: event.target.value });
    }
  });
  function updateChallengeFilters(changes) {
    challengeFilters = { ...challengeFilters, ...changes, p: 1 };
    history.replaceState(null, "", workshops.route("challenges", { ...challengeFilters, p: "" }));
    renderResults();
  }
  detail.setAttribute("aria-labelledby", "detail-title");
  detail.addEventListener("close", () => {
    activeDetail = null;
    if (opener) main.querySelectorAll(opener.selector)[opener.index]?.focus({ preventScroll: true });
    opener = null;
  });
  detail.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button || !activeDetail) return;
    if (button.dataset.step !== undefined) {
      activeDetail.step = Number(button.dataset.step);
      activeDetail.justSaved = false;
      renderDetail("#lesson-title");
    } else if (button.dataset.action === "complete-lesson") {
      const { id, step } = activeDetail;
      complete(pathById.get(id).lessons[step].id);
      activeDetail.justSaved = true;
      render();
      renderDetail(".feedback.success");
    } else if (button.dataset.action === "hint") {
      activeDetail.hint = !activeDetail.hint;
      button.setAttribute("aria-expanded", String(activeDetail.hint));
      detail.querySelector("#hint-text").hidden = !activeDetail.hint;
    } else if (activeDetail.type === "challenge") {
      const { id, work } = activeDetail;
      const lab = ACADEMY_LABS[id];
      const sample = button.dataset.labSample;
      switch (button.dataset.action) {
        case "lab-reset":
          if (work.pending) return;
          activeDetail.work = ACADEMY_LAB_TOOLS.createWorkspace(lab);
          labWorkspaces.set(id, activeDetail.work);
          renderDetail("#lab-form fieldset > :first-child input, #lab-draft, [data-lab-sample]");
          break;
        case "lab-copy":
          runLab(activeDetail, { copyEvidence: true });
          break;
        case "lab-preview":
          runLab(activeDetail, { validate: false });
          break;
        case "lab-original":
          downloadLabArtifact({ name: lab.workingFile.sourceName, data: lab.workingFile.data });
          break;
        case "lab-working":
          if (work.evidence) downloadLabArtifact(work.evidence.artifact);
          break;
        case "lab-download":
          if (work.result?.artifact) downloadLabArtifact(work.result.artifact);
          break;
        default:
          if (!sample || work.pending || !Object.hasOwn(lab.fileSamples ?? {}, sample)) return;
          work.file = null;
          work.fileName = sample;
          work.result = null;
          renderDetail('[data-lab-sample][aria-pressed="true"]');
      }
    }
  });
  detail.addEventListener("toggle", event => {
    if (activeDetail?.type === "challenge" && event.target.matches(".lab-command-reference")) {
      activeDetail.hint = event.target.open;
    }
  }, true);
  detail.addEventListener("input", event => {
    if (activeDetail?.type !== "challenge" || !event.target.matches("[data-lab-field]")) return;
    const { work } = activeDetail;
    work[event.target.name] = event.target.value;
    clearLabFeedback(work);
  });
  detail.addEventListener("change", event => {
    if (event.target.id === "detail-language") {
      changeLanguage(event.target.value);
      renderDetail("#detail-language");
      return;
    }
    if (activeDetail?.type !== "challenge" || event.target.id !== "lab-file") return;
    const file = event.target.files[0];
    if (!file) return;
    const { work } = activeDetail;
    work.file = file;
    work.fileName = file.name;
    work.result = null;
    renderDetail("#lab-file");
  });
  detail.addEventListener("submit", event => {
    if (event.target.id !== "lab-form" || activeDetail?.type !== "challenge") return;
    event.preventDefault();
    runLab(activeDetail);
  });

  render();
})();
