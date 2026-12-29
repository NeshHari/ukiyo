// The search of the website: node tests/search.js
"use strict";
const assert = require("assert"), fs = require("fs"), path = require("path"), vm = require("vm");
const read = p => fs.readFileSync(path.join(__dirname, p), "utf8");
const page = { window: {} };
vm.runInNewContext(read("../site/data.js"), page);
const data = page.window.UKIYO, UkiyoSearch = require("../site/search.js");
const night = UkiyoSearch(data, "night"), day = UkiyoSearch(data, "day");

// query, "kind id flavour" of the first result (or null), kind of answer, most results allowed
const cases = [
  // programs
  ["neovim", "program neovim"], ["nvim", "program neovim"], ["neo vim", "program neovim"], ["vim", "program vim"],
  ["vi", "program vim"], ["ghosty", "program ghostty", "text", 1], ["gohstty", "program ghostty", "text", 1],
  ["hyperland", "program hyprland", "text", 1], ["hyper", "program hyprland", "text", 1], ["hyper land", "program hyprland"],
  ["lazy git", "program lazygit", "text", 1], ["lazygti", "program lazygit", "text", 1], ["LAZYGIT", "program lazygit"],
  ["kity", "program kitty", "text", 1], ["tmx", "program tmux", "text", 1], ["alacrity", "program alacritty", "text", 1],
  ["starhsip", "program starship", "text", 1], ["rg", "program ripgrep"], ["grep", "program ripgrep"], ["htop", "program btop"],
  ["tldr", "program tealdeer"], ["man", "program tealdeer"], ["ls", "program ls-colors"], ["kubectl", "program k9s"],
  ["haskell", "program xmonad"], ["ctrl-r", "program atuin"], ["json", "program jq"], ["prompt", "program starship"],
  ["terminal", "program ghostty"], ["editor", "program neovim"], ["window manager", "program hyprland"],
  ["color scheme for neovim", "program neovim"], ["how do I use ghostty on mac", "program ghostty", "part", 1],
  // colours
  ["sakura", "colour sakura night"], ["gunjo", "colour gunjo night"], ["gunjō", "colour gunjo night"],
  ["gunjo\u0304", "colour gunjo night"], ["gunjou", "colour gunjo night"], ["群青", "colour gunjo night"], ["kikyou", "colour kikyo night"],
  ["藤", "colour fuji night"], ["green", "colour matcha night"], ["grean", "colour matcha night"], ["mauve", "colour fuji night"],
  ["teal", "colour seiji night"], ["orange", "colour kaki night"], ["persimmon", "colour kaki night"],
  ["vermillion", "colour shu night"], ["gray", "colour mist2 night"], ["base", "colour ground1 night"],
  ["washi", "colour ink1 night"], ["sumi", "colour ground3 night"], ["washi day", "colour ground1 day"],
  ["sakura day", "colour sakura day"], ["light blue", "colour hanada night"], ["accent", "colour kincha night"],
  ["on-accent", "colour ground3 night"], ["background", "colour ground3 night"], ["error", "colour shu night"],
  ["#fdf9f0", "colour terminal day", "hex", 1], ["background day", "colour terminal day"], ["strings by day", "code string day"], ["light", "colour hada day"],
  ["dark", "colour hada night"], ["install", "program neovim"], ["rgb 149 216 115", "colour matcha night", "hex", 1],
  // parts of code
  ["keyword", "code keyword night"], ["key word", "code keyword night"], ["comments", "code comment night"],
  ["strings", "code string night"], ["regex", "code escape night"], ["number", "code constant night"],
  ["class", "code type night"], ["variables", "code text night"], ["method", "code function night"], ["fucntion", "code function night"],
  // values
  ["#95d873", "colour matcha night", "hex", 1], ["95D873", "colour matcha night", "hex", 1], ["#136b2d", "colour matcha day", "hex", 1],
  ["＃95d873", "colour matcha night", "hex", 1], ["#95d873ff", "colour matcha night", "hex", 1], ["0xff95d873", "colour matcha night", "hex", 1],
  ["#95d", "colour matcha night", "hex", 1], ["#0", "colour ground2 night", "hex"], ["rgb(149, 216, 115)", "colour matcha night", "hex", 1],
  ["rgb(149 216 115 / 50%)", "colour matcha night", "hex", 1], ["149, 216, 115", "colour matcha night", "hex", 1],
  ["hsl(100, 56%, 65%)", "colour matcha night", "hex", 1], ["#95d874", "colour matcha night", "near", 6], ["#000", "colour ground3 night", "near", 6],
  ["#fff", "colour terminal day", "near", 6], ["rgb(999,-5,0)", "colour shu day", "near", 6], ["#7aa2f7", "colour gunjo night", "near", 6],
  // nothing, nonsense and malice
  ["", "example neovim", "empty"], ["   \t\n ", "example neovim", "empty"], [null, "example neovim", "empty"],
  ["#", "colour hada night", "hex", 14], ["rgb(", null, "none"], ["#fffffff", null, "none"], ["#ggg", null, "none"],
  ["<b>", "program bat"], ["<script>alert(1)</script>", null, "none"], [".*", null, "none"], ["\\", null, "none"], ["(?:", null, "none"],
  ["[", null, "none"], ["$^", null, "none"], ["__proto__", null, "none"], ["constructor", "code type night"], ["🌊", null, "none"],
  ["z".repeat(100000), null, "none"], ["lazy ".repeat(5000), "program lazygit"],
  // programs without a port, and words that are nearly something
  ...["vscode", "emacs", "wezterm", "iterm", "sway", "nano", "zed", "atom", "rust", "micro", "mocha", "python", "warp", "nord",
    "slack", "konsole", "firefox", "waybar", "rofi", "obsidian", "bad", "xyzzy", "asdfgh", "qwerty"].map(q => [q, null, "none"]),
];

let failed = 0, slowest = 0;
const check = (name, f) => { try { f(); } catch (e) { failed++; console.log("FAILED  " + name + "\n        " + e.message.replace(/\n+/g, " ")); } };
for (const [query, first, kind, most] of cases) check(JSON.stringify(query === null ? null : query.slice(0, 40)), () => {
  const t = performance.now(), a = night(query);
  slowest = Math.max(slowest, performance.now() - t);
  const f = a.first, got = f && [f.kind, f.id].concat(/colour|code/.test(f.kind) ? f.flavour : []).join(" ");
  assert.strictEqual(got, first);
  assert.strictEqual(a.kind, kind || "text");
  if (most) assert.ok(a.total <= most, a.total + " results, at most " + most);
  if (!f) assert.ok(a.message, "no message");
  assert.ok(a.message.length < 220, "long message");
  const all = a.groups.flatMap(g => g.results);
  assert.strictEqual(new Set(all.map(r => r.key)).size, all.length, "a result twice");
  for (const r of all) assert.ok(r.title && r.hint && r.action && !/undefined|\[object/.test(JSON.stringify(r)));
});

let more = 0;
const also = (name, f) => { more++; check(name, f); };
also("by day the values are by day", () => assert.strictEqual(day("sakura").first.hex, "#a7135d"));
also("by day the accent is shu", () => assert.strictEqual(day("accent").first.id, "shu"));
also("by day washi is the ground", () => assert.strictEqual(day("washi").first.id, "ground1"));
also("a comment is mist2 at night, mist1 by day", () =>
  assert.deepStrictEqual([night("comment").first.colour, day("comment").first.colour], ["mist2", "mist1"]));
also("beside the nearest colour stands the same one of the other flavour", () => {
  const g = night("#7aa2f7").groups; assert.strictEqual(g[1].results[0].hex, "#133daa"); assert.strictEqual(g[1].results[0].near, "the same colour by day");
});
also("the flavour can change", () => {
  const s = UkiyoSearch(data, "night"); s.flavour = "day";
  assert.strictEqual(s("sakura").first.flavour, "day");
  assert.strictEqual(s("sakura", { flavour: "night" }).first.flavour, "night");
});
also("the distance is right", () => {
  // #7aa2f7 to gunjo, by the matrices at bottosson.github.io/posts/oklab
  const r = night("#7aa2f7").first;
  assert.ok(Math.abs(r.distance - 0.021) < 0.001, String(r.distance)); assert.strictEqual(r.near, "0.021, close");
  assert.ok(night("#95d874").first.distance < 0.02);
  assert.ok(Math.abs(Math.max(...night("#000").groups.flatMap(g => g.results.map(r => r.distance)))) < 1);
});
also("every colour is found by each of its names and values", () => {
  for (const c of data.colours) for (const f of ["night", "day"]) {
    for (const q of [c.id, c[f].hex, c[f].hex.slice(1), `rgb(${c[f].rgb.r}, ${c[f].rgb.g}, ${c[f].rgb.b})`, c.slot].concat(c.hue ? [c[f].japanese, c[f].kanji] : []))
      assert.ok(night(q).groups.some(g => g.results.some(r => r.colour === c.id)), q + " does not find " + c.id);
    assert.strictEqual(night(c[f].hex).first.colour, c.id);
  }
});
also("every program is first by its name, its id and each start of three letters finds it", () => {
  for (const p of data.ports) {
    assert.strictEqual(night(p.name).first.id, p.id); assert.strictEqual(night(p.id).first.id, p.id);
    if (p.id.length > 3) assert.ok(night(p.id.slice(0, 3)).groups.some(g => g.results.some(r => r.id === p.id)), p.id.slice(0, 3));
  }
});
also("whole kinds", () => {
  assert.strictEqual(night("programs").total, data.ports.length);
  assert.strictEqual(night("programs").groups[0].results.length, data.ports.length);
  assert.strictEqual(night("colours").total, data.colours.length);
});
also("the limit holds, and the total tells the rest", () => {
  const g = night("terminal", { limit: 2 }).groups[0];
  assert.deepStrictEqual([g.results.length, g.total], [2, 6]);
});
also("typing errors do not flood: one letter wrong in any program name", () => {
  let most = 0;
  for (const p of data.ports) if (/^[a-z]{5,}$/.test(p.id)) for (let i = 1; i < p.id.length; i++) {
    const q = p.id.slice(0, i) + "q" + p.id.slice(i + 1), a = night(q);
    assert.ok(a.first && a.first.id === p.id, q + " gives " + (a.first && a.first.id)); most = Math.max(most, a.total);
  }
  assert.ok(most <= 4, most + " results");
});
console.log(`${cases.length + more - failed} of ${cases.length + more} passed; ${cases.length} queries, the slowest ${slowest.toFixed(1)} ms`);
process.exitCode = failed ? 1 : 0;
