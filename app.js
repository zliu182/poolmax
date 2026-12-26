/* Small view layer. Each view is a <template> with {{holes}} and a class with renderVals().
   sc-for repeats its children, sc-if shows them; attributes and text update in place. */
var VIEWS = {}, SHARED = { L: 9.2, W: 4.6, set: {}, company: '', country: '', pool: '' };
/* sizes are shown to 10 cm, or to 1 cm when the buyer typed it that way */
function metres(n) { return n.toFixed(Math.round(n * 100) % 10 ? 2 : 1); }
/* Plan of the buyer's pool beside the quote request, on the pages that show plain water */
function poolPlan(s, L, W) {
  var k = (s.w < 760 ? Math.min(s.w - 36, 360) : s.w < 1080 ? 320 : 380) / 13.4, px = (m) => (m * k).toFixed(1) + 'px';
  var rect = (pad) => 'position: absolute; left: ' + px((13.4 - L) / 2 - pad) + '; top: ' + px((7.4 - W) / 2 - pad) + '; width: ' + px(L + 2 * pad) + '; height: ' + px(W + 2 * pad) + '; ';
  return { box: 'position: relative; width: ' + px(13.4) + '; height: ' + px(7.4) + '; overflow: hidden; background: url(img/pave.webp) ' + px(-1.2) + ' ' + px(-.9) + ' / ' + px(17.6), cope: rect(.45) + 'background: #958D80', pool: rect(0) + 'background: url(img/water.webp) center / cover #3F8F96' };
}
/* The label and the pulse on a handle. r: radius of the handle, up: label above it or below, turn: undoes the turned drawing on phones */
function hintAt(on, text, r, up, small, turn) {
  return { on: on, text: text, at: 'position: absolute; left: 0; top: 0; width: 0; height: 0' + (turn ? '; transform: rotate(' + turn + 'deg)' : ''), ring: 'left: ' + -r + 'px; top: ' + -r + 'px; width: ' + 2 * r + 'px; height: ' + 2 * r + 'px', tip: (up ? 'bottom: ' : 'top: ') + (r + 12) + 'px; font-size: ' + (small ? 16 : 19) + 'px' };
}
class DCLogic {
  constructor(props) { this.props = props; this.state = {}; }
  setState(u) {
    Object.assign(this.state, typeof u === 'function' ? u(this.state) : u);
    if (this.redraw && !this.queued) { this.queued = true; queueMicrotask(() => { this.queued = false; if (this.redraw) this.redraw(); }); }
  }
  /* Quote requests use where a value is heading, not where its animation is, so a request copied mid-turn is right */
  aim(k) { return this.anim[k] ? this.anim[k].to : this.state[k]; }
  size(k, l) { var r = this.stop ? 10 : 100; return Math.min(l[1], Math.max(l[0], Math.round(this.aim(k) * r) / r)); }
  /* The page opens on an example pool. Only what the buyer has set counts as chosen; pool length and width count on every page */
  has(k) { return k === 'L' || k === 'W' ? !!SHARED.set[k] && this.odd(k) === undefined : !!(this.state.set || {})[k]; }
  /* A typed number this page cannot draw or calculate with. It goes into the request as typed, never changed to one that fits */
  odd(k) {
    if (k !== 'L' && k !== 'W') return (this.state.odd || {})[k];
    var n = SHARED[k], l = this.lim[k];
    return SHARED.set[k] && (n < l[0] || n > l[1]) ? n : undefined;
  }
  setOdd(k, n) {
    if (k !== 'L' && k !== 'W') { this.mark([k], true); this.setState({ odd: Object.assign({}, this.state.odd, { [k]: n }) }); return; }
    var drawn = this.size(k, this.lim[k]); this.halt(k); this.from[k] = drawn; SHARED[k] = n; SHARED.set[k] = true; this.setState({ [k]: drawn });
  }
  /* no pool or roof has this size, so it is a typing mistake */
  wrong(k) { var n = this.odd(k), l = REAL[k]; return n !== undefined && (n < l[0] || n > l[1]); }
  /* a size in the request: as set on the page, or as typed */
  asked(k, text, show) { return this.has(k) ? text : this.odd(k) !== undefined && !this.wrong(k) ? show(this.odd(k)) : ''; }
  ask(name, k, text) { var t = this.asked(k, text, metres); return told(name, t, t + ' m'); }
  /* what the size field shows */
  field(k, text) { return this.has(k) ? text : this.odd(k) !== undefined ? String(this.odd(k)) : ''; }
  /* sizes outside this page's range, left alone while the buyer is still typing */
  outside(keys) { return keys.filter((k) => this.state.typing !== k && this.odd(k) !== undefined && !this.wrong(k)); }
  /* "Quote this setup": everything on show counts as chosen, except a size the buyer typed themselves */
  useAll(keys) { this.mark(keys.filter((k) => this.odd(k) === undefined)); }
  mark(keys, off) {
    keys.forEach((k) => {
      if (this.has(k) === !off && this.odd(k) === undefined) return;
      if (k === 'L' || k === 'W') { SHARED.set[k] = !off; SHARED[k] = this.from[k] = this.size(k, this.lim[k]); this.setState({}); }
      else this.setState({ set: Object.assign({}, this.state.set, { [k]: !off }), odd: Object.assign({}, this.state.odd, { [k]: undefined }) });
    });
  }
  fromShared() { this.from = {}; ['L', 'W'].forEach((k) => { this.from[k] = this.state[k] = Math.min(this.lim[k][1], Math.max(this.lim[k][0], SHARED[k])); }); }
  share(L, W) { [['L', L], ['W', W]].forEach((z) => { if (z[1] !== this.from[z[0]] && this.odd(z[0]) === undefined) this.from[z[0]] = SHARED[z[0]] = z[1]; }); }
  /* a list in the quote request; the empty first line means not chosen yet */
  pick(k, f) { return (e) => { var v = e.target.value; this.mark([k], v === ''); if (v !== '') f(v); }; }
  /* a typed number: used as soon as it is in range, and kept as typed when it is not */
  typed(k, l) {
    var use = (e) => {
      var n = parseFloat(e.target.value);
      if (isNaN(n)) this.mark([k], true);
      else if (n < l[0] || n > l[1]) this.setOdd(k, n);
      else { this.halt(k); this.setState({ [k]: n }); this.mark([k]); }
    };
    return {
      input: (e) => { this.setState({ typing: k }); use(e); },
      change: (e) => { this.setState({ typing: '' }); if (e.target.value === '') e.target.value = ''; use(e); }
    };
  }
  /* Who is asking and for how many, on every page. sizes: the number fields to check, as [key, name].
     stop: what has to be corrected before a request can be sent or copied */
  buyer(s, unit, sizes) {
    var says = (k, v) => k + ': ' + (v || '').trim(), qty = Number(s.qty), qtyWrong = !!s.qty && !(Number.isInteger(qty) && qty > 0), bad = { qty: String(qtyWrong) };
    var wrong = (sizes || []).filter((z) => { var w = s.typing !== z[0] && this.wrong(z[0]); bad[z[0]] = String(w); return w; });
    var stop = wrong.map((z) => 'Please check the ' + z[1] + '.').concat(qtyWrong ? unit + ' must be a whole number, 1 or more.' : []).join(' ');
    return { bad: bad, stop: stop, sendCls: stop ? 'send off' : 'send', guard: (e) => { if (!stop) return; e.preventDefault(); var f = e.currentTarget.parentElement.querySelector('[aria-invalid=true]'); if (f) f.focus(); },
      company: SHARED.company, country: SHARED.country, countryOpts: COUNTRIES, poolAge: SHARED.pool, poolOpts: POOLS, qty: s.qty || '', setCompany: (e) => { SHARED.company = e.target.value; this.setState({}); }, setCountry: (e) => { SHARED.country = e.target.value; this.setState({}); }, setPool: (e) => { SHARED.pool = e.target.value; this.setState({}); }, setQty: (e) => this.setState({ qty: e.target.value }), doneQty: (e) => { if (e.target.value === '') e.target.value = ''; },
      lines: [told(unit, s.qty && !qtyWrong, qty), says('Company', SHARED.company), told('Country or region', SHARED.country, SHARED.country)],
      pool: told('New or existing pool', SHARED.pool, SHARED.pool) };
  }
}
/* sizes a real pool or roof can have: metres, and degrees for the roof */
var REAL = { L: [.5, 100], W: [.5, 100], D: [.2, 20], tilt: [0, 90] };
/* one line of a quote request */
function told(name, known, value) { return name + ': ' + (known ? value : 'not chosen yet'); }
var CHOOSE = [{ v: '', t: 'Choose' }], options = (l) => CHOOSE.concat(l.map((t) => ({ v: t, t: t })));
var POOLS = options(['New pool', 'Existing pool']);
var COUNTRIES = options("Afghanistan|Åland Islands|Albania|Algeria|American Samoa|Andorra|Angola|Anguilla|Antigua & Barbuda|Argentina|Armenia|Aruba|Australia|Austria|Azerbaijan|Bahamas|Bahrain|Bangladesh|Barbados|Belarus|Belgium|Belize|Benin|Bermuda|Bhutan|Bolivia|Bosnia & Herzegovina|Botswana|Brazil|British Virgin Islands|Brunei|Bulgaria|Burkina Faso|Burundi|Cambodia|Cameroon|Canada|Cape Verde|Caribbean Netherlands|Cayman Islands|Central African Republic|Chad|Chile|China|Colombia|Comoros|Congo - Brazzaville|Congo - Kinshasa|Cook Islands|Costa Rica|Côte d'Ivoire|Croatia|Cuba|Curaçao|Cyprus|Czechia|Denmark|Djibouti|Dominica|Dominican Republic|Ecuador|Egypt|El Salvador|Equatorial Guinea|Eritrea|Estonia|Eswatini|Ethiopia|Falkland Islands|Faroe Islands|Fiji|Finland|France|French Guiana|French Polynesia|Gabon|Gambia|Georgia|Germany|Ghana|Gibraltar|Greece|Greenland|Grenada|Guadeloupe|Guam|Guatemala|Guernsey|Guinea|Guinea-Bissau|Guyana|Haiti|Honduras|Hong Kong|Hungary|Iceland|India|Indonesia|Iran|Iraq|Ireland|Isle of Man|Israel|Italy|Jamaica|Japan|Jersey|Jordan|Kazakhstan|Kenya|Kiribati|Kosovo|Kuwait|Kyrgyzstan|Laos|Latvia|Lebanon|Lesotho|Liberia|Libya|Liechtenstein|Lithuania|Luxembourg|Macao|Madagascar|Malawi|Malaysia|Maldives|Mali|Malta|Marshall Islands|Martinique|Mauritania|Mauritius|Mayotte|Mexico|Micronesia|Moldova|Monaco|Mongolia|Montenegro|Montserrat|Morocco|Mozambique|Myanmar|Namibia|Nauru|Nepal|Netherlands|New Caledonia|New Zealand|Nicaragua|Niger|Nigeria|Niue|Norfolk Island|North Korea|North Macedonia|Northern Mariana Islands|Norway|Oman|Pakistan|Palau|Palestinian Territories|Panama|Papua New Guinea|Paraguay|Peru|Philippines|Poland|Portugal|Puerto Rico|Qatar|Réunion|Romania|Russia|Rwanda|Samoa|San Marino|São Tomé & Príncipe|Saudi Arabia|Senegal|Serbia|Seychelles|Sierra Leone|Singapore|Sint Maarten|Slovakia|Slovenia|Solomon Islands|Somalia|South Africa|South Korea|South Sudan|Spain|Sri Lanka|St. Barthélemy|St. Helena|St. Kitts & Nevis|St. Lucia|St. Martin|St. Pierre & Miquelon|St. Vincent & Grenadines|Sudan|Suriname|Sweden|Switzerland|Syria|Taiwan|Tajikistan|Tanzania|Thailand|Timor-Leste|Togo|Tokelau|Tonga|Trinidad & Tobago|Tunisia|Türkiye|Turkmenistan|Turks & Caicos Islands|Tuvalu|U.S. Virgin Islands|Uganda|Ukraine|United Arab Emirates|United Kingdom|United States|Uruguay|Uzbekistan|Vanuatu|Venezuela|Vietnam|Wallis & Futuna|Yemen|Zambia|Zimbabwe".split('|'));
(function () {
  var get = (v, p) => p.trim().split('.').reduce((a, k) => (a == null ? a : a[k]), v);
  var fill = (t, v) => t.replace(/{{([^}]+)}}/g, (m, p) => { var x = get(v, p); return x == null ? '' : x; });
  function build(node) {
    if (node.nodeType === 3) {
      var t = document.createTextNode(node.data), src = node.data;
      return { el: t, set: src.includes('{{') ? (v) => { var x = fill(src, v); if (t.data !== x) t.data = x; } : null };
    }
    if (node.nodeType !== 1) return null;
    var tag = node.localName;
    if (tag === 'sc-for' || tag === 'sc-if') return repeat(node, tag === 'sc-if');
    var el = node.cloneNode(false), sets = [], now = {}, value = null;
    [...node.attributes].forEach((a) => {
      var src = a.value, name = a.name;
      if (!src.includes('{{')) return;
      el.removeAttribute(name);
      if (name === 'ref') { sets.push((v) => { if (!now.ref) { now.ref = 1; get(v, src.slice(2, -2))(el); } }); return; }
      if (/^on/.test(name)) { sets.push((v) => { if (!now[name]) el.addEventListener(name.slice(2), (e) => now[name](e)); now[name] = get(v, src.slice(2, -2)); }); return; }
      if (name === 'value' && tag !== 'option') { value = (v) => { var x = fill(src, v), typing = tag === 'input' && el.type !== 'range' && document.activeElement === el; if (el.value !== x && !typing) el.value = x; }; return; }
      sets.push((v) => { var x = fill(src, v); if (now[name] !== x) { now[name] = x; el.setAttribute(name, x); } });
    });
    [...node.childNodes].forEach((c) => { var b = build(c); if (!b) return; el.append(...[].concat(b.el)); if (b.set) sets.push(b.set); });
    if (value) sets.push(value);
    return { el: el, set: sets.length ? (v) => sets.forEach((f) => f(v)) : null };
  }
  function repeat(node, cond) {
    var end = document.createComment(''), rows = [], key = node.getAttribute(cond ? 'value' : 'list').slice(2, -2), as = node.getAttribute('as');
    return { el: end, set: (v) => {
      var x = get(v, key), list = cond ? (x ? [x] : []) : x || [];
      while (rows.length > list.length) rows.pop().forEach((b) => b.el.remove());
      while (rows.length < list.length) { var r = [...node.childNodes].map(build).filter(Boolean); r.forEach((b) => end.before(b.el)); rows.push(r); }
      list.forEach((item, i) => { var s = cond ? v : Object.assign({}, v, { [as]: item }); rows[i].forEach((b) => b.set && b.set(s)); });
    } };
  }
  var root, live, name, kept = {};
  function show(next, saved) {
    if (live) { kept[name] = Object.assign({}, live.state); live.redraw = null; if (live.componentWillUnmount) live.componentWillUnmount(); }
    name = next; root.textContent = ''; root.removeAttribute('data-static');
    document.title = document.getElementById('view-' + name).dataset.title;
    var parts = [...document.getElementById('view-' + name).content.childNodes].map(build).filter(Boolean);
    live = new VIEWS[name]({});
    if (saved || kept[name]) { live.resumed = true; Object.assign(live.state, saved || kept[name]); }
    if (live.fromShared) live.fromShared();
    var c = live;
    c.redraw = () => { var v = c.renderVals(); parts.forEach((b) => b.set && b.set(v)); };
    parts.forEach((b) => root.append(b.el));
    c.redraw(); if (c.componentDidMount) c.componentDidMount();
    /* a handle pulses when it first comes into view, not while it is off the screen */
    if (self.IntersectionObserver) { var see = new IntersectionObserver((l) => l.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('live'); see.unobserve(e.target); } }), { threshold: 1 }); root.querySelectorAll('.ring').forEach((el) => see.observe(el)); }
  }
  /* each view has its own page (index is home), so search engines can list them; #solar links from before still work */
  var viewOf = (url) => { var h = url.hash.slice(1), f = url.pathname.split('/').pop().replace(/\.html$/, ''); return VIEWS[h] ? h : VIEWS[f] ? f : 'home'; };
  /* a link such as ./#more opens the page at that section */
  var jump = () => { var to = location.hash.length > 1 && !VIEWS[location.hash.slice(1)] && document.getElementById(location.hash.slice(1)); if (to) to.scrollIntoView(); };
  var wanted = () => viewOf(location);
  self.startSite = function () {
    root = document.getElementById('root');
    var hot = self.claude && self.claude.hot;
    var go = (d) => { d = d || {}; if (d.shared) Object.assign(SHARED, d.shared); show(wanted(), d.name === wanted() ? d.state : null); jump(); };
    if (hot && hot.snapshot) hot.snapshot(() => ({ name: name, state: live && live.state, shared: SHARED }));
    if (hot && hot.ready) hot.ready(go); else go(hot && hot.data);
    var sync = () => { if (wanted() !== name) { show(wanted()); scrollTo(0, 0); jump(); } };
    addEventListener('hashchange', sync); addEventListener('popstate', sync);
    /* switch pages in place, so the pool size carries over */
    document.addEventListener('click', (e) => {
      var a = e.target.closest('.top a');
      if (!a || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      try { history.pushState(null, '', a.href); } catch (err) { return; }
      e.preventDefault(); if (wanted() === name) { if (location.hash) jump(); else scrollTo(0, 0); } else sync();
    });
  };
})();
