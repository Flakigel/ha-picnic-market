// Minimums belong to a household product, never to an individual shelf or batch.
// The computed list is a projection. Reading it never makes a Picnic request.
import { nameKey, shoppingNeeds, stockFor } from './stock-index.js';

export const idOf = (p) => [p?.product_id,p?.id].find((id) =>
  typeof id === 'string' && /^s[0-9]{4,}$/.test(id)) || '';
export const keyOf = (p) => idOf(p) || 'name:' + nameKey(p.name);

export function targetFor(state, product) {
  const targets = state?.stock_targets || [];
  const id = idOf(product);
  const name = nameKey(product?.name);
  if (id) return targets.find((t) => t.product_id === id) || null;
  return targets.find((t) => !t.product_id && name && nameKey(t.name) === name) || null;
}

function cartQuantity(state, id) {
  const cart = state.cart;
  if (!id || !cart || cart.available === false || !Array.isArray(cart.lines) || cart.count == null) return null;
  let count = 0, total = 0;
  for (const line of cart.lines) {
    if (!idOf(line) || !Number.isSafeInteger(line.count) || line.count < 1) return null;
    total += line.count;
    if (line.id === id) count += line.count;
  }
  if (cart.count !== total) return null;
  return count;
}

function quantity(it) {
  const n = it.qty ?? 1;
  return it.status !== 'empty' && Number.isSafeInteger(n) && n > 0 ? n : 0;
}

export function estimate(state, target, consumeUid = null) {
  const { product_id: id, minimum, name } = target;
  // Do not pass target.uid to stockFor. It belongs to the rule, not the food.
  const stock = stockFor(state, { id, name });
  const entries = stock?.entries || [];
  const names = new Set([nameKey(name), ...entries.map((it) => nameKey(it.name))]);
  const uncertain = !id || stock?.match === 'name' || (state.pantry || []).some((it) =>
    !idOf(it) && names.has(nameKey(it.name)));
  const qty = entries.reduce((sum, it) => sum + (it.uid === consumeUid ? 0 : quantity(it)), 0);
  const count = cartQuantity(state, id);
  const missing = Math.max(0, minimum - qty - (count ?? 0));
  const pending = stock?.ordered && !count;
  // 'ordered' is also set by the regular add-to-cart action. Never count that
  // flag as an extra unit on top of a verified cart line.
  const status = uncertain ? 'name' : qty >= minimum ? 'enough' : !missing ? 'cart'
    : pending ? 'ordered' : count == null ? 'unknown' : 'need';
  return { target, name, product_id: id, minimum, qty, count, missing, status, entries };
}

export function duplicate(state, product, consumeUid = null) {
  const target = targetFor(state, product);
  if (!target) return null;
  const row = estimate(state, target, consumeUid);
  return row.status !== 'need' ? row : null;
}

export function restockPlan(state) {
  const targets = state?.stock_targets || [];
  const goals = targets.map((t) => estimate(state, t));
  // A minimum supersedes a manual warning only for the same product. No
  // arbitrary default minimum for legacy "running low" entries.
  const manual = shoppingNeeds(state).filter((it) => !targetFor(state, it)
    && !cartQuantity(state, idOf(it)));
  return { goals, manual };
}

export function routeNeeds(state) {
  if (!Array.isArray(state?.stock_targets)) return shoppingNeeds(state);
  const { goals, manual } = restockPlan(state);
  return manual.concat(goals.filter((r) => r.status === 'need').map((r) => ({
    name: r.name, product_id: r.product_id, image: r.entries[0]?.image || null,
    shortfall: r.missing,
  })));
}
