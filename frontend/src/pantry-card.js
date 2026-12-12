// Pantry card: fridge, freezer and cupboard as you know them – with compartments.
// Hold an item and drag it into another compartment, onto the bin (sort out, with undo)
// or onto the cart (reorder). Tap an item for amount, status and place.
import { emojiFor } from './departments.js';
import { DragController } from './drag.js';
import { PicnicBaseCard, esc, shrinkPhoto, signedPath } from './shared.js';
import { BASE_CSS } from './styles.js';

const RE_DOOR = /(tür|door|deur|porte)/i;
const RE_FRIDGE = /(kühl|fridge|koelkast|frigo|réfrig)/i;
const RE_FRIDGE_PART = /(gemüse|vegetable|groente|légume|zero|crisper)/i;
const RE_FREEZER = /(gefrier|tiefkühl|freezer|vriez|congél)/i;
const LOW = new Set(['low', 'empty']);

const CSS = `
  .box { min-height:420px; }
  .head .tools { display:flex; gap:6px; flex:0 0 auto; }
  .iconbtn { border:none; width:40px; height:40px; border-radius:12px; background:rgba(0,0,0,.07); cursor:pointer; font-size:19px; }
  .box.dark .iconbtn { background:rgba(255,255,255,.1); }
  .filters { display:flex; gap:6px; padding:10px 12px 0; flex-wrap:wrap; }
  /* signs like the ones above the shelves in the market */
  .filters .chip { border:none; border-radius:6px 6px 0 0; padding:7px 12px; font-weight:700; font-size:13px; background:rgba(0,0,0,.1); color:inherit; box-shadow:0 2px 0 rgba(0,0,0,.18); }
  .box.dark .filters .chip { background:rgba(255,255,255,.12); }
  .filters .chip.on { background:#f4c430; color:#2b2b2b; }
  .filters .chip.alert { background:#ffe0cc; color:#c43e00; }
  .filters .chip.alert.on { background:#e65100; color:#fff; }
  .rooms { display:flex; flex-direction:column; gap:26px; padding:14px 12px 128px; }
  /* A cupboard is built like a shelf unit in the market: a sign on top, uprights left and right, boards with a front edge. */
  .cab { --up:#8a6a43; --plank:#b08a5c; --edge:#7b5d3c; --sign:#f4c430; --signink:#2b2b2b;
    position:relative; margin-top:24px; padding:12px 10px 10px; border:solid var(--up); border-width:0 7px 9px; border-radius:0 8px 6px 6px;
    background:linear-gradient(180deg, rgba(0,0,0,.2), rgba(0,0,0,0) 12px), repeating-linear-gradient(90deg, rgba(90,60,20,.07) 0 2px, transparent 2px 66px), linear-gradient(180deg, rgba(190,150,95,.14), rgba(150,105,55,.26));
    box-shadow:0 9px 14px rgba(0,0,0,.2); }
  .cab::before { content:attr(data-name); position:absolute; top:-24px; left:-7px; height:24px; box-sizing:border-box; padding:3px 12px; font-weight:700; font-size:13px;
    background:var(--sign); color:var(--signink); border-radius:6px 6px 0 0; }
  /* fridge: white enamel, light strip on top, glass boards */
  .cab.fridge { --up:#dfe9ef; --plank:#e9f1f5; --edge:#8fb4cc; --sign:#cfe9f7; border-radius:0 14px 10px 10px;
    background:linear-gradient(180deg, rgba(255,255,255,.95), rgba(255,255,255,0) 10px), repeating-linear-gradient(180deg, rgba(255,255,255,.12) 0 1px, transparent 1px 9px), linear-gradient(180deg, rgba(150,210,245,.18), rgba(90,170,225,.32)); }
  /* freezer: dark frame, frosted drawers */
  .cab.freezer { --up:#2f6f9c; --plank:#2f6f9c; --edge:#1a4566; --sign:#cfe9f7; border-radius:0 10px 8px 8px;
    background:linear-gradient(180deg, rgba(255,255,255,.7), rgba(255,255,255,0) 12px), radial-gradient(circle, rgba(255,255,255,.5) 0 1px, transparent 2px) 0 0/23px 19px, linear-gradient(180deg, rgba(200,235,250,.38), rgba(120,190,230,.46)); }
  .inside { display:flex; gap:10px; align-items:stretch; }
  .main { flex:1; display:flex; flex-direction:column; gap:10px; min-width:0; }
  .doorcol { flex:0 0 31%; display:flex; flex-direction:column; gap:10px; border-left:5px solid var(--up); padding-left:9px; box-shadow:-2px 0 0 rgba(0,0,0,.08); }
  .comp { position:relative; min-height:88px; padding:24px 8px 8px; transition:box-shadow .15s ease, transform .15s ease;
    border-bottom:11px solid var(--plank); box-shadow:inset 0 -2px 0 rgba(255,255,255,.28), 0 3px 0 var(--edge), 0 7px 9px rgba(0,0,0,.14); }
  .cab.fridge .comp { border-bottom-width:6px; border-bottom-color:rgba(190,225,245,.95); background:linear-gradient(180deg, rgba(255,255,255,.32), rgba(255,255,255,.08));
    box-shadow:inset 0 -1px 0 rgba(255,255,255,.9), 0 2px 0 var(--edge), 0 6px 8px rgba(40,100,150,.14); }
  .cab.freezer .comp { border:2px solid rgba(255,255,255,.75); border-bottom:9px solid var(--plank); border-radius:8px 8px 3px 3px; background:linear-gradient(118deg, rgba(255,255,255,.3) 0 30%, rgba(255,255,255,.12) 30% 100%);
    box-shadow:0 3px 0 var(--edge), 0 7px 9px rgba(0,0,0,.14); }
  .cab.freezer .comp::after { content:''; position:absolute; top:7px; right:12px; width:46px; height:7px; border-radius:4px; background:rgba(255,255,255,.85); box-shadow:0 1px 2px rgba(0,0,0,.25); }
  .comp .label { position:absolute; top:3px; left:8px; font-size:10.5px; font-weight:800; text-transform:uppercase; letter-spacing:.05em; background:rgba(255,255,255,.82); color:#333; padding:1px 7px; border-radius:4px; }
  .comp.unsorted { background:repeating-linear-gradient(135deg, rgba(0,0,0,.03) 0 10px, rgba(0,0,0,.07) 10px 20px) !important; }
  .comp.drop-hover { transform:none !important; box-shadow:0 0 0 4px var(--primary-color,#03a9f4) !important; }
  .items { display:flex; flex-wrap:wrap; gap:8px; }
  .it { position:relative; width:76px; display:flex; flex-direction:column; align-items:center; cursor:grab; -webkit-user-select:none; user-select:none;
    -webkit-touch-callout:none; touch-action:pan-y; transition:transform .15s ease, opacity .15s ease; }
  .it .pic { position:relative; width:64px; height:64px; border-radius:12px; background:#fff; display:flex; align-items:center; justify-content:center; font-size:36px;
    box-shadow:0 2px 5px rgba(0,0,0,.15); overflow:hidden; }
  .it .pic img { max-width:90%; max-height:90%; object-fit:contain; pointer-events:none; -webkit-user-drag:none; }
  .it .nm { font-size:11px; line-height:1.15; text-align:center; margin-top:4px; max-height:2.3em; overflow:hidden; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; color:#222; }
  .it .qty { position:absolute; top:-6px; right:2px; min-width:22px; height:22px; padding:0 5px; box-sizing:border-box; border-radius:11px; background:#37474f; color:#fff;
    font-size:12px; font-weight:800; display:flex; align-items:center; justify-content:center; }
  .it.st-low .pic { box-shadow:0 0 0 3px #ffb300, 0 2px 5px rgba(0,0,0,.15); }
  .it.st-empty .pic { box-shadow:0 0 0 3px #e53935; opacity:.55; filter:grayscale(.6); }
  .it.st-ordered .pic::after { content:'🛒'; position:absolute; bottom:2px; left:2px; font-size:16px; }
  .it.pressed { transform:translateY(-3px) scale(1.05); }
  .it.swiping { transition:none; z-index:3; }
  .it.swiping::before { position:absolute; top:18px; z-index:2; font-size:13px; font-weight:800; color:#fff; padding:3px 7px; border-radius:10px; opacity:.35; }
  .it.swiping.sw-right::before, .it.swiping.sw-left::before { opacity:1; }
  .it.swiping.to-right::before { content:'−1'; background:#1e88e5; left:-34px; }
  .it.swiping.to-left::before { content:'🛒'; background:#2e7d32; right:-36px; }
  .it.swiping.sw-right .pic { box-shadow:0 0 0 3px #1e88e5; }
  .it.swiping.sw-left .pic { box-shadow:0 0 0 3px #2e7d32; }
  .it.lifted { opacity:.25; }
  .it.ok .pic { box-shadow:0 0 0 3px #2e9d5b; }
  .it.busy { opacity:.5; }
  .dock { position:absolute; left:0; right:0; bottom:0; height:116px; pointer-events:none; z-index:6;
    background:linear-gradient(to top, var(--floor) 58%, rgba(0,0,0,0)); }
  .bin { pointer-events:auto; position:absolute; left:14px; bottom:14px; width:88px; height:88px; border-radius:50%; border:none; cursor:pointer;
    background:radial-gradient(circle at 35% 30%, #8d6e63, #4e342e); color:#fff; display:flex; flex-direction:column; align-items:center; justify-content:center;
    box-shadow:0 6px 18px rgba(0,0,0,.35); transition:transform .15s ease, box-shadow .15s ease, opacity .15s ease; opacity:.6; }
  .bin .ico { font-size:30px; line-height:1; }
  .bin small { font-size:11px; }
  .box.dragging .bin { opacity:1; transform:scale(1.08); }
  .bin.drop-hover { box-shadow:0 0 0 8px rgba(229,57,53,.5), 0 8px 22px rgba(0,0,0,.35) !important; }
  .dock .cartbtn { pointer-events:auto; }
  .draghint { position:absolute; left:50%; bottom:22px; transform:translateX(-50%); font-size:12px; opacity:.6; text-align:center; width:40%; }
  .box.dragging .draghint { opacity:0; }
  .detail-head { display:flex; gap:12px; align-items:center; margin-bottom:6px; }
  .detail-head .pic { width:64px; height:64px; border-radius:12px; background:#fff; display:flex; align-items:center; justify-content:center; font-size:36px;
    box-shadow:0 2px 5px rgba(0,0,0,.15); flex:0 0 64px; }
  .detail-head .pic img { max-width:90%; max-height:90%; object-fit:contain; }
  .detail-head h3 { margin:0; }
  .sugg { display:flex; flex-direction:column; gap:4px; margin-top:6px; max-height:220px; overflow:auto; }
  .sugg button { display:flex; align-items:center; gap:10px; border:1px solid var(--divider-color, rgba(0,0,0,.12)); background:none; border-radius:10px; padding:6px 8px;
    cursor:pointer; text-align:left; }
  .sugg button.on { border-color:var(--primary-color,#03a9f4); box-shadow:0 0 0 2px var(--primary-color,#03a9f4); }
  .sugg img { width:36px; height:36px; object-fit:contain; }
  .sugg small { opacity:.6; display:block; }
  .two { display:grid; grid-template-columns:1fr 1fr; gap:8px; }
  .check { display:flex; gap:8px; align-items:center; margin:12px 0; font-size:14px; }
`;

export class PicnicPantryCard extends PicnicBaseCard {
  static defaults() { return { title: '', location: '', locations: [], height: '' }; }
  static getConfigElement() { return document.createElement('picnic-pantry-card-editor'); }
  static getStubConfig() { return {}; }
  getCardSize() { return 10; }
  getGridOptions() { return { columns: 'full', rows: 'auto', min_rows: 6 }; }

  _build() {
    this.shadowRoot.innerHTML = `<style>${BASE_CSS}${CSS}</style>
      <ha-card><div class="box" id="box">
        <div class="head"><span class="title" id="title"></span>
          <div class="tools"><button class="iconbtn" id="scan" hidden>📷</button><button class="iconbtn" id="add">＋</button></div></div>
        <div class="filters" id="filters"></div>
        <div class="body" id="body"></div>
        <div class="dock">
          <button class="bin" id="bin"><span class="ico">🗑️</span><small id="binlabel"></small></button>
          <div class="draghint" id="draghint"></div>
          <button class="cartbtn" id="cart"><span class="ico">🛒</span><b class="n">–</b><small class="sum"></small></button>
        </div>
        <div class="toast" id="toast" hidden></div>
        <div class="sheet" id="sheet" hidden></div>
      </div></ha-card>`;
    const $ = (id) => this.shadowRoot.getElementById(id);
    this._box = $('box');
    this._room = null;
    this._lowOnly = false;
    $('cart').addEventListener('click', () => this.showCart());
    $('add').addEventListener('click', () => this._addSheet());
    $('scan').addEventListener('click', () => this._scanSheet());
    $('filters').addEventListener('click', (e) => {
      const c = e.target.closest('[data-room]');
      if (c) { this._room = c.dataset.room || null; this._draw(); }
      if (e.target.closest('[data-low]')) { this._lowOnly = !this._lowOnly; this._draw(); }
    });
    this._drag = new DragController(this._box, {
      items: '.it',
      item: (el) => (this._state?.pantry || []).find((x) => x.uid === el.dataset.uid),
      visual: (it) => ({ image: it.image, emoji: emojiFor(it.name) }),
      targets: () => [
        { el: $('bin'), id: 'bin', margin: 30 },
        { el: $('cart'), id: 'cart', margin: 30 },
        ...[...this.shadowRoot.querySelectorAll('.comp')].map((el) => ({ el, id: 'comp', loc: el.dataset.loc, comp: el.dataset.comp, margin: 0 })),
      ],
      onTap: (it) => this._detail(it.uid),
      onDrop: (it, el, target) => this._drop(it, el, target),
      onSwipe: (it, el, dir) => this._swipe(it, el, dir),
    });
  }

  _render() {
    if (!this._box || !this._hass) return;
    const $ = (id) => this.shadowRoot.getElementById(id);
    if (this._config.height) this._box.style.height = this._config.height;
    $('title').textContent = this._config.title || `🧊 ${this.t('pantry')}`;
    $('binlabel').textContent = this.t('bin');
    $('draghint').textContent = this.t('drag_hint');
    $('add').title = this.t('add_item');
    $('scan').title = this.t('scan_title');
    if (this._missing) { $('body').innerHTML = `<div class="notice">${esc(this.t('setup_missing'))}</div>`; return; }
    this._draw();
  }

  _stateChanged(prev, state) {
    const cart = state.cart || {};
    this.shadowRoot.querySelectorAll('.n').forEach((e) => { e.textContent = cart.count ?? '–'; });
    this.shadowRoot.querySelectorAll('.sum').forEach((e) => { e.textContent = this.money(cart.total); });
    if (!this._drag?.active) this._draw();
    else this._redrawAfterDrag = true;
  }

  // ------------------------------------------------------------------ data
  _locations() {
    const st = this._state || {};
    const known = (st.locations || []).map((l) => ({ ...l }));
    // Items in places that are not configured (anymore) still show up.
    (st.pantry || []).forEach((it) => {
      if (it.location && !known.some((l) => l.name === it.location)) known.push({ name: it.location, compartments: [] });
    });
    if (!known.length) known.push({ name: '', compartments: [] });
    const wanted = [...(this._config.locations || []), ...(this._config.location ? [this._config.location] : [])];
    return wanted.length ? known.filter((l) => wanted.includes(l.name)) : known;
  }

  _kind(loc) {
    if (RE_FREEZER.test(loc.name)) return 'freezer';
    // A place with door compartments or a vegetable drawer is a fridge, whatever its name ("Siemens").
    if (RE_FRIDGE.test(loc.name) || loc.compartments.some((c) => RE_DOOR.test(c) || RE_FRIDGE_PART.test(c))) return 'fridge';
    return 'shelf';
  }

  // ------------------------------------------------------------------ drawing
  _draw() {
    if (!this._box || !this._hass || !this._state) return;
    this._redrawAfterDrag = false;
    const $ = (id) => this.shadowRoot.getElementById(id);
    const st = this._state;
    $('scan').hidden = !st.can_scan;
    const locations = this._locations();
    const items = st.pantry || [];
    const shownNames = new Set(locations.map((l) => l.name));
    const lowCount = items.filter((i) => LOW.has(i.status) && shownNames.has(i.location || (st.locations || [])[0]?.name)).length;
    if (this._room && !locations.some((l) => l.name === this._room)) this._room = null;
    const rooms = locations.length > 1
      ? [`<button class="chip${!this._room ? ' on' : ''}" data-room="">${esc(this.t('all'))}</button>`,
        ...locations.map((l) => `<button class="chip${this._room === l.name ? ' on' : ''}" data-room="${esc(l.name)}">${esc(l.name)}</button>`)]
      : [];
    if (lowCount) rooms.push(`<button class="chip alert${this._lowOnly ? ' on' : ''}" data-low="1">⚠ ${esc(this.t('low_n', { n: lowCount }))}</button>`);
    $('filters').innerHTML = rooms.join('');
    const shown = locations.filter((l) => !this._room || l.name === this._room);
    const visible = (it) => !this._lowOnly || LOW.has(it.status);
    const html = shown.map((loc) => {
      const here = items.filter((i) => (i.location || '') === loc.name || (!i.location && loc.name === (st.locations || [])[0]?.name));
      const known = new Set(loc.compartments);
      const comp = (name, unsorted = false) => {
        const list = here.filter((i) => (unsorted ? !known.has(i.compartment || '') : i.compartment === name)).filter(visible);
        if (unsorted && !list.length) return '';
        return `<div class="comp${unsorted ? ' unsorted' : ''}" data-loc="${esc(loc.name)}" data-comp="${esc(unsorted ? '' : name)}">
          <span class="label">${esc(unsorted ? this.t('unsorted') : name)}</span><div class="items">${list.map((i) => this._itemHtml(i)).join('')}</div></div>`;
      };
      const doors = loc.compartments.filter((c) => RE_DOOR.test(c));
      const mains = loc.compartments.filter((c) => !RE_DOOR.test(c));
      const main = [...mains.map((c) => comp(c)), comp('', true)].join('') || comp('', true) ||
        `<div class="comp unsorted" data-loc="${esc(loc.name)}" data-comp=""><span class="label">${esc(this.t('unsorted'))}</span><div class="empty">${esc(this.t('pantry_empty'))}</div></div>`;
      return `<div class="cab ${this._kind(loc)}" data-name="${esc(loc.name || this.t('pantry'))}"><div class="inside">
        <div class="main">${main}</div>${doors.length ? `<div class="doorcol">${doors.map((c) => comp(c)).join('')}</div>` : ''}</div></div>`;
    }).join('');
    const top = $('body').scrollTop;
    $('body').innerHTML = `<div class="rooms">${html}</div>`;
    $('body').scrollTop = top;
  }

  _itemHtml(i) {
    const pic = i.image ? `<img src="${esc(this._img(i.image))}" alt="" loading="lazy" draggable="false">` : esc(emojiFor(i.name));
    return `<div class="it st-${esc(i.status || 'ok')}" data-uid="${esc(i.uid)}" title="${esc(i.name)}">
      <div class="pic">${pic}</div>${(i.qty ?? 1) !== 1 ? `<span class="qty">${esc(i.qty)}</span>` : ''}<div class="nm">${esc(i.name)}</div></div>`;
  }

  _img(src) {
    // Images from the local media folder need a signed path; Picnic and /local images work as they are.
    if (!src.startsWith('media:')) return src;
    return signedPath(this._hass, src.slice(6), () => this._draw());
  }

  // ------------------------------------------------------------------ actions
  async _drop(item, el, target) {
    const $ = (id) => this.shadowRoot.getElementById(id);
    if (target.id === 'bin') {
      el.classList.add('busy');
      const res = await this.run(this._hub.call('pantry/remove', { uid: item.uid })).catch(() => null);
      if (res) this.toast(this.t('removed', { name: item.name }), { action: () => this._hub.call('pantry/restore', { item: res.item }), actionLabel: this.t('undo') });
    } else if (target.id === 'cart') {
      el.classList.add('busy');
      await this.run(this._hub.call('pantry/reorder', { uid: item.uid }), this.t('added', { name: item.name })).catch(() => {});
      $('cart').classList.remove('bounce'); void $('cart').offsetWidth; $('cart').classList.add('bounce');
    } else if (target.id === 'comp' && (target.loc !== (item.location || '') || target.comp !== (item.compartment || ''))) {
      el.classList.add('busy');
      await this.run(this._hub.call('pantry/update', { uid: item.uid, location: target.loc || null, compartment: target.comp || null }),
        this.t('moved', { name: item.name, place: [target.loc, target.comp].filter(Boolean).join(' · ') || this.t('unsorted') })).catch(() => {});
    }
    if (this._redrawAfterDrag) this._draw();
  }

  /** Swipe right = one less (0 → empty), swipe left = empty and into the cart. Both can be undone. */
  async _swipe(item, el, dir) {
    const before = { uid: item.uid, qty: item.qty ?? 1, status: item.status || 'ok' };
    const undo = () => this._hub.call('pantry/update', before);
    el.classList.add('busy');
    try {
      if (dir === 'right') {
        const qty = Math.max(0, before.qty - 1);
        await this.run(this._hub.call('pantry/update', { uid: item.uid, qty, ...(qty === 0 ? { status: 'empty' } : {}) }));
        this.toast(qty ? this.t('one_less', { name: item.name, n: qty }) : this.t('used_up', { name: item.name }),
          { action: undo, actionLabel: this.t('undo') });
      } else {
        await this.run(this._hub.call('pantry/update', { uid: item.uid, qty: 0, status: 'empty' }));
        await this.run(this._hub.call('pantry/reorder', { uid: item.uid }));
        this.toast(this.t('added', { name: item.name }), { action: undo, actionLabel: this.t('undo') });
      }
    } catch (e) { /* toast already shown */ }
    el.classList.remove('busy');
  }

  _placeFields(selLoc, selComp) {
    const locations = (this._state?.locations || []);
    const comps = (locations.find((l) => l.name === selLoc) || { compartments: [] }).compartments;
    return `<div class="two">
      <label class="field">${esc(this.t('place'))}<select id="f-loc">${locations.map((l) => `<option${l.name === selLoc ? ' selected' : ''}>${esc(l.name)}</option>`).join('')}</select></label>
      <label class="field">${esc(this.t('compartment'))}<select id="f-comp"><option value="">–</option>${comps.map((c) => `<option${c === selComp ? ' selected' : ''}>${esc(c)}</option>`).join('')}</select></label></div>`;
  }

  _wirePlace(root) {
    const loc = root.querySelector('#f-loc'); const comp = root.querySelector('#f-comp');
    loc.addEventListener('change', () => {
      const l = (this._state?.locations || []).find((x) => x.name === loc.value) || { compartments: [] };
      comp.innerHTML = `<option value="">–</option>${l.compartments.map((c) => `<option>${esc(c)}</option>`).join('')}`;
    });
    return () => ({ location: loc.value || null, compartment: comp.value || null });
  }

  _detail(uid) {
    const item = (this._state?.pantry || []).find((x) => x.uid === uid);
    if (!item) return;
    const pic = item.image ? `<img src="${esc(this._img(item.image))}" alt="">` : esc(emojiFor(item.name));
    const status = ['ok', 'low', 'empty', 'ordered'];
    this.sheet(`<div class="detail-head"><div class="pic">${pic}</div><h3>${esc(item.name)}</h3></div>
      <div class="field">${esc(this.t('qty'))}<div class="stepper"><button data-q="-1">−</button><b id="d-qty">${esc(item.qty ?? 1)}</b><button data-q="1">+</button></div></div>
      <div class="chips">${status.map((s) => `<button class="chip${(item.status || 'ok') === s ? ' on' : ''}" data-s="${s}">${esc(this.t(`status_${s}`))}</button>`).join('')}</div>
      ${this._placeFields(item.location, item.compartment)}
      <div class="row"><button class="btn primary" id="d-save">${esc(this.t('save'))}</button>
        <button class="btn" id="d-order">🛒 ${esc(this.t('reorder'))}</button><button class="btn danger" id="d-del">🗑️ ${esc(this.t('remove'))}</button></div>`, (root) => {
      let qty = item.qty ?? 1; let st = item.status || 'ok';
      const place = this._wirePlace(root);
      root.addEventListener('click', async (e) => {
        const q = e.target.closest('[data-q]'); const s = e.target.closest('[data-s]');
        if (q) { qty = Math.max(0, qty + Number(q.dataset.q)); root.querySelector('#d-qty').textContent = qty; if (qty === 0) st = 'empty'; }
        if (s) { st = s.dataset.s; root.querySelectorAll('[data-s]').forEach((b) => b.classList.toggle('on', b === s)); }
        if (e.target.closest('#d-save')) {
          await this.run(this._hub.call('pantry/update', { uid, qty, status: st, ...place() })).catch(() => {});
          this.closeSheet();
        }
        if (e.target.closest('#d-order')) {
          this.closeSheet();
          await this.run(this._hub.call('pantry/reorder', { uid }), this.t('added', { name: item.name })).catch(() => {});
        }
        if (e.target.closest('#d-del')) {
          this.closeSheet();
          const res = await this.run(this._hub.call('pantry/remove', { uid })).catch(() => null);
          if (res) this.toast(this.t('removed', { name: item.name }), { action: () => this._hub.call('pantry/restore', { item: res.item }), actionLabel: this.t('undo') });
        }
      });
    });
  }

  _addSheet() {
    const locations = this._state?.locations || [];
    const loc = this._room || this._locations()[0]?.name || locations[0]?.name || '';
    this.sheet(`<h3>${esc(this.t('add_title'))}</h3>
      <label class="field">${esc(this.t('name'))}<input id="a-name" autocomplete="off" enterkeyhint="search"></label>
      <div class="sugg" id="a-sugg"></div>
      ${this._placeFields(loc, '')}
      <div class="field">${esc(this.t('qty'))}<div class="stepper"><button data-q="-1">−</button><b id="a-qty">1</b><button data-q="1">+</button></div></div>
      <div class="row"><button class="btn primary" id="a-save">${esc(this.t('save'))}</button></div>`, (root) => {
      const input = root.querySelector('#a-name'); const sugg = root.querySelector('#a-sugg');
      let qty = 1; let picked = null; let timer = null; let products = [];
      const place = this._wirePlace(root);
      setTimeout(() => input.focus(), 50);
      input.addEventListener('input', () => {
        picked = null;
        clearTimeout(timer);
        const term = input.value.trim();
        if (term.length < 3) { sugg.innerHTML = ''; return; }
        timer = setTimeout(async () => {
          products = await this._hub.search(term, 6).catch(() => []);
          if (input.value.trim() !== term) return;
          sugg.innerHTML = products.map((p, i) => `<button data-p="${i}">${p.image ? `<img src="${esc(p.image)}" alt="">` : '🛍️'}<span>${esc(p.name)}<small>${esc(p.unit || '')} ${esc(this.money(p.price))}</small></span></button>`).join('');
        }, 450);
      });
      root.addEventListener('click', async (e) => {
        const p = e.target.closest('[data-p]'); const q = e.target.closest('[data-q]');
        if (p) { picked = products[+p.dataset.p]; sugg.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b === p)); }
        if (q) { qty = Math.max(1, qty + Number(q.dataset.q)); root.querySelector('#a-qty').textContent = qty; }
        if (e.target.closest('#a-save')) {
          const name = input.value.trim();
          if (!name && !picked) { input.focus(); return; }
          const values = picked ? { name: picked.name, product_id: picked.id, image: picked.image } : { name };
          await this.run(this._hub.call('pantry/add', { ...values, qty, ...place() })).catch(() => {});
          this.closeSheet();
        }
      });
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter') root.querySelector('#a-save').click(); });
    });
  }

  _scanSheet() {
    const loc = this._room || this._locations()[0]?.name || '';
    this.sheet(`<h3>📷 ${esc(this.t('scan_title'))}</h3><p class="muted">${esc(this.t('scan_hint'))}</p>
      ${this._placeFields(loc, '')}
      <label class="check"><input type="checkbox" id="s-replace"> ${esc(this.t('scan_replace'))}</label>
      <div class="row"><label class="btn primary">📷 ${esc(this.t('photo'))}<input type="file" id="s-file" accept="image/*" capture="environment" hidden></label></div>`, (root) => {
      const place = this._wirePlace(root);
      root.querySelector('#s-file').addEventListener('change', async (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const where = place(); const replace = root.querySelector('#s-replace').checked;
        this.closeSheet();
        this.toast(this.t('scanning'));
        try {
          const resp = await this._hass.fetchWithAuth('/api/picnic_market/photo', { method: 'POST', body: await shrinkPhoto(file) });
          if (!resp.ok) throw new Error((await resp.json().catch(() => ({}))).message || resp.statusText);
          const photo = await resp.json();
          const result = await this._hass.callWS({
            type: 'call_service', domain: 'picnic_market', service: 'pantry_scan', return_response: true,
            service_data: { photo: { media_content_id: photo.media_content_id, media_content_type: photo.media_content_type }, replace,
              ...(where.location ? { location: where.location } : {}), ...(where.compartment ? { compartment: where.compartment } : {}) },
          });
          this.toast(this.t('scan_done', { n: (result?.response?.found || []).length }));
        } catch (err) {
          this.toast(this.t('failed', { error: err?.message || err }), { error: true });
        }
      });
    });
  }
}
