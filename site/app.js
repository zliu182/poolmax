/* Small view layer. Each view is a <template> with {{holes}} and a class with renderVals().
   sc-for repeats its children, sc-if shows them; attributes and text update in place. */
var VIEWS = {}, SHARED = { L: 9.2, W: 4.6 };
/* Plan of the buyer's pool beside the quote request, on the pages that show plain water */
function poolPlan(s, L, W) {
  var k = (s.w < 760 ? Math.min(s.w - 36, 360) : s.w < 1080 ? 320 : 380) / 13.4, px = (m) => (m * k).toFixed(1) + 'px';
  var rect = (pad) => 'position: absolute; left: ' + px((13.4 - L) / 2 - pad) + '; top: ' + px((7.4 - W) / 2 - pad) + '; width: ' + px(L + 2 * pad) + '; height: ' + px(W + 2 * pad) + '; ';
  return { box: 'position: relative; width: ' + px(13.4) + '; height: ' + px(7.4) + '; overflow: hidden; background: url(img/pave.webp) ' + px(-1.2) + ' ' + px(-.9) + ' / ' + px(17.6), cope: rect(.45) + 'background: #958D80', pool: rect(0) + 'background: url(img/water.webp) center / cover #3F8F96' };
}
class DCLogic {
  constructor(props) { this.props = props; this.state = {}; }
  setState(u) {
    Object.assign(this.state, typeof u === 'function' ? u(this.state) : u);
    if (this.redraw && !this.queued) { this.queued = true; queueMicrotask(() => { this.queued = false; if (this.redraw) this.redraw(); }); }
  }
}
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
      if (name === 'value' && tag !== 'option') { value = (v) => { var x = fill(src, v); if (el.value !== x) el.value = x; }; return; }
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
  }
  /* each view has its own page (index, solar, salt), so search engines can list them; #solar links from before still work */
  var viewOf = (url) => { var h = url.hash.slice(1), f = url.pathname.split('/').pop().replace(/\.html$/, ''); return VIEWS[h] ? h : VIEWS[f] ? f : 'covers'; };
  var wanted = () => viewOf(location);
  self.startSite = function () {
    root = document.getElementById('root');
    var hot = self.claude && self.claude.hot;
    var go = (d) => { d = d || {}; if (d.shared) Object.assign(SHARED, d.shared); show(wanted(), d.name === wanted() ? d.state : null); };
    if (hot && hot.snapshot) hot.snapshot(() => ({ name: name, state: live && live.state, shared: SHARED }));
    if (hot && hot.ready) hot.ready(go); else go(hot && hot.data);
    var sync = () => { if (wanted() !== name) { show(wanted()); scrollTo(0, 0); } };
    addEventListener('hashchange', sync); addEventListener('popstate', sync);
    /* switch pages in place, so the pool size carries over */
    document.addEventListener('click', (e) => {
      var a = e.target.closest('nav a');
      if (!a || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      try { history.pushState(null, '', a.href); } catch (err) { return; }
      e.preventDefault(); sync();
    });
  };
})();
