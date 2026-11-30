const createWorkshopView = ({main,language,escapeHtml:e,number,icon,tile,progressBar})=>{
  const tracks = new Map(WORKSHOP_CATALOG.map(track => [track.id, track]));
  const all = WORKSHOP_CATALOG.flatMap(track => track.courses.map(course => ({ ...course, track: track.id })));
  const byId = new Map(all.map(course => [course.id, course]));
  const levels = ["beginner", "intermediate", "advanced"];
  const topics = {
    workfiles: ["archive", "violet"], netops: ["globe", "blue"], "web-defense": ["shield", "violet"],
    iam: ["key", "gold"], forensics: ["fingerprint", "teal"], incident: ["activity", "blue"],
    crypto: ["key", "violet"], privacy: ["shield", "teal"], recovery: ["archive", "gold"], "ai-safety": ["spark", "violet"]
  };
  const practiceTopics = {
    workfiles: "fundamentals", netops: "network", "web-defense": "web", iam: "identity",
    forensics: "forensics", incident: "defense", crypto: "cryptography", privacy: "privacy",
    recovery: "recovery", "ai-safety": "aiSafety"
  };
  const progressKey = "sentinel-academy-workshops-v1";
  const pageSize = 12;
  const submissions = new Map();
  const pending = new Set();
  let fallback = { completed: [], drafts: {}, current: null };
  let storageBlocked = false;
  let activeCourse = null;

  function text(key, values = {}) {
    const id = language();
    return (WORKSHOP_TEXT[id][key] ?? MESSAGES[id][key]).replace(/\{(\w+)\}/g, (_, name) => values[name]);
  }

  function progress() {
    if (storageBlocked) return fallback;
    try {
      const data = JSON.parse(localStorage.getItem(progressKey));
      if (data && typeof data === "object") return {
        completed: Array.isArray(data.completed) ? data.completed.filter(id => byId.has(id)) : [],
        drafts: data.drafts && typeof data.drafts === "object" ? data.drafts : {},
        current: byId.has(data.current) ? data.current : null
      };
    } catch {
      // Use the current tab's state if storage is unavailable.
    }
    return fallback;
  }

  function updateProgress(update) {
    const old = progress();
    fallback = { ...old, ...update(old) };
    try { localStorage.setItem(progressKey, JSON.stringify(fallback)); } catch { storageBlocked = true; }
  }

  function params() {
    const start = location.hash.indexOf("?");
    return new URLSearchParams(start < 0 ? "" : location.hash.slice(start + 1));
  }

  function route(page, values = {}) {
    const query = new URLSearchParams(Object.entries(values).filter(([, value]) => value));
    return `#${page}${query.size ? `?${query}` : ""}`;
  }

  function catalogOptions(values = params()) {
    const page = Number.parseInt(values.get("p"), 10);
    return {
      track: tracks.has(values.get("track")) ? values.get("track") : "",
      level: levels.includes(values.get("level")) ? values.get("level") : "",
      q: (values.get("q") ?? "").slice(0, 160),
      p: Number.isSafeInteger(page) && page > 1 ? page : ""
    };
  }

  function normalize(value) {
    const lower = value.toLocaleLowerCase(language());
    return ["en", "es"].includes(language()) ? lower.normalize("NFD").replace(/\p{Diacritic}/gu, "") : lower;
  }

  function trackTitle(id) {
    return tracks.get(id).title[language()];
  }

  function courseTitle(course) {
    return course.title[language()];
  }

  function completionList() {
    return [...new Set(progress().completed)].reverse().map(id => byId.get(id));
  }

  function resume() {
    const state = progress();
    if (!state.current) return null;
    const course = byId.get(state.current);
    return state.completed.includes(course.id)
      ? all.find(item => item.track === course.track && !state.completed.includes(item.id)) ?? course
      : course;
  }

  function trackCard(track, completed) {
    const [glyph, color] = topics[track.id];
    const done = track.courses.filter(course => completed.has(course.id)).length;
    const path = route("paths", { track: track.id });
    return `<article class="path-card study-track">
      <div class="card-art ${color}">${tile(glyph, color)}${icon(glyph)}</div>
      <div class="card-body">
        <h3>${e(track.title[language()])}</h3><p>${e(track.intro[language()])}</p>
        <div class="card-meta"><span>${icon("book")}${text("total", { n: number(track.courses.length) })}</span>
          <span>${text("completed", { done: number(done), total: number(track.courses.length) })}</span></div>
        ${progressBar(done, track.courses.length)}
        <a class="button" href="${path}">${text("trackOpen")}</a>
      </div></article>`;
  }

  function trackGrid(featured = false) {
    const completed = new Set(progress().completed);
    const choices = featured ? ["workfiles", "forensics", "iam"].map(id => tracks.get(id)) : WORKSHOP_CATALOG;
    return `<div class="card-grid">${choices.map(track => trackCard(track, completed)).join("")}</div>`;
  }

  function pathDetail() {
    const track = tracks.get(params().get("track"));
    if (!track) return "";
    const completed = new Set(progress().completed);
    const count = track.courses.filter(course => completed.has(course.id)).length;
    const next = track.courses.find(course => !completed.has(course.id));
    const [glyph, color] = topics[track.id];
    const courseLink = id => route("courses", { course: id, track: track.id, from: "paths" });
    return `<div class="study-return"><a class="text-link" href="#paths">${text("trackBack")}</a></div>
      <section class="study-heading ${color}">${tile(glyph, color)}<div>
        <h1>${e(track.title[language()])}</h1><p>${e(track.intro[language()])}</p>
        <div class="study-meta"><span>${text("total", { n: number(track.courses.length) })}</span>
          <span>${text("completed", { done: number(count), total: number(track.courses.length) })}</span></div>
      </div>${next ? `<a class="button primary" href="${courseLink(next.id)}">${text(count ? "trackContinue" : "trackStart")}</a>` : ""}</section>
      <div class="study-sequence-tools">
        <p class="study-sequence-note">${text("orderedLessons")}</p>
        <a class="button" href="${route("challenges", { topic: practiceTopics[track.id] })}">${icon("flag")}${text("relatedExercises")}</a>
      </div>
      <ol class="study-sequence">${track.courses.map((item, index) => {
        const done = completed.has(item.id);
        return `<li><a href="${courseLink(item.id)}"><span class="sequence-index ${done ? "teal" : color}">${done ? icon("check") : number(index + 1)}</span>
          <span class="sequence-title"><strong>${e(item.title[language()])}</strong><small>${text(item.mode)} · ${text("duration", { n: number(item.minutes) })}</small></span>
          <span class="badge ${done ? "teal" : color}">${text(done ? "done" : item.level)}</span>
        </a></li>`;
      }).join("")}</ol>`;
  }

  function catalog() {
    const filters = catalogOptions();
    const select = (id, key, options) => `<label for="${id}">${text(key)}<span class="study-select">
      <select id="${id}">${options}</select>${icon("chevron")}</span></label>`;
    return `<section class="study-heading violet">${tile("book", "violet")}<div>
      <h1>${text("catalog")}</h1><p>${text("catalogDescription")}</p>
      <div class="study-meta"><span>${text("total", { n: number(all.length) })}</span><span>${text("topics", { n: number(tracks.size) })}</span></div>
    </div></section>
    <div class="study-filters">
      <label for="course-search">${text("search")}<span class="study-search">${icon("search")}<input id="course-search" type="search" maxlength="160" value="${e(filters.q)}" placeholder="${text("searchPlaceholder")}" autocomplete="off"></span></label>
      ${select("course-track", "track", `<option value="">${text("all")}</option>${WORKSHOP_CATALOG.map(track => `<option value="${track.id}"${filters.track === track.id ? " selected" : ""}>${e(track.title[language()])}</option>`).join("")}`)}
      ${select("course-level", "level", `<option value="">${text("any")}</option>${levels.map(level => `<option value="${level}"${filters.level === level ? " selected" : ""}>${text(level)}</option>`).join("")}`)}
    </div>
    <p id="course-count" class="result-count" role="status"></p><div id="course-results"></div>`;
  }

  function renderResults() {
    const filters = catalogOptions();
    const q = normalize(filters.q.trim());
    const matched = all.filter(course => {
      const terms = normalize(`${Object.values(course.title).join(" ")} ${trackTitle(course.track)} ${course.id}`);
      return (!filters.track || course.track === filters.track) && (!filters.level || course.level === filters.level) && terms.includes(q);
    });
    const totalPages = Math.ceil(matched.length / pageSize);
    const page = Math.max(1, Math.min(filters.p || 1, totalPages));
    const first = (page - 1) * pageSize;
    const slice = matched.slice(first, first + pageSize);
    const completed = new Set(progress().completed);
    main.querySelector("#course-count").textContent = matched.length
      ? text("catalogShowing", { start: number(first + 1), end: number(first + slice.length), total: number(matched.length) })
      : text("matches", { n: number(0) });
    main.querySelector("#course-results").innerHTML = matched.length
      ? `<div class="card-grid course-grid">${slice.map(course => {
        const [glyph, color] = topics[course.track];
        const done = completed.has(course.id);
        return `<a class="path-card course-card ${color}" href="${e(route("courses", { ...filters, course: course.id }))}">
          <div class="course-card-header">${tile(glyph, color)}<span class="badge ${done ? "teal" : color}">${text(done ? "done" : course.level)}</span></div>
          <p class="category">${e(trackTitle(course.track))}</p>
          <h2>${e(courseTitle(course))}</h2>
          <div class="course-card-footer"><span>${icon("clock")}${text("duration", { n: number(course.minutes) })}</span><strong>${text("openCourse")}</strong></div>
        </a>`;
      }).join("")}</div>
      ${totalPages > 1 ? `<nav class="course-pagination" aria-label="${text("catalog")}">
        ${page > 1 ? `<a class="button" href="${e(route("courses", { ...filters, p: page > 2 ? page - 1 : "" }))}">${text("previousPage")}</a>` : ""}
        <span>${text("pageCount", { current: number(page), total: number(totalPages) })}</span>
        ${page < totalPages ? `<a class="button" href="${e(route("courses", { ...filters, p: page + 1 }))}">${text("nextPage")}</a>` : ""}
      </nav>` : ""}`
      : `<p class="empty">${text("noResults")}</p>`;
  }

  function objective(line) {
    const [verb, first, second, ...rest] = line.split(/\s+/);
    const args = [first, second, ...rest].filter(Boolean).join(", ");
    if (verb === "where") {
      const value = rest.join(" ");
      return value.startsWith("@")
        ? text("whereField", { f: first, op: second, v: value.slice(1) })
        : text(verb, { f: first, op: second, v: value });
    }
    if (verb === "join") return text(verb, { table: first, f: second, v: rest[0] });
    if (verb === "delta") return text(verb, { f: first, v: second, alias: rest[0] });
    if (verb === "sort") return text(verb, { f: first, order: text(second ?? "asc") });
    if (verb === "sum") return text(verb, { f: first, args: [second, ...rest].join(", ") });
    if (verb === "hour" || verb === "utc") return text("times", { f: first, v: second, unit: text(verb) });
    if (verb === "limit") return text(verb, { n: number(first) });
    if (verb === "slice") return text(verb, { f: first, v: second });
    if (/^sha\d+$/.test(verb)) return text("digest", { args: verb.replace("sha", "SHA-") });
    return text(verb, { args });
  }

  const reference = {
    where: ["where result >= 400", "where state = ready", 'where name contains "report"'],
    join: ["join inventory host id"], delta: ["delta actual budget excess"],
    keep: ["keep id status"], sort: ["sort duration desc", "sort id"], unique: ["unique job region"],
    count: ["count region"], sum: ["sum bytes region"], hour: ["hour timestamp bucket"], utc: ["utc timestamp normalized"],
    limit: ["limit 3"], allow: ["allow role=reader action=read"], deny: ["deny status=suspended"],
    hex: ["hex"], length: ["length"], slice: ["slice 0 4"], base64: ["base64"], unhex: ["unhex"],
    lf: ["lf"], text: ["text"], sha256: ["sha256"], sha384: ["sha384"], sha512: ["sha512"],
    jsoncompact: ["jsoncompact"], aesgcm: ["aesgcm KEY_HEX"], hmac256: ["hmac256 KEY_HEX"]
  };

  function objectives(workflow) {
    return workflow.target.split("\n").map(objective);
  }

  function examples(workflow) {
    const verbs = new Set(workflow.target.split("\n").map(line => line.split(" ")[0]));
    const instructions = [...verbs].flatMap(verb => reference[verb]);
    if (workflow.target.includes(" @")) instructions.push("where observed != @requested");
    return instructions.join("\n");
  }

  function workshop(course) {
    const state = progress();
    const fromPath = params().get("from") === "paths";
    const back = fromPath ? route("paths", { track: course.track }) : route("courses", catalogOptions());
    const [glyph, color] = topics[course.track];
    return `<div class="study-return"><a class="text-link" href="${e(back)}">${text(fromPath ? "backTrack" : "backCatalog")}</a></div>
      <section class="study-heading ${color}">${tile(glyph, color)}<div>
        <p class="category">${e(trackTitle(course.track))}</p><h1>${e(courseTitle(course))}</h1>
        <div class="study-meta"><span class="badge ${color}">${text(course.level)}</span><span>${text("duration", { n: number(course.minutes) })}</span>
          <span id="completion-badge" class="badge teal"${state.completed.includes(course.id) ? "" : " hidden"}>${text("done")}</span></div>
      </div></section>
      <div class="workshop-panels">
        <div class="workshop-side">
          <section class="workshop-panel"><h2>${text("goal")}</h2><ol>${objectives(course).map(step => `<li>${e(step)}</li>`).join("")}</ol></section>
          <section class="workshop-panel"><div class="workshop-panel-head"><h2>${text("sample")}</h2>
            <button class="button" type="button" data-workshop="input">${text("downloadInput")}</button></div>
            ${course.mode === "bytes" && Array.isArray(course.samples[0]) ? `<p>${text("sampleHex")}</p>` : ""}
            <pre tabindex="0"><code>${e(WORKSHOP_ENGINE.previewInput(course))}</code></pre>
          </section>
        </div>
        <section class="workshop-panel workshop-console"><div class="workshop-panel-head"><h2>${text(course.mode)}</h2>${icon(course.mode === "policy" ? "shield" : "activity")}</div>
          <p>${text(`${course.mode}Note`)}</p>
          <label for="workshop-script">${text("script")}</label>
          <textarea id="workshop-script" spellcheck="false" maxlength="8000" rows="7" placeholder="${text("placeholder")}">${e(typeof state.drafts[course.id] === "string" ? state.drafts[course.id] : "")}</textarea>
          <div class="dialog-actions">
            <button class="button" type="button" data-workshop="run">${text("run")}</button>
            <button class="button primary" type="button" data-workshop="validate">${text("validate")}</button>
          </div>
          <details${course.level === "beginner" ? " open" : ""}><summary>${text("reference")}</summary><pre><code>${e(examples(course))}</code></pre></details>
          <div id="workshop-result" class="workshop-result" tabindex="-1" role="status"></div>
        </section>
      </div>`;
  }

  function view() {
    activeCourse = byId.get(params().get("course")) ?? null;
    if (!activeCourse) return catalog();
    if (progress().current !== activeCourse.id) updateProgress(() => ({ current: activeCourse.id }));
    return workshop(activeCourse);
  }

  function renderSubmission(course) {
    const output = main.querySelector("#workshop-result");
    const submission = submissions.get(course.id);
    if (!submission) {
      output.replaceChildren();
      return;
    }
    if (submission.error) {
      const error = submission.error;
      const label = error.line ? `${text("line", { n: number(error.line) })} · ` : "";
      output.innerHTML = `<p class="workshop-error">${e(label + text(error.key ?? "failedRun"))}</p>`;
      return;
    }
    const ok = submission.checks?.every(Boolean);
    const trackCourses = tracks.get(course.track).courses;
    const next = trackCourses[trackCourses.findIndex(item => item.id === course.id) + 1];
    const nextUrl = next ? route("courses", { ...catalogOptions(), from: params().get("from") === "paths" ? "paths" : "", course: next.id }) : "";
    output.innerHTML = `<h2>${text("output")}</h2><pre tabindex="0"><code>${e(submission.output)}</code></pre>
      ${submission.checks ? `<ul class="workshop-validation">${submission.checks.map((pass, index) => `<li class="${pass ? "pass" : ""}">${text(index === 0 ? "shown" : "hidden")} · ${text(pass ? "pass" : "fail")}</li>`).join("")}</ul><p>${text(ok ? "ready" : "checkAgain")}</p>` : ""}
      ${submission.example === null || submission.example === undefined ? "" : `<details><summary>${text("sampleOutput")}</summary><pre><code>${e(submission.example)}</code></pre></details>`}
      <div class="dialog-actions">
        <button class="button" type="button" data-workshop="output">${text("downloadOutput")}</button>
        <button class="button" type="button" data-workshop="script">${text("downloadScript")}</button>
        ${ok && next ? `<a class="button primary" href="${e(nextUrl)}">${text("next")}</a>` : ""}
      </div>`;
  }

  function download({ name, data }) {
    const url = URL.createObjectURL(new Blob([data]));
    const link = document.createElement("a");
    link.href = url;
    link.download = name;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function syncPending(course) {
    const running = pending.has(course.id);
    main.querySelector('[data-workshop="run"]').disabled = running;
    const validate = main.querySelector('[data-workshop="validate"]');
    validate.disabled = running;
    validate.textContent = text(running ? "working" : "validate");
    main.querySelector("#workshop-script").readOnly = running;
  }

  async function execute(course, validate) {
    if (pending.has(course.id)) return;
    pending.add(course.id);
    syncPending(course);
    const script = main.querySelector("#workshop-script").value;
    try {
      const submission = { ...await WORKSHOP_ENGINE.run(course, script, validate), script };
      submissions.set(course.id, submission);
      if (submission.checks?.every(Boolean)) {
        updateProgress(old => ({ completed: [...new Set([...old.completed, course.id])] }));
      }
    } catch (error) {
      submissions.set(course.id, { error });
    } finally {
      pending.delete(course.id);
      if (activeCourse?.id === course.id) {
        syncPending(course);
        main.querySelector("#completion-badge").hidden = !progress().completed.includes(course.id);
        renderSubmission(course);
        main.querySelector("#workshop-result").focus();
      }
    }
  }

  function afterRender(page) {
    if (page !== "courses") {
      activeCourse = null;
    } else if (activeCourse) {
      syncPending(activeCourse);
      renderSubmission(activeCourse);
    } else {
      renderResults();
    }
  }

  function pageTitle(page) {
    if (page === "paths") return tracks.get(params().get("track"))?.title[language()];
    if (page === "courses") return byId.get(params().get("course"))?.title[language()];
    return null;
  }

  function refreshCatalog() {
    history.replaceState(null, "", route("courses", {
      q: main.querySelector("#course-search").value, track: main.querySelector("#course-track").value,
      level: main.querySelector("#course-level").value
    }));
    renderResults();
  }

  main.addEventListener("input", event => {
    if (event.target.id === "course-search") refreshCatalog();
    else if (event.target.id === "workshop-script" && activeCourse) {
      updateProgress(old => ({ drafts: { ...old.drafts, [activeCourse.id]: event.target.value } }));
      if (submissions.delete(activeCourse.id)) renderSubmission(activeCourse);
    }
  });
  main.addEventListener("change", event => {
    if (["course-track", "course-level"].includes(event.target.id)) refreshCatalog();
  });
  main.addEventListener("click", event => {
    const job = event.target.closest("button[data-workshop]")?.dataset.workshop;
    if (!job || !activeCourse) return;
    const course = activeCourse;
    const submission = submissions.get(course.id);
    if (job === "run" || job === "validate") execute(course, job === "validate");
    else if (job === "input") download(WORKSHOP_ENGINE.downloadableInput(course));
    else if (job === "output" && submission) download({ name: course.mode === "bytes" ? "result.txt" : "result.csv", data: submission.output + "\n" });
    else if (job === "script" && submission) download({ name: "commands.txt", data: submission.script.trimEnd() + "\n" });
  });

  return { view, afterRender, pathDetail, trackGrid, route, text, resume, courseTitle, completionList, pageTitle, objectives, examples };
};
