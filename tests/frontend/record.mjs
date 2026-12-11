// Records the demo animations for the README (docs/images/*.gif). Needs ffmpeg.
// Run: node tests/frontend/record.mjs
import { chromium } from 'playwright-core';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });

async function record(name, query, viewport, script) {
  const dir = fs.mkdtempSync('/tmp/frames-');
  const page = await (await browser.newContext({ viewport, deviceScaleFactor: 2 })).newPage();
  await page.goto(`file://${root}/frontend/demo/index.html${query}`);
  await page.waitForTimeout(500);
  // A round "finger" that follows the pointer, so viewers see what happens.
  await page.addStyleTag({ content: '#finger{position:fixed;z-index:99999;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;background:rgba(30,30,30,.28);border:3px solid rgba(255,255,255,.9);box-shadow:0 2px 8px rgba(0,0,0,.35);pointer-events:none;transition:transform .12s}#finger.down{transform:scale(.8);background:rgba(30,30,30,.45)}' });
  await page.evaluate(() => {
    const f = document.createElement('div'); f.id = 'finger'; f.style.left = '-99px'; document.body.appendChild(f);
    addEventListener('pointermove', (e) => { f.style.left = e.clientX + 'px'; f.style.top = e.clientY + 'px'; }, true);
    addEventListener('pointerdown', () => f.classList.add('down'), true);
    addEventListener('pointerup', () => f.classList.remove('down'), true);
  });
  let n = 0;
  const shot = async (repeat = 1) => {
    const buf = await page.screenshot({ clip: { x: 0, y: 0, ...viewport } });
    for (let i = 0; i < repeat; i++) fs.writeFileSync(path.join(dir, `f${String(n++).padStart(4, '0')}.png`), buf);
  };
  const center = async (sel) => { const b = await page.locator(sel).first().boundingBox(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; };
  const glide = async (to, steps = 10, pressed = false) => {
    for (let i = 1; i <= steps; i++) {
      await page.mouse.move(glide.x + ((to.x - glide.x) * i) / steps, glide.y + ((to.y - glide.y) * i) / steps);
      await shot();
    }
    glide.x = to.x; glide.y = to.y;
  };
  glide.x = viewport.width / 2; glide.y = viewport.height - 40;
  await page.mouse.move(glide.x, glide.y);
  await script({ page, shot, center, glide });
  await page.close();
  const out = path.join(root, 'docs/images', `${name}.gif`);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', '12', '-i', path.join(dir, 'f%04d.png'),
    '-vf', `scale=${viewport.width}:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=128[p];[b][p]paletteuse=dither=bayer:bayer_scale=4`, out]);
  fs.rmSync(dir, { recursive: true });
  console.log(`${name}.gif ${(fs.statSync(out).size / 1024).toFixed(0)} kB`);
}

// 1) Market: walk to the dairy fridge, drag yoghurt-like product into the cart, tap another one.
await record('demo-market', '?cards=market&h=700px', { width: 420, height: 700 }, async ({ page, shot, center, glide }) => {
  for (let i = 0; i < 14; i++) { await page.waitForTimeout(60); await shot(); } // life in the market
  await glide(await center('#market >> [data-dept="dairy"]'), 10);
  await page.mouse.down(); await shot(2); await page.mouse.up();
  for (let i = 0; i < 9; i++) { await page.waitForTimeout(30); await shot(); } // the cart drives to the fridge, the floor zooms in
  await page.waitForTimeout(400); await shot(8);
  const tile = '#market >> .board[data-board="2"] .p:not(.placeholder)';
  await glide(await center(tile), 8);
  await page.mouse.down(); await shot(4);
  const cart = await center('#market >> #cart');
  await glide({ x: glide.x + 6, y: glide.y + 8 }, 2);
  await glide(cart, 14);
  await page.mouse.up(); await shot(3);
  await page.waitForTimeout(350); await shot(10);
});

// 2) Pantry: move an item to another compartment, sort one out with undo, reorder one.
await record('demo-pantry', '?cards=pantry&ph=760px&loc=K%C3%BChlschrank', { width: 420, height: 760 }, async ({ page, shot, center, glide }) => {
  await shot(8);
  await glide(await center('#pantry >> .it[title="Gouda"]'), 8);
  await page.mouse.down(); await shot(3);
  await glide({ x: glide.x + 6, y: glide.y + 6 }, 2);
  await glide(await center('#pantry >> .comp[data-comp="Fach Mitte"]'), 12);
  await page.mouse.up(); await page.waitForTimeout(250); await shot(8);
  await glide(await center('#pantry >> .it[title="Salami"]'), 8);
  await page.mouse.down(); await shot(3);
  await glide({ x: glide.x + 6, y: glide.y + 6 }, 2);
  await glide(await center('#pantry >> #bin'), 14);
  await page.mouse.up(); await page.waitForTimeout(300); await shot(14);
  await glide(await center('#pantry >> .it[title="Butter"]'), 8);
  await page.mouse.down(); await shot(3);
  await glide({ x: glide.x + 6, y: glide.y + 6 }, 2);
  await glide(await center('#pantry >> #cart'), 14);
  await page.mouse.up(); await page.waitForTimeout(400); await shot(14);
});

await browser.close();
