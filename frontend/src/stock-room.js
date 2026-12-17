// Browse a read-only copy of the current hub view. No new subscription, camera or cart calls.
import { esc, signedPath, stockLines, stockText } from './shared.js';
import { allPlaces, cabinetKind, drawPantry, finishFor, icon } from './pantry-view.js';
import { storageArt } from './stock-art.js';
import { editGoal, goalButton, shoppingList, tabBar } from './shopping.js';
import { SHOPPING_CSS } from './shopping-styles.js';
import { stockFor } from './stock-index.js';
import { BASE_CSS } from './styles.js';
import { PANTRY_CSS } from './pantry-styles.js';
import { INTERIOR_CSS } from './pantry-interior.js';

const key = (s) => String(s || '').normalize('NFC').toLowerCase().trim().replace(/\s+/gu, ' ');
function matches(item, term) {
  return [item.name, item.location, item.compartment].some((value) => key(value).includes(term));
}

export function stockBadge(card, product) {
  const match = stockFor(card._state, product);
  if (!match) return '';
  const tone = match.ordered ? 'ordered' : !match.qty ? 'empty' : match.low ? 'low' : '';
  const value = match.ordered && !match.qty ? card.t('status_ordered') : stockText(card, match);
  const title = [product.name, value, match.match === 'name' && card.t('stock_by_name'), card.t('stock_where')].filter(Boolean).join(' · ');
  return `<button type="button" class="${tone}" data-stock aria-label="${esc(title)}" title="${esc(title)}">
    ${icon(match.ordered ? 'cart' : 'shelf')}${esc(value)}</button>`;
}

function stockDetail(card, product) {
  card.sheet(`<h3>${esc(card.t('stock_compare'))}</h3><section class="stock-detail"></section>`, (root) => {
    const detail = root.querySelector('.stock-detail');
    card._refreshSheet = () => {
      const match = stockFor(card._state, product);
      const focused = card.shadowRoot.activeElement;
      const keep = detail.contains(focused);
      detail.innerHTML = match ? `<div class="stock-product"><strong>${esc(product.name)}</strong>
        <b class="stock-total">${esc(stockText(card, match))}</b></div>
        ${stockLines(card, match, true)}
        <p>${esc(card.t(match.match === 'id' ? 'stock_exact' : 'stock_by_name'))}</p>
        ${goalButton(card, product)}
        <button type="button" class="stock-explore">${icon('cube')}${esc(card.t('stock_map'))}</button>`
        : `<p>${esc(card.t('stock_lost'))}</p>`;
      const goal = detail.querySelector('[data-goal]');
      if (goal) goal.onclick = () => editGoal(card,product,() => stockDetail(card,product));
      const explore = detail.querySelector('.stock-explore');
      if (explore) explore.onclick = () => showStores(card);
      const places = detail.querySelectorAll('[data-place]');
      for (const button of places) {
        const item = match.entries[button.dataset.place];
        button.onclick = () => showStores(card, {
          location: item.location || card._state.locations?.[0]?.name || '', uid: item.uid,
        });
      }
      if (keep) (places[focused.dataset.place] || explore || root.querySelector('.sheet-x')).focus({ preventScroll: true });
    };
    card._refreshSheet();
    root.querySelector('.sheet-x').focus({ preventScroll: true });
  });
}

export function setupStock(card, lookup) {
  const body = card.shadowRoot.getElementById('body');
  body.addEventListener('click', (event) => {
    const button = event.target.closest('[data-stock]');
    const link = event.target.closest('[data-at-home]');
    if (link) {
      const query = link.dataset.atHome;
      const hit = (card._state?.pantry || []).some((it) => matches(it, key(query)));
      return showStores(card, { query: hit ? query : '' });
    }
    if (!button) return;
    const product = lookup(button.closest('.p'));
    if (product) stockDetail(card, product);
  });
  card._stockUpdate = () => {
    // Update mounted rows only. Deferred catalogue rows get the current state when drawn.
    for (const slot of body.querySelectorAll('.stock-slot')) {
      const product = lookup(slot.closest('.p'));
      const focused = slot.contains(card.shadowRoot.activeElement);
      slot.innerHTML = stockBadge(card, product);
      if (focused) slot.querySelector('button')?.focus({ preventScroll: true });
    }
    const link = body.querySelector('[data-at-home]');
    if (link) link.innerHTML = homeSearchLabel(card, link.dataset.atHome);
  };
}

function homeSearchLabel(card, query) {
  const term = key(query);
  const n = (card._state?.pantry || []).filter((item) => matches(item, term)).length;
  return icon('shelf') + esc(n ? card.t('stock_result', { n }) : card.t('stock_find'));
}

export function homeSearch(card, query) {
  return `<button type="button" class="home-search" data-at-home="${esc(query)}">${homeSearchLabel(card, query)}</button>`;
}

export function showStores(card, { query = '', location = null, select = false, uid = null } = {}) {
  if (!card._state) return;
  const list = Array.isArray(card._state.stock_targets);
  const title = list ? tabBar(card,false) : `<h3>${esc(card.t('stock_map'))}</h3>`;
  card.sheet(`${title}<picnic-stock-room></picnic-stock-room>`, (root) => {
    root.setAttribute('aria-label',card.t('stock_map'));
    if (list) root.querySelector('[data-list-open]').onclick = () => shoppingList(card,() => showStores(card,{select}));
    const room = root.querySelector('picnic-stock-room');
    room.open(card, query, location, select, uid);
    card._refreshSheet = () => room.refresh();
    root.querySelector('.sheet-x').focus({ preventScroll: true });
  });
}

const ROOM_CSS = `
  :host { display:block; min-height:0; flex:1; clear:both; }
  .box { min-height:0; height:100%; border-radius:15px; }
  .bar, .switch { display:flex; align-items:center; gap:7px; padding:8px; flex:none; }
  .bar { position:relative; }
  .bar > svg { position:absolute; left:19px; color:#396759; width:18px; height:18px; }
  .bar input { min-width:0; flex:1; border-radius:13px; font-size:16px; height:41px; border:1px solid #96b5ae;
    padding:0 10px 0 36px; box-sizing:border-box; background:#fff; color:#113a32; }
  .switch { padding:7px 8px 0; justify-content:space-between; }
  .switch button { display:flex; align-items:center; justify-content:center; gap:4px; background:var(--chip); color:var(--ink);
    cursor:pointer; padding:0 10px; height:38px; min-width:40px; font-weight:700; font-size:13px; border:none; border-radius:11px; }
  .switch #home-back { flex:1; }
  #home-prev svg { transform:rotate(180deg); }
  #body { overscroll-behavior:contain; }
  .stores { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px; padding:4px 8px 14px; }
  [data-store] { display:flex; align-items:center; flex-direction:column; cursor:pointer; position:relative;
    background:var(--face); color:var(--ink); border:1px solid var(--rim); border-radius:15px; font-size:14px; font-weight:750;
    padding:0 0 9px; box-shadow:inset 0 -3px #26443813,0 3px 4px #0e2c2212; min-width:0; text-align:center; }
  [data-store]:active { transform:translateY(2px); }
  .model { width:100%; display:grid; place-items:center; border-radius:14px 14px 0 0; overflow:hidden;
    background:linear-gradient(180deg,#d9eae8 0%,#e4f0e9 73%,#acc4b7 74%,#c2d7ca 75%,#e4eee7); }
  .model.warm { background:linear-gradient(#f7ead4,#fff2d6 73%,#c29965 74%,#efd8b9 76%,#f8e9d4); }
  .dark .model { background:linear-gradient(#20353f,#43616b 73%,#122832 74%,#657e80 76%,#354e53); }
  .dark .model.warm { background:linear-gradient(#433b35,#6f5543 73%,#3f2a14 74%,#a37d59 76%,#74593c); }
  .box .model svg { display:block; width:100%; max-height:clamp(89px,14dvh,132px); height:auto; margin:4px 0; }
  .store-name, .store-count { display:block; overflow-wrap:anywhere; max-width:calc(100% - 10px); }
  .store-name { margin:6px 0 2px; line-height:1.2; }
  .store-count { font-size:12px; font-weight:600; opacity:.87; }
  .rooms { padding-top:7px; }
  .box .it { cursor:default; user-select:text; }
  .box .it:hover { background:none; }
  .box .it.found { outline:3px solid #ffce61; outline-offset:1px; border-radius:12px; background:#ffce612e; }
  .box.motion .it:hover .pic { transform:none; }
  .box .it .nm { font-size:12px; }
  @container (min-width:550px) { .stores { grid-template-columns:repeat(3,minmax(0,1fr)); } }
  @media (prefers-reduced-motion:no-preference) {
    .motion .model svg { transition:transform .22s; }
    .motion [data-store]:hover svg { transform:translateY(-2px) scale(1.05); }
    .motion .cab { animation:zoom-in .25s ease-out; }
    @keyframes zoom-in { from { opacity:.62; transform:translateY(5px) scale(.98); } }
  }
`;

class StockRoom extends HTMLElement {
  open(card, query, location, select, uid) {
    this._highlight = uid;
    this._host = card;
    this._readOnly = true;
    this._select = select;
    this._room = location;
    this._config = card._config;
    this._hass = card._hass;
    this.t = (k, vars) => card.t(k, vars);
    const r = this.attachShadow({ mode: 'open' });
    r.innerHTML = `<style>${BASE_CSS}${PANTRY_CSS}${INTERIOR_CSS}${ROOM_CSS}</style>
      <div id="box" class="box${this._config.animations !== false ? ' motion' : ''}">
        <div class="switch" hidden>
          <button id="home-prev" aria-label="${esc(this.t('stock_prev'))}">${icon('next')}</button>
          <button id="home-back">${icon('cube')}${esc(this.t('stock_back'))}</button>
          <button id="home-next" aria-label="${esc(this.t('stock_next'))}">${icon('next')}</button>
        </div>
        <div class="bar">${icon('search')}<input type="search" autocomplete="off" id="home-q" aria-label="${esc(this.t('stock_find'))}" placeholder="${esc(this.t('stock_find'))}"></div>
        <div id="filters" hidden></div><div class="body" id="body"></div>
      </div>`;
    this._body = r.getElementById('body');
    this._input = r.getElementById('home-q');
    this._input.value = query;
    this._input.oninput = () => { this._body.scrollTop = 0; this.refresh(); };
    this._body.addEventListener('click', (e) => {
      const place = e.target.closest('[data-store]');
      if (!place) return;
      const name = place.dataset.store;
      if (this._select) {
        card.closeSheet();
        card._room = name || null;
        card._lowOnly = card._dueOnly = false;
        card.shadowRoot.getElementById('body').scrollTop = 0;
        card._draw();
        return;
      }
      this._room = name;
      this._input.blur();
      this._body.scrollTop = 0;
      this.refresh();
      r.getElementById('home-back').focus({ preventScroll: true });
    });
    this._body.addEventListener('error', (event) => {
      if (event.target.matches?.('.pic img')) event.target.remove();
    }, true);
    r.getElementById('home-back').onclick = () => {
      const last = this._room;
      this._room = null;
      this._cabView = null;
      this.refresh();
      const button = [...r.querySelectorAll('[data-store]')].find((b) => b.dataset.store === last);
      (button || this._input).focus({ preventScroll: true });
      button?.scrollIntoView({ block: 'nearest' });
    };
    const step = (delta) => {
      const list = this._visible;
      if (list.length < 2) return;
      const index = list.findIndex((l) => l.name === this._room);
      this._room = list[(index + delta + list.length) % list.length].name;
      this._body.scrollTop = 0;
      this.refresh();
    };
    r.getElementById('home-prev').onclick = () => step(-1);
    r.getElementById('home-next').onclick = () => step(1);
    this.refresh();
  }

  _locations() { return this._visible; }

  _img(src) {
    if (!src.startsWith('media:')) return src;
    return signedPath(this._hass, src.slice(6), () => { if (this.isConnected) this.refresh(); });
  }

  refresh() {
    const r = this.shadowRoot;
    const st = this._host._state;
    this._hass = this._host._hass;
    r.getElementById('box').classList.toggle('dark', !!this._hass.themes?.darkMode);
    const locations = this._select ? this._host._locations() : allPlaces(st);
    const term = key(this._input.value);
    this._filtering = !!term;
    const rows = new Map(locations.map((l) => [l.name, []]));
    for (const item of st.pantry || []) {
      if (term && !matches(item, term)) continue;
      rows.get(item.location || st.locations?.[0]?.name || '')?.push(item);
    }
    this._visible = locations.filter((l) => !term || rows.get(l.name).length);
    if (!this._visible.some((l) => l.name === this._room)) this._room = null;
    r.querySelector('.switch').hidden = this._room == null;
    r.getElementById('home-prev').hidden = r.getElementById('home-next').hidden = this._visible.length < 2;
    if (this._room != null) {
      this._state = { ...st, pantry: rows.get(this._room) };
      drawPantry(this);
      if (this._highlight) {
        const target = [...this._body.querySelectorAll('.it')].find((it) => it.dataset.uid === this._highlight);
        if (target) {
          target.classList.add('found');
          if (!this._revealed) {
            const box = this._body.getBoundingClientRect();
            const tile = target.getBoundingClientRect();
            this._body.scrollTop += tile.top - box.top - (box.height - tile.height) / 2;
            this._revealed = true;
          }
        }
      }
      return;
    }
    const focus = r.activeElement?.dataset?.store;
    this._body.innerHTML = this._visible.length ? `<div class="stores">${this._visible.map((loc) => {
      const type = cabinetKind(loc);
      const style = finishFor(loc, st.locations || locations);
      const count = rows.get(loc.name).length;
      return `<button type="button" data-store="${esc(loc.name)}">
        <span class="model${type === 'shelf' ? ' warm' : ''}">${storageArt(style || type)}</span>
        <span class="store-name">${esc(loc.name || this.t('unsorted'))}</span>
        <span class="store-count">${esc(this.t('stock_tracked', { n: count }))}</span></button>`;
    }).join('')}</div>` : `<p class="empty" role="status">${esc(this.t('stock_empty'))}</p>`;
    if (focus != null) [...r.querySelectorAll('[data-store]')].find((el) => el.dataset.store === focus)?.focus({ preventScroll: true });
  }
}
if (!customElements.get('picnic-stock-room')) customElements.define('picnic-stock-room', StockRoom);

export const STOCK_CSS = `${SHOPPING_CSS}
  .box .sheet-in:has(picnic-stock-room) { position:relative; display:flex; flex-direction:column; width:100%; height:96%;
    padding:10px; max-width:740px; box-sizing:border-box; max-height:96%; overflow:hidden; }
  .sheet-in:has(picnic-stock-room) h3 { margin:0 0 8px; flex:none; padding:7px 45px 7px 7px; font-size:18px; }
  .sheet-in:has(picnic-stock-room) .sheet-x { position:absolute; top:10px; right:12px; z-index:1; }
  .stock-detail { clear:both; overflow-wrap:anywhere; }
  button.stock-line { background:transparent; color:inherit; border:0; border-bottom:1px solid #718a8040;
    width:100%; cursor:pointer; padding:11px 3px; }
  button.stock-line:hover { background:#7ab68b22; }
  button.stock-line b { margin-left:auto; }
  button.stock-line i { font-size:22px; font-style:normal; }
  button.stock-line strong { font-size:14px; }
  button.stock-line > span { opacity:1; }
  .stock-product { display:flex; flex-wrap:wrap; gap:8px; justify-content:space-between; align-items:center; margin:15px auto 10px; }
  .stock-total { color:#133f32; background:#ffdf8b; padding:7px 10px; border-radius:10px; font-size:15px; }
  .stock-detail p { font-size:13px; line-height:1.4; opacity:.86; }
  .stock-explore, .home-search, .head .home-btn { display:flex; align-items:center; justify-content:center; gap:6px; cursor:pointer;
    border:none; border-radius:13px; background:#155742; color:#fff; font-weight:700; font-size:14px; padding:10px 14px; }
  .stock-explore { width:100%; min-height:44px; }
  .home-search { margin:6px auto; font-size:13px; background:#d6f1e2; color:#1b503d; }
  .head .home-btn { flex:none; color:#153e32; background:#ffce61; min-height:41px; min-width:42px; padding:7px 10px; }
  .home-btn svg, .stock-explore svg, .home-search svg { width:21px; height:21px; }
  @container (max-width:520px) {
    .head .home-btn { flex-direction:column; gap:0; font-size:11px; line-height:13px; padding:4px 8px; }
    .box:not(.in-aisle) .head .title { font-size:15px; }
  }
  @container (max-width:462px) { .box:not(.in-aisle) .head .brand { display:none; } }
  @container (max-width:380px) {
    .box:not(.in-aisle) .head .title { white-space:normal; line-height:normal; font-size:14px; overflow-wrap:break-word;
      display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; }
  }
`;
