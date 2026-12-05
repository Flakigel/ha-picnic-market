// Market card: the supermarket seen from above. Tap a department, then tap a product or
// hold it and drag it into the cart.
import { DEPARTMENTS, departmentOf, floorPlan } from './departments.js';
import { DragController, flyTo } from './drag.js';
import { PicnicBaseCard, esc, lang } from './shared.js';
import { BASE_CSS, placeholderTiles, tileHtml } from './styles.js';

const CSS = `
  .plan { display:grid; gap:10px; padding:12px; height:calc(100% - 40px); min-height:430px; box-sizing:border-box;
    background-image:linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px); background-size:36px 36px; }
  .dept { position:relative; border:none; border-radius:10px; cursor:pointer; color:#fff; padding:6px; display:flex; flex-direction:column; align-items:center;
    justify-content:center; gap:2px; overflow:hidden; box-shadow:0 3px 0 rgba(0,0,0,.18), 0 6px 14px rgba(0,0,0,.14); text-shadow:0 1px 2px rgba(0,0,0,.45);
    transition:transform .12s ease; }
  .dept:active { transform:scale(.97); }
  .dept .emo { font-size:clamp(20px, 3.6vw, 34px); line-height:1; text-shadow:none; }
  .dept .nm { font-weight:700; font-size:clamp(11px, 1.35vw, 15px); line-height:1.15; text-align:center; }
  .dept .mini { display:flex; gap:4px; flex-wrap:wrap; justify-content:center; }
  .mini b { font-size:11px; padding:1px 6px; border-radius:8px; text-shadow:none; }
  .b-light { background:rgba(255,255,255,.9); color:#333; }
  .b-red { background:#e2231a; color:#fff; }
  .dept.shelf { color:#3a2e22; text-shadow:none; background:linear-gradient(90deg, #e9dcc6 0 46%, #b79b77 46% 54%, #e9dcc6 54% 100%); }
  .dept.shelf::before, .dept.shelf::after { content:''; position:absolute; left:6%; right:6%; height:2px; background:rgba(0,0,0,.08); }
  .dept.shelf::before { top:30%; } .dept.shelf::after { bottom:30%; }
  .dept.shelf .nm, .dept.shelf .emo, .dept.shelf .mini { position:relative; z-index:1; }
  .dept.shelf .nm { background:rgba(255,255,255,.78); border-radius:6px; padding:1px 6px; }
  .dept.cool { background:linear-gradient(160deg, #7cc2ea, #2d86c0); border-top:5px solid #1d5f8c; }
  .dept.cool::after { content:'❄'; position:absolute; top:4px; right:7px; font-size:12px; opacity:.7; }
  .dept.frozen { background:linear-gradient(160deg, #a7d8f0, #3b7fb0 60%, #285e86); border-top:5px solid #1a4566; }
  .dept.frozen::after { content:'❄❄'; position:absolute; top:4px; right:7px; font-size:12px; opacity:.8; }
  .dept.fresh { background-color:#4f9a54; background-image:linear-gradient(rgba(0,0,0,.12) 2px, transparent 2px), linear-gradient(90deg, rgba(0,0,0,.12) 2px, transparent 2px);
    background-size:33.4% 50%; border:3px solid #8a6a43; }
  .dept.bakery { background:repeating-linear-gradient(135deg, #c98a4b 0 14px, #bd7f41 14px 28px); border:3px solid #7a4e24; }
  .dept.drinks { background-color:#6a5ba5; background-image:linear-gradient(rgba(255,255,255,.12) 2px, transparent 2px),
    linear-gradient(90deg, rgba(255,255,255,.12) 2px, transparent 2px); background-size:25% 33.4%; }
  .dept.promo { background:linear-gradient(135deg, #f0482f, #c41d12); border:3px dashed rgba(255,255,255,.6); padding-bottom:20px; }
  .dept.promo .door { position:absolute; left:0; right:0; bottom:0; font-size:10px; font-weight:700; letter-spacing:.06em; text-transform:uppercase; background:rgba(0,0,0,.25); padding:1px 0; }
  .checkout { position:relative; border-radius:10px; background:#5b6168; color:#fff; display:flex; flex-direction:column; align-items:center; justify-content:center;
    gap:3px; cursor:pointer; overflow:hidden; box-shadow:0 3px 0 rgba(0,0,0,.2), 0 6px 14px rgba(0,0,0,.15); }
  .checkout .belts { position:absolute; inset:0; display:flex; justify-content:space-around; padding:8px 10%; opacity:.35; pointer-events:none; }
  .checkout .belts i { width:12%; border-radius:4px; background:repeating-linear-gradient(0deg, #222 0 4px, #444 4px 8px); }
  .checkout .total { position:relative; font-size:clamp(15px, 1.9vw, 20px); font-weight:800; background:rgba(0,0,0,.35); padding:4px 12px; border-radius:12px; }
  .checkout .txt { position:relative; font-size:11px; opacity:.85; }
  .aisle { padding:4px 0 0; }
  .jump { display:block; margin:6px auto 0; border:none; border-radius:999px; padding:8px 14px; background:rgba(0,0,0,.08); cursor:pointer; font-weight:600; }
  .board { margin:10px 10px 18px; }
  .rail { display:flex; }
  .rail span { font-size:13px; font-weight:700; background:#f4c430; color:#2b2b2b; padding:3px 10px; border-radius:6px 6px 0 0; }
  .aisle.cool .rail span, .aisle.frozen .rail span { background:#cfe9f7; }
  .aisle.promo .rail span { background:#e2231a; color:#fff; }
  .shelfrow { display:flex; gap:10px; overflow-x:auto; overflow-y:hidden; padding:10px 10px 0; align-items:flex-end;
    background:linear-gradient(180deg, rgba(0,0,0,.05), rgba(0,0,0,.12)); border-radius:0 8px 0 0; border-bottom:12px solid #a5835c;
    box-shadow:inset 0 -2px 0 rgba(0,0,0,.25), 0 6px 10px rgba(0,0,0,.18); scroll-snap-type:x proximity; -webkit-overflow-scrolling:touch; scrollbar-width:thin; }
  .aisle.cool .shelfrow, .aisle.frozen .shelfrow { border-bottom-color:#7f9db0; background:linear-gradient(180deg, rgba(120,190,230,.12), rgba(120,190,230,.28)); }
  .shelfrow.next { margin-top:16px; border-radius:8px 8px 0 0; }
  .spacer { height:110px; }
  .narrow.in-aisle .search { display:none; }
  .narrow .search { flex:0 1 150px; }
  .narrow .checkout .txt { display:none; }
  .narrow .checkout .total { font-size:15px; padding:4px 8px; }
`;

export class PicnicMarketCard extends PicnicBaseCard {
  static defaults() { return { title: '', height: 'calc(100vh - 120px)', hidden: [], per_shelf: 6 }; }
  static getConfigElement() { return document.createElement('picnic-market-card-editor'); }
  static getStubConfig() { return { title: '' }; }
  getCardSize() { return 12; }
  getGridOptions() { return { columns: 'full', rows: 'auto' }; }

  _build() {
    this.shadowRoot.innerHTML = `<style>${BASE_CSS}${CSS}</style>
      <ha-card><div class="box" id="box">
        <div class="head">
          <button class="pill" id="back" hidden></button>
          <span class="title" id="title"></span>
          <form class="search" id="form"><input id="q" type="search" autocomplete="off" enterkeyhint="search"></form>
        </div>
        <div class="body" id="body"></div>
        <button class="cartbtn" id="cart" hidden><span class="ico">🛒</span><b class="n">–</b><small class="sum"></small></button>
        <div class="toast" id="toast" hidden></div>
        <div class="sheet" id="sheet" hidden></div>
      </div></ha-card>`;
    const $ = (id) => this.shadowRoot.getElementById(id);
    this._box = $('box');
    this._lists = {};
    $('back').addEventListener('click', () => this._showMarket());
    $('form').addEventListener('submit', (e) => { e.preventDefault(); const q = $('q').value.trim(); if (q) { $('q').blur(); this._showSearch(q); } });
    $('cart').addEventListener('click', () => this.showCart());
    $('body').addEventListener('click', (e) => {
      const d = e.target.closest('[data-dept]');
      if (d) return this._showDept(d.dataset.dept);
      if (e.target.closest('.checkout')) return this.showCart();
      const j = e.target.closest('[data-jump]');
      if (j) this._showDept(j.dataset.jump);
    });
    this._drag = new DragController(this._box, {
      items: '.p',
      item: (el) => (this._lists[el.dataset.list] || [])[+el.dataset.i],
      visual: (p) => ({ image: p.image }),
      targets: () => [{ el: $('cart'), id: 'cart', margin: 36 }],
      onTap: (p, el) => { flyTo(this._box, el, $('cart'), p.image); this.addToCart(p, el).catch(() => {}); },
      onDrop: (p, el) => this.addToCart(p, el).catch(() => {}),
    });
    if (window.ResizeObserver) {
      new ResizeObserver(() => {
        const narrow = this._box.clientWidth < 640;
        this._box.classList.toggle('narrow', narrow);
        if (narrow !== this._narrow) { this._narrow = narrow; if (this._view === 'market') this._showMarket(); }
      }).observe(this._box);
    }
  }

  _render() {
    if (!this._box || !this._hass) return;
    const $ = (id) => this.shadowRoot.getElementById(id);
    this._box.style.height = this._config.height;
    $('q').placeholder = this.t('search_placeholder');
    $('back').textContent = `‹ ${this.t('back')}`;
    if (this._missing) { $('body').innerHTML = `<div class="notice">${esc(this.t('setup_missing'))}</div>`; return; }
    if (!this._view) this._showMarket();
  }

  _stateChanged(prev, state) {
    const $ = (id) => this.shadowRoot.getElementById(id);
    const cart = state.cart || {};
    this.shadowRoot.querySelectorAll('.n').forEach((e) => { e.textContent = cart.count ?? '–'; });
    this.shadowRoot.querySelectorAll('.sum').forEach((e) => { e.textContent = this.money(cart.total); });
    if (prev && prev.cart?.count !== cart.count) [$('cart'), this.shadowRoot.querySelector('.checkout')].forEach((e) => {
      if (e) { e.classList.remove('bounce'); void e.offsetWidth; e.classList.add('bounce'); }
    });
    const listsChanged = !prev || prev.staples !== state.staples || prev.offers !== state.offers || prev.country !== state.country;
    if (this._view === 'market' && listsChanged) this._showMarket();
    if (!this._view) this._render();
  }

  get _hidden() { return this._config.hidden || []; }
  _label(dept) { return dept.label[lang(this._hass)] || dept.label.en; }
  _dept(id) {
    const base = DEPARTMENTS[id];
    const custom = (this._config.departments || {})[id];
    return custom ? { ...base, ...custom, label: custom.label ? { en: custom.label, de: custom.label } : base.label } : base;
  }

  // ------------------------------------------------------------------ views
  _showMarket() {
    this._view = 'market';
    this._token = (this._token || 0) + 1;
    const $ = (id) => this.shadowRoot.getElementById(id);
    this._box.classList.remove('in-aisle');
    $('back').hidden = true;
    $('cart').hidden = true;
    $('title').textContent = `🛒 ${this._config.title || this.t('market')}`;
    const plan = floorPlan(this._narrow, this._hidden);
    const st = this._state || {};
    const staples = {}; const offers = {};
    (st.staples || []).forEach((s) => { const d = departmentOf(s.name, this._hidden); if (d) staples[d] = (staples[d] || 0) + 1; });
    (st.offers || []).forEach((o) => { const d = departmentOf(o.name, this._hidden) || departmentOf(o.matches, this._hidden); if (d) offers[d] = (offers[d] || 0) + 1; });
    const ids = [...new Set(plan.areas.join(' ').split(/\s+/))].filter((id) => id !== '.');
    const cells = ids.map((id) => {
      if (id === 'promo') {
        const nO = (st.offers || []).length; const nS = (st.staples || []).length;
        return `<button class="dept promo" style="grid-area:promo" data-dept="promo">
          <span class="door">${esc(this.t('entrance'))} ⬆</span><span class="emo">🏷️</span><span class="nm">${esc(this.t('for_you'))}</span>
          <span class="mini">${nO ? `<b class="b-red">% ${esc(this.t('offers_n', { n: nO }))}</b>` : ''}${nS ? `<b class="b-light">★ ${nS}</b>` : ''}</span></button>`;
      }
      if (id === 'checkout') {
        return `<div class="checkout" style="grid-area:checkout" role="button"><span class="belts"><i></i><i></i><i></i></span>
          <span class="total">🛒 <b class="n">${esc(st.cart?.count ?? '–')}</b> <small class="sum">${esc(this.money(st.cart?.total))}</small></span>
          <span class="txt">${esc(this.t('checkout'))}</span></div>`;
      }
      const d = this._dept(id);
      const badges = `${staples[id] ? `<b class="b-light">★ ${staples[id]}</b>` : ''}${offers[id] ? `<b class="b-red">% ${offers[id]}</b>` : ''}`;
      return `<button class="dept ${d.kind}" style="grid-area:${id}" data-dept="${id}">
        <span class="emo">${d.emoji}</span><span class="nm">${esc(this._label(d))}</span><span class="mini">${badges}</span></button>`;
    }).join('');
    $('body').innerHTML = `<div class="plan" style="grid-template-columns:repeat(${plan.cols},1fr);grid-template-rows:repeat(${plan.rows},1fr);grid-template-areas:${plan.areas.map((r) => `'${r}'`).join(' ')}">${cells}</div>
      <div class="hint">${esc(this.t('market_hint'))}</div>`;
  }

  _showDept(id) {
    if (id === 'promo') return this._showPromo();
    const d = this._dept(id);
    if (!d) return;
    const country = (this._state?.country || 'de').toLowerCase();
    const staples = (this._state?.staples || []).filter((s) => departmentOf(s.name, this._hidden) === id);
    const boards = [];
    if (staples.length) boards.push({ label: this.t('always_here'), items: staples, staple: true });
    d.shelves.forEach((s) => boards.push({
      label: s.label[lang(this._hass)] || s.label.en || s.label,
      terms: Array.isArray(s.terms) ? s.terms : (s.terms[country] || s.terms.de),
    }));
    this._showAisle(`${d.emoji} ${this._label(d)}`, boards, d.kind);
  }

  _showPromo() {
    const st = this._state || {};
    const boards = [];
    if ((st.offers || []).length) boards.push({ label: this.t('offers_for_you'), items: st.offers.map((o) => ({ ...o, promo: true })), wrap: true });
    if ((st.staples || []).length) boards.push({ label: this.t('your_staples'), items: st.staples, wrap: true, staple: true });
    if (!boards.length) boards.push({ label: this.t('nothing_yet'), items: [] });
    this._showAisle(`🏷️ ${this.t('for_you')}`, boards, 'promo');
  }

  _showSearch(q) {
    const id = departmentOf(q, this._hidden);
    const jump = id ? `<button class="jump" data-jump="${id}">${esc(this.t('lies_in', { dept: `${DEPARTMENTS[id].emoji} ${this._label(DEPARTMENTS[id])}` }))}</button>` : '';
    this._showAisle(`🔍 „${q}“`, [{ label: this.t('results_for', { q }), terms: [q], limit: 24, wrap: true }], 'shelf', jump);
  }

  _showAisle(title, boards, kind, extra = '') {
    this._view = 'aisle';
    const token = (this._token = (this._token || 0) + 1);
    const $ = (id) => this.shadowRoot.getElementById(id);
    this._box.classList.add('in-aisle');
    $('back').hidden = false;
    $('cart').hidden = false;
    $('title').textContent = title;
    this._lists = {};
    this._boards = boards;
    $('body').innerHTML = `<div class="aisle ${kind}"><div class="hint">${esc(this.t('shelf_hint'))}</div>${extra}
      ${boards.map((b, i) => `<section class="board" data-board="${i}">${this._boardHtml(b, i)}</section>`).join('')}<div class="spacer"></div></div>`;
    $('body').scrollTop = 0;
    boards.forEach((b, i) => { if (!b.items) this._fill(b, i, token); });
  }

  _boardHtml(b, i) {
    const rail = `<div class="rail"><span>${esc(b.label)}</span></div>`;
    if (!b.items) return `${rail}<div class="shelfrow">${placeholderTiles()}</div>`;
    if (!b.items.length) return `${rail}<div class="shelfrow"><div class="empty">${esc(b.error ? this.t('picnic_silent') : this.t('shelf_empty'))}</div></div>`;
    const key = `b${i}`;
    this._lists[key] = b.items;
    const staples = new Set((this._state?.staples || []).flatMap((s) => [s.id, s.product_id]).filter(Boolean));
    const tiles = (from, to) => b.items.slice(from, to).map((p, k) => tileHtml({
      p, i: from + k, list: key, money: (v) => this.money(v), staple: b.staple || staples.has(p.id),
    })).join('');
    if (!b.wrap) return `${rail}<div class="shelfrow">${tiles(0, b.items.length)}</div>`;
    // Many products: several shelves below each other so nothing hides off-screen.
    const width = (this.shadowRoot.getElementById('body').clientWidth || 360) - 20;
    const per = Math.max(2, Math.floor((width - 10) / 122));
    let html = rail;
    for (let s = 0; s < b.items.length; s += per) html += `<div class="shelfrow${s ? ' next' : ''}">${tiles(s, s + per)}</div>`;
    return html;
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
