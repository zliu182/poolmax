(function () {
var ink = '#1B2430', abs = 'position: absolute; ', none = 'display: none';
function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
function calm() { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; }

var SW = 17.6, SH = 9.2, OX = 2.6, OY = 1.55, SIZES = [5, 10, 15, 20, 30, 50];
/* largest pool in m³ for each output in g/h, from the 2026 catalogue */
var RATED = { 5: 10, 10: 15, 15: 35, 20: 60, 30: 80, 50: 100 };
var LIM = { L: [4, 12], W: [2.5, 6], D: [.8, 2.5], X: [0, 100] }, HARD = { X: 1 }, STEP = { L: .1, W: .1, D: .1, X: 1 }, THROW = { X: .22 };
var LOADS = [['Children swim most days', 'children'], ['A dog swims too', 'a dog'], ['Trees close by', 'trees close by'], ['Often very hot or rainy', 'very hot or rainy weather'], ['Hotel or rental guests', 'hotel or rental guests']];
var SKY = 'linear-gradient(90deg, #182338 0%, #22304C 19%, #C98F6E 26%, #A9C6D6 34%, #86B2CC 50%, #A9C6D6 68%, #CF8B62 78%, #22304C 86%, #182338 100%)';
/* the camera of the hero picture: a point on the water in metres becomes a point on the picture */
function spot(x, y) { var a = x + 2.9, b = y + 2.9, c = -2.2, d = .76116 * a + .62627 * b - .16861 * c; return [.5 + (.63536 * a - .77221 * b) / d * .625, .5 - ((.1302 * a + .10713 * b + .98568 * c) / d * .625 - .075) * 1.6]; }
class Component extends DCLogic {
constructor(props) { super(props); this.lim = LIM; this.state = { L: 9.2, W: 4.6, D: 1.4, X: 72, load: [false, false, false, false, false], cell: 0, solar: 0, volt: '', w: 1440, h: 900, copied: 0 }; this.anim = {}; this.heroRef = (el) => { this.hero = el; }; this.planRef = (el) => { this.plan = el; }; this.quoteRef = (el) => { this.quote = el; }; }
componentDidMount() { this.fit = () => { var w = document.documentElement.clientWidth, h = document.documentElement.clientHeight; if (w !== this.state.w || (w >= 760 && h !== this.state.h)) this.setState({ w: w, h: h }); }; this.fit(); window.addEventListener('resize', this.fit); if (!calm() && !this.resumed) { this.state.X = 0; this.spring('X', this.state.w < 760 ? 60 : 72, 0, 5); } }
componentWillUnmount() { window.removeEventListener('resize', this.fit); if (this.stop) this.stop(); Object.keys(this.anim).forEach((k) => cancelAnimationFrame(this.anim[k].id)); clearTimeout(this.tm); }
halt(key) { if (this.anim[key]) { cancelAnimationFrame(this.anim[key].id); delete this.anim[key]; } }
now(key) { return this.anim[key] ? this.anim[key].x : this.state[key]; }
/* critically damped spring that starts from the current value and speed */
spring(key, to, vel, stiff) {
this.halt(key); var o = {}; if (calm()) { o[key] = to; this.setState(o); return; }
var a = { x: this.state[key], v: vel, t: 0, to: to }, w = Math.sqrt(stiff), tiny = STEP[key] / 20;
var step = (t) => {
var dt = Math.min(.034, a.t ? (t - a.t) / 1000 : .016), i, o = {}; a.t = t;
for (i = 0; i < 4; i++) { a.v += (-stiff * (a.x - to) - 2 * w * a.v) * dt / 4; a.x += a.v * dt / 4; }
if (Math.abs(a.x - to) < tiny && Math.abs(a.v) < tiny * 10) { a.x = to; delete this.anim[key]; } else a.id = requestAnimationFrame(step);
o[key] = a.x; this.setState(o);
};
this.anim[key] = a; a.id = requestAnimationFrame(step); this.setState({});
}
/* values follow the finger exactly, then keep the speed of the hand and settle on a round number */
grab(e, keys, read) {
if (e.button) return; e.preventDefault(); if (this.stop) this.stop();
var id = e.pointerId, start = {}, log = []; keys.forEach((k) => { start[k] = this.now(k); this.halt(k); });
var move = (ev) => {
if (ev.pointerId !== id) return; var v = read(ev, start), o = {};
keys.forEach((k) => { var l = LIM[k], x = v[k]; o[k] = !l ? x : HARD[k] ? clamp(x, l[0], l[1]) : x < l[0] ? l[0] - .3 * (1 - 1 / ((l[0] - x) + 1)) : x > l[1] ? l[1] + .3 * (1 - 1 / ((x - l[1]) + 1)) : x; });
log.push([ev.timeStamp, o]); while (log.length > 2 && ev.timeStamp - log[0][0] > 90) log.shift(); this.setState(o); this.mark(keys);
};
this.stop = (ev) => {
if (ev && ev.pointerId !== id) return;
window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', this.stop); window.removeEventListener('pointercancel', this.stop); this.stop = null;
var a = log[0], b = log[log.length - 1], still = log.length < 2 || (ev && ev.timeStamp - b[0] > 80);
keys.forEach((k) => { var v = still ? 0 : (b[1][k] - a[1][k]) / Math.max(.001, (b[0] - a[0]) / 1000), l = LIM[k], to = this.state[k] + v * (THROW[k] || .06); if (l) to = clamp(to, l[0], l[1]); to = Math.round(to / STEP[k]) * STEP[k]; this.spring(k, to, v, 220); });
};
window.addEventListener('pointermove', move); window.addEventListener('pointerup', this.stop); window.addEventListener('pointercancel', this.stop);
}
bump(key, d) { var from = this.aim(key), o = {}, l = LIM[key]; this.halt(key); o[key] = clamp(Math.round((from + d) / STEP[key]) * STEP[key], l[0], l[1]); this.setState(o); this.mark([key]); }
goTo(el) { if (el) el.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'start' }); }
copyText(text) { var done = (ok) => { this.setState({ copied: ok ? 1 : 2 }); clearTimeout(this.tm); this.tm = setTimeout(() => this.setState({ copied: 0 }), 2600); }; try { navigator.clipboard.writeText(text).then(() => done(true), () => done(false)); } catch (err) { done(false); } }
sizeGrab(e, g) { var x = e.clientX, y = e.clientY; this.grab(e, ['L', 'W'], (ev, st) => { var dx = ev.clientX - x, dy = ev.clientY - y, a = (g.ph ? dy : dx) / g.k, b = (g.ph ? -dx : dy) / g.k; return g.swap ? { L: st.L + b, W: st.W + a } : { L: st.L + a, W: st.W + b }; }); }
/* lift: how far up a picture taller than its frame may move before the roof meets the heading */
pic(w0, hh, fx, fy, lift) { var w = Math.max(w0, hh * 1.6), h = w / 1.6; return { x: Math.round(-(w - w0) * fx), y: Math.round(lift ? -Math.min(h - hh, h * lift) : Math.min(0, (hh - h) * fy)), w: Math.round(w), h: Math.round(h) }; }
base(s) {
var ph = s.w < 760, mid = s.w < 1080, pad = ph ? 18 : Math.round(clamp(s.w * .033, 24, 48)), btn = 'min-height: 54px; padding: 0 26px; border: 0; background: ' + ink + '; color: #FFFFFF; font: 600 20px/1 Ysabeau, Optima, sans-serif; cursor: pointer';
return { wide: !ph, heroRef: this.heroRef, houseRef: this.houseRef, planRef: this.planRef, quoteRef: this.quoteRef, ph: ph, mid: mid, pad: pad, gap: ph ? 64 : 120, gapS: ph ? 52 : 84, colGap: ph ? 0 : Math.round(s.w * .07), h2: Math.round(clamp(s.w * .05, 40, 72)),
heroH: ph ? clamp(s.h - 124, 540, 800) : Math.round(clamp(Math.min(s.h - 96, clamp(s.w / 1.6, 900, 1240)), 540, 1240)), h1Top: ph ? 20 : 30, h1Size: Math.round(ph ? clamp(s.w * .118, 40, 80) : clamp(s.w * .048, 48, 88)), h1Max: ph ? '6.4em' : 'none', noteR: ph ? 18 : 28, noteW: ph ? s.w : 350 + pad,
btn: btn, main: ph ? btn.replace('0 26px', '0 12px').replace('600 20px', '600 18px') + '; white-space: nowrap' : btn, quiet: btn.replace('0 26px', '0 12px').replace('600 20px', '600 18px').replace('background: ' + ink + '; color: #FFFFFF', 'background: #E4EAEC; color: ' + ink), sq: 'width: 48px; height: 48px; padding: 0; border: 0; display: grid; place-items: center; background: #E4EAEC; color: ' + ink + '; cursor: pointer',
slatCols: ph ? 'minmax(0, 1fr)' : 'minmax(0, 5fr) minmax(0, 6fr)', factCols: ph ? 'minmax(0, 1fr)' : 'minmax(0, 5fr) minmax(0, 7fr)', dlCols: ph ? 'minmax(0, 1fr)' : 'repeat(2, minmax(0, 1fr))',
toPlan: () => this.goTo(this.plan), toQuote: () => this.goTo(this.quote), copyLabel: s.copied === 1 ? 'Request copied' : s.copied === 2 ? 'Copy was blocked' : 'Copy the text' };
}

geo(s) { var ph = s.w < 760; return { ph: ph, k: ph ? s.w / SH : s.w / SW, swap: false }; }
reach(s) { return s.w < 760 ? [50, 74] : [6, 92]; }
handle(s, X) { var q = this.reach(s), h = q[0] + (q[1] - q[0]) * X / 100; return spot(10 - h / 10, 2.25); }
dragX(e, p) { var s = this.state, h = this.handle(s, this.now('X')), ox = p.x + h[0] * p.w - e.clientX, oy = p.y + h[1] * p.h - e.clientY; this.grab(e, ['X'], (ev) => { var b = 1e9, best = 0, i, q, d; for (i = 0; i <= 100; i += .5) { q = this.handle(s, i); d = Math.hypot(p.x + q[0] * p.w - ev.clientX - ox, p.y + q[1] * p.h - ev.clientY - oy); if (d < b) { b = d; best = i; } } return { X: best }; }); }
front(s, back) { var q = this.reach(s), X = s.X, x0 = 10 - (q[0] + (q[1] - q[0]) * X / 100) / 10, far = Math.max(0, X - 86) / 14, near = Math.max(0, 12 - X) / 12, i, y, x, o = [];
x0 += (11.4 - x0) * near * near - (x0 + 2.2) * far * far;
for (i = 0; i <= 24; i++) { y = 4.5 * i / 24; x = clamp(x0 + back + .13 * (y - 2.25) * (y - 2.25) + .2 * Math.sin(y * 2.3 + X * .11) + .1 * Math.sin(y * 5.3 - X * .19), 0, 10); o.push(spot(x, y)); }
o.push(spot(10, 4.5), spot(10, 0)); return 'polygon(' + o.map((z) => (z[0] * 100).toFixed(2) + '% ' + (z[1] * 100).toFixed(2) + '%').join(', ') + ')'; }
renderVals() {
var L = this.size('L', LIM.L), W = this.size('W', LIM.W), D = this.size('D', LIM.D); this.share(L, W);
var s = this.state, v = this.base(s), ph = v.ph, g = this.geo(s), k = g.k, px = (m) => (m * k).toFixed(1) + 'px';
var kl = L * W * D, n = s.load.filter(Boolean).length, f = n === 0 ? 1 : n < 3 ? 1.5 : 2, gr = Math.round(kl * 4 * f), hrs = (c) => Math.max(.5, Math.ceil(gr / c * 2) / 2), holds = (c) => kl <= RATED[c] + 1e-6, fits = SIZES.filter((c) => hrs(c) <= 24 && holds(c)), model = (c) => 'X' + c + (+s.solar ? 'CLS' : 'CL');
var auto = fits.find((c) => hrs(c) <= 12) || fits[fits.length - 1] || 0, cell = fits.indexOf(s.cell) >= 0 ? s.cell : auto, two = !cell, run = two ? 0 : hrs(cell), ht = (h) => String(h).replace('.5', '½').replace(/^0½/, '½'), hours = (h) => (h > 1 ? ' hours' : ' hour');
var gs = ph ? 52 : 60, vis = (i) => '; opacity: ' + (s.load[i] ? 1 : 0) + '; scale: ' + (s.load[i] ? 1 : .94) + '; pointer-events: none; user-select: none', at = (x, y, w, h) => abs + 'left: ' + px(x) + '; top: ' + px(y) + '; width: ' + px(w) + '; height: ' + px(h) + '; max-width: none';
var who = LOADS.filter((z, i) => s.load[i]).map((z) => z[1]), whoT = who.length < 2 ? who.join('') : who.slice(0, -1).join(', ') + ' and ' + who[who.length - 1], sized = this.has('L') && this.has('W') && this.has('D'), off = this.outside(['L', 'W', 'D']), buyer = this.buyer(s, 'Total number of units', [['L', 'pool length'], ['W', 'pool width'], ['D', 'average depth']]);
/* without a pool size, any model can be asked for; with one, only those that fit it */
var free = !sized && this.has('cell') ? s.cell : 0, picked = sized || !!free, pair = two && sized, wanted = free || cell, few = pair && Number(s.qty) === 1, small = sized && this.has('cell') && fits.indexOf(s.cell) < 0;
var body = 'Hello,\n\nPlease quote for a salt chlorinator:\n' + [told('Model', picked, pair ? model(50) + ' (50 g/h), two for one pool' : model(wanted) + ' (' + wanted + ' g/h)'), told('Solar pump control', this.has('solar'), +s.solar ? 'yes' : 'no'), told('Voltage', this.has('volt'), s.volt), this.ask('Pool length', 'L', metres(L)), this.ask('Pool width', 'W', metres(W)), this.ask('Average depth', 'D', metres(D))].concat(whoT ? 'Heavier use: ' + whoT : [], sized ? 'Estimate: ' + Math.round(kl) + ' m³ of water, about ' + gr + ' g of chlorine a day' + (two ? '' : ', made in about ' + run + hours(run) + ' at full output') : [], few ? 'To check: this pool needs two units, but the total is 1' : []).join('\n') + '\n\n' + buyer.lines.join('\n') + '\n' + buyer.pool + '\n';
var typeL = this.typed('L', LIM.L), typeW = this.typed('W', LIM.W), typeD = this.typed('D', LIM.D);
var set = (key, z) => { this.halt(key); var o = {}; o[key] = z; this.setState(o); }, pickCell = (c) => { if (fits.indexOf(c) >= 0) { this.setState({ cell: c }); this.mark(['cell']); } }, pic = ph ? this.pic(s.w, 770 * (v.heroH - 232) / 600, .5, 0) : this.pic(s.w, v.heroH, .5, 0, .1), hp = this.handle(s, s.X);
return Object.assign(v, buyer, {
useSetup: () => { if (!two) this.setState({ cell: cell }); this.useAll(two ? ['L', 'W', 'D'] : ['L', 'W', 'D', 'cell']); this.goTo(this.quote); },
saltShape: ph ? '3 / 2' : '5 / 6', saltOrder: ph ? 1 : 0, pic: pic, spread: [[0, .25], [.3, .35], [.6, .5], [.95, 1]].map((z) => ({ op: z[1], clip: this.front(s, z[0]) })), hx: Math.round(pic.x + hp[0] * pic.w), hy: Math.round(pic.y + hp[1] * pic.h), Xr: Math.round(s.X / 5) * 5, setX: (e) => set('X', +e.target.value), dragX: (e) => this.dragX(e, pic),
hint: { hero: hintAt(!this.has('X'), 'Drag to clear the water', 36, ph || s.w < 1080 || s.h < 800, ph), L: hintAt(!(this.has('L') && this.has('W')), 'Drag to set the size', gs / 2, ph, ph, ph ? -90 : 0) },
stage: { h: Math.round(ph ? SW * k : SH * k), box: abs + 'left: 0; top: 0; width: ' + px(SW) + '; height: ' + px(SH) + '; transform-origin: 0 0; transform: ' + (ph ? 'translateX(' + s.w + 'px) rotate(90deg)' : 'none') },
cope: at(OX - .45, OY - .45, s.L + .9, s.W + .9) + '; background: url(img/cop.webp) 0 0 / ' + px(5) + ' #8F887D; box-shadow: 0 0 2px rgba(30,25,20,.7)', water: at(OX, OY, s.L, s.W) + '; overflow: hidden; background: url(img/water.webp) ' + px(-.3) + ' ' + px(-.2) + ' / ' + px(12.8) + ' ' + px(6.4) + ' no-repeat #3F8F96', waterShade: abs + 'inset: 0; box-shadow: inset ' + px(.42) + ' ' + px(.26) + ' ' + px(.06) + ' rgba(3,42,52,.5)',
leaves: at(s.L - 12, 0, 12, 6) + vis(2), ring: at(s.L * .16, s.W * .14, 1.3, 1.3) + vis(0), ball: at(s.L * .3, s.W * .72 - .1, .7, .7) + vis(0), dog: at(.4, 2.3, 1.6, 1.1) + vis(1), parasol: at(OX + s.L + .75, 4.9, 3, 3) + vis(3) + '; filter: drop-shadow(' + px(.35) + ' ' + px(.22) + ' ' + px(.03) + ' rgba(22,20,28,.5))', beds: at(OX + 1.4, OY + s.W + .68, 3.9, 2.2) + vis(4) + '; filter: drop-shadow(' + px(.14) + ' ' + px(.09) + ' ' + px(.02) + ' rgba(22,20,28,.5))',
poolText: abs + 'left: ' + px(OX + s.L / 2) + '; top: ' + px(OY + s.W / 2) + '; transform: translate(-50%, -50%)' + (ph ? ' rotate(-90deg)' : '') + '; white-space: nowrap; font-weight: 500; font-size: ' + (ph ? 24 : Math.round(clamp(k * .5, 24, 44))) + 'px; line-height: 1; color: #06262E', sizeAt: abs + 'left: ' + px(OX + s.L) + '; top: ' + px(OY + s.W), gripDark: abs + 'width: ' + gs + 'px; height: ' + gs + 'px; left: ' + -gs / 2 + 'px; top: ' + -gs / 2 + 'px; border-radius: 50%; display: grid; place-items: center; touch-action: none; box-shadow: 0 5px 18px rgba(10,20,30,.4); background: ' + ink, curS: ph ? 'nesw-resize' : 'nwse-resize', dragSize: (e) => this.sizeGrab(e, g),
loads: LOADS.map((z, i) => ({ name: z[0], on: s.load[i], icon: s.load[i] ? 'M2 8.5L6 12.5L14 3.5' : 'M8 2V14M2 8H14', bg: s.load[i] ? ink : '#E4EAEC', fg: s.load[i] ? '#FFFFFF' : ink, pick: () => this.setState({ load: this.state.load.map((q, j) => j === i ? !q : q) }) })),
steps: [['Pool length', 'L', L], ['Pool width', 'W', W], ['Average depth', 'D', D]].map((z) => ({ name: z[0], val: metres(z[2]) + ' m', less: z[0] + ', 10 cm less', more: z[0] + ', 10 cm more', down: () => this.bump(z[1], -.1), up: () => this.bump(z[1], .1) })),
grams: gr, verdict: 'The pool holds ' + (Math.round(kl) * 1000).toLocaleString('en-US') + ' litres. ' + (f === 1 ? 'With light use it needs the normal dose.' : f === 1.5 ? 'With ' + whoT + ' it needs one and a half times the normal dose.' : 'With all of these together it needs twice the normal dose.') + ' This is a first estimate for choosing a model.',
bandCols: ph ? 'minmax(0, 1fr)' : '158px minmax(0, 1fr) 236px', bandPad: ph ? none : '', band: 'display: block; position: relative; height: ' + (ph ? 54 : 68) + 'px; background: ' + SKY,
cells: SIZES.map((c) => { var h = hrs(c), ok = fits.indexOf(c) >= 0, on = c === cell, w = ok ? h : 24, left = clamp(13 - w / 2, 0, 24 - w); return { g: model(c) + ', ' + c + ' g/h', on: on, h: ok ? ht(h) + ' h' : 'Too small for this pool', life: 'For pools up to ' + RATED[c] + ' m³', label: model(c) + ', ' + c + ' grams an hour, ' + (ok ? h + hours(h) + ' a day' : 'too small for this pool'), pick: () => pickCell(c),
name: 'font-weight: ' + (on ? 600 : 400) + (ph ? '; padding: 12px 0 4px' : ''), lifeCss: 'font-weight: ' + (on ? 600 : 400) + (ph ? '; padding: 4px 0 0' : '; padding-left: 20px'), bar: ok && h < (ph ? 5 : 3) ? abs + 'top: 12px; bottom: 12px; left: ' + (left / 24 * 100).toFixed(2) + '%; width: 40%; box-sizing: border-box; padding-left: calc(' + (w / 24 * 100).toFixed(2) + '% + 8px); display: grid; place-items: center start; font-size: ' + (on ? (ph ? 24 : 30) : 22) + 'px; background: linear-gradient(' + (on ? '#FFFFFF, #FFFFFF' : 'rgba(255,255,255,.62), rgba(255,255,255,.62)') + ') 0 0 / ' + (w / 24 / .4 * 100).toFixed(2) + '% 100% no-repeat' : ok ? abs + 'top: 12px; bottom: 12px; left: ' + (left / 24 * 100).toFixed(2) + '%; width: ' + (w / 24 * 100).toFixed(2) + '%; display: grid; place-items: center; font-size: ' + (on ? (ph ? 24 : 30) : 22) + 'px; background: ' + (on ? '#FFFFFF' : 'rgba(255,255,255,.62)') : abs + 'top: 12px; bottom: 12px; left: 0; width: 100%; display: grid; place-items: center; color: #FFFFFF; background: rgba(20,28,44,.78)' }; }),
note: two ? 'This pool needs more than one ' + model(50) + ' can handle. Ask us about running two units.' : 'The hours show how long each model takes to make this chlorine at full output. The pump can run longer: turn the output down to match. The usual setting is 2 hours in the morning and 2 in the afternoon. We confirm the right hours for your pool in the quote.',
short: (sized ? '' : 'Example: ') + (ph ? (two ? 'Two ' + model(50) : model(cell) + ', ' + ht(run) + '\u00a0h a\u00a0day') : (two ? 'Two ' + model(50) + ' units' : model(cell) + ', ' + cell + ' g/h, ' + ht(run) + hours(run) + ' a day') + ', for ' + Math.round(kl) + ' m³ of water'),
facts: [['Models', 'X5CL, X10CL, X15CL, X20CL, X30CL and X50CL, named by the grams of chlorine they make in an hour'], ['With solar heating', 'The CLS models also control the pump for solar pool heating, and show the water temperature'], ['Control box', 'Two pump timers, a light timer, adjustable output and a self-cleaning cell. It stops if the pump runs dry'], ['Power supply', '230 V or 110 V, with a 12 V 100 W supply for pool lights'], ['Usual setting', '2 hours in the morning and 2 in the afternoon'], ['Cell life', 'The cell is the part that makes the chlorine. It is rated for 10,000 hours. At the usual setting it lasts at least two years. The warranty on the cell is two years'], ['Salt level in the pool', '0.3 to 0.4%'], ['Warranty', 'Five years on the main unit, two years on the cell'], ['Production time', '3 days, plus shipping'], ['Minimum order', 'None. You can order a single unit']].map((z) => ({ k: z[0], v: z[1] })),
Lt: metres(L), Wt: metres(W), Lq: this.field('L', metres(L)), Wq: this.field('W', metres(W)), Dq: this.field('D', metres(D)), typeL: typeL.input, doneL: typeL.change, typeW: typeW.input, doneW: typeW.change, typeD: typeD.input, doneD: typeD.change,
mini: poolPlan(s, L, W), caption: sized ? metres(L) + ' × ' + metres(W) + ' m pool, ' + Math.round(kl) + ' m³ of water' : off.length ? 'Example pool. The size you typed is in the request.' : 'Example pool. Your size goes in the request once you choose it.', use: sized ? (whoT ? 'Use: ' + whoT + '. ' : '') + (two ? 'This pool needs two ' + model(50) + ' units.' + (few ? ' Your total is 1, so we’ll check this with you.' : '') : (small ? model(s.cell) + ' is too small for this pool. ' : '') + model(cell) + ' makes enough chlorine in about ' + ht(run) + hours(run) + ' a day at full output.') : off.length ? 'The calculator covers pools of 4 to 12 by 2.5 to 6 m, 0.8 to 2.5 m deep. Send your size as it is, and we’ll suggest a model.' : 'Enter the pool size to get a suggested model, or choose any model.', cell: picked ? String(pair ? 0 : wanted) : '', solar: this.has('solar') ? String(s.solar) : '', volt: s.volt, setVolt: this.pick('volt', (z) => this.setState({ volt: z })), voltOpts: CHOOSE.concat(['230 V', '110 V'].map((z) => ({ v: z, t: z }))), ctrlOpts: CHOOSE.concat([{ v: '0', t: 'No' }, { v: '1', t: 'Yes' }]), setCtrl: this.pick('solar', (z) => this.setState({ solar: +z })), cellOpts: CHOOSE.concat(!sized ? SIZES.map((c) => ({ v: String(c), t: model(c) })) : two ? [{ v: '0', t: 'Two ' + model(50) + ' units' }] : fits.map((c) => ({ v: String(c), t: model(c) }))), setCell: sized ? (e) => { if (e.target.value === '') e.target.value = String(cell); pickCell(+e.target.value); } : this.pick('cell', (c) => this.setState({ cell: +c })),
ask: 'If you have a pump room plan or photo, attach it.', chat: 'https://wa.me/8613612818132?text=' + encodeURIComponent(body), mail: 'mailto:monica@poolmaxpool.com?subject=' + encodeURIComponent('Quote: salt chlorinator' + (picked ? ', ' + (pair ? 'two ' + model(50) : model(wanted)) : '')) + '&body=' + encodeURIComponent(body), body: body, copy: () => { if (!buyer.stop) this.copyText(this.renderVals().body); }
});
}
}
VIEWS.salt = Component;
})();
