const WORKSHOP_ENGINE = (()=>{
  "use strict";

  const encode = text => new TextEncoder().encode(text);
  const hex = bytes => Array.from(bytes, byte => byte.toString(16).padStart(2, "0")).join("");
  const rows = (fields, data) => data.map(row => Object.fromEntries(fields.map((field, index) => [field, row[index]])));
  const csv = (fields, data) => [fields, ...data.map(row => fields.map(field => row[field]))].map(row => row.map(value => {
    const text = String(value ?? "");
    return /[,"\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
  }).join(",")).join("\n");

  class WorkshopError extends Error {
    constructor(key, line) { super(key); this.key = key; this.line = line; }
  }

  function asTokens(script) {
    const active = script.split(/\r?\n/).map((line, index) => ({ index: index + 1, line: line.trim() }))
      .filter(entry => entry.line && !entry.line.startsWith("#"));
    if (!active.length) throw new WorkshopError("emptyScript");
    if (active.length > 25) throw new WorkshopError("tooManyLines");
    return active.map(({ index, line }) => {
      const words = line.match(/"(?:[^"\\]|\\.)*"|[^\s"]+/g) ?? [];
      if (words.join("").replace(/\s/g, "") !== line.replace(/\s/g, "")) throw new WorkshopError("syntax", index);
      const tokens = words.map(word => {
        if (!word.startsWith('"')) return word;
        try { return JSON.parse(word); } catch { throw new WorkshopError("syntax", index); }
      });
      return { line: index, tokens };
    });
  }

  function requireFields(active, chosen, line) {
    if (!chosen.length || chosen.some(field => !active.includes(field)) || new Set(chosen).size !== chosen.length) {
      throw new WorkshopError("field", line);
    }
  }

  function compare(left, right) {
    if (typeof left === "number" && typeof right === "number") return Math.sign(left - right);
    const a = String(left);
    const b = String(right);
    return (a > b) - (a < b);
  }

  function select(query, sourceFields, sourceRows, lookups = {}) {
    let fields = sourceFields;
    let data = rows(fields, sourceRows);
    for (const { line, tokens: [verb, ...args] } of query) {
      if (verb === "where") {
        const [field, op, value] = args;
        requireFields(fields, [field], line);
        const ops = {
          "=": delta => delta === 0, "!=": delta => delta !== 0, ">": delta => delta > 0,
          ">=": delta => delta >= 0, "<": delta => delta < 0, "<=": delta => delta <= 0
        };
        if (args.length !== 3 || (!Object.hasOwn(ops, op) && op !== "contains")) throw new WorkshopError("syntax", line);
        const numeric = sourceRows.some(row => typeof row[sourceFields.indexOf(field)] === "number")
          || data.some(row => typeof row[field] === "number");
        const otherField = value.startsWith("@") ? value.slice(1) : null;
        if (otherField !== null) requireFields(fields, [otherField], line);
        if (otherField === null && numeric && op !== "contains" && !/^-?(?:\d+\.?\d*|\.\d+)$/.test(value)) throw new WorkshopError("number", line);
        const target = numeric ? Number(value) : value;
        data = data.filter(row => {
          const expected = otherField === null ? (op === "contains" ? value : target) : row[otherField];
          return op === "contains" ? String(row[field]).includes(expected) : ops[op](compare(row[field], expected));
        });
      } else if (verb === "join") {
        const [name, currentKey, lookupKey] = args;
        if (args.length !== 3 || !Object.hasOwn(lookups, name)) throw new WorkshopError("table", line);
        const lookup = lookups[name];
        requireFields(fields, [currentKey], line);
        requireFields(lookup.fields, [lookupKey], line);
        const added = lookup.fields.filter(field => field !== lookupKey);
        if (added.some(field => fields.includes(field))) throw new WorkshopError("field", line);
        const index = new Map();
        for (const row of rows(lookup.fields, lookup.rows)) {
          const key = row[lookupKey];
          const entry = Object.fromEntries(added.map(field => [field, row[field]]));
          const matches = index.get(key) ?? [];
          matches.push(entry);
          index.set(key, matches);
        }
        data = data.flatMap(row => (index.get(row[currentKey]) ?? []).map(match => ({ ...row, ...match })));
        fields = [...fields, ...added];
      } else if (verb === "delta") {
        const [left, right, alias] = args;
        requireFields(fields, [left, right], line);
        if (args.length !== 3 || !/^[a-z][a-z0-9_]*$/i.test(alias) || fields.includes(alias)) throw new WorkshopError("syntax", line);
        if (data.some(row => typeof row[left] !== "number" || typeof row[right] !== "number")) throw new WorkshopError("number", line);
        data = data.map(row => ({ ...row, [alias]: row[left] - row[right] }));
        fields = [...fields, alias];
      } else if (verb === "keep") {
        requireFields(fields, args, line);
        fields = args;
        data = data.map(row => Object.fromEntries(fields.map(field => [field, row[field]])));
      } else if (verb === "sort") {
        const [field, direction = "asc"] = args;
        requireFields(fields, [field], line);
        if (args.length > 2 || !["asc", "desc"].includes(direction)) throw new WorkshopError("syntax", line);
        data = data.slice().sort((a, b) => (direction === "desc" ? -1 : 1) * compare(a[field], b[field]));
      } else if (verb === "unique") {
        requireFields(fields, args, line);
        const seen = new Set();
        data = data.filter(row => {
          const key = JSON.stringify(args.map(field => row[field]));
          if (seen.has(key)) return false;
          seen.add(key);
          return true;
        });
      } else if (verb === "count" || verb === "sum") {
        const group = verb === "count" ? args : args.slice(1);
        requireFields(fields, verb === "sum" ? args : group, line);
        if (verb === "sum" && (!group.length || data.some(row => typeof row[args[0]] !== "number"))) {
          throw new WorkshopError("number", line);
        }
        if (group.includes(verb)) throw new WorkshopError("field", line);
        const groups = new Map();
        for (const row of data) {
          const key = JSON.stringify(group.map(field => row[field]));
          const result = groups.get(key) ?? Object.fromEntries(group.map(field => [field, row[field]]));
          result[verb] = (result[verb] ?? 0) + (verb === "sum" ? row[args[0]] : 1);
          groups.set(key, result);
        }
        fields = [...group, verb];
        data = [...groups.values()];
      } else if (verb === "hour" || verb === "utc") {
        const [field, alias] = args;
        requireFields(fields, [field], line);
        if (args.length !== 2 || !/^[a-z][a-z0-9_]*$/i.test(alias) || fields.includes(alias)) throw new WorkshopError("syntax", line);
        data = data.map(row => {
          const value = new Date(row[field]);
          if (!Number.isFinite(value.getTime())) throw new WorkshopError("time", line);
          const iso = value.toISOString();
          return { ...row, [alias]: verb === "hour" ? iso.slice(0, 13) + ":00Z" : iso };
        });
        fields = [...fields, alias];
      } else if (verb === "limit") {
        const [count] = args;
        if (args.length !== 1 || !/^[1-9]\d{0,3}$/.test(count)) throw new WorkshopError("number", line);
        data = data.slice(0, Number(count));
      } else {
        throw new WorkshopError("command", line);
      }
    }
    return csv(fields, data);
  }

  function parsePolicy(script, fields) {
    return script.map(({ line, tokens: [verb, ...args] }) => {
      if (!["allow", "deny"].includes(verb)) throw new WorkshopError("command", line);
      if (!args.length || args.some(token => !/^[a-z0-9_]+=[A-Za-z0-9_.-]+$/.test(token))) throw new WorkshopError("syntax", line);
      const filters = args.map(token => token.split("="));
      requireFields(fields, filters.map(([field]) => field), line);
      return { verb, filters };
    });
  }

  function decision(rules, request) {
    const matched = rules.filter(rule => rule.filters.every(([field, expected]) => request[field] === expected));
    return matched.some(rule => rule.verb === "allow") && !matched.some(rule => rule.verb === "deny") ? "allow" : "deny";
  }

  function fromHex(value) {
    if (!/^(?:[a-fA-F0-9]{2})+$/.test(value)) return null;
    return Uint8Array.from(value.match(/../g), byte => parseInt(byte, 16));
  }

  function sortedJson(value) {
    if (Array.isArray(value)) return value.map(sortedJson);
    if (value === null || typeof value !== "object") return value;
    return Object.fromEntries(Object.keys(value).sort().map(key => [key, sortedJson(value[key])]));
  }

  function policyRequests(course) {
    const rules = parsePolicy(asTokens(course.target), course.fields);
    const other = { role:"guest", action:"delete", resource:"unrelated", mfa:"no", device:"unmanaged", approved:"no",
      status:"suspended", zone:"external", mode:"production", token:"expired", owner:"other", sensitivity:"restricted",
      purpose:"unapproved", direction:"outbound", protocol:"unsafe", region:"external", state:"pending", label:"private",
      review:"none", source:"unknown", consent:"no", tenant:"other" };
    const values = course.fields.map(field => {
      const defined = [...new Set(rules.flatMap(rule => rule.filters.filter(([key]) => key === field).map(([, value]) => value)))];
      const fallback = other[field] ?? "other";
      return [...defined, defined.includes(fallback) ? "other" : fallback];
    });
    let all = [{}];
    course.fields.forEach((field, index) => {
      all = all.flatMap(request => values[index].map(value => ({ ...request, [field]: value })));
    });
    const positives = all.filter(row => decision(rules, row) === "allow");
    const negatives = all.filter(row => decision(rules, row) === "deny");
    const shown = [...positives.slice(0, 2), ...negatives.slice(0, 3)];
    const hidden = all.filter(row => !shown.includes(row));
    return { shown, hidden };
  }

  async function operate(query, source) {
    let data = typeof source === "string" ? encode(source) : new Uint8Array(source);
    for (const { line, tokens: [verb, ...args] } of query) {
      if (typeof data === "string") throw new WorkshopError("terminalOutput", line);
      if (verb === "slice") {
        if (args.length !== 2 || args.some(value => !/^\d+$/.test(value))) throw new WorkshopError("number", line);
        const [start, end] = args.map(Number);
        if (start >= end || end > data.length) throw new WorkshopError("range", line);
        data = data.slice(start, end);
        continue;
      }
      if (verb === "hmac256" || verb === "aesgcm") {
        const rawKey = fromHex(args[0] ?? "");
        if (args.length !== 1 || !rawKey || (verb === "aesgcm" && ![16, 24, 32].includes(rawKey.length))) {
          throw new WorkshopError("encoding", line);
        }
        if (verb === "hmac256") {
          const key = await crypto.subtle.importKey("raw", rawKey, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
          data = hex(new Uint8Array(await crypto.subtle.sign("HMAC", key, data)));
        } else {
          const key = await crypto.subtle.importKey("raw", rawKey, "AES-GCM", false, ["decrypt"]);
          try {
            data = new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: data.slice(0, 12) }, key, data.slice(12)));
          } catch {
            throw new WorkshopError("encoding", line);
          }
        }
        continue;
      }
      if (args.length) throw new WorkshopError("syntax", line);
      if (verb === "base64") {
        try { data = Uint8Array.from(atob(new TextDecoder().decode(data).trim()), c => c.charCodeAt(0)); }
        catch { throw new WorkshopError("encoding", line); }
      } else if (verb === "unhex") {
        const value = new TextDecoder().decode(data).replace(/\s/g, "");
        data = fromHex(value);
        if (!data) throw new WorkshopError("encoding", line);
      } else if (verb === "jsoncompact") {
        try { data = encode(JSON.stringify(sortedJson(JSON.parse(new TextDecoder().decode(data))))); }
        catch { throw new WorkshopError("encoding", line); }
      } else if (verb === "lf") {
        data = encode(new TextDecoder().decode(data).replace(/\r\n?/g, "\n"));
      } else if (verb === "text") {
        try { data = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(data); }
        catch { throw new WorkshopError("encoding", line); }
      } else if (verb === "hex") {
        data = hex(data);
      } else if (verb === "length") {
        data = String(data.length);
      } else if (/^sha(256|384|512)$/.test(verb)) {
        data = hex(new Uint8Array(await crypto.subtle.digest(`SHA-${verb.slice(3)}`, data)));
      } else {
        throw new WorkshopError("command", line);
      }
    }
    return typeof data === "string" ? data : hex(data);
  }

  function previewInput(course) {
    if (course.mode === "query") {
      const data = csv(course.fields, rows(course.fields, course.samples[0]));
      const lookups = Object.entries(course.lookups?.[0] ?? {});
      return lookups.length ? ["events.csv\n" + data, ...lookups.map(([name, table]) =>
        name + ".csv\n" + csv(table.fields, rows(table.fields, table.rows))
      )].join("\n\n") : data;
    }
    if (course.mode === "policy") return csv(course.fields, policyRequests(course).shown);
    return Array.isArray(course.samples[0]) ? hex(course.samples[0]) : course.samples[0];
  }

  function downloadableInput(course) {
    return course.mode === "bytes"
      ? { name: "sample.bin", data: typeof course.samples[0] === "string" ? encode(course.samples[0]) : new Uint8Array(course.samples[0]) }
      : { name: "sample.csv", data: previewInput(course) + "\n" };
  }

  async function run(course, script, validate = false) {
    const query = asTokens(script);
    const canonical = validate ? asTokens(course.target) : null;
    if (course.mode === "policy") {
      const { shown, hidden } = policyRequests(course);
      const rules = parsePolicy(query, course.fields);
      const visibleOutput = csv([...course.fields, "decision"], shown.map(row => ({ ...row, decision: decision(rules, row) })));
      if (!validate) return { output: visibleOutput };
      const expected = parsePolicy(canonical, course.fields);
      const test = set => set.every(row => decision(rules, row) === decision(expected, row));
      const visiblePass = test(shown);
      const example = visiblePass ? null : csv([...course.fields, "decision"], shown.map(row => ({ ...row, decision: decision(expected, row) })));
      return { output: visibleOutput, checks: [visiblePass, test(hidden)], example };
    }
    const execute = (commands, index) => course.mode === "query"
      ? select(commands, course.fields, course.samples[index], course.lookups?.[index])
      : operate(commands, course.samples[index]);
    const output = await execute(query, 0);
    if (!validate) return { output };
    let transfer = false;
    try { transfer = await execute(query, 1) === await execute(canonical, 1); } catch (error) {
      if (!(error instanceof WorkshopError)) throw error;
    }
    const example = await execute(canonical, 0);
    return { output, checks: [output === example, transfer], example: output === example ? null : example };
  }

  return { run, previewInput, downloadableInput };
})();
