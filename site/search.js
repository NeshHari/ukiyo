/* Search over Ukiyo: programs, colours, parts of code, and colour values.
 *
 *   const search = UkiyoSearch(window.UKIYO, "night");
 *   const found = search("lazy git");          // or search(q, { flavour: "day", limit: 5 })
 *
 * found = {
 *   query, kind,        "empty" | "text" | "part" | "hex" | "near" | "none"
 *   message,            a sentence to show and to announce; "" if there is nothing to say
 *   total, first,       first = the result that Enter takes, or null
 *   groups: [{ id, title, total, results: [result] }]     best group first
 * }
 * result = {
 *   key, kind,          "program" | "colour" | "code" | "example"
 *   id, title, detail, flavour, score,
 *   action,             { type: "open", href } | { type: "copy", text } | { type: "fill", text }
 *   hint,               what Enter does, in words
 *   hex, kanji, slot, variable, label,    for colours and code
 *   distance, near      for the nearest colours: Oklab distance, and that in words
 * }
 * Everything is plain text. Put it in with textContent, never innerHTML.
 */
(function (root) {
  "use strict";

  const MAX_LENGTH = 100, MAX_WORDS = 8;

  // Descriptions and search words for the parts of code
  const COVERS = {
    text: ["variables, and all that has no other place", "variable identifier plain foreground fg"],
    parameter: ["the parameters of a function", "argument arg"],
    operator: ["operators", "plus minus equals arithmetic"],
    punctuation: ["brackets, commas, semicolons", "bracket brace parenthesis comma semicolon delimiter"],
    comment: ["comments", "remark docstring"],
    keyword: ["keywords, and the tags of HTML", "if else return for while conditional loop statement tag"],
    function: ["functions and methods", "method call"],
    type: ["types, classes, constructors", "class struct interface enum constructor"],
    string: ["strings", "quote character char"],
    constant: ["numbers, booleans, constants", "number boolean true false integer float"],
    property: ["fields, keys, attributes", "field key attribute member"],
    builtin: ["self, macros, decorators, the preprocessor", "self this macro decorator annotation preprocessor"],
    escape: ["escapes, regular expressions, links", "regex regexp regular expression link url"],
    module: ["namespaces and imports", "namespace import package include"]
  };

  // English names for the hues
  const PLAIN = {
    sakura: "magenta", fuji: "purple violet", kaki: "orange", kincha: "gold ochre", mizu: "cyan",
    seiji: "turquoise", gunjo: "navy", hanada: "light indigo", ink1: "foreground fg", mist1: "grey",
    mist2: "grey", mist3: "grey", hada: "caret"
  };
  const ROLE_WORDS = {
    ground: "background bg", line: "border separator", error: "danger", success: "ok", terminal: "background bg",
    focus: "active", unfocus: "inactive", surface: "panel popup", faint: "disabled muted"
  };

  // Words to ignore
  const FILLER = new Set(("a an and the of for in on to with my is it i do how use using get install add set up " +
    "theme themes scheme colorscheme colour colours color colors port ports config ukiyo hex please by at during").split(" "));
  // Words that list a whole kind
  const WHOLE = {
    program: "program", programs: "program", app: "program", apps: "program", port: "program", ports: "program", install: "program", installation: "program", download: "program",
    colour: "colour", colours: "colour", color: "colour", colors: "colour", palette: "colour", hue: "colour", hues: "colour",
    code: "code", syntax: "code"
  };
  const TITLES = { program: "Programs", colour: "Colours", code: "Parts of code" };
  const ORDER = ["program", "colour", "code"];

  // Text
  const plain = s => String(s == null ? "" : s).normalize("NFKC").toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "").normalize("NFC");
  const wordsOf = s => plain(s).match(/[\p{L}\p{N}]+/gu) || [];
  const isCJK = s => /[\u3040-\u30ff\u3400-\u9fff]/.test(s);
  const stem = w => {
    w = w === "gray" || w === "grays" ? "grey" : w === "color" || w === "colors" ? "colour" : w;
    return w.length > 3 && w.endsWith("s") && !w.endsWith("ss") ? w.slice(0, -1) : w;
  };

  // Damerau-Levenshtein, Infinity when over max. With prefix, b may go on after a ends.
  function typos(a, b, max, prefix) {
    if (!prefix && Math.abs(a.length - b.length) > max) return Infinity;
    let before = null, last = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const row = [i];
      let least = i;
      for (let j = 1; j <= b.length; j++) {
        let d = Math.min(last[j] + 1, row[j - 1] + 1, last[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d = Math.min(d, before[j - 2] + 1);
        row.push(d);
        if (d < least) least = d;
      }
      if (least > max) return Infinity;
      before = last; last = row;
    }
    const d = prefix ? Math.min(...last) : last[b.length];
    return d > max ? Infinity : d;
  }

  // How well a typed word fits a word of a record, 0 to 1. Matches inside a word count only in names.
  function clean(q, w, sort, place) {
    if (q === w || stem(q) === stem(w)) return 1;
    if (isCJK(q)) return w.includes(q) ? 0.8 : 0;
    if (w.startsWith(q)) {
      if (q.length === 1 && (sort !== "name" || place)) return 0;
      if (q.length === 2 && sort === "about") return 0;
      return 0.6 + 0.3 * q.length / w.length;
    }
    return sort === "name" && q.length >= 3 && w.includes(q) ? 0.6 : 0;
  }
  function loose(q, w, sort) {
    if (q.length < 3 || w.length < 3 || isCJK(q) || /^\d+$/.test(q)) return 0;
    if (sort === "about" && w.length < 5) return 0;
    // The first letter has to be right, or swapped with the second.
    if (q[0] !== w[0] && !(q[0] === w[1] && q[1] === w[0])) return 0;
    const max = q.length >= 8 ? 2 : 1;
    let d = typos(q, w, max, false);
    // No wrong letters in short words: rust is not rest.
    if (d === 1 && q.length === w.length && q.length < (sort === "name" || sort === "slot" ? 4 : 6) &&
      [...q].sort().join() !== [...w].sort().join()) d = Infinity;
    if (d <= max) return 0.65 - 0.1 * d - (q.length === w.length ? 0.02 : 0);
    if (sort !== "about" && q.length >= 5 && w.length > q.length && typos(q, w, 1, true) <= 1) return 0.45;
    return 0;
  }

  // Colour
  function oklab(r, g, b) {
    const f = v => (v /= 255) <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    r = f(r); g = f(g); b = f(b);
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
      1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
      0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
  }
  const inWords = d => d < 0.02 ? "no visible difference" : d < 0.05 ? "close" : d < 0.1 ? "similar" : d < 0.2 ? "different" : "very different";
  const toHex = rgb => "#" + rgb.map(v => v.toString(16).padStart(2, "0")).join("");
  const byte = v => Math.max(0, Math.min(255, Math.round(v)));

  function hslToRgb(h, s, l) {
    h = ((h % 360) + 360) % 360; s = Math.max(0, Math.min(1, s)); l = Math.max(0, Math.min(1, l));
    const f = n => {
      const k = (n + h / 30) % 12;
      return byte(255 * (l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1))));
    };
    return [f(0), f(8), f(4)];
  }

  // null: not a colour value. Else { digits, sure } for hex, { rgb } or { problem }.
  function colourValue(text) {
    const s = text.normalize("NFKC").trim().toLowerCase().replace(/;$/, "").trim();
    let m;
    if ((m = /^#\s*([0-9a-f]*)$/.exec(s))) return { digits: m[1], sure: true };
    if ((m = /^0x([0-9a-f]{6}|[0-9a-f]{8})$/.exec(s))) return { digits: m[1].slice(-6), sure: true };
    if (/^[0-9a-f]{3,8}$/.test(s)) return /\d/.test(s) || s.length === 6 ? { digits: s, sure: /\d/.test(s) } : null;
    if ((m = /^(rgb|hsl)a?(?:\s*\(|\s+(?=-?[\d.]))(.*)$/.exec(s))) {
      const parts = m[2].match(/-?(?:\d+\.?\d*|\.\d+)%?/g) || [];
      if (parts.length < 3) return { problem: m[1] === "rgb"
        ? "Three numbers are needed, as in rgb(151, 205, 140)." : "Three numbers are needed, as in hsl(110, 39%, 68%)." };
      const n = parts.slice(0, 3).map(parseFloat);
      if (m[1] === "hsl") return { rgb: hslToRgb(n[0], n[1] / 100, n[2] / 100), hsl: n };
      return { rgb: n.map((v, i) => byte(parts[i].endsWith("%") ? v * 2.55 : v)) };
    }
    if ((m = /^(\d{1,3})(?:\s*,\s*|\s+)(\d{1,3})(?:\s*,\s*|\s+)(\d{1,3})$/.exec(s))) {
      const n = m.slice(1).map(Number);
      if (n.every(v => v < 256)) return { rgb: n };
    }
    return null;
  }

  // Search
  function UkiyoSearch(data, startFlavour, options) {
    const href = options && options.href || (r => "#" + r.id);
    const colours = data.colours.concat(data.extra || []), byId = new Map(colours.map(c => [c.id, c]));
    const other = f => f === "day" ? "night" : "day";
    const valid = f => f === "day" ? "day" : "night";

    const field = (text, weight, sort, label) => ({ words: wordsOf(text), whole: wordsOf(text).join(""), weight, sort, label });
    const forRole = (role, flavour) => data.colours.find(c => c[flavour].roles.includes(role));

    const programs = data.ports.map(p => ({ kind: "program", item: p, fields: [
      field(p.name, 100, "name"), field(p.id, 100, "name"), field(p.group, 90, "word"),
      field(p.words, 70, "word"), field(p.about, 70, "about")] }));

    // Fields for each flavour: washi and sumi differ between night and day.
    const colourRecords = colours.map(c => {
      const own = f => {
        const v = c[f];
        if (!v) return [];                                       // the terminal background is a separate colour only by day
        const fields = [
          field(c.id, 100, "name"), field(v.japanese, 100, "name"), field(v.kanji, 100, "name"),
          field(c.slot, 95, "slot", c.slot + " in Catppuccin"), field(PLAIN[c.id], 75, "word"),
          field(v.about, 60, "about")];
        // gunjō is also written gunjou, and gunjoo.
        if (/[āīūēō]/.test(v.japanese.normalize("NFC"))) for (const long of [{ "ō": "ou", "ū": "uu" }, { "ō": "oo", "ū": "uu" }])
          fields.push(field(v.japanese.normalize("NFC").replace(/[ōū]/g, x => long[x]), 99, "name"));
        for (const r of v.roles) {
          const label = "used as " + r.replace(/_/g, "-");
          fields.push(field(r, 80, "word", label));
          if (ROLE_WORDS[r]) fields.push(field(ROLE_WORDS[r], r === "terminal" ? 78 : 75, "word", label));
        }
        for (const u of c.used) fields.push(field(u, 65, "word", u + " in code"));
        return fields;
      };
      return { kind: "colour", item: c, night: own("night"), day: own("day") };
    });
    const codeRecords = Object.keys(data.code).map(part => ({ kind: "code", item: { id: part }, fields: [
      field(part, 100, "name"), field((COVERS[part] || [])[0], 70, "about"), field((COVERS[part] || [])[1], 75, "word")] }));
    const records = programs.concat(colourRecords, codeRecords);

    // Results
    function show(record, flavour, score, label) {
      const x = record.item;
      if (record.kind === "program") {
        const r = { key: "program-" + x.id, kind: "program", id: x.id, title: x.name, detail: x.about, group: x.group, flavour, score };
        r.action = { type: "open", href: href(r) };
        r.hint = "Open";
        return r;
      }
      let c = x, title, detail, variable;
      if (record.kind === "code") {
        c = byId.get(data.code[x.id]) || forRole(data.code[x.id], flavour);
        title = x.id; detail = (COVERS[x.id] || [""])[0]; variable = "--ukiyo-code-" + x.id;
      } else {
        const own = c[flavour];
        title = c.hue ? own.japanese : c.id;
        detail = !c.hue && own.japanese ? own.japanese + ", " + own.about : own.about;
        variable = "--ukiyo-" + (c.role ? "role-" : "") + c.id;
      }
      const v = c[flavour];
      return { key: record.kind + "-" + x.id + "-" + flavour, kind: record.kind, id: x.id, title, detail, flavour, score,
        hex: v.hex, kanji: v.kanji, slot: c.slot, colour: c.id, variable, label: label || "",
        action: { type: "copy", text: v.hex }, hint: "Copy " + v.hex };
    }

    function answer(query, kind, message, results, limit) {
      const groups = [];
      for (const r of results) {
        const id = r.group_id || r.kind;
        let g = groups.find(g => g.id === id);
        if (!g) groups.push(g = { id, title: r.group_title || TITLES[r.kind] || "", total: 0, results: [] });
        delete r.group_id; delete r.group_title;
        g.total++;
        if (g.results.length < limit) g.results.push(r);
      }
      return { query, kind, message, total: results.length, first: groups.length ? groups[0].results[0] : null, groups };
    }

    // Words
    function scoreFields(fields, tokens, joined, fit) {
      let sum = 0, label = "", best = 0;
      for (const t of tokens) {
        let top = 0, extra = 0;
        for (const f of fields) {
          let here = 0;
          f.words.forEach((w, i) => { here = Math.max(here, fit(t, w, f.sort, i)); });
          if (!here) continue;
          let s = here * f.weight;
          if (here === 1 && f.words.length === 1) s += 5;       // the word is the whole field
          extra += s;
          if (s > top) { top = s; if (s > best) { best = s; label = f.label || ""; } }
        }
        if (!top) { sum = 0; break; }
        sum += top + 0.02 * (extra - top);
      }
      let score = sum / tokens.length;
      // "lazy git", "neo vim", "hyper land"
      if (tokens.length > 1) for (const f of fields) {
        if (f.sort === "about" || !f.whole) continue;
        const s = fit(joined, f.whole, f.sort) * f.weight + 5;
        if (s > 5 && s > score) { score = s; label = f.label || ""; }
      }
      return { score, label };
    }

    function match(tokens, flavour, fit, fixed) {
      const joined = tokens.join(""), found = [];
      for (const record of records) {
        let best;
        if (record.kind === "colour") {
          best = { ...scoreFields(record[flavour], tokens, joined, fit), flavour };
          if (!fixed) {
            const there = scoreFields(record[other(flavour)], tokens, joined, fit);
            there.score *= 0.93;                                 // the flavour on screen goes first
            if (there.score > best.score) best = { ...there, flavour: other(flavour) };
          }
        } else best = { ...scoreFields(record.fields, tokens, joined, fit), flavour };
        if (best.score > 0) found.push({ record, ...best });
      }
      return found;
    }

    function ranked(found) {
      const top = Math.max(...found.map(f => f.score)), best = {};
      found = found.filter(f => f.score >= top * 0.4);
      for (const f of found) best[f.record.kind] = Math.max(best[f.record.kind] || 0,
        f.score + (f.record.kind === "program" ? 5 : 0));            // programs first
      const place = new Map(found.map((f, i) => [f, i]));
      return found.sort((a, b) => a.record.kind !== b.record.kind
        ? best[b.record.kind] - best[a.record.kind] || ORDER.indexOf(a.record.kind) - ORDER.indexOf(b.record.kind)
        : b.score - a.score || place.get(a) - place.get(b))
        .map(f => show(f.record, f.flavour, Math.round(f.score * 10) / 10, f.label));
    }

    function byWords(query, flavour, limit) {
      let tokens = wordsOf(query).slice(0, MAX_WORDS), fixed = false;
      tokens = tokens.map(t => t === "dark" ? "night" : t === "light" && tokens.length < 3 && !tokens.some(o => /^(blue|green|red|pink|purple|yellow|orange|grey|gray)$/.test(o)) ? "day" : t);
      const useful = tokens.filter(t => !FILLER.has(t));
      if (tokens.length === 1 && Object.hasOwn(WHOLE, tokens[0]))
        return answer(query, "text", "", records.filter(r => r.kind === WHOLE[tokens[0]] && (r.fields || r[flavour].length)).map(r => show(r, flavour, 1)), Infinity);
      // "sakura day": the value by day, whatever is on screen.
      const named = useful.find(t => t === "night" || t === "day");
      if (named) {
        flavour = named; fixed = true;
        const rest = useful.filter(t => t !== named);
        if (!rest.length) return answer(query, "text", "", colourRecords.filter(r => r[flavour].length).map(r => show(r, flavour, 1)), Infinity);
        tokens = rest;
      } else if (useful.length) {
        // "on accent" is a role, though "on" alone says nothing
        const all = tokens.join("");
        if (!colourRecords.some(r => r[flavour].some(f => f.whole === all))) tokens = useful;
      }
      if (!tokens.length) return null;

      let found = match(tokens, flavour, clean, fixed);
      if (!found.length) found = match(tokens, flavour, (q, w, s, i) => clean(q, w, s, i) || loose(q, w, s), fixed);
      if (found.length) return answer(query, "text", "", ranked(found), limit);

      // No record has every word: take an exact name of one of them.
      if (tokens.length > 1) {
        const seen = new Map();
        for (const t of tokens) if (t.length > 1) for (const f of match([t], flavour, clean, fixed))
          if (f.score >= 90 && !seen.has(f.record)) seen.set(f.record, f);
        if (seen.size) return answer(query, "part", "No result matches every word. These match one.", ranked([...seen.values()]), limit);
      }
      return null;
    }

    // Values
    const swatches = colourRecords.flatMap(record => ["night", "day"].filter(f => record[f].length).map(flavour => {
      const { r, g, b } = record.item[flavour].rgb;
      return { record, flavour, hex: record.item[flavour].hex, lab: oklab(r, g, b) };
    }));
    const flavourTitle = f => f === "day" ? "By day" : "At night";

    function nearest(query, rgb) {
      const lab = oklab(...rgb), hex = toHex(rgb);
      const same = swatches.filter(s => s.hex === hex);
      if (same.length) return answer(query, "hex", "", same.map(s => show(s.record, s.flavour, 100)), Infinity);
      const all = swatches.map(s => ({ ...s, d: Math.hypot(lab[0] - s.lab[0], lab[1] - s.lab[1], lab[2] - s.lab[2]) }))
        .sort((a, b) => a.d - b.d);
      // The nearest by day to a pale blue is a grey, so the same hue goes first.
      const best = all[0], pair = all.find(s => s.record === best.record && s.flavour !== best.flavour);
      const results = [best.flavour, other(best.flavour)].flatMap(f => (f === best.flavour || !pair ? all.filter(s => s.flavour === f)
        : [pair, ...all.filter(s => s.flavour === f && s !== pair)]).slice(0, 3).map(s => {
        const r = show(s.record, f, Math.round(100 * (1 - Math.min(1, s.d))));
        r.distance = Math.round(s.d * 1000) / 1000;
        r.near = s === pair ? "the same colour " + (f === "day" ? "by day" : "at night") : r.distance.toFixed(3) + ", " + inWords(s.d);
        r.group_id = "near-" + f; r.group_title = "Nearest " + (f === "day" ? "by day" : "at night");
        return r;
      }));
      const out = answer(query, "near", hex + " is not in Ukiyo. These are the nearest colours, with their distance in Oklab. Below about 0.02 you would not see a difference.", results, Infinity);
      out.value = hex;
      return out;
    }

    function byValue(query, value, flavour, limit) {
      if (value.problem) return answer(query, "none", value.problem, [], limit);
      if (value.hsl) {
        // The page rounds hsl, so compare the rounded values.
        const same = swatches.filter(s => { const h = s.record.item[s.flavour].hsl; return h.h === value.hsl[0] && h.s === value.hsl[1] && h.l === value.hsl[2]; });
        if (same.length) return answer(query, "hex", "", same.map(s => show(s.record, s.flavour, 100)), limit);
      }
      if (value.rgb) return nearest(query, value.rgb);

      const d = value.digits, full = n => [0, 2, 4].map(i => parseInt(n.slice(i, i + 2), 16));
      if (!d) return answer(query, "hex", "Type a hex value, such as " + colours[0][flavour].hex + ".",
        colourRecords.filter(r => r.item.hue).map(r => show(r, flavour, 1)), Infinity);
      if (d.length === 6 || d.length === 8) return nearest(query, full(d));       // the last two of eight are alpha
      const sort = list => list.sort((a, b) => (b.flavour === flavour) - (a.flavour === flavour))
        .map(s => { const r = show(s.record, s.flavour, 90); r.group_id = "starts-" + s.flavour; r.group_title = flavourTitle(s.flavour); return r; });
      const begins = d.length < 6 ? swatches.filter(s => s.hex.startsWith("#" + d)) : [];
      if (begins.length) return answer(query, "hex", "", sort(begins), limit);
      if (d.length === 3 || d.length === 4) return nearest(query, full([...d.slice(0, 3)].map(c => c + c).join("")));
      const inside = d.length === 5 ? swatches.filter(s => s.hex.includes(d)) : [];
      if (inside.length) return answer(query, "hex", "", sort(inside), limit);
      return answer(query, "none", "No colour here begins with #" + d.slice(0, 12) + (d.length > 12 ? "…" : "") + ". A hex value has three or six digits.", [], limit);
    }

    function start(query) {
      const example = (text, detail) => ({ key: "example-" + text, kind: "example", id: text, title: text, detail,
        score: 0, action: { type: "fill", text }, hint: "Search for " + text, group_title: "You can search for" });
      return answer(query, "empty", "", [
        example("neovim", "a program, or what it is for"),
        example("matcha", "a colour, also as green or 抹茶"),
        example("comment", "a part of code"),
        example("#7aa2f7", "any hex or rgb value, for the nearest colour here")], Infinity);
    }

    function search(input, opts) {
      const flavour = valid(opts && opts.flavour || search.flavour);
      const limit = opts && opts.limit > 0 ? opts.limit : 8;
      const query = String(input == null ? "" : input).slice(0, MAX_LENGTH).replace(/\s+/g, " ").trim();
      if (!query) return start(query);

      const value = colourValue(query);
      if (value && (!value.digits || query[0] === "#" || value.sure)) return byValue(query, value, flavour, limit);
      const found = byWords(query, flavour, limit);
      if (found) return found;
      if (value) return byValue(query, value, flavour, limit);   // "facade" is also a hex value

      const shown = query.length > 40 ? query.slice(0, 40) + "…" : query;
      return Object.assign(answer(query, "none", "There is nothing for “" + shown + "”.", [], limit), { lost: true });
    }
    search.flavour = valid(startFlavour);
    return search;
  }

  root.UkiyoSearch = UkiyoSearch;
  if (typeof module !== "undefined" && module.exports) module.exports = UkiyoSearch;
})(typeof window !== "undefined" ? window : globalThis);
