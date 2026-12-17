import assert from 'node:assert/strict';
import { stockFor, shoppingNeeds } from '../../frontend/src/stock-index.js';

const milk = { uid: 'a', name: 'Milch', product_id: 's1001', location: 'Kühlschrank', qty: 2, status: 'low' };
const extra = { uid: 'b', name: 'Vollmilch', product_id: 's1001', location: 'Vorrat', qty: 3, status: 'ordered' };
const batch = { uid: 'c', name: 'Milch', product_id: 's1001', location: 'Vorrat', best_before: '2027-01-03' };
const empty = { uid: 'd', name: 'Milch', product_id: 's1001', qty: 9, status: 'empty' };
const other = { uid: 'e', name: 'Milch', product_id: 's1002', qty: 4 };
const unlinked = { uid: 'f', name: 'Milch', qty: 7 };
const pantry = Object.freeze([milk, extra, batch, empty, unlinked, other].map(Object.freeze));
const state = {
  pantry,
  cart: { lines: [{ id: 's1001', name: 'Frische Vollmilch 3,5 %', count: 10 }] },
  staples: [{ id: 'name:Milch', product_id: 's1001', name: 'Milch', count: 52 }],
};

// Exact IDs include other locations and names, never an unlinked namesake,
// another variety, old quantities on empty rows or the cart's order count.
const found = stockFor(state, state.cart.lines[0]);
assert.deepEqual(found, { qty: 6, low: true, ordered: true, entries: [milk, extra, batch, empty], match: 'id' });
assert.equal(found.entries[0], milk);
assert.equal(stockFor(state, state.staples[0]), found);
assert.equal(stockFor(state, { id: 's1001' }), found);
assert.equal(stockFor(state, { id: 's1002', name: 'Milch' }).qty, 4);
assert.equal(stockFor(state, { id: 's1002', product_id: 's1001', name: 'Milch' }), null);
assert.equal(stockFor(state, { id: 's1003', name: 'Milch', staple_id: 's1001' }), null);
assert.equal(stockFor(state, { id: 'name:Milch', name: 'Milch' }), null);

// The missing board carries a row UID. Its live ID takes priority over stale
// tile fields. A row without an ID remains identifiable even in a name clash.
assert.equal(stockFor(state, { uid: 'a', id: 's1002', name: 'Alt' }), found);
assert.deepEqual(stockFor(state, { uid: 'f', id: 'name:Milch', name: 'Milch' }).entries, [unlinked]);
assert.equal(stockFor(state, { uid: 'gone', id: 's1001' }), null);

const cheese = { uid: 'g', name: 'Bio   Käse' };
const spare = { uid: 'h', name: 'bio käse', qty: 2 };
const handmade = { pantry: [cheese, spare] };
const same = stockFor(handmade, { id: 's1005', name: ' BIO\u00a0KA\u0308SE ' });
assert.deepEqual(same, { qty: 3, low: false, ordered: false, entries: [cheese, spare], match: 'name' });
assert.equal(stockFor(handmade, { uid: 'g' }), same);
assert.equal(stockFor(handmade, { id: 'name:Bio Käse' }), same);
for (const name of ['Käse', 'Bio Käse 200 g', 'Bio-Käse', 'Bio Kase', '']) {
  assert.equal(stockFor(handmade, { name }), null);
}
assert.equal(stockFor({ pantry: [milk, unlinked] }, { name: 'Milch' }).qty, 9);
assert.equal(stockFor({ pantry: [milk, unlinked] }, { id: 's1002', name: 'Milch' }), null);

const ordered = { name: 'Salz', status: 'ordered', qty: 0 };
assert.deepEqual(stockFor({ pantry: [ordered] }, ordered),
  { qty: 0, low: false, ordered: true, entries: [ordered], match: 'name' });
assert.equal(stockFor({ pantry: [empty] }, { id: 's1001' }).qty, 0);
assert.equal(stockFor({}, milk), null);
assert.equal(stockFor(state, null), null);

// A cart-only update reuses the index. A pantry patch creates a new array.
assert.equal(stockFor({ pantry }, { id: 's1001' }), found);
assert.equal(stockFor({ pantry: [{ ...milk, qty: 8 }] }, { id: 's1001' }).qty, 8);
assert.equal(found.qty, 6);
// A spare in a second fridge or an outstanding order covers this stop.
// A mere namesake at a different location must not hide an explicit warning.
assert.deepEqual(shoppingNeeds({ pantry: [milk, batch, empty] }), []);
assert.deepEqual(shoppingNeeds({ pantry: [empty, { ...extra, qty: 0 }] }), []);
assert.deepEqual(shoppingNeeds({ pantry: [milk, empty, unlinked, other] }), [milk]);
assert.deepEqual(shoppingNeeds({ pantry: [empty, { ...batch, qty: 0 }] }), [empty]);
const local = { ...unlinked, status: 'low' };
assert.deepEqual(shoppingNeeds({ pantry: [batch, local] }), [local]);
console.log('Stock index checks passed.');
