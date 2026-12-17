// The same department controls are placed at different depths in each aisle.
// Perspective only affects the display cases. Names and hit targets stay square to the camera.
import { interior } from './market-architecture.js';
import { marketArt } from './market-art.js';
import { marketIcon } from './market-icons.js';

const AISLES = [
  ['fresh_market', ['meat', 'fish', 'cheese'], ['bread', 'dairy', 'veg', 'fruit']],
  ['pantry_market', ['breakfast', 'baking', 'sweets'], ['pasta', 'cans', 'snacks', 'drinks']],
  ['more_market', ['frozen'], ['dairy', 'drinks', 'household', 'pets']],
];

export function tourPlan(index, hidden) {
  const [, rear, sides] = AISLES[index];
  const width = 78 / rear.length;
  const items = rear.map((id, i) => ({ id, box: [11 + i * width, 26, width, 23], look: 'rear' }));
  sides.forEach((id, i) => {
    const right = i % 2, near = i > 1;
    items.push({ id, box: [right ? 66 : 0, near ? 67 : 49, 34, near ? 22 : 17],
      look: (near ? 'near' : 'far') + (right ? ' right' : ' left') });
  });
  items.push({ id: 'checkout', box: [21, 89.5, 58, 9.5] });
  return { items: items.filter(({ id }) => !hidden.includes(id)) };
}

export function tourRoom(view, cells, t, direction, elapsed) {
  const turn = (step, key) => `<button type="button" class="turn" data-turn="${step}" aria-label="${t(key)}">${marketIcon('next')}</button>`;
  return `<div class="tour" style="--direction:${direction};--delay:${elapsed < 850 ? -elapsed : 0}ms">
    <div class="room">${interior()}
      <div class="hanging" aria-live="polite"><small>${t('aisle', { n: view + 1 })} / ${AISLES.length}</small>${t(AISLES[view][0])}</div>
      ${cells}
    </div>
    ${direction ? '' : '<span class="automatic-doors" aria-hidden="true"></span>'}
    <div class="turns">${turn(-1, 'previous_aisle')}${turn(1, 'next_aisle')}</div>
  </div>`;
}

export const turnAisle = (current, direction) => (current + direction + AISLES.length) % AISLES.length;

// Use the same local pictograms as the signs. The numerical cart total is authoritative.
export function basket(ids) {
  const contents = [...new Set(ids.filter(Boolean))].slice(0, 3).map(marketArt).join('');
  return `<span class="basket" aria-hidden="true">${contents}</span>`;
}

export const TOUR_CSS = `
  .dark .interior { --pm-beam:#20353c; --pm-rim:#7a8b89; --pm-black:#0c1a21;
    --roof0:#0f1b24; --roof1:#23343d; --roof2:#444746;
    --oak0:#a06435; --oak1:#7d4a2d; --oak2:#754129; --oak3:#502e21;
    --tile0:#4f5c5b; --tile1:#374a4d; --tile2:#20333b; --side0:#05171fd9; --side1:#24333b85; --side2:#16272a00; }
  .tour { position:relative; height:100%; overflow:hidden; border-radius:12px; background:#393228; isolation:isolate; touch-action:pan-y pinch-zoom; }
  .room, .interior { position:absolute; inset:0; width:100%; height:100%; }
  .interior, .basket { pointer-events:none; }
  .live.entering .room { animation:approach .55s cubic-bezier(.15,.64,.19,1) var(--delay) backwards; }
  .live .tour .room.visit { animation:visit .26s ease-in both; }
  @keyframes visit { to { transform:scale(1.48); opacity:.3; } }
  .live.entering .automatic-doors { position:absolute; inset:0; z-index:4; pointer-events:none; }
  .live.entering .automatic-doors::before, .live.entering .automatic-doors::after {
    content:""; position:absolute; inset:0 50% 0 0; border-right:4px solid #97a8a9;
    background:linear-gradient(115deg,transparent 28%,#ffffff57 28% 35%,transparent 35% 37%,#ffffff57 37% 39%,transparent 39%),
      linear-gradient(#bce4e657 47%,#166553cc 47% 50%,#fff9 50% 51%,#bce4e657 51%);
    animation:open-door .85s cubic-bezier(.33,.03,.18,1) var(--delay) both; }
  .live.entering .automatic-doors::after { inset:0 0 0 50%; border-left:4px solid #97a8a9; border-right:none; --out:101%; }
  @keyframes open-door { to { transform:translateX(var(--out,-101%)); } }
  @keyframes approach { from { transform:perspective(95cqw) translate3d(calc(var(--direction) * 15%),0,-12cqw) rotateY(calc(var(--direction) * -16deg)); opacity:.45; } }
  .hanging { position:absolute; top:8%; left:50%; transform:translateX(-50%); display:flex; flex-direction:column; align-items:center;
    padding:5px 16px 7px; color:#fffaf0; background:linear-gradient(175deg,#236458,#09392f); border:2px solid #e8ba75; border-radius:6px;
    box-shadow:0 3px #4e3723,0 6px 12px #160e1299; font-size:clamp(16px,4.7cqw,26px); font-weight:780; white-space:nowrap; line-height:1.15; }
  .hanging small { text-transform:uppercase; font-weight:700; font-size:clamp(10px,2.7cqw,13px); letter-spacing:.16em; color:#ffdf92; margin-bottom:2px; }
  .hanging::before, .hanging::after { content:""; position:absolute; width:2px; height:120px; background:#463529; bottom:100%; left:12%; }
  .hanging::after { left:auto; right:12%; }
  .tour .dept::before { box-shadow:0 5px 9px 3px #1c110b54; width:min(80%,30vh); left:50%; transform:translateX(-50%); }
  .tour .dept.far::before, .tour .dept.near::before { bottom:12%; }
  .tour .dept.rear::before { width:92%; }
  .tour .dept .nm { font-size:clamp(12px,3.55cqw,17px); padding:4px 8px; border-bottom:2px solid #e5b563; }
  .tour .dept.rear { flex-direction:column-reverse; gap:4%; }
  .tour .rear .nm { display:flex; flex-direction:column; align-items:center; background:#163e37; padding:3px 6px; min-width:74%; }
  .rear .nm svg { width:100%; height:clamp(18px,7cqw,34px); }
  .tour .rear .mini { top:auto; bottom:7%; }
  .tour .rear .emo { flex:0 1 54%; }
  .tour .rear.cool .emo { background:#23404a; box-shadow:0 3px #20353b; }
  .tour .rear.frozen .nm { position:relative; left:auto; transform:none; min-width:38%; }
  .tour .dept .short-name { display:inline; }
  .tour .dept .full-name { display:none; }
  .tour .far, .tour .near { --dir:1; perspective:62cqw; perspective-origin:center 20%; }
  .tour .right { --dir:-1; }
  .tour .far .emo, .tour .near .emo { transform:rotateY(calc(var(--dir) * 26deg)) rotateX(5deg); transform-origin:center bottom;
    width:100%; filter:drop-shadow(0 3px 2px #2216046b); }
  .tour .far .emo { width:86%; transform:rotateY(calc(var(--dir) * 36deg)) translateZ(-1.5cqw); }
  .tour .dept .mini { right:6%; }
  .tour .dept.left .mini { right:auto; left:6%; }
  .tour .dept .b-light { display:none; }
  .tour .dept .mini b { font-size:clamp(10px,2.8cqw,13px); }
  .tour .dept.near .nm, .tour .dept.far .nm { margin-top:-4px; }
  .turns { position:absolute; left:50%; top:66%; transform:translate(-50%, -50%); display:flex; gap:8px; }
  .turn { width:clamp(42px,12cqw,54px); aspect-ratio:1; padding:0; border-radius:50%; background:#113e35; color:white; cursor:pointer;
    display:grid; place-items:center; border:2px solid #fff9dc; box-shadow:0 4px 6px #4327135c; }
  .turn:active { background:#23715e; }
  .turn svg { width:60%; height:60%; }
  .turn:first-child svg { transform:rotate(180deg); }
  .basket { position:absolute; bottom:100%; height:110%; width:55%; left:22.5%; box-sizing:border-box;
    display:flex; justify-content:center; align-items:flex-start; background:#26474c80; border-radius:7px;
    transform:perspective(28cqw) rotateX(-31deg); transform-origin:center bottom; box-shadow:inset 0 2px 0 2px #4c5b62; }
  .basket::after { content:""; position:absolute; inset:0; border:3px solid #b9c9cb; border-radius:7px;
    background:repeating-linear-gradient(90deg,#5c6e71 0 1px,#e6f4f6 1px 2px,transparent 2px 13px),
      repeating-linear-gradient(#556469 0 1px,#e6f4f6 1px 2px,transparent 2px 13px); }
  .checkout .basket svg { width:43%; height:100%; flex:none; margin:-5% -5% 0; transform:rotate(-9deg); }
  .checkout .basket svg:nth-child(2) { transform:translateY(-13%) rotate(9deg); }
  .checkout .basket svg:nth-child(3) { transform:rotate(12deg); }
  .live .checkout.bounce .basket svg { animation:fill .55s cubic-bezier(.2,.7,.2,1) backwards; }
  @keyframes fill { from { opacity:.4; transform:translateY(-45%); } }
  .tour .checkout { padding:2px 9px; justify-content:center; gap:6px; }
  .tour .checkout .total { gap:1px; }
  .tour .checkout .till, .tour .ware { display:none; }
  .tour .checkout .bar { height:3px; }
  @container (max-width:350px) {
    .tour .dept .nm { font-size:11px; padding:3px 4px; }
    .turns { gap:3px; }
  }
  @container (min-width:640px) {
    .hanging { top:5%; font-size:21px; }
    .tour .dept .nm { font-size:15px; }
    .tour .dept.rear .nm { flex-direction:row; min-width:0; gap:8px; justify-content:center; }
    .rear .nm svg { height:24px; width:38px; }
    .tour .near .emo { max-width:22vh; }
    .tour .far .emo { max-width:18vh; }
    .tour .far.cool .emo, .tour .far.drinks .emo { max-width:13vh; }
    .tour .dept.far { margin-left:calc(var(--dir) * 5%); }
    .tour .dept.near .mini, .tour .dept.far .mini { top:0; left:50%; right:auto; transform:translateX(-50%); }
    .tour .dept.near::before { width:min(80%,22vh); }
    .tour .dept.far::before { width:min(80%,15vh); }
    .tour .turns { gap:3cqw; }
    .tour .checkout .total { flex-direction:row; gap:12px; font-size:16px; }
    .tour .checkout .bar { min-width:60px; width:10cqw; }
    .tour .checkout .of { white-space:nowrap; }
    .basket { width:36%; left:32%; }
  }
`;
