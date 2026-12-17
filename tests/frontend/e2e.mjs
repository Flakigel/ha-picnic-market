// Browser test of the three cards against the demo page (mocked Home Assistant).
// Run: node tests/frontend/e2e.mjs [--shots]
import { chromium } from 'playwright-core';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
// Exercise the full overview here. visual.mjs covers the default entrance and the three aisles.
const demo = (q = '') => `file://${root}/frontend/demo/index.html${q}${q ? '&' : '?'}map`;
const shots = process.argv.includes('--shots');
const executablePath = process.env.CHROME || '/usr/bin/google-chrome';
let failed = 0;
const ok = (cond, msg) => { console.log(`${cond ? '✔' : '✘'} ${msg}`); if (!cond) failed++; };

const browser = await chromium.launch({ executablePath, args: ['--no-sandbox', '--font-render-hinting=none'] });
const errors = [];
const open = async (q, viewport = { width: 1100, height: 900 }, opts = {}) => {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 2, hasTouch: !!opts.touch, isMobile: !!opts.touch });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(demo(q));
  await page.waitForTimeout(400);
  return page;
};
const calls = (page, type) => page.evaluate((t) => window.__calls.filter((c) => c.type === t), type);
const center = async (loc) => { const b = await loc.boundingBox(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; };
const mouseDrag = async (page, from, to) => {
  const a = await center(from); const b = await center(to);
  await page.mouse.move(a.x, a.y); await page.mouse.down();
  for (let i = 1; i <= 12; i++) await page.mouse.move(a.x + ((b.x - a.x) * i) / 12, a.y + ((b.y - a.y) * i) / 12);
  await page.mouse.up(); await page.waitForTimeout(350);
};

// A dashboard can tear down every card before recreating the next view.
{
  const page = await open('?cards=market,search,pantry');
  const cycle = await page.evaluate(() => {
    const wrap = document.getElementById('wrap');
    const cards = [...wrap.children];
    window.__hass.states['sensor.picnic_a'].state = new Date(Date.now() + 40 * 60000).toISOString();
    for (let i = 0; i < 5; i++) {
      cards.forEach((card) => card.remove());
      cards.forEach((card) => wrap.appendChild(card));
    }
    return { active: subs.size, started: window.__calls.filter((m) => m.type === 'picnic_market/subscribe').length };
  });
  ok(cycle.active === 1 && cycle.started === 1, 'connection: five quick view changes still use one subscription');
  ok(await page.locator('#market .slot.soon').isVisible(), 'connection: delivery countdown refreshes when reopening the dashboard');
  await page.evaluate(() => document.getElementById('wrap').replaceChildren());
  await page.waitForFunction(() => subs.size === 0, undefined, { timeout: 8000 });
  ok(await page.evaluate(() => subs.size === 0), 'connection: the last subscription closes after the grace period');
  await page.close();
}

// ---------------------------------------------------------------- market
{
  const page = await open('?cards=market&h=700px');
  const market = page.locator('#market');
  ok(await market.locator('.dept').count() === 20, 'market: floor plan with all departments and the two stands');
  ok(await market.locator('.sign').count() === 5 && await market.locator('.door').count() === 2, 'market: numbered aisles, entrance and exit');
  ok((await market.locator('[data-dept="dairy"] .b-need').textContent()) === 'fehlt 1', 'market: pantry items running low mark their department');
  ok(await market.locator('.dept.shelf.offer').count() >= 1, 'market: a shelf with an offer gets a red head');
  const overlap = await market.evaluate((el) => { const r = [...el.shadowRoot.querySelectorAll('.dept, .checkout')].map((d) => d.getBoundingClientRect());
    return r.some((a, i) => r.some((b, k) => k > i && a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1)); });
  ok(!overlap, 'market: nothing on the floor overlaps');
  ok((await market.locator('.checkout .n').textContent()) === '4', 'market: checkout shows the cart count');
  if (shots) await page.locator('#market').screenshot({ path: `${root}/docs/images/market.png` });
  ok(await market.locator('.walker').count() === 2, 'market: customers stroll through the aisles');
  ok((await market.locator('.checkout .of').textContent()).includes('60') && await market.locator('.checkout .bar.over').count() === 0, 'market: budget bar at the checkout (helper entity)');
  ok(/bestellen bis .* noch 5 h \d+ min/.test(await market.locator('.slot').textContent()), 'market: delivery slot with countdown to the order deadline');
  // shopping route: three departments miss something (vegetables, coffee, butter)
  ok((await market.locator('.routebtn').textContent()).includes('3 Stopps'), 'market: route button counts the stops');
  await market.locator('.routebtn').click();
  await page.waitForTimeout(200);
  ok(await market.locator('.stopno').count() === 3 && await market.locator('.path polyline').count() === 1, 'market: route shows numbered stops and the way');
  await page.waitForTimeout(1500);
  ok((await market.locator('#title').textContent()).includes('Gemüse'), 'market: route drives to the first stop in walking order');
  ok((await market.locator('.board .rail').first().textContent()).includes('Fehlt'), 'market: the stop shows what is missing first');
  const reorders = (await calls(page, 'picnic_market/pantry/reorder')).length;
  await market.locator('.board .p').first().click();
  await page.waitForTimeout(300);
  ok((await calls(page, 'picnic_market/pantry/reorder')).length === reorders + 1, 'market: tapping a missing item reorders it');
  ok((await market.locator('#next').textContent()).includes('1/3'), 'market: next-stop button with progress');
  await market.locator('#next').click(); await page.waitForTimeout(1700);
  ok((await market.locator('#title').textContent()).includes('Frühstück'), 'market: second stop');
  await market.locator('#next').click(); await page.waitForTimeout(1700);
  ok((await market.locator('#next').textContent()).includes('Kasse'), 'market: last stop leads to the checkout');
  await market.locator('#next').click(); await page.waitForTimeout(900);
  ok(await market.locator('.cart-row').count() >= 3, 'market: the route ends with the cart at the checkout');
  await market.locator('.sheet-x').click();
  // Closing the sheet may leave the cursor right on the lower edge of the
  // dairy counter. Keep its hit box fixed throughout the hover animation.
  const dairyTile = market.locator('[data-dept="dairy"]');
  await page.mouse.move(0, 0);
  const tileBox = await dairyTile.boundingBox();
  await page.mouse.move(tileBox.x + tileBox.width / 2, tileBox.y + tileBox.height - 1);
  const stationary = await dairyTile.evaluate(async (el) => {
    const top = el.getBoundingClientRect().top;
    for (let frame = 0; frame < 12; frame++) {
      await new Promise(requestAnimationFrame);
      if (Math.abs(el.getBoundingClientRect().top - top) > 0.1) return false;
    }
    return el.matches(':hover');
  });
  ok(stationary, 'market: the dairy counter stays under the cursor after closing the cart');
  await dairyTile.click();
  await page.waitForTimeout(1200);
  ok(await market.locator('.board').count() >= 4, 'market: dairy aisle has shelves');
  ok(await market.locator('.board .p:not(.placeholder)').count() > 2, 'market: shelves are filled from the search');
  if (shots) await page.locator('#market').screenshot({ path: `${root}/docs/images/market-aisle.png` });
  const before = (await calls(page, 'picnic_market/cart/add')).length;
  await market.locator('.board[data-board="2"] .p:not(.placeholder)').first().click();
  await page.waitForTimeout(300);
  ok((await calls(page, 'picnic_market/cart/add')).length === before + 1, 'market: tap puts a product into the cart');
  await mouseDrag(page, market.locator('.board[data-board="2"] .p:not(.placeholder)').nth(1), market.locator('#cart'));
  ok((await calls(page, 'picnic_market/cart/add')).length === before + 2, 'market: drag into the cart adds it');
  await market.locator('#cart').click();
  await page.waitForTimeout(200);
  ok(await market.locator('.cart-row').count() >= 3, 'market: cart sheet lists the lines');
  await market.locator('[data-plus]').first().click();
  await page.waitForTimeout(250);
  ok((await calls(page, 'picnic_market/cart/add')).length === before + 3, 'market: + in the cart sheet adds one more');
  await market.locator('.sheet-x').click();
  await market.locator('#q').fill('Spaghetti'); await market.locator('#q').press('Enter');
  await page.waitForTimeout(400);
  ok(await market.locator('[data-jump="pasta"]').count() === 1, 'market: search shows where the product lies');
  await page.evaluate(() => { const c = document.getElementById('market'); c.setConfig({ height: '700px', animations: false, start_in_3d: false }); c.hass = window.__hass; });
  ok((await market.locator('#back').textContent()).includes('Milch'), 'back: the button names where it leads, here the department you searched from');
  await market.locator('#back').click();
  await page.waitForTimeout(300);
  ok((await market.locator('#title').textContent()).includes('Milch') && (await market.locator('#back').textContent()).includes('Markt'), 'back: from the search back into the department, from there to the market');
  await market.locator('#cart').click(); await page.waitForTimeout(150);
  await page.goBack(); await page.waitForTimeout(250);
  ok(await market.locator('#sheet').isHidden() && (await market.locator('#title').textContent()).includes('Milch'), 'back: the back key of the phone closes the cart sheet and stays in the department');
  await page.goBack(); await page.waitForTimeout(300);
  ok(await market.locator('[data-dept="dairy"]').count() === 1 && page.url().includes('cards=market'), 'back: the back key leads to the market, not away from the dashboard');
  ok(await market.locator('.walker').count() === 0 && await market.locator('.plan.live').count() === 0, 'market: animations can be switched off');
  await market.locator('[data-dept="cheese"]').click();
  await page.waitForTimeout(60);
  ok(await market.locator('.board').count() >= 1, 'market: without animations a department opens at once');
  await market.locator('#q').fill('Spaghetti'); await market.locator('#q').press('Enter');
  await page.waitForTimeout(400);
  ok((await market.locator('[data-jump="pasta"]').textContent()).includes('Gang 3'), 'market: search names the aisle');
  await market.locator('#back').click(); await page.waitForTimeout(150);
  await market.locator('#back').click();
  await page.waitForTimeout(150);
  ok(await market.locator('[data-dept="pasta"].flash').count() === 1, 'market: back in the market the department lights up');
  await page.close();
}

// The deadline must fit the card, also for the long German text and urgent delivery slots.
for (const width of [320, 390, 700]) {
  const phone = await open('?cards=market&h=660px&left=110', { width, height: 740 }, { touch: true });
  const fits = await phone.locator('#market').evaluate((el) => {
    const root = el.shadowRoot;
    const slot = root.querySelector('.slot');
    const card = root.getElementById('box').getBoundingClientRect();
    const rect = slot.getBoundingClientRect();
    return slot.classList.contains('soon') && slot.textContent.includes('bestellen bis') && rect.height > 0
      && slot.scrollWidth <= slot.clientWidth && rect.left >= card.left && rect.right <= card.right
      && rect.bottom <= root.querySelector('.floor').getBoundingClientRect().top;
  });
  ok(fits, `market: order deadline fits without covering any department at ${width}px`);
  await phone.close();
}

// ---------------------------------------------------------------- wishes and recipes
{
  const page = await open('?cards=market&h=700px');
  const market = page.locator('#market');
  ok((await market.locator('[data-kiosk="wishes"] .b-red').textContent()) === '2', 'wishes: the stand counts the open wishes');
  await market.locator('[data-kiosk="wishes"]').click(); await page.waitForTimeout(150);
  ok(await market.locator('.wish-row').count() === 2 && (await market.locator('.wish-row .by').first().textContent()).includes('Maya'), 'wishes: listed with who wished');
  await market.locator('[data-yes="w1"]').click(); await page.waitForTimeout(300);
  ok((await calls(page, 'picnic_market/wish/accept')).length === 1 && await market.locator('.wish-row').count() === 1, 'wishes: ✓ puts a wish into the cart');
  await market.locator('[data-no="w2"]').click(); await page.waitForTimeout(300);
  ok((await calls(page, 'picnic_market/wish/remove')).length === 1 && await market.locator('.wish-row').count() === 0, 'wishes: ✕ removes a wish');
  await market.locator('#w-name').fill('Eis'); await market.locator('#w-name').press('Enter'); await page.waitForTimeout(300);
  ok((await calls(page, 'picnic_market/wish/add'))[0].name === 'Eis' && await market.locator('.wish-row').count() === 1, 'wishes: a wish can be typed in');
  await market.locator('.sheet-x').click();
  await market.locator('[data-kiosk="recipes"]').click(); await page.waitForTimeout(150);
  await market.locator('[data-dish]').first().click(); await page.waitForTimeout(300);
  ok(await market.locator('.ingr').count() === 4 && await market.locator('.ingr.have').count() === 1, 'recipes: ingredients compared with the pantry');
  ok(await market.locator('.ingr input:checked').count() === 3 && (await market.locator('#r-add').textContent()).includes('3'), 'recipes: what is missing is preselected');
  await market.locator('#r-add').click(); await page.waitForTimeout(300);
  ok((await calls(page, 'picnic_market/recipe/add'))[0].names.length === 3, 'recipes: the missing ingredients go into the cart');
  await page.close();
  const kid = await open('?cards=market&h=700px&wish');
  const km = kid.locator('#market');
  await km.evaluate((el) => el.setConfig({ height: '700px', wish_mode: true, animations: false, start_in_3d: false })); await kid.waitForTimeout(100);
  ok(await km.locator('[data-kiosk="recipes"]').count() === 0, 'wishes: recipe purchases are hidden in wish mode');
  await km.locator('.checkout').click();
  ok(await km.locator('.cart-row').count() > 0 && await km.locator('[data-plus],[data-minus]').count() === 0,
    'wishes: the checkout only shows the cart in wish mode');
  await km.locator('.sheet-x').click();
  await km.locator('[data-kiosk="wishes"]').click();
  ok(await km.locator('.wish-row').count() > 0 && await km.locator('[data-yes],#w-all').count() === 0,
    'wishes: no single or bulk acceptance controls in wish mode');
  await km.locator('.sheet-x').click();
  await km.locator('[data-dept="sweets"]').click(); await kid.waitForTimeout(600);
  await km.locator('.board .p:not(.placeholder)').first().click(); await kid.waitForTimeout(300);
  ok((await calls(kid, 'picnic_market/wish/add')).length === 1 && (await calls(kid, 'picnic_market/cart/add')).length === 0, 'wishes: in wish mode a tap is a wish, not a purchase');
  await km.locator('#cart').click();
  ok(await km.locator('.cart-row').count() > 0 && await km.locator('[data-plus],[data-minus]').count() === 0
    && (await km.locator('.hint').textContent()).includes('Wunschliste'), 'wishes: the aisle also has a read-only cart and a wish hint');
  await kid.close();
  // The whole assortment of a department.
  const all = await open('?cards=market&h=800px&catalog', { width: 900, height: 800 });
  const am = all.locator('#market');
  await am.evaluate((el) => el.setConfig({ height: '800px', animations: false, start_in_3d: false })); await all.waitForTimeout(100);
  await am.locator('[data-dept="drinks"]').click(); await all.waitForTimeout(900);
  ok((await am.locator('.chip').count()) === 8 && (await am.locator('#allbody .board').count()) === 8, 'all: a department is shelf below shelf, one per category, with a sign for each');
  { const n = await am.locator('#allbody .board').first().locator('.p:not(.placeholder)').count(); const rows = await am.locator('#allbody .board').first().locator('[data-vrow]').count();
    ok(rows >= 15 && n > 0 && n < 130, `all: a long shelf has a board for every row, only those in reach are filled (${n} of 130 products in ${rows} rows)`); }
  ok((await am.locator('#allbody .board').last().locator('.p').count()) === 0 && (await am.locator('#allbody .placeholder').count()) === 0, 'all: shelves further down are plain empty boards until you get there');
  ok((await calls(all, 'picnic_market/catalog/all')).length === 1 && (await calls(all, 'picnic_market/catalog/page')).length === 0, 'all: the whole department is fetched in one piece');
  await all.waitForTimeout(1800);
  ok((await calls(all, 'picnic_market/catalog/all')).length === 1, 'all: nothing more is loaded while you look around');
  await am.locator('#body').evaluate((b) => { b.scrollTop = b.scrollHeight; }); await all.waitForTimeout(2200);
  ok((await am.locator('#allbody .board').first().locator('.p:not(.placeholder)').count()) === 0 && (await am.locator('#allbody .board').last().locator('.p:not(.placeholder)').count()) === 7, 'all: a shelf far behind you is put aside again, the one in front of you is filled');
  await am.locator('#body').evaluate((b) => { b.scrollTop = 0; }); await all.waitForTimeout(700);
  ok((await am.locator('#allbody .board').first().locator('.p:not(.placeholder)').count()) > 0 && (await calls(all, 'picnic_market/catalog/all')).length === 1 && (await calls(all, 'picnic_market/catalog/page')).length === 0, 'all: back at the top the shelf is filled again without asking Home Assistant');
  await am.locator('#allbody .board').first().locator('[data-vrow]').last().scrollIntoViewIfNeeded(); await all.waitForTimeout(500);
  ok((await am.locator('#allbody .board').first().locator('[data-vrow]').last().locator('.p').last().locator('.name').textContent()).includes('130'), 'all: scrolling down fills the rows there, up to the very last product');
  await all.waitForTimeout(1500);
  ok((await am.locator('#allbody .board').first().locator('[data-vrow]').first().locator('.p').count()) === 0, 'all: rows far above are emptied again');
  ok((await calls(all, 'picnic_market/search')).length === 0, 'all: nothing is searched at Picnic, the shelves come from Home Assistant');
  await am.locator('#allbody .p:not(.placeholder)').last().click({ position: { x: 40, y: 150 } }); await all.waitForTimeout(300);
  ok((await calls(all, 'picnic_market/cart/add')).length === 1, 'all: a tap puts the product into the cart');
  await am.locator('.chip').nth(1).click(); await all.waitForTimeout(700);
  ok((await am.locator('#allbody .board').nth(1).locator('.p:not(.placeholder)').count()) === 20, 'all: a sign leads to its shelf, which is filled then');
  const op = () => am.locator('#back2').evaluate((b) => getComputedStyle(b).opacity);
  await am.locator('#body').evaluate((b) => { b.scrollTop = 0; }); await all.waitForTimeout(400);
  ok((await op()) === '0', 'back: the round button stays away at the top of a department');
  await am.locator('#body').evaluate((b) => { b.scrollTop = 600; }); await all.waitForTimeout(400);
  ok(Number(await op()) > 0.9, 'back: after scrolling a round back button sits at the bottom left');
  await am.locator('#back2').click(); await all.waitForTimeout(400);
  ok((await am.locator('[data-dept="drinks"]').count()) === 1 && !(await am.locator('#back2').isVisible()), 'back: it leads to the market and hides there');
  await am.locator('[data-dept="drinks"]').click(); await all.waitForTimeout(700);
  ok((await am.locator('.board .rail').first().textContent()).includes('kauft ihr'), 'favourites: without a heart the department starts as before');
  await am.locator('#allbody .p .fav').first().click(); await all.waitForTimeout(400);
  await am.locator('#back').click(); await all.waitForTimeout(300);
  await am.locator('[data-dept="drinks"]').click(); await all.waitForTimeout(900);
  ok((await am.locator('.board .rail').first().textContent()).includes('Unsere Favoriten') && (await am.locator('.board').first().locator('.p').count()) === 1, 'favourites: our favourites stand on top of their department');
  ok((await am.locator('.chip').count()) === 8 && (await am.locator('#allbody .board').first().locator('[data-vrow]').count()) >= 15, 'favourites: the whole assortment follows below');
  if (shots) await all.locator('#market').screenshot({ path: `${root}/docs/images/market-all.png` });
  await all.close();
  {
    // A card taller than the screen: the page scrolls, the cart stays in sight.
    const tall = await open('?cards=market&h=1500px&catalog', { width: 900, height: 700 });
    const tm = tall.locator('#market');
    await tm.evaluate((c) => { c.setConfig({ height: '1500px', animations: false, start_in_3d: false }); c.hass = window.__hass; });
    await tm.locator('[data-dept="drinks"]').click(); await tall.waitForTimeout(600);
    const seen = async () => { const b = await tm.locator('#cart').boundingBox(); return b.y >= 0 && b.y + b.height <= 700; };
    ok(await seen(), 'cart: stays on screen when the card is taller than the screen');
    await tall.evaluate(() => window.scrollTo(0, 400)); await tall.waitForTimeout(300);
    ok(await seen(), 'cart: stays on screen while the page scrolls');
    await tall.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight)); await tall.waitForTimeout(300);
    ok(await seen(), 'cart: still on screen at the end of the page');
    const b = await tm.locator('#cart').boundingBox(); const box = await tm.locator('#box').boundingBox();
    ok((box.y + box.height) - (b.y + b.height) >= 13, 'cart: never leaves the card');
    await tall.close();
  }
  {
    // A department as large as the real drinks department must stay light on a small device.
    const big = await open('?cards=market&h=700px&catalog=big', { width: 800, height: 720 });
    const bm = big.locator('#market');
    await bm.evaluate((c) => { c.setConfig({ height: '700px', animations: false, start_in_3d: false }); c.hass = window.__hass; });
    await bm.locator('[data-dept="drinks"]').click(); await big.waitForTimeout(800);
    ok((await bm.locator('.chip').count()) === 69, 'big: a department with 69 categories opens');
    let most = 0;
    const height = await bm.locator('#body').evaluate((b) => b.scrollHeight);
    for (let y = 0; y <= height + 4000; y += 1500) {
      await bm.locator('#body').evaluate((b, top) => { b.scrollTop = top; }, y); await big.waitForTimeout(450);
      most = Math.max(most, await bm.locator('#allbody .p:not(.placeholder)').count());
    }
    await big.waitForTimeout(1800);
    const left = await bm.locator('#allbody .p:not(.placeholder)').count();
    ok(most > 0 && most <= 180 && left <= 120, `big: scrolling through all of it never draws more than a few shelves (most ${most}, at the end ${left} of 1021 products)`);
    await bm.locator('.chip').nth(60).click(); await big.waitForTimeout(700);
    ok((await bm.locator('#allbody [data-board="160"] .p:not(.placeholder)').count()) === 13, 'big: a sign far down jumps straight to its filled shelf');
    const topOf = () => bm.locator('#body').evaluate((b) => Math.round(b.querySelector('[data-board="160"]').getBoundingClientRect().top - b.getBoundingClientRect().top));
    const t0 = await topOf();
    for (let k = 0; k < 6; k++) { await bm.locator('#body').evaluate((b) => { b.scrollTop -= 1; b.scrollTop += 1; }); await big.waitForTimeout(400); }
    const t1 = await topOf();
    ok(Math.abs(t1 - t0) <= 4, `big: the shelf you jumped to stays where it is while shelves above fill (moved ${t1 - t0} px)`);
    await big.close();
  }
  {
    // A phone: narrow, touch, little memory. Even 130 products in one category never stand there all at once.
    const ph = await open('?cards=market&h=640px&catalog=big', { width: 390, height: 700 }, { touch: true });
    const pm = ph.locator('#market');
    await pm.evaluate((c) => { c.setConfig({ height: '640px', animations: false, start_in_3d: false }); c.hass = window.__hass; });
    await pm.locator('[data-dept="drinks"]').tap(); await ph.waitForTimeout(800);
    let most = 0; let imgs = 0;
    const height = await pm.locator('#body').evaluate((b) => b.scrollHeight);
    for (let y = 0; y <= height + 6000; y += 900) {
      await pm.locator('#body').evaluate((b, top) => { b.scrollTop = top; }, y); await ph.waitForTimeout(350);
      most = Math.max(most, await pm.locator('.aisle .p:not(.placeholder)').count());
      imgs = Math.max(imgs, await pm.locator('.aisle img').count());
    }
    ok(most > 0 && most <= 60 && imgs <= 60, `phone: scrolling through 1021 products keeps at most ${most} of them (and ${imgs} pictures) on the page`);
    await ph.close();
  }
  {
    // The copy on the device: a second visit does not download the department again.
    const ctx = await browser.newContext({ viewport: { width: 390, height: 700 }, hasTouch: true, isMobile: true });
    const pg = await ctx.newPage();
    const visit = async () => {
      await pg.goto(demo('?cards=market&h=640px&catalog=big')); await pg.waitForTimeout(500);
      const m = pg.locator('#market');
      await m.evaluate((c) => { c.setConfig({ height: '640px', animations: false, start_in_3d: false }); c.hass = window.__hass; });
      await m.locator('[data-dept="drinks"]').tap(); await pg.waitForTimeout(900);
      return m;
    };
    let m = await visit();
    ok((await calls(pg, 'picnic_market/catalog/all')).length === 1 && (await m.locator('#allbody .p').count()) > 0, 'device: the first visit downloads the department once');
    ok((await m.locator('#allbody .placeholder').count()) === 0 && (await m.locator('#allbody .board').count()) === 69, 'device: 69 shelves stand there without a single animated placeholder');
    // The page dies here (a phone closes it without a word) and is opened again.
    m = await visit();
    ok((await calls(pg, 'picnic_market/catalog/all')).length === 0 && (await m.locator('#allbody .p').count()) > 0, 'device: the second visit reads it from the phone');
    const report = (await calls(pg, 'picnic_market/client/log'))[0];
    ok(report && report.info.stufe === 'fehler' && report.info.quelle === 'picnic_market/market' && !!report.info.kennung && !!report.info.zeit && report.info.details.lost && report.info.details.dept === 'drinks' && report.info.details.sections === 69 && !!report.info.version, 'device: a page that died in a department is reported to Home Assistant at the next start');
    await m.locator('#back').tap(); await pg.waitForTimeout(300);
    await pg.goto(demo('?cards=market&h=640px')); await pg.waitForTimeout(600);
    ok((await calls(pg, 'picnic_market/client/log')).length === 0, 'device: coming back to the market the normal way reports nothing');
    // (A real error cannot be used here: pages opened from a file hide where a script error came from.)
    await pg.evaluate(() => { for (let i = 0; i < 2; i++) window.dispatchEvent(new ErrorEvent('error', { message: 'Test: boom 12', filename: 'https://ha.example/picnic_market/picnic-market.js?v=1', lineno: 7, colno: 3 })); window.dispatchEvent(new ErrorEvent('error', { message: 'Somebody else', filename: 'https://ha.example/other.js' })); });
    await pg.waitForTimeout(300);
    const errs = (await calls(pg, 'picnic_market/client/log')).filter((c) => c.info.quelle === 'picnic_market/karte');
    ok(errs.length === 1 && errs[0].info.stufe === 'fehler' && errs[0].info.vertrag === 'p1' && errs[0].info.art === 'fehler' && errs[0].info.text.length > 5, 'report: the same script error is reported once, not in a flood');
    const manifest = JSON.parse(fs.readFileSync(`${root}/custom_components/picnic_market/manifest.json`, 'utf8'));
    ok((await pg.locator('#market').locator('.ver').textContent()) === `v${manifest.version}`, 'device: the market shows the version of the integration');
    await ctx.close();
  }
  const slow = await open('?cards=market&h=800px&catalog=slow', { width: 900, height: 800 });
  const sm = slow.locator('#market');
  await sm.evaluate((el) => el.setConfig({ height: '800px', animations: false, start_in_3d: false })); await slow.waitForTimeout(100);
  await sm.locator('[data-dept="drinks"]').click(); await slow.waitForTimeout(700);
  ok((await sm.locator('.board').count()) >= 6 && await sm.locator('.allwait').isVisible(), 'all: while the assortment is collected the six drinks shelves stand in');
  await slow.waitForTimeout(4200);
  ok((await sm.locator('.chip').count()) === 8 && (await sm.locator('.allwait').count()) === 0, 'all: the full assortment replaces them as soon as it is there');
  await slow.close();
  {
    const outage = await open('?cards=market&h=700px&catalog');
    const om = outage.locator('#market');
    await om.evaluate((el) => {
      el.setConfig({ height: '700px', animations: false, start_in_3d: false });
      const call = window.__hass.callWS;
      window.__hass.callWS = async (msg) => {
        if (msg.type === 'picnic_market/catalog/status' && !msg.prepare) {
          if (msg.dept === 'drinks') return { ...await call(msg), stale: true, retry_after: 300 };
          window.__calls.push(msg);
          if (msg.dept === 'fruit') return { state: 'ready', sections: [], total: 0 };
          return { state: 'error', retry_after: 300 };
        }
        if (msg.type === 'picnic_market/catalog/offers') return { depts: [], built: 0, building: false, failed: 2 };
        return call(msg);
      };
    });
    await om.locator('[data-dept="dairy"]').click();
    await outage.waitForTimeout(4200);
    const statuses = (await calls(outage, 'picnic_market/catalog/status')).filter((m) => !m.prepare);
    ok(statuses.length === 1 && (await calls(outage, 'picnic_market/search')).length === 0
      && (await om.locator('#allbody').textContent()).includes('nicht geladen'), 'catalogue: a failed first load stops polling and shows an error');
    await om.locator('#back').click();
    await om.locator('[data-dept="fruit"]').click();
    ok((await om.locator('#allbody').textContent()).includes('keine Artikel') && await om.locator('.allwait').count() === 0,
      'catalogue: a successful empty department shows an empty state without a progress bar');
    await om.locator('#back').click();
    await om.locator('[data-dept="drinks"]').click();
    await om.locator('#allbody .p:not(.placeholder)').first().waitFor();
    ok((await om.locator('#allbar').textContent()).includes('Preise'), 'catalogue: preserved products carry a stale-price warning');
    await om.locator('#back').click();
    await om.locator('[data-dept="promo"]').click();
    await om.locator('[data-offers]').click();
    ok((await om.locator('#allbody').textContent()).includes('unvollständig') && await om.locator('.allwait').count() === 0,
      'offers: failed departments do not look like a successful empty result');
    await outage.close();
  }
  // Favourites and all offers.
  const fav = await open('?cards=market&h=800px&fav', { width: 900, height: 800 });
  const fm = fav.locator('#market');
  await fm.evaluate((el) => el.setConfig({ height: '800px', animations: false, start_in_3d: false })); await fav.waitForTimeout(100);
  await fm.locator('[data-dept="dairy"]').click(); await fav.waitForTimeout(600);
  await fm.locator('.board[data-board="2"] .p:not(.placeholder) .fav').first().click(); await fav.waitForTimeout(300);
  const pin = (await calls(fav, 'picnic_market/pin'))[0];
  ok(pin && pin.pinned === true && /^s\d+/.test(pin.product_id) && (await calls(fav, 'picnic_market/cart/add')).length === 0, 'favourites: the heart remembers the product and buys nothing');
  ok((await fm.locator('.fav.on').count()) >= 1, 'favourites: the heart is filled');
  await fm.locator('#back').click(); await fav.waitForTimeout(300);
  await fm.locator('[data-dept="promo"]').click(); await fav.waitForTimeout(500);
  ok((await fm.locator('.board[data-board="0"] .p .fav.on').count()) === 1, 'favourites: the product waits on the favourites shelf');
  if (shots) await fav.locator('#market').screenshot({ path: `${root}/docs/images/market-favourites.png` });
  await fm.locator('.board[data-board="0"] .p').first().click({ position: { x: 40, y: 150 } }); await fav.waitForTimeout(300);
  ok((await calls(fav, 'picnic_market/cart/add')).length === 1, 'favourites: one tap puts a favourite into the cart');
  await fm.locator('[data-offers]').click(); await fav.waitForTimeout(500);
  ok((await fm.locator('.chip').count()) === 2 && (await fm.locator('#allbody .board').first().locator('.p.promo').count()) > 0 && (await fm.locator('#allbody .board').first().locator('[data-vrow]').count()) >= 8, 'offers: all offers by department, unknown departments are left out');
  if (shots) await fav.locator('#market').screenshot({ path: `${root}/docs/images/market-offers.png` });
  await fm.locator('.chip').nth(1).click(); await fav.waitForTimeout(700);
  ok((await fm.locator('#allbody .board').nth(1).locator('.p:not(.placeholder)').count()) === 12, 'offers: the next department shows its offers');
  await fm.locator('#back').click(); await fav.waitForTimeout(300);
  ok((await fm.locator('[data-offers]').count()) === 1, 'offers: back leads to "for you"');
  await fav.close();
  const kid2 = await open('?cards=market&h=700px&wish2');
  const k2 = kid2.locator('#market');
  await k2.locator('.checkout').click();
  ok(await k2.locator('[data-plus]').count() > 0, 'wishes: regular checkout has quantity buttons');
  await k2.evaluate((el) => el.setConfig({ height: '700px', wish_mode: true, animations: false, start_in_3d: false })); await kid2.waitForTimeout(100);
  ok(await k2.locator('#sheet').isHidden() && await k2.locator('[data-plus],[data-minus],[data-kiosk="recipes"]').count() === 0,
    'wishes: changing mode also removes purchase controls from an already open card');
  await k2.locator('[data-dept="sweets"]').click(); await kid2.waitForTimeout(600);
  ok((await k2.locator('.fav').count()) === 0, 'favourites: no hearts in wish mode');
  await kid2.close();
}

// ---------------------------------------------------------------- search
{
  const page = await open('?cards=search');
  const card = page.locator('#search');
  ok(await card.locator('.tab').count() === 3, 'search: three tabs');
  await card.locator('#q').fill('Milch'); await card.locator('#q').press('Enter');
  await page.waitForTimeout(400);
  ok(await card.locator('.grid .p').count() >= 2, 'search: results as tiles');
  await card.locator('[data-tab="offers"]').click();
  ok(await card.locator('.grid .p.promo').count() === 3, 'search: offers tab shows the offers');
  if (shots) await card.screenshot({ path: `${root}/docs/images/search.png` });
  await page.evaluate(() => { state.offers_failed = 1; push(); });
  ok(await card.locator('[role="status"]').count() === 1 && await card.locator('.grid .p.promo').count() === 3,
    'offers: warn while preserving results after an interrupted check');
  await page.evaluate(() => { state.offers_failed = 0; push(); });
  ok(await card.locator('[role="status"]').count() === 0, 'offers: clear the warning after a successful check');
  await card.locator('[data-hide]').first().click();
  await page.waitForTimeout(250);
  ok((await calls(page, 'picnic_market/exclude')).length === 1, 'search: ✕ hides an offer');
  ok(await card.locator('.toast button').count() === 1, 'search: hiding can be undone');
  await page.close();
}

// ---------------------------------------------------------------- pantry (desktop, mouse)
{
  const page = await open('?cards=pantry&ph=900px');
  const card = page.locator('#pantry');
  ok(await card.locator('.cab').count() === 3, 'pantry: three places');
  await page.evaluate(() => { const c = document.getElementById('pantry'); c.setConfig({ height: '900px', locations: ['Kühlschrank', 'Vorratsschrank'] }); c.hass = window.__hass; });
  await page.waitForTimeout(150);
  ok(await card.locator('.cab').count() === 2, 'pantry: locations option limits the places');
  await page.evaluate(() => { const c = document.getElementById('pantry'); c.setConfig({ height: '900px' }); c.hass = window.__hass; });
  await page.waitForTimeout(150);
  ok(await card.locator('.doorcol .comp').count() === 2, 'pantry: door compartments in their own column');
  ok(await card.locator('.it.st-low').count() === 2 && await card.locator('.it.st-empty').count() === 1, 'pantry: low and empty marked');
  if (shots) await card.screenshot({ path: `${root}/docs/images/pantry.png` });
  // move Gouda from "Fach oben" to "Fach Mitte"
  await mouseDrag(page, card.locator('.it[title="Gouda"]'), card.locator('.comp[data-comp="Fach Mitte"]'));
  const upd = await calls(page, 'picnic_market/pantry/update');
  ok(upd.length === 1 && upd[0].compartment === 'Fach Mitte', 'pantry: drag into another compartment moves it');
  // sort out Senf, then undo
  await mouseDrag(page, card.locator('.it[title="Senf"]'), card.locator('#bin'));
  ok((await calls(page, 'picnic_market/pantry/remove')).length === 1, 'pantry: drop on the bin sorts it out');
  await card.locator('.toast button').click();
  await page.waitForTimeout(250);
  ok((await calls(page, 'picnic_market/pantry/restore')).length === 1 && await card.locator('.it[title="Senf"]').count() === 1, 'pantry: undo brings it back');
  // reorder Butter
  await mouseDrag(page, card.locator('.it[title="Butter"]'), card.locator('#cart'));
  ok((await calls(page, 'picnic_market/pantry/reorder')).length === 1, 'pantry: drop on the cart reorders');
  // tap opens details
  await card.locator('.it[title="Joghurt"]').click();
  await page.waitForTimeout(200);
  ok(await card.locator('.sheet-in [data-s]').count() === 4, 'pantry: tap opens the details');
  await card.locator('.sheet-in [data-q="1"]').click();
  await card.locator('#d-save').click();
  await page.waitForTimeout(250);
  const last = (await calls(page, 'picnic_market/pantry/update')).pop();
  ok(last.qty === 5, 'pantry: amount can be changed');
  // add with Picnic suggestion
  await card.locator('#add').click();
  await card.locator('#a-name').fill('Milch');
  await page.waitForTimeout(800);
  ok(await card.locator('.sugg button').count() >= 1, 'pantry: add shows Picnic suggestions');
  await card.locator('.sugg button').first().click();
  await card.locator('#a-save').click();
  await page.waitForTimeout(250);
  const added = await calls(page, 'picnic_market/pantry/add');
  ok(added.length === 1 && added[0].product_id, 'pantry: added with product id');
  await page.close();
}

// ---------------------------------------------------------------- pantry on a phone (touch: hold, then drag)
{
  const page = await open('?cards=pantry&ph=780px&loc=K%C3%BChlschrank', { width: 412, height: 860 }, { touch: true });
  const card = page.locator('#pantry');
  if (shots) await card.screenshot({ path: `${root}/docs/images/pantry-phone.png` });
  const cdp = await page.context().newCDPSession(page);
  const touch = async (type, p) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: p.x, y: p.y }] });
  const a = await center(card.locator('.it[title="Salami"]')); const b = await center(card.locator('#bin'));
  await touch('touchStart', a);
  await page.waitForTimeout(380); // hold
  for (let i = 1; i <= 10; i++) await touch('touchMove', { x: a.x + ((b.x - a.x) * i) / 10, y: a.y + ((b.y - a.y) * i) / 10 });
  await touch('touchEnd', b);
  await page.waitForTimeout(350);
  ok((await calls(page, 'picnic_market/pantry/remove')).length === 1, 'phone: hold and drag onto the bin');
  // a quick swipe must scroll, not drag
  const c = await center(card.locator('.it[title="Joghurt"]'));
  await touch('touchStart', c);
  for (let i = 1; i <= 6; i++) await touch('touchMove', { x: c.x, y: c.y - i * 20 });
  await touch('touchEnd', { x: c.x, y: c.y - 120 });
  await page.waitForTimeout(250);
  ok((await calls(page, 'picnic_market/pantry/update')).length === 0, 'phone: scrolling over an item does not change it');
  const swipe = async (title, dx) => {
    const p = await center(card.locator(`.it[title="${title}"]`));
    await touch('touchStart', p);
    for (let i = 1; i <= 8; i++) await touch('touchMove', { x: p.x + (dx * i) / 8, y: p.y + 2 });
    await touch('touchEnd', { x: p.x + dx, y: p.y });
    await page.waitForTimeout(350);
  };
  await swipe('Joghurt', 110);
  let upd = await calls(page, 'picnic_market/pantry/update');
  ok(upd.length === 1 && upd[0].qty === 3, 'phone: swipe right takes one away');
  ok(await card.locator('.toast button').count() === 1, 'phone: swipe can be undone');
  await card.locator('.toast button').click();
  await page.waitForFunction(() => state.pantry.find((i) => i.name === 'Joghurt').qty === 4);
  const snapshot = () => page.evaluate(() => JSON.stringify([state.cart, state.pantry]));
  const before = await snapshot();
  await swipe('Gouda', -110);
  upd = await calls(page, 'picnic_market/pantry/update');
  const orders = await calls(page, 'picnic_market/pantry/reorder');
  const ordered = await page.evaluate(() => state.pantry.find((it) => it.name === 'Gouda'));
  ok(upd.length === 2 && upd[1].qty === 4 && orders.length === 1 && orders[0].consume === true
    && ordered.qty === 0 && ordered.status === 'ordered' && await page.evaluate(() => state.cart.count === 5),
  'phone: swipe left consumes and reorders in one request');
  await card.locator('.toast button').click();
  await page.waitForFunction(() => state.cart.count === 4);
  ok((await calls(page, 'picnic_market/pantry/undo_reorder')).length === 1 && await snapshot() === before,
    'phone: undo restores both stock and the original cart');
  await swipe('Gurke', 30);
  ok((await calls(page, 'picnic_market/pantry/update')).length === 2 && await snapshot() === before, 'phone: a short swipe does nothing');
  await page.evaluate(() => { handlers['picnic_market/pantry/reorder'] = () => { throw new Error('test rejection'); }; });
  await swipe('Gouda', -110);
  ok(await card.locator('#toast.error').isVisible() && await snapshot() === before,
    'phone: failed reorder leaves the original stock intact');
  await card.evaluate((el) => { el.setConfig({ ...el._config, wish_mode: true }); el.hass = window.__hass; });
  await swipe('Gouda', -110);
  const wishes = await calls(page, 'picnic_market/wish/add');
  ok(wishes.length === 1 && wishes[0].name === 'Gouda' && await snapshot() === before
    && (await calls(page, 'picnic_market/pantry/reorder')).length === 2, 'phone: wish mode leaves cart and stock untouched');
  await page.close();
}

// ---------------------------------------------------------------- screenshots in English + dark
if (shots) {
  const page = await open('?cards=market&lang=en&dark=1&h=640px');
  await page.locator('#market').screenshot({ path: `${root}/docs/images/market-dark-en.png` });
  await page.close();
  const phone = await open('?cards=market&h=760px', { width: 412, height: 860 }, { touch: true });
  await phone.locator('#market').screenshot({ path: `${root}/docs/images/market-phone.png` });
  await phone.close();
}

ok(errors.length === 0, `no errors in the browser console${errors.length ? ': ' + errors.join(' | ') : ''}`);
await browser.close();
console.log(failed ? `\n${failed} check(s) failed` : '\nall checks passed');
process.exit(failed ? 1 : 0);
