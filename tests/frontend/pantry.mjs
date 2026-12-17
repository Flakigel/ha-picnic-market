// Offline demo, including Chromium's compatibility click after a touch.
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';

const demo = new URL('../../frontend/demo/index.html', import.meta.url);
const executablePath = process.env.CHROME || '/usr/bin/google-chrome';
const browser = await chromium.launch({ executablePath, args: ['--no-sandbox', '--font-render-hinting=none'] });
const errors = [];

async function check(label, { width = 900, lang = 'de', colorScheme = 'light', loc = '', touch = false }, run) {
  const page = await browser.newPage({ viewport: { width, height: 800 }, offline: true, reducedMotion: 'reduce',
    colorScheme, hasTouch: touch, isMobile: touch, deviceScaleFactor: 2 });
  const fail = (message) => errors.push(`${label}: ${message}`);
  page.on('pageerror', fail);
  page.on('console', (m) => { if (m.type() === 'error') fail(m.text()); });
  page.setDefaultTimeout(6000);
  try {
    const query = new URLSearchParams({ cards: 'pantry', ph: '680px', lang, loc });
    if (colorScheme === 'dark') query.set('dark', '1');
    await page.goto(`${demo}?${query}`);
    const card = page.locator('#pantry');
    await card.locator('.it').first().waitFor();
    assert.equal(await card.locator('#box.dark').count(), Number(colorScheme === 'dark'), 'wrong theme');
    await run((selector) => card.locator(selector), page);
  } catch (error) {
    fail(error.message);
  } finally {
    await page.close();
  }
}

async function expectStatus($, qty, status) {
  assert.equal(await $('#d-qty').textContent(), String(qty), 'displayed quantity');
  assert.deepEqual(await $('[data-s].on').evaluateAll((buttons) => buttons.map((b) => b.dataset.s)), [status], 'selected status');
}

async function save($) {
  await $('#d-save').click();
  await $('#sheet').waitFor({ state: 'hidden' });
}

async function tapDetails($, page, name) {
  await $('#sheet').evaluate((sheet) => {
    window.sheetClicks = [];
    sheet.addEventListener('click', (e) => window.sheetClicks.push(e.target.id || e.target.className));
  });
  await $(`.it[title="${name}"]`).tap();
  await page.evaluate(() => new Promise(requestAnimationFrame));
  assert.deepEqual(await page.evaluate(() => window.sheetClicks), [], 'tap clicked through into the new sheet');
  assert.deepEqual(await page.evaluate(() => window.__calls.filter((m) => m.type.startsWith('picnic_market/pantry/'))), [], 'tap wrote pantry data');
  await $('#sheet #d-save').waitFor();
  assert.ok((await $('#sheet').textContent()).includes(name), 'wrong item opened');
  await expectStatus($, 1, 'ok');
  await page.evaluate(() => document.fonts.ready);
  assert.equal(await $('#body, #filters, .sheet-in').count(), 3);
  assert.equal(await $('.it .nm').count(), await $('.it').count(), 'missing item names');
  const clipped = await $('#box, #body, #filters, .sheet-in, .it .nm').evaluateAll((elements) => elements
    .filter((el) => !el.clientWidth || !el.clientHeight || el.scrollWidth > el.clientWidth
      || (el.matches('.nm') && el.scrollHeight > el.clientHeight))
    .map((el) => el.id || (el.matches('.nm') ? el.textContent : el.className)));
  assert.deepEqual(clipped, [], 'clipped contents');
}

async function edit($, page) {
  const salami = $('.it[title="Salami"]');
  assert.ok(await salami.evaluate((el) => el.tabIndex >= 0), 'item missing from tab order');
  await salami.press('Enter');
  await $('#sheet #d-save').waitFor();
  await page.keyboard.press('Escape');
  await $('#sheet').waitFor({ state: 'hidden' });

  await salami.click();
  await expectStatus($, 1, 'ok');
  assert.equal(await $('#f-date').inputValue(), await page.evaluate(() => state.pantry.find((it) => it.name === 'Salami').best_before));
  for (const [step, qty, status, date] of [[-1, 0, 'empty', '2030-07-14'], [1, 1, 'ok', '']]) {
    await $(`[data-q="${step}"]`).click();
    await expectStatus($, qty, status);
    await $('#f-date').fill(date);
    await save($);
    const saved = await page.evaluate(() => state.pantry.find((it) => it.name === 'Salami'));
    assert.deepEqual([saved.qty, saved.status, saved.best_before || ''], [qty, status, date], 'persisted item');
    await salami.click();
    await expectStatus($, qty, status);
    assert.equal(await $('#f-date').inputValue(), date, 'date after reopening');
  }
  // A rejected write should leave the draft available for a retry.
  await page.evaluate(() => { handlers['picnic_market/pantry/update'] = () => { throw new Error('test rejection'); }; });
  await $('[data-q="1"]').click();
  await $('#d-save').click();
  await $('#toast.error').waitFor();
  assert.ok(await $('#d-save').isVisible(), 'failed save discarded the form');
  await expectStatus($, 2, 'ok');
}

async function filter($) {
  const low = $('[data-low]');
  const count = async () => Number((await low.allTextContents()).join('').match(/\d+/)?.[0] || 0);
  const items = () => $('.it').evaluateAll((els) => els.map((el) => el.title).sort());
  assert.equal(await count(), 3);
  for (const [room, expected] of [['Kühlschrank', 2], ['Gefrierschrank', 0], ['Vorratsschrank', 1]]) {
    await $(`[data-room="${room}"]`).click();
    assert.equal(await count(), expected, `low stock in ${room}`);
  }
  const before = await items();
  assert.ok(before.includes('Schokolade'));
  await low.click();
  assert.deepEqual(await items(), ['Kaffee']);
  await $('.it[title="Kaffee"]').click();
  await $('[data-s="ok"]').click();
  await save($);
  assert.equal(await count(), 0);
  assert.deepEqual(await items(), before, 'restocking the last low item hid the other items');
}

try {
  await check('single tap on Gurke', { width: 430, loc: 'Kühlschrank', touch: true }, ($, page) => tapDetails($, page, 'Gurke'));
  for (const width of [320, 390]) for (const lang of ['de', 'en']) for (const colorScheme of ['light', 'dark']) {
    await check(`${lang} ${colorScheme} ${width}px`, { width, lang, colorScheme, touch: true }, ($, page) => tapDetails($, page, 'Salami'));
  }
  await check('keyboard, quantity and best-before date', {}, edit);
  await check('stock filters', {}, filter);
  await check('date filter boundaries', {}, async ($, page) => {
    await page.evaluate(() => {
      for (const [name, offset] of [['Milch', 3], ['Eier', 4], ['Tomaten', -2], ['Butter', 0]]) {
        state.pantry.find((it) => it.name === name).best_before = demoDay(offset);
      }
      push();
    });
    await $('[data-due]').click();
    assert.deepEqual(await $('.it').evaluateAll((buttons) => buttons.map((el) => el.title).sort()), ['Butter', 'Joghurt', 'Milch', 'Salami']);
    assert.equal(await $('.date.past').count(), 1);
    assert.equal(await $('.date.soon').count(), 3);
    await $('[data-room="Gefrierschrank"]').click();
    assert.equal(await $('[data-due]').count(), 0);
    assert.equal(await $('.it').count(), 3);
  });
  await check('simultaneous changes and account switch', {}, async ($, page) => {
    await $('.it[title="Salami"]').click();
    await page.evaluate(() => {
      Object.assign(state.pantry.find((it) => it.name === 'Salami'), { qty: 8, best_before: '2030-10-10' });
      push();
    });
    await $('[data-s="low"]').click();
    await $('#d-save').click();
    await $('#toast.error').waitFor();
    assert.equal(await page.evaluate(() => window.__calls.filter((m) => m.type.endsWith('pantry/update')).length), 0);
    await page.locator('#pantry').evaluate((card) => card.setConfig({ ...card._config, entry_id: 'second' }));
    assert.equal(await $('#sheet').isVisible(), false);
    await $('.it[title="Salami"]').click();
    await expectStatus($, 8, 'ok');
    await save($);
    assert.equal(await page.evaluate(() => window.__calls.findLast((m) => m.type.endsWith('pantry/update')).entry_id), 'second');
  });
  await check('photo inventory scope', { width: 390, touch: true }, async ($, page) => {
    await page.locator('#pantry').evaluate((card) => card.setConfig({ ...card._config, entry_id: 'fridge-test' }));
    await $('#scan').tap();
    assert.equal(await $('#s-replace').isChecked(), false);
    await $('#f-comp').selectOption({ label: 'Tür oben' });
    // Browser-generated sample stays in the mock Home Assistant.
    const png = await page.evaluate(() => document.createElement('canvas').toDataURL().split(',')[1]);
    await $('#s-file').setInputFiles({ name: 'sample.png', mimeType: 'image/png', buffer: Buffer.from(png, 'base64') });
    const data = await (await page.waitForFunction(() => window.__calls.find((m) => m.service === 'pantry_scan')?.service_data)).jsonValue();
    assert.deepEqual([data.config_entry_id, data.location, data.compartment, data.replace], ['fridge-test', 'Kühlschrank', 'Tür oben', false]);
  });
  await check('late response after switching to wish mode', {}, async ($, page) => {
    await page.locator('#pantry').evaluate(async (card) => {
      const result = card._order(card._state.pantry[0], true);
      card.setConfig({ ...card._config, wish_mode: true });
      await result;
    });
    assert.equal(await $('#toast button').count(), 0, 'old account or mode must not offer an undo');
  });
  assert.equal(errors.length, 0, errors.join('\n'));
  console.log('✔ pantry touch, layout, keyboard, quantity, dates and stock filters');
} finally {
  await browser.close();
}
