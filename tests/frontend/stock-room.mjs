// Exercise the real touch handlers against the offline, multi-location demo.
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';

const demo = new URL('../../frontend/demo/index.html', import.meta.url);
const executablePath = process.env.CHROME || '/usr/bin/google-chrome';
const browser = await chromium.launch({ executablePath, args: ['--no-sandbox', '--font-render-hinting=none'] });
const milk = 'Frische Vollmilch 3,5 %';
const fridges = ['Siemens', 'Kühlschrank 2'];
const stores = [...fridges, 'Obst & Co', 'Vorratsschrank', 'Kellerregal', 'Gewürzregal'];

async function closeSheet(card) {
  await card.locator('#sheet > .sheet-in > .sheet-x').first().tap();
  await card.locator('#sheet').waitFor({ state: 'hidden' });
}

async function explore(market) {
  await market.locator('#home').tap();
  const room = market.locator('#sheet picnic-stock-room');
  const buttons = room.locator('button[data-store]:visible');
  const locations = () => buttons.evaluateAll((els) => els.map((el) => el.dataset.store).sort());
  await buttons.nth(5).waitFor();
  assert.deepEqual(await locations(), [...stores].sort());
  const query = room.locator('#home-q');
  await query.fill('Milch');
  await buttons.nth(2).waitFor({ state: 'hidden' });
  assert.deepEqual(await locations(), [...fridges].sort());
  await query.fill('');
  for (const [name, style] of [['Kühlschrank 2', '.secondary'], ['Kellerregal', '.rack'], ['Gewürzregal', '.rack.spices']]) {
    await buttons.nth(5).waitFor();
    await room.locator(`button[data-store="${name}"]`).tap();
    await room.locator(`.cab${style} .it`).first().waitFor();
    await room.locator('#home-back').tap();
  }
  await buttons.nth(5).waitFor();
  await closeSheet(market);

  const search = market.locator('#q');
  await search.fill('Milch');
  await search.press('Enter');
  await market.locator('[data-at-home="Milch"]').tap();
  assert.equal(await query.inputValue(), 'Milch');
  assert.deepEqual(await locations(), [...fridges].sort());
  await room.locator('[data-store="Kühlschrank 2"]').tap();
  assert.equal(await room.locator('.it').count(), 1);
  await room.locator('.it[title="Milch"]').waitFor();
  await closeSheet(market);
  await market.locator('#back').tap();
}

async function selectPantryRoom(card, wish) {
  await card.evaluate((el, config) => el.setConfig(config),
    { height: '760px', locations: fridges, wish_mode: wish });
  await card.locator('[data-low]').tap();
  await card.locator('#home').tap();
  const room = card.locator('#sheet picnic-stock-room');
  const buttons = room.locator('button[data-store]');
  await buttons.first().waitFor();
  assert.deepEqual(await buttons.evaluateAll((els) => els.map((el) => el.dataset.store).sort()), [...fridges].sort());
  await room.locator('[data-store="Kühlschrank 2"]').tap();
  await card.locator('#sheet').waitFor({ state: 'hidden' });
  assert.equal(await card.locator('.cab').count(), 1);
  await card.locator('.cab[data-name="Kühlschrank 2"] .it[title="Milch"]').tap();
  await card.locator('#d-save').waitFor();
  assert.equal(await card.locator('#f-loc').inputValue(), 'Kühlschrank 2');
  assert.equal(await card.locator('#f-comp').inputValue(), 'Fach 2');
  await closeSheet(card);
}

async function checkMilk(card, page, update) {
  const query = card.locator('#q');
  await query.fill('Vollmilch');
  await query.press('Enter');
  const badge = card.locator(`.p[title="${milk}"] button[data-stock]`);
  await badge.filter({ hasText: update ? '3 zu Hause' : '8 zu Hause' }).tap();
  const detail = card.locator('#sheet .stock-detail');
  const total = detail.locator('.stock-total');
  if (update) {
    await total.filter({ hasText: '3 zu Hause' }).waitFor();
    await page.evaluate(() => {
      state.pantry.find((p) => p.product_id === 's1001' && p.location === 'Siemens').qty = 7;
      push();
    });
  }
  await total.filter({ hasText: '8 zu Hause' }).waitFor();
  const rows = detail.locator('.stock-line');
  assert.equal(await rows.count(), 2);
  const items = await page.evaluate(() => state.pantry.filter((p) => p.product_id === 's1001'));
  for (const location of fridges) {
    const item = items.find((p) => p.location === location);
    const text = await rows.filter({ hasText: location }).innerText();
    for (const value of [item.name, item.compartment, String(item.qty)]) assert.ok(text.includes(value), text);
  }
  await rows.filter({ hasText: 'Kühlschrank 2' }).tap();
  const match = card.locator('picnic-stock-room .cab.secondary [data-comp="Fach 2"] .it.found[title="Milch"]');
  await match.waitFor();
  assert.ok(await match.evaluate((el) => {
    const rect = el.getBoundingClientRect();
    const view = el.getRootNode().getElementById('body').getBoundingClientRect();
    return rect.top >= view.top && rect.bottom <= view.bottom;
  }), 'selected item must be in view');
  await closeSheet(card);
  await badge.filter({ hasText: '8 zu Hause' }).waitFor();
}

async function checkCart(card, readOnly) {
  await card.locator('#cart').tap();
  const row = card.locator('.cart-row').filter({ hasText: milk });
  const stock = row.locator('details.cart-stock');
  assert.ok(await stock.evaluate((el) => {
    const summary = el.querySelector('summary').getBoundingClientRect();
    const parent = el.closest('.cart-name').getBoundingClientRect();
    return summary.width >= 70 && summary.right <= parent.right + 1;
  }), 'stock summary is squeezed or clipped by the cart controls');
  if (!await stock.evaluate((el) => el.open)) await stock.locator('summary').tap();
  const text = await row.locator('details.cart-stock[open]').innerText();
  for (const location of fridges) assert.ok(text.includes(location), text);
  if (readOnly) assert.equal(await row.locator('[data-plus], [data-minus]').count(), 0);
  await closeSheet(card);
}

async function check(width, wish) {
  const page = await browser.newPage({ viewport: { width, height: 844 }, hasTouch: true, isMobile: true,
    deviceScaleFactor: 2, offline: true, reducedMotion: 'reduce', colorScheme: wish ? 'dark' : 'light' });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.setDefaultTimeout(6000);
  try {
    await page.goto(`${demo}?cards=market,search,pantry&home${wish ? '&dark&wish' : ''}`);
    const market = page.locator('#market');
    const search = page.locator('#search');
    await market.locator('[data-dept]').first().waitFor();
    assert.ok(await market.evaluate((card) => {
      const title = card.shadowRoot.getElementById('title');
      const original = title.textContent;
      const fits = ['Unser Markt', 'Wunsch-Markt'].every((name) => {
        title.textContent = name;
        return title.clientWidth >= title.scrollWidth - 1 && title.clientHeight >= title.scrollHeight - 1;
      });
      title.textContent = original;
      return fits;
    }), 'market title cropped next to pantry and search controls');
    await explore(market);
    await checkMilk(market, page, true);
    await checkMilk(search, page, false);
    await checkCart(market, wish);
    await checkCart(search, false);
    await checkCart(page.locator('#pantry'), wish);
    await selectPantryRoom(page.locator('#pantry'), wish);
    const writes = await page.evaluate(() => window.__calls.filter((m) =>
      /^picnic_market\/(cart|wish|pantry)\//.test(m.type)));
    assert.deepEqual(writes, [], 'inspecting stock triggered a cart, wish or inventory action');
    assert.deepEqual(errors, [], 'browser errors');
  } finally {
    await page.close();
  }
}

try {
  await check(422, false); // 390 px card inside demo padding
  await check(390, false);
  await check(320, true);
  console.log('Stock room, live product counts and cart details passed.');
} finally {
  await browser.close();
}
