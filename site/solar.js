(function () {
var ink = '#1B2430', abs = 'position: absolute; ', none = 'display: none';
function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
function calm() { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; }

var R = Math.PI / 180, SW = 28, SH = 14.64, HX = 8.4, HY = 7.32, RING = 6.4, PX0 = 18.4, PY0 = 1.3, ROOF = 46;
var LIM = { L: [4, 12], W: [2.5, 6], tilt: [5, 45], hour: [7, 17] }, HARD = { hour: 1 }, STEP = { L: .1, W: .1, tilt: 1, hour: .25, az: 1 }, THROW = { az: .22, hour: .1 };
/* [city, latitude, country]; the latitude sets the sun angle. Listed by country */
var CITY = [
['Buenos Aires', -34.6, 'Argentina'],
['Adelaide', -34.9, 'Australia'], ['Brisbane', -27.5, 'Australia'], ['Melbourne', -37.8, 'Australia'], ['Perth', -31.9, 'Australia'], ['Sydney', -33.9, 'Australia'],
['Rio de Janeiro', -22.9, 'Brazil'], ['São Paulo', -23.6, 'Brazil'],
['Calgary', 51.1, 'Canada'], ['Montreal', 45.5, 'Canada'], ['Toronto', 43.7, 'Canada'], ['Vancouver', 49.2, 'Canada'],
['Santiago', -33.4, 'Chile'], ['Shanghai', 31.2, 'China'], ['Bogotá', 4.7, 'Colombia'], ['Marseille', 43.3, 'France'], ['Paris', 48.9, 'France'], ['Berlin', 52.5, 'Germany'], ['Athens', 38.0, 'Greece'], ['Rome', 41.9, 'Italy'], ['Tokyo', 35.7, 'Japan'], ['Kuala Lumpur', 3.1, 'Malaysia'], ['Amsterdam', 52.4, 'Netherlands'], ['Lima', -12.0, 'Peru'], ['Lisbon', 38.7, 'Portugal'], ['Singapore', 1.3, ''],
['Cape Town', -33.9, 'South Africa'], ['Durban', -29.9, 'South Africa'], ['Johannesburg', -26.2, 'South Africa'],
['Barcelona', 41.4, 'Spain'], ['Madrid', 40.4, 'Spain'], ['Bangkok', 13.8, 'Thailand'], ['Dubai', 25.1, 'UAE'], ['London', 51.5, 'UK'],
['Houston', 29.8, 'USA'], ['Los Angeles', 34.1, 'USA'], ['Miami', 25.8, 'USA'], ['Orlando', 28.5, 'USA'], ['Phoenix', 33.4, 'USA']];
var HOME = CITY.findIndex((c) => c[0] === 'Sydney'), place = (c) => c[2] ? c[0] + ', ' + c[2] : c[0];
var DIR = ['North', 'North-east', 'East', 'South-east', 'South', 'South-west', 'West', 'North-west'];
/* sizes, codes and share of the pool surface from the 2026 catalogue; it gives no share for EPDM, so that uses SPASA's 80% */
var PANELS = [['Ezy', 2, 1, '00142'], ['Ezy', 3, 1, '00146'], ['Ezy', 4, 1, '00148'], ['Maxi', 1.6, .7, '00164'], ['Maxi', 2, .7, '00186'], ['Maxi', 2, 1, '00200'], ['EPDM', 3, .38, '00152'], ['EPDM', 6, .38, '00154'], ['EPDM', 3, .72, '00156'], ['EPDM', 6, .72, '00158']];
var SHARE = { Ezy: .7, Maxi: .3, EPDM: .8 }, KIND = { Ezy: 'Ezy panel', Maxi: 'Maxi glass panel', EPDM: 'EPDM strip' };
var DAY = ['img/day07.webp', 'img/day08.webp', 'img/day09.webp', 'img/day10.webp', 'img/day11.webp', 'img/day12.webp', 'img/day13.webp', 'img/day14.webp', 'img/day15.webp', 'img/day16.webp', 'img/day17.webp'];
/* clear equinox day; vectors are east, north, up */
function sunVec(lat, h) { var ha = (h - 12) * 15 * R, l = lat * R; return [-Math.sin(ha), -Math.sin(l) * Math.cos(ha), Math.cos(l) * Math.cos(ha)]; }
function beam(alt) { if (alt <= .01) return 0; var am = 1 / (alt + .50572 * Math.pow(6.07995 + Math.asin(alt) / R, -1.6364)); return 1.353 * Math.pow(.7, Math.pow(am, .678)); }
function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
function norm(az, t) { return [Math.sin(az * R) * Math.sin(t * R), Math.cos(az * R) * Math.sin(t * R), Math.cos(t * R)]; }
var memo = {};
function day(lat, az, t) { var key = lat + '|' + Math.round(az * 2) + '|' + Math.round(t * 2); if (memo[key]) return memo[key]; var n = norm(az, t), sum = 0, h, s, I; for (h = 6.125; h < 18; h += .25) { s = sunVec(lat, h); I = beam(s[2]); sum += I * (Math.max(0, dot(s, n)) + .1 * (1 + Math.cos(t * R)) / 2) * .25; } return memo[key] = sum; }
function best(lat) { var b = 0, t; for (t = 0; t <= 60; t += 3) b = Math.max(b, day(lat, lat < 0 ? 0 : 180, t)); return b; }
function sunAz(lat, h) { var s = sunVec(lat, h); return Math.atan2(s[0], s[1]) / R; }
function hull(p) { var s = p.slice().sort((x, y) => x[0] - y[0] || x[1] - y[1]), cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), half = (l) => { var h = []; l.forEach((q) => { while (h.length > 1 && cr(h[h.length - 2], h[h.length - 1], q) <= 0) h.pop(); h.push(q); }); h.pop(); return h; }; return half(s).concat(half(s.slice().reverse())); }
class Component extends DCLogic {
constructor(props) { super(props); this.lim = LIM; this.state = { L: 9.2, W: 4.6, city: HOME, panel: 2, az: 38, tilt: 22, hour: 10, w: 1440, h: 900, copied: 0 }; this.anim = {}; this.heroRef = (el) => { this.hero = el; }; this.planRef = (el) => { this.plan = el; }; this.quoteRef = (el) => { this.quote = el; }; this.houseRef = (el) => { this.houseEl = el; }; }
componentDidMount() { this.fit = () => { var w = document.documentElement.clientWidth, h = document.documentElement.clientHeight; if (w !== this.state.w || (w >= 760 && h !== this.state.h)) this.setState({ w: w, h: h }); }; this.fit(); window.addEventListener('resize', this.fit); if (!calm() && !this.resumed) { this.state.hour = 7; this.spring('hour', 10, 0, 5); } }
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
heroH: ph ? clamp(s.h - 124, 540, 770) : Math.round(clamp(Math.min(s.h - 96, clamp(s.w / 1.6, 900, 1240)), 540, 1240)), h1Top: ph ? 20 : 30, h1Size: Math.round(ph ? clamp(s.w * .118, 40, 80) : clamp(s.w * .048, 48, 88)), h1Max: ph ? '6.4em' : 'none', noteR: ph ? 18 : 28, noteW: ph ? Math.min(s.w - 16, 352) : 350 + pad,
btn: btn, main: ph ? btn.replace('0 26px', '0 12px').replace('600 20px', '600 18px') + '; white-space: nowrap' : btn, quiet: btn.replace('0 26px', '0 12px').replace('600 20px', '600 18px').replace('background: ' + ink + '; color: #FFFFFF', 'background: #E4EAEC; color: ' + ink), sq: 'width: 48px; height: 48px; padding: 0; border: 0; display: grid; place-items: center; background: #E4EAEC; color: ' + ink + '; cursor: pointer',
slatCols: ph ? 'minmax(0, 1fr)' : 'minmax(0, 5fr) minmax(0, 6fr)', factCols: ph ? 'minmax(0, 1fr)' : 'minmax(0, 5fr) minmax(0, 7fr)', dlCols: ph ? 'minmax(0, 1fr)' : 'repeat(2, minmax(0, 1fr))',
toPlan: () => this.goTo(this.plan), toQuote: () => this.goTo(this.quote), copyLabel: s.copied === 1 ? 'Request copied' : s.copied === 2 ? 'Copy was blocked' : 'Copy the text' };
}

geo(s) { var ph = s.w < 760; return { ph: ph, k: ph ? s.w / SH : s.w / SW, swap: true }; }
angle(ev) { var b = this.houseEl.getBoundingClientRect(); return Math.atan2(ev.clientX - b.left, b.top - ev.clientY) / R; }
dragHouse(e) { var last = this.angle(e), sum = 0; this.grab(e, ['az'], (ev, st) => { var a = this.angle(ev), d = ((a - last + 540) % 360) - 180; last = a; sum += d; return { az: st.az + sum }; }); }
dragSun(e, ph) { var lat = CITY[this.state.city][1], off = null; this.grab(e, ['hour'], (ev) => { var a = this.angle(ev) - (ph ? 90 : 0), b = 1e9, bh = 12, h, d; for (h = 7; h <= 17; h += .05) { d = Math.abs(((sunAz(lat, h) - a + 900) % 360) - 180); if (d < b) { b = d; bh = h; } } return { hour: bh }; }); }
dragTime(e, w) { var x = e.clientX; this.grab(e, ['hour'], (ev, st) => ({ hour: st.hour + (ev.clientX - x) / w * 10 })); }
turnTo(a) { var c = this.state.az, d = ((a - c + 540) % 360 + 360) % 360 - 180; this.spring('az', c + d, 0, 60); }
pickCity(n) { var a = CITY[this.state.city][1] < 0, b = CITY[n][1] < 0; this.setState({ city: n }); /* the example roof turns to the sunny side; a roof the buyer has set stays put */
if (a !== b && !this.has('az')) this.turnTo(this.aim('az') + 180); }
renderVals() {
var L = this.size('L', LIM.L), W = this.size('W', LIM.W); this.share(L, W);
var s = this.state, v = this.base(s), ph = v.ph, g = this.geo(s), k = g.k, px = (m) => (m * k).toFixed(1) + 'px', lat = CITY[s.city][1], az = ((this.aim('az') % 360) + 360) % 360, t = clamp(s.tilt, 5, 45), pool = L * W, i;
var B = best(lat), panel = PANELS[s.panel], share = SHARE[panel[0]], needAt = (a) => pool * share / (day(lat, a, t) / B), need = needAt(az), n0 = Math.round(need), pct = Math.round(day(lat, az, t) / B * 100), face = Math.round(az / 45) % 8, sun = sunVec(lat, s.hour), I = beam(sun[2]);
var hw = 4.6 * Math.cos(t * R), rise = 4.6 * Math.sin(t * R), H = 2.7, a = s.az * R, lit = (n) => .36 + .64 * Math.max(0, dot(n, sun)) * Math.min(1, I / .75 + .15), front = norm(s.az, t), back = norm(s.az + 180, t);
var P = (x, y, z) => [Math.cos(a) * x + Math.sin(a) * y, -Math.sin(a) * x + Math.cos(a) * y, z], sh = Math.min(3, 1 / Math.max(.1, sun[2])), cast = (p) => [HX + p[0] - sun[0] * p[2] * sh, HY - p[1] + sun[1] * p[2] * sh];
var pts = []; [[-5, -hw], [5, -hw], [5, hw], [-5, hw]].forEach((q) => { pts.push(cast(P(q[0], q[1], 0)), cast(P(q[0], q[1], H))); }); pts.push(cast(P(5, 0, H + rise)), cast(P(-5, 0, H + rise)));
var arc = '', tick = '', q, az1; for (i = 7; i <= 17.001; i += .02) { q = sunAz(lat, i) * R; arc += (arc ? 'L' : 'M') + (HX + RING * Math.sin(q)).toFixed(2) + ' ' + (HY - RING * Math.cos(q)).toFixed(2); }
for (i = 7; i <= 17; i++) { q = sunAz(lat, i) * R; tick += 'M' + (HX + (RING - .16) * Math.sin(q)).toFixed(2) + ' ' + (HY - (RING - .16) * Math.cos(q)).toFixed(2) + 'L' + (HX + (RING + .16) * Math.sin(q)).toFixed(2) + ' ' + (HY - (RING + .16) * Math.cos(q)).toFixed(2); }
az1 = sunAz(lat, s.hour) * R;
var frac = Math.min(1, need / (ROOF * .92)), cw = 9.6 * frac, mm = Math.round(s.hour * 60 / 5) * 5, clock = Math.floor(mm / 60) + ':' + (mm % 60 < 10 ? '0' : '') + mm % 60;
var slope = (top) => abs + 'left: 0; width: 100%; height: 50%; ' + (top ? 'top: 0' : 'bottom: 0') + '; background: url(img/rooftex.webp) 0 0 / ' + px(3.6), dim = (n) => abs + 'inset: 0; background: rgba(16,18,28,' + ((1 - lit(n)) * .8).toFixed(3) + ')';
var gs = ph ? 52 : 60, grip = abs + 'width: ' + gs + 'px; height: ' + gs + 'px; left: ' + -gs / 2 + 'px; top: ' + -gs / 2 + 'px; border-radius: 50%; display: grid; place-items: center; touch-action: none; box-shadow: 0 5px 18px rgba(10,20,30,.4); ';
var f = clamp(s.hour, 7, 17) - 7, f0 = Math.min(10, Math.floor(f + 1e-6)), fr = f - f0, all = DIR.map((z, n) => needAt(n * 45)), top = Math.max.apply(null, all.concat(need)), trackL = ph ? 54 : v.noteW + 90, trackW = s.w - trackL - (ph ? 54 : v.pad + 40);
var count = Math.ceil(need / (panel[1] * panel[2]) - 1e-6), size = (q) => q[1] + ' × ' + q[2] + ' m', unit = (panel[0] === 'EPDM' ? 'strip' : 'panel') + (count === 1 ? '' : 's');
var total = (n, q) => String(Math.round(n * q[1] * q[2] * 10) / 10), kinds = KIND[panel[0]] + (count === 1 ? '' : 's'), sized = this.has('L') && this.has('W'), cityOk = this.has('city') && !s.other, ready = sized && this.odd('tilt') === undefined && cityOk && this.has('az') && this.has('panel'), buyer = this.buyer(s, 'Number of pools', [['L', 'pool length'], ['W', 'pool width'], ['tilt', 'roof angle']]), off = this.outside(['L', 'W', 'tilt']), town = (s.town || '').trim(), slope0 = this.asked('tilt', Math.round(t), String);
var estimate = count + ' ' + unit + ', ' + total(count, panel) + ' m² in total, for ' + n0 + ' m² of panels needed at a roof angle of ' + Math.round(t) + '°';
var body = 'Hello,\n\nPlease quote for solar pool heating:\n' + [told('Panel type', this.has('panel'), KIND[panel[0]] + ', ' + size(panel) + ' (model ' + panel[3] + ')'), this.ask('Pool length', 'L', metres(L)), this.ask('Pool width', 'W', metres(W)), told('Panel direction', this.has('az'), DIR[face].toLowerCase()), told('Roof angle', slope0 !== '', slope0 + '°'), s.other ? 'City: ' + (town || 'another city, name not given yet') : told('City', cityOk, place(CITY[s.city]))].concat(ready ? 'Estimate per pool: ' + estimate : []).join('\n') + '\n\n' + buyer.lines.join('\n') + '\nRoof notes: ' + (s.roofNotes || '').trim() + '\nMonths of use, water temperature: ' + (s.months || '').trim() + '\n';
/* the comparison uses the chosen size for its own type, and the largest size for the other */
var forType = (type, n) => { var q = panel[0] === type ? panel : PANELS[n], area = pool * SHARE[type] / (day(lat, az, t) / B); var c = Math.ceil(area / (q[1] * q[2]) - 1e-6); return c + ' panels of ' + size(q) + ', ' + total(c, q) + ' m² in total (' + Math.round(area) + ' m² needed)'; };
var choose = (type, n) => () => { if (PANELS[this.state.panel][0] !== type) this.setState({ panel: n }); this.mark(['panel']); this.goTo(this.plan); };
var typeL = this.typed('L', LIM.L), typeW = this.typed('W', LIM.W), typeT = this.typed('tilt', LIM.tilt);
var set = (key, z) => { this.halt(key); var o = {}; o[key] = z; this.setState(o); };
/* early in the day the sun is near the left edge, so its label moves in */
var sunHint = hintAt(!this.has('hour'), 'Drag to move the sun', 36, true, ph);
return Object.assign(v, buyer, {
useSetup: () => { this.useAll(['L', 'W', 'tilt', 'az', 'city', 'panel']); this.goTo(this.quote); }, other: s.other, town: s.town || '', setTown: (e) => this.setState({ town: e.target.value }),
hint: { hero: Object.assign(sunHint, { tip: sunHint.tip + '; left: ' + Math.max(0, 92 - trackL - trackW * f / 10).toFixed(0) + 'px' }), sun: hintAt(!this.has('hour'), 'Drag the sun', gs / 2, true, ph, ph ? -90 : 0), az: hintAt(!this.has('az'), 'Drag to turn the roof', gs / 2, false, ph, -(s.az + 180) - (ph ? 90 : 0)), L: hintAt(!(this.has('L') && this.has('W')), 'Drag to set the size', gs / 2, false, ph, ph ? -90 : 0) }, north: abs + 'left: ' + px(1.2) + '; top: ' + px(11.1) + '; transform: translate(-50%, -50%)' + (ph ? ' translateY(' + px(-.75) + ') rotate(-90deg)' : '') + '; color: #FFFFFF; font-weight: 600; font-size: ' + (ph ? 16 : 19) + 'px; line-height: 1',
/* on phones the picture is small enough to keep both the panels and the pool in view */
pic: ph ? this.pic(s.w, Math.max(556, v.heroH - 176), .55, 0) : this.pic(s.w, v.heroH, .5, 0, .08), frames: DAY.map((z, n) => ({ src: z, alt: n === f0 ? 'House with black solar collectors on a metal roof above a pool' : '', op: n === f0 ? 1 : n === f0 + 1 ? fr.toFixed(3) : 0 })),
track: abs + 'left: ' + trackL + 'px; width: ' + trackW + 'px; height: 72px; bottom: ' + (ph ? 226 : 44) + 'px', capW: ph ? '100%' : v.noteW + 'px', trackBack: ph ? abs + 'top: 0; bottom: -40px; left: -54px; right: -54px; background: #FFFFFF' : none, ticks: DAY.map((z, n) => ({ x: n * 10 })), hour: Math.round(s.hour * 2) / 2, hourX: f * 10, clock: clock, setHour: (e) => set('hour', +e.target.value), dragTime: (e) => this.dragTime(e, trackW),
stage: { h: Math.round(ph ? SW * k : SH * k), box: abs + 'left: 0; top: 0; width: ' + px(SW) + '; height: ' + px(SH) + '; transform-origin: 0 0; transform: ' + (ph ? 'translateX(' + s.w + 'px) rotate(90deg)' : 'none') },
cope: abs + 'left: ' + px(PX0 - .45) + '; top: ' + px(PY0 - .45) + '; width: ' + px(s.W + .9) + '; height: ' + px(s.L + .9) + '; background: url(img/cop.webp) 0 0 / ' + px(5) + ' #8F887D; box-shadow: 0 0 2px rgba(30,25,20,.7)',
water: abs + 'left: ' + px(PX0) + '; top: ' + px(PY0) + '; width: ' + px(s.W) + '; height: ' + px(s.L) + '; overflow: hidden; background: #3F8F96', waterFill: abs + 'left: ' + px(s.W) + '; top: 0; width: ' + px(s.L) + '; height: ' + px(s.W) + '; transform-origin: 0 0; transform: rotate(90deg); background: url(img/water.webp) ' + px(-.3) + ' ' + px(-.2) + ' / ' + px(12.8) + ' ' + px(6.4) + ' no-repeat', waterShade: abs + 'inset: 0; box-shadow: inset ' + px(-sun[0] * .4) + ' ' + px(sun[1] * .4) + ' ' + px(.08) + ' rgba(3,42,52,.5)',
poolText: abs + 'left: ' + px(PX0 + s.W / 2) + '; top: ' + px(PY0 + s.L / 2) + '; transform: translate(-50%, -50%) rotate(-90deg); white-space: nowrap; font-weight: 500; font-size: ' + (ph ? 24 : Math.round(clamp(k * .6, 22, 40))) + 'px; line-height: 1; color: #06262E',
shadowWrap: abs + 'inset: 0; pointer-events: none; filter: blur(' + (k * .035).toFixed(1) + 'px)', shadow: abs + 'inset: 0; background: rgba(12,16,30,.52); clip-path: polygon(' + hull(pts).map((z) => (z[0] * k).toFixed(1) + 'px ' + (z[1] * k).toFixed(1) + 'px').join(', ') + ')', sunPath: arc, sunTicks: tick,
houseAt: abs + 'left: ' + px(HX) + '; top: ' + px(HY) + '; width: 0; height: 0', house: abs + 'left: ' + px(-5) + '; top: ' + px(-hw) + '; width: ' + px(10) + '; height: ' + px(2 * hw) + '; transform: rotate(' + s.az.toFixed(2) + 'deg); touch-action: none; box-shadow: 0 0 3px rgba(10,10,15,.6)',
slopeA: slope(true), slopeB: slope(false), shadeA: dim(front), shadeB: dim(back), ridge: abs + 'left: 0; right: 0; top: 50%; height: ' + px(.09) + '; margin-top: ' + px(-.045) + '; background: #DAD8D2',
coll: abs + 'left: ' + px(5 - cw / 2) + '; width: ' + px(cw) + '; top: 6%; height: 86%; background: repeating-linear-gradient(90deg, rgba(176,174,168,.95) 0 ' + px(.05) + ', transparent ' + px(.05) + ' ' + px(1.2) + '), url(img/colltex.webp) 0 0 / ' + px(1.2) + ' auto; box-shadow: 0 0 0 ' + px(.05) + ' #17181B', collGlow: abs + 'inset: 0; background: linear-gradient(115deg, rgba(255,205,130,' + (.2 * Math.max(0, dot(front, sun)) * Math.min(1, I)).toFixed(3) + '), rgba(255,190,110,' + (.05 * Math.max(0, dot(front, sun))).toFixed(3) + '))',
turnAt: abs + 'left: ' + px(-Math.sin(a) * (hw + .3)) + '; top: ' + px(Math.cos(a) * (hw + .3)) + '; transform: rotate(' + (s.az + 180).toFixed(1) + 'deg)', sunAt: abs + 'left: ' + px(Math.sin(az1) * RING) + '; top: ' + px(-Math.cos(az1) * RING), sizeAt: abs + 'left: ' + px(PX0 + s.W) + '; top: ' + px(PY0 + s.L),
gripDark: grip + 'background: ' + ink, gripSun: grip + 'background: #FFCB52; color: ' + ink + '; font-weight: 600; font-size: 18px', upright: ph ? 'transform: rotate(-90deg)' : '', curS: ph ? 'nesw-resize' : 'nwse-resize',
dragHouse: (e) => this.dragHouse(e), dragSun: (e) => this.dragSun(e, ph), dragSize: (e) => this.sizeGrab(e, g),
steps: [['Roof angle', 'tilt', Math.round(t) + '°', 1, '1° less', '1° more'], ['Pool length', 'L', metres(L) + ' m', .1, '10 cm less', '10 cm more'], ['Pool width', 'W', metres(W) + ' m', .1, '10 cm less', '10 cm more']].map((z) => ({ name: z[0], val: z[2], less: z[0] + ', ' + z[4], more: z[0] + ', ' + z[5], down: () => this.bump(z[1], -z[3]), up: () => this.bump(z[1], z[3]) })),
boxSel: 'height: 48px; padding: 0 12px; border: 0; border-radius: 0; background: #E4EAEC; color: ' + ink + '; font: 400 20px/1 Ysabeau, Optima, sans-serif; font-variant-numeric: lining-nums; cursor: pointer', city: s.city, cityName: CITY[s.city][0], cities: CITY.map((z, n) => ({ v: String(n), t: place(z) })), setCity: (e) => { this.setState({ other: 0 }); this.mark(['city']); this.pickCity(+e.target.value); }, cityQ: s.other ? 'other' : cityOk ? String(s.city) : '', cityOpts: CHOOSE.concat(CITY.map((z, n) => ({ v: String(n), t: place(z) })), { v: 'other', t: 'Another city' }), setCityQ: this.pick('city', (z) => { this.setState({ other: z === 'other' ? 1 : 0 }); if (z !== 'other') this.pickCity(+z); }),
need: n0, count: count, unit: unit, code: panel[3], panelIx: String(s.panel), panelOpts: PANELS.map((z, n) => ({ v: String(n), t: KIND[z[0]] + ', ' + size(z) })), total: total(count, panel), panelQ: this.has('panel') ? String(s.panel) : '', quoteOpts: CHOOSE.concat(PANELS.map((z, n) => ({ v: String(n), t: KIND[z[0]] + ', ' + size(z) }))), setPanel: this.pick('panel', (z) => this.setState({ panel: +z })),
tilt: Math.round(t), verdict: (panel[0] === 'EPDM' ? 'For EPDM strips we use the general rule: an area equal to 80% of the water surface. ' : 'In full sun, ' + panel[0] + ' panels need an area equal to ' + Math.round(share * 100) + '% of the water surface. ') + (need > ROOF * .92 ? 'The panels face ' + DIR[face].toLowerCase() + ' and catch ' + pct + '% of the best possible sun. The roof in this drawing holds about 42 m² on one side, so check how much yours can take.' : 'The panels face ' + DIR[face].toLowerCase() + ' and catch ' + pct + '% of the best possible sun. This assumes a clear day in March or September, with no shade.'),
pairCols: ph ? 'minmax(0, 1fr)' : 'repeat(2, minmax(0, 1fr))', cmpRow: 'display: grid; grid-template-columns: ' + (ph ? 'repeat(2, minmax(0, 1fr))' : 'minmax(0, 3fr) minmax(0, 5fr) minmax(0, 5fr)') + '; gap: 2px 24px; padding: 14px 0', cmpHead: ph ? 'grid-column: 1 / -1' : '',
pair: [
{ name: 'Ezy panel', img: 'img/ezy.webp', alt: 'Four black Ezy panels joined in a row, with a close-up of the pipe union and roof strap', text: 'One piece of black polypropylene, with no glass on top. Pool water runs through the thin tubes.', label: 'Calculate with Ezy', pick: choose('Ezy', 2) },
{ name: 'Maxi panel', img: 'img/maxi.webp', alt: 'Rows of glass-covered Maxi panels on tilted frames on a flat roof', text: 'Black tubes under toughened glass, with insulation behind them. The glass and insulation help to keep the heat in.', label: 'Calculate with Maxi', pick: choose('Maxi', 5) }
],
compare: [['Panel area to plan for', 'Equal to 70% of the water surface', 'Equal to 30% of the water surface'], ['For a ' + metres(L) + ' × ' + metres(W) + ' m pool', forType('Ezy', 2), forType('Maxi', 5)], ['Sizes', '2 × 1, 3 × 1 and 4 × 1 m', '1.6 × 0.7, 2 × 0.7 and 2 × 1 m'], ['Weight', '4.7 to 8.1 kg, about 2 kg per m²', '22 to 34 kg, about 17 to 20 kg per m²'], ['Made of', 'UV-stable polypropylene', 'Silicone rubber tubes, solar glass, aluminium frame'], ['Water flow', '10 l/min per panel', '20 l/min per panel'], ['Temperature range', '−20 to 115 °C', '−20 to 140 °C'], ['Warranty', 'Five years', 'Five years']].map((z) => ({ k: z[0], a: z[1], b: z[2] })),
faceCols: ph ? 'minmax(0, 1fr)' : 'minmax(0, 5fr) minmax(0, 7fr)', faces: DIR.map((z, n) => ({ name: z, on: n === face, m2: n === face ? n0 : Math.round(all[n]), f: ((n === face ? need : all[n]) / top).toFixed(3), bg: n === face ? ink : '#8FA3AC', wt: n === face ? 600 : 400, pick: () => { this.mark(['az']); this.turnTo(n * 45); } })), faceIx: this.has('az') ? String(face) : '', faceOpts: CHOOSE.concat(DIR.map((z, n) => ({ v: String(n), t: z }))), setFace: this.pick('az', (z) => this.turnTo(+z * 45)),
short: (sized ? '' : 'Example: ') + (ph ? count + ' ' + unit + ', ' + total(count, panel) + '\u00a0m²' : count + ' ' + kinds + ', ' + size(panel) + ', for a ' + metres(L) + ' × ' + metres(W) + ' m pool, facing ' + DIR[face].toLowerCase()),
facts: [['Ezy panels', 'Polypropylene, 1 m wide and 2, 3 or 4 m long. 4.7 to 8.1 kg each'], ['Maxi panels', 'Under toughened glass in an aluminium frame. 1.6 × 0.7, 2 × 0.7 or 2 × 1 m. 22 to 34 kg each'], ['EPDM strips', 'Flexible rubber, 0.38 or 0.72 m wide and 3 or 6 m long. 3 to 12 kg each'], ['Pressure', '10 psi in use, tested at 30 psi'], ['Water flow', '10 l/min for an Ezy panel, 20 l/min for a Maxi panel, 10 l/min per m² of EPDM'], ['Warranty', 'Five years on all three'], ['Price', 'On request'], ['Production time', '15 days, plus shipping'], ['Minimum order', 'None. You can order for a single pool']].map((z) => ({ k: z[0], v: z[1] })),
Lt: metres(L), Wt: metres(W), Lq: this.field('L', metres(L)), Wq: this.field('W', metres(W)), Tq: this.field('tilt', String(Math.round(t))), typeL: typeL.input, doneL: typeL.change, typeW: typeW.input, doneW: typeW.change, typeT: typeT.input, doneT: typeT.change,
mini: poolPlan(s, L, W), caption: sized ? metres(L) + ' × ' + metres(W) + ' m pool' : off.length ? 'Example pool. The size you typed is in the request.' : 'Example pool. Your size goes in the request once you choose it.', estimate: ready ? 'First estimate for each pool: ' + estimate + '.' : off.length ? 'The calculator covers pools of 4 to 12 by 2.5 to 6 m and roofs of 5 to 45°. Send your sizes as they are, and we’ll work out the number of panels.' : s.other ? (town ? 'Send the request' : 'Type your city') + ', and we’ll work out the number of panels for ' + (town || 'it') + '.' : 'Choose the pool size, panel direction, city and panel type to add an estimate.', roofNotes: s.roofNotes || '', setRoofNotes: (e) => this.setState({ roofNotes: e.target.value }), months: s.months || '', setMonths: (e) => this.setState({ months: e.target.value }), ask: 'If you have a roof plan or photo, attach it.', chat: 'https://wa.me/8613612818132?text=' + encodeURIComponent(body), mail: 'mailto:monica@poolmaxpool.com?subject=' + encodeURIComponent('Quote: solar pool heating' + (ready ? ', ' + count + ' x model ' + panel[3] : '')) + '&body=' + encodeURIComponent(body), body: body, copy: () => { if (!buyer.stop) this.copyText(this.renderVals().body); }
});
}
}
VIEWS.solar = Component;
})();
