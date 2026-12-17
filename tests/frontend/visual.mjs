// Offline layout and keyboard regressions. Run with CHROME=/path/to/chromium node tests/frontend/visual.mjs
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';

const demo = new URL('../../frontend/demo/index.html', import.meta.url);
const executablePath = process.env.CHROME || '/usr/bin/google-chrome';
const browser = await chromium.launch({ executablePath, args: ['--no-sandbox', '--font-render-hinting=none'] });
const errors = [];

function inspectMarket(card, { lang, dark }) {
  const root = card.shadowRoot;
  const all = (selector) => [...root.querySelectorAll(selector)];
  const issues = [];
  const visible = (el) => el?.checkVisibility({ opacityProperty: true, visibilityProperty: true })
    && el.getBoundingClientRect().width > 0 && el.getBoundingClientRect().height > 0;
  const overlaps = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
  const id = (el) => el.dataset.dept || el.dataset.kiosk || el.className;
  if (root.querySelector('#box').classList.contains('dark') !== dark) issues.push('wrong theme');
  if (root.querySelector('[data-dept="fruit"] .nm')?.textContent !== (lang === 'de' ? 'Obst' : 'Fruit')) issues.push('wrong language');
  for (const el of [document.documentElement, card, ...all('ha-card, #box, .head, #body, .plan')]) {
    if (el.scrollWidth > el.clientWidth) issues.push(`horizontal overflow in ${el.id || el.tagName + '.' + el.className}`);
  }
  const standard = all('.dept[data-dept]:not(.promo)');
  if (standard.length !== 17 || new Set(standard.map(id)).size !== 17) issues.push('expected 17 distinct departments');
  for (const dept of standard) {
    const icons = dept.querySelectorAll('.emo svg');
    if (icons.length !== 1 || !visible(icons[0]) || !icons[0].getBBox().width) issues.push(`${id(dept)}: missing illustration`);
  }
  const tiles = all('.dept, .checkout');
  for (const dept of all('.dept')) {
    const name = dept.querySelector('.nm');
    if (dept.matches('.narrow .kiosk') && !visible(name)) continue;
    if (!visible(name) || !name.textContent.trim()) {
      issues.push(`${id(dept)}: missing name`);
      continue;
    }
    // Glyphs can exceed the line box when overflow is visible, without being clipped.
    const rect = name.getBoundingClientRect();
    const tile = dept.getBoundingClientRect();
    const clipped = getComputedStyle(dept).overflow !== 'visible'
      && (rect.left < tile.left || rect.top < tile.top || rect.right > tile.right || rect.bottom > tile.bottom);
    if (clipped || name.scrollWidth > name.clientWidth || (getComputedStyle(name).overflowY !== 'visible' && name.scrollHeight > name.clientHeight)) {
      issues.push(`${id(dept)}: clipped name "${name.textContent}"`);
    }
    for (const other of tiles) {
      if (other !== dept && overlaps(rect, other.getBoundingClientRect())) {
        issues.push(`${id(dept)} name covers ${id(other)}`);
      }
    }
  }
  const contents = all('.dept .nm, .dept .emo svg, .checkout .total').filter(visible);
  for (const sign of all('.sign')) {
    for (const item of contents) {
      if (overlaps(sign.getBoundingClientRect(), item.getBoundingClientRect())) {
        issues.push(`aisle ${sign.textContent} covers ${id(item.closest('.dept, .checkout'))}`);
      }
    }
  }
  return issues;
}

async function check(width, lang, colorScheme, sidebar = false) {
  const label = `${lang} ${colorScheme} ${width}px${sidebar ? ' / 320px card' : ''}`;
  const fail = (message) => errors.push(`${label}: ${message}`);
  const page = await browser.newPage({ viewport: { width, height: 900 }, colorScheme, reducedMotion: 'reduce', offline: true });
  page.on('pageerror', fail);
  page.on('console', (m) => { if (m.type() === 'error') fail(m.text()); });
  try {
    const dark = colorScheme === 'dark';
    await page.goto(`${demo}?cards=market&lang=${lang}${dark ? '&dark' : ''}`);
    const market = page.locator('#market');
    if (sidebar) {
      await page.addStyleTag({ content: '#wrap { max-width:320px }' });
      await market.locator('#box.narrow').waitFor();
    }
    await market.locator('.checkout .n').filter({ hasText: /^4$/ }).waitFor();
    await page.evaluate(() => document.fonts.ready);
    (await market.evaluate(inspectMarket, { lang, dark })).forEach(fail);
    // Navigate through the real tab order, including the shadow root.
    const checkout = market.locator('.checkout:focus');
    const controls = await market.locator('button, input, [tabindex]').count();
    for (let i = 0; i < controls && !await checkout.count(); i++) await page.keyboard.press('Tab');
    if (!await checkout.count()) return fail('checkout missing from tab order');
    await page.keyboard.press('Enter');
    await market.locator('#sheet .cart-row').first().waitFor();
    if (!await market.locator('#sheet .sheet-x:focus').count()) fail('focus did not enter the cart');
    if (await market.locator('#sheet .sheet-in').evaluate((sheet) => sheet.scrollWidth > sheet.clientWidth)) fail('cart overflow');
    await page.keyboard.press('Escape');
    if (!await checkout.count()) fail('focus did not return to checkout');
    if (sidebar) {
      // Only a cart update, without refreshing the pantry or the department list.
      const current = await market.evaluate((card) => {
        const previous = card._state;
        card.picnicState({ ...previous, cart: { ...previous.cart, count: 99, total: 70 } });
        const till = card.shadowRoot.querySelector('.checkout');
        return !!till.querySelector('.bar.over') && till.querySelector('.n').textContent === '99'
          && till.querySelector('.sum').textContent.includes('70') && card.shadowRoot.activeElement === till;
      });
      if (!current) fail('cart-only update lost the budget warning or keyboard focus');
    }
  } catch (error) {
    throw new Error(`${label}: ${error.message}`, { cause: error });
  } finally {
    await page.close();
  }
}

try {
  for (const lang of ['de', 'en']) {
    for (const mode of ['light', 'dark']) {
      for (const width of [320, 390, 640, 700, 940, 1100]) await check(width, lang, mode);
      await check(1100, lang, mode, true);
    }
  }
  assert.equal(errors.length, 0, errors.join('\n'));
  console.log('✔ market layout and keyboard checkout in all 28 configurations');
} finally {
  await browser.close();
}
