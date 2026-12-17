// The list has no background writer. Only an explicit quantity button requests a cart change.
import { esc } from './shared.js';
import { pantryArt } from './pantry-art.js';
import { icon } from './pantry-view.js';
import { nameKey, stockFor } from './stock-index.js';
import { estimate, idOf, keyOf, restockPlan, targetFor } from './restock.js';

const canEdit = (card) => Array.isArray(card._state?.stock_targets) && !card._config.wish_mode
  && !card._state.stock_targets_read_only;
const image = (name) => `<span class="plan-image">${pantryArt(name) || icon('shelf')}</span>`;
const management = (card) => esc(card.t('plan_min'));

export function goalButton(card, product, short = false) {
  if (!canEdit(card)) return '';
  const t = targetFor(card._state,product);
  return `<button type="button" class="plan-edit" data-goal>${management(card)}${t ? ' · ' + t.minimum : ' +'}</button>`;
}

export function editGoal(card, item, back) {
  if (!canEdit(card)) return;
  const t = targetFor(card._state, item);
  const id = idOf(item);
  const name = t?.name || item.name;
  const ref = t || { name, product_id:id };
  const total = estimate(card._state,ref).qty;
  const goBack = () => back ? back() : card.closeSheet();
  card.sheet(`<h3>${management(card)}</h3>
    <form class="goal-form">
      <div class="plan-heading">${image(name)}<div><strong>${esc(name)}</strong>
        <span>${esc(card.t('stock_home', {n:total}))}</span></div></div>
      <label for="goal-min">${esc(card.t('plan_goal_label'))}</label>
      <div class="goal-set"><button type="button" data-step="-1" aria-label="${esc(card.t('less'))}">−</button>
        <input required id="goal-min" type="number" step="1" inputmode="numeric" min="1" max="999" value="${t?.minimum ?? ''}" placeholder="1–999">
        <button type="button" data-step="1" aria-label="${esc(card.t('more'))}">+</button></div>
      <p>${esc(card.t(id ? 'plan_goal_info' : 'plan_by_name'))}</p>
      <p class="plan-error" role="alert" hidden></p>
      <div class="goal-actions"><button type="button" id="goal-back">${esc(card.t('plan_cancel'))}</button>
        <button type="submit" class="plan-primary" id="goal-save">${esc(card.t('save'))}</button></div>
      ${t ? `<button type="button" id="goal-remove">${esc(card.t('plan_remove'))}</button>` : ''}
    </form>`, (root) => {
    const field = root.querySelector('#goal-min');
    const form = root.querySelector('form');
    const error = form.querySelector('.plan-error');
    let busy = false;
    const save = async (minimum) => {
      if (busy || !canEdit(card) || !Number.isInteger(minimum) || minimum < 0 || minimum > 999) return;
      const data = t ? { uid: t.uid, expected: t.minimum, minimum }
        : { name, ...(id ? { product_id:id } : {}), expected:0, minimum };
      busy = true;
      for (const control of form.elements) control.disabled = true;
      try {
        await card._hub.call('stock_target/set',data);
        if (form.isConnected) goBack();
      } catch {
        if (!form.isConnected) return;
        error.textContent = card.t('plan_conflict');
        error.hidden = false;
        busy = false;
        for (const control of form.elements) control.disabled = false;
      }
    };
    form.onsubmit = (event) => {
      event.preventDefault();
      if (field.checkValidity()) save(field.valueAsNumber);
    };
    root.querySelector('#goal-back').onclick = goBack;
    if (t) root.querySelector('#goal-remove').onclick = () => save(0);
    for (const b of root.querySelectorAll('[data-step]')) b.onclick = () => {
      field.value = Math.max(1,Math.min(999,(field.valueAsNumber || 0) + Number(b.dataset.step)));
    };
    field.focus({preventScroll:true});
  });
}

// Include products that have not been purchased yet if the user searches for them.
function candidates(state, term, existing) {
  if (!term) return [];
  const matches = [];
  for (const item of [...(state.pantry || []), ...(state.cart?.lines || []), ...(state.staples || [])]) {
    const key = keyOf(item);
    if (!item.name || existing.has(key) || !nameKey(item.name).includes(term)) continue;
    existing.add(key);
    const stock = stockFor(state,item);
    matches.push({name:item.name, product_id:idOf(item), qty:stock?.qty || 0, entries:stock?.entries || [], status:'new'});
  }
  return matches;
}

export function tabBar(card, active) {
  const title = (id) => esc(card.t(id));
  return `<div class="plan-tabs">
    <button type="button" data-map-open aria-pressed="${!active}">${title('stock_map')}</button>
    <button type="button" data-list-open aria-pressed="${active}">${title('plan_title')}</button>
  </div>`;
}

export function shoppingList(card, toRooms, initial = '') {
  card.sheet(`${tabBar(card,true)}
    <div class="shopping"><input type="search" id="target-q" autocomplete="off" placeholder="${esc(card.t('plan_search'))}"
       aria-label="${esc(card.t('plan_search'))}">
    <div class="plan-results"></div></div>`, (root) => {
    root.querySelector('[data-map-open]').onclick = toRooms;
    root.setAttribute('aria-label',card.t('plan_title'));
    const input = root.querySelector('#target-q');
    const results = root.querySelector('.plan-results');
    input.value = initial;
    let message = '';
    const pending = new Set();
    function draw() {
      const st = card._state;
      const query = nameKey(input.value);
      const { goals, manual } = restockPlan(st);
      const need = goals.filter((r) => r.status === 'need');
      const done = goals.filter((r) => r.status === 'enough' || r.status === 'cart');
      const check = goals.filter((r) => ['ordered','name','unknown'].includes(r.status));
      const manualRows = manual.map((it) => {
        const stock = stockFor(st, it);
        return {name:it.name, product_id:idOf(it), qty:stock?.qty || 0, entries:stock?.entries || [it], status:it.status, manual:true};
      });
      const items = [...need,...manualRows,...check,...done];
      const extra = candidates(st,query,new Set(items.map(keyOf)));
      const all = [...items,...extra];
      const indices = new Map(all.map((r,i) => [r,i]));
      const drawRow = (r) => {
        const { name, target, status, qty, count, minimum, missing } = r;
        const index = indices.get(r);
        const reason = r.manual ? card.t('status_' + status) : card.t('plan_' + status,{ n:missing });
        const fill = status === 'need' && canEdit(card) && card._hass?.connected !== false;
        const places = [...new Set(r.entries.map((it) => it.location).filter(Boolean))].join(' · ');
        const metric = [(status === 'name' ? '≈ ' : '') + card.t('stock_home',{n:qty}), count != null && card.t('plan_in_cart',{n:count}),
          target && card.t('plan_min_n',{n:minimum})].filter(Boolean).join(' · ');
        const percent = (n) => Math.min(100, n * 100 / minimum);
        return `<article data-plan-id="${esc(keyOf(r))}" data-index="${index}"${r.manual?' data-manual':''} class="plan-row plan-${status}">
          <div class="plan-top">${image(name)}<strong>${esc(name)}</strong><span class="plan-state">${esc(reason)}</span></div>
          <div class="plan-metric">${esc(metric)}</div>
          ${target ? `<div class="plan-track" aria-hidden="true"><i style="width:${percent(qty+(count||0))}%"></i><b style="width:${percent(qty)}%"></b></div>` : ''}
          ${places ? `<div class="plan-place">${esc(places)}</div>` : ''}
          ${status === 'name' ? `<div class="plan-place">${esc(card.t('plan_by_name'))}</div>` : ''}
          ${canEdit(card) ? `<div class="plan-actions">${goalButton(card,r,true)}
            ${fill ? `<button type="button" class="plan-primary" data-fill ${pending.has(target.uid)?'disabled':''}>${esc(card.t('plan_fill',{n:Math.min(50,missing)}))}</button>` : ''}</div>` : ''}
        </article>`;
      };
      const part = (title,rows) => {
        const hits = rows.filter((r) => !query || nameKey(r.name).includes(query));
        return hits.length ? `<h4>${esc(card.t(title))} · ${hits.length}</h4>${hits.map(drawRow).join('')}` : '';
      };
      const sections = part('plan_buy',need)+part('plan_manual',manualRows)+part('plan_check',check)
        +part('plan_done',done)+part('plan_more',extra);
      const position = results.scrollTop;
      const units = need.reduce((n,r) => n + r.missing,0);
      const summary = units ? card.t('plan_total',{n:units}) : check.length || !goals.length
        ? card.t('plan_no_auto') : card.t('plan_zero');
      results.innerHTML = `${message ? `<p class="plan-error" role="alert">${esc(message)}</p>` : ''}
        ${!query ? `<div class="plan-overview"><b>${esc(summary)}</b>
          <span>${esc(card.t(goals.length?'plan_context':'plan_intro'))}</span></div>` : ''}
        ${sections || `<p class="empty">${esc(card.t(query?'stock_empty':'plan_intro'))}</p>`}`;
      results.scrollTop = position;
      results.onclick = async (event) => {
        const el = event.target.closest('[data-index]');
        if (!el || !canEdit(card)) return;
        const row = all[Number(el.dataset.index)];
        if (event.target.closest('[data-goal]')) {
          editGoal(card,row,() => shoppingList(card,toRooms,input.value));
          return;
        }
        const button = event.target.closest('[data-fill]');
        if (!button || button.disabled || !row.target || pending.has(row.target.uid)) return;
        const live = targetFor(card._state,row);
        const fresh = live && estimate(card._state,live);
        if (!fresh || live.uid !== row.target.uid || fresh.status !== 'need' || fresh.missing !== row.missing
          || card._hass?.connected === false) return draw();
        pending.add(live.uid);
        button.disabled = true;
        message = '';
        try {
          await card._hub.call('cart/add', { product_id:live.product_id, count:Math.min(50,fresh.missing), stock_target_uid:live.uid });
        } catch {
          message = card.t('plan_check_cart');
        } finally {
          pending.delete(live.uid);
          if (root.isConnected) draw();
        }
      };
    }
    input.oninput = () => { results.scrollTop = 0; draw(); };
    card._refreshSheet = draw;
    draw();
    root.querySelector('.sheet-x').focus({preventScroll:true});
  });
}
