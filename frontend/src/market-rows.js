// Market card, part 3: shelves drawn row by row. A shelf never holds more than a few filled rows;
// the rest fill when they come into sight and empty again when they leave it.
// The methods are mixed into PicnicMarketCard (see market-card.js); `this` is the card.
import { stockBadge } from './stock-room.js';
import { esc } from './shared.js';
import { placeholderTiles, tileHtml } from './styles.js';

// The fixed upper limit: a single scrolling row holds at most ROW_MAX products, a shelf at most
// ROWS_AT_ONCE filled rows before its rows are only filled around what you see.
export const ROW_MAX = 14;
const ROWS_AT_ONCE = 3;

export class MarketRows {
  _boardHtml(b, i) { return this._rowsHtml(b, i).join(''); }

  // A board as its parts: the rail with the name, then one piece of HTML per shelf.
  _rowsHtml(b, i) {
    const rail = `<div class="rail"><span>${esc(b.label)}</span></div>`;
    if (!b.items) return [`${rail}<div class="shelfrow">${placeholderTiles()}</div>`];
    if (!b.items.length) return [`${rail}<div class="shelfrow"><div class="empty">${esc(b.error ? this.t('picnic_silent') : (b.hint || this.t('shelf_empty')))}</div></div>`];
    const key = `b${i}`;
    this._lists[key] = b.items;
    const staples = new Set((this._state?.staples || []).flatMap((s) => [s.id, s.product_id]).filter(Boolean));
    const favs = this._favs();
    const hearts = !this._config.wish_mode && !b.plain;
    const tiles = (from, to) => b.items.slice(from, to).map((p, k) => tileHtml({
      p, i: from + k, list: key, stock: stockBadge(this, p), money: (v) => this.money(v), staple: b.staple || staples.has(p.id),
      fav: hearts ? !!(p.pinned || favs.has(p.id)) : undefined, favLabel: this.t('favourite'),
    })).join('');
    if (!b.wrap && b.items.length <= ROW_MAX) return [`${rail}<div class="shelfrow">${tiles(0, b.items.length)}</div>`];
    // Many products: several shelves below each other so nothing hides off-screen.
    const width = (this.shadowRoot.getElementById('body').clientWidth || 360) - 20;
    const per = Math.max(2, Math.floor((width - 10) / 122));
    const count = Math.ceil(b.items.length / per);
    const rows = [rail];
    if (count <= ROWS_AT_ONCE) {
      for (let s = 0; s < b.items.length; s += per) rows.push(`<div class="shelfrow w${s ? ' next' : ''}">${tiles(s, s + per)}</div>`);
      return rows;
    }
    // A fixed upper limit, however large Picnic's assortment gets: of a long shelf only the rows around
    // what you see hold products; the others are empty boards that are filled when you scroll there.
    this._rowMake = this._rowMake || {};
    this._rowMake[key] = (k) => tiles(k * per, k * per + per);
    for (let k = 0; k < count; k++) rows.push(`<div class="shelfrow w vrow${k ? ' next' : ''}" data-vrow="${key}:${k}"></div>`);
    return rows;
  }

  // Watches the empty boards of long shelves (see above) and fills or clears them as they come and go.
  _watchRows() {
    const root = this.shadowRoot.getElementById('body');
    const fresh = root.querySelectorAll('[data-vrow]:not([data-w])');
    if (!fresh.length) return;
    const fill = (el) => { const [key, k] = el.dataset.vrow.split(':'); const make = this._rowMake?.[key]; if (make && !el.firstChild) { el.innerHTML = make(+k); el.style.minHeight = ''; } };
    if (typeof IntersectionObserver === 'undefined') { fresh.forEach((el) => { el.dataset.w = '1'; fill(el); }); return; }
    if (!this._rowIo) {
      this._rowWait = new WeakMap();
      this._rowIo = new IntersectionObserver((entries) => entries.forEach((e) => {
        const el = e.target;
        clearTimeout(this._rowWait.get(el));
        if (e.isIntersecting) fill(el);
        else if (el.firstChild) this._rowWait.set(el, setTimeout(() => { if (!el.isConnected) return; el.style.minHeight = `${el.offsetHeight}px`; el.innerHTML = ''; }, 1200));
      }), { root, rootMargin: '500px 0px' });
    }
    fresh.forEach((el) => { el.dataset.w = '1'; this._rowIo.observe(el); });
  }

  async _fill(b, i, token) {
    const limit = b.limit || this._config.per_shelf;
    const results = await Promise.all(b.terms.map((term) => this._hub.search(term, limit).catch(() => null)));
    if (token !== this._token) return;
    const seen = new Set(); const items = [];
    results.forEach((r) => (r || []).forEach((p) => { if (!seen.has(p.id) && !p.excluded) { seen.add(p.id); items.push(p); } }));
    b.items = items.slice(0, b.limit || 16);
    b.error = results.every((r) => r === null);
    const section = this.shadowRoot.querySelector(`.board[data-board="${i}"]`);
    if (section) section.innerHTML = this._boardHtml(b, i);
  }
}
