// The hub replaces the pantry array on each inventory update. Cart and offer
// updates can reuse the same index, including its read-only lists of batches.
const inventories = new WeakMap();

function productId(value) {
  return typeof value === 'string' && !value.startsWith('name:') ? value : '';
}

export function nameKey(name) {
  return typeof name === 'string' ? name.normalize('NFC').trim().replace(/\s+/gu, ' ').toLowerCase() : '';
}

function stock(match) {
  return { qty: 0, low: false, ordered: false, entries: [], match };
}

function include(result, item) {
  // An outstanding order does not change how much is still at home.
  const qty = item.qty ?? 1;
  if (item.status !== 'empty' && Number.isSafeInteger(qty) && qty > 0) result.qty += qty;
  if (item.status === 'low') result.low = true;
  if (item.status === 'ordered') result.ordered = true;
  result.entries.push(item);
  return result;
}

function indexFor(pantry) {
  const cached = inventories.get(pantry);
  if (cached) return cached;
  const byId = new Map(), byName = new Map(), byUid = new Map();
  for (const item of pantry) {
    if (!item) continue;
    if (item.uid) byUid.set(item.uid, item);
    const id = productId(item.product_id);
    if (id) {
      if (!byId.has(id)) byId.set(id, stock('id'));
      include(byId.get(id), item);
    }
    const key = nameKey(item.name);
    if (!key) continue;
    if (!byName.has(key)) byName.set(key, { ids: new Set(), result: stock('name') });
    const group = byName.get(key);
    if (id) group.ids.add(id);
    include(group.result, item);
  }
  const index = { byId, byName, byUid };
  inventories.set(pantry, index);
  return index;
}

/** Match all locations and dated batches of a product, or null if unknown. */
export function stockFor(state, product) {
  if (!product || !Array.isArray(state?.pantry)) return null;
  const { byId, byName, byUid } = indexFor(state.pantry);
  // Missing-item tiles refer to a particular pantry row, which can change
  // while a shelf is open. Never substitute another row for a deleted one.
  const own = product.uid ? byUid.get(product.uid) : null;
  if (product.uid && !own) return null;
  const row = own || product;
  const preferred = productId(row.product_id);
  const listed = productId(row.id);
  if (preferred && listed && preferred !== listed) return null;
  const id = preferred || listed;
  if (id && byId.has(id)) return byId.get(id);

  const alias = typeof row.id === 'string' && row.id.startsWith('name:') ? row.id.slice(5) : '';
  const group = byName.get(nameKey(row.name || alias));
  // No ID hit above: a known different ID rules out even a perfect name hit.
  if (group && group.ids.size <= (id ? 0 : 1)) return group.result;
  return own ? include(stock('id'), own) : null;
}

// A local warning still belongs on the cabinet, even when another batch
// covers the household. Only a shared Picnic ID may hide a shopping stop.
export function shoppingNeeds(state) {
  const seen = new Set();
  return (state?.pantry || []).filter((row) => {
    if (row.status !== 'low' && row.status !== 'empty') return false;
    const id = productId(row.product_id);
    if (!id) return true;
    if (seen.has(id)) return false;
    seen.add(id);
    const group = stockFor(state, row);
    return !group?.ordered && !group?.entries.some((it) =>
      (!it.status || it.status === 'ok') && (it.qty ?? 1) > 0);
  });
}
