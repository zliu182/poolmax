(function () {
var EDGE = [[[15.458,57.1958],[39.2217,53.7533]],[[16.4727,57.7562],[40.6402,54.1118]],[[17.5549,58.3538],[42.1334,54.4892]],[[18.7115,58.9925],[43.7074,54.887]],[[19.9504,59.6766],[45.3687,55.3069]],[[21.2808,60.4113],[47.125,55.7508]],[[22.7132,61.2023],[48.9847,56.2208]],[[24.2598,62.0563],[50.9571,56.7193]],[[25.9347,62.9813],[53.0527,57.2489]],[[27.7547,63.9863],[55.2836,57.8128]],[[29.7394,65.0823],[57.6633,58.4142]],[[31.9124,66.2823],[60.2071,59.0571]],[[34.3017,67.6017],[62.9327,59.746]],[[36.9413,69.0593],[65.8601,60.4859]],[[39.8726,70.678],[69.0129,61.2827]],[[43.147,72.4862],[72.4178,62.1433]],[[46.8283,74.5191],[76.1067,63.0756]],[[50.9975,76.8214],[80.1163,64.089]],[[55.7585,79.4505],[84.4906,65.1946]],[[61.2467,82.4812],[89.2816,66.4055]],[[67.6427,86.0132],[94.5518,67.7375]]];
var COLS = ['Solar blue/black', 'Solar clear black', 'Clear blue', 'Crystal', 'Ivory', 'Beige', 'Light blue', 'Grey'];
var SCENE = ['img/hc0.webp', 'img/hc1.webp', 'img/hc2.webp', 'img/hc3.webp', 'img/hc4.webp', 'img/hc5.webp', 'img/hc6.webp', 'img/hc7.webp'];
var SLAT = ['img/ps0.webp', 'img/ps1.webp', 'img/ps2.webp', 'img/ps3.webp', 'img/ps4.webp', 'img/ps5.webp', 'img/ps6.webp', 'img/ps7.webp'];
var ROLL = ['img/pr0.webp', 'img/pr1.webp', 'img/pr2.webp', 'img/pr3.webp', 'img/pr4.webp', 'img/pr5.webp', 'img/pr6.webp', 'img/pr7.webp'];
var MECH = [
{ id: 'sub', model: '19200', need: 'Under water, out of sight', roll: [50.2, 36.4], at: 'under water', name: 'Submerged slatted cover', why: 'The roll sits below the waterline, behind a low wall, and nothing stands on the deck. It suits new builds and pools under renovation.', sec: 'img/sec_u.webp', secAlt: 'Cut through a pool: the roll sits under water behind a low wall', photo: 'img/submerged.webp', alt: 'White submerged slatted cover closed over a courtyard pool' },
{ id: 'above', model: '18100', need: 'On the deck, for an existing pool', roll: [37.7, 19.5], at: 'on the deck', name: 'Above-ground slatted cover', why: 'The roll stands on the deck at one end of the pool. “Above-ground” means the roll, not the pool. It needs little or no masonry. Installation time depends on the pool size.', sec: 'img/sec_d.webp', secAlt: 'Cut through a pool: the roll stands on the deck', photo: 'img/above.webp', alt: 'Blue slatted cover rolling up beside a white motor post' },
{ id: 'bench', model: '18200', need: 'Hidden inside a bench', roll: [36, 20.3], at: 'inside a bench', name: 'Bench slatted cover', why: 'A bench with a stainless steel frame and wood-plastic boards hides the roll. It suits skimmer pools and infinity pools.', sec: 'img/sec_b.webp', secAlt: 'Cut through a pool: the roll sits inside a timber bench', photo: 'img/bench.webp', alt: 'Timber bench housing a cover reel at the end of a blue pool' },
{ id: 'slide', model: '18300', need: 'In a bench that slides away on rails', roll: [17.8, 18.5], at: 'on rails', name: 'Slide bench slatted cover', why: 'The bench runs on rails. Once the cover is rolled up, the whole bench slides back from the water. The rails can be up to 4 m long.', sec: 'img/sec_r.webp', secAlt: 'Cut through a pool: the bench has rolled back on its rails', photo: 'img/slide.webp', alt: 'Drawing of a sliding bench unit on rails' }
];
/* no drawing for these yet, so they are offered in the quote request only */
var MORE = [
{ id: 'pit', model: '19100', at: 'in a pit beside the pool', name: 'Pit slatted cover' },
{ id: 'floor', model: '19300', at: 'in the pool floor', name: 'Pool floor slatted cover', wide: 6 },
{ id: 'under', model: '19400', at: 'inside an underwater bench', name: 'Underwater bench slatted cover', wide: 6 }
];
var SHAPES = [['rect', 'Rectangular'], ['roman', 'Roman-end'], ['cut', 'Cut-corner'], ['taper', 'Tapered']];
var SW = 17.6, SH = 9.2, OX = 2.6, OY = 1.55;
/* the drawing stops at 12 x 6 m; sizes can be entered up to the largest cover */
var LIM = { C: [0, 100], L: [4, 12], W: [2.5, 6] }, FULL = { L: [4, 20], W: [2.5, 7] };
function shapePts(id, L, W) {
var p = [], i, t, x, y;
if (id === 'rect') return [[0, 0], [L, 0], [L, W], [0, W]];
if (id === 'roman') { var r = Math.min(W / 2, L * .4); p.push([0, 0]); for (i = 0; i <= 32; i++) { t = -Math.PI / 2 + Math.PI * i / 32; p.push([L - r + Math.cos(t) * r, W / 2 + Math.sin(t) * W / 2]); } p.push([0, W]); return p; }
if (id === 'cut') { var c = Math.min(W * .3, L * .25); return [[0, 0], [L - c, 0], [L, c], [L, W - c], [L - c, W], [0, W]]; }
if (id === 'taper') return [[0, 0], [L, W * .22], [L, W], [0, W]];
return p;
}
function area(p, c) {
var q = p, o = [], i, a, b, f, s = 0;
if (c !== undefined) { for (i = 0; i < p.length; i++) { a = p[i]; b = p[(i + 1) % p.length]; if (a[0] >= c) o.push(a); if ((a[0] >= c) !== (b[0] >= c)) { f = (c - a[0]) / (b[0] - a[0]); o.push([c, a[1] + f * (b[1] - a[1])]); } } q = o; }
for (i = 0; i < q.length; i++) { a = q[i]; b = q[(i + 1) % q.length]; s += a[0] * b[1] - b[0] * a[1]; }
return Math.abs(s) / 2;
}
function grow(p, d) {
return p.map(function (b, i) {
var n = p.length, a = p[(i + n - 1) % n], c = p[(i + 1) % n], u = [b[0] - a[0], b[1] - a[1]], v = [c[0] - b[0], c[1] - b[1]], lu = Math.hypot(u[0], u[1]) || 1, lv = Math.hypot(v[0], v[1]) || 1;
var m = [u[1] / lu + v[1] / lv, -u[0] / lu - v[0] / lv], lm = Math.hypot(m[0], m[1]) || 1, h = Math.max(.6, lm / 2);
return [b[0] + m[0] / lm * d / h, b[1] + m[1] / lm * d / h];
});
}
function poly(p, k, dx, dy) { return p.map(function (q) { return ((q[0] + dx) * k).toFixed(1) + 'px ' + ((q[1] + dy) * k).toFixed(1) + 'px'; }).join(', '); }
function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
function calm() { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; }
class Component extends DCLogic {
constructor(props) {
super(props); this.lim = FULL;
this.state = { C: 58, L: 9.2, W: 4.6, shape: 'rect', mech: 'sub', more: '', col: 4, old: 4, wipe: 100, w: 1440, h: 900, copied: 0 };
this.anim = {};
this.heroRef = (el) => { this.hero = el; }; this.planRef = (el) => { this.plan = el; }; this.quoteRef = (el) => { this.quote = el; };
}
componentDidMount() {
this.fit = () => { var w = document.documentElement.clientWidth, h = document.documentElement.clientHeight; if (w !== this.state.w || (w >= 760 && h !== this.state.h)) this.setState({ w: w, h: h }); };
this.fit(); window.addEventListener('resize', this.fit);
if (!calm() && !this.resumed) { this.setState({ C: 0 }); this.spring('C', 0, 58, 0, 14); }
}
componentWillUnmount() { window.removeEventListener('resize', this.fit); if (this.stop) this.stop(); Object.keys(this.anim).forEach((k) => cancelAnimationFrame(this.anim[k].id)); clearTimeout(this.tm); }
fromShared() { super.fromShared(); this.state.wipe = 100; }
halt(key) { if (this.anim[key]) { cancelAnimationFrame(this.anim[key].id); delete this.anim[key]; } }
now(key) { return this.anim[key] ? this.anim[key].x : this.state[key]; }
/* critically damped spring that starts from the current value and speed, so a new touch can take over at any time */
spring(key, from, to, vel, stiff) {
this.halt(key);
if (calm()) { var o = {}; o[key] = to; this.setState(o); return; }
var a = { x: from, v: vel, t: 0, to: to }, w = Math.sqrt(stiff), tiny = key === 'L' || key === 'W' ? .004 : .08;
var step = (t) => {
var dt = Math.min(.034, a.t ? (t - a.t) / 1000 : .016), i, o = {}; a.t = t;
for (i = 0; i < 4; i++) { a.v += (-stiff * (a.x - to) - 2 * w * a.v) * dt / 4; a.x += a.v * dt / 4; }
if (key === 'C' || key === 'wipe') { if (a.x < 0 || a.x > 100) { a.x = clamp(a.x, 0, 100); a.v = 0; } }
if (Math.abs(a.x - to) < tiny && Math.abs(a.v) < tiny * 10) { a.x = to; delete this.anim[key]; } else a.id = requestAnimationFrame(step);
o[key] = a.x; this.setState(o);
};
this.anim[key] = a; a.id = requestAnimationFrame(step); this.setState({});
}
/* one gesture helper: values follow the finger exactly, then keep the speed of the hand */
grab(e, keys, read) {
if (e.button) return; e.preventDefault(); if (this.stop) this.stop();
var id = e.pointerId, sx = e.clientX, sy = e.clientY, start = {}, log = [];
keys.forEach((k) => { start[k] = Math.min(this.now(k), LIM[k][1]); this.halt(k); });
var move = (ev) => {
if (ev.pointerId !== id) return;
var v = read(ev.clientX - sx, ev.clientY - sy, start), o = {};
keys.forEach((k) => { var a = LIM[k][0], b = LIM[k][1], x = v[k]; o[k] = k === 'C' ? clamp(x, a, b) : x < a ? a - .3 * (1 - 1 / ((a - x) + 1)) : x > b ? b + .3 * (1 - 1 / ((x - b) + 1)) : x; });
log.push([ev.timeStamp, o]); while (log.length > 2 && ev.timeStamp - log[0][0] > 90) log.shift(); this.setState(o); this.mark(keys);
};
this.stop = (ev) => {
if (ev && ev.pointerId !== id) return;
window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', this.stop); window.removeEventListener('pointercancel', this.stop); this.stop = null;
if (log.length < 2) { keys.forEach((k) => { var o = {}; o[k] = k === 'C' ? start[k] : clamp(Math.round(start[k] * 10) / 10, LIM[k][0], LIM[k][1]); this.setState(o); }); return; }
var a = log[0], b = log[log.length - 1], still = ev && ev.timeStamp - b[0] > 80, dt = Math.max(1, b[0] - a[0]) / 1000;
keys.forEach((k) => {
var v = still ? 0 : (b[1][k] - a[1][k]) / dt, x = b[1][k], to = clamp(x + v * (k === 'C' ? .32 : .06), LIM[k][0], LIM[k][1]);
if (k === 'C') to = to < 7 ? 0 : to > 93 ? 100 : to; else to = Math.round(to * 10) / 10;
this.spring(k, x, to, v, k === 'C' ? 60 : 260);
});
};
window.addEventListener('pointermove', move); window.addEventListener('pointerup', this.stop); window.addEventListener('pointercancel', this.stop);
}
line(c) { var t = clamp(c, 0, 99.99) / 5, i = Math.floor(t), f = t - i, a = EDGE[i], b = EDGE[i + 1]; return [0, 1].map((q) => [0, 1].map((r) => a[q][r] + (b[q][r] - a[q][r]) * f)); }
clip(c) { if (c < .5) return 'polygon(0 0, 0 0, 0 0)'; var l = this.line(c), z = EDGE[0]; return 'polygon(' + [z[0], z[1], l[1], l[0]].map((q) => ((q[0] - 15) / .8).toFixed(2) + '% ' + ((q[1] - 52) / .36).toFixed(2) + '%').join(', ') + ')'; }
pic(w0, hh, fx, fy) { var w = Math.max(w0, hh * 1.6), h = w / 1.6; return { x: Math.round(-(w - w0) * fx), y: Math.round(Math.min(0, (hh - h) * fy)), w: Math.round(w), h: Math.round(h) }; }
heroPic(s) { var q; if (s.w < 760) { q = this.pic(s.w, 700 * (this.heroTall(s) - 331) / 441, .46, 1); q.y = 95; return q; } return this.pic(s.w, this.heroTall(s), .5, 0); }
heroTall(s) { return s.w < 760 ? clamp(s.h - 124, 540, 770) : Math.round(clamp(Math.min(s.h - 96, clamp(s.w / 1.6, 900, 1240)), 540, 1240)); }
dragHero(e) {
var p = this.heroPic(this.state), mid = (c) => { var l = this.line(c); return (l[0][0] + l[1][0]) / 2; };
this.grab(e, ['C'], (dx, dy, st) => { var x = mid(st.C) + dx / p.w * 100, c = 0, lo = 0, hi = 100, i; for (i = 0; i < 14; i++) { c = (lo + hi) / 2; if (mid(c) < x) lo = c; else hi = c; } return { C: x <= mid(0) ? 0 : x >= mid(100) ? 100 : c }; });
}
geo(s) { var ph = s.w < 760; return { ph: ph, k: ph ? s.w / SH : s.w / SW }; }
dragPlan(e, what) {
var g = this.geo(this.state), L = Math.min(this.state.L, LIM.L[1]);
this.grab(e, what === 'cover' ? ['C'] : ['L', 'W'], (dx, dy, st) => { var x = (g.ph ? dy : dx) / g.k, y = (g.ph ? -dx : dy) / g.k; return what === 'cover' ? { C: st.C + x / L * 100 } : { L: st.L + x, W: st.W + y }; });
}
pickCol(n) { var s = this.state; if (n === s.col) return; this.setState({ old: s.wipe > 50 ? s.col : s.old, col: n, wipe: 0 }); this.spring('wipe', 0, 100, 0, 55); }
bump(key, d) { var from = this.aim(key), o = {}; this.halt(key); o[key] = clamp(Math.round((from + d) * 10) / 10, FULL[key][0], FULL[key][1]); this.setState(o); this.mark([key]); }
goTo(el) { if (el) el.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'start' }); }
copy(text) { var done = (ok) => { this.setState({ copied: ok ? 1 : 2 }); clearTimeout(this.tm); this.tm = setTimeout(() => this.setState({ copied: 0 }), 2600); }; try { navigator.clipboard.writeText(text).then(() => done(true), () => done(false)); } catch (err) { done(false); } }
renderVals() {
var Lr = this.size('L', FULL.L), Wr = this.size('W', FULL.W), drawn = (k) => this.state[k] > LIM[k][1] + .31 ? LIM[k][1] : this.state[k]; this.share(Lr, Wr);
var s = Object.assign({}, this.state, { L: drawn('L'), W: drawn('W') }), g = this.geo(s), k = g.k, ph = g.ph, mid = s.w < 1080, l = this.line(s.C), m = MECH.find((z) => z.id === s.mech), col = COLS[s.col].toLowerCase(), sh = SHAPES.find((z) => z[0] === s.shape)[1].toLowerCase();
var Lt = metres(Lr), Wt = metres(Wr), P = shapePts(s.shape, s.L, s.W), cx = s.L * s.C / 100, H = s.W * k, px = (v) => (v * k).toFixed(1) + 'px';
var A = area(shapePts(s.shape, Lr, Wr)), openA = s.C > 99 ? 0 : area(shapePts(s.shape, Lr, Wr), Lr * s.C / 100);
var abs = 'position: absolute; ', X = 1, box = abs + 'left: ' + px(-X) + '; top: ' + px(-X) + '; width: ' + px(s.L + 2 * X) + '; height: ' + px(s.W + 2 * X) + '; ';
var ring = (dx, dy) => { var a = P.concat([P[0]]), out = a.map((q) => [q[0], q[1]]), inn = a.slice().reverse(); return 'polygon(evenodd, ' + poly(out, k, X, X) + ', ' + poly(inn, k, X + dx, X + dy) + ')'; };
var inP = 'left: 0; top: 0; width: 100%; height: 100%; ', slats = 'background-image: url(' + SLAT[s.col] + '); background-size: ' + px(1.008) + ' ' + px(6) + '; background-repeat: repeat-x; background-position: right top; ';
var wound = Math.sqrt(.045 + (100 - s.C) / 100 * s.L * .0042) / .27, isB = s.mech === 'bench' || s.mech === 'slide', deck = s.mech !== 'sub', curvy = false;
var uy = curvy ? s.W * .2 : 0, uh = curvy ? s.W * .6 : s.W, ucx = s.mech === 'sub' ? (curvy ? .75 : .46) : isB ? -.56 : -.48, img = isB ? 'img/pb.webp' : ROLL[s.col];
var half = (top) => abs + 'left: 0; width: 100%; ' + (top ? 'top: 0; ' : 'bottom: 0; ') + 'height: 50.2%; background-image: url(' + img + '); background-size: 100% ' + px(6.6) + '; background-repeat: no-repeat; background-position: 0 ' + (top ? '0' : '100%') + ';';
var none = 'display: none', deepHalf = (top) => s.mech !== 'sub' ? none : abs + 'left: ' + px(X + ucx - .5 * wound) + '; width: ' + px(wound) + '; top: ' + px(X + uy + (top ? 0 : uh / 2)) + '; height: ' + px(uh / 2) + '; opacity: .5; background-image: url(' + ROLL[s.col] + '); background-size: 100% ' + px(6.6) + '; background-repeat: no-repeat; background-position: 0 ' + (top ? '-' + px(.3) : 'calc(100% + ' + px(.3) + ')') + ';';
var rail = (y) => s.mech !== 'slide' ? none : abs + 'left: ' + px(-2.35) + '; width: ' + px(2.3) + '; top: ' + px(y) + '; height: ' + px(.06) + '; background: linear-gradient(#E3E6E8, #7E868C); box-shadow: 0 2px 2px rgba(30,30,35,.4)';
var ink = '#1B2430', lineCss = 'flex: 1; align-self: center; ', tick = '2px solid ' + ink, fs = ph ? 24 : Math.round(clamp(k * .42, 22, 38)), dimT = 'font-weight: 400; font-size: ' + fs + 'px; line-height: 1; letter-spacing: -.01em; white-space: nowrap; ';
var gripSize = ph ? 52 : 60, grip = 'position: absolute; width: ' + gripSize + 'px; height: ' + gripSize + 'px; left: ' + -gripSize / 2 + 'px; top: ' + -gripSize / 2 + 'px; border-radius: 50%; display: grid; place-items: center; touch-action: none; box-shadow: 0 5px 18px rgba(10,20,30,.4); ';
var pad = s.w < 760 ? 18 : Math.round(clamp(s.w * .033, 24, 48)), q = MORE.find((z) => z.id === s.more) || m, sized = this.has('L') && this.has('W'), buyer = this.buyer(s, 'Number of covers', [['L', 'pool length'], ['W', 'pool width']]), wide = this.has('W') ? Wr : this.odd('W') || 0;
/* 19200 is known not to reach 7 m. Its largest size and that of 19100 are not published, so below that the request says it needs checking */
var off = this.outside(['L', 'W']), plan = this.has('shape') && s.shape !== 'rect', tooWide = this.has('mech') && (q.wide ? wide > q.wide : q.id === 'sub' && wide >= 7);
var check = off.length ? 'This is outside our standard sizes of 4 to 20 m long and 2.5 to 7 m wide. Send it as it is, and we’ll tell you what is possible.' : tooWide ? 'Model ' + q.model + (q.wide ? ' fits pools up to ' + q.wide + ' m wide.' : ' does not fit a pool 7 m wide.') + ' Choose another roll position, or send it and we’ll suggest one.' : !this.has('mech') ? '' : q.id === 'sub' || q.id === 'pit' ? 'We’ll check that model ' + q.model + ' fits your pool size before we quote.' : '';
var spot = (z) => z.at[0].toUpperCase() + z.at.slice(1) + ' (' + z.model + ')';
var body = 'Hello,\n\nPlease quote for this pool cover:\n' + [told('Roll position', this.has('mech'), spot(q)), this.ask('Pool length', 'L', Lt), this.ask('Pool width', 'W', Wt), told('Pool shape', this.has('shape'), sh), told('Slat colour', this.has('col'), col)].concat(sized ? 'Estimated cover area: ' + A.toFixed(0) + ' m²' + (plan ? ', to be confirmed from a pool plan' : '') : [], off.length ? 'To check: the pool is outside the standard sizes' : tooWide ? 'Model ' + q.model + ' does not fit this width: please suggest another roll position' : check ? 'To check: size for model ' + q.model : []).join('\n') + '\n\n' + buyer.lines.join('\n') + '\n' + buyer.pool + '\n';
var btn = 'min-height: 54px; padding: 0 26px; border: 0; background: ' + ink + '; color: #FFFFFF; font: 600 20px/1 Ysabeau, Optima, sans-serif; cursor: pointer';
var typeL = this.typed('L', FULL.L), typeW = this.typed('W', FULL.W), ho = this.heroTall(s), mk = (ph ? Math.min(s.w - 36, 360) : mid ? 320 : 380) / 13.4;
return Object.assign(buyer, {
useSetup: () => { this.useAll(['L', 'W', 'shape', 'mech', 'col']); this.goTo(this.quote); },
hint: { hero: hintAt(!this.has('C'), 'Drag to cover the pool', 32, ph, ph), C: hintAt(!this.has('C'), 'Drag the cover', gripSize / 2, true, ph, ph ? -90 : 0), L: hintAt(!(this.has('L') && this.has('W')), 'Drag to set the size', gripSize / 2, ph, ph, ph ? -90 : 0) }, shapeText: 'Shape: ' + sh,
heroRef: this.heroRef, planRef: this.planRef, quoteRef: this.quoteRef, wide: !ph, ph: ph, pad: pad, padIn: ph ? pad : 28, gap: ph ? 64 : 120, gapS: ph ? 52 : 84, colGap: ph ? 0 : Math.round(s.w * .07), h2: Math.round(clamp(s.w * .05, 40, 72)),
heroH: ho, pic: this.heroPic(s), noteR: ph ? 18 : 28, noteW: ph ? s.w : 336 + pad, h1Top: ph ? 20 : 30, h1Size: Math.round(ph ? clamp(s.w * .118, 40, 80) : clamp(s.w * .048, 48, 88)), h1Max: ph ? '6.4em' : 'none',
sceneNew: SCENE[s.col], sceneOld: SCENE[s.old], heroClip: this.clip(s.C), fullClip: this.clip(100), wipeClip: this.clip(s.wipe), hx: (l[0][0] + l[1][0]) / 2, hy: (l[0][1] + l[1][1]) / 2, Cr: Math.round(s.C / 5) * 5,
setC: (e) => { this.halt('C'); this.setState({ C: +e.target.value }); }, dragHero: (e) => this.dragHero(e), toPlan: () => this.goTo(this.plan), toQuote: () => this.goTo(this.quote), btn: btn, main: ph ? btn.replace('0 26px', '0 12px').replace('600 20px', '600 18px') + '; white-space: nowrap' : btn, quiet: btn.replace('0 26px', '0 12px').replace('600 20px', '600 18px').replace('background: ' + ink + '; color: #FFFFFF', 'background: #E4EAEC; color: ' + ink), sq: 'width: 48px; height: 48px; padding: 0; border: 0; display: grid; place-items: center; background: #E4EAEC; color: ' + ink + '; cursor: pointer',
slatCols: ph ? 'minmax(0, 1fr)' : 'minmax(0, 5fr) minmax(0, 6fr)',
stage: { h: Math.round(ph ? SW * k : SH * k), ox: OX * k, oy: OY * k, box: abs + 'left: 0; top: 0; width: ' + (SW * k).toFixed(1) + 'px; height: ' + (SH * k).toFixed(1) + 'px; transform-origin: 0 0; transform: ' + (ph ? 'translateX(' + s.w + 'px) rotate(90deg)' : 'none') },
copeBox: box + 'filter: drop-shadow(0 0 1px rgba(30,25,20,.7))', copeFill: abs + inP + 'background: url(img/cop.webp) 0 0 / ' + px(5) + ' #8F887D; clip-path: polygon(' + poly(grow(P, .45), k, X, X) + ')',
poolBox: box + 'background: url(img/water.webp) ' + px(X - .3) + ' ' + px(X - .2) + ' / ' + px(12.8) + ' ' + px(6.4) + ' no-repeat #3F8F96; clip-path: polygon(' + poly(P, k, X, X) + ')',
unitWaterA: deepHalf(true), unitWaterB: deepHalf(false),
shadeDeep: abs + inP + 'background: rgba(3,42,52,.5); clip-path: ' + ring(.42, .26), shadeEdge: abs + inP + 'background: rgba(20,24,40,.42); clip-path: ' + ring(.1, .06),
coverBox: s.C < .3 ? none : abs + slats + 'left: ' + px(X + (s.mech === 'sub' && !curvy ? .22 : 0)) + '; width: ' + px(Math.max(0, cx - (s.mech === 'sub' && !curvy ? .22 : 0))) + '; top: ' + px(X + .03) + '; height: ' + px(s.W - .06) + ';',
coverCast: s.C < .3 || s.C > 99.7 ? none : abs + 'left: ' + px(X + cx) + '; width: ' + px(.34) + '; top: ' + px(X) + '; height: ' + px(s.W) + '; background: linear-gradient(90deg, rgba(3,36,46,.62), rgba(3,36,46,.5) 72%, rgba(3,36,46,0))',
railA: rail(.18), railB: rail(s.W - .24),
apron: !deck || s.C < 1.5 ? none : abs + slats + 'background-position: left top; left: ' + px(ucx) + '; width: ' + px(-ucx + (curvy ? 1.0 : .02)) + '; top: ' + px(uy + .03) + '; height: ' + px(uh - .06) + '; box-shadow: ' + px(.05) + ' ' + px(.1) + ' ' + px(.08) + ' rgba(20,20,30,.5)' + (curvy ? '; clip-path: inset(0 ' + px(.98) + ' 0 0)' : ''),
unitBox: !deck ? none : abs + 'left: ' + px(ucx - .5 * (isB ? 1 : wound)) + '; width: ' + px(isB ? 1 : wound) + '; top: ' + px(uy - .3) + '; height: ' + px(uh + .6) + '; filter: drop-shadow(' + px(.2) + ' ' + px(.13) + ' ' + px(.03) + ' rgba(22,20,28,.55)); translate: ' + (s.mech === 'slide' && s.C < 1.5 ? px(-1.2) : '0px'), unitA: half(true), unitB: half(false),
dimL: abs + 'left: 0; top: ' + px(-.95) + '; width: ' + px(s.L) + '; height: ' + px(.4) + '; display: flex; align-items: center; gap: 12px; color: ' + ink, dimLineA: lineCss + 'height: 14px; border-left: ' + tick + '; background: linear-gradient(' + ink + ', ' + ink + ') 0 50% / 100% 2px no-repeat', dimLineB: lineCss + 'height: 14px; border-right: ' + tick + '; background: linear-gradient(' + ink + ', ' + ink + ') 0 50% / 100% 2px no-repeat', dimTextL: dimT + (ph ? 'transform: rotate(180deg)' : ''),
dimW: abs + 'left: ' + px(s.L + (ph ? .68 : .55)) + '; top: 0; width: ' + px(.4) + '; height: ' + px(s.W) + '; display: flex; flex-direction: column; align-items: center; gap: 10px; color: ' + ink, dimLineC: 'flex: 1; width: 14px; border-top: ' + tick + '; background: linear-gradient(' + ink + ', ' + ink + ') 50% 0 / 2px 100% no-repeat', dimLineD: 'flex: 1; width: 14px; border-bottom: ' + tick + '; background: linear-gradient(' + ink + ', ' + ink + ') 50% 0 / 2px 100% no-repeat', dimTextW: dimT + 'writing-mode: vertical-rl; transform: rotate(180deg)',
coverGripAt: abs + 'left: ' + px(cx) + '; top: ' + px(s.W / 2), sizeGripAt: abs + 'left: ' + px(s.L) + '; top: ' + px(s.W), grip: grip + 'background: #FFFFFF', gripDark: grip + 'background: ' + ink, curC: ph ? 'ns-resize' : 'ew-resize', curS: ph ? 'nesw-resize' : 'nwse-resize', dragCover: (e) => this.dragPlan(e, 'cover'), dragSize: (e) => this.dragPlan(e, 'size'),
Lt: Lt, Wt: Wt, steps: [['Length', 'L', Lt], ['Width', 'W', Wt]].map((z) => ({ name: z[0], val: z[2], less: z[0] + ', 10 cm less', more: z[0] + ', 10 cm more', down: () => this.bump(z[1], -.1), up: () => this.bump(z[1], .1) })),
shapes: SHAPES.map((z) => ({ name: z[1], on: z[0] === s.shape, bg: z[0] === s.shape ? ink : '#E4EAEC', fg: z[0] === s.shape ? '#FFFFFF' : ink, d: 'M' + shapePts(z[0], 42, 20).map((q) => (q[0] + 2).toFixed(1) + ' ' + (q[1] + 3).toFixed(1)).join('L') + 'Z', pick: () => { this.setState({ shape: z[0] }); this.mark(['shape']); } })),
openText: openA < .05 ? A.toFixed(0) + ' m² covered, pool closed' : openA.toFixed(0) + ' of ' + A.toFixed(0) + ' m² not covered', toggle: () => this.spring('C', this.now('C'), this.state.C > 50 ? 0 : 100, 0, 12), toggleLabel: s.C > 50 ? 'Open the cover' : 'Close the cover',
rollCols: ph ? 'minmax(0, 1fr)' : 'minmax(0, 5fr) minmax(0, 8fr)', noteCols: ph ? 'minmax(0, 1fr)' : 'minmax(0, 300px) minmax(0, 1fr)',
needs: MECH.map((z) => { var on = z.id === s.mech; return { need: z.need, on: on, wt: on ? 600 : 400, fg: ink, dot: on ? '7px' : '2px', lead: 'M20 42L' + z.roll.join(' '), sec: z.sec, secAlt: on ? z.secAlt : '', op: on ? 1 : 0, pick: () => { this.setState({ mech: z.id, more: '' }); this.mark(['mech']); } }; }), photo: m.photo, photoAlt: m.alt, mechTitle: m.name, mechWhy: m.why, mechFit: 'Model ' + m.model + (m.id === 'sub' ? '. It does not reach the full 7 m width of the covers on the deck. Send us your pool size and we’ll check it.' : ', for pools up to 7 × 20 m.'),
colH: ph ? 330 : Math.round(clamp(s.w * .45, 400, 680)), pic2: ph ? Object.assign(this.pic(s.w, 400, .5, 1), { y: -70 }) : this.pic(s.w, Math.round(clamp(s.w * .45, 400, 680)), .5, .93), colAlt: 'The same pool closed with ' + col + ' slats', swN: ph ? 4 : 8, swH: ph ? 92 : 190, swT: ph ? 150 : 270, swPad: ph ? 10 : 18,
cols: COLS.map((z, n) => ({ name: z, on: n === s.col, img: SLAT[n], wt: n === s.col ? 600 : 400, bar: n === s.col ? ink : 'transparent', pick: () => { this.pickCol(n); this.mark(['col']); } })),
short: (sized ? '' : 'Example: ') + Lt + ' × ' + Wt + ' m' + (ph ? ', ' : ' ') + (ph ? col : sh + ', ' + col + ', roll ' + q.at),
duskH: ph ? 460 : 860, duskText: 'margin: 0; font-weight: 300; font-size: ' + Math.round(clamp(s.w * .045, 36, 64)) + 'px; line-height: 1.05; letter-spacing: -.03em; ' + (ph ? 'padding: 26px 18px 0' : 'position: absolute; left: ' + pad + 'px; bottom: 40px; max-width: 11em; color: #FFFFFF'),
factCols: ph ? 'minmax(0, 1fr)' : 'minmax(0, 4fr) minmax(0, 7fr)', dlCols: ph ? 'minmax(0, 1fr)' : 'repeat(2, minmax(0, 1fr))',
facts: [['Largest pool', '7 × 20 m for covers on the deck, in a bench or on rails. Ask us about the other models'], ['Slats', 'Hollow polycarbonate, 14 mm thick, 4.6 kg per m²'], ['Motor', 'Low-voltage, 285 W, inside the roll. Comes with a remote control'], ['Warranty', 'Three years on slats and motor'], ['Production time', '15 days, plus shipping'], ['Minimum order', 'None. You can order a single cover']].map((z) => ({ k: z[0], v: z[1] })),
caption: sized ? Lt + ' × ' + Wt + ' m, about ' + A.toFixed(0) + ' m² of cover' + (plan ? '. We confirm the area from your pool plan.' : '') : off.length ? 'Example pool. The size you typed is in the request.' : 'Example pool. Your size goes in the request once you choose it.', check: check,
shape: this.has('shape') ? s.shape : '', mech: this.has('mech') ? q.id : '', colIx: this.has('col') ? String(s.col) : '', shapeOpts: CHOOSE.concat(SHAPES.map((z) => ({ v: z[0], t: z[1] }))), mechOpts: CHOOSE.concat(MECH.concat(MORE).map((z) => ({ v: z.id, t: spot(z) }))), colOpts: CHOOSE.concat(COLS.map((z, n) => ({ v: String(n), t: z }))), Lq: this.field('L', Lt), Wq: this.field('W', Wt), typeL: typeL.input, doneL: typeL.change, typeW: typeW.input, doneW: typeW.change,
setShape: this.pick('shape', (z) => this.setState({ shape: z })), setMech: this.pick('mech', (z) => this.setState(MECH.some((x) => x.id === z) ? { mech: z, more: '' } : { more: z })), setCol: this.pick('col', (z) => this.pickCol(+z)),
chat: 'https://wa.me/8613612818132?text=' + encodeURIComponent(body), mail: 'mailto:monica@poolmaxpool.com?subject=' + encodeURIComponent('Quote: ' + (this.has('mech') ? q.name : 'slatted pool cover') + (sized ? ', ' + Lt + ' x ' + Wt + ' m' : '')) + '&body=' + encodeURIComponent(body), planMail: 'mailto:monica@poolmaxpool.com?subject=' + encodeURIComponent('Pool plan: oval or freeform') + '&body=' + encodeURIComponent('Hello,\n\nOur pool is oval or freeform. The plan is attached.\n\nCountry or region: ' + SHARED.country + '\n'), bigMail: 'mailto:monica@poolmaxpool.com?subject=' + encodeURIComponent('Quote: cover for a larger pool') + '&body=' + encodeURIComponent('Hello,\n\nPlease quote for a cover for this pool:\nLength: \nWidth: \nShape: ' + (this.has('shape') ? sh : '') + '\nRoll position: ' + (this.has('mech') ? spot(q) : '') + '\nSlat colour: ' + (this.has('col') ? col : '') + '\n\nCountry or region: ' + SHARED.country + '\nNew or existing pool: ' + SHARED.pool + '\n'), body: body, copy: () => { if (!buyer.stop) this.copy(this.renderVals().body); }, copyLabel: s.copied === 1 ? 'Request copied' : s.copied === 2 ? 'Copy was blocked' : 'Copy the text',
mini: { box: 'position: relative; width: ' + (13.4 * mk).toFixed(0) + 'px; height: ' + (7.4 * mk).toFixed(0) + 'px; overflow: hidden; background: url(img/pave.webp) ' + (-1.2 * mk).toFixed(0) + 'px ' + (-.9 * mk).toFixed(0) + 'px / ' + (SW * mk).toFixed(0) + 'px', cope: abs + 'inset: 0; background: #958D80; clip-path: polygon(' + poly(grow(P, .45), mk, (13.4 - s.L) / 2, (7.4 - s.W) / 2) + ')', pool: abs + 'inset: 0; clip-path: polygon(' + poly(P, mk, (13.4 - s.L) / 2, (7.4 - s.W) / 2) + ')', slats: abs + 'inset: 0; background: url(' + SLAT[s.col] + ') 0 0 / ' + (1.008 * mk).toFixed(1) + 'px auto repeat' }
});
}
}
VIEWS.covers = Component;
})();
