const ACADEMY_LAB_TOOLS = (()=>{
  const encode = value => new TextEncoder().encode(value);

  function createWorkspace(lab) {
    return {
      draft: lab.starter ?? "", fileName: "", file: null, keyId: "", snapshot: "", path: "",
      evidence: null, trials: new Map(), result: null, pending: false
    };
  }

  function csvRows(draft) {
    return draft.trim().split(/\r?\n/).filter(line => line.trim()).map(line => line.split(",").map(cell => {
      const value = cell.trim();
      if (!value.includes('"')) return value;
      if (!/^"(?:[^"]|"")*"$/.test(value)) throw new SyntaxError();
      return value.slice(1, -1).replaceAll('""', '"');
    }));
  }

  function cookieHeader(draft) {
    const [cookie, ...attributes] = draft.trim().split(";").map(token => token.trim());
    const match = /^set-cookie:\s*(sid=[^;\s]+)$/i.exec(cookie);
    if (!match || /\r|\n/.test(draft.trim())) throw new SyntaxError();
    const parsed = Object.assign(Object.create(null), { cookie: match[1] });
    for (const attribute of attributes.filter(Boolean)) {
      const separator = attribute.indexOf("=");
      const name = (separator < 0 ? attribute : attribute.slice(0, separator)).trim().toLowerCase();
      if (!name || Object.hasOwn(parsed, name)) throw new SyntaxError();
      const value = separator < 0 ? undefined : attribute.slice(separator + 1).trim();
      parsed[name] = name === "samesite" ? value?.toLowerCase() : value ?? true;
    }
    return parsed;
  }

  function zoneRecord(draft) {
    const lines = draft.split(/\r?\n/).map(line => line.split(";")[0].trim()).filter(Boolean);
    if (lines.length !== 1) throw new SyntaxError();
    const [name, ttl, group, type, address, ...rest] = lines[0].split(/\s+/);
    if (!address || rest.length) throw new SyntaxError();
    return [name.toLowerCase().replace(/\.$/, ""), ttl, group.toUpperCase(), type.toUpperCase(), address];
  }

  function sameValue(actual, expected) {
    if (Array.isArray(expected)) {
      return Array.isArray(actual) && actual.length === expected.length
        && expected.every((value, index) => sameValue(actual[index], value));
    }
    const utc = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?Z$/;
    if (typeof expected === "string" && utc.test(expected) && typeof actual === "string" && utc.test(actual)) {
      return Date.parse(actual) === Date.parse(expected);
    }
    return actual === expected;
  }

  function fieldChecks(actual, expected) {
    return [
      { labelKey: "labExtraFields", pass: Object.keys(actual).every(key => Object.hasOwn(expected, key)) },
      ...Object.keys(expected).map(label => ({ label, pass: sameValue(actual[label], expected[label]) }))
    ];
  }

  function runEditor(lab, work) {
    if (lab.workingFile && !work.evidence) return { notes: ["labNeedCopy"] };
    let checks;
    try {
      if (lab.format === "csv") {
        const actual = csvRows(work.draft);
        checks = [
          { labelKey: "labRows", pass: actual.length === lab.expected.length },
          ...lab.expected.map((row, index) => ({ label: `CSV ${index + 1}`, pass: sameValue(actual[index], row) }))
        ];
      } else if (lab.format === "dns") {
        const actual = zoneRecord(work.draft);
        checks = ["Name", "TTL", "Class", "Type", "Address"].map((label, index) => ({
          label, pass: actual[index] === lab.expected[index]
        }));
      } else {
        const actual = lab.format === "json" ? JSON.parse(work.draft) : cookieHeader(work.draft);
        if (!actual || typeof actual !== "object" || Array.isArray(actual)) throw new SyntaxError();
        checks = fieldChecks(actual, lab.expected);
        for (const test of lab.accessTests ?? []) {
          const roles = actual[test.method === "GET" ? "readRoles" : "writeRoles"];
          const allowed = Array.isArray(roles) && roles.includes(test.role);
          checks.push({ label: `${test.method} · ${test.role}`, pass: allowed === test.allowed });
        }
      }
    } catch {
      checks = [{ labelKey: "labFormat", pass: false }];
    }
    const ok = checks.every(check => check.pass);
    return {
      ok, checks, notes: [ok ? "labPassed" : "labCheckFailed"],
      artifact: ok ? { name: lab.filename, data: `${work.draft.trimEnd()}\n` } : null
    };
  }

  async function sha256(bytes) {
    const hash = await crypto.subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, "0")).join("");
  }

  async function prepareEvidence(file) {
    const bytes = encode(file.data);
    const copy = bytes.slice();
    return { digest: await sha256(bytes), artifact: { name: file.name, data: copy } };
  }

  async function restore(lab, work) {
    const snapshot = work.snapshot.trim();
    const path = work.path.trim();
    const catalog = Object.hasOwn(lab.snapshots, snapshot) ? lab.snapshots[snapshot] : {};
    if (!Object.hasOwn(catalog, path)) return { notes: ["labNoSnapshot"] };
    const bytes = encode(catalog[path]);
    const digest = await sha256(bytes);
    const ok = snapshot === lab.snapshot && path === lab.restorePath && digest === lab.verified;
    return {
      ok, notes: [ok ? "labMatch" : "labMismatch"], digest,
      artifact: ok ? { name: lab.filename, data: bytes } : null
    };
  }

  async function verifyFiles(lab, work) {
    if (!work.fileName) return { notes: ["labFileMissing"] };
    if (work.file?.size > 1_000_000) return { notes: ["labFileTooLarge"] };
    const bytes = work.file ? await work.file.arrayBuffer() : encode(lab.fileSamples[work.fileName]);
    const digest = await sha256(bytes);
    let note = digest === lab.verified ? "labMatch" : "labMismatch";
    const matchedCandidate = digest === lab.verified || digest === lab.comparison;
    let recorded = matchedCandidate;
    if (lab.mode === "signature") {
      const keyId = work.keyId.trim();
      if (!Object.hasOwn(lab.publicKeys, keyId)) return { notes: ["labUnknownKey"] };
      const key = await crypto.subtle.importKey(
        "jwk", lab.publicKeys[keyId], { name: "ECDSA", namedCurve: "P-256" }, false, ["verify"]
      );
      const signature = Uint8Array.from(atob(lab.signature), char => char.charCodeAt(0));
      const valid = await crypto.subtle.verify({ name: "ECDSA", hash: "SHA-256" }, key, signature, bytes);
      note = valid ? "labValidSignature" : "labInvalidSignature";
      recorded = matchedCandidate && keyId === lab.trustedKey && valid === (digest === lab.verified);
      if (keyId !== lab.trustedKey) return { notes: [note, "labNeedTrusted"], digest };
    }
    if (recorded) work.trials.set(digest, { name: work.fileName, note, digest });
    const ok = recorded && work.trials.size === 2;
    return { ok, notes: [note, ok ? "labPassed" : "labBoth"], digest };
  }

  async function runWorkflow(workflow, draft, validate) {
    const { output, checks } = await WORKSHOP_ENGINE.run(workflow, draft, validate);
    const ok = checks?.every(Boolean) ?? false;
    return {
      ok, output,
      notes: checks ? [ok ? "labPassed" : "checkAgain"] : [],
      checks: checks?.map((pass, index) => ({ pass, labelKey: index === 0 ? "shown" : "hidden" })),
      artifact: { name: workflow.mode === "bytes" ? "result.txt" : "result.csv", data: output }
    };
  }

  function run(lab, work, validate = true) {
    if (lab.mode === "workflow") return runWorkflow(lab.workflow, work.draft, validate);
    if (lab.mode === "editor") return runEditor(lab, work);
    if (lab.mode === "restore") return restore(lab, work);
    return verifyFiles(lab, work);
  }

  return { createWorkspace, run, prepareEvidence };
})();
