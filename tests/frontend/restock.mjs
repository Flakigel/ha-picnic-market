// The offline demo records every command and pushes a fresh snapshot after each change.
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';

const demo = new URL('../../frontend/demo/index.html', import.meta.url);
const executablePath = process.env.CHROME || '/usr/bin/google-chrome';
const browser = await chromium.launch({ executablePath, args: ['--no-sandbox', '--font-render-hinting=none'] });

async function writes(page) {
  return page.evaluate(() => window.__calls
    .filter((m) => /^picnic_market\/(cart|wish|stock_target|pantry)\//.test(m.type))
    .map((m) => {
      const action = m.type.slice('picnic_market/'.length);
      if (action === 'stock_target/set') return [action, m.uid ?? [m.name, m.product_id], m.minimum, m.expected];
      return [action, m.product_id, m.count ?? 1];
    }));
}

async function checkLayout(sheet) {
  assert.ok(await sheet.locator('.sheet-in').evaluate((panel) => {
    const bounds = panel.getBoundingClientRect();
    return panel.scrollWidth <= panel.clientWidth + 1 &&
      [...panel.querySelectorAll('[data-plan-id], button, input')].every((el) => {
        const rect = el.getBoundingClientRect();
        return !rect.width || (rect.left >= bounds.left - 1 && rect.right <= bounds.right + 1);
      });
  }), 'sheet content or actions overflow horizontally');
}

async function check(width, wish = false) {
  const page = await browser.newPage({ viewport: { width, height: 844 }, isMobile: true, hasTouch: true,
    deviceScaleFactor: 2, offline: true, reducedMotion: 'reduce', colorScheme: wish ? 'dark' : 'light' });
  page.setDefaultTimeout(6000);
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  try {
    await page.goto(`${demo}?cards=market&home&targets${wish ? '&dark&wish' : ''}`);
    const market = page.locator('#market');
    const sheet = market.locator('#sheet');
    const row = (id) => sheet.locator(`[data-plan-id="${id}"]`);
    const expected = [];
    await market.locator('[data-dept]').first().waitFor();
    await market.locator('#home').tap();
    await sheet.locator('[data-list-open]').tap();
    for (const id of ['s1001', 's1015', 's1018', 's1003']) await row(id).waitFor();
    const tomatoes = sheet.locator('[data-plan-id="s1010"][data-manual]');
    await tomatoes.filter({ hasText: 'Leer' }).waitFor();
    assert.equal(await tomatoes.locator('[data-fill]').count(), 0, 'manual items have no target quantity');
    if (!wish) await tomatoes.locator('[data-goal]').waitFor();
    await checkLayout(sheet);
    assert.deepEqual(await writes(page), [], 'opening the list must not submit changes');
    if (wish) {
      assert.equal(await sheet.locator('[data-fill], [data-goal]').count(), 0);
    } else {
      // Milk already has two units in the cart. Coffee is covered by stock alone.
      assert.equal(await row('s1001').locator('[data-fill]').count(), 0);
      assert.equal(await row('s1018').locator('[data-fill]').count(), 0);
      for (const [id, missing] of [['s1015', 1], ['s1003', 2]]) {
        const fill = row(id).locator('[data-fill]');
        await fill.tap();
        await fill.waitFor({ state: 'hidden' });
        const command = await page.evaluate(() => window.__calls.filter((m) => m.type === 'picnic_market/cart/add').at(-1));
        assert.equal(command.stock_target_uid, id === 's1015' ? 'goal-pasta' : 'goal-yogurt');
        expected.push(['cart/add', id, missing]);
        assert.deepEqual(await writes(page), expected, 'one cart command for the exact shortfall');
      }

      const pasta = row('s1015');
      await pasta.locator('[data-goal]').tap();
      const minimum = sheet.locator('#goal-min');
      assert.equal(await minimum.inputValue(), '8');
      await minimum.fill('9');
      await checkLayout(sheet);
      assert.deepEqual(await writes(page), expected, 'editing without saving must not change the target');
      await sheet.locator('#goal-save').tap();
      await pasta.locator('[data-fill]').waitFor();
      expected.push(['stock_target/set', 'goal-pasta', 9, 8]);
      assert.deepEqual(await writes(page), expected);
      await pasta.locator('[data-goal]').tap();
      assert.equal(await minimum.inputValue(), '9');
      await sheet.locator('#goal-remove').tap();
      await row('s1001').waitFor();
      await pasta.waitFor({ state: 'detached' });
      expected.push(['stock_target/set', 'goal-pasta', 0, 9]);
      assert.deepEqual(await writes(page), expected);

      await sheet.locator('#target-q').fill('Butter');
      const butter = row('s1004');
      await butter.locator('[data-goal]').tap();
      await minimum.fill('5');
      assert.deepEqual(await writes(page), expected, 'searching or entering a new minimum changed the list');
      await sheet.locator('#goal-save').tap();
      await butter.locator('[data-fill]').waitFor();
      expected.push(['stock_target/set', ['Butter', 's1004'], 5, 0]);
      assert.deepEqual(await writes(page), expected, 'creating a target must not order the shortfall');
    }

    await sheet.locator('.sheet-x').first().tap();
    await sheet.waitFor({ state: 'hidden' });
    const query = market.locator('#q');
    await query.fill('Milch');
    await query.press('Enter');
    const milk = market.locator('.p[title="Frische Vollmilch 3,5 %"]');
    await milk.locator('[data-stock]').filter({ hasText: '3 zu Hause' }).waitFor();
    const name = milk.locator('.name');
    await name.tap();
    if (wish) {
      await page.waitForFunction(() => state.wishes.some((w) => w.product_id === 's1001'));
      expected.push(['wish/add', 's1001', 1]);
    } else {
      await sheet.locator('[data-duplicate]').waitFor();
      await checkLayout(sheet);
      await sheet.locator('#dup-cancel').tap();
      await sheet.waitFor({ state: 'hidden' });
      assert.deepEqual(await writes(page), expected, 'cancelled duplicate was added');
      await name.tap();
      await sheet.locator('#dup-add').tap();
      await page.waitForFunction(() => state.cart.lines.find((p) => p.id === 's1001')?.count === 3);
      expected.push(['cart/add', 's1001', 1]);
    }
    assert.deepEqual(await writes(page), expected);
    assert.deepEqual(errors, [], 'browser errors');
  } finally {
    await page.close();
  }
}

async function checkCartAndAccess() {
  const page = await browser.newPage({ viewport: { width: 320, height: 844 }, isMobile:true,
    hasTouch:true, offline:true, reducedMotion:'reduce' });
  page.setDefaultTimeout(7500);
  const errors = [];
  page.on('pageerror', (err) => errors.push(err.message));
  try {
    await page.goto(`${demo}?cards=market,pantry&home&targets`);
    const market = page.locator('#market');
    const sheet = market.locator('#sheet');
    await market.locator('[data-dept]').first().waitFor();
    await market.locator('.checkout').tap();
    const plus = sheet.locator('[data-plus="s1001"]');
    await plus.tap();
    await sheet.locator('#dup-cancel').tap();
    await plus.waitFor();
    assert.deepEqual(await writes(page), []);
    await plus.tap();
    await sheet.locator('#dup-add').tap();
    await page.waitForFunction(() => state.cart.lines[0].count === 3);
    await sheet.locator('.sheet-x').tap();
    const pantry = page.locator('#pantry');
    await pantry.locator('#home').tap();
    await pantry.locator('[data-list-open]').tap();
    const pasta = pantry.locator('[data-plan-id="s1015"]');
    await pasta.locator('[data-fill]').waitFor();
    await page.evaluate(() => {
      state.cart.available = false;
      push();
    });
    await pasta.filter({ hasText:'Wagen prüfen' }).waitFor();
    assert.equal(await pasta.locator('[data-fill]').count(),0);
    await page.evaluate(() => {
      state.cart.available = true;
      state.stock_targets_read_only = true;
      push();
    });
    await pasta.filter({ hasText:'Fehlt 1' }).waitFor();
    assert.equal(await pantry.locator('[data-goal], [data-fill]').count(),0);
    assert.deepEqual(await writes(page), [['cart/add','s1001',1]]);
    assert.deepEqual(errors,[]);
  } finally { await page.close(); }
}

try {
  await checkCartAndAccess();
  await check(390);
  await check(320);
  await check(320, true);
  console.log('Restock amounts, target editing, duplicate checks and wish mode passed.');
} finally {
  await browser.close();
}
