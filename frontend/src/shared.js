// Shared helpers for all Picnic Market cards: escaping, money, translations and the
// one websocket subscription that every card on the page shares.
import { STRINGS } from './i18n.js';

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
  const text = table[key] ?? STRINGS.en[key] ?? key;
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

// ---------------------------------------------------------------- shared connection
// One subscription per page, no matter how many cards are open.
const hubs = new Map();

class Hub {
  constructor(entryId) {
    this.entryId = entryId;
    this.state = null;
    this.cards = new Set();
    this.searchCache = new Map();
    this._unsub = null;
    this._connecting = null;
  }

  attach(card, hass) {
    this.hass = hass;
    this.cards.add(card);
    if (this.state) card.picnicState(this.state);
    this._connect();
  }

  detach(card) {
    this.cards.delete(card);
    if (!this.cards.size && this._unsub) {
      const unsub = this._unsub;
      this._unsub = null;
      // Keep the subscription for a moment: dashboards re-create cards when switching views.
      setTimeout(() => { if (!this.cards.size) unsub.then((u) => u()).catch(() => {}); else this._unsub = unsub; }, 5000);
    }
  }

  _connect() {
    if (this._unsub || !this.hass?.connection) return;
    const msg = { type: `${DOMAIN}/subscribe` };
    if (this.entryId) msg.entry_id = this.entryId;
    this._unsub = this.hass.connection.subscribeMessage((state) => {
      this.state = state;
      this.cards.forEach((c) => c.picnicState(state));
    }, msg);
    this._unsub.catch((err) => {
      this._unsub = null;
      this.cards.forEach((c) => c.picnicError && c.picnicError(err));
    });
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
    this._box.classList.toggle('dark', !!hass.themes?.darkMode);
    if (first || !this._hub) { this._hub = hub(this._config.entry_id); if (this.isConnected) this._hub.attach(this, hass); }
    else this._hub.hass = hass;
    if (first) this._render();
  }

  get hass() { return this._hass; }

  connectedCallback() { if (this._hub && this._hass) this._hub.attach(this, this._hass); }
  disconnectedCallback() { if (this._hub) this._hub.detach(this); }

  picnicState(state) {
    const previous = this._state;
    this._state = state;
    this._stateChanged(previous, state);
  }

  picnicError(err) {
    if (/unknown command|not_loaded/i.test(err?.code || err?.message || '')) this._missing = true;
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
    const el = this.shadowRoot.getElementById('sheet');
    el.innerHTML = `<div class="sheet-in" role="dialog"><button class="sheet-x" aria-label="${esc(this.t('close'))}">✕</button>${html}</div>`;
    el.hidden = false;
    el.onclick = (e) => { if (e.target === el || e.target.closest('.sheet-x')) this.closeSheet(); };
    if (onReady) onReady(el.querySelector('.sheet-in'));
  }

  closeSheet() { const el = this.shadowRoot.getElementById('sheet'); el.hidden = true; el.innerHTML = ''; }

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

  /** Cart sheet with −/+ per line. */
  showCart() {
    const draw = () => {
      const cart = this._state?.cart || { lines: [] };
      const rows = (cart.lines || []).map((l) => `
        <div class="cart-row">
          ${l.image ? `<img src="${esc(l.image)}" alt="" loading="lazy">` : '<span class="cart-ph">🛍️</span>'}
          <div class="cart-name">${esc(l.name)}<small>${esc(l.unit || '')}</small></div>
          <div class="stepper"><button data-minus="${esc(l.id)}" aria-label="${esc(this.t('less'))}">−</button><b>${l.count}</b><button data-plus="${esc(l.id)}" aria-label="${esc(this.t('more'))}">+</button></div>
          <span class="cart-price">${this.money(l.price)}</span>
        </div>`).join('');
      return `<h3>${esc(this.t('cart'))} <span class="muted">${cart.count ?? '–'} · ${this.money(cart.total)}</span></h3>
        <div class="cart-list">${rows || `<p class="muted">${esc(this.t('cart_empty'))}</p>`}</div>
        <p class="muted small">${esc(this.t('checkout_hint'))}</p>`;
    };
    this.sheet(draw(), (root) => {
      root.addEventListener('click', async (e) => {
        const minus = e.target.closest('[data-minus]'); const plus = e.target.closest('[data-plus]');
        if (!minus && !plus) return;
        e.stopPropagation();
        const id = (minus || plus).dataset.minus || (minus || plus).dataset.plus;
        await this.run(minus ? this._hub.call('cart/remove', { product_id: id }) : this._hub.call('cart/add', { product_id: id })).catch(() => {});
        root.innerHTML = `<button class="sheet-x">✕</button>${draw()}`;
      });
    });
  }

  addToCart(product, el) {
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
