/* Home page: every product in its place around one pool, and one quote request for several products */
(function () {
/* x and y: where the product is in hero.webp, in percent. to: the section it opens */
var PLACES = [
  { name: 'Pool covers', to: 'main-covers', at: 'covers', x: 52, y: 87 },
  { name: 'Solar heating', to: 'main-solar', at: 'solar', x: 42.4, y: 35.25 },
  { name: 'Salt chlorinators', to: 'main-salt', at: 'salt', x: 20.33, y: 63.94 },
  { name: 'Filters and pumps', to: 'filters', at: 'filters', x: 16.97, y: 77.22 },
  { name: 'Heat pumps', to: 'heat-pumps', at: 'heat', x: 50.22, y: 66.55 },
  { name: 'Solar showers', to: 'showers', at: 'shower', x: 73.24, y: 53.35 },
  { name: 'Pool lights', to: 'lights', at: 'lights', x: 78.93, y: 81.28 },
  { name: 'Pool cleaners', to: 'cleaners', at: 'cleaners', x: 85.13, y: 86.06 },
  { name: 'Skimmer lids', to: 'lids', at: 'lids', x: 76.25, y: 94.05 }
];
/* Product lines without a page of their own. Facts from the 2026 catalogue */
var MORE = [
  { id: 'manual', img: 'img/reel.webp', name: 'Manual covers and reels', text: 'Hand-wheel slatted covers for pools up to 5 × 12 m, and steel reels for bubble covers up to 7.2 m wide.', alt: 'Blue bubble cover on a steel reel with hand wheels' },
  { id: 'showers', img: 'img/shower.webp', name: 'Solar showers', text: 'The sun warms the water inside the column. Eight models, from 1.2 to 2.3 m tall.', alt: 'Eight black solar shower columns of different heights' },
  { id: 'filters', img: 'img/filter.webp', name: 'Filters and pumps', text: 'Sand filters from 400 to 1400 mm across, and pumps from 0.37 to 2.2 kW. Also sold as a set on one base.', alt: 'Green sand filter with a pump on the same base' },
  { id: 'heat-pumps', img: 'img/heat.webp', name: 'Heat pumps', text: 'Heating power from 2.6 kW for a small pool to 86 kW for a commercial one.', alt: 'Grey pool heat pump with a round fan' },
  { id: 'lights', img: 'img/light.webp', name: 'Pool lights', text: 'White, blue or colour-changing lights for new and existing walls, with remote control boxes.', alt: 'Round pool light with a steel rim' },
  { id: 'cleaners', img: 'img/robot.webp', name: 'Pool cleaners', text: 'A cordless robot that cleans pools up to 200 m² and runs 150 minutes on a charge, and a suction cleaner.', alt: 'Grey cordless pool cleaning robot' },
  { id: 'lids', img: 'img/lid.webp', name: 'Skimmer lids', text: 'Stainless steel frames, 6 to 12 inches, that hold your own tile or stone so the lid blends into the deck.', alt: 'Steel skimmer lid filled with the same stone as the deck' }
];
var JOBS = [
  { img: 'img/sydney.webp', place: 'Sydney, Australia', alt: 'Blue cover closed on a garden pool' },
  { img: 'img/spain.webp', place: 'Spain', alt: 'Blue cover on a pool beside a terrace with a sea view' },
  { img: 'img/norway.webp', place: 'Norway', alt: 'Cover on a pool beside a lake' },
  { img: 'img/jiangxi.webp', place: 'Jiangxi, China', alt: 'Blue cover cut to a pool with a rounded end' },
  { img: 'img/hainan.webp', place: 'Hainan, China', alt: 'White cover closed on a courtyard pool' }
];
var PRODUCTS = ['Pool covers', 'Solar heating', 'Salt chlorinators'].concat(MORE.map((m) => m.name));
/* keep a number and its unit on one line */
var tight = (t) => t.replace(/(\d) (m|mm|kW|m²)(?![\w²])/g, '$1\u00a0$2').replace(/ × /g, '\u00a0×\u00a0');
class HomePage extends DCLogic {
  constructor(props) { super(props); this.state = { want: [], copied: 0 }; this.quoteRef = (el) => { this.quote = el; }; }
  fromShared() { /* no pool size on this page */ }
  componentWillUnmount() { clearTimeout(this.tm); }
  copyText(text) { var done = (ok) => { this.setState({ copied: ok ? 1 : 2 }); clearTimeout(this.tm); this.tm = setTimeout(() => this.setState({ copied: 0 }), 2600); }; try { navigator.clipboard.writeText(text).then(() => done(true), () => done(false)); } catch (err) { done(false); } }
  add(name) { if (this.state.want.indexOf(name) < 0) this.setState({ want: this.state.want.concat(name) }); }
  renderVals() {
    var s = this.state, buyer = this.buyer(s, ''), want = PRODUCTS.filter((n) => s.want.indexOf(n) >= 0), note = (s.note || '').trim();
    var body = 'Hello,\n\nPlease quote for:\n' + ['Products: ' + (want.join(', ') || 'not chosen yet'), told('Country or region', SHARED.country, SHARED.country), 'Company: ' + SHARED.company.trim(), 'Pool size, quantity or questions: ' + note].join('\n') + '\n';
    return Object.assign(buyer, {
      quoteRef: this.quoteRef, toQuote: () => this.quote.scrollIntoView(),
      places: PLACES.map((p, i) => ({ n: i + 1, name: p.name, href: '#' + p.to, cls: 'spot at-' + p.at, css: 'left: ' + p.x + '%; top: ' + p.y + '%' })),
      more: MORE.map((m) => ({ id: m.id, img: m.img, name: m.name, alt: m.alt, text: tight(m.text), ask: () => this.add(m.name) })), jobs: JOBS,
      askCovers: () => this.add('Pool covers'), askSolar: () => this.add('Solar heating'), askSalt: () => this.add('Salt chlorinators'),
      products: PRODUCTS.map((n) => ({ name: n, on: s.want.indexOf(n) >= 0, pick: () => this.setState({ want: s.want.indexOf(n) >= 0 ? this.state.want.filter((z) => z !== n) : this.state.want.concat(n) }) })),
      note: s.note || '', setNote: (e) => this.setState({ note: e.target.value }), copyLabel: s.copied === 1 ? 'Request copied' : s.copied === 2 ? 'Copy was blocked' : 'Copy the text',
      chat: 'https://wa.me/8613612818132?text=' + encodeURIComponent(body), mail: 'mailto:monica@poolmaxpool.com?subject=' + encodeURIComponent('Quote: ' + (want.join(', ') || 'pool equipment')) + '&body=' + encodeURIComponent(body), copy: () => this.copyText(body)
    });
  }
}
VIEWS.home = HomePage;
})();
