// Pantry: a tap opens the editor, a long press moves the item, a swipe adjusts stock.
import { showStores, STOCK_CSS } from './stock-room.js';
import { emojiFor } from './departments.js';
import { DragController } from './drag.js';
import { PicnicBaseCard, esc, signedPath } from './shared.js';
import { configuredCamera, scanSheet, SCAN_CSS } from './pantry-scan.js';
import { INTERIOR_CSS } from './pantry-interior.js';
import { BASE_CSS } from './styles.js';
import { PANTRY_CSS } from './pantry-styles.js';
import { allPlaces, drawPantry, icon, picture, today } from './pantry-view.js';

export class PicnicPantryCard extends PicnicBaseCard {
  static defaults() { return { title: '', location: '', locations: [], height: '', camera_entity: '', animations: true, wish_mode: false }; }
  static getConfigElement() { return document.createElement('picnic-pantry-card-editor'); }
  static getStubConfig() { return {}; }
  getCardSize() { return 10; }
  getGridOptions() { return { columns: 'full', rows: 'auto', min_rows: 6 }; }

  setConfig(config) {
    const changed = this._box && (config?.entry_id || '') !== (this._config.entry_id || '');
    if (changed || (this._box && (!!config?.wish_mode !== !!this._config.wish_mode
      || configuredCamera(config) !== configuredCamera(this._config) || this._cancelScan))) {
      this._scope = Symbol();
      this._drag.cancel();
      this.closeSheet();
      this.shadowRoot.getElementById('toast').hidden = true;
    }
    if (changed) {
      this._hub?.detach(this);
      this._hub = this._state = this._room = null;
      this._lowOnly = this._dueOnly = this._missing = false;
      this.shadowRoot.getElementById('filters').replaceChildren();
      this.shadowRoot.getElementById('body').replaceChildren();
      this.shadowRoot.getElementById('scan').hidden = true;
      this.shadowRoot.querySelector('#cart .n').textContent = '–';
      this.shadowRoot.querySelector('#cart .sum').textContent = '';
    }
    super.setConfig(config);
    if (changed) this.hass = this._hass;
  }

  connectedCallback() {
    super.connectedCallback();
    this._resize = this._resize || (() => {
      if (!this._resizeFrame) this._resizeFrame = requestAnimationFrame(() => {
        this._resizeFrame = 0;
        if (!this._box?.classList.contains('panel') || !this.isConnected) return;
        const vv = window.visualViewport;
        if (vv?.scale > 1) return;
        const top = Math.max(0, this._box.getBoundingClientRect().top - (vv?.offsetTop || 0));
        const height = vv?.height || innerHeight;
        // A card far down a scrolling dashboard still needs a useful height.
        const room = !this._config.height && top > height * .45 ? height : height - top;
        this._box.style.setProperty('--room', Math.floor(room) + 'px');
      });
    });
    if (window.ResizeObserver) {
      this._panelObserver = new ResizeObserver(this._resize);
      this._panelObserver.observe(this);
      if (this.parentElement) this._panelObserver.observe(this.parentElement, { box: 'border-box' });
    }
    this._resize();
    window.addEventListener('resize', this._resize, { passive: true });
    window.visualViewport?.addEventListener('resize', this._resize);
    window.visualViewport?.addEventListener('scroll', this._resize);
    const updateDay = () => {
      if (this._state && this._today !== today(this._hass)) this._draw();
    };
    updateDay();
    this._dateTimer = setInterval(updateDay, 60000);
  }

  disconnectedCallback() {
    clearInterval(this._dateTimer);
    this._panelObserver?.disconnect();
    window.removeEventListener('resize', this._resize);
    window.visualViewport?.removeEventListener('resize', this._resize);
    window.visualViewport?.removeEventListener('scroll', this._resize);
    if (this._resizeFrame) { cancelAnimationFrame(this._resizeFrame); this._resizeFrame = 0; }
    if (this._cancelScan) this.closeSheet();
    this._drag?.cancel();
    super.disconnectedCallback();
  }

  _build() {
    this.shadowRoot.innerHTML = `<style>${BASE_CSS}${PANTRY_CSS}${INTERIOR_CSS}${SCAN_CSS}${STOCK_CSS}</style>
      <ha-card><div class="box" id="box">
        <div class="head">${icon('fridge')}<span class="title" id="title"></span>
          <button class="iconbtn" id="home">${icon('cube')}</button>
          <button class="iconbtn" id="scan" hidden>${icon('camera')}</button><button class="iconbtn" id="add">${icon('add')}</button></div>
        <div class="filters" id="filters"></div>
        <div class="body" id="body"></div>
        <div class="dock">
          <button class="bin" id="bin">${icon('bin')}<span id="binlabel"></span></button>
          <button class="help" id="help">${icon('info')}<span></span></button>
          <button class="cartbtn" id="cart">${icon('cart')}<b class="n">–</b><small class="sum"></small></button>
        </div>
        <div class="toast" id="toast" role="status" hidden></div>
        <div class="sheet" id="sheet" hidden></div>
      </div></ha-card>`;
    const $ = (id) => this.shadowRoot.getElementById(id);
    this._box = $('box');
    this._room = null;
    this._lowOnly = this._dueOnly = false;
    this._busy = new Set();
    $('home').onclick = () => showStores(this, { select: true });
    $('cart').addEventListener('click', () => this.showCart());
    $('add').addEventListener('click', () => this._addSheet());
    $('scan').addEventListener('click', () => scanSheet(this, this._room || this._locations()[0]?.name || ''));
    $('body').addEventListener('click', (e) => {
      const area = e.target.closest('[data-scan-place]')?.closest('.comp');
      if (area) scanSheet(this, area.dataset.loc, area.dataset.comp);
    });
    $('bin').addEventListener('click', () => this.toast(this.t('bin_hint')));
    $('help').addEventListener('click', () => this.sheet(`<h3>${esc(this.t('how_to'))}</h3>
      <p>${esc(this.t(this._config.wish_mode ? 'pantry_wish_hint' : 'drag_hint'))}</p>
      <p>${esc(this.t('date_hint'))}</p>`));
    $('filters').addEventListener('click', (e) => {
      const room = e.target.closest('[data-room]');
      if (room) { this._room = room.dataset.room || null; this._lowOnly = this._dueOnly = false; }
      else if (e.target.closest('[data-low]')) { this._lowOnly = !this._lowOnly; this._dueOnly = false; }
      else if (e.target.closest('[data-due]')) { this._dueOnly = !this._dueOnly; this._lowOnly = false; }
      else return;
      $('body').scrollTop = 0;
      this._draw();
    });
    this.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !$('sheet').hidden) { e.stopPropagation(); this.closeSheet(); }
    });
    this.shadowRoot.addEventListener('error', (e) => {
      if (e.target.matches?.('.pic img')) e.target.remove();
    }, true);

    // Touch generates a native click *after* pointerup. Opening a sheet on pointerup would
    // send that click to its newly drawn controls, including the reorder button.
    this._box.addEventListener('pointerdown', (e) => {
      this._fromItem = !!e.target.closest('.it');
      this._tap = null;
    }, true);
    this._box.addEventListener('click', (e) => {
      const trigger = e.target.closest('.it');
      if (e.detail && this._fromItem && (!trigger || trigger.dataset.uid !== this._tap)) {
        e.preventDefault();
        e.stopPropagation();
      } else if (trigger && !this._busy.has(trigger.dataset.uid)) {
        this._detail(trigger.dataset.uid);
      }
      this._fromItem = false;
    }, true);
    this._drag = new DragController(this._box, {
      items: '.it',
      item: (el) => !this._busy.has(el.dataset.uid) && this._state?.pantry?.find((x) => x.uid === el.dataset.uid),
      visual: (it) => ({ image: it.image && this._img(it.image), emoji: emojiFor(it.name) }),
      targets: () => [
        { el: $('bin'), id: 'bin', margin: 0 },
        { el: $('cart'), id: 'cart', margin: 0 },
        ...[...this.shadowRoot.querySelectorAll('.comp')].map((el) => ({ el, id: 'comp', loc: el.dataset.loc, comp: el.dataset.comp, margin: 0 })),
      ],
      onTap: (it) => { this._tap = it.uid; },
      onDrop: (it, el, target) => this._drop(it, el, target),
      onSwipe: (it, el, dir) => this._swipe(it, el, dir),
    });
    for (const event of ['pointerup', 'pointercancel']) this._box.addEventListener(event, () => {
      if (this._redrawAfterDrag) requestAnimationFrame(() => { if (this._redrawAfterDrag) this._draw(); });
    });
  }

  _render() {
    if (!this._box || !this._hass) return;
    const $ = (id) => this.shadowRoot.getElementById(id);
    this._box.style.height = this._config.height || 'clamp(520px, 85dvh, 880px)';
    this._box.classList.toggle('panel', !this._config.height || /(?:^|[^\d.])100(?:\.0+)?[dls]?vh\b/i.test(this._config.height));
    this._box.classList.toggle('motion', this._config.animations !== false);
    this._resize?.();
    this._box.classList.toggle('wish', !!this._config.wish_mode);
    $('title').textContent = this._config.title || this.t('pantry');
    $('binlabel').textContent = this.t('bin');
    $('help').querySelector('span').textContent = this.t('how_to');
    for (const [id, key] of Object.entries({ bin: 'bin', help: 'how_to', add: 'add_item', scan: 'scan_title', home: 'stock_map', cart: 'cart' })) {
      $(id).title = this.t(key);
      $(id).setAttribute('aria-label', this.t(key));
    }
    if (this._missing) { $('body').innerHTML = `<div class="notice">${esc(this.t('setup_missing'))}</div>`; return; }
    this._draw();
  }

  _stateChanged(prev, state) {
    const cart = state.cart || {};
    const button = this.shadowRoot.getElementById('cart');
    button.querySelector('.n').textContent = cart.count ?? '–';
    button.querySelector('.sum').textContent = this.money(cart.total);
    if (!prev || prev.pantry !== state.pantry || prev.locations !== state.locations || prev.can_scan !== state.can_scan) this._draw();
  }

  _draw() {
    if (!this._box || !this._state || !this._hass) return;
    if (this._drag?.down) { this._redrawAfterDrag = true; return; }
    this._redrawAfterDrag = false;
    if (this._cancelScan && !this._state.can_scan && this.shadowRoot.getElementById('f-loc')) this.closeSheet();
    this.shadowRoot.getElementById('scan').hidden = !this._state.can_scan && !configuredCamera(this._config);
    drawPantry(this);
  }

  _locations() {
    const st = this._state || {};
    const known = allPlaces(st);
    const wanted = [...(this._config.locations || []), ...(this._config.location ? [this._config.location] : [])];
    return wanted.length ? known.filter((l) => wanted.includes(l.name)) : known;
  }

  _img(src) {
    if (!src.startsWith('media:')) return src;
    return signedPath(this._hass, src.slice(6), () => this._draw());
  }

  sheet(html, onReady) {
    if (this._cancelScan) this.closeSheet();
    this._origin = this.shadowRoot.activeElement;
    super.sheet(html, onReady);
    const panel = this.shadowRoot.querySelector('.sheet-in');
    panel.setAttribute('aria-modal', 'true');
    panel.setAttribute('aria-label', panel.querySelector('h3')?.textContent || this.t('pantry'));
    this.shadowRoot.querySelectorAll('.head,.filters,.body,.dock').forEach((el) => { el.inert = true; });
    panel.querySelector('.sheet-x').focus({ preventScroll: true });
  }

  closeSheet() {
    this._cancelScan?.();
    this._cancelScan = null;
    super.closeSheet();
    this.shadowRoot.querySelectorAll('.head,.filters,.body,.dock').forEach((el) => { el.inert = false; });
    const uid = this._origin?.dataset?.uid;
    const origin = uid ? [...this.shadowRoot.querySelectorAll('.it')].find((el) => el.dataset.uid === uid) : this._origin;
    origin?.focus({ preventScroll: true });
    this._origin = null;
  }

  // Serialise writes for one item. A rejected edit keeps the form and all input open.
  async _write(key, el, action) {
    if (this._busy.has(key)) return;
    this._busy.add(key);
    el.classList.add('busy');
    el.setAttribute('aria-busy', 'true');
    try {
      await action();
      if (el.isConnected && el.classList.contains('sheet-in')) this.closeSheet();
    } catch { /* run() already displays the error */ }
    finally {
      this._busy.delete(key);
      el.classList.remove('busy');
      el.removeAttribute('aria-busy');
    }
  }

  _undo(message, command, data) {
    const scope = this._scope;
    this.toast(message, { actionLabel: this.t('undo'), action: () => {
      if (scope !== this._scope) return;
      this.run(this._hub.call(command, data)).catch(() => {});
    } });
  }

  async _remove(item) {
    const scope = this._scope;
    const res = await this.run(this._hub.call('pantry/remove', { uid: item.uid }));
    if (scope !== this._scope) return;
    this._undo(this.t('removed', { name: item.name }), 'pantry/restore', { item: res.item });
  }

  async _order(item, consume = false) {
    if (this._config.wish_mode) {
      await this.run(this._hub.call('wish/add', { name: item.name, product_id: item.product_id || null, image: item.image || null }),
        this.t('wished', { name: item.name }));
      return;
    }
    const scope = this._scope;
    if (!await this.confirmExtra(item, consume ? item.uid : null) || scope !== this._scope) return;
    const result = await this.run(this._hub.call('pantry/reorder', { uid: item.uid, ...(consume ? { consume: true } : {}) }));
    if (scope !== this._scope) return;
    const message = this.t('added', { name: item.name });
    if (result.undo_token) this._undo(message, 'pantry/undo_reorder', { token: result.undo_token });
    else this.toast(message);
    const cart = this.shadowRoot.getElementById('cart');
    cart.classList.remove('bounce'); void cart.offsetWidth; cart.classList.add('bounce');
  }

  _drop(item, el, target) {
    return this._write(item.uid, el, async () => {
      if (target.id === 'bin') return this._remove(item);
      if (target.id === 'cart') return this._order(item);
      if (target.loc === (item.location || '') && target.comp === (item.compartment || '')) return;
      await this.run(this._hub.call('pantry/update', { uid: item.uid, location: target.loc || null, compartment: target.comp || null }),
        this.t('moved', { name: item.name, place: [target.loc, target.comp].filter(Boolean).join(' · ') || this.t('unsorted') }));
    });
  }

  _swipe(item, el, dir) {
    return this._write(item.uid, el, async () => {
      if (dir === 'left') return this._order(item, true);
      const scope = this._scope;
      const before = { uid: item.uid, qty: item.qty ?? 1, status: item.status || 'ok' };
      if (!before.qty || before.status === 'empty') return;
      const qty = before.qty - 1;
      await this.run(this._hub.call('pantry/update', { uid: item.uid, qty, ...(qty === 0 ? { status: 'empty' } : {}) }));
      if (scope !== this._scope) return;
      this._undo(qty ? this.t('one_less', { name: item.name, n: qty }) : this.t('used_up', { name: item.name }),
        'pantry/update', before);
    });
  }

  _placeFields(selLoc, selComp, empty = '–') {
    const locations = [...(this._state?.locations || [])];
    // Preserve legacy locations and compartments when changing just a quantity.
    if (selLoc && !locations.some((l) => l.name === selLoc)) locations.push({ name: selLoc, compartments: [] });
    const comps = [...((locations.find((l) => l.name === selLoc) || locations[0])?.compartments || [])];
    if (selComp && !comps.includes(selComp)) comps.push(selComp);
    return `<div class="two">
      <label class="field">${esc(this.t('place'))}<select id="f-loc">${locations.map((l) => `<option${l.name === selLoc ? ' selected' : ''}>${esc(l.name)}</option>`).join('')}</select></label>
      <label class="field">${esc(this.t('compartment'))}<select id="f-comp"><option value="">${esc(empty)}</option>${comps.map((c) => `<option${c === selComp ? ' selected' : ''}>${esc(c)}</option>`).join('')}</select></label></div>`;
  }

  _wirePlace(root, empty = '–') {
    const loc = root.querySelector('#f-loc'); const comp = root.querySelector('#f-comp');
    loc.addEventListener('change', () => {
      const l = (this._state?.locations || []).find((x) => x.name === loc.value) || { compartments: [] };
      comp.innerHTML = `<option value="">${esc(empty)}</option>${l.compartments.map((c) => `<option>${esc(c)}</option>`).join('')}`;
    });
    return () => ({ location: loc.value || null, compartment: comp.value || null });
  }

  _dateField(day = '') {
    return `<label class="field">${esc(this.t('best_before'))}<input type="date" id="f-date" value="${esc(day)}"></label>`;
  }

  _stepper(prefix, qty) {
    return `<div class="amount">${esc(this.t('qty'))}<div class="stepper">
      <button data-q="-1" aria-label="${esc(this.t('less'))}">−</button><b id="${prefix}-qty">${esc(qty)}</b>
      <button data-q="1" aria-label="${esc(this.t('more'))}">+</button></div></div>`;
  }

  _detail(uid) {
    const item = this._state?.pantry?.find((x) => x.uid === uid);
    if (!item) return;
    let qty = item.status === 'empty' ? 0 : item.qty ?? 1;
    let st = !qty && item.status !== 'ordered' ? 'empty' : item.status || 'ok';
    const statuses = ['ok', 'low', 'empty', 'ordered'];
    this.sheet(`<div class="detail-head"><div class="pic">${picture(this, item)}</div><h3>${esc(item.name)}</h3></div>
      ${this._stepper('d', qty)}
      <div class="chips">${statuses.map((s) => `<button class="chip" data-s="${s}">${esc(this.t('status_' + s))}</button>`).join('')}</div>
      ${this._placeFields(item.location, item.compartment)}${this._dateField(item.best_before)}
      <div class="row"><button class="btn primary" id="d-save">${esc(this.t('save'))}</button>
        <button class="btn" id="d-order">${esc(this.t(this._config.wish_mode ? 'wish_send' : 'reorder'))}</button>
        <button class="btn danger" id="d-del">${esc(this.t('remove'))}</button></div>`, (root) => {
      const place = this._wirePlace(root);
      const sync = () => {
        root.querySelector('#d-qty').textContent = qty;
        root.querySelectorAll('[data-s]').forEach((b) => {
          b.classList.toggle('on', b.dataset.s === st);
          b.setAttribute('aria-pressed', b.dataset.s === st);
        });
      };
      sync();
      root.addEventListener('click', (e) => {
        const q = e.target.closest('[data-q]'); const s = e.target.closest('[data-s]');
        if (q) {
          qty = Math.min(999, Math.max(0, qty + Number(q.dataset.q)));
          if (qty === 0) st = 'empty';
          else if (st === 'empty' || (st === 'ordered' && q.dataset.q === '1')) st = 'ok';
          sync();
        }
        if (s) {
          st = s.dataset.s;
          if (st === 'empty') qty = 0;
          else if (!qty && st !== 'ordered') qty = 1;
          sync();
        }
        if (e.target.closest('#d-save, #d-del, #d-order')) {
          const latest = this._state?.pantry?.find((x) => x.uid === uid);
          if (!latest || ['qty', 'status', 'compartment', 'location', 'best_before', 'product_id', 'name'].some((k) => latest[k] !== item[k])) {
            this.toast(this.t('pantry_changed'), { error: true });
            return;
          }
        }
        if (e.target.closest('#d-save')) {
          const field = root.querySelector('#f-date');
          if (!field.reportValidity()) return;
          const values = { uid, qty, status: st, best_before: field.value || null, ...place() };
          this._write(uid, root, () => this.run(this._hub.call('pantry/update', values)));
        }
        if (e.target.closest('#d-order')) this._write(uid, root, () => this._order(item));
        if (e.target.closest('#d-del')) this._write(uid, root, () => this._remove(item));
      });
    });
  }

  _addSheet() {
    const loc = this._room || this._locations()[0]?.name || '';
    this.sheet(`<h3>${esc(this.t('add_title'))}</h3>
      <label class="field">${esc(this.t('name'))}<input id="a-name" autocomplete="off" enterkeyhint="search"></label>
      <div class="sugg" id="a-sugg"></div>
      ${this._placeFields(loc, '')}${this._stepper('a', 1)}${this._dateField()}
      <div class="row"><button class="btn primary" id="a-save">${esc(this.t('save'))}</button></div>`, (root) => {
      const input = root.querySelector('#a-name'); const sugg = root.querySelector('#a-sugg');
      let qty = 1; let picked = null; let timer = null; let products = [];
      const place = this._wirePlace(root);
      setTimeout(() => input.focus(), 50);
      input.addEventListener('input', () => {
        picked = null;
        clearTimeout(timer);
        const term = input.value.trim();
        sugg.innerHTML = '';
        if (term.length < 3) return;
        timer = setTimeout(async () => {
          if (!root.isConnected) return;
          const hits = await this._hub.search(term, 6).catch(() => []);
          if (!root.isConnected || input.value.trim() !== term || picked) return;
          products = hits;
          sugg.innerHTML = products.map((p, i) => `<button data-p="${i}">${p.image ? `<img src="${esc(p.image)}" alt="">` : '🛍️'}<span>${esc(p.name)}<small>${esc(p.unit || '')} ${esc(this.money(p.price))}</small></span></button>`).join('');
        }, 450);
      });
      root.addEventListener('click', (e) => {
        const p = e.target.closest('[data-p]'); const q = e.target.closest('[data-q]');
        if (p) { picked = products[+p.dataset.p]; input.value = picked.name; sugg.innerHTML = ''; }
        if (q) { qty = Math.min(999, Math.max(1, qty + Number(q.dataset.q))); root.querySelector('#a-qty').textContent = qty; }
        if (e.target.closest('#a-save')) {
          const name = input.value.trim();
          if (!name && !picked) { input.focus(); return; }
          const date = root.querySelector('#f-date');
          if (!date.reportValidity()) return;
          const values = picked ? { name: picked.name, product_id: picked.id, image: picked.image } : { name };
          this._write('add', root, () => this.run(this._hub.call('pantry/add', { ...values, qty, best_before: date.value || null, ...place() })));
        }
      });
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) root.querySelector('#a-save').click(); });
    });
  }
}
