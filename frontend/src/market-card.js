// Market card: overview and aisle tour. Tap a department, then tap a product or
// hold it and drag it into the cart.
import { DEPARTMENTS, aisleOf, departmentOf, floorPlan } from './departments.js';
import { DragController, flyTo } from './drag.js';
import { PicnicBaseCard, esc, lang } from './shared.js';
import { VERSION } from './version.js';
import { MarketCatalog } from './market-catalog.js';
import { MarketRows } from './market-rows.js';
import { BASE_CSS, placeholderTiles, noSmallPictures } from './styles.js';
import { counterArt } from './market-counter.js';
import { displayArt } from './market-displays.js';
import { gondolaArt } from './market-gondola.js';
import { tourPlan, tourRoom, turnAisle, basket, TOUR_CSS } from './market-tour.js';
import { marketArt } from './market-art.js';
import { marketIcon } from './market-icons.js';
import { icon } from './pantry-view.js';
import { routeNeeds } from './restock.js';
import { setupStock, showStores, homeSearch, STOCK_CSS } from './stock-room.js';
import { FLOOR_CSS } from './market-floor.js';

const CSS = `
  /* The panel scrolls inside the card, including on short landscape screens. */
  .box .body { min-height:0; }
  .box.viewport {
    max-height:max(180px, calc(var(--market-room, 100dvh) - max(env(safe-area-inset-bottom, 0px), var(--safe-area-inset-bottom, 0px))));
  }
  .wish-row .by { display:block; opacity:.6; font-size:12px; }
  .wish-row button { width:36px; height:36px; border-radius:50%; border:none; cursor:pointer; font-size:17px; flex:0 0 36px; }
  .wish-row .yes { background:#2e9d5b; color:#fff; } .wish-row .no { background:rgba(0,0,0,.08); }
  .inline { display:flex; gap:8px; align-items:flex-end; } .inline .field { flex:1; margin:8px 0 0; } .inline .btn { height:40px; }
  .ingr { display:flex; align-items:center; gap:10px; padding:8px 0; border-bottom:1px solid var(--divider-color, rgba(0,0,0,.1)); font-size:15px; cursor:pointer; }
  .ingr input { width:20px; height:20px; flex:0 0 20px; }
  .ingr small { margin-left:auto; opacity:.65; font-size:12px; white-space:nowrap; }
  .ingr.have span { opacity:.6; }
  .thinking { padding:18px 4px; opacity:.75; }
  .live .thinking::after { content:'…'; animation:need 1s ease-in-out infinite; display:inline-block; }
  .aisle { animation:enter .28s ease-out; }
  @keyframes enter { from { opacity:0; transform:scale(.96); } }
  .aisle { padding:4px 0 0; }
  .jump { display:block; margin:6px auto 0; border:none; border-radius:999px; padding:8px 14px; background:rgba(0,0,0,.08); cursor:pointer; font-weight:600; }
  .pill.back { min-height:46px; padding:10px 18px 10px 14px; font-size:16px; border-radius:14px; box-shadow:0 2px 6px rgba(0,0,0,.25); }
  .backbtn { position:absolute; left:14px; bottom:calc(14px + var(--lift, 0px)); z-index:5; width:56px; height:56px; opacity:0; pointer-events:none; transition:opacity .2s; border-radius:50%; border:none; cursor:pointer; font-size:34px; line-height:1; padding:0 4px 6px 0;
    background:var(--trim); color:#fff; box-shadow:0 4px 12px rgba(0,0,0,.35); }
  .scrolled .backbtn { opacity:.94; pointer-events:auto; }
  .backbtn:active, .pill.back:active { transform:scale(.94); }
  .allwait.small { margin:10px 16px 0; font-size:13px; font-weight:500; opacity:.8; }
  .jump.all, .jump.more { background:#2e7d32; color:#fff; padding:10px 18px; font-size:14px; box-shadow:0 2px 6px rgba(0,0,0,.25); }
  .jump.more { margin:0 auto 18px; }
  .allbar { padding:10px 10px 2px; }
  .allbar:empty { display:none; }
  .allsum { font-size:12px; opacity:.7; margin:0 4px 6px; }
  .chips { display:flex; gap:6px; overflow-x:auto; scrollbar-width:none; -webkit-overflow-scrolling:touch; padding-bottom:4px; }
  .allbar .chips { flex-wrap:nowrap; }
  .chip { flex:none; border:none; border-radius:6px 6px 0 0; padding:7px 12px; font-weight:700; font-size:13px; background:#f4c430; color:#2b2b2b; cursor:pointer; box-shadow:0 2px 0 rgba(0,0,0,.18); }
  .chip small { opacity:.65; font-weight:500; }
  .chip:active { transform:translateY(1px); }
  .aisle.cool .chip, .aisle.frozen .chip { background:#cfe9f7; }
  .aisle.promo .chip { background:#e2231a; color:#fff; }
  .allwait { margin:40px 24px; text-align:center; font-weight:600; }
  .allwait i { display:block; height:8px; margin:14px auto 0; max-width:320px; border-radius:8px; background:rgba(0,0,0,.12); overflow:hidden; }
  .allwait b { display:block; height:100%; width:4%; background:#2e7d32; border-radius:8px; transition:width .6s; }
  .board { margin:10px 10px 18px; }
  .rail { display:flex; }
  .rail span { font-size:13px; font-weight:700; background:#ffce61; color:#193e31; padding:6px 12px; border-radius:11px 11px 0 0; }
  .aisle.cool .rail span, .aisle.frozen .rail span { background:#cfe9f7; }
  .aisle.promo .rail span { background:#e2231a; color:#fff; }
  /* Shelves from the front: uprights left and right, a back wall, a board with a price rail. Rows of one shelf unit stand on each other. */
  .shelfrow { --up:#8a6a43; --plank:#b08a5c; --edge:#7b5d3c; --back:linear-gradient(180deg, rgba(190,150,95,.14), rgba(150,105,55,.26));
    display:flex; gap:10px; overflow-x:auto; overflow-y:hidden; padding:12px 10px 0; align-items:flex-end; position:relative;
    background:linear-gradient(180deg, rgba(0,0,0,.2), rgba(0,0,0,0) 12px), repeating-linear-gradient(90deg, rgba(90,60,20,.07) 0 2px, transparent 2px 66px), var(--back);
    border-radius:0 8px 0 0; border:solid var(--up); border-width:0 7px; border-bottom:13px solid var(--plank);
    box-shadow:inset 0 -2px 0 rgba(255,255,255,.28), 0 3px 0 var(--edge), 0 9px 12px rgba(0,0,0,.2); scroll-snap-type:x proximity; -webkit-overflow-scrolling:touch; scrollbar-width:thin; }
  .shelfrow.next { margin-top:3px; border-radius:0; }
  /* rows that fit the width do not scroll sideways: no scroller, no layer of their own on a phone */
  .shelfrow.w { overflow:hidden; -webkit-overflow-scrolling:auto; scroll-snap-type:none; }
  .shelfrow.vrow, .shelfrow.ghost { min-height:206px; box-sizing:border-box; }
  .board { filter:none; }
  /* cooling shelf: white enamel, light strip on top, cold air */
  .aisle.cool .shelfrow { --up:#dfe9ef; --plank:#e9f1f5; --edge:#8fb4cc; --back:linear-gradient(180deg, rgba(150,210,245,.16), rgba(90,170,225,.3));
    background:linear-gradient(180deg, rgba(255,255,255,.9), rgba(255,255,255,0) 9px), repeating-linear-gradient(180deg, rgba(255,255,255,.1) 0 1px, transparent 1px 9px), var(--back); }
  /* counter (meat, fish, cheese): curved glass above, steel front below */
  .aisle.counter .shelfrow { --up:#c3ccd2; --plank:#d5dce1; --edge:#8e9aa3; border-bottom-width:20px; border-radius:16px 16px 0 0; padding-top:16px;
    background:linear-gradient(180deg, rgba(255,255,255,.75), rgba(255,255,255,.1) 14px, rgba(255,255,255,0) 30px), linear-gradient(112deg, transparent 0 58%, rgba(255,255,255,.2) 58% 63%, transparent 63% 66%, rgba(255,255,255,.12) 66% 68%, transparent 68%), var(--back);
    box-shadow:inset 0 -3px 0 #e2231a, 0 3px 0 var(--edge), 0 9px 12px rgba(0,0,0,.2); }
  .aisle.counter .shelfrow.next { border-radius:0; }
  .aisle.d-fish .shelfrow { --back:radial-gradient(circle at 30% 30%, rgba(255,255,255,.7) 0 2px, transparent 3px) 0 0/13px 11px, radial-gradient(circle at 70% 70%, rgba(255,255,255,.5) 0 2px, transparent 3px) 0 0/17px 13px, linear-gradient(180deg, rgba(190,228,246,.5), rgba(150,205,235,.6)); box-shadow:inset 0 -3px 0 #2f8fd0, 0 3px 0 var(--edge), 0 9px 12px rgba(0,0,0,.2); }
  .aisle.d-meat .shelfrow { --back:linear-gradient(180deg, rgba(255,235,235,.3), rgba(245,205,205,.36)); }
  .aisle.d-cheese .shelfrow { --back:repeating-linear-gradient(90deg, rgba(160,110,40,.1) 0 2px, transparent 2px 46px), linear-gradient(180deg, rgba(250,225,150,.28), rgba(225,180,90,.34)); box-shadow:inset 0 -3px 0 #f4c430, 0 3px 0 var(--edge), 0 9px 12px rgba(0,0,0,.2); }
  /* freezer: dark frame, frosted glass */
  .aisle.frozen .shelfrow { --up:#2f6f9c; --plank:#2f6f9c; --edge:#1a4566; --back:linear-gradient(180deg, rgba(200,235,250,.35), rgba(120,190,230,.42));
    background:linear-gradient(180deg, rgba(255,255,255,.7), rgba(255,255,255,0) 12px), linear-gradient(118deg, transparent 0 34%, rgba(255,255,255,.22) 34% 41%, transparent 41% 47%, rgba(255,255,255,.14) 47% 50%, transparent 50%), radial-gradient(circle, rgba(255,255,255,.5) 0 1px, transparent 2px) 0 0/23px 19px, var(--back); }
  /* fruit and vegetables: wooden crates on green */
  .aisle.fresh .shelfrow { --up:#8a6a43; --plank:#c39a62; --edge:#7a5a34; --back:radial-gradient(circle, rgba(255,255,255,.16) 0 2px, transparent 3px) 0 0/18px 18px, linear-gradient(180deg, rgba(74,148,81,.2), rgba(52,120,60,.32));
    border-bottom-style:solid; box-shadow:inset 0 -2px 0 rgba(255,255,255,.28), inset 0 -15px 0 -13px transparent, 0 3px 0 var(--edge), 0 9px 12px rgba(0,0,0,.2); }
  /* bakery: baskets */
  .aisle.bakery .shelfrow { --up:#7a4e24; --plank:#b9813f; --edge:#6d4420; --back:repeating-linear-gradient(45deg, rgba(150,95,35,.1) 0 6px, transparent 6px 12px), repeating-linear-gradient(-45deg, rgba(150,95,35,.1) 0 6px, transparent 6px 12px), linear-gradient(180deg, rgba(235,190,120,.22), rgba(200,145,75,.3)); }
  /* drinks: steel racks */
  .aisle.drinks .shelfrow { --up:#544a86; --plank:#6a5ba5; --edge:#40366e; --back:linear-gradient(180deg, rgba(130,115,190,.16), rgba(95,80,160,.28)); }
  .aisle.promo .shelfrow { --up:#b71c15; --plank:#e2231a; --edge:#96140f; --back:linear-gradient(180deg, rgba(255,225,77,.16), rgba(226,35,26,.14)); }
  /* the price tags sit on the rail of the board */
  .aisle .p .img { border-radius:13px 13px 0 0; box-shadow:none; }
  .aisle .p .name { color:#1e392e; background:#fff; margin:0; padding:4px 6px; font-weight:600; }
  .aisle .p .tag { border:0; border-top:1px dashed #183e312b; border-radius:0; color:#14523f; }
  .aisle .p .fav { color:#6b756d; box-shadow:0 1px 3px #183e3133; }
  .aisle .p .fav.on { color:#c72e22; }
  .aisle .p.ok .img { box-shadow:inset 0 0 0 3px #2e9d5b; }
  .cartbtn { background:#0b614a; border:2px solid #fff; box-shadow:0 4px 14px #062e2459; }
  .cartbtn .ico svg { display:block; width:24px; height:24px; margin-bottom:3px; }
  .box.dark .sheet-in { background:var(--card-background-color,#173932); color:var(--primary-text-color,#fff); }
  .cart-row { border-color:var(--line); padding-block:10px; }
  .cart-row img { background:#fff; border-radius:10px; }
  .cart-name { font-weight:600; overflow-wrap:anywhere; }
  .cart-price { font-weight:700; }
  .stepper button { width:40px; height:40px; color:#125441; background:#e6f4eb; border:none; font-weight:700; }
  .stepper button[data-plus] { background:#09634b; color:#fff; }
  .dark .stepper button[data-plus] { background:#217659; }
  @container (max-width:440px) {
    .sheet-in { padding-inline:12px; }
    .cart-row:not(.wish-row) { display:grid; grid-template-columns:40px 1fr auto; gap:4px 9px; }
    .cart-row img, .cart-row .cart-ph { grid-row:1 / 3; }
    .cart-name { grid-column:2 / -1; }
    .wish-row { gap:6px; }
    .cart-list { clear:both; }
    .stepper { gap:3px; }
    .cart-price { justify-self:end; }
  }
  .spacer { height:110px; }
  .narrow.in-aisle .search { display:none; }
`;

// Departments that are served over a counter in a real store.
const COUNTERS = ['meat', 'fish', 'cheese'];

export class PicnicMarketCard extends PicnicBaseCard {
  static defaults() { return { title: '', height: 'calc(100dvh - 120px)', hidden: [], per_shelf: 6, start_in_3d: true, animations: true, history_back: true, budget: '', wish_mode: false, persons: 4 }; }
  static getConfigElement() { return document.createElement('picnic-market-card-editor'); }
  static getStubConfig() { return { title: '' }; }
  getCardSize() { return 12; }
  getGridOptions() { return { columns: 'full', rows: 'auto' }; }

  setConfig(config) {
    const changed = this._config && !!this._config.wish_mode !== !!config?.wish_mode;
    const start = config?.start_in_3d !== false;
    if (this._config?.start_in_3d !== start) this._tour = start ? 0 : null;
    super.setConfig(config);
    if (!changed && this._view === 'market' && !this._walking && !this._routing) this._showMarket();
    // Drop controls and pending routes from the previous mode, including any open cart or recipe sheet.
    if (changed && this._box && this._hass) {
      if (this._sheetOpen()) this.closeSheet();
      this._route = null;
      this._showMarket();
    }
  }

  _build() {
    this.shadowRoot.innerHTML = `<style>${BASE_CSS}${CSS}${FLOOR_CSS}${TOUR_CSS}${STOCK_CSS}</style>
      <ha-card><div class="box" id="box">
        <div class="head">
          <button class="pill back" id="back" hidden></button>
          <button class="pill" id="next" hidden></button>
          <span class="brand">${marketIcon('shop')}</span>
          <span class="title" id="title"></span>
          <button type="button" class="home-btn" id="home">${icon('shelf')}<span></span><b data-plan-count hidden></b></button>
          <form class="search" id="form">${marketIcon('search')}<input id="q" type="search" autocomplete="off" enterkeyhint="search"></form>
        </div>
        <div class="slot" id="slot" hidden>${marketIcon('truck')}<span></span></div>
        <div class="body" id="body"></div>
        <button class="backbtn" id="back2" hidden>‹</button>
        <button class="cartbtn" id="cart" hidden><span class="ico">${marketIcon('cart')}</span><b class="n">–</b><small class="sum"></small></button>
        <div class="toast" id="toast" hidden></div>
        <div class="sheet" id="sheet" hidden></div>
      </div></ha-card>`;
    const $ = (id) => this.shadowRoot.getElementById(id);
    this._box = $('box');
    this._lists = {};
    setupStock(this, (el) => this._lists[el.dataset.list]?.[+el.dataset.i]);
    $('home').onclick = () => showStores(this);
    this._nav = this._nav || [];
    // Shelf pictures are asked in the small size; where Picnic has none, the usual one is taken.
    this.shadowRoot.addEventListener('error', (e) => {
      const img = e.target;
      if (img && img.tagName === 'IMG' && img.dataset.full && img.src !== img.dataset.full) { noSmallPictures(); img.src = img.dataset.full; }
    }, true);
    if (typeof MutationObserver !== 'undefined') new MutationObserver(() => this._watchRows()).observe($('body'), { childList: true, subtree: true });
    $('back').addEventListener('click', () => this._back());
    $('back2').addEventListener('click', () => this._back());
    this.addEventListener('keydown', (e) => { if (e.key === 'Escape' && (this._nav.length || this._sheetOpen())) { e.stopPropagation(); this._back(); } });
    // The round button only appears once the header is far from the thumb: after scrolling down.
    $('body').addEventListener('scroll', () => this._box.classList.toggle('scrolled', $('body').scrollTop > 160), { passive: true });
    $('next').addEventListener('click', () => this._routeNext());
    $('form').addEventListener('submit', (e) => { e.preventDefault(); const q = $('q').value.trim(); if (q) { $('q').blur(); this._showSearch(q); } });
    $('cart').addEventListener('click', () => this.showCart());
    // Horizontal swipes in the shop turn the camera. Preserve native vertical scrolling and pinch zoom.
    let swipe = null;
    $('body').addEventListener('pointerdown', (e) => {
      swipe = e.isPrimary && e.pointerType === 'touch' && e.target.closest('.tour') ? e : null;
    });
    $('body').addEventListener('pointercancel', () => { swipe = null; });
    $('body').addEventListener('pointerup', (e) => {
      const start = swipe; swipe = null;
      if (!start || e.pointerId !== start.pointerId || this._tour == null || !start.target.isConnected) return;
      const dx = e.clientX - start.clientX;
      if (Math.abs(dx) > Math.max(50, Math.abs(e.clientY - start.clientY) * 1.5)) this._turn(dx > 0 ? -1 : 1);
    });
    $('body').addEventListener('click', (e) => {
      if (e.target.closest('.viewbtn')) return this._turn(0);
      const turn = e.target.closest('[data-turn]');
      if (turn) return this._turn(Number(turn.dataset.turn));
      const d = e.target.closest('[data-dept]');
      if (d) return this._walkTo(d);
      if (e.target.closest('.checkout')) return this.showCart();
      if (e.target.closest('.routebtn')) return this._routeStart();
      const k = e.target.closest('[data-kiosk]');
      if (k) return k.dataset.kiosk === 'recipes' ? this._showRecipes() : this._showWishes();
      const j = e.target.closest('[data-jump]');
      if (j) return this._showDept(j.dataset.jump);
      const sec = e.target.closest('[data-sec]');
      if (sec && this._all) return this._allSection(+sec.dataset.sec);
      if (e.target.closest('[data-offers]')) return this._showOffers();
      const f = e.target.closest('[data-fav]');
      if (f) return this._toggleFav(f);
    });
    this._drag = new DragController(this._box, {
      items: '.p',
      item: (el) => (this._lists[el.dataset.list] || [])[+el.dataset.i],
      visual: (p) => ({ image: p.image }),
      targets: () => [{ el: $('cart'), id: 'cart', margin: 36 }],
      onTap: (p, el) => this._take(p, el, true).catch(() => {}),
      onDrop: (p, el) => this._take(p, el).catch(() => {}),
    });
    if (window.ResizeObserver) {
      new ResizeObserver(() => {
        this._pin?.(); // Also measure panels initially mounted in a hidden HA view.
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
    this._box.classList.toggle('viewport', /(?:^|[^\d.])100(?:\.0+)?[dls]?vh\b/i.test(this._config.height));
    this._pin?.();
    $('q').placeholder = this.t('market_search');
    $('home').querySelector('span').textContent = this.t('pantry');
    $('home').setAttribute('aria-label', this.t('stock_open'));
    $('home').title = this.t('stock_open');
    $('q').setAttribute('aria-label', $('q').placeholder);
    this._backLabel(this._nav[this._nav.length - 2]?.title || this.t('back'));
    if (this._missing) { $('body').innerHTML = `<div class="notice">${esc(this.t('setup_missing'))}</div>`; return; }
    if (!this._view) this._showMarket();
  }

  _stateChanged(prev, state) {
    this._prepareCatalog();
    const $ = (id) => this.shadowRoot.getElementById(id);
    const cart = state.cart || {};
    $('cart').querySelector('.n').textContent = cart.count ?? '–';
    $('cart').querySelector('.sum').textContent = this.money(cart.total);
    if (prev && prev.cart?.count !== cart.count) [$('cart'), this.shadowRoot.querySelector('.checkout')].forEach((e) => {
      if (e) { e.classList.remove('bounce'); void e.offsetWidth; e.classList.add('bounce'); }
    });
    const stockChanged = !prev || prev.pantry !== state.pantry || prev.stock_targets !== state.stock_targets
      || (Array.isArray(state.stock_targets) && prev.cart !== state.cart);
    let stopsChanged = false;
    if (stockChanged) {
      // Only department markers use this list on the floor. A new total or
      // shortfall with the same stops must not replace the focused checkout.
      const stops = routeNeeds(state).map((item) => item.name);
      const n = stops.length;
      stopsChanged = n !== this._stopNames?.length || stops.some((name, i) => name !== this._stopNames[i]);
      this._stopNames = stops;
      const badge = $('home').querySelector('[data-plan-count]');
      badge.hidden = !n || !state.stock_targets?.length;
      badge.textContent = n;
      const label = this.t('stock_open') + (badge.hidden ? '' : ' · ' + this.t('plan_count',{n}));
      $('home').title = label;
      $('home').setAttribute('aria-label',label);
    }
    const listsChanged = !prev || stopsChanged || prev.staples !== state.staples || prev.offers !== state.offers || prev.country !== state.country || prev.wishes !== state.wishes || prev.can_scan !== state.can_scan;
    // While the cart is driving the floor stays as it is; the next view shows the new state anyway.
    if (this._view === 'market' && listsChanged && !this._walking && !this._routing) {
      const checkoutFocused = this.shadowRoot.activeElement?.matches('.checkout');
      this._showMarket();
      if (checkoutFocused) this.shadowRoot.querySelector('.checkout')?.focus({ preventScroll: true });
    } else if (this._view === 'market' && prev?.cart !== state.cart) {
      // Keep focus on the checkout when only the total, budget bar or belt has changed.
      const till = this.shadowRoot.querySelector('.checkout');
      if (till) till.innerHTML = this._checkoutContent(cart, this._slot());
    }
    if (!this._view) this._render();
    if (this._sheetKind === 'wishes' && (!prev || prev.wishes !== state.wishes)) this._drawWishes();
  }

  connectedCallback() {
    super.connectedCallback();
    if (this._box && this._view === 'market') this._drawSlot(this._slot());
    this._pop = this._pop || (() => this._onPop());
    window.addEventListener('popstate', this._pop);
    // The cart must stay in sight: when the card is taller than the screen and the page scrolls,
    // cart, back button, toast and sheets are lifted to the visible lower edge.
    this._pin = this._pin || (() => { if (!this._pinRaf) this._pinRaf = requestAnimationFrame(() => { this._pinRaf = 0; this._pinNow(); }); });
    window.addEventListener('scroll', this._pin, { capture: true, passive: true });
    window.addEventListener('resize', this._pin, { passive: true });
    window.visualViewport?.addEventListener('resize', this._pin);
    window.visualViewport?.addEventListener('scroll', this._pin);
    this._pin();
  }

  _pinNow() {
    const box = this._box;
    if (!box || !this.isConnected) return;
    const r = box.getBoundingClientRect();
    if (!r.width) return;
    const vv = window.visualViewport;
    const top = vv?.offsetTop || 0;
    const bottom = top + (vv?.height || window.innerHeight);
    // A configured 100vh minus the HA toolbar can still extend behind iOS chrome.
    // Use the real panel position and leave explicitly sized dashboard cards alone.
    if (box.classList.contains('viewport') && (vv?.scale ?? 1) <= 1) {
      const room = Math.floor(bottom - Math.max(r.top, top));
      if (room !== this._panelRoom) {
        this._panelRoom = room;
        box.style.setProperty('--market-room', `${room}px`);
        this._pin(); // Position the floating controls after the height cap takes effect.
        return;
      }
    }
    const lift = Math.max(0, Math.min(Math.round(r.bottom - bottom), r.height - 150));
    if (lift !== this._lift) { this._lift = lift; box.style.setProperty('--lift', `${lift}px`); }
  }

  disconnectedCallback() { super.disconnectedCallback(); clearInterval(this._tick); this._tick = null; window.removeEventListener('popstate', this._pop); this._hist = false;
    window.removeEventListener('scroll', this._pin, { capture: true }); window.removeEventListener('resize', this._pin);
    window.visualViewport?.removeEventListener('resize', this._pin); window.visualViewport?.removeEventListener('scroll', this._pin);
    if (this._pinRaf) { cancelAnimationFrame(this._pinRaf); this._pinRaf = 0; }
  }

  // A product from the shelf goes into the cart; something missing from the pantry is reordered (and marked as ordered there).
  async _take(p, el, tapped = false) {
    if (this._config.wish_mode) {
      // On the dashboards of the children a tap is a wish; whoever does the shopping accepts it.
      if (el) el.classList.add('busy');
      return this.run(this._hub.call('wish/add', { name: p.name, product_id: p.uid || String(p.id || '').startsWith('name:') ? null : p.id, image: p.image || null, price: p.promo_price ?? p.price ?? null }),
        this.t('wished', { name: p.name })).finally(() => { if (el) { el.classList.remove('busy'); el.classList.add('ok'); setTimeout(() => el.classList.remove('ok'), 1400); } });
    }
    if (p.uid && !await this.confirmExtra(p)) return;
    if (!p.uid) return this.addToCart(p, el, tapped ? () => flyTo(this._box, el, this.shadowRoot.getElementById('cart'), p.image) : null);
    if (tapped) flyTo(this._box, el, this.shadowRoot.getElementById('cart'), p.image);
    if (el) el.classList.add('busy');
    return this.run(this._hub.call('pantry/reorder', { uid: p.uid }), this.t('added', { name: p.name }))
      .finally(() => { if (el) { el.classList.remove('busy'); el.classList.add('ok'); setTimeout(() => el.classList.remove('ok'), 1400); } });
  }

  /** Pantry items that run low or are used up, per department. */
  _needs() {
    const need = {};
    routeNeeds(this._state).forEach((p) => {
      const d = departmentOf(p.name, this._hidden);
      if (d) (need[d] = need[d] || []).push(p);
    });
    return need;
  }

  /** Weekly budget: a number in the card options or the state of a helper (e.g. input_number). */
  _budget() {
    const b = this._config.budget;
    if (b == null || b === '') return 0;
    if (typeof b === 'number') return b;
    if (/^[\d.,]+$/.test(String(b))) return parseFloat(String(b).replace(',', '.')) || 0;
    return parseFloat(this._hass.states?.[b]?.state) || 0;
  }

  /** Delivery slot of the Picnic integration: found by its sensors, whatever they are called. */
  _slot() {
    const hass = this._hass; const reg = hass.entities || {};
    const state = (key, option) => {
      const id = (option && this._config[option]) || Object.keys(reg).find((e) => reg[e].platform === 'picnic' && reg[e].translation_key === key);
      return id ? hass.states?.[id]?.state : undefined;
    };
    const date = (key, option) => { const v = state(key, option); const d = v ? new Date(v) : null; return d && !Number.isNaN(d.getTime()) ? d : null; };
    const now = Date.now();
    const fmt = (d) => new Intl.DateTimeFormat(hass.locale?.language || hass.language || 'en', { weekday: 'short', hour: '2-digit', minute: '2-digit' }).format(d);
    const deadline = date('selected_slot_max_order_time', 'deadline_entity');
    const start = date('selected_slot_start', 'slot_entity');
    const minimum = parseFloat(state('selected_slot_min_order_value')) || 0;
    if (deadline && deadline.getTime() > now) {
      const min = Math.floor((deadline.getTime() - now) / 60000);
      const left = min >= 2880 ? `${Math.floor(min / 1440)} d` : min >= 60 ? `${Math.floor(min / 60)} h ${min % 60} min` : `${min} min`;
      return { text: `${start ? `${fmt(start)} · ` : ''}${this.t('order_by', { time: fmt(deadline), left })}`, soon: min < 180, minimum };
    }
    const next = date('next_delivery_eta_start') || date('next_delivery_slot_start');
    if (next && next.getTime() > now) return { text: `${this.t('delivery', { time: fmt(next) })}`, soon: false, minimum: 0 };
    if (state('selected_slot_start') !== undefined) return { text: `${this.t('no_slot')}`, soon: false, minimum };
    return null;
  }

  // ------------------------------------------------------------------ wishes and recipes
  closeSheet() {
    super.closeSheet();
    this._sheetKind = null;
    this._histSync();
    if (this._returnFocus) {
      const target = this._returnFocus.isConnected ? this._returnFocus : this.shadowRoot.querySelector('.checkout');
      target?.focus({ preventScroll: true });
      this._returnFocus = null;
    }
  }

  sheet(html, onReady) {
    const trigger = this.shadowRoot.activeElement;
    if (trigger?.matches('.checkout, .cartbtn, #home, [data-stock], [data-at-home]')) this._returnFocus = trigger;
    super.sheet(html, onReady);
    this._histSync();
    if (this._returnFocus) this.shadowRoot.querySelector('.sheet-x')?.focus({ preventScroll: true });
  }

  _showWishes() { this.sheet('<div id="wishes"></div>'); this._sheetKind = 'wishes'; this._drawWishes(); }

  _drawWishes() {
    const root = this.shadowRoot.getElementById('wishes');
    if (!root) return;
    const wishes = this._state?.wishes || []; const mine = !!this._config.wish_mode;
    const typed = root.querySelector('#w-name')?.value || '';
    root.innerHTML = `<h3>💝 ${esc(this.t('wishes'))} <span class="muted">${wishes.length || ''}</span></h3>
      <div class="cart-list">${wishes.map((w) => `<div class="cart-row wish-row">
        ${w.image ? `<img src="${esc(w.image)}" alt="" loading="lazy">` : '<span class="cart-ph">🎁</span>'}
        <div class="cart-name">${esc(w.name)}<span class="by">${esc(w.by ? this.t('wish_by', { name: w.by }) : '')}${w.price != null ? ` · ${this.money(w.price)}` : ''}</span></div>
        ${mine ? '' : `<button class="yes" data-yes="${esc(w.uid)}" aria-label="${esc(this.t('wish_accept'))}">✓</button>`}
        <button class="no" data-no="${esc(w.uid)}" aria-label="${esc(this.t('wish_decline'))}">✕</button></div>`).join('') || `<p class="muted">${esc(this.t('wishes_empty'))}</p>`}</div>
      <form class="inline" id="w-form"><label class="field">${esc(this.t('wish_new'))}<input id="w-name" autocomplete="off" enterkeyhint="send"></label>
        <button class="btn primary">💝 ${esc(this.t('wish_send'))}</button></form>
      ${!mine && wishes.length > 1 ? `<div class="row"><button class="btn primary" id="w-all">🛒 ${esc(this.t('wish_all'))}</button></div>` : ''}`;
    root.querySelector('#w-name').value = typed;
    root.querySelector('#w-form').onsubmit = (e) => {
      e.preventDefault();
      const input = root.querySelector('#w-name'); const name = input.value.trim();
      if (!name) { input.focus(); return; }
      input.value = '';
      this.run(this._hub.call('wish/add', { name }), this.t('wished', { name })).catch(() => {});
    };
    root.querySelectorAll('[data-yes]').forEach((b) => {
      b.onclick = async () => {
        const wish = wishes.find((w) => w.uid === b.dataset.yes);
        if (!wish || !await this.confirmExtra(wish) || !b.isConnected) return;
        b.disabled = true;
        this.run(this._hub.call('wish/accept', { uid: wish.uid }))
          .then((r) => this.toast(this.t('added', { name:r.name }))).catch(() => { b.disabled = false; });
      };
    });
    root.querySelectorAll('[data-no]').forEach((b) => { b.onclick = () => this.run(this._hub.call('wish/remove', { uid: b.dataset.no })).catch(() => {}); });
    const all = root.querySelector('#w-all');
    if (all) all.onclick = async () => {
      all.disabled = true;
      for (const w of wishes) {
        if (!root.isConnected || this._config.wish_mode || !await this.confirmExtra(w)) break;
        try { await this._hub.call('wish/accept', { uid:w.uid }); }
        catch (err) { this.toast(this.t('failed', {error:err?.message || err}), {error:true}); break; }
      }
      all.disabled = false;
    };
  }

  _showRecipes() {
    if (this._config.wish_mode) return;
    const recent = this._state?.recipes || [];
    this.sheet(`<h3>👩‍🍳 ${esc(this.t('recipe_title'))}</h3>
      <form class="inline" id="r-form"><label class="field">${esc(this.t('recipe_dish'))}<input id="r-dish" autocomplete="off" enterkeyhint="search"></label>
        <label class="field" style="flex:0 0 76px">${esc(this.t('recipe_persons'))}<select id="r-persons">${[1, 2, 3, 4, 5, 6, 8].map((n) => `<option${n === (this._config.persons || 4) ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
        <button class="btn primary">${esc(this.t('recipe_go'))}</button></form>
      <div class="chips" style="margin-top:10px">${recent.map((r) => `<button class="chip" data-dish="${esc(r.dish)}" data-persons="${r.persons || 4}">${esc(r.dish)}</button>`).join('')}</div>
      <div id="r-out"></div>`, (root) => {
      const out = root.querySelector('#r-out'); const input = root.querySelector('#r-dish');
      const plan = async (dish, persons) => {
        out.innerHTML = `<p class="thinking">${esc(this.t('recipe_thinking'))}</p>`;
        let res;
        try { res = await this._hub.call('recipe/plan', { dish, persons }); } catch (err) { out.innerHTML = `<p class="notice">${esc(err?.message || err)}</p>`; return; }
        const missing = res.ingredients.filter((i) => !i.have).length;
        out.innerHTML = `<h3 style="margin-top:14px">${esc(res.dish)} <span class="muted">${esc(this.t('recipe_missing', { n: missing, all: res.ingredients.length }))}</span></h3>
          ${res.ingredients.map((i, k) => `<label class="ingr${i.have ? ' have' : ''}"><input type="checkbox" data-k="${k}"${i.have ? '' : ' checked'}><span>${esc(i.name)}</span>
            <small>${i.have ? `✓ ${esc(this.t('recipe_have'))}` : `🟡 ${esc(this.t('recipe_need'))}`}</small></label>`).join('')}
          <div class="row"><button class="btn primary" id="r-add"></button></div>`;
        const add = out.querySelector('#r-add');
        const picked = () => [...out.querySelectorAll('input:checked')].map((c) => res.ingredients[+c.dataset.k].name);
        const label = () => { add.textContent = `🛒 ${this.t('recipe_add', { n: picked().length })}`; add.disabled = !picked().length; };
        out.onchange = label; label();
        add.onclick = async () => {
          if (this._config.wish_mode) return;
          add.disabled = true; add.textContent = this.t('loading');
          try {
            const r = await this.run(this._hub.call('recipe/add', { names: picked() }));
            this.closeSheet();
            this.toast(r.failed.length ? this.t('recipe_partly', { n: r.added.length, failed: r.failed.join(', ') }) : this.t('recipe_done', { n: r.added.length }), { error: !r.added.length });
          } catch { label(); }
        };
      };
      root.querySelector('#r-form').onsubmit = (e) => { e.preventDefault(); const dish = input.value.trim(); if (dish) { input.blur(); plan(dish, +root.querySelector('#r-persons').value); } else input.focus(); };
      root.querySelectorAll('[data-dish]').forEach((b) => { b.onclick = () => { input.value = b.dataset.dish; root.querySelector('#r-persons').value = b.dataset.persons; plan(b.dataset.dish, +b.dataset.persons); }; });
      if (!recent.length) setTimeout(() => input.focus(), 50);
    });
  }

  // ------------------------------------------------------------------ shopping route
  _routeStops() {
    const need = this._needs();
    return floorPlan(this._narrow, this._hidden).route.filter((id) => need[id]);
  }

  _routeStart() {
    const stops = this._routeStops();
    if (!stops.length || this._walking || this._routing) return;
    this._tour = null;
    this._route = { stops, i: 0 };
    this._routeGo();
  }

  // Shows the market with the route, then the cart drives to the next stop.
  _routeGo() {
    this._showMarket();
    const id = this._route.stops[this._route.i];
    const token = this._token;
    this._routing = true;
    setTimeout(() => {
      this._routing = false;
      if (token !== this._token || !this._route) return;
      const el = this.shadowRoot.querySelector(`[data-dept="${id}"]`);
      if (el) this._walkTo(el);
    }, this._live ? 700 : 0);
  }

  _routeNext() {
    if (!this._route) return;
    this._route.i += 1;
    if (this._route.i < this._route.stops.length) { this._routeGo(); return; }
    this._route = null;
    this._showMarket();
    const me = this.shadowRoot.querySelector('.me'); const till = this.shadowRoot.querySelector('.checkout');
    if (me && till) { this._me = [parseFloat(till.style.left) + parseFloat(till.style.width) / 2, parseFloat(till.style.top) - 3]; me.classList.add('drive'); me.style.left = `${this._me[0]}%`; me.style.top = `${this._me[1]}%`; }
    this.toast(this.t('route_done'));
    setTimeout(() => { if (this._view === 'market') this.showCart(); }, this._live ? 600 : 0);
  }

  get _hidden() { return this._config.hidden || []; }
  // Animations can be switched off for slow displays; the system setting "reduce motion" does the same.
  get _live() { return this._config.animations !== false && !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); }
  _label(dept) { return dept.label[lang(this._hass)] || dept.label.en; }
  _dept(id) {
    const base = DEPARTMENTS[id];
    const custom = (this._config.departments || {})[id];
    return custom ? { ...base, ...custom, label: custom.label ? { en: custom.label, de: custom.label } : base.label } : base;
  }

  // ------------------------------------------------------------------ views
  _turn(direction) {
    if (this._walking || this._routing || this._route || this._view !== 'market') return;
    const body = this.shadowRoot.getElementById('body');
    const scrollTop = body.scrollTop;
    this._tour = direction ? turnAisle(this._tour, direction) : this._tour == null ? 0 : null;
    this._showMarket(direction);
    body.scrollTop = direction ? scrollTop : 0;
    const focus = direction ? '[data-turn="' + direction + '"]' : '.viewbtn';
    this.shadowRoot.querySelector(focus)?.focus({ preventScroll: true });
  }

  _showMarket(direction = null) {
    const $ = (id) => this.shadowRoot.getElementById(id);
    // Returning from a long aisle must not leave the counters above the screen.
    if (this._view !== 'market') $('body').scrollTop = 0;
    this._view = 'market';
    this._trailReport();
    this._trail(null);
    this._nav = [];
    this._histSync();
    this._token = (this._token || 0) + 1;
    this._box.classList.remove('in-aisle');
    $('back').hidden = true;
    $('back2').hidden = true;
    $('next').hidden = true;
    $('cart').hidden = true;
    $('title').textContent = this._config.title || this.t('market');
    const tour = this._tour != null && !this._route;
    const plan = tour ? tourPlan(this._tour, this._hidden) : floorPlan(this._narrow, this._hidden);
    const st = this._state || {};
    const staples = {}; const offers = {}; const need = {};
    const route = this._route; const stopsNow = route ? route.stops : [];
    (st.staples || []).forEach((s) => { const d = departmentOf(s.name, this._hidden); if (d) staples[d] = (staples[d] || 0) + 1; });
    (st.offers || []).forEach((o) => { const d = departmentOf(o.name, this._hidden) || departmentOf(o.matches, this._hidden); if (d) offers[d] = (offers[d] || 0) + 1; });
    // What runs low or is used up in the pantry shows where you have to go.
    Object.entries(this._needs()).forEach(([d, items]) => { need[d] = items.length; });
    const live = this._live;
    const extras = { bakery: '<span class="steam"><i></i><i></i><i></i></span>', frozen: '<span class="snow"><i>❄</i><i>❄</i><i>❄</i><i>❄</i></span>' };
    const slot = this._slot();
    const place = ([x, y, w, h], i) => `left:${x}%;top:${y}%;width:${w}%;height:${h}%;--i:${i}`;
    const cells = plan.items.map(({ id, box, look }, i) => {
      if (id === 'promo') {
        const nO = (st.offers || []).length; const nS = (st.staples || []).length;
        return `<button class="dept promo" style="${place(box, i)}" data-dept="promo">
          <span class="emo">${marketIcon('promo')}</span><span class="nm">${esc(this.t('for_you'))}</span>
          <span class="mini">${nO ? `<b class="b-red">${esc(this.t('offers_n', { n: nO }))}</b>` : ''}${nS ? `<b class="b-light">★ ${nS}</b>` : ''}</span></button>`;
      }
      if (id === 'checkout') {
        return `<button type="button" class="checkout" style="${place(box, i)}" title="${esc(this.t('checkout'))}">
          ${this._checkoutContent(st.cart, slot)}</button>`;
      }
      if (id === 'recipes' || id === 'wishes') {
        if (id === 'recipes' && (!st.can_scan || this._config.wish_mode)) return '';
        const n = id === 'wishes' ? (st.wishes || []).length : 0;
        return `<button class="dept kiosk ${id}" style="${place(box, i)}" data-kiosk="${id}" aria-label="${esc(this.t(id))}" title="${esc(this.t(id))}">
          <span class="emo">${marketIcon(id)}</span><span class="nm">${esc(this.t(id))}</span>
          <span class="mini">${n ? `<b class="b-red">${n}</b>` : ''}</span></button>`;
      }
      const d = this._dept(id);
      const label = esc(this._label(d));
      const short = !this._config.departments?.[id]?.label && d.short?.[lang(this._hass)];
      const name = short ? `<span class="full-name">${label}</span><span class="short-name">${esc(short)}</span>` : label;
      const custom = this._config.departments?.[id]?.emoji;
      const art = custom ? esc(d.emoji) : counterArt(id) || displayArt(id) || gondolaArt(id, box[0] >= 50);
      const poster = look === 'rear' && !custom ? marketArt(id) : '';
      const badges = `${need[id] ? `<b class="b-need">${esc(this.t('missing_n', { n: need[id] }))}</b>` : ''}${staples[id] ? `<b class="b-light">★ ${staples[id]}</b>` : ''}${offers[id] ? `<b class="b-red">% ${offers[id]}</b>` : ''}`;
      const info = [label, need[id] && this.t('missing_n', { n: need[id] }), offers[id] && this.t('offers_n', { n: offers[id] })].filter(Boolean).join(', ');
      const stop = stopsNow.indexOf(id);
      const stopCls = stop < 0 ? '' : stop < route.i ? ' stop-done' : stop === route.i ? ' stop-next' : '';
      const stopNo = stop < 0 ? '' : `<span class="stopno">${stop < route.i ? '✓' : stop + 1}</span>`;
      return `<button class="dept ${d.kind} ${look}${offers[id] ? ' offer' : ''}${this._flash === id ? ' flash' : ''}${stopCls}" data-dept="${id}"
        style="${place(box, i)}" title="${label}" aria-label="${info}">
        <span class="emo" aria-hidden="true">${art}</span><span class="nm">${poster}${name}</span><span class="mini">${badges}</span>${stopNo}${live ? extras[d.kind] || '' : ''}</button>`;
    }).join('');
    const stops = route ? [] : this._routeStops();
    // A resize or the first state snapshot may redraw the room as the doors open.
    // Continue from the same point instead of restarting or discarding the animation.
    const now = performance.now();
    if (this._arrival == null || direction === 0) this._arrival = now;
    if (direction || !tour || !live) this._arrival = -Infinity;
    const elapsed = direction ? 0 : now - this._arrival;
    const animation = !live ? '' : tour && elapsed < 850 ? ' entering' : !tour && !this._seen ? ' intro' : '';
    this._seen = true;
    this._flash = null;
    const scene = tour ? tourRoom(this._tour, cells, (key, vars) => this.t(key, vars), direction || 0, elapsed)
      : this._overview(plan, cells, live, route);
    const viewButton = route ? '' : `<button type="button" class="viewbtn">${marketIcon(tour ? 'map' : 'cube')}${esc(this.t(tour ? 'map' : 'explore'))}</button>`;
    const routeButton = stops.length ? `<button class="routebtn">${marketIcon('route')}${esc(this.t('route_start', { n: stops.length }))}${marketIcon('next')}</button>`
      : `<div class="hint">${esc(this.t('market_hint'))}</div>`;
    $('body').innerHTML = `<div class="plan${animation}${live ? ' live' : ''}">${scene}<div class="ver">v${VERSION}</div></div>
      <div class="routebar">${viewButton}${routeButton}</div>`;
    this._drawSlot(slot);
  }

  _overview(plan, cells, live, route) {
    const signs = plan.aisles.map(([x, y], i) => `<span class="sign" style="left:${x}%;top:${y}%" title="${esc(this.t('aisle', { n: i + 1 }))}">${i + 1}</span>`).join('');
    const doors = Object.entries(plan.doors).map(([key, [x, w]]) => `<span class="door ${key}" style="left:${x}%;width:${w}%"><i></i><i></i><span>${esc(this.t(key))} ${key === 'exit' ? '↓' : '↑'}</span></span>`).join('');
    const me = this._me || plan.start;
    // Two customers stroll through the aisles (only decoration, they never catch a tap).
    const a = plan.aisles; const ys = plan.walk;
    const walkers = live ? [[a[1], a[2], '#3f7fbf', '#5a3b22', 34, 0], [a[a.length - 1], a[a.length - 2], '#d9603f', '#e8c36a', 41, -17]].map(([p, q, c, hair, t, d]) =>
      `<span class="walker" style="--x1:${p[0]}%;--x2:${q[0]}%;--y1:${ys[0]}%;--y2:${ys[1]}%;--y3:${ys[2]}%;--c:${c};--hair:${hair};--t:${t}s;--d:${d}s"><i></i></span>`).join('') : '';
    // The route as a dotted line from the cart through the remaining stops to the checkout.
    let path = '';
    if (route) {
      // The cart stands in front of a department; between two stops the way runs along the aisles.
      const at = (id) => { const it = plan.items.find((x) => x.id === id); return it ? [it.box[0] + it.box[2] / 2, id === 'checkout' ? it.box[1] - 3 : Math.min(97, it.box[1] + it.box[3] + 2.5)] : null; };
      const stopsAt = [me, ...route.stops.slice(route.i).map(at), at('checkout')].filter(Boolean);
      const pts = [stopsAt[0]];
      stopsAt.slice(1).forEach((q) => {
        const from = pts[pts.length - 1];
        if (Math.abs(from[1] - q[1]) > 3) {
          const mid = (from[0] + q[0]) / 2;
          const ax = plan.aisles.map(([x]) => x).reduce((best, x) => (Math.abs(x - mid) < Math.abs(best - mid) ? x : best));
          pts.push([ax, from[1]], [ax, q[1]]);
        }
        pts.push(q);
      });
      path = `<svg class="path" viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points="${pts.map((q) => q.join(',')).join(' ')}"/></svg>`;
    }
    const evening = this._hass.states?.['sun.sun']?.state === 'below_horizon';
    return `<div class="floor${evening ? ' evening' : ''}"><div class="tiling"></div>${cells}${signs}${doors}${walkers}${path}
      <span class="me" style="left:${me[0]}%;top:${me[1]}%"><span>${marketIcon('cart')}</span></span></div>`;
  }

  _checkoutContent(cart, slot) {
    const budget = this._budget();
    const total = Number(cart?.total) || 0;
    const minimum = slot?.minimum || 0;
    const bar = budget > 0 ? `<span class="bar${total >= budget ? ' over' : ''}"><i style="width:${Math.max(0, Math.min(100, Math.round((total / budget) * 100)))}%"></i></span>
      <span class="of">${esc(this.t('budget_of', { budget: this.money(budget) }))}</span>`
      : minimum > total ? `<span class="of">${esc(this.t('min_left', { amount: this.money(minimum - total) }))}</span>` : '';
    const ware = this._live && !this._narrow && this._tour == null ? `<span class="ware">${(cart?.lines || []).filter((l) => l.image).slice(0, 3).map((l, k) =>
      `<img style="--k:${k}" src="${esc(l.image)}" alt="">`).join('')}</span>` : '';
    const contents = this._tour == null || this._route ? '' : basket((cart?.lines || []).map((item) => departmentOf(item.name, this._hidden)));
    return `${contents}<span class="till"></span>${ware}
      <span class="total"><span class="digits">${marketIcon('cart')}<b class="n">${esc(cart?.count ?? '–')}</b>
      <small class="sum">${esc(this.money(cart?.total))}</small></span>${bar}</span>${marketIcon('next')}`;
  }

  _drawSlot(slot) {
    if (this.isConnected && !this._tick) this._tick = setInterval(() => {
      if (this._view === 'market') this._drawSlot(this._slot());
    }, 30000);
    const chip = this.shadowRoot.getElementById('slot');
    chip.hidden = !slot;
    chip.querySelector('span').textContent = slot?.text || '';
    chip.classList.toggle('soon', !!slot?.soon);
  }

  // The cart drives to the department, then its shelves open.
  _walkTo(el) {
    const id = el.dataset.dept;
    if (this._tour != null && !this._route && this._live) {
      if (this._walking) return;
      const token = this._token;
      this._walking = true;
      const room = this.shadowRoot.querySelector('.room');
      room.style.transformOrigin = `${parseFloat(el.style.left) + parseFloat(el.style.width) / 2}% ${parseFloat(el.style.top) + parseFloat(el.style.height) / 2}%`;
      room.classList.add('visit');
      setTimeout(() => {
        this._walking = false;
        if (token === this._token) this._showDept(id);
      }, 240);
      return;
    }
    const me = this.shadowRoot.querySelector('.me');
    if (this._view !== 'market' || !me || !this._live) { if (me) this._me = [parseFloat(el.style.left) + parseFloat(el.style.width) / 2, Math.min(97, parseFloat(el.style.top) + parseFloat(el.style.height) + 2.5)]; return this._showDept(id); }
    const x = parseFloat(el.style.left) + parseFloat(el.style.width) / 2;
    const y = Math.min(97, parseFloat(el.style.top) + parseFloat(el.style.height) + 2.5);
    this._me = [x, y];
    if (this._walking) return undefined;
    this._walking = true;
    el.classList.add('go');
    me.classList.add('drive');
    me.style.left = `${x}%`; me.style.top = `${y}%`;
    const token = this._token;
    const floor = this.shadowRoot.querySelector('.floor');
    setTimeout(() => { if (token === this._token && floor) { floor.style.transformOrigin = `${x}% ${y}%`; floor.classList.add('zoom'); } }, 380);
    setTimeout(() => { this._walking = false; if (token === this._token) this._showDept(id); }, 620);
    return undefined;
  }

  _showDept(id) {
    if (id === 'promo') return this._showPromo();
    const d = this._dept(id);
    if (!d) return;
    this._trail('open', { v: VERSION, dept: id, sections: null, total: null, n: 0 });
    const country = (this._state?.country || 'de').toLowerCase();
    const staples = (this._state?.staples || []).filter((s) => departmentOf(s.name, this._hidden) === id);
    const boards = [];
    const missing = (this._needs()[id] || []).map((p) => ({ uid: p.uid, id: p.product_id || `name:${p.name}`, name: p.name, image: p.image, unit: p.shortfall ? this.t('plan_missing_n',{n:p.shortfall}) : p.location || '' }));
    if (missing.length) boards.push({ label: this.t('missing_here'), items: missing });
    // Our favourites of this department come first, the whole assortment follows below.
    const mine = new Set((this._favIds || {})[id] || []);
    const favs = (this._state?.staples || []).filter((s) => s.pinned && (staples.includes(s) || mine.has(s.product_id)));
    if (favs.length) boards.push({ label: this.t('favourites_here'), items: favs, staple: true, wrap: true });
    const usual = staples.filter((s) => !favs.includes(s));
    if (usual.length) boards.push({ label: this.t('always_here'), items: usual, staple: true });
    d.shelves.forEach((s) => boards.push({
      label: s.label[lang(this._hass)] || s.label.en || s.label,
      terms: Array.isArray(s.terms) ? s.terms : (s.terms[country] || s.terms.de),
    }));
    const top = boards.filter((b) => b.items);
    const shelves = boards.filter((b) => !b.items);
    this._showAisle(`${d.emoji} ${this._label(d)}`, { kind: 'dept', id }, top, `${d.kind}${COUNTERS.includes(id) ? ' counter' : ''} d-${id}`, '',
      `<div class="allbar" id="allbar"></div><div id="allbody"><section class="board"><div class="rail"><span>&nbsp;</span></div><div class="shelfrow">${placeholderTiles()}</div></section></div>`);
    this._deptCatalog(id, d, top, shelves, this._token);
    const r = this._route;
    if (r && r.stops[r.i] === id) {
      const next = r.stops[r.i + 1]; const nd = next && this._dept(next);
      const btn = this.shadowRoot.getElementById('next');
      btn.textContent = `${r.i + 1}/${r.stops.length} · ${nd ? this.t('next_stop', { dept: this._narrow ? nd.emoji : `${nd.emoji} ${this._label(nd)}` }) : this.t('to_checkout')}`;
      btn.hidden = false;
    } else if (r) this._route = null;
  }

  _showPromo() {
    const st = this._state || {};
    const boards = [];
    const favs = (st.staples || []).filter((s) => s.pinned);
    boards.push(favs.length ? { label: this.t('favourites'), items: favs, wrap: true, staple: true } : { label: this.t('favourites'), items: [], hint: this.t('favourites_empty') });
    if ((st.offers || []).length) boards.push({ label: this.t('offers_for_you'), items: st.offers.map((o) => ({ ...o, promo: true })), wrap: true });
    if ((st.staples || []).length) boards.push({ label: this.t('your_staples'), items: st.staples, wrap: true, staple: true });
    const warning = st.offers_failed ? `<div class="notice" role="status">${esc(this.t('personal_offers_stale'))}</div>` : '';
    this._showAisle(`🏷️ ${this.t('for_you')}`, { kind: 'dept', id: 'promo' }, boards, 'promo', `${warning}<button class="jump all" data-offers="1">🏷️ ${esc(this.t('all_offers'))}</button>`);
  }

  _showSearch(q) {
    const id = departmentOf(q, this._hidden);
    let jump = '';
    if (id) {
      const d = this._dept(id); const n = aisleOf(id, this._narrow);
      const dept = `${d.emoji} ${this._label(d)}`;
      jump = `<button class="jump" data-jump="${id}">${esc(n ? this.t('lies_in_aisle', { n, dept }) : this.t('lies_in', { dept }))}</button>`;
      this._flash = id; // back in the market this department lights up
    }
    this._showAisle(`🔍 „${q}“`, { kind: 'search', id: q }, [{ label: this.t('results_for', { q }), terms: [q], limit: 40, wrap: true }], 'shelf', homeSearch(this, q) + jump);
  }

  // Shelves of a department as the catalogue needs them: search terms of the Picnic country.
  _shelves(d) {
    const country = (this._state?.country || 'de').toLowerCase();
    return d.shelves.map((s) => ({
      label: String(s.label[lang(this._hass)] || s.label.en || s.label).slice(0, 80),
      terms: (Array.isArray(s.terms) ? s.terms : (s.terms[country] || s.terms.de)).slice(0, 8),
    }));
  }

  // A department shows everything Picnic sells there, straight from the copy Home Assistant keeps.
  // Only while that copy is still being collected the old shelves (a few search hits each) stand in.
  async _deptCatalog(id, d, top, shelves, token, quiet = false) {
    const $ = (i) => this.shadowRoot.getElementById(i);
    let st = null;
    if (!this._noCatalog) {
      try { st = await this._hub.call('catalog/status', { dept: id, shelves: this._shelves(d) }); }
      catch (err) {
        // Keep the search fallback for older integrations. A temporary outage must not disable the catalogue.
        if (/unknown[_ ]command/i.test(`${err?.code} ${err?.message}`)) this._noCatalog = true;
        else st = { state: 'error' };
      }
      if (token !== this._token) return;
    }
    if (st && Array.isArray(st.favourites)) {
      // Home Assistant knows which favourites stand in this department, whatever they are called.
      this._favIds = this._favIds || {};
      const before = (this._favIds[id] || []).join();
      this._favIds[id] = st.favourites;
      if (before !== st.favourites.join() && !quiet) { this._showDept(id); return; }
    }
    const sections = ((st && st.sections) || []).map((x, i) => ({ ...x, i, label: x.label || this._label(d) })).filter((x) => x.count);
    if (sections.length) {
      this._all = { id, sections, total: st.total, updated: st.updated, sec: -1, items: [] };
      $('allbar').innerHTML = `${st.stale ? `<div class="notice" role="status">${esc(this.t('catalog_stale'))}</div>` : ''}
        <div class="allsum">${esc(this.t('all_count', { n: st.total }))}</div>
        <div class="chips">${sections.map((x) => `<button class="chip" data-sec="${x.i}">${esc(x.label || this._label(d))} <small>${x.count}</small></button>`).join('')}</div>`;
      this._allShelves();
      return;
    }
    // Neither a failed first load nor a successful empty result is a pending build.
    // Reopening the department checks the server's retry window, without client-side polling.
    if (st && !st.building && st.state !== 'building') {
      const empty = st.state === 'ready' && !st.stale && !st.info?.errors?.length;
      $('allbody').innerHTML = `<div class="empty" role="status">${esc(this.t(empty ? 'catalog_empty' : 'catalog_failed'))}</div>`;
      return;
    }
    if (!quiet || !st) {
      const boards = top.concat(shelves);
      this._boards = boards;
      $('allbody').innerHTML = `${st ? `<div class="allwait small">${esc(this.t('all_loading'))}<i><b id="allprog"></b></i></div>` : ''}
        ${shelves.map((b, k) => `<section class="board" data-board="${top.length + k}">${this._boardHtml(b, top.length + k)}</section>`).join('')}`;
      shelves.forEach((b, k) => this._fill(b, top.length + k, token));
    }
    if (!st) return;
    const pr = st.progress || { done: 0, total: 1 };
    const bar = $('allprog'); if (bar) bar.style.width = `${Math.round(100 * pr.done / Math.max(1, pr.total))}%`;
    setTimeout(() => { if (this.isConnected && token === this._token) this._deptCatalog(id, d, top, shelves, token, true); }, 4000);
  }

  // Every product Picnic has on offer, department by department (read from the catalogues).
  async _showOffers(quiet = false) {
    const $ = (i) => this.shadowRoot.getElementById(i);
    let token = this._token;
    if (!quiet) {
      this._showAisle(`🏷️ ${this.t('all_offers')}`, { kind: 'offers', id: '' }, [], 'promo', `<div class="allbar" id="allbar"></div><div id="allbody"><div class="allwait">${esc(this.t('offers_loading'))}<i><b id="allprog"></b></i></div></div>`);
      token = this._token;
    }
    let st;
    try { st = await this._hub.call('catalog/offers'); } catch (e) { st = null; }
    if (token !== this._token) return;
    if (!st) { $('allbody').innerHTML = `<div class="empty">${esc(this.t('picnic_silent'))}</div>`; return; }
    const sections = st.depts.map((x, i) => { const d = this._dept(x.dept); return d && !this._hidden.includes(x.dept) ? { i, key: x.dept, count: x.count, label: `${d.emoji} ${this._label(d)}` } : null; }).filter(Boolean);
    if (!sections.length) {
      // Start an uninitialised catalogue once. Do not poll an idle server indefinitely.
      const start = !quiet && !st.built && !st.failed && !st.building;
      if (start) this._prepareCatalog(true);
      if (!start && !st.building) {
        const key = st.failed ? 'offers_incomplete' : st.built ? 'offers_none' : 'picnic_silent';
        $('allbody').innerHTML = `<div class="empty" role="status">${esc(this.t(key))}</div>`;
        return;
      }
      const bar = $('allprog'); if (bar) bar.style.width = `${Math.min(90, 8 + st.built * 5)}%`;
      setTimeout(() => { if (this.isConnected && token === this._token) this._showOffers(true); }, 4000);
      return;
    }
    const total = sections.reduce((n, x) => n + x.count, 0);
    this._all = { offers: true, sections, total, sec: -1, items: [] };
    $('allbar').innerHTML = `${st.failed ? `<div class="notice" role="status">${esc(this.t('offers_incomplete'))}</div>` : ''}
      <div class="allsum">${esc(this.t('offers_count', { n: total }))}${st.building ? ` · ${esc(this.t('all_refreshing'))}` : ''}</div>
      <div class="chips">${sections.map((x) => `<button class="chip" data-sec="${x.i}">${esc(x.label)} <small>${x.count}</small></button>`).join('')}</div>`;
    this._allShelves();
  }

  _favs() {
    return new Set((this._state?.staples || []).filter((s) => s.pinned).flatMap((s) => [s.id, s.product_id]).filter(Boolean));
  }

  // The heart on a tile: remember this product for the next shopping trip.
  _toggleFav(btn) {
    const el = btn.closest('.p');
    const p = el && (this._lists[el.dataset.list] || [])[+el.dataset.i];
    if (!p) return undefined;
    const on = !btn.classList.contains('on');
    btn.classList.toggle('on', on); btn.classList.add('pop'); btn.setAttribute('aria-pressed', String(on));
    const generic = String(p.id || '').startsWith('name:');
    return this.run(this._hub.call('pin', {
      name: p.name, product_id: generic ? (p.product_id || null) : p.id, image: p.image || null,
      price: p.promo_price ?? p.price ?? null, unit: p.unit || null, pinned: on,
    }), this.t(on ? 'favourite_added' : 'favourite_removed', { name: p.name })).catch(() => btn.classList.toggle('on', !on));
  }

  // One step back, from wherever you are: a sheet closes, a view returns to the one you came from.
  _back() {
    if (this._sheetOpen()) return this.closeSheet();
    if (!this._nav.length) return undefined;
    this._nav.pop();
    const prev = this._nav.pop(); // shown again below, which puts it back on the path
    if (!prev) { this._route = null; this.shadowRoot.getElementById('q').value = ''; return this._showMarket(); }
    if (prev.kind === 'search') return this._showSearch(prev.id);
    if (prev.kind === 'offers') return this._showOffers();
    return this._showDept(prev.id);
  }

  _sheetOpen() { const el = this.shadowRoot?.getElementById('sheet'); return !!el && !el.hidden; }

  // The back key of the phone or browser does the same as the back button, instead of leaving the dashboard.
  _histSync() {
    if (this._config.history_back === false) return;
    const deep = this.isConnected && (this._nav.length > 0 || this._sheetOpen());
    try {
      if (deep && !this._hist) { this._hist = true; history.pushState({ ...(history.state || {}), picnicMarket: true }, ''); }
      else if (!deep && this._hist) {
        this._hist = false;
        if (history.state?.picnicMarket) { this._skipPop = true; history.back(); }
      }
    } catch (e) { /* no history here (preview, kiosk): the buttons still work */ }
  }

  _onPop() {
    if (this._skipPop) { this._skipPop = false; return; }
    if (!this._hist) return;
    this._hist = false;
    this._back();
    this._histSync();
  }

  _showAisle(title, nav, boards, kind, extra = '', after = '') {
    this._view = 'aisle';
    this._arrival = -Infinity;
    const top = this._nav[this._nav.length - 1];
    if (!top || top.kind !== nav.kind || top.id !== nav.id) this._nav.push({ ...nav, title });
    if (this._nav.length > 12) this._nav.shift();
    this._histSync();
    this._all = null;
    const token = (this._token = (this._token || 0) + 1);
    const $ = (id) => this.shadowRoot.getElementById(id);
    this._box.classList.add('in-aisle');
    $('back').hidden = false;
    $('back2').hidden = false;
    const from = this._nav[this._nav.length - 2];
    this._backLabel(from ? from.title : this.t('back'));
    $('next').hidden = true;
    $('cart').hidden = false;
    $('title').textContent = title;
    this._lists = {};
    this._boards = boards;
    $('body').innerHTML = `<div class="aisle ${kind}"><div class="hint">${esc(this.t(this._config.wish_mode ? 'wish_hint' : 'shelf_hint'))}</div>${extra}
      ${boards.map((b, i) => `<section class="board" data-board="${i}">${this._boardHtml(b, i)}</section>`).join('')}${after}<div class="spacer"></div></div>`;
    $('body').scrollTop = 0;
    boards.forEach((b, i) => { if (!b.items) this._fill(b, i, token); });
  }

}

// The card is one element in three files: this one (floor plan, departments, route, sheets, back),
// market-catalog.js (whole assortment, device copy, crash trail) and market-rows.js (row by row).
for (const part of [MarketCatalog, MarketRows]) {
  for (const name of Object.getOwnPropertyNames(part.prototype)) {
    if (name !== 'constructor') Object.defineProperty(PicnicMarketCard.prototype, name, Object.getOwnPropertyDescriptor(part.prototype, name));
  }
}
