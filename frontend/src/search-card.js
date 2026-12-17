// Search card: compact search with tabs for matching offers and staples.
// Tap a product = into the cart; hold and drag also works. ✕ hides an offer or staple.
import { setupStock, stockBadge, homeSearch, STOCK_CSS } from './stock-room.js';
import { DragController, flyTo } from './drag.js';
import { PicnicBaseCard, esc } from './shared.js';
import { BASE_CSS, placeholderTiles, tileHtml } from './styles.js';

const CSS = `
  .box { min-height:320px; container-type:inline-size; }
  .cart-name { overflow-wrap:anywhere; }
  .cart-list { clear:both; }
  @container (max-width:440px) {
    .sheet-in { padding-inline:12px; }
    .cart-row { display:grid; grid-template-columns:40px minmax(0,1fr) auto; gap:5px 8px; }
    .cart-row img, .cart-row .cart-ph { grid-row:1 / 3; }
    .cart-name { grid-column:2 / -1; }
    .cart-price { justify-self:end; }
    .stepper { gap:3px; }
  }
  .tabs { display:flex; gap:6px; padding:8px 12px 0; flex-wrap:wrap; }
  .tab { border:none; border-radius:999px; padding:7px 14px; cursor:pointer; background:rgba(0,0,0,.07); font-weight:600; }
  .tab.on { background:var(--primary-color,#03a9f4); color:#fff; }
  .tab .count { opacity:.8; font-weight:500; }
  .grid { display:grid; grid-template-columns:repeat(auto-fill, minmax(112px, 1fr)); gap:12px 10px; padding:12px 12px 112px; }
  .grid .p { width:auto; }
  .stand { font-size:12px; opacity:.6; padding:6px 12px 0; }
`;

export class PicnicSearchCard extends PicnicBaseCard {
  static defaults() { return { title: '', height: '', tabs: ['search', 'offers', 'staples'] }; }
  static getConfigElement() { return document.createElement('picnic-search-card-editor'); }
  static getStubConfig() { return {}; }
  getCardSize() { return 8; }
  getGridOptions() { return { columns: 'full', rows: 'auto', min_rows: 4 }; }

  _build() {
    this.shadowRoot.innerHTML = `<style>${BASE_CSS}${CSS}${STOCK_CSS}</style>
      <ha-card><div class="box" id="box">
        <div class="head"><span class="title" id="title"></span>
          <form class="search" id="form"><input id="q" type="search" autocomplete="off" enterkeyhint="search"></form></div>
        <div class="tabs" id="tabs"></div>
        <div class="body" id="body"></div>
        <button class="cartbtn" id="cart"><span class="ico">🛒</span><b class="n">–</b><small class="sum"></small></button>
        <div class="toast" id="toast" hidden></div>
        <div class="sheet" id="sheet" hidden></div>
      </div></ha-card>`;
    const $ = (id) => this.shadowRoot.getElementById(id);
    this._box = $('box');
    setupStock(this, (el) => this._list()[+el.dataset.i]);
    this.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !$('sheet').hidden) { event.stopPropagation(); this.closeSheet(); }
    });
    this._tab = null;
    this._results = null;
    $('form').addEventListener('submit', (e) => { e.preventDefault(); this._search($('q').value.trim()); $('q').blur(); });
    $('q').addEventListener('search', () => { if (!$('q').value) { this._results = null; this._term = ''; this._draw(); } });
    $('cart').addEventListener('click', () => this.showCart());
    $('tabs').addEventListener('click', (e) => { const b = e.target.closest('[data-tab]'); if (b) { this._tab = b.dataset.tab; this._draw(); } });
    $('body').addEventListener('click', (e) => {
      const x = e.target.closest('[data-hide]');
      if (x) { e.stopPropagation(); this._hide(this._list()[+x.dataset.hide]); }
    });
    this._drag = new DragController(this._box, {
      items: '.p',
      item: (el) => this._list()[+el.dataset.i],
      visual: (p) => ({ image: p.image }),
      targets: () => [{ el: $('cart'), id: 'cart', margin: 36 }],
      onTap: (p, el) => this.addToCart(p, el, () => flyTo(this._box, el, $('cart'), p.image)).catch(() => {}),
      onDrop: (p, el) => this.addToCart(p, el).catch(() => {}),
    });
  }

  _render() {
    if (!this._box || !this._hass) return;
    const $ = (id) => this.shadowRoot.getElementById(id);
    if (this._config.height) { this._box.style.height = this._config.height; }
    $('title').textContent = this._config.title || '🔍 Picnic';
    $('q').placeholder = this.t('search_placeholder');
    if (this._missing) { $('body').innerHTML = `<div class="notice">${esc(this.t('setup_missing'))}</div>`; return; }
    this._draw();
  }

  _stateChanged(prev, state) {
    const cart = state.cart || {};
    this.shadowRoot.querySelectorAll('.n').forEach((e) => { e.textContent = cart.count ?? '–'; });
    this.shadowRoot.querySelectorAll('.sum').forEach((e) => { e.textContent = this.money(cart.total); });
    if (prev && prev.cart?.count !== cart.count) {
      const c = this.shadowRoot.getElementById('cart'); c.classList.remove('bounce'); void c.offsetWidth; c.classList.add('bounce');
    }
    if (!prev || prev.offers !== state.offers || prev.offers_failed !== state.offers_failed || prev.staples !== state.staples) this._draw();
  }

  _tabs() { return (this._config.tabs || []).filter((x) => ['search', 'offers', 'staples'].includes(x)); }

  _list() {
    const st = this._state || {};
    if (this._tab === 'offers') return (st.offers || []).map((o) => ({ ...o, promo: true }));
    if (this._tab === 'staples') return st.staples || [];
    return this._results || [];
  }

  async _search(term) {
    this._term = term;
    if (!term) { this._results = null; return this._draw(); }
    this._tab = 'search';
    this._results = undefined; // loading
    this._draw();
    try { this._results = await this._hub.search(term, 24); } catch (e) { this._results = []; this.toast(this.t('picnic_silent'), { error: true }); }
    if (this._term === term) this._draw();
  }

  async _hide(p) {
    if (!p) return;
    const id = p.id;
    await this.run(this._hub.call('exclude', { product_id: id, excluded: true })).catch(() => {});
    this.toast(this.t('hidden', { name: p.name }), {
      action: () => this._hub.call('exclude', { product_id: id, excluded: false }), actionLabel: this.t('undo'),
    });
  }

  _draw() {
    if (!this._box || !this._hass) return;
    const $ = (id) => this.shadowRoot.getElementById(id);
    const tabs = this._tabs();
    if (!this._tab || !tabs.includes(this._tab)) this._tab = tabs[0] || 'search';
    const st = this._state || {};
    const n = { offers: (st.offers || []).length, staples: (st.staples || []).length };
    $('tabs').innerHTML = tabs.length > 1 ? tabs.map((k) => `<button class="tab${this._tab === k ? ' on' : ''}" data-tab="${k}">${esc(this.t(`tab_${k}`))}${n[k] != null ? ` <span class="count">${n[k]}</span>` : ''}</button>`).join('') : '';
    const list = this._list();
    const money = (v) => this.money(v);
    let html;
    if (this._tab === 'search' && this._results === undefined) html = `<div class="grid">${placeholderTiles(6)}</div>`;
    else if (this._tab === 'search' && this._results === null) html = `<div class="empty">${esc(this.t('type_to_search'))}</div>`;
    else if (!list.length) html = `<div class="empty">${esc(this.t(this._tab === 'offers' ? 'no_offers' : this._tab === 'staples' ? 'no_staples' : 'shelf_empty'))}</div>`;
    else {
      const removable = this._tab !== 'search';
      const staples = new Set((st.staples || []).flatMap((s) => [s.id, s.product_id]).filter(Boolean));
      html = `<div class="grid">${list.map((p, i) => tileHtml({ p, i, list: this._tab, money, stock: stockBadge(this, p), removable, staple: staples.has(p.id), hideLabel: this.t('hide') })).join('')}</div>`;
    }
    if (this._tab === 'offers' && st.offers_failed) html = `<div class="notice" role="status">${esc(this.t('personal_offers_stale'))}</div>${html}`;
    if (this._tab === 'search' && this._term) html = homeSearch(this, this._term) + html;
    $('body').innerHTML = html;
  }
}
