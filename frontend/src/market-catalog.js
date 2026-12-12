// Market card, part 2: the whole assortment of a department – kept on the device, drawn shelf by
// shelf while you scroll – plus the crash trail and the daily preparation of the catalogue.
// The methods are mixed into PicnicMarketCard (see market-card.js); `this` is the card.
import { DEPARTMENTS } from './departments.js';
import { deviceGet, deviceSet, esc, report } from './shared.js';

// Browsers that keep the scroll position by themselves when something above changes its height (Safari does not).
// (window.CSS: the module's own CSS constant is the style sheet text and would hide it.)
const ANCHORS = !!(window.CSS && window.CSS.supports && window.CSS.supports('overflow-anchor', 'auto'));

export class MarketCatalog {
  // One category (or the offers of one department): everything at once, drawn shelf by shelf
  // in small steps so a slow display stays responsive.
  // The old look: one shelf per category, shelf below shelf. A shelf is filled when it scrolls into reach.
  _allShelves() {
    const a = this._all; const token = this._token;
    const sc = this.shadowRoot.getElementById('body');
    const body = this.shadowRoot.getElementById('allbody');
    a.data = {}; a.shown = new Set(); a.wait = {};
    const per = Math.max(2, Math.floor(((sc.clientWidth || 360) - 30) / 122));
    // An empty shelf is as tall as the filled one will be, so nothing jumps when it is filled (phones do not
    // keep the scroll position by themselves), and it is plain: no pictures, no animation, nothing to keep in memory.
    const tall = (x) => 34 + Math.max(1, Math.ceil(x.count / per)) * 206;
    const empty = (x) => `<div class="rail"><span>${esc(x.label || '')}</span></div><div class="shelfrow w ghost"></div>`;
    body.innerHTML = a.sections.map((x) => `<section class="board" data-board="${100 + x.i}" data-sec-i="${x.i}" style="min-height:${tall(x)}px">${empty(x)}</section>`).join('');
    if (this._io) this._io.disconnect();
    const boards = [...body.querySelectorAll('[data-sec-i]')];
    if (typeof IntersectionObserver === 'undefined') { boards.slice(0, 4).forEach((el) => this._allFill(a, +el.dataset.secI, el, token)); return; }
    // Only the shelves around what you see are drawn. A shelf that is far away is put aside again,
    // so even a department with hundreds of products stays light for a phone.
    this._io = new IntersectionObserver((entries) => entries.forEach((e) => {
      const el = e.target; const i = +el.dataset.secI;
      clearTimeout(a.wait[i]);
      if (e.isIntersecting) {
        // A short pause: shelves you only fly past are not filled.
        if (!a.shown.has(i)) a.wait[i] = setTimeout(() => { if (token === this._token && this._all === a) this._allFill(a, i, el, token); }, 120);
      } else if (a.shown.has(i)) {
        a.wait[i] = setTimeout(() => {
          if (token !== this._token || this._all !== a || !a.shown.has(i)) return;
          a.shown.delete(i);
          el.style.minHeight = `${el.offsetHeight}px`;
          if (this._rowIo) el.querySelectorAll('[data-vrow]').forEach((r) => this._rowIo.unobserve(r));
          el.innerHTML = empty(a.sections.find((x) => x.i === i));
        }, 1500);
      }
    }), { root: sc, rootMargin: '600px 0px' });
    boards.forEach((el) => this._io.observe(el));
    this._trail('shelves', { sections: a.sections.length, total: a.total });
  }

  // A whole department: read from the device if the copy there is the one Home Assistant has now,
  // otherwise downloaded once in one piece and stored on the device. After that nothing is loaded while you browse.
  _bundle(id, updated) {
    this._bundles = this._bundles || new Map();
    const have = this._bundles.get(id);
    if (have && have.updated === updated) return have.promise;
    const promise = (async () => {
      const key = `dept:${this._config.entry_id || ''}:${id}`;
      let copy = null;
      try { copy = await deviceGet(key); } catch (e) { /* no device store */ }
      if (copy && copy.updated === updated && Array.isArray(copy.sections)) return copy;
      const fresh = await this._hub.call('catalog/all', { dept: id });
      if (!fresh || !Array.isArray(fresh.sections) || !fresh.sections.length) return null;
      deviceSet(key, fresh);
      return fresh;
    })().catch(() => null);
    this._bundles.set(id, { updated, promise });
    // The lists of two departments are kept in memory at most; the others wait on the device.
    for (const k of [...this._bundles.keys()].slice(0, -2)) this._bundles.delete(k);
    return promise;
  }

  // The products of one shelf.
  _allData(a, i) {
    if (!a.data[i]) {
      const meta = a.sections.find((x) => x.i === i);
      const hidden = new Set(this._state?.excluded || []);
      const single = () => this._hub.call('catalog/page', { ...(a.offers ? { dept: meta.key, promo: true } : { dept: a.id, section: i }), offset: 0, limit: 2000 })
        .then((page) => page.products.filter((p) => !p.excluded), () => { delete a.data[i]; return null; });
      a.data[i] = a.offers ? single() : this._bundle(a.id, a.updated).then((b) => (b && b.sections[i] ? b.sections[i].products.filter((p) => !hidden.has(p.id)) : single()));
    }
    return a.data[i];
  }

  async _allFill(a, i, el, token) {
    if (a.shown.has(i)) return;
    a.shown.add(i);
    const meta = a.sections.find((x) => x.i === i);
    const items = await this._allData(a, i);
    if (token !== this._token || this._all !== a || !a.shown.has(i)) return;
    const board = items ? { label: meta.label || '', items, wrap: true } : { label: meta.label || '', items: [], error: true };
    const sc = this.shadowRoot.getElementById('body');
    const before = el.offsetHeight; const above = el.getBoundingClientRect().bottom < sc.getBoundingClientRect().top;
    el.innerHTML = this._boardHtml(board, 100 + i);
    el.style.minHeight = '';
    // A shelf above you that turns out taller or shorter must not push what you are looking at.
    if (above && !ANCHORS) sc.scrollTop += el.offsetHeight - before;
    this._trail('filled', { n: a.shown.size });
  }

  // A sign above the shelves leads straight to its shelf.
  _allSection(i) {
    this.shadowRoot.querySelector(`#allbody [data-board="${100 + i}"]`)?.scrollIntoView({ block: 'start' }); // a jump, not a ride: the shelves in between stay untouched
  }

  _backLabel(text) {
    this.shadowRoot.getElementById('back').textContent = `‹ ${text}`;
    this.shadowRoot.getElementById('back2').setAttribute('aria-label', text);
  }

  // A note on the device about where in the market you are. It is removed when you come back to the market.
  // If the page dies in a department (a phone that runs out of memory closes it without a word), the note
  // is still there at the next start and is handed to Home Assistant, so the cause can be found.
  _trail(step, extra) {
    try {
      const key = 'picnic-market:trail';
      if (step === null) { localStorage.removeItem(key); this._trailNow = null; return; }
      this._trailNow = { ...(this._trailNow || {}), ...(extra || {}), step, t: Date.now() };
      localStorage.setItem(key, JSON.stringify(this._trailNow));
    } catch (e) { /* no storage */ }
  }

  _trailReport() {
    try {
      if (!this._trailRead) {
        this._trailRead = true;
        const key = 'picnic-market:trail';
        const left = JSON.parse(localStorage.getItem(key) || 'null');
        localStorage.removeItem(key);
        if (left && Date.now() - left.t < 3 * 24 * 3600e3) this._left = left;
      }
      if (!this._left || !this._hub || !this._state) return;
      const left = this._left; this._left = null;
      report('market', 'fehler', `Seite beendet in Abteilung ${left.dept || '?'} (Schritt ${left.step})`,
        { ...left, lost: true, ago_s: Math.round((Date.now() - left.t) / 1000) });
    } catch (e) { /* nothing to report */ }
  }

  // Once a day the card asks the integration to keep every department's catalogue fresh.
  _prepareCatalog(now = false) {
    if ((this._prepared && !now) || !this._state || !this._hub) return;
    this._prepared = true;
    const key = 'picnic-market:catalog-prepared';
    try { if (!now && Date.now() - +(localStorage.getItem(key) || 0) < 20 * 3600e3) return; localStorage.setItem(key, String(Date.now())); } catch (e) { /* no storage */ }
    setTimeout(async () => {
      for (const id of Object.keys(DEPARTMENTS)) {
        const d = this._dept(id);
        if (!d || this._hidden.includes(id)) continue;
        let st;
        try { st = await this._hub.call('catalog/status', { dept: id, shelves: this._shelves(d), prepare: true }); } catch (e) { return; }
        // The device keeps its own copy of every department, fetched once after each rebuild (not on a data-saving connection).
        if (st && st.state === 'ready' && st.updated && !navigator.connection?.saveData && this._view === 'market') {
          try {
            const key = `dept:${this._config.entry_id || ''}:${id}`;
            const copy = await deviceGet(key);
            if (!copy || copy.updated !== st.updated) {
              const fresh = await this._hub.call('catalog/all', { dept: id });
              if (fresh && fresh.sections && fresh.sections.length) await deviceSet(key, fresh);
              await new Promise((r) => setTimeout(r, 400));
            }
          } catch (e) { /* next time */ }
        }
      }
    }, now ? 0 : 6000);
  }
}
