// Shared helpers for all Picnic Market cards: escaping, money, translations and the
// one websocket subscription that every card on the page shares.
import { duplicate } from './restock.js';
import { stockFor } from './stock-index.js';
import { STRINGS } from './i18n.js';
import { ORIGIN, VERSION } from './version.js';

export const DOMAIN = 'picnic_market';

export const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export const lang = (hass) => {
  const l = String((hass && (hass.locale?.language || hass.language)) || 'en').slice(0, 2);
  return STRINGS[l] ? l : 'en';
};

/** Translate a key; `{x}` placeholders are filled from `vars`. */
export const t = (hass, key, vars = {}) => {
  const table = STRINGS[lang(hass)] || STRINGS.en;
  const single = vars.n === 1 ? table[key + '_one'] : undefined;
  const text = single ?? table[key] ?? STRINGS.en[key] ?? key;
  return text.replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? ''));
};

export const money = (hass, value) => {
  if (value == null || value === '' || isNaN(value)) return '';
  try {
    return new Intl.NumberFormat(hass?.locale?.language || 'de', { style: 'currency', currency: 'EUR' }).format(Number(value));
  } catch (e) {
    return Number(value).toFixed(2).replace('.', ',') + ' €';
  }
};

export const vibrate = (pattern) => {
  try { if (navigator.vibrate) navigator.vibrate(pattern); } catch (e) { /* not allowed */ }
};

// ---------------------------------------------------------------- browser storage
const readJSON = (key) => {
  try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { return null; }
};
const writeJSON = (key, value) => {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* blocked or full */ }
};

/** Pantry update item by item: replace or add `upsert`, drop `remove`, optional new `order`. */
export const applyPatch = (items, patch) => {
  const byUid = new Map(items.map((i) => [i.uid, i]));
  (patch.remove || []).forEach((uid) => byUid.delete(uid));
  const added = [];
  (patch.upsert || []).forEach((i) => { if (!byUid.has(i.uid)) added.push(i.uid); byUid.set(i.uid, i); });
  const order = patch.order || [...items.map((i) => i.uid).filter((uid) => byUid.has(uid)), ...added];
  return order.map((uid) => byUid.get(uid)).filter(Boolean);
};

// Signed links for photos in the local media folder, shared by all cards and kept for a few
// days: the same photo then has the same address and comes from the browser cache. A changed
// photo is a new file (new name), so it gets a new link and is loaded fresh.
const SIGN_SECONDS = 7 * 86400;
const SIGN_REUSE_MS = 5 * 86400e3;
const SIGNED_KEY = 'picnic-market:signed';
let signed = null;
const signing = new Map();
export const signedPath = (hass, path, onReady) => {
  if (!signed) {
    signed = readJSON(SIGNED_KEY) || {};
    const now = Date.now();
    Object.keys(signed).forEach((p) => { if (!(now - signed[p].t < SIGN_REUSE_MS)) delete signed[p]; });
  }
  const hit = signed[path];
  if (hit) return hit.url;
  if (!signing.has(path)) {
    signing.set(path, hass.callWS({ type: 'auth/sign_path', path, expires: SIGN_SECONDS }).then((r) => {
      signed[path] = { url: r.path, t: Date.now() };
      writeJSON(SIGNED_KEY, signed);
      return r.path;
    }).finally(() => signing.delete(path)));
  }
  signing.get(path).then(() => onReady && onReady(), () => {});
  return '';
};

// ---------------------------------------------------------------- shared connection
// One subscription per page, no matter how many cards are open.
const hubs = new Map();

class Hub {
  constructor(entryId) {
    this.entryId = entryId;
    this.cards = new Set();
    this.searchCache = new Map();
    this._unsub = null;
    this._detachTimer = null;
    this._delta = true;
    // Last known state from the previous visit: cards show it at once (also offline), the
    // subscription then sends only what changed since.
    this._storeKey = `picnic-market:state:${entryId || ''}`;
    const saved = readJSON(this._storeKey);
    this.state = saved && saved.state && saved.hashes ? saved.state : null;
    this._hashes = this.state ? saved.hashes : null;
  }

  attach(card, hass) {
    clearTimeout(this._detachTimer);
    this._detachTimer = null;
    this.hass = hass;
    this.cards.add(card);
    if (this.state) card.picnicState(this.state);
    this._connect();
  }

  detach(card) {
    this.cards.delete(card);
    if (!this.cards.size && this._unsub && this._detachTimer === null) {
      // Reuse the live subscription across quick dashboard changes. Never overwrite a newer one.
      this._detachTimer = setTimeout(() => {
        this._detachTimer = null;
        if (this.cards.size || !this._unsub) return;
        const unsub = this._unsub;
        this._unsub = null;
        unsub.then((stop) => stop()).catch(() => {});
      }, 5000);
    }
  }

  _connect() {
    if (!this.cards.size || this._unsub || !this.hass?.connection) return;
    const msg = { type: `${DOMAIN}/subscribe` };
    if (this.entryId) msg.entry_id = this.entryId;
    if (this._delta) {
      msg.delta = true;
      if (this._hashes) msg.known = this._hashes;
    }
    const unsub = this.hass.connection.subscribeMessage((update) => this._receive(update), msg);
    this._unsub = unsub;
    unsub.catch((err) => {
      if (this._unsub !== unsub) return;
      this._unsub = null;
      // Integration not restarted after an update: it does not know `delta` yet.
      if (this._delta && /invalid_format|extra keys/i.test(`${err?.code} ${err?.message}`)) {
        this._delta = false;
        this._connect();
        return;
      }
      this.cards.forEach((c) => c.picnicError && c.picnicError(err));
    });
  }

  /** Full snapshot (older integration) or an update with only the changed parts. */
  _receive(update) {
    let state;
    if (!update.hashes) {
      state = update;
    } else {
      const { hashes, pantry_patch: patch, ...parts } = update;
      state = { ...(this.state || {}), ...parts };
      if (patch) state.pantry = applyPatch(this.state?.pantry || [], patch);
      this._hashes = hashes;
    }
    this.state = state;
    this.cards.forEach((c) => c.picnicState(state));
    if (update.hashes) this._save();
  }

  _save() {
    clearTimeout(this._saveTimer);
    this._saveTimer = setTimeout(() => writeJSON(this._storeKey, { state: this.state, hashes: this._hashes }), 1000);
  }

  call(type, data = {}) {
    const msg = { type: `${DOMAIN}/${type}`, ...data };
    if (this.entryId) msg.entry_id = this.entryId;
    return this.hass.callWS(msg);
  }

  /** Search with a short-lived cache (memory + localStorage, 6 h) so shelves fill instantly. */
  async search(term, limit = 12) {
    const key = `${term.toLowerCase()}|${limit}`;
    const mem = this.searchCache.get(key);
    if (mem && Date.now() - mem.t < 6 * 3600e3) return mem.p;
    try {
      const stored = JSON.parse(localStorage.getItem(`picnic-market:${key}`) || 'null');
      if (stored && Date.now() - stored.t < 6 * 3600e3) { this.searchCache.set(key, stored); return stored.p; }
    } catch (e) { /* storage blocked */ }
    const result = await queue(() => this.call('search', { term, limit }));
    const entry = { t: Date.now(), p: result.products || [] };
    this.searchCache.set(key, entry);
    try { localStorage.setItem(`picnic-market:${key}`, JSON.stringify(entry)); } catch (e) { /* full */ }
    return entry.p;
  }
}

export const hub = (entryId) => {
  const key = entryId || '';
  if (!hubs.has(key)) hubs.set(key, new Hub(entryId));
  return hubs.get(key);
};

// At most two Picnic searches at a time – Picnic is a shop, not a CDN.
const waiting = [];
let running = 0;
const queue = (fn) => new Promise((resolve, reject) => { waiting.push({ fn, resolve, reject }); pump(); });
const pump = () => {
  while (running < 2 && waiting.length) {
    const job = waiting.shift();
    running++;
    Promise.resolve().then(job.fn).then(job.resolve, job.reject).finally(() => { running--; pump(); });
  }
};

// ---------------------------------------------------------------- error reports
// What goes wrong in a card is handed to Home Assistant, so it can be traced afterwards instead of
// vanishing with the page. Field names follow the house-wide log format "p1" (quelle, stufe, text,
// version, zeit, geraet, details, kennung), so a central log service can take the reports as they are.
const reported = new Map();
let reports = 0;
const fingerprint = (text) => {
  let h = 5381;
  for (let i = 0; i < text.length; i++) h = ((h << 5) + h + text.charCodeAt(i)) >>> 0;
  return h.toString(16).padStart(8, '0');
};
const randomId = () => {
  try { return crypto.randomUUID(); } catch (e) { return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`; }
};
const device = () => {
  const ua = navigator.userAgent || '';
  const kind = /iPhone|iPad|iPod/.test(ua) ? 'iOS' : /Android/.test(ua) ? 'Android' : /Windows/.test(ua) ? 'Windows' : /Mac OS/.test(ua) ? 'Mac' : /Linux/.test(ua) ? 'Linux' : '?';
  return `${kind}${/Home ?Assistant/i.test(ua) ? ' HA-App' : ''} ${window.innerWidth}x${window.innerHeight}@${window.devicePixelRatio || 1}`;
};
// Nothing secret belongs in a report: tokens and long keys in texts are blanked.
const clean = (value) => JSON.parse(JSON.stringify(value ?? {}, (k, v) => (/token|passw|secret|auth|cookie/i.test(k) ? '***'
  : typeof v === 'string' ? v.replace(/(access_token|authSig|token|password)=[^&\s"']+/gi, '$1=***').replace(/eyJ[\w-]{10,}\.[\w-]{10,}\.[\w-]+/g, '***') : v)));
/** The same problem is reported at most once a minute and 30 reports a page – a loop must not flood the log. */
export const report = (quelle, stufe, text, details = {}, art = 'fehler') => {
  try {
    text = clean({ t: String(text || '').slice(0, 300) }).t;
    const muster = fingerprint(`${quelle}|${text.replace(/\d+/g, '#')}`);
    const now = Date.now();
    if (now - (reported.get(muster) || 0) < 60e3 || reports >= 30) return;
    reported.set(muster, now); reports++;
    const target = [...hubs.values()].find((h) => h.hass);
    if (!target) return;
    let more = clean({ ...details, muster, ua: (navigator.userAgent || '').slice(0, 160), mem: navigator.deviceMemory || null });
    if (JSON.stringify(more).length > 8000) more = { muster, cut: JSON.stringify(more).slice(0, 7000) };
    target.call('client/log', { info: { vertrag: 'p1', kennung: randomId(), art, stufe, quelle: `picnic_market/${quelle}`, text, version: VERSION,
      zeit: new Date().toISOString(), geraet: device(), details: more } }).catch(() => {});
  } catch (e) { /* reporting must never break a card */ }
};
const OURS = /picnic-market/;
if (!window.__picnicMarketReports) {
  window.__picnicMarketReports = true;
  window.addEventListener('error', (e) => {
    const stack = String(e.error?.stack || '');
    if (!OURS.test(e.filename || '') && !OURS.test(stack)) return;
    report('karte', 'fehler', e.message || String(e.error), { where: `${(e.filename || '').split('/').pop().split('?')[0]}:${e.lineno}:${e.colno}`, stack: stack.slice(0, 600) });
  });
  window.addEventListener('unhandledrejection', (e) => {
    const stack = String(e.reason?.stack || '');
    if (!OURS.test(stack)) return;
    report('karte', 'fehler', e.reason?.message || String(e.reason), { promise: true, stack: stack.slice(0, 600) });
  });
}

// Display stored units separately from the line count in the Picnic basket.
export function stockText(card, stock) {
  return (stock.match === 'name' ? '≈ ' : '') + card.t('stock_home', { n: stock.qty });
}

export function stockLines(card, stock, links = false) {
  const tag = links ? 'button' : 'div';
  return stock.entries.map((item, index) => {
    const where = [item.location || card._state.locations?.[0]?.name, item.compartment].filter(Boolean).join(' · ');
    const date = item.best_before && /^\d{4}-\d{2}-\d{2}$/.test(item.best_before) ? item.best_before : '';
    const status = item.status && item.status !== 'ok' ? card.t('status_' + item.status) : '';
    const meta = [status, date && card.t('stock_mhd', { date: date.split('-').reverse().join('.') })].filter(Boolean);
    return `<${tag} class="stock-line" ${links ? `type="button" data-place="${index}"` : ''}><span><strong>${esc(where || card.t('unsorted'))}</strong>
      <span>${esc(item.name)}${meta.length ? ' · ' + esc(meta.join(' · ')) : ''}</span></span>
      <b>× ${esc(item.status === 'empty' ? 0 : item.qty ?? 1)}</b>${links ? '<i aria-hidden="true">›</i>' : ''}</${tag}>`;
  }).join('');
}

function cartStock(card, line) {
  const match = stockFor(card._state, line);
  if (!match) return '';
  const label = [stockText(card, match), match.ordered && card.t('status_ordered')].filter(Boolean).join(' · ');
  return `<details class="cart-stock" data-line="${esc(line.id)}">
    <summary>${esc(label)}</summary>${stockLines(card, match)}
    ${match.match === 'name' ? `<span>${esc(card.t('stock_by_name'))}</span>` : ''}
  </details>`;
}

// ---------------------------------------------------------------- base class
/** Common lifecycle: shadow root, hub attach/detach, theme, toast and bottom sheet. */
export class PicnicBaseCard extends HTMLElement {
  setConfig(config) {
    this._config = { ...this.constructor.defaults(), ...(config || {}) };
    if (this.shadowRoot) this._render();
  }

  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    if (!this.shadowRoot) { this.attachShadow({ mode: 'open' }); this._build(); }
    if (this._box && !this._box.dataset.origin) { this._box.dataset.origin = ORIGIN; this._box.style.setProperty('--pm-origin', `'${ORIGIN}'`); }
    this._box.classList.toggle('dark', !!hass.themes?.darkMode);
    if (first || !this._hub) { this._hub = hub(this._config.entry_id); if (this.isConnected) this._hub.attach(this, hass); }
    else this._hub.hass = hass;
    if (first) this._render();
  }

  get hass() { return this._hass; }

  connectedCallback() { if (this._hub && this._hass) this._hub.attach(this, this._hass); }
  disconnectedCallback() { this._dismissDuplicate?.(); if (this._hub) this._hub.detach(this); }

  picnicState(state) {
    const previous = this._state;
    this._state = state;
    this._stateChanged(previous, state);
    const stockChanged = !previous || previous.pantry !== state.pantry || previous.locations !== state.locations;
    if (stockChanged) this._stockUpdate?.();
    if (stockChanged || previous.stock_targets !== state.stock_targets
      || previous.stock_targets_read_only !== state.stock_targets_read_only
      || (previous.cart !== state.cart && this.shadowRoot.querySelector('.shopping'))) {
      this._refreshSheet?.();
    }
  }

  picnicError(err) {
    if (/unknown command|not_loaded/i.test(err?.code || err?.message || '')) this._missing = true;
    else report(this.localName.replace(/^picnic-|-card$/g, ''), 'warnung', `Verbindung: ${err?.code || ''} ${err?.message || err}`.trim());
    this._render();
  }

  t(key, vars) { return t(this._hass, key, vars); }
  money(v) { return money(this._hass, v); }

  toast(text, { error = false, action = null, actionLabel = '' } = {}) {
    const el = this.shadowRoot.getElementById('toast');
    el.innerHTML = `<span>${esc(text)}</span>${action ? `<button>${esc(actionLabel)}</button>` : ''}`;
    el.classList.toggle('error', error);
    el.hidden = false;
    el.classList.remove('in'); void el.offsetWidth; el.classList.add('in');
    if (action) el.querySelector('button').onclick = () => { el.hidden = true; action(); };
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => { el.hidden = true; }, action ? 6000 : 2600);
  }

  sheet(html, onReady) {
    this._dismissDuplicate?.();
    this._refreshSheet = null;
    const el = this.shadowRoot.getElementById('sheet');
    el.innerHTML = `<div class="sheet-in" role="dialog"><button class="sheet-x" aria-label="${esc(this.t('close'))}">✕</button>${html}</div>`;
    el.hidden = false;
    el.onclick = (e) => { if (e.target === el || e.target.closest('.sheet-x')) this.closeSheet(); };
    if (onReady) onReady(el.querySelector('.sheet-in'));
  }

  closeSheet() { this._dismissDuplicate?.(); this._refreshSheet = null; const el = this.shadowRoot.getElementById('sheet'); el.hidden = true; el.innerHTML = ''; }

  async run(promise, okText) {
    try {
      const result = await promise;
      if (okText) this.toast(okText);
      vibrate([10, 40, 10]);
      return result;
    } catch (err) {
      this.toast(this.t('failed', { error: err?.message || err }), { error: true });
      throw err;
    }
  }

  // When the user already has a cart or a pantry editor open, keep it intact
  // under the confirmation. Back, Escape, closing and disconnecting all cancel.
  async confirmExtra(product, consumeUid = null) {
    if (this._dismissDuplicate || this._config.wish_mode) return false;
    const row = duplicate(this._state,product,consumeUid);
    if (!row) return true;
    const sheet = this.shadowRoot.getElementById('sheet');
    const previous = !sheet.hidden && sheet.querySelector('.sheet-in');
    const focus = this.shadowRoot.activeElement;
    const note = row.status === 'ordered' ? this.t('plan_dup_order')
      : row.status === 'unknown' ? this.t('plan_dup_unknown')
      : row.status === 'name' ? this.t('stock_by_name')
      : this.t('plan_dup_detail',{qty:row.qty, count:row.count ?? '–',n:row.minimum});
    const heading = ['ordered','unknown','name'].includes(row.status) ? this.t('plan_check') : this.t('plan_dup_title');
    const html = `<h3>${esc(heading)}</h3><section data-duplicate>
      <strong>${esc(product.name || row.name)}</strong>
      <p>${esc(note)}${consumeUid ? ' ' + esc(this.t('plan_dup_consume')) : ''}</p>
      <div class="duplicate-actions"><button type="button" class="plan-primary" id="dup-cancel">${esc(this.t('plan_cancel'))}</button>
      <button type="button" id="dup-add">${esc(this.t(consumeUid ? 'plan_dup_remove' : 'plan_dup_extra'))}</button></div>
      </section>`;
    if (previous) {
      previous.hidden = true;
      sheet.insertAdjacentHTML('beforeend', `<div class="sheet-in" role="alertdialog" aria-label="${esc(heading)}">${html}</div>`);
    } else this.sheet(html);
    const panel = sheet.lastElementChild;
    // A tile opens this dialog on pointerup. Touch browsers can deliver its
    // synthetic click to a *different* button that just appeared under it.
    const guard = new AbortController();
    sheet.addEventListener('pointerdown', () => guard.abort(), { signal:guard.signal, capture:true });
    sheet.addEventListener('click', (e) => {
      if (e.detail) { e.preventDefault(); e.stopImmediatePropagation(); }
    }, { signal:guard.signal, capture:true });
    const cancel = panel.querySelector('#dup-cancel');
    cancel.focus({preventScroll:true});
    return new Promise((resolve) => {
      const finish = (yes,closing = false) => {
        if (this._dismissDuplicate !== dismiss) return;
        guard.abort();
        this._dismissDuplicate = null;
        const allow = yes && this.isConnected && !this._config.wish_mode && panel.isConnected;
        if (previous) { panel.remove(); previous.hidden = false; }
        else if (!closing) this.closeSheet();
        if (!closing && focus?.isConnected) focus.focus({preventScroll:true});
        resolve(allow);
      };
      const dismiss = () => finish(false,true);
      this._dismissDuplicate = dismiss;
      cancel.onclick = () => finish(false);
      panel.querySelector('#dup-add').onclick = () => finish(true);
    });
  }

  /** Wish dashboards show quantities without controls that edit the shared cart. */
  showCart() {
    const draw = () => {
      const cart = this._state?.cart || { lines: [] };
      const rows = (cart.lines || []).map((l) => `
        <div class="cart-row">
          ${l.image ? `<img src="${esc(l.image)}" alt="" loading="lazy">` : '<span class="cart-ph">🛍️</span>'}
          <div class="cart-name">${esc(l.name)}<small>${esc(l.unit || '')}</small>
            <div class="cart-match" data-product="${esc(l.id)}" data-name="${esc(l.name)}">${cartStock(this, l)}</div></div>
          ${this._config?.wish_mode ? `<b>× ${esc(l.count)}</b>` :
            `<div class="stepper"><button data-minus="${esc(l.id)}" aria-label="${esc(this.t('less'))}">−</button><b>${esc(l.count)}</b><button data-plus="${esc(l.id)}" aria-label="${esc(this.t('more'))}">+</button></div>`}
          <span class="cart-price">${this.money(l.price)}</span>
        </div>`).join('');
      return `<h3>${esc(this.t('cart'))} <span class="muted">${cart.count ?? '–'} · ${this.money(cart.total)}</span></h3>
        <div class="cart-list">${rows || `<p class="muted">${esc(this.t('cart_empty'))}</p>`}</div>
        <p class="muted small">${esc(this.t(this._config?.wish_mode ? 'wish_cart_hint' : 'checkout_hint'))}</p>`;
    };
    this.sheet(draw(), (root) => {
      // Update only the stock annotation, preserving the user's open cart and stepper focus.
      this._refreshSheet = () => {
        for (const slot of root.querySelectorAll('.cart-match')) {
          const open = slot.querySelector('details')?.open;
          const focused = slot.contains(this.shadowRoot.activeElement);
          slot.innerHTML = cartStock(this, { id: slot.dataset.product, name: slot.dataset.name });
          if (open && slot.firstChild) slot.firstChild.open = true;
          if (focused) slot.querySelector('summary')?.focus({ preventScroll: true });
        }
      };
      if (this._config?.wish_mode) return;
      root.addEventListener('click', async (e) => {
        if (this._config?.wish_mode) return;
        const minus = e.target.closest('[data-minus]'); const plus = e.target.closest('[data-plus]');
        if (!minus && !plus) return;
        e.stopPropagation();
        const id = (minus || plus).dataset.minus || (minus || plus).dataset.plus;
        if (plus && !await this.confirmExtra({ id, name:plus.closest('.cart-row').querySelector('.cart-match')?.dataset.name })) return;
        if (!root.isConnected || this._config?.wish_mode) return;
        await this.run(minus ? this._hub.call('cart/remove', { product_id: id }) : this._hub.call('cart/add', { product_id: id })).catch(() => {});
        if (!root.isConnected) return;
        const key = minus ? 'minus' : 'plus';
        const keepFocus = root.contains(this.shadowRoot.activeElement);
        root.innerHTML = `<button class="sheet-x" aria-label="${esc(this.t('close'))}">✕</button>${draw()}`;
        if (keepFocus) {
          const same = [...root.querySelectorAll(`[data-${key}]`)].find((button) => button.dataset[key] === id);
          (same || root.querySelector('.sheet-x')).focus({ preventScroll: true });
        }
      });
    });
  }

  async addToCart(product, el, onAccept) {
    if (!await this.confirmExtra(product)) return;
    if (el?.isConnected) onAccept?.();
    if (el) el.classList.add('busy');
    return this.run(
      this._hub.call('cart/add', {
        ...(product.product_id || (product.id && !String(product.id).startsWith('name:'))
          ? { product_id: product.product_id || product.id } : { name: product.name }),
        image: product.image || null,
        remember_as: product.remember_as || undefined,
      }),
      this.t('added', { name: product.name }),
    ).finally(() => { if (el) { el.classList.remove('busy'); el.classList.remove('ok'); void el.offsetWidth; el.classList.add('ok'); setTimeout(() => el.classList.remove('ok'), 1400); } });
  }

  // Hooks for subclasses
  static defaults() { return {}; }
  _build() {}
  _render() {}
  _stateChanged() { this._render(); }
}


// ---------------------------------------------------------------- device store
// A small key/value store on the device (IndexedDB), used for whole departments so they are
// downloaded once and then read from the phone. Without IndexedDB it only lasts while the page is open.
const memoryStore = new Map();
let dbPromise = null;
const openDb = () => {
  if (!dbPromise) {
    dbPromise = new Promise((resolve) => {
      try {
        const req = indexedDB.open('picnic-market', 1);
        req.onupgradeneeded = () => req.result.createObjectStore('kv');
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
        req.onblocked = () => resolve(null);
      } catch (e) { resolve(null); }
    });
  }
  return dbPromise;
};
export const deviceGet = async (key) => {
  const db = await openDb();
  if (!db) return memoryStore.get(key);
  return new Promise((resolve) => {
    try { const req = db.transaction('kv').objectStore('kv').get(key); req.onsuccess = () => resolve(req.result); req.onerror = () => resolve(undefined); } catch (e) { resolve(undefined); }
  });
};
export const deviceSet = async (key, value) => {
  const db = await openDb();
  if (!db) { memoryStore.set(key, value); return; }
  await new Promise((resolve) => {
    try { const tx = db.transaction('kv', 'readwrite'); tx.objectStore('kv').put(value, key); tx.oncomplete = resolve; tx.onerror = resolve; tx.onabort = resolve; } catch (e) { resolve(); }
  });
};
