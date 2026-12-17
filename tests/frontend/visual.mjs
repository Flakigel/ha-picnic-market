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
    await page.goto(`${demo}?cards=market&map&lang=${lang}${dark ? '&dark' : ''}`);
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

// The HA toolbar plus the iOS status bar occupy more than the configured 56px.
async function checkPanel(width, height) {
  const page = await browser.newPage({ viewport: { width, height }, isMobile: true, hasTouch: true, offline: true, reducedMotion: 'reduce' });
  page.on('pageerror', (error) => errors.push(`mobile ${width}: ${error}`));
  try {
    await page.goto(`${demo}?cards=market&map&lang=de&h=calc(100vh%20-%2056px)`);
    await page.addStyleTag({ content: 'body::before { content:""; display:block; height:103px } #wrap { margin:0; padding:0; --safe-area-inset-bottom:34px }' });
    const market = page.locator('#market');
    await market.locator('.routebtn').waitFor();
    await market.evaluate((card) => {
      const state = card._state;
      card.picnicState({ ...state, pantry: [...state.pantry, { name: 'Gouda', status: 'low' }] });
      window.dispatchEvent(new Event('resize'));
    });
    // Scroll all the way down in landscape before returning to portrait.
    for (const phase of width === 390 ? ['portrait', 'landscape', 'restored'] : ['portrait']) {
      if (phase !== 'portrait') await page.setViewportSize(phase === 'landscape' ? { width: height, height: width } : { width, height });
      const issues = await market.evaluate(async (card) => {
        await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        const issues = [];
        const root = card.shadowRoot;
        const body = root.querySelector('#body');
        const rect = (selector) => root.querySelector(selector).getBoundingClientRect();
        const inside = (selector, outer) => {
          const r = rect(selector);
          if (!r.width || !r.height || r.top < outer.top - 1 || r.bottom > outer.bottom + 1
            || r.left < outer.left - 1 || r.right > outer.right + 1) issues.push(`${selector} clipped or outside its bounds`);
        };
        if (rect('#box').top < 103 || rect('#box').bottom > innerHeight - 34 + 1) issues.push('panel outside safe area');
        inside('#body', rect('#box'));
        if (innerHeight > innerWidth) {
          for (const id of ['meat', 'fish', 'cheese']) inside(`[data-dept="${id}"]`, rect('#body'));
          for (const badge of ['.b-need', '.b-red']) inside(`[data-dept="cheese"] ${badge}`, rect('[data-dept="cheese"]'));
        }
        if (innerHeight >= 844) {
          if (body.scrollHeight > body.clientHeight + 1) issues.push('unexpected vertical scroll');
        } else body.scrollTop = body.scrollHeight;
        inside('.routebtn', rect('#body'));
        return issues;
      });
      issues.forEach((issue) => errors.push(`mobile ${width}×${height} ${phase}: ${issue}`));
    }
  } finally {
    await page.close();
  }
}

async function checkTour() {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, offline: true, reducedMotion: 'reduce' });
  page.on('pageerror', (error) => errors.push(`tour: ${error}`));
  try {
    await page.goto(`${demo}?cards=market&lang=de&h=calc(100vh%20-%2056px)`);
    const market = page.locator('#market');
    const departments = (view) => market.locator(`${view} .dept[data-dept]:not(.promo):visible`).evaluateAll((els) => els.map((el) => el.dataset.dept));
    await market.locator('.tour .checkout').waitFor();
    assert.equal(await market.locator('.plan.live').count(), 0, 'respect reduced motion on first entry');
    const seen = new Set();
    for (let aisle = 0; aisle < 3; aisle++) {
      if (aisle) await market.locator('[data-turn="1"]').tap();
      await market.locator('.tour .dept[data-dept]').first().waitFor();
      await market.locator('.checkout').waitFor();
      await market.locator('.routebtn').waitFor();
      for (const id of await departments('.tour')) seen.add(id);
    }
    assert.equal(seen.size, 17, 'tour must cover all departments');
    for (let i = 0; i < 2; i++) await market.locator('[data-turn="-1"]').tap();
    await market.locator('.tour [data-dept="meat"]').tap();
    await market.locator('#title').filter({ hasText: /Fleisch/ }).waitFor();
    await market.locator('#back').tap();
    await market.locator('.tour [data-dept="meat"]').waitFor();
    await market.locator('.viewbtn').tap();
    await market.locator('.floor .checkout').waitFor();
    assert.deepEqual(new Set(await departments('.floor')), seen, 'overview and tour departments must match');
    await market.locator('.viewbtn').tap();
    await market.locator('.tour .checkout').waitFor();
    await market.locator('.routebtn').tap();
    await market.locator('#title').filter({ hasText: /Gemüse/ }).waitFor();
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
  for (const [width, height] of [[390, 844], [430, 932], [375, 667]]) await checkPanel(width, height);
  await checkTour();
  assert.equal(errors.length, 0, errors.join('\n'));
  console.log('✔ 28 market layouts with keyboard checkout, 3 mobile panels, rotation and aisle tour');
} finally {
  await browser.close();
}
