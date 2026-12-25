(function () {
var ink = '#1B2430', abs = 'position: absolute; ', none = 'display: none';
function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
function calm() { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; }

var SW = 17.6, SH = 9.2, OX = 2.6, OY = 1.55, SIZES = [5, 10, 15, 20, 30, 50];
/* largest pool in m³ for each output in g/h, from the 2026 catalogue */
var RATED = { 5: 10, 10: 15, 15: 35, 20: 60, 30: 80, 50: 100 };
var LIM = { L: [4, 12], W: [2.5, 6], D: [.8, 2.5], X: [0, 100] }, HARD = { X: 1 }, STEP = { L: .1, W: .1, D: .1, X: 1 }, THROW = { X: .22 };
var LOADS = [['Children most days', 'children'], ['A dog swims too', 'a dog'], ['Trees close by', 'trees close by'], ['Long hot or rainy spells', 'long hot or rainy spells'], ['Hotel or rental guests', 'hotel or rental guests']];
var SKY = 'linear-gradient(90deg, #182338 0%, #22304C 19%, #C98F6E 26%, #A9C6D6 34%, #86B2CC 50%, #A9C6D6 68%, #CF8B62 78%, #22304C 86%, #182338 100%)';
/* the camera of the hero picture: a point on the water in metres becomes a point on the picture */
function spot(x, y) { var a = x + 2.9, b = y + 2.9, c = -2.2, d = .76116 * a + .62627 * b - .16861 * c; return [.5 + (.63536 * a - .77221 * b) / d * .625, .5 - ((.1302 * a + .10713 * b + .98568 * c) / d * .625 - .075) * 1.6]; }
class Component extends DCLogic {
constructor(props) { super(props); this.state = { L: 9.2, W: 4.6, D: 1.4, X: 72, load: [true, false, true, false, false], cell: 0, solar: 0, w: 1440, copied: 0 }; this.anim = {}; this.heroRef = (el) => { this.hero = el; }; this.planRef = (el) => { this.plan = el; }; this.quoteRef = (el) => { this.quote = el; }; }
componentDidMount() { this.fit = () => { var w = document.documentElement.clientWidth; if (w !== this.state.w) this.setState({ w: w }); }; this.fit(); window.addEventListener('resize', this.fit); if (!calm() && !this.resumed) { this.state.X = 0; this.spring('X', this.state.w < 760 ? 60 : 72, 0, 5); } }
componentWillUnmount() { window.removeEventListener('resize', this.fit); if (this.stop) this.stop(); Object.keys(this.anim).forEach((k) => cancelAnimationFrame(this.anim[k].id)); clearTimeout(this.tm); }
fromShared() { this.state.L = Math.round(SHARED.L * 10) / 10; this.state.W = Math.round(SHARED.W * 10) / 10; }
share() { if (typeof SHARED !== 'undefined') { SHARED.L = clamp(this.state.L, 4, 12); SHARED.W = clamp(this.state.W, 2.5, 6); } }
halt(key) { if (this.anim[key]) { cancelAnimationFrame(this.anim[key].id); delete this.anim[key]; } }
now(key) { return this.anim[key] ? this.anim[key].x : this.state[key]; }
/* critically damped spring that starts from the current value and speed */
spring(key, to, vel, stiff) {
this.halt(key); var o = {}; if (calm()) { o[key] = to; this.setState(o); return; }
var a = { x: this.state[key], v: vel, t: 0 }, w = Math.sqrt(stiff), tiny = STEP[key] / 20;
var step = (t) => {
var dt = Math.min(.034, a.t ? (t - a.t) / 1000 : .016), i, o = {}; a.t = t;
for (i = 0; i < 4; i++) { a.v += (-stiff * (a.x - to) - 2 * w * a.v) * dt / 4; a.x += a.v * dt / 4; }
if (Math.abs(a.x - to) < tiny && Math.abs(a.v) < tiny * 10) { a.x = to; delete this.anim[key]; } else a.id = requestAnimationFrame(step);
o[key] = a.x; this.setState(o);
};
this.anim[key] = a; a.id = requestAnimationFrame(step);
}
/* values follow the finger exactly, then keep the speed of the hand and settle on a round number */
grab(e, keys, read) {
if (e.button) return; e.preventDefault(); if (this.stop) this.stop();
var id = e.pointerId, start = {}, log = []; keys.forEach((k) => { start[k] = this.now(k); this.halt(k); });
var move = (ev) => {
if (ev.pointerId !== id) return; var v = read(ev, start), o = {};
keys.forEach((k) => { var l = LIM[k], x = v[k]; o[k] = !l ? x : HARD[k] ? clamp(x, l[0], l[1]) : x < l[0] ? l[0] - .3 * (1 - 1 / ((l[0] - x) + 1)) : x > l[1] ? l[1] + .3 * (1 - 1 / ((x - l[1]) + 1)) : x; });
log.push([ev.timeStamp, o]); while (log.length > 2 && ev.timeStamp - log[0][0] > 90) log.shift(); this.setState(o);
};
this.stop = (ev) => {
if (ev && ev.pointerId !== id) return;
window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', this.stop); window.removeEventListener('pointercancel', this.stop); this.stop = null;
var a = log[0], b = log[log.length - 1], still = log.length < 2 || (ev && ev.timeStamp - b[0] > 80);
keys.forEach((k) => { var v = still ? 0 : (b[1][k] - a[1][k]) / Math.max(.001, (b[0] - a[0]) / 1000), l = LIM[k], to = this.state[k] + v * (THROW[k] || .06); if (l) to = clamp(to, l[0], l[1]); to = Math.round(to / STEP[k]) * STEP[k]; this.spring(k, to, v, 220); });
};
window.addEventListener('pointermove', move); window.addEventListener('pointerup', this.stop); window.addEventListener('pointercancel', this.stop);
}
bump(key, d) { this.halt(key); var o = {}, l = LIM[key]; o[key] = clamp(Math.round((this.state[key] + d) / STEP[key]) * STEP[key], l[0], l[1]); this.setState(o); }
goTo(el) { if (el) el.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'start' }); }
copyText(text) { var done = (ok) => { this.setState({ copied: ok ? 1 : 2 }); clearTimeout(this.tm); this.tm = setTimeout(() => this.setState({ copied: 0 }), 2600); }; try { navigator.clipboard.writeText(text).then(() => done(true), () => done(false)); } catch (err) { done(false); } }
sizeGrab(e, g) { var x = e.clientX, y = e.clientY; this.grab(e, ['L', 'W'], (ev, st) => { var dx = ev.clientX - x, dy = ev.clientY - y, a = (g.ph ? dy : dx) / g.k, b = (g.ph ? -dx : dy) / g.k; return g.swap ? { L: st.L + b, W: st.W + a } : { L: st.L + a, W: st.W + b }; }); }
pic(w0, hh, fx, fy) { var w = Math.max(w0, hh * 1.6), h = w / 1.6; return { x: Math.round(-(w - w0) * fx), y: Math.round(Math.min(0, (hh - h) * fy)), w: Math.round(w), h: Math.round(h) }; }
base(s) {
var ph = s.w < 760, mid = s.w < 1080, pad = ph ? 18 : Math.round(clamp(s.w * .033, 24, 48)), btn = 'min-height: 54px; padding: 0 26px; border: 0; background: ' + ink + '; color: #FFFFFF; font: 600 20px/1 Ysabeau, Optima, sans-serif; cursor: pointer';
return { wide: !ph, heroRef: this.heroRef, houseRef: this.houseRef, planRef: this.planRef, quoteRef: this.quoteRef, ph: ph, mid: mid, pad: pad, gap: ph ? 64 : 120, gapS: ph ? 52 : 84, colGap: ph ? 0 : Math.round(s.w * .07), h2: Math.round(clamp(s.w * .05, 40, 72)),
heroH: ph ? 770 : Math.round(clamp(s.w / 1.6, 900, 1240)), h1Top: ph ? 26 : 40, h1Size: Math.round(ph ? clamp(s.w * .142, 44, 84) : clamp(s.w * .061, 48, 100)), h1Max: ph ? '6.4em' : 'none', noteR: ph ? 18 : 28, noteW: ph ? s.w : 350 + pad,
btn: btn, main: ph ? btn.replace('0 26px', '0 12px').replace('600 20px', '600 18px') + '; white-space: nowrap' : btn, quiet: btn.replace('0 26px', '0 12px').replace('600 20px', '600 18px').replace('background: ' + ink + '; color: #FFFFFF', 'background: #E4EAEC; color: ' + ink), btn2: btn.replace('background: ' + ink + '; color: #FFFFFF', 'background: #FFFFFF; color: ' + ink), sq: 'width: 48px; height: 48px; padding: 0; border: 0; display: grid; place-items: center; background: #E4EAEC; color: ' + ink + '; cursor: pointer',
slatCols: ph ? 'minmax(0, 1fr)' : 'minmax(0, 5fr) minmax(0, 6fr)', factCols: ph ? 'minmax(0, 1fr)' : 'minmax(0, 5fr) minmax(0, 7fr)', dlCols: ph ? 'minmax(0, 1fr)' : 'repeat(2, minmax(0, 1fr))', qSize: Math.round(clamp(s.w * .036, 29, 52)),
sel: 'font: inherit; letter-spacing: inherit; font-weight: 400; color: #0B5560; background: transparent; border: 0; border-bottom: 2px solid #0B5560; border-radius: 0; padding: 0 2px; max-width: 100%; cursor: pointer',
toPlan: () => this.goTo(this.plan), toQuote: () => this.goTo(this.quote), copyLabel: s.copied === 1 ? 'Request copied' : s.copied === 2 ? 'Copy was blocked' : 'Copy the text' };
}
opts(a, b, st, cur, d, unit) { var o = [], v; for (v = a; v <= b + .001; v += st) o.push(v); if (!o.some((z) => Math.abs(z - cur) < .01)) o.push(cur); return o.sort((p, q) => p - q).map((z) => ({ v: z.toFixed(d), t: z.toFixed(d) + unit })); }

geo(s) { var ph = s.w < 760; return { ph: ph, k: ph ? s.w / SH : s.w / SW, swap: false }; }
reach(s) { return s.w < 760 ? [50, 74] : [6, 92]; }
handle(s, X) { var q = this.reach(s), h = q[0] + (q[1] - q[0]) * X / 100; return spot(10 - h / 10, 2.25); }
dragX(e, p) { var s = this.state, h = this.handle(s, this.now('X')), ox = p.x + h[0] * p.w - e.clientX, oy = p.y + h[1] * p.h - e.clientY; this.grab(e, ['X'], (ev) => { var b = 1e9, best = 0, i, q, d; for (i = 0; i <= 100; i += .5) { q = this.handle(s, i); d = Math.hypot(p.x + q[0] * p.w - ev.clientX - ox, p.y + q[1] * p.h - ev.clientY - oy); if (d < b) { b = d; best = i; } } return { X: best }; }); }
front(s, back) { var q = this.reach(s), X = s.X, x0 = 10 - (q[0] + (q[1] - q[0]) * X / 100) / 10, far = Math.max(0, X - 86) / 14, near = Math.max(0, 12 - X) / 12, i, y, x, o = [];
x0 += (11.4 - x0) * near * near - (x0 + 2.2) * far * far;
for (i = 0; i <= 24; i++) { y = 4.5 * i / 24; x = clamp(x0 + back + .13 * (y - 2.25) * (y - 2.25) + .2 * Math.sin(y * 2.3 + X * .11) + .1 * Math.sin(y * 5.3 - X * .19), 0, 10); o.push(spot(x, y)); }
o.push(spot(10, 4.5), spot(10, 0)); return 'polygon(' + o.map((z) => (z[0] * 100).toFixed(2) + '% ' + (z[1] * 100).toFixed(2) + '%').join(', ') + ')'; }
renderVals() {
this.share();
var s = this.state, v = this.base(s), ph = v.ph, g = this.geo(s), k = g.k, px = (m) => (m * k).toFixed(1) + 'px', r1 = (z, l) => clamp(Math.round(z * 10) / 10, l[0], l[1]), L = r1(s.L, LIM.L), W = r1(s.W, LIM.W), D = r1(s.D, LIM.D);
var kl = L * W * D, n = s.load.filter(Boolean).length, f = n === 0 ? 1 : n < 3 ? 1.5 : 2, gr = Math.round(kl * 4 * f), hrs = (c) => Math.max(8, Math.ceil(gr / c * 2) / 2), holds = (c) => kl <= RATED[c] + 1e-6, fits = SIZES.filter((c) => hrs(c) <= 24 && holds(c)), model = (c) => 'X' + c + (+s.solar ? 'CLS' : 'CL');
var auto = fits.find((c) => hrs(c) <= 12) || fits[fits.length - 1] || 0, cell = fits.indexOf(s.cell) >= 0 ? s.cell : auto, two = !cell, run = two ? 0 : hrs(cell), ht = (h) => String(h).replace('.5', '½'), years = (h) => Math.round(Math.min(15, 84 / h));
var gs = ph ? 52 : 60, vis = (i) => '; opacity: ' + (s.load[i] ? 1 : 0) + '; scale: ' + (s.load[i] ? 1 : .94) + '; pointer-events: none; user-select: none', at = (x, y, w, h) => abs + 'left: ' + px(x) + '; top: ' + px(y) + '; width: ' + px(w) + '; height: ' + px(h) + '; max-width: none', tag = abs + 'top: ' + (ph ? -86 : 48) + 'px; left: 0; transform: translateX(-50%); height: 40px; line-height: 40px; padding: 0 14px; background: #FFFFFF; white-space: nowrap; font-weight: 600; font-size: ' + (ph ? 16 : 19) + 'px; pointer-events: none; ';
var who = LOADS.filter((z, i) => s.load[i]).map((z) => z[1]), whoT = who.length < 2 ? who.join('') : who.slice(0, -1).join(', ') + ' and ' + who[who.length - 1], ctrl = +s.solar ? 'light and solar control' : 'light control', pair = 'two ' + model(50) + ' units';
var spec = (two ? 'Salt chlorinators, ' + pair : 'Salt chlorinator, model ' + model(cell) + ' (' + cell + ' g/h)') + ', with ' + ctrl + ', for a ' + L.toFixed(1) + ' x ' + W.toFixed(1) + ' m pool, ' + D.toFixed(1) + ' m deep on average (' + Math.round(kl) + ' m³). It needs about ' + gr + ' g of chlorine a day' + (two ? '' : ', which is ' + run + ' hours of pump time') + '.' + (whoT ? ' Use: ' + whoT + '.' : ''), body = 'Hello,\n\nPlease quote for this:\n' + spec + '\n\nCountry: \nNew or existing pool: \n';
var set = (key, z) => { this.halt(key); var o = {}; o[key] = z; this.setState(o); }, pickCell = (c) => { if (fits.indexOf(c) >= 0) this.setState({ cell: c }); }, pic = ph ? this.pic(s.w, 770, .5, 0) : this.pic(s.w, v.heroH, .5, 0), hp = this.handle(s, s.X);
return Object.assign(v, {
heroH: ph ? 800 : v.heroH, pic: pic, spread: [[0, .25], [.3, .35], [.6, .5], [.95, 1]].map((z) => ({ op: z[1], clip: this.front(s, z[0]) })), hx: Math.round(pic.x + hp[0] * pic.w), hy: Math.round(pic.y + hp[1] * pic.h), Xr: Math.round(s.X / 5) * 5, setX: (e) => set('X', +e.target.value), dragX: (e) => this.dragX(e, pic), tag: tag,
stage: { h: Math.round(ph ? SW * k : SH * k), box: abs + 'left: 0; top: 0; width: ' + px(SW) + '; height: ' + px(SH) + '; transform-origin: 0 0; transform: ' + (ph ? 'translateX(' + s.w + 'px) rotate(90deg)' : 'none') },
cope: at(OX - .45, OY - .45, s.L + .9, s.W + .9) + '; background: url(img/cop.webp) 0 0 / ' + px(5) + ' #8F887D; box-shadow: 0 0 2px rgba(30,25,20,.7)', water: at(OX, OY, s.L, s.W) + '; overflow: hidden; background: url(img/water.webp) ' + px(-.3) + ' ' + px(-.2) + ' / ' + px(12.8) + ' ' + px(6.4) + ' no-repeat #3F8F96', waterShade: abs + 'inset: 0; box-shadow: inset ' + px(.42) + ' ' + px(.26) + ' ' + px(.06) + ' rgba(3,42,52,.5)',
leaves: at(s.L - 12, 0, 12, 6) + vis(2), ring: at(s.L * .16, s.W * .14, 1.3, 1.3) + vis(0), ball: at(s.L * .3, s.W * .72 - .1, .7, .7) + vis(0), dog: at(.4, 2.3, 1.6, 1.1) + vis(1), parasol: at(OX + s.L + .75, 4.9, 3, 3) + vis(3) + '; filter: drop-shadow(' + px(.35) + ' ' + px(.22) + ' ' + px(.03) + ' rgba(22,20,28,.5))', beds: at(OX + 1.4, OY + s.W + .68, 3.9, 2.2) + vis(4) + '; filter: drop-shadow(' + px(.14) + ' ' + px(.09) + ' ' + px(.02) + ' rgba(22,20,28,.5))',
poolText: abs + 'left: ' + px(OX + s.L / 2) + '; top: ' + px(OY + s.W / 2) + '; transform: translate(-50%, -50%)' + (ph ? ' rotate(180deg)' : '') + '; white-space: nowrap; font-weight: 500; font-size: ' + (ph ? 24 : Math.round(clamp(k * .5, 24, 44))) + 'px; line-height: 1; color: #06262E', sizeAt: abs + 'left: ' + px(OX + s.L) + '; top: ' + px(OY + s.W), gripDark: abs + 'width: ' + gs + 'px; height: ' + gs + 'px; left: ' + -gs / 2 + 'px; top: ' + -gs / 2 + 'px; border-radius: 50%; display: grid; place-items: center; touch-action: none; box-shadow: 0 5px 18px rgba(10,20,30,.4); background: ' + ink, curS: ph ? 'nesw-resize' : 'nwse-resize', dragSize: (e) => this.sizeGrab(e, g),
loads: LOADS.map((z, i) => ({ name: z[0], on: s.load[i], bg: s.load[i] ? ink : '#E4EAEC', fg: s.load[i] ? '#FFFFFF' : ink, pick: () => this.setState({ load: this.state.load.map((q, j) => j === i ? !q : q) }) })),
steps: [['Pool length', 'L', L], ['Pool width', 'W', W], ['Average depth', 'D', D]].map((z) => ({ name: z[0], val: z[2].toFixed(1) + ' m', less: z[0] + ', 10 cm less', more: z[0] + ', 10 cm more', down: () => this.bump(z[1], -.1), up: () => this.bump(z[1], .1) })),
grams: gr, verdict: 'The pool holds ' + (Math.round(kl) * 1000).toLocaleString('en-US') + ' litres. ' + (f === 1 ? 'With light use it needs the normal dose.' : f === 1.5 ? 'With ' + whoT + ' it needs one and a half times the normal dose.' : 'With this much going on it needs twice the normal dose.'),
bandCols: ph ? 'minmax(0, 1fr)' : '158px minmax(0, 1fr) 236px', bandPad: ph ? none : '', band: 'display: block; position: relative; height: ' + (ph ? 54 : 68) + 'px; background: ' + SKY,
cells: SIZES.map((c) => { var h = hrs(c), ok = fits.indexOf(c) >= 0, on = c === cell, w = ok ? h : 24, left = clamp(13 - w / 2, 0, 24 - w); return { g: model(c) + ', ' + c + ' g/h', on: on, h: ok ? ht(h) + ' h' : 'Too small for this pool', life: ok ? 'Cell lasts about ' + years(h) + ' years' : 'For pools up to ' + RATED[c] + ' m³', label: model(c) + ', ' + c + ' grams an hour, ' + (ok ? h + ' hours a day' : 'too small for this pool'), pick: () => pickCell(c),
name: 'font-weight: ' + (on ? 600 : 400) + (ph ? '; padding: 12px 0 4px' : ''), lifeCss: 'font-weight: ' + (on ? 600 : 400) + (ph ? '; padding: 4px 0 0' : '; padding-left: 20px'), bar: ok ? abs + 'top: 12px; bottom: 12px; left: ' + (left / 24 * 100).toFixed(2) + '%; width: ' + (w / 24 * 100).toFixed(2) + '%; display: grid; place-items: center; font-size: ' + (on ? (ph ? 24 : 30) : 22) + 'px; background: ' + (on ? '#FFFFFF' : 'rgba(255,255,255,.62)') : abs + 'top: 12px; bottom: 12px; left: 0; width: 100%; display: grid; place-items: center; color: #FFFFFF; background: rgba(20,28,44,.78)' }; }),
note: two ? 'This pool needs more than one ' + model(50) + ' can handle. Ask us about running two units.' : 'Eight hours is the least we plan for, so the water still gets filtered. Cell life is an estimate, scaled from seven years at 12 hours a day.',
short: ph ? (two ? 'Two ' + model(50) : model(cell) + ', ' + ht(run) + ' h a day') : (two ? 'Two ' + model(50) + ' units' : model(cell) + ', ' + cell + ' g/h, ' + ht(run) + ' hours a day') + ', for ' + Math.round(kl) + ' m³ of water',
facts: [['Models', 'X5CL, X10CL, X15CL, X20CL, X30CL and X50CL, named by grams of chlorine an hour'], ['With solar heating', 'The CLS models add a solar pump controller and show the water temperature'], ['Control box', 'Two pump timers, a light timer, adjustable output and a self-cleaning cell. Stops if the pump runs dry'], ['Power', '230 V or 110 V, with a 12 V 100 W supply for pool lights'], ['Shortest daily run', '8 hours, to keep the water filtered'], ['Salt level in the pool', '[YOUR RECOMMENDED LEVEL]'], ['Warranty', '[YOUR WARRANTY]'], ['Lead time', '[YOUR LEAD TIME]'], ['Minimum order', '[YOUR MOQ]']].map((z) => ({ k: z[0], v: z[1] })),
Lt: L.toFixed(1), Wt: W.toFixed(1), Dt: D.toFixed(1), Ls: this.opts(4, 12, .5, L, 1, ' m'), Ws: this.opts(2.5, 6, .5, W, 1, ' m'), Ds: this.opts(.8, 2.4, .2, D, 1, ' m'), setL: (e) => set('L', +e.target.value), setW: (e) => set('W', +e.target.value), setD: (e) => set('D', +e.target.value),
why: whoT ? ', with ' + whoT : '', cell: String(cell), solar: String(s.solar), ctrlOpts: [{ v: '0', t: 'light control' }, { v: '1', t: 'light and solar control' }], setCtrl: (e) => this.setState({ solar: +e.target.value }), cellOpts: two ? [{ v: '0', t: pair }] : fits.map((c) => ({ v: String(c), t: 'an ' + model(c) })), setCell: (e) => pickCell(+e.target.value), run: two ? '' : ' to run ' + ht(run) + ' hours a day',
ask: 'Add your country and whether the pool is new.', chat: 'https://wa.me/8613612818132?text=' + encodeURIComponent(body), mail: 'mailto:monica@poolmaxpool.com?subject=' + encodeURIComponent('Quote: salt chlorinator, ' + (two ? pair : model(cell))) + '&body=' + encodeURIComponent(body), copy: () => this.copyText(body)
});
}
}
VIEWS.salt = Component;
})();
