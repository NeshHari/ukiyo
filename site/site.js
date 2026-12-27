/* The website. ./build makes its data, data.js. */
(() => {
'use strict'
const U = window.UKIYO, REPO = 'https://github.com/NeshHari/ukiyo'
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)]
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const upper = s => s[0].toUpperCase() + s.slice(1)
const lower = s => s.replace(/^[A-Z]/, c => c.toLowerCase())
const still = matchMedia('(prefers-reduced-motion: reduce)'), small = matchMedia('(max-width: 900px)')
const root = document.documentElement, hero = $('#hero'), base = $('.base')
const colour = Object.fromEntries(U.colours.map(c => [c.id, c]))
const flip = f => f === 'night' ? 'day' : 'night'

/* Parts of code */
const parts = {
  keyword: ['Keywords', 'Such as if, return and import.'],
  function: ['Functions', 'Bold where one is defined.'],
  type: ['Types', 'Bold where one is defined.'],
  string: ['Strings', 'An escape in a string has the colour seiji.'],
  constant: ['Numbers and constants', 'Also true and false.'],
  property: ['Fields and keys', 'Of objects, structs and tables.'],
  builtin: ['self, macros and decorators', 'Also this, and annotations.'],
  escape: ['Escapes and links', 'Such as \\n in a string.'],
  module: ['Modules', 'Also namespaces and packages.'],
  parameter: ['Parameters', 'In italics, slightly fainter than the text.'],
  text: ['Variables', 'And every name without a colour of its own.'],
  operator: ['Operators', 'Fainter than the text.'],
  punctuation: ['Brackets and commas', 'Fainter than the text.'],
  comment: ['Comments', 'In italics, with a contrast of at least 4.5:1.'],
}
const roleWords = { accent: 'accent', focus: 'focus', error: 'errors', urgent: 'urgent things', tab: 'tabs', warning: 'warnings', success: 'success', text: 'text', soft: 'soft text', comment: 'comments', faint: 'faint text', line: 'lines', tab_rest: 'other tabs', hover: 'the row under the pointer', unfocus: 'unfocused borders', surface: 'panels', ground: 'the background of windows', terminal: 'the background of code', raised: 'raised parts', on_accent: 'text on the accent', shadow: 'shadows' }
/* Comments have a different grey by day. */
const of = (part, f) => { const id = U.code[part]; return colour[id] || U.colours.find(c => c[f].roles.includes(id)) }
document.head.append(Object.assign(document.createElement('style'), { textContent: Object.keys(parts).map(p => {
  const ink = `var(--ukiyo-code-${p})`, tint = `color-mix(in srgb,${ink} 17%,transparent)`
  const same = ['punctuation', 'operator'].includes(p) ? '' : `.hero[data-part=${p}] .${p}{background-color:${tint};box-shadow:0 0 0 .13em ${tint}}`
  return `.${p}{color:${ink}}${same}.hero .${p}.at{background-color:${ink};color:var(--ukiyo-role-terminal);box-shadow:0 0 0 .13em ${ink}}.sheet[data-part=${p}],.strip[data-part=${p}]{--c:${ink}}`
}).join('') }))

/* Code */
const samples = Object.fromEntries(Object.entries(U.samples).map(([k, html]) => [k, html.trim().split('\n').map(l => {
  const t = document.createElement('template'); t.innerHTML = l
  const lead = (t.content.textContent.match(/^ */) || [''])[0].length
  let out = ''
  for (const n of t.content.childNodes) {
    if (n.nodeType === 3) out += n.data.replace(/[^\s]+/g, w => `<span class="text" data-p="text">${esc(w)}</span>`)
    else { n.dataset.p = n.classList[0]; out += n.outerHTML }
  }
  return `<span class="line" style="--i:${lead}">${out}</span>`
}).join('')]))
let lang = Object.keys(samples)[0]
const langs = $('#langs')
langs.innerHTML = Object.keys(samples).map(k => `<button data-lang="${k}">${k}</button>`).join('')

/* Horizon */
const own = matchMedia('(prefers-color-scheme: dark)')
let under = own.matches ? 'night' : 'day', top                   // below the horizon: the system's flavour
let y = 0, aim = 0, speed = 0, wave = 0, phase = 0, H = 0, W = 0, G = 0, lines = [], raf = 0, last = 0, held = false, mode = 'both', cut = -1
let R = 0, lo = 0, hi = 0, place = 0, hand = null, off = 0, stiff = 7   // disc: radius, limits, position

function clone() {
  if (top) top.remove()
  top = base.cloneNode(true)
  top.className = 'sheet top'; top.setAttribute('aria-hidden', 'true'); top.inert = true
  $$('[tabindex]', top).forEach(e => e.removeAttribute('tabindex'))
  top.dataset.ukiyo = flip(under)
  base.after(top)
}
const both = f => [base, top].forEach(s => s && f(s))
function measure() {
  W = hero.clientWidth; H = base.offsetHeight
  const o = hero.getBoundingClientRect().top
  G = below.getBoundingClientRect().top - o
  lines =$$('.line', base).map(l => { const r = l.getBoundingClientRect(); return { a: r.top - o, b: r.bottom - o, blank: !l.textContent.trim() } })
  R = $('.disc', base).offsetWidth / 2; lo = lines[0].a + R + (small.matches ? 0 : 14); hi = Math.max(lo, H - R - 20)
  bars()
}
const within = v => Math.max(lo, Math.min(hi, v))
/* Snaps to an empty line if one is near, else between two lines */
function rest(v) {
  if (v < lines[0].a) return v < lines[0].a / 2 ? 0 : lines[0].a
  if (v > lines.at(-1).b) return v > (lines.at(-1).b + H) / 2 ? H : lines.at(-1).b
  let best = 0, d = 1e9
  for (const l of lines) for (const [p, w] of l.blank ? [[(l.a + l.b) / 2, .4]] : [[l.a, 1], [l.b, 1]]) if (Math.abs(p - v) * w < d) { d = Math.abs(p - v) * w; best = p }
  return best
}
function middle() { const b = lines.filter(l => l.blank).map(l => (l.a + l.b) / 2), m = Math.min(H, innerHeight) * .5; return b.sort((p, q) => Math.abs(p - m) - Math.abs(q - m))[0] }
/* While the horizon passes the rest of the page and the bar, a copy in the other flavour lies on each. */
const below = $('.rest'), dock = $('.dock')
let copies = []
function cover() {
  if (copies.length) return
  for (const e of [below, dock]) {
    const c = e.cloneNode(true), sway = e.getAnimations({ subtree: true }).filter(a => a.animationName)
    c.classList.add('over'); c.setAttribute('aria-hidden', 'true'); c.inert = true; c.dataset.ukiyo = flip(under)
    $$('[id]', c).forEach(i => i.removeAttribute('id'))
    if (e === below) { shift($('.pane', c), flip(under)); e.append(c) } else e.after(c)
    for (const s of ['.index', '.kinds', '.pre pre']) $$(s, c).forEach((x, i) => { const o = $$(s, e)[i]; x.scrollTop = o.scrollTop; x.scrollLeft = o.scrollLeft })
    c.getAnimations({ subtree: true }).filter(a => a.animationName).forEach((a, i) => { if (sway[i]) a.currentTime = sway[i].currentTime })
    copies.push(c)
  }
}
function page(f, keep) {
  if (root.dataset.ukiyo !== f) { root.dataset.ukiyo = f; shift() }
  if (!keep) { copies.forEach(c => c.remove()); copies = [] }
}
const seen = () => { const t = -hero.getBoundingClientRect().top; return [t, t + innerHeight] }   // the window, from the top of the hero
const edge = (dy, w) => {
  const p = [`0 ${-dy - 40}px`, `${w}px ${-dy - 40}px`]
  if (wave < .2) p.push(`${w}px ${y - dy}px`, `0 ${y - dy}px`)
  else for (let i = 48; i >= 0; i--) { const x = w * i / 48; p.push(`${x}px ${y - dy + wave * (Math.sin(x / 150 + phase) + .45 * Math.sin(x / 67 - phase * 1.4))}px`) }
  return `polygon(${p.join()})`
}
function draw() {
  const [t] = seen()
  place = hand ?? within(y) + off
  hero.style.setProperty('--d', place + 'px')
  if (!raf) hero.classList.toggle('flip', place + R + 230 > H)   // only while the note is hidden
  top.style.clipPath = y >= H && !raf ? 'none' : edge(0, W)
  if (copies.length) { copies[0].style.clipPath = edge(G, W); copies[1].style.clipPath = edge(t, W) }
  const mid = lines.findIndex(l => l.a + 4 < y && l.b - 4 > y)
  if (mid !== cut) { cut = mid; both(s => $$('.line', s).forEach((l, i) => l.classList.toggle('cut', i === mid))) }
}
function state() {
  const now = aim < 1 ? under : aim >= H - 1 ? flip(under) : 'both', b = $('[aria-pressed=true]', base.querySelector('.light'))
  mode = now
  if (b?.dataset.light !== mode) { both(s => $$('[data-light]', s).forEach(b => b.setAttribute('aria-pressed', b.dataset.light === mode))); bars() }
  const s =$('.disc', base), n = lines.filter(l => l.b <= aim + 2).length
  s.setAttribute('aria-valuenow', Math.round(100 * aim / H))
  s.setAttribute('aria-valuetext', aim < 1 ? `all ${under}` : aim >= H - 1 ? `all ${flip(under)}` : `${flip(under)} down to line ${n}`)
  turn()
}
/* Line under Night, Both or Day */
function bars() {
  const b = $('.base .light [aria-pressed=true]'); if (!b) return
  both(s => { const g = $('.light', s).style; g.setProperty('--x', b.offsetLeft + 'px'); g.setProperty('--w', b.offsetWidth + 'px') })
}
/* Where the horizon goes, at most just outside the window */
function goal() {
  const [t, b] = seen()
  return aim >= H - 1 ? Math.max(H, Math.min(b, H + below.offsetHeight)) + 40 : aim < t || aim < 1 ? Math.max(0, t) - 40 : aim
}
function arrive() {
  cancelAnimationFrame(raf); raf = 0; y = aim; wave = speed = 0; stiff = 7
  if (!held) off = 0
  page(aim >= H - 1 ? flip(under) : under); draw(); hero.classList.remove('going')
}
/* Critically damped spring, independent of the frame rate */
function tick(now) {
  const dt = Math.min(.1, Math.max(.001, (now - last) / 1000)), to = goal(), out = to !== aim
  const k = stiff = Math.min(!held ? 7 : out ? 12 : 45, stiff + 120 * dt)   // stiffer while held
  last = now; if (!held) off *= Math.exp(-14 * dt)
  const x = y - to, m = (speed + k * x) * dt, e = Math.exp(-k * dt)
  y = to + (x + m) * e; speed = (speed - k * m) * e
  phase += dt * 6; wave += (Math.min(13, Math.abs(speed) * .025) - wave) * (1 - Math.exp(-9 * dt))
  const there = (out ? Math.abs(y - to) < 20 : Math.abs(y - to) < .3 && wave < .2) && (held || Math.abs(off) < .3)
  if (there && !(held && !out)) return arrive()
  raf = requestAnimationFrame(tick); draw()
}
function go(v, now) {
  aim = Math.max(0, Math.min(H, v)); state()
  if (now || still.matches) return arrive()
  const whole = root.dataset.ukiyo !== under, [t, b] = seen()
  if (!raf) {
    if (y === aim && !held) return off ? back() : arrive()
    if (whole && aim >= H - 1) return
    if (whole) { cover(); y = Math.max(H, Math.min(b, H + below.offsetHeight)) + 20; page(under, true) }
    y = Math.max(y, Math.min(t, H) - 20)                         // skip what is out of view
    if (aim >= H - 1) cover()
    last = performance.now(); speed = 0; raf = requestAnimationFrame(tick); hero.classList.add('going'); draw()
    const was = raf
    setTimeout(() => { if (raf === was) arrive() }, 400)         // a hidden window draws no frames
  }
  if (aim >= H - 1 && !copies.length) { cover(); draw() }
}
function write() {                                               // new code, same horizon
  const f = H ? aim / H : null
  $('.code', base).innerHTML = samples[lang]
  $('.pick span', base).textContent = lang; $('.pick', base).setAttribute('aria-label', 'Language: ' + lang)
  $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang))
  root.dataset.ukiyo ||= under; base.dataset.ukiyo = under
  at = null; cut = -1; show(null); clone(); measure()
  if (f === null) return
  if (f === 0 || f >= .999) go(f === 0 ? 0 : H, true); else { draw(); go(middle()) }
  both(s => appear($('.code', s)))
}
const appear = e => { if (!still.matches) e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, easing: 'ease-out' }) }
own.addEventListener('change', () => { const m = mode; under = own.matches ? 'night' : 'day'; page(under); write(); go(m === 'both' ? middle() : m === under ? 0 : H, true) })

/* A word and its colour */
let at = null, pin = null, later = 0
function show(part) {
  const n = part && of(part, 'night'), d = part && of(part, 'day')
  if (part) hero.dataset.part = part; else delete hero.dataset.part
  const same = n && n.night.kanji === d.day.kanji
  const disc = part ? `${same && n.night.kanji ? `<span class="kanji" lang="ja">${n.night.kanji}</span>` : ''}<span class="hx f-night">${n.night.hex}</span><span class="hx f-day">${d.day.hex}</span>` : ''
  const nn = part && (n.night.japanese || n.id), dn = part && (d.day.japanese || d.id)
  const touch = matchMedia('(hover: none)').matches
  const note = part && !small.matches ? `<b><span class="f-night">${nn}</span><span class="f-day">${dn}</span></b><i>${parts[part][0]}</i>${parts[part][1]}`
    : `Drag the disc.<br>${touch ? 'Tap a word to see its colour' : 'Click a word to copy its colour'}.`
  both(s => { if (part) s.dataset.part = part; else delete s.dataset.part; $('.disc', s).innerHTML = disc; $('.note', s).innerHTML = note })
  const bar = $('#strip')
  if (bar.hidden && part && !still.matches) bar.animate([{ translate: '0 100%' }, { translate: '0' }], { duration: 220, easing: 'cubic-bezier(.3, .7, .1, 1)' })
  bar.hidden = !part
  if (part) {
    bar.dataset.part = part; const f = at ? flavourAt(at) : root.dataset.ukiyo, c = f === 'day' ? d.day : n.night; bar.dataset.ukiyo = f
    bar.innerHTML = `<div><u></u><b>${c.japanese || (f === 'day' ? d : n).id} <span lang="ja">${c.kanji}</span></b><button data-copy="${c.hex}">${c.hex}</button></div><p>${parts[part][0]}. ${parts[part][1]}</p>`
  }
}
const words = s => $$('[data-p]', s)
function point(el) {
  clearTimeout(later)
  if (el === at) return
  both(s => $$('.at', s).forEach(e => e.classList.remove('at')))
  at = el
  if (!el) return show(null)
  const i = words(base).indexOf(el); both(s => words(s)[i]?.classList.add('at'))
  show(el.dataset.p)
}
const leave = () => { clearTimeout(later); later = setTimeout(() => point(pin), 700) }
const flavourAt = el => { const r = el.getBoundingClientRect(); return (r.top + r.bottom) / 2 - hero.getBoundingClientRect().top < y ? flip(under) : under }
async function take(el) {
  const f = flavourAt(el), hex = of(el.dataset.p, f)[f].hex, ok = await copy(hex)
  setTimeout(() => { if (at === el) show(el.dataset.p) }, 1500)
  if (!small.matches) both(s => { $('.note', s).innerHTML = `<b>${ok ? 'Copied' : 'Not copied'}</b><i>${hex}</i>The ${f}’s colour for ${lower(parts[el.dataset.p][0])}.` })
}

/* Mouse, touch and keys */
const code = $('.code', base), disc = $('.disc', base)
code.addEventListener('pointerover', e => { if (e.pointerType === 'touch' || held) return; const t = e.target.closest('[data-p]'); if (t) point(t) })
code.addEventListener('pointerleave', e => { if (e.pointerType !== 'touch') leave() })
code.addEventListener('click', e => {
  const t = e.target.closest('[data-p]')
  if (String(getSelection())) return
  if (!t) { pin = null; return point(null) }
  pin = t; point(t); if (!small.matches && matchMedia('(hover: hover)').matches) take(t)
})
document.addEventListener('click', e => { if (pin && !e.target.closest('.code, .strip')) { pin = null; point(null) } })
code.addEventListener('keydown', e => {
  const all = words(base), i = all.indexOf(at); let n
  if (e.key === 'ArrowRight') n = all[Math.min(all.length - 1, i + 1)]
  else if (e.key === 'ArrowLeft') n = all[Math.max(0, i - 1)]
  else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    const rows = $$('.line', base).filter(l => $('[data-p]', l)), r = rows.indexOf(at?.closest('.line')) + (e.key === 'ArrowDown' ? 1 : -1), x = at ? at.offsetLeft : 0
    n = rows[r] ? words(rows[r]).sort((a, b) => Math.abs(a.offsetLeft - x) - Math.abs(b.offsetLeft - x))[0] : at || all[0]
  } else if (e.key === 'Enter' && at) return take(at)
  else if (e.key === 'Escape') { pin = null; return point(null) }
  else return
  e.preventDefault(); pin = n; point(n)
  const f = flavourAt(n); say(`${n.textContent}: ${parts[n.dataset.p][0]}, ${of(n.dataset.p, f)[f].japanese || of(n.dataset.p, f).id}`)
})
code.addEventListener('blur', e => { if ($('#strip').contains(e.relatedTarget)) return; pin = null; point(null) })
$('#strip').addEventListener('mousedown', e => e.preventDefault())   // keep the focus in the code
let grip = 0
/* The horizon follows the disc. Pulled past the top or the bottom, it leaves the page. */
function pull(p) {
  const past = Math.max(14, R * .3), give = v => 12 * (1 - Math.exp(-v / 40)), top = aim < 1, end = aim >= H - 1
  hand = p < lo ? lo - give(lo - p) : p > hi ? hi + give(p - hi) : p
  const to = p < lo - past ? 0 : p > hi + past ? H : (top && p < lo + 4) || (end && p > hi - 4) ? aim : within(p)
  if (to !== aim) go(to); else if (!raf) draw()
}
function back() {                                                // the disc returns to its limit
  let t = performance.now()
  const step = now => { if (held || raf) return; off *= Math.exp(-14 * Math.min(.1, (now - t) / 1000)); t = now; if (Math.abs(off) < .3) off = 0; draw(); if (off) requestAnimationFrame(step) }
  requestAnimationFrame(step)
}
disc.addEventListener('pointerdown', e => {
  if (e.button) return
  e.preventDefault(); disc.focus({ focusVisible: false, preventScroll: true }); disc.setPointerCapture(e.pointerId)
  held = true; root.classList.add('held'); grip = place - e.clientY - scrollY; if (raf) pull(place)
})
disc.addEventListener('pointermove', e => { if (held) pull(grip + e.clientY + scrollY) })
const drop = () => { if (held) { held = false; root.classList.remove('held'); off = place - within(y); hand = null; go(rest(aim)) } }
disc.addEventListener('pointerup', drop); disc.addEventListener('pointercancel', drop)
const stops = () => [...new Set([0, ...lines.flatMap(l => l.blank ? [(l.a + l.b) / 2] : [l.a, l.b]), H])].sort((a, b) => a - b)
disc.addEventListener('keydown', e => {
  const n = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1, PageDown: 6, PageUp: -6 }[e.key]
  if (n) {
    e.preventDefault(); const s = stops(); let v = aim
    for (let i = Math.abs(n); i--;) v = (n > 0 ? s.find(p => p > v + 1) : s.filter(p => p < v - 1).at(-1)) ?? v
    go(v)
  }
  if (e.key === 'Home') { e.preventDefault(); go(0) } if (e.key === 'End') { e.preventDefault(); go(H) }
})
base.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return
  if (b.matches('.pick')) fold(langs.classList.contains('open'), !e.detail)
  if (b.dataset.light) go(b.dataset.light === 'both' ? middle() : b.dataset.light === under ? 0 : H)
  if (b.dataset.do === 'find') find()
})
/* Languages */
function fold(shut, keys) {
  const b = $('.pick', base), o = hero.getBoundingClientRect(), r = b.getBoundingClientRect()
  if (!shut) { langs.dataset.ukiyo = flavourAt(b); langs.style.top = r.bottom - o.top + 6 + 'px'; langs.style.left = r.left - o.left - 14 + 'px' }
  langs.classList.toggle('open', !shut)
  both(s => $('.pick', s).setAttribute('aria-expanded', !shut))
  if (keys) (shut ? b : $('[aria-pressed=true]', langs)).focus()
}
langs.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; fold(true, !e.detail); if (b.dataset.lang !== lang) { lang = b.dataset.lang; write() } })
langs.addEventListener('keydown', e => {
  const all = $$('button', langs), i = all.indexOf(document.activeElement), row = all.filter(b => b.offsetTop === all[0].offsetTop).length
  const n = { ArrowRight: i + 1, ArrowLeft: i - 1, ArrowDown: i + row, ArrowUp: i - row, Home: 0, End: all.length - 1 }[e.key]
  if (n === undefined) return
  e.preventDefault(); all[n]?.focus()
})
document.addEventListener('pointerdown', e => { if (langs.classList.contains('open') && !e.target.closest('#langs, .pick')) fold(true) })
addEventListener('keydown', e => { if (e.key === 'Escape' && langs.classList.contains('open')) fold(true, true) })
langs.addEventListener('focusout', e => { if (e.relatedTarget && !e.relatedTarget.closest('#langs, .pick')) fold(true) })

/* Hover and focus, repeated on the upper sheet */
const hot = 'a, button, .disc, .code'
const mirror = (cls, on) => e => { const t = e.target.closest?.(hot); if (!t) return; const m = $$(hot, top)[$$(hot, base).indexOf(t)]; m?.classList.toggle(cls, on && (cls === 'hov' ? t.matches('a, button') : t.matches(':focus-visible'))) }
base.addEventListener('focusin', mirror('foc', true)); base.addEventListener('focusout', mirror('foc', false))
base.addEventListener('pointerover', mirror('hov', true)); base.addEventListener('pointerout', mirror('hov', false))

/* Copying */
/* An open dialog mutes the page's live region, so it has its own. */
const say = t => { const l = $(box.open ? '#live2' : '#live'); l.textContent = ''; setTimeout(() => { l.textContent = t }, 50) }
function copy(t) {                                               // resolves to true if it worked
  const old = () => { const a = document.createElement('textarea'), f = document.activeElement; a.value = t; a.style.cssText = 'position:fixed;opacity:0'; (box.open ? box : document.body).append(a); a.select(); const ok = document.execCommand('copy'); a.remove(); f?.focus?.({ preventScroll: true }); return ok }
  const done = navigator.clipboard && isSecureContext ? navigator.clipboard.writeText(t).then(() => true, old) : Promise.resolve(old())
  return done.then(ok => { say(ok ? 'Copied ' + t : 'Not copied. Select the text and copy it by hand.'); if (ok) thanks(); return ok })
}
function told(b, text) { if (b.dataset.was) return; b.dataset.was = b.textContent; b.style.minWidth = b.offsetWidth + 'px'; b.textContent = text; setTimeout(() => { b.textContent = b.dataset.was; delete b.dataset.was }, 1200) }
document.addEventListener('click', e => { const b = e.target.closest('[data-copy]'); if (b) copy(b.dataset.copy).then(ok => told($('.hx', b) || b, ok ? 'Copied' : 'Not copied')) })

/* Star reminder: once in each browser, after the first copy or download, or a minute on the page */
const star = $('#star')
let asking = false
function thanks() {
  try { if (asking || localStorage.getItem('ukiyo-star')) return } catch { return }
  asking = true; setTimeout(remind, 1800)
}
function remind() {
  if (document.hidden || box.open || $('#strip').offsetHeight || raf) return setTimeout(remind, 2000)   // not in the way of anything
  try { localStorage.setItem('ukiyo-star', '1') } catch { return }
  star.hidden = false
  if (!still.matches) star.animate([{ opacity: 0, translate: '0 12px' }, { opacity: 1, translate: '0' }], { duration: 260, easing: 'cubic-bezier(.3, .7, .1, 1)' })
  setTimeout(function away() { if (star.matches(':hover, :focus-within')) setTimeout(away, 3000); else star.hidden = true }, 20000)
}
star.addEventListener('click', e => { if (e.target.closest('a, button')) star.hidden = true })
document.addEventListener('click', e => { if (e.target.closest('a[download]')) thanks() })
setTimeout(thanks, 60000)

/* Programs */
const ADD = REPO + '/blob/main/ports/README.md#add-a-port'
const pane = $('.pane'), index = $('.index'), sorted = [...U.ports].sort((a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }))
let port = 'ghostty', kind = ''
$('.kinds').innerHTML = [['', 'All', U.ports.length], ...U.groups.map(g => [g, g, U.ports.filter(p => p.group === g).length])].map(([id, name, n]) => `<button data-kind="${id}">${name}<small>${n}</small></button>`).join('')
$('.add').innerHTML = `Yours is missing? <a href="${ADD}">Add a port</a>`
function fill(k) {
  kind = k; $$('[data-kind]').forEach(b => b.setAttribute('aria-pressed', b.dataset.kind === k))
  index.innerHTML = sorted.filter(p => !k || p.group === k).map(p => `<button data-port="${p.id}"><b>${p.name}</b><span>${p.about}</span></button>`).join('')
  index.scrollTop = 0; chosen()
  const rail = $('.kinds'), a = rail.getBoundingClientRect(), b = $(`[data-kind="${k}"]`).getBoundingClientRect()
  rail.scrollLeft += b.left - a.left - (a.width - b.width) / 2      // on phones the kinds are one scrolling row
}
function chosen() {
  const all = $$('[data-port]', index), on = all.find(b => b.dataset.port === port)
  all.forEach(b => { b.setAttribute('aria-pressed', b === on); b.tabIndex = b === (on || all[0]) ? 0 : -1 })
  if (on &&(on.offsetTop < index.scrollTop || on.offsetTop + on.offsetHeight > index.scrollTop + index.clientHeight)) index.scrollTop = on.offsetTop - index.clientHeight / 2
}
function program(id, move) {
  port = id; const p = U.ports.find(p => p.id === id)
  const flat = p.files.every(f => f.split('/').length === 3)      // files in subfolders: link to the folder
  pane.innerHTML = `<h3>${p.name}</h3><p class="about">${p.about}</p>
    <p class="files">${flat ? p.files.map(f => `<a href="${f}" download>${f.slice(`ports/${id}/`.length)}</a>`).join('') : `<a href="${REPO}/tree/main/ports/${id}">ports/${id}</a>`}</p>${p.how}`
  $$('pre', pane).forEach(pre => {
    const d = document.createElement('div'), b = document.createElement('button'); d.className = 'pre'; b.textContent = 'Copy'; pre.replaceWith(d); d.append(pre, b)
    pre.firstChild.innerHTML = pre.firstChild.innerHTML.replace(/("[^"\n]*")|(--\s.*)$/gm, (m, s, c) => s ? `<span class="s">${s}</span>` : `<span class="m">${c}</span>`)
  })
  $$('a[href^="#"]', pane).forEach(a => a.addEventListener('click', e => { e.preventDefault(); program(a.hash.slice(1), true) }))
  shift(); appear(pane)
  if (kind && p.group !== kind) fill(''); else chosen()
  if (move) (small.matches ? pane : $('#programs')).scrollIntoView()
  if (move) pane.focus({ preventScroll: true })
}
/* The instructions name the file of the current flavour. */
function shift(where = pane, f = root.dataset.ukiyo) {
  const day = f === 'day'
  for (const e of $$('.pre code, p', where)) {
    e.dataset.first ??= e.textContent
    if (/ukiyo-?day/i.test(e.dataset.first)) continue
    for (const t of e.matches('code') ? [e, ...$$('span', e)] : $$('code', e)) for (const n of t.childNodes) if (n.nodeType === 3)
      n.data = day ? n.data.replace(/(ukiyo-?)night/g, '$1day').replace(/UkiyoNight/g, 'UkiyoDay') : n.data.replace(/(ukiyo-?)day/g, '$1night').replace(/UkiyoDay/g, 'UkiyoNight')
  }
  $$('.pre', where).forEach(p => { $('button', p).dataset.copy = $('pre', p).textContent })
}
$('.kinds').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { fill(b.dataset.kind); appear(index) } })
index.addEventListener('click', e => {
  const b = e.target.closest('[data-port]'); if (!b) return
  program(b.dataset.port); history.replaceState(null, '', '#' + b.dataset.port)
  if (!e.detail) { pane.focus({ preventScroll: true }); say($('h3', pane).textContent + ', instructions') }   // keyboard
  else if (small.matches) pane.scrollIntoView()
})
index.addEventListener('keydown', e => {
  const all = $$('[data-port]', index), i = all.indexOf(document.activeElement), n = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: all.length - 1 }[e.key]
  if (n === undefined) return
  e.preventDefault(); const b = all[Math.max(0, Math.min(all.length - 1, n))]; all.forEach(x => { x.tabIndex = x === b ? 0 : -1 }); b.focus()
})

/* Colours */
const uses = { hada: 'cursor', shu: 'errors', constant: 'numbers', builtin: 'self, macros', property: 'fields' }
const use = c => uses[c.id] || c.used.map(p => uses[p] || p + 's')[0] || ''
const ink = (c, f) => `var(--ukiyo-${f}-role-${c[f].contrast > 4 ? 'terminal' : 'text'})`
const half = (c, f, inner) => `<button class="${f}" data-id="${c.id}" data-copy="${c[f].hex}" aria-label="Copy ${c[f].japanese || c.id} by ${f}, ${c[f].hex}" style="--k:var(--ukiyo-${f}-${c.id});--t:${ink(c, f)}">${inner}</button>`
/* Share of each hue in the samples, 0 to 1 */
const share = {}
{
  const t = document.createElement('template'); t.innerHTML = Object.values(U.samples).join('')
  for (const e of t.content.querySelectorAll('span')) { const id = U.code[e.classList[0]]; share[id] = (share[id] || 0) + e.textContent.replace(/\s/g, '').length }
  const most = Math.max(...U.colours.filter(c => c.hue).map(c => share[c.id] || 0)); for (const k in share) share[k] /= most
}
$('.band').innerHTML = U.colours.filter(c => c.hue).map(c => `<div data-hue="${c.id}" style="--share:${(share[c.id] || 0).toFixed(3)}">`
  + half(c, 'day', `<span class="hx">${c.day.hex}</span><span class="slip"><span class="kanji" lang="ja">${c.day.kanji}</span></span>`)
  + half(c, 'night', `<span class="slip"><span class="name">${c.night.japanese}</span></span><span class="hx">${c.night.hex}</span><span class="use">${use(c)}</span>`) + '</div>').join('')
$('.steps').innerHTML = U.colours.filter(c => !c.hue).map(c => `<div>${half(c, 'day', `<span>${c.id}</span><span class="hx">${c.day.hex}</span>`)}${half(c, 'night', `<span class="hx">${c.night.hex}</span>`)}</div>`).join('')
function detail(id) {
  const c = colour[id], used = Object.keys(U.code).filter(p => of(p, 'night').id === id || of(p, 'day').id === id)
  const names = [...new Set([c.night.japanese, c.day.japanese].filter(Boolean))]
  const row = f => {
    const v = c[f], roles = v.roles.map(r => roleWords[r] || r)
    return `<tr><th scope="row">${f === 'day' ? 'Day' : 'Night'}</th>${[v.hex, `rgb(${v.rgb.r} ${v.rgb.g} ${v.rgb.b})`, `hsl(${v.hsl.h} ${v.hsl.s}% ${v.hsl.l}%)`].map(t => `<td><button data-copy="${t}">${t}</button></td>`).join('')}<td>${v.contrast}:1 contrast</td></tr>`
      + (roles.length ? `<tr class="also"><th></th><td colspan="4">also ${roles.join(', ')}</td></tr>` : '')
  }
  $$('[data-hue]').forEach(e => e.classList.toggle('on', e.dataset.hue === id))
  $('.one').innerHTML = `<div><h3>${c.hue ? names[0] : c.id}<span lang="ja">${c.hue ? c.night.kanji : ''}</span></h3>
    <p>${c.night.about === c.day.about ? upper(c.night.about) : `By day: ${c.day.about}. By night: ${c.night.about}`}.${used.length ? ` In code: ${used.map(p => lower(parts[p][0])).join(', ')}.` : ''}</p></div>
    <table><tbody>${row('day')}${row('night')}<tr><th scope="row">CSS</th><td colspan="4"><button data-copy="var(--ukiyo-${id})">var(--ukiyo-${id})</button></td></tr></tbody></table>`
}
$('#colours').addEventListener('click', e => { const b = e.target.closest('[data-id]'); if (b) { detail(b.dataset.id); appear($('.one')) } })

/* Search */
const box = $('#find'), field = $('input', box), list = $('#hits'), said = $('.said', box), search = UkiyoSearch(U)
let hits = [], sel = -1
const make = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e }
const about = r => r.near ? r.near : [r.detail, r.kind === 'code' ? r.colour : r.label, r.hex && r.flavour !== root.dataset.ukiyo ? (r.flavour === 'day' ? 'by day' : 'at night') : ''].filter(Boolean).join(', ')
function look() {
  const found = search(field.value, { flavour: root.dataset.ukiyo })
  if (found.lost) found.groups = [{ id: 'instead', title: 'Instead', total: 2, results: [
    { kind: 'link', title: `All ${U.ports.length} programs`, action: { type: 'fill', text: 'programs' } }, { kind: 'link', title: 'How to add a port', action: { type: 'go', href: ADD } }] }]
  list.replaceChildren(); hits = []; said.textContent = found.message
  for (const g of found.groups) {
    const group = make('div'), title = make('div', 'kind', g.title + (g.total > g.results.length ? `, the first ${g.results.length} of ${g.total}` : ''))
    group.setAttribute('role', 'group'); title.id = 'kind-' + g.id; group.setAttribute('aria-labelledby', title.id); group.append(title)
    for (const r of g.results) {
      const o = make('div', 'hit'), text = make('span'), i = hits.length
      o.id = 'hit-' + i; o.setAttribute('role', 'option')
      if (r.hex) { const u = make('u'), k = r.hex; u.style.background = found.value ? `linear-gradient(90deg, ${found.value} 50%, ${k} 50%)` : k; o.append(u) }
      text.append(make('b', '', r.title))
      if (r.kanji && r.kind === 'colour') { const k = make('i', '', ' ' + r.kanji); k.lang = 'ja'; text.append(k) }
      text.append(make('em', '', about(r))); o.append(text)
      if (r.hint && r.kind !== 'example') o.append(make('kbd', '', r.kind === 'program' ? '' : r.hint))
      o.addEventListener('pointermove', () => { if (sel !== i) mark(i) }); o.addEventListener('click', () => { mark(i); act() })
      hits.push({ o, r }); group.append(o)
    }
    list.append(group)
  }
  field.setAttribute('aria-expanded', hits.length > 0)
  mark(hits.length && found.kind !== 'empty' ? 0 : -1); list.parentNode.scrollTop = 0
  if (found.kind !== 'empty') say([found.message, found.total ? `${found.total} ${found.total === 1 ? 'result' : 'results'}` : ''].filter(Boolean).join(' '))
}
function mark(i, scroll) {
  hits.forEach((h, n) => h.o.setAttribute('aria-selected', n === i)); sel = i
  if (!hits[i]) return field.removeAttribute('aria-activedescendant')
  field.setAttribute('aria-activedescendant', hits[i].o.id); if (scroll) hits[i].o.scrollIntoView({ block: 'nearest' })
}
function act() {
  const h = hits[sel]; if (!h) return
  const { type, text } = h.r.action
  if (type === 'fill') { field.value = text; field.focus(); look() }
  if (type === 'go') location.href = h.r.action.href
  if (type === 'open') { box.close(); program(h.r.id, true); history.replaceState(null, '', '#' + h.r.id) }
  if (type === 'copy') { copy(text).then(ok => told($('kbd', h.o), ok ? 'Copied' : 'Not copied')); if (colour[h.r.colour]) detail(h.r.colour) }
}
function find() { if (box.open) return; field.value = ''; box.showModal(); field.focus(); look() }
field.addEventListener('input', e => { if (!e.isComposing) look() }); field.addEventListener('compositionend', look)
field.addEventListener('keydown', e => {
  if (e.isComposing) return                                      // typing with an input method
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); const n = hits.length, s = e.key === 'ArrowDown' ? 1 : -1; if (n) mark(sel < 0 ? (s > 0 ? 0 : n - 1) : (sel + s + n) % n, true) }
  if (e.key === 'Enter') { e.preventDefault(); act() }
})
$('.ask button').addEventListener('click', () => box.close())
list.parentNode.addEventListener('mousedown', e => e.preventDefault())   // keep the focus in the field
box.addEventListener('click', e => { if (e.target === box) box.close() })
addEventListener('keydown', e => {
  const k = (e.metaKey || e.ctrlKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === 'k'
  if (k || (e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey && !e.target.matches?.('input'))) { e.preventDefault(); find() }
})
$('.dock .find').addEventListener('click', find)
/* Night and day in the bar */
const turner = $('.dock .turn')
function turn() { const f = aim >= H - 1 && H ? under : flip(under); turner.dataset.to = f; $('span', turner).textContent = upper(f) }
turner.addEventListener('click', () => { const f = turner.dataset.to; go(f === under ? 0 : H); say('The page is by ' + f) })
new IntersectionObserver(([e]) => $$('.dock').forEach(d => d.classList.toggle('on', !e.isIntersecting)), { rootMargin: '-120px 0px 0px' }).observe(hero)

/* Start */
function asked() {                                               // #bat opens bat, #sakura shows sakura
  let id; try { id = decodeURIComponent(location.hash.slice(1)) } catch { return }
  if (U.ports.some(p => p.id === id)) program(id, true)
  else if (Object.hasOwn(colour, id)) { detail(id); $('#colours').scrollIntoView() }
}
write(); fill(''); program(port); detail('sakura')
addEventListener('hashchange', asked)
let aimed = .5
const settle = () => { const m = mode; measure(); go(m === 'both' ? rest(H * aimed) : m === under ? 0 : H, true) }
document.fonts.ready.then(() => {
  measure(); y = 0; draw(); go(middle())
  new ResizeObserver(() => { if (hero.clientWidth !== W || base.offsetHeight !== H) { aimed = aim / H; settle() } }).observe(base)
  asked()
})
})()
