// Floor-independent rendering for the pantry. All dates are calendar days in the HA time zone.
import { emojiFor } from './departments.js';
import { esc, lang } from './shared.js';
import { marketIcon } from './market-icons.js';
import { pantryArt } from './pantry-art.js';

const DAY = 86400000;
export function today(hass) {
  const local = new Date();
  const zone = hass?.config?.time_zone;
  if (zone) {
    try {
      const parts = new Intl.DateTimeFormat('en', { timeZone: zone, year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(local);
      const n = (type) => Number(parts.find((p) => p.type === type).value);
      return Date.UTC(n('year'), n('month') - 1, n('day')) / DAY;
    } catch { /* Missing time zone data on older devices. */ }
  }
  return Date.UTC(local.getFullYear(), local.getMonth(), local.getDate()) / DAY;
}

function expiry(item, day) {
  if (!item.best_before || item.status === 'empty' || item.qty === 0) return null;
  const date = Date.parse(item.best_before + 'T00:00:00Z');
  if (!Number.isFinite(date)) return null;
  const left = date / DAY - day;
  return { date, left, kind: left < 0 ? 'past' : left <= 3 ? 'soon' : 'later' };
}

const icons = {
  fridge: '<rect x="5" y="2" width="14" height="19" rx="3"/><path d="M5 10h14M8 6v1m0 6v3m-1 5v1m10-1v1"/>',
  freezer: '<path d="M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3M9 20l3-3 3 3M3 10l4-1-1-4m12 0-1 4 4 1M3 14l4 1-1 4m12 0-1-4 4-1"/>',
  shelf: '<rect x="3" y="3" width="18" height="17" rx="2"/><path d="M12 3v17M9 10v3m6-3v3M5 21v1m14-1v1"/>',
  add: '<path d="M5 12h14M12 5v14"/>',
  camera: '<path d="M4 6h3l2-3h6l2 3h3q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V8q0-2 2-2Z"/><circle cx="12" cy="13" r="4"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-9 3v2m0 3v.1"/>',
  bin: '<path d="M3 6h18M9 5V3h6v2M5 6l1 14h12l1-14m-9 4v6m4-6v6"/>',
  low: '<path d="M3 19h3v2H3zm7-7h3v9h-3zm7-8h3v17h-3z"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.1"/>',
};
export const icon = (id) => icons[id] ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" focusable="false" aria-hidden="true">${icons[id]}</svg>` : marketIcon(id);

const door = (c) => /(tür|door|deur|porte)/i.test(c);
const crisper = (c) => /(gemüse|vegetable|groente|légume|zero|crisper)/i.test(c);
function kind(loc) {
  if (/(gefrier|tiefkühl|freezer|vriez|congél)/i.test(loc.name)) return 'freezer';
  if (/(kühl|fridge|koelkast|frigo|réfrig)/i.test(loc.name) || loc.compartments.some((c) => door(c) || crisper(c))) return 'fridge';
  return 'shelf';
}

export function picture(card, item) {
  const art = pantryArt(item.name) || esc(emojiFor(item.name));
  const src = item.image && card._img(item.image);
  return src ? `<img src="${esc(src)}" alt="" loading="lazy" draggable="false"><span class="fallback">${art}</span>` : art;
}

function itemButton(card, item, best, format) {
  const qty = item.qty ?? 1;
  const status = item.status || 'ok';
  const dateText = best && (best.left === 0 ? card.t('due_today') : best.left === 1 ? card.t('due_tomorrow') : format.format(best.date));
  const label = [item.name, qty, card.t('status_' + status), best && card.t('best_before') + ' ' + item.best_before].filter(Boolean).join(', ');
  return `<button type="button" class="it st-${esc(status)}" data-drag data-uid="${esc(item.uid)}" title="${esc(item.name)}" aria-label="${esc(label)}">
    <span class="pic">${picture(card, item)}</span>
    ${qty !== 1 ? `<span class="qty">${esc(qty)}</span>` : ''}
    <span class="nm">${esc(item.name)}</span>
    ${status !== 'ok' ? `<span class="state">${esc(card.t('status_' + status))}</span>` : ''}
    ${best ? `<span class="date ${best.kind}" title="${esc(item.best_before)}">${best.left < 0 ? '! ' : ''}${esc(dateText)}</span>` : ''}
  </button>`;
}

export function drawPantry(card) {
  const $ = (id) => card.shadowRoot.getElementById(id);
  const st = card._state;
  const locations = card._locations();
  if (card._room && !locations.some((l) => l.name === card._room)) card._room = null;
  const shown = locations.filter((l) => !card._room || l.name === card._room);
  const first = st.locations?.[0]?.name || '';
  const place = (i) => i.location || first;
  const names = new Set(shown.map((l) => l.name));
  const items = (st.pantry || []).filter((i) => names.has(place(i)));
  const low = (i) => i.status === 'low' || i.status === 'empty';
  card._today = today(card._hass);
  const dates = new Map(items.map((i) => [i.uid, expiry(i, card._today)]));
  const due = (i) => dates.get(i.uid)?.left <= 3;
  const lowCount = items.filter(low).length;
  const dueCount = items.filter(due).length;
  if (!lowCount) card._lowOnly = false;
  if (!dueCount) card._dueOnly = false;
  const visible = (i) => card._lowOnly ? low(i) : card._dueOnly ? due(i) : true;
  const chip = (attr, text, on, type = '') => `<button class="chip ${type}${on ? ' on' : ''}" aria-pressed="${on}" ${attr}>${text}</button>`;
  const tabs = locations.length > 1 ? [chip('data-room=""', esc(card.t('all')), !card._room),
    ...locations.map((l) => chip(`data-room="${esc(l.name)}"`, esc(l.name), card._room === l.name))] : [];
  const alerts = [];
  if (lowCount) alerts.push(chip('data-low="1"', icon('low') + esc(card.t('low_n', { n: lowCount })), card._lowOnly, 'alert'));
  if (dueCount) alerts.push(chip('data-due="1"', icon('calendar') + esc(card.t('due_n', { n: dueCount })), card._dueOnly, 'due'));
  $('filters').innerHTML = [tabs, alerts].filter((group) => group.length).map((group) => `<div>${group.join('')}</div>`).join('');

  const format = new Intl.DateTimeFormat(lang(card._hass), { day: 'numeric', month: 'short', timeZone: 'UTC' });
  const html = shown.map((loc) => {
    const here = items.filter((i) => place(i) === loc.name && visible(i));
    if ((card._lowOnly || card._dueOnly) && !here.length) return '';
    const known = new Set(loc.compartments);
    const comp = (name, unsorted = false) => {
      const list = here.filter((i) => unsorted ? !known.has(i.compartment || '') : i.compartment === name);
      if (!list.length && (card._lowOnly || card._dueOnly || (unsorted && known.size))) return '';
      return `<section class="comp${unsorted ? ' unsorted' : ''}${crisper(name) ? ' crisper' : ''}" data-loc="${esc(loc.name)}" data-comp="${esc(name)}">
        <h4 class="label">${esc(unsorted ? card.t('unsorted') : name)}</h4><div class="items">${list.map((i) => itemButton(card, i, dates.get(i.uid), format)).join('')}</div></section>`;
    };
    const main = loc.compartments.filter((c) => !door(c)).map((c) => comp(c)).join('') + comp('', true);
    const side = loc.compartments.filter(door).map((c) => comp(c)).join('');
    const type = kind(loc);
    return `<section class="cab ${type}" data-name="${esc(loc.name)}">
      <h3 class="cab-title">${icon(type)}<span>${esc(loc.name || card.t('pantry'))}</span><small>${esc(card.t('stock_n', { n: here.length }))}</small></h3>
      <div class="inside">${main ? `<div class="main">${main}</div>` : ''}${side ? `<div class="doorcol">${side}</div>` : ''}</div>
      ${!here.length ? `<div class="empty">${esc(card.t('pantry_empty'))}</div>` : ''}</section>`;
  }).join('');
  const top = $('body').scrollTop;
  $('body').innerHTML = `<div class="rooms">${html || `<div class="empty">${esc(card.t('no_places'))}</div>`}</div>`;
  $('body').scrollTop = top;
}
