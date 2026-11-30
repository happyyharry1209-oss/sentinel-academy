(()=>{
  "use strict";

  const byTrack = new Map(WORKSHOP_CATALOG.map(track => [track.id, track]));
  const courses = WORKSHOP_CATALOG.flatMap(track => track.courses.map(course => ({ ...course, track: track.id })));
  const params = new URLSearchParams(location.search);
  const course = courses.find(item => item.id === params.get("course"));
  const currentTrack = course ? byTrack.get(course.track) : null;
  const main = document.querySelector("#workshop-main");
  const locale = document.querySelector("#workshop-language");
  const levels = ["beginner", "intermediate", "advanced"];
  const progressKey = "sentinel-academy-workshops-v1";
  const preferenceKey = "sentinel-academy-v1";
  const progress = load(progressKey);
  const preferences = load(preferenceKey);

  let language = Object.hasOwn(LANGUAGE_NAMES, preferences.language) ? preferences.language : "zh-Hant";
  let trackFilter = byTrack.has(params.get("track")) ? params.get("track") : "";
  let levelFilter = levels.includes(params.get("level")) ? params.get("level") : "";
  let search = params.get("q") ?? "";
  const completed = new Set(Array.isArray(progress.completed) ? progress.completed : []);
  const drafts = new Map(Object.entries(progress.drafts ?? {}).filter(([, value]) => typeof value === "string"));

  let submission = null;
  let pending = false;

  function load(key) {
    try { return JSON.parse(localStorage.getItem(key)) ?? {}; }
    catch { return {}; }
  }

  function save(key, data) {
    try { localStorage.setItem(key, JSON.stringify(data)); }
    catch { /* The workspace remains available for the current session. */ }
  }

  function saveProgress() {
    const stored = load(progressKey);
    if (Array.isArray(stored.completed)) stored.completed.forEach(id => completed.add(id));
    const updatedDrafts = { ...stored.drafts, [course.id]: drafts.get(course.id) ?? "" };
    save(progressKey, { completed: [...completed], drafts: updatedDrafts });
  }

  function t(key, values = {}) {
    return (WORKSHOP_TEXT[language][key] ?? MESSAGES[language][key]).replace(/\{(\w+)\}/g, (_, name) => values[name]);
  }

  function e(value) {
    return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  }

  const number = n => new Intl.NumberFormat(language).format(n);

  function link(values) {
    const query = new URLSearchParams(Object.entries(values).filter(([, value]) => value));
    return `workshops.html${query.size ? `?${query}` : ""}`;
  }

  function normalize(value) {
    const lower = value.toLocaleLowerCase(language);
    return language === "en" || language === "es" ? lower.normalize("NFD").replace(/\p{Diacritic}/gu, "") : lower;
  }

  function catalog() {
    return `<header class="catalog-hero">
      <h1>${t("catalog")}</h1><p>${t("catalogIntro")}</p>
      <div class="catalog-metrics"><span>${t("total", { n: number(courses.length) })}</span>
        <span>${t("topics", { n: number(WORKSHOP_CATALOG.length) })}</span>
        <span>${t("completed", { done: number(courses.filter(item => completed.has(item.id)).length), total: number(courses.length) })}</span></div>
      </header>
      <div class="catalog-filters">
        <label for="catalog-search">${t("search")}<input id="catalog-search" type="search" autocomplete="off" value="${e(search)}" placeholder="${t("searchPlaceholder")}"></label>
        <label for="catalog-track">${t("track")}<span class="catalog-field"><select id="catalog-track">
          <option value="">${t("all")}</option>${WORKSHOP_CATALOG.map(track => `<option value="${track.id}"${trackFilter === track.id ? " selected" : ""}>${e(track.title[language])}</option>`).join("")}
        </select><span class="field-chevron" aria-hidden="true"></span></span></label>
        <label for="catalog-level">${t("level")}<span class="catalog-field"><select id="catalog-level">
          <option value="">${t("any")}</option>${levels.map(level => `<option value="${level}"${levelFilter === level ? " selected" : ""}>${t(level)}</option>`).join("")}
        </select><span class="field-chevron" aria-hidden="true"></span></span></label>
      </div>
      <p id="catalog-count" class="catalog-count" role="status"></p>
      <div id="catalog-results"></div>`;
  }

  function results() {
    const term = normalize(search.trim());
    const groups = (trackFilter ? [byTrack.get(trackFilter)] : WORKSHOP_CATALOG).map(track => ({
      track,
      list: track.courses.filter(item => {
        const text = normalize(`${Object.values(item.title).join(" ")} ${track.title[language]} ${item.id}`);
        return (!levelFilter || item.level === levelFilter) && text.includes(term);
      })
    })).filter(group => group.list.length);
    const count = groups.reduce((n, group) => n + group.list.length, 0);
    document.querySelector("#catalog-count").textContent = t("matches", { n: number(count) });
    document.querySelector("#catalog-results").innerHTML = groups.length ? groups.map(({ track, list }) => `<section class="catalog-section">
      <h2>${e(track.title[language])}</h2><p>${e(track.intro[language])}</p>
      <ul class="course-list">${list.map(item => `<li><a class="course-link" href="${e(link({ course: item.id, track: trackFilter || track.id, level: levelFilter, q: search }))}">
        <span><strong>${e(item.title[language])}</strong><small>${t(item.mode)} · ${t("duration", { n: number(item.minutes) })}</small></span>
        <span class="badge ${completed.has(item.id) ? "teal" : item.level === "advanced" ? "violet" : "gold"}">${t(completed.has(item.id) ? "done" : item.level)}</span>
      </a></li>`).join("")}</ul>
    </section>`).join("") : `<p class="empty">${t("noResults")}</p>`;
  }

  function objective(line) {
    const [verb, first, second, ...rest] = line.split(/\s+/);
    const args = [first, second, ...rest].filter(Boolean).join(", ");
    if (verb === "where") return t(verb, { f: first, op: second, v: rest.join(" ") });
    if (verb === "sort") return t(verb, { f: first, order: t(second ?? "asc") });
    if (verb === "sum") return t(verb, { f: first, args: [second, ...rest].join(", ") });
    if (verb === "hour" || verb === "utc") return t("times", { f: first, v: second, unit: t(verb) });
    if (verb === "limit") return t(verb, { n: number(first) });
    if (verb === "slice") return t(verb, { f: first, v: second });
    if (/^sha\d+$/.test(verb)) return t("digest", { args: verb.replace("sha", "SHA-") });
    return t(verb, { args });
  }

  const reference = {
    where: ["where result >= 400", "where state = ready", 'where name contains "report"'],
    keep: ["keep id status"], sort: ["sort duration desc", "sort id"], unique: ["unique job region"],
    count: ["count region"], sum: ["sum bytes region"], hour: ["hour timestamp bucket"], utc: ["utc timestamp normalized"],
    limit: ["limit 3"], allow: ["allow role=reader action=read"], deny: ["deny status=suspended"],
    hex: ["hex"], length: ["length"], slice: ["slice 0 4"], base64: ["base64"], unhex: ["unhex"],
    lf: ["lf"], text: ["text"], sha256: ["sha256"], sha384: ["sha384"], sha512: ["sha512"],
    jsoncompact: ["jsoncompact"], aesgcm: ["aesgcm KEY_HEX"], hmac256: ["hmac256 KEY_HEX"]
  };

  function workshop() {
    const steps = course.target.split("\n");
    const examples = [...new Set(steps.map(line => line.split(" ")[0]))].flatMap(verb => reference[verb]);
    const downloadPublic = course.mode === "bytes" && Array.isArray(course.samples[0]);
    return `<a class="text-link" href="${e(link({ track: trackFilter || course.track, level: levelFilter, q: search }))}">${t("catalog")}</a>
      <header class="workshop-title"><div class="catalog-metrics">
        <span>${e(currentTrack.title[language])}</span><span>${t(course.level)}</span><span>${t("duration", { n: number(course.minutes) })}</span>
        <span id="completion-badge"${completed.has(course.id) ? "" : " hidden"}>${t("done")}</span>
      </div><h1>${e(course.title[language])}</h1><p>${e(currentTrack.intro[language])}</p></header>
      <div class="workshop-panels">
        <div class="workshop-side">
          <section class="workshop-panel"><h2>${t("goal")}</h2><ol>${steps.map(line => `<li>${e(objective(line))}</li>`).join("")}</ol></section>
          <section class="workshop-panel"><h2>${t("sample")}</h2>
            ${downloadPublic ? `<p>${t("sampleHex")}</p>` : ""}
            <pre tabindex="0"><code>${e(WORKSHOP_ENGINE.previewInput(course))}</code></pre>
            <button class="button" type="button" data-job="input">${t("downloadInput")}</button>
          </section>
        </div>
        <section class="workshop-panel">
          <h2>${t(course.mode)}</h2><p>${t(`${course.mode}Note`)}</p>
          <label for="workshop-script">${t("script")}</label>
          <textarea id="workshop-script" spellcheck="false" maxlength="8000" rows="8" placeholder="${t("placeholder")}">${e(drafts.get(course.id) ?? "")}</textarea>
          <div class="dialog-actions">
            <button class="button" type="button" data-job="run">${t("run")}</button>
            <button class="button primary" type="button" data-job="validate">${t("validate")}</button>
          </div>
          <details open><summary>${t("reference")}</summary><pre><code>${e(examples.join("\n"))}</code></pre></details>
          <div id="workshop-result" class="workshop-result" tabindex="-1" role="status"></div>
        </section>
      </div>`;
  }

  function renderSubmission() {
    const output = document.querySelector("#workshop-result");
    if (!submission) {
      output.replaceChildren();
      return;
    }
    if (submission.error) {
      const error = submission.error;
      const label = error.line ? `${t("line", { n: number(error.line) })} · ` : "";
      output.innerHTML = `<p class="workshop-error">${e(label + t(error.key ?? "failedRun"))}</p>`;
      return;
    }
    const ok = submission.checks?.every(Boolean);
    const next = currentTrack.courses[currentTrack.courses.findIndex(item => item.id === course.id) + 1];
    output.innerHTML = `<h2>${t("output")}</h2><pre tabindex="0"><code>${e(submission.output)}</code></pre>
      ${submission.checks ? `<ul class="workshop-validation">${submission.checks.map((pass, index) => `<li class="${pass ? "pass" : ""}">${t(index === 0 ? "shown" : "hidden")} · ${t(pass ? "pass" : "fail")}</li>`).join("")}</ul><p>${t(ok ? "ready" : "checkAgain")}</p>` : ""}
      ${submission.example === null || submission.example === undefined ? "" : `<details><summary>${t("sample")} · ${t("goal")}</summary><pre><code>${e(submission.example)}</code></pre></details>`}
      <div class="dialog-actions">
        <button class="button" type="button" data-job="output">${t("downloadOutput")}</button>
        <button class="button" type="button" data-job="script">${t("downloadScript")}</button>
        ${ok && next ? `<a class="button primary" href="${e(link({ course: next.id, track: currentTrack.id }))}">${t("next")}</a>` : ""}
      </div>`;
  }

  function download({ name, data }) {
    const url = URL.createObjectURL(new Blob([data]));
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function syncPending() {
    const run = main.querySelector('[data-job="run"]');
    const validate = main.querySelector('[data-job="validate"]');
    run.disabled = pending;
    validate.disabled = pending;
    validate.textContent = t(pending ? "working" : "validate");
    main.querySelector("#workshop-script").readOnly = pending;
  }

  async function execute(validate) {
    if (pending) return;
    pending = true;
    syncPending();
    try {
      const script = main.querySelector("#workshop-script").value;
      submission = { ...await WORKSHOP_ENGINE.run(course, script, validate), script };
      if (submission.checks?.every(Boolean)) {
        completed.add(course.id);
        saveProgress();
      }
    } catch (error) {
      submission = { error };
    } finally {
      pending = false;
      syncPending();
      document.querySelector("#completion-badge").hidden = !completed.has(course.id);
      renderSubmission();
      document.querySelector("#workshop-result").focus();
    }
  }

  function render() {
    document.documentElement.lang = language;
    locale.value = language;
    locale.setAttribute("aria-label", t("language"));
    document.title = `${course?.title[language] ?? t("catalog")} · Sentinel Academy`;
    document.querySelector("#skip-content").textContent = t("skip");
    document.querySelector("#path-link").textContent = t("paths");
    const catalogLink = document.querySelector("#catalog-link");
    catalogLink.textContent = t("catalog");
    if (!course) catalogLink.setAttribute("aria-current", "page");
    main.innerHTML = course ? workshop() : catalog();
    if (course) {
      syncPending();
      renderSubmission();
    } else {
      results();
    }
  }

  function refreshCatalog() {
    history.replaceState(null, "", link({ track: trackFilter, level: levelFilter, q: search }));
    results();
  }

  locale.innerHTML = Object.entries(LANGUAGE_NAMES).map(([id, title]) => `<option value="${id}" lang="${id}">${e(title)}</option>`).join("");
  locale.addEventListener("change", () => {
    if (!Object.hasOwn(LANGUAGE_NAMES, locale.value)) return;
    language = locale.value;
    save(preferenceKey, { ...load(preferenceKey), language });
    render();
  });
  main.addEventListener("input", event => {
    if (event.target.id === "catalog-search") {
      search = event.target.value;
      refreshCatalog();
    } else if (event.target.id === "workshop-script") {
      drafts.set(course.id, event.target.value);
      saveProgress();
    }
  });
  main.addEventListener("change", event => {
    if (event.target.id === "catalog-track") trackFilter = event.target.value;
    else if (event.target.id === "catalog-level") levelFilter = event.target.value;
    else return;
    refreshCatalog();
  });
  main.addEventListener("click", event => {
    const job = event.target.closest("button[data-job]")?.dataset.job;
    if (job === "run" || job === "validate") execute(job === "validate");
    else if (job === "input") download(WORKSHOP_ENGINE.downloadableInput(course));
    else if (job === "output" && submission) download({ name: course.mode === "bytes" ? "result.txt" : "result.csv", data: submission.output + "\n" });
    else if (job === "script" && submission) download({ name: "commands.txt", data: submission.script.trimEnd() + "\n" });
  });
  render();
})();
