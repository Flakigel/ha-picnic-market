// Market card: the supermarket seen from above. Tap a department, then tap a product or
// hold it and drag it into the cart.
import { DEPARTMENTS, aisleOf, departmentOf, floorPlan } from './departments.js';
import { DragController, flyTo } from './drag.js';
import { PicnicBaseCard, deviceGet, deviceSet, esc, lang } from './shared.js';
import { VERSION } from './version.js';
import { BASE_CSS, placeholderTiles, tileHtml, noSmallPictures } from './styles.js';

// Colours of the products on the shelves of each department, seen from above.
const TINT = {
  breakfast: ['#8d5a3b', '#f2c94c', '#e8e1d3'], baking: ['#f3efe6', '#e2b23c', '#9bbf5d'], pasta: ['#f2c94c', '#d9482b', '#f6e7b4'],
  cans: ['#c0392b', '#7fa650', '#d9d9d9'], sweets: ['#7b4a2d', '#e84f8a', '#f4c430'], snacks: ['#e8a33d', '#d9482b', '#3f7fbf'],
  household: ['#6fc3df', '#ffffff', '#b58be0'], pets: ['#e07a3f', '#5b8fd9', '#f1e2c4'],
};

const CSS = `
  .plan { padding:10px 12px 14px; height:calc(100% - 34px); min-height:440px; box-sizing:border-box; }
  .floor { position:relative; height:100%; box-sizing:border-box; border:8px solid #40454d; border-radius:14px;
    background-color:#efeae0; background-image:radial-gradient(ellipse at 50% 38%, rgba(255,255,255,.75), rgba(255,255,255,0) 70%),
      linear-gradient(rgba(0,0,0,.045) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,.045) 1px, transparent 1px);
    background-size:auto, 32px 32px, 32px 32px; box-shadow:inset 0 10px 14px -6px rgba(0,0,0,.35), inset 0 0 0 2px rgba(0,0,0,.12), 0 8px 20px rgba(0,0,0,.22); }
  .box.dark .floor { background-color:#34373c; border-color:#17191c; background-image:radial-gradient(ellipse at 50% 38%, rgba(255,255,255,.1), rgba(255,255,255,0) 70%),
      linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px); }
  .dept, .checkout { position:absolute; box-sizing:border-box; margin:0; padding:0; border:none; font:inherit; cursor:pointer; -webkit-tap-highlight-color:transparent; }
  .dept { --h:7px; --side:#7d6645; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:3px; border-radius:7px; color:#2b2b2b;
    box-shadow:0 var(--h) 0 var(--side), 0 calc(var(--h) + 9px) 14px rgba(0,0,0,.3); transition:transform .13s ease, box-shadow .13s ease, filter .13s ease; }
  .dept:hover { filter:brightness(1.06); }
  .dept:active, .dept.go { transform:translateY(calc(var(--h) - 2px)); box-shadow:0 2px 0 var(--side), 0 4px 6px rgba(0,0,0,.3); }
  .plan.intro .dept, .plan.intro .checkout { animation:rise .45s cubic-bezier(.2,.9,.3,1.25) backwards; animation-delay:calc(var(--i) * 28ms); }
  @keyframes rise { from { opacity:0; transform:translateY(-16px) scale(.92); } }
  .dept .emo { display:flex; align-items:center; justify-content:center; width:1.75em; height:1.75em; border-radius:50%; background:rgba(255,255,255,.95);
    font-size:clamp(15px, 2.1vw, 24px); line-height:1; box-shadow:0 2px 0 rgba(0,0,0,.18), 0 4px 8px rgba(0,0,0,.25); }
  .dept .nm { font-weight:700; font-size:clamp(10.5px, 1.2vw, 13.5px); line-height:1.13; text-align:center; max-width:calc(100% - 8px); box-sizing:border-box;
    background:rgba(255,255,255,.93); border-radius:9px; padding:2px 8px; box-shadow:0 1px 3px rgba(0,0,0,.25); }
  .dept .mini { position:absolute; top:-8px; right:-5px; display:flex; gap:3px; z-index:2; }
  .mini b { font-size:11px; line-height:1; padding:3px 7px; border-radius:999px; box-shadow:0 1px 3px rgba(0,0,0,.35); white-space:nowrap; }
  .b-light { background:#fff; color:#333; }
  .b-red { background:#e2231a; color:#fff; }
  .b-need { background:#ffcf24; color:#2b2b2b; animation:need 1.8s ease-in-out infinite; }
  @keyframes need { 50% { transform:scale(1.12); box-shadow:0 0 0 5px rgba(255,207,36,.35), 0 1px 3px rgba(0,0,0,.35); } }
  .dept.flash { animation:flash .5s ease-in-out 4; z-index:3; }
  @keyframes flash { 50% { filter:brightness(1.25); box-shadow:0 var(--h) 0 var(--side), 0 0 0 7px rgba(255,207,36,.85), 0 calc(var(--h) + 9px) 14px rgba(0,0,0,.3); } }
  /* Rows of shelves: two shelf sides back to back, products seen from above */
  .dept.shelf { --side:#8a7150; border-radius:4px; background:
    linear-gradient(90deg, #d7c4a2 0 6%, transparent 6% 44%, #a38661 44% 56%, transparent 56% 94%, #d7c4a2 94%),
    repeating-linear-gradient(0deg, rgba(255,255,255,.38) 0 9px, rgba(255,255,255,.1) 9px 10px),
    repeating-linear-gradient(0deg, var(--c1) 0 10px, var(--c2) 10px 20px, var(--c3) 20px 30px, #efe4cf 30px 33px); }
  .dept.shelf.top { border-radius:16px 16px 4px 4px; border-top:8px solid #d7c4a2; }
  .dept.shelf.end { border-radius:4px 4px 16px 16px; border-bottom:8px solid #d7c4a2; }
  .dept.shelf.offer.top { border-top-color:#e2231a; } .dept.shelf.offer.end { border-bottom-color:#e2231a; }
  /* Cooling counters at the wall with their glass front towards the aisle */
  .dept.cool, .dept.frozen { --side:#1d5f8c; }
  .dept.cool { border-radius:4px; background:linear-gradient(160deg, #9bd6f5, #3f97d0); 
    box-shadow:0 var(--h) 0 var(--side), 0 calc(var(--h) + 9px) 14px rgba(0,0,0,.3), 0 0 22px rgba(120,205,255,.55); }
  .dept.cool.back { border-bottom:6px solid rgba(255,255,255,.8); } .dept.cool.side { border-left:6px solid rgba(255,255,255,.8); }
  .dept.cool::before, .dept.frozen::before { content:''; position:absolute; inset:0; border-radius:inherit; pointer-events:none;
    background:linear-gradient(115deg, transparent 30%, rgba(255,255,255,.42) 45%, transparent 60%); background-size:260% 100%; animation:shine 6s linear infinite; }
  @keyframes shine { from { background-position:130% 0; } to { background-position:-130% 0; } }
  .dept.frozen { --side:#1a4566; flex-direction:row; gap:8px; border:4px solid #2f6f9c; border-radius:9px;
    background:repeating-linear-gradient(90deg, #bfe4f6 0 11.9%, #6fb3d9 11.9% 12.5%); }
  .dept.frozen .nm { background:rgba(26,69,102,.88); color:#fff; }
  /* Market stalls: crates with fruit and vegetables */
  .dept.fresh { --h:5px; --side:#5f4526; border:4px solid #8a6a43; border-radius:8px; background-color:#4a9451; background-size:18px 18px, 18px 18px, 50% 50%, 50% 50%;
    background-image:radial-gradient(circle at 30% 30%, var(--c1) 0 3px, transparent 4px), radial-gradient(circle at 78% 74%, var(--c2) 0 3px, transparent 4px),
      linear-gradient(rgba(0,0,0,.22) 2px, transparent 2px), linear-gradient(90deg, rgba(0,0,0,.22) 2px, transparent 2px); }
  .dept.bakery { --side:#6d4420; border:4px solid #7a4e24; border-radius:5px; background-size:30px 22px, auto;
    background-image:radial-gradient(ellipse at 50% 50%, #e9bd7c 0 7px, transparent 8px), repeating-linear-gradient(135deg, #c98a4b 0 12px, #bd7f41 12px 24px);
    box-shadow:0 var(--h) 0 var(--side), 0 calc(var(--h) + 9px) 14px rgba(0,0,0,.3), 0 0 20px rgba(255,190,90,.45); }
  .dept.drinks { --side:#40366e; border-radius:4px; background-color:#6a5ba5; background-size:20px 20px, 33.4% 20%, 33.4% 20%;
    background-image:radial-gradient(circle at 50% 50%, rgba(255,255,255,.5) 0 3px, transparent 4px),
      linear-gradient(rgba(0,0,0,.22) 2px, transparent 2px), linear-gradient(90deg, rgba(0,0,0,.22) 2px, transparent 2px); }
  .dept.promo { --side:#8f140c; border-radius:50%; background:radial-gradient(circle at 35% 30%, #ff7a5c, #d42a1c 60%, #b81a10); color:#fff; }
  .dept.promo::before { content:''; position:absolute; inset:5px; border-radius:50%; border:2px dashed rgba(255,255,255,.7); animation:spin 28s linear infinite; }
  @keyframes spin { to { transform:rotate(360deg); } }
  .dept.promo .nm { background:none; box-shadow:none; color:#fff; text-shadow:0 1px 2px rgba(0,0,0,.45); font-size:clamp(12px, 1.4vw, 15px); padding:0; }
  .dept.promo .emo { background:none; box-shadow:none; width:auto; height:auto; font-size:clamp(18px, 2.6vw, 28px); }
  .dept.promo .mini { position:static; flex-wrap:wrap; justify-content:center; }
  /* Checkouts with running belts */
  .checkout { display:flex; align-items:stretch; gap:5%; }
  .checkout .till { flex:1; position:relative; border-radius:6px; background:linear-gradient(180deg, #6a7078, #555b62); box-shadow:0 6px 0 #33373c, 0 14px 14px rgba(0,0,0,.28); }
  .checkout .till::before { content:''; position:absolute; left:14%; width:34%; top:8%; bottom:8%; border-radius:3px;
    background:repeating-linear-gradient(0deg, #1d1f22 0 5px, #3d4146 5px 10px); background-size:100% 10px; animation:belt .7s linear infinite; }
  @keyframes belt { to { background-position:0 10px; } }
  .checkout .till::after { content:''; position:absolute; right:12%; width:26%; top:28%; height:38%; border-radius:3px; background:#9aa1a9; box-shadow:inset 0 -3px 0 rgba(0,0,0,.2); }
  .checkout .total { position:absolute; left:50%; top:50%; transform:translate(-50%, -50%); white-space:nowrap; z-index:2; font-size:clamp(14px, 1.7vw, 19px); font-weight:800;
    color:#fff; background:rgba(18,20,23,.86); padding:5px 13px; border-radius:999px; box-shadow:0 3px 10px rgba(0,0,0,.4); }
  .checkout .total small { font-weight:600; }
  .checkout.bounce { animation:none; } .checkout.bounce .total { animation:pop .5s ease; }
  @keyframes pop { 40% { transform:translate(-50%, -50%) scale(1.22); } }
  /* Aisle signs, doors and the cart that drives to the department you tap */
  .sign { position:absolute; transform:translate(-50%, -50%); min-width:22px; height:22px; box-sizing:border-box; padding:0 4px; border-radius:11px; background:#ffcf24; color:#2b2b2b;
    font-size:11.5px; font-weight:800; display:flex; align-items:center; justify-content:center; box-shadow:0 2px 0 #b8900a, 0 4px 6px rgba(0,0,0,.3); pointer-events:none; }
  .door { position:absolute; bottom:-8px; height:8px; background:linear-gradient(90deg, #8fd3ff, #d9f1ff, #8fd3ff); pointer-events:none; }
  .door::before { content:''; position:absolute; left:8%; right:8%; bottom:8px; height:16px; border-radius:3px 3px 0 0; opacity:.5;
    background:repeating-linear-gradient(90deg, #5a6068 0 3px, #747a82 3px 6px); }
  .door span { position:absolute; bottom:26px; left:50%; transform:translateX(-50%); white-space:nowrap; font-size:10px; font-weight:800; letter-spacing:.07em; text-transform:uppercase; opacity:.6; }
  .me { position:absolute; z-index:4; transform:translate(-50%, -50%); width:30px; height:30px; border-radius:50%; background:#fff; display:flex; align-items:center; justify-content:center;
    font-size:17px; box-shadow:0 0 0 3px var(--accent), 0 5px 10px rgba(0,0,0,.4); pointer-events:none; transition:left .42s cubic-bezier(.5,0,.2,1), top .42s cubic-bezier(.5,0,.2,1); }
  .me::after { content:''; position:absolute; inset:-3px; border-radius:50%; border:3px solid var(--accent); animation:ping 2.2s ease-out infinite; }
  @keyframes ping { from { transform:scale(1); opacity:.7; } to { transform:scale(2); opacity:0; } }
  .me.drive { transition:left .26s cubic-bezier(.5,0,.3,1), top .26s cubic-bezier(.5,0,.3,1) .2s; }
  .me.drive span { animation:wobble .23s ease-in-out 2; }
  .me span { display:block; }
  @keyframes wobble { 25% { transform:rotate(-14deg); } 75% { transform:rotate(10deg); } }
  /* Walking into a department: the floor zooms towards it */
  .floor { transition:transform .26s ease-in, opacity .26s ease-in; }
  .floor.zoom { transform:scale(1.7); opacity:0; }
  .plan { overflow:hidden; }
  /* Life in the market: the signs float, customers stroll, doors slide, the bakery steams */
  .live .dept .emo { animation:bob 3.4s ease-in-out infinite; animation-delay:calc(var(--i) * -410ms); }
  @keyframes bob { 50% { transform:translateY(-4px); box-shadow:0 6px 0 rgba(0,0,0,.1), 0 9px 12px rgba(0,0,0,.22); } }
  .live .dept.promo .emo { animation:wiggle 2.6s ease-in-out infinite; }
  @keyframes wiggle { 0%, 60%, 100% { transform:rotate(0); } 70% { transform:rotate(-16deg) scale(1.15); } 85% { transform:rotate(12deg) scale(1.15); } }
  .walker { position:absolute; inset:0; pointer-events:none; z-index:1; animation:stroll var(--t, 30s) linear infinite; animation-delay:var(--d, 0s); }
  .walker i { position:absolute; left:-8px; top:-5px; width:16px; height:10px; border-radius:50%; background:var(--c, #3f7fbf); box-shadow:0 3px 4px rgba(0,0,0,.35); }
  .walker i::after { content:''; position:absolute; left:4px; top:1px; width:8px; height:8px; border-radius:50%; background:var(--hair, #5a3b22); }
  @keyframes stroll { 0%, 100% { transform:translate(var(--x1), var(--y1)); } 22% { transform:translate(var(--x1), var(--y2)); } 30% { transform:translate(var(--x1), var(--y2)); }
    50% { transform:translate(var(--x2), var(--y2)); } 72% { transform:translate(var(--x2), var(--y3)); } 80% { transform:translate(var(--x2), var(--y3)); }
    90% { transform:translate(var(--x1), var(--y3)); } 96% { transform:translate(var(--x1), var(--y1)); } }
  .door i { position:absolute; top:0; bottom:0; width:50%; background:linear-gradient(180deg, #e9f7ff, #8fd3ff); }
  .door i:first-of-type { left:0; transform-origin:left; } .door i:last-of-type { right:0; transform-origin:right; }
  .door { background:#2c3036; }
  .live .door i { animation:slide 7s ease-in-out infinite; } .live .door.exit i { animation-delay:-3.2s; }
  @keyframes slide { 0%, 55%, 100% { transform:scaleX(1); } 65%, 90% { transform:scaleX(.18); } }
  .steam { position:absolute; left:22%; top:8%; width:56%; height:40%; pointer-events:none; }
  .steam i { position:absolute; bottom:0; width:9px; height:9px; border-radius:50%; background:rgba(255,255,255,.75); filter:blur(2px); opacity:0; animation:steam 3.2s ease-out infinite; }
  .steam i:nth-child(1) { left:10%; } .steam i:nth-child(2) { left:48%; animation-delay:-1.1s; } .steam i:nth-child(3) { left:84%; animation-delay:-2.2s; }
  @keyframes steam { 0% { opacity:0; transform:translateY(0) scale(.6); } 25% { opacity:.8; } 100% { opacity:0; transform:translateY(-26px) scale(1.7); } }
  .snow { position:absolute; inset:0; pointer-events:none; overflow:hidden; border-radius:inherit; }
  .snow i { position:absolute; font-style:normal; font-size:11px; color:#fff; opacity:0; animation:twinkle 4s ease-in-out infinite; }
  .snow i:nth-child(1) { left:8%; top:20%; } .snow i:nth-child(2) { left:31%; top:55%; animation-delay:-1.3s; } .snow i:nth-child(3) { left:68%; top:18%; animation-delay:-2.1s; }
  .snow i:nth-child(4) { left:88%; top:52%; animation-delay:-3s; }
  @keyframes twinkle { 50% { opacity:.95; transform:scale(1.25) rotate(40deg); } }
  /* Shopping route, budget and delivery slot */
  .routebar { display:flex; justify-content:center; padding:0 10px 8px; }
  .routebtn { border:none; border-radius:999px; padding:9px 18px; font:inherit; font-weight:700; font-size:14px; cursor:pointer; color:#2b2b2b; background:#ffcf24;
    box-shadow:0 3px 0 #b8900a, 0 6px 12px rgba(0,0,0,.25); }
  .routebtn:active { transform:translateY(2px); box-shadow:0 1px 0 #b8900a; }
  .plan.has-route { height:calc(100% - 50px); }
  .path { position:absolute; inset:0; width:100%; height:100%; pointer-events:none; z-index:1; overflow:visible; }
  .path polyline { fill:none; stroke:#1e88e5; stroke-width:4; stroke-linecap:round; stroke-linejoin:round; stroke-dasharray:2 11; vector-effect:non-scaling-stroke; opacity:.85; }
  .live .path polyline { animation:march 1s linear infinite; }
  @keyframes march { to { stroke-dashoffset:-13; } }
  .stopno { position:absolute; top:-9px; left:-7px; z-index:3; min-width:22px; height:22px; box-sizing:border-box; padding:0 5px; border-radius:11px; background:#1e88e5; color:#fff;
    font-size:12px; font-weight:800; display:flex; align-items:center; justify-content:center; box-shadow:0 0 0 2px #fff, 0 3px 6px rgba(0,0,0,.35); }
  .dept.stop-next { z-index:2; } .live .dept.stop-next .stopno { animation:need 1.1s ease-in-out infinite; }
  .dept.stop-done .stopno { background:#2e9d5b; }
  #next { background:#1e88e5; white-space:nowrap; }
  .checkout .total { display:flex; flex-direction:column; align-items:center; gap:3px; }
  .checkout .bar { display:block; width:100%; min-width:120px; height:7px; border-radius:4px; background:rgba(255,255,255,.22); overflow:hidden; }
  .checkout .bar i { display:block; height:100%; border-radius:4px; background:#43c169; transition:width .5s ease, background-color .3s; }
  .checkout .bar.over i { background:#ff9f1a; }
  .checkout .of { font-size:10.5px; font-weight:600; opacity:.85; }
  .checkout .bar.over + .of { color:#ffb84d; opacity:1; }
  .slot { position:absolute; z-index:2; transform:translate(-50%, -100%); white-space:nowrap; font-size:11.5px; font-weight:700; padding:3px 10px; border-radius:999px;
    background:rgba(255,255,255,.94); color:#2b2b2b; box-shadow:0 2px 6px rgba(0,0,0,.25); pointer-events:none; }
  .slot.soon { background:#e2231a; color:#fff; } .live .slot.soon { animation:need 1.4s ease-in-out infinite; }
  .narrow .slot { font-size:10px; padding:3px 8px; white-space:normal; max-width:80%; width:max-content; text-align:center; line-height:1.25; border-radius:12px; }
  /* Products ride the belt of the first checkout */
  .ware { position:absolute; left:4.2%; width:10.2%; top:8%; bottom:8%; overflow:hidden; pointer-events:none; }
  .ware img { position:absolute; left:15%; width:70%; aspect-ratio:1; object-fit:contain; border-radius:3px; background:#fff; animation:ride 4.5s linear infinite; animation-delay:calc(var(--k) * -1.5s); }
  @keyframes ride { from { top:-40%; } to { top:110%; } }
  /* In the evening the light in the market turns warm */
  .floor.evening::after { content:''; position:absolute; inset:0; pointer-events:none; z-index:5; border-radius:6px; mix-blend-mode:multiply;
    background:radial-gradient(ellipse at 50% 40%, rgba(255,214,150,.2), rgba(120,80,140,.34)); }
  /* Stands: recipes and the wish box of the household */
  .dept.kiosk { --h:6px; --side:#8a5a2b; border:3px solid #a8672c; border-radius:11px; background:repeating-linear-gradient(90deg, #fff7ea 0 12px, #f2a03d 12px 24px); }
  .dept.kiosk.wishes { --side:#a13a63; border-color:#c2577f; background:repeating-linear-gradient(90deg, #fff4f8 0 12px, #f06292 12px 24px); }
  .narrow .dept.kiosk .nm { display:none; }
  .wish-row .by { display:block; opacity:.6; font-size:12px; }
  .wish-row button { width:36px; height:36px; border-radius:50%; border:none; cursor:pointer; font-size:17px; flex:0 0 36px; }
  .wish-row .yes { background:#2e9d5b; color:#fff; } .wish-row .no { background:rgba(0,0,0,.08); }
  .inline { display:flex; gap:8px; align-items:flex-end; } .inline .field { flex:1; margin:8px 0 0; } .inline .btn { height:40px; }
  .ingr { display:flex; align-items:center; gap:10px; padding:8px 0; border-bottom:1px solid var(--divider-color, rgba(0,0,0,.1)); font-size:15px; cursor:pointer; }
  .ingr input { width:20px; height:20px; flex:0 0 20px; }
  .ingr small { margin-left:auto; opacity:.65; font-size:12px; white-space:nowrap; }
  .ingr.have span { opacity:.6; }
  .thinking { padding:18px 4px; opacity:.75; }
  .live .thinking::after { content:'…'; animation:need 1s ease-in-out infinite; display:inline-block; }
  .aisle { animation:enter .28s ease-out; }
  @keyframes enter { from { opacity:0; transform:scale(.96); } }
  .narrow .plan { padding:8px 8px 12px; }
  .narrow .dept .emo { font-size:15px; } .narrow .dept .nm { font-size:10px; padding:1px 5px; border-radius:7px; }
  .narrow .mini .b-light { display:none; } .narrow .dept.promo .mini .b-light { display:inline; }
  .narrow .mini b { font-size:10px; padding:2px 5px; }
  .narrow .sign { min-width:18px; height:18px; font-size:10px; }
  .narrow .me { width:24px; height:24px; font-size:14px; }
  @media (prefers-reduced-motion: reduce) { .dept, .dept *, .checkout, .aisle, .b-need, .me, .me *, .me::after, .dept::before, .checkout .till::before, .checkout .total, .floor, .door i { animation:none !important; transition:none !important; } .walker, .steam, .snow, .ware { display:none; } }
  .aisle { padding:4px 0 0; }
  .jump { display:block; margin:6px auto 0; border:none; border-radius:999px; padding:8px 14px; background:rgba(0,0,0,.08); cursor:pointer; font-weight:600; }
  .pill.back { min-height:46px; padding:10px 18px 10px 14px; font-size:16px; border-radius:14px; box-shadow:0 2px 6px rgba(0,0,0,.25); }
  .backbtn { position:absolute; left:14px; bottom:calc(14px + var(--lift, 0px)); z-index:5; width:56px; height:56px; opacity:0; pointer-events:none; transition:opacity .2s; border-radius:50%; border:none; cursor:pointer; font-size:34px; line-height:1; padding:0 4px 6px 0;
    background:var(--primary-color,#03a9f4); color:#fff; box-shadow:0 4px 12px rgba(0,0,0,.35); }
  .scrolled .backbtn { opacity:.94; pointer-events:auto; }
  .backbtn:active, .pill.back:active { transform:scale(.94); }
  .allwait.small { margin:10px 16px 0; font-size:13px; font-weight:500; opacity:.8; }
  .jump.all, .jump.more { background:#2e7d32; color:#fff; padding:10px 18px; font-size:14px; box-shadow:0 2px 6px rgba(0,0,0,.25); }
  .jump.more { margin:0 auto 18px; }
  .allbar { padding:10px 10px 2px; }
  .allbar:empty { display:none; }
  .allsum { font-size:12px; opacity:.7; margin:0 4px 6px; }
  .chips { display:flex; gap:6px; overflow-x:auto; scrollbar-width:none; -webkit-overflow-scrolling:touch; padding-bottom:4px; }
  .allbar .chips { flex-wrap:nowrap; }
  .chip { flex:none; border:none; border-radius:6px 6px 0 0; padding:7px 12px; font-weight:700; font-size:13px; background:#f4c430; color:#2b2b2b; cursor:pointer; box-shadow:0 2px 0 rgba(0,0,0,.18); }
  .chip small { opacity:.65; font-weight:500; }
  .chip:active { transform:translateY(1px); }
  .aisle.cool .chip, .aisle.frozen .chip { background:#cfe9f7; }
  .aisle.promo .chip { background:#e2231a; color:#fff; }
  .allwait { margin:40px 24px; text-align:center; font-weight:600; }
  .allwait i { display:block; height:8px; margin:14px auto 0; max-width:320px; border-radius:8px; background:rgba(0,0,0,.12); overflow:hidden; }
  .allwait b { display:block; height:100%; width:4%; background:#2e7d32; border-radius:8px; transition:width .6s; }
  .board { margin:10px 10px 18px; }
  .rail { display:flex; }
  .rail span { font-size:13px; font-weight:700; background:#f4c430; color:#2b2b2b; padding:3px 10px; border-radius:6px 6px 0 0; }
  .aisle.cool .rail span, .aisle.frozen .rail span { background:#cfe9f7; }
  .aisle.promo .rail span { background:#e2231a; color:#fff; }
  /* Shelves from the front: uprights left and right, a back wall, a board with a price rail. Rows of one shelf unit stand on each other. */
  .shelfrow { --up:#8a6a43; --plank:#b08a5c; --edge:#7b5d3c; --back:linear-gradient(180deg, rgba(190,150,95,.14), rgba(150,105,55,.26));
    display:flex; gap:10px; overflow-x:auto; overflow-y:hidden; padding:12px 10px 0; align-items:flex-end; position:relative;
    background:linear-gradient(180deg, rgba(0,0,0,.2), rgba(0,0,0,0) 12px), repeating-linear-gradient(90deg, rgba(90,60,20,.07) 0 2px, transparent 2px 66px), var(--back);
    border-radius:0 8px 0 0; border:solid var(--up); border-width:0 7px; border-bottom:13px solid var(--plank);
    box-shadow:inset 0 -2px 0 rgba(255,255,255,.28), 0 3px 0 var(--edge), 0 9px 12px rgba(0,0,0,.2); scroll-snap-type:x proximity; -webkit-overflow-scrolling:touch; scrollbar-width:thin; }
  .shelfrow.next { margin-top:3px; border-radius:0; }
  /* rows that fit the width do not scroll sideways: no scroller, no layer of their own on a phone */
  .shelfrow.w { overflow:hidden; -webkit-overflow-scrolling:auto; scroll-snap-type:none; }
  .shelfrow.vrow, .shelfrow.ghost { min-height:206px; box-sizing:border-box; }
  .ver { text-align:center; font-size:10px; opacity:.35; padding:2px 0 6px; }
  .board { filter:none; }
  /* cooling shelf: white enamel, light strip on top, cold air */
  .aisle.cool .shelfrow { --up:#dfe9ef; --plank:#e9f1f5; --edge:#8fb4cc; --back:linear-gradient(180deg, rgba(150,210,245,.16), rgba(90,170,225,.3));
    background:linear-gradient(180deg, rgba(255,255,255,.9), rgba(255,255,255,0) 9px), repeating-linear-gradient(180deg, rgba(255,255,255,.1) 0 1px, transparent 1px 9px), var(--back); }
  /* counter (meat, fish, cheese): curved glass above, steel front below */
  .aisle.counter .shelfrow { --up:#c3ccd2; --plank:#d5dce1; --edge:#8e9aa3; border-bottom-width:20px; border-radius:16px 16px 0 0; padding-top:16px;
    background:linear-gradient(180deg, rgba(255,255,255,.75), rgba(255,255,255,.1) 14px, rgba(255,255,255,0) 30px), linear-gradient(112deg, transparent 0 58%, rgba(255,255,255,.2) 58% 63%, transparent 63% 66%, rgba(255,255,255,.12) 66% 68%, transparent 68%), var(--back);
    box-shadow:inset 0 -3px 0 #e2231a, 0 3px 0 var(--edge), 0 9px 12px rgba(0,0,0,.2); }
  .aisle.counter .shelfrow.next { border-radius:0; }
  .aisle.d-fish .shelfrow { --back:radial-gradient(circle at 30% 30%, rgba(255,255,255,.7) 0 2px, transparent 3px) 0 0/13px 11px, radial-gradient(circle at 70% 70%, rgba(255,255,255,.5) 0 2px, transparent 3px) 0 0/17px 13px, linear-gradient(180deg, rgba(190,228,246,.5), rgba(150,205,235,.6)); box-shadow:inset 0 -3px 0 #2f8fd0, 0 3px 0 var(--edge), 0 9px 12px rgba(0,0,0,.2); }
  .aisle.d-meat .shelfrow { --back:linear-gradient(180deg, rgba(255,235,235,.3), rgba(245,205,205,.36)); }
  .aisle.d-cheese .shelfrow { --back:repeating-linear-gradient(90deg, rgba(160,110,40,.1) 0 2px, transparent 2px 46px), linear-gradient(180deg, rgba(250,225,150,.28), rgba(225,180,90,.34)); box-shadow:inset 0 -3px 0 #f4c430, 0 3px 0 var(--edge), 0 9px 12px rgba(0,0,0,.2); }
  /* freezer: dark frame, frosted glass */
  .aisle.frozen .shelfrow { --up:#2f6f9c; --plank:#2f6f9c; --edge:#1a4566; --back:linear-gradient(180deg, rgba(200,235,250,.35), rgba(120,190,230,.42));
    background:linear-gradient(180deg, rgba(255,255,255,.7), rgba(255,255,255,0) 12px), linear-gradient(118deg, transparent 0 34%, rgba(255,255,255,.22) 34% 41%, transparent 41% 47%, rgba(255,255,255,.14) 47% 50%, transparent 50%), radial-gradient(circle, rgba(255,255,255,.5) 0 1px, transparent 2px) 0 0/23px 19px, var(--back); }
  /* fruit and vegetables: wooden crates on green */
  .aisle.fresh .shelfrow { --up:#8a6a43; --plank:#c39a62; --edge:#7a5a34; --back:radial-gradient(circle, rgba(255,255,255,.16) 0 2px, transparent 3px) 0 0/18px 18px, linear-gradient(180deg, rgba(74,148,81,.2), rgba(52,120,60,.32));
    border-bottom-style:solid; box-shadow:inset 0 -2px 0 rgba(255,255,255,.28), inset 0 -15px 0 -13px transparent, 0 3px 0 var(--edge), 0 9px 12px rgba(0,0,0,.2); }
  /* bakery: baskets */
  .aisle.bakery .shelfrow { --up:#7a4e24; --plank:#b9813f; --edge:#6d4420; --back:repeating-linear-gradient(45deg, rgba(150,95,35,.1) 0 6px, transparent 6px 12px), repeating-linear-gradient(-45deg, rgba(150,95,35,.1) 0 6px, transparent 6px 12px), linear-gradient(180deg, rgba(235,190,120,.22), rgba(200,145,75,.3)); }
  /* drinks: steel racks */
  .aisle.drinks .shelfrow { --up:#544a86; --plank:#6a5ba5; --edge:#40366e; --back:linear-gradient(180deg, rgba(130,115,190,.16), rgba(95,80,160,.28)); }
  .aisle.promo .shelfrow { --up:#b71c15; --plank:#e2231a; --edge:#96140f; --back:linear-gradient(180deg, rgba(255,225,77,.16), rgba(226,35,26,.14)); }
  /* the price tags sit on the rail of the board */
  .aisle .p .tag { box-shadow:0 -1px 0 rgba(0,0,0,.12), 0 1px 0 rgba(0,0,0,.2); }
  .spacer { height:110px; }
  .narrow.in-aisle .search { display:none; }
  .narrow .search { flex:0 1 150px; }
`;

// Departments that are served over a counter in a real store.
const COUNTERS = ['meat', 'fish', 'cheese'];
// Browsers that keep the scroll position by themselves when something above changes its height (Safari does not).
const ANCHORS = typeof CSS !== 'undefined' && CSS.supports && CSS.supports('overflow-anchor', 'auto');
// The fixed upper limit: a single scrolling row holds at most ROW_MAX products, a shelf at most
// ROWS_AT_ONCE filled rows before its rows are only filled around what you see.
const ROW_MAX = 14;
const ROWS_AT_ONCE = 3;

export class PicnicMarketCard extends PicnicBaseCard {
  static defaults() { return { title: '', height: 'calc(100dvh - 120px)', hidden: [], per_shelf: 6, animations: true, history_back: true, budget: '', wish_mode: false, persons: 4 }; }
  static getConfigElement() { return document.createElement('picnic-market-card-editor'); }
  static getStubConfig() { return { title: '' }; }
  getCardSize() { return 12; }
  getGridOptions() { return { columns: 'full', rows: 'auto' }; }

  _build() {
    this.shadowRoot.innerHTML = `<style>${BASE_CSS}${CSS}</style>
      <ha-card><div class="box" id="box">
        <div class="head">
          <button class="pill back" id="back" hidden></button>
          <button class="pill" id="next" hidden></button>
          <span class="title" id="title"></span>
          <form class="search" id="form"><input id="q" type="search" autocomplete="off" enterkeyhint="search"></form>
        </div>
        <div class="body" id="body"></div>
        <button class="backbtn" id="back2" hidden>‹</button>
        <button class="cartbtn" id="cart" hidden><span class="ico">🛒</span><b class="n">–</b><small class="sum"></small></button>
        <div class="toast" id="toast" hidden></div>
        <div class="sheet" id="sheet" hidden></div>
      </div></ha-card>`;
    const $ = (id) => this.shadowRoot.getElementById(id);
    this._box = $('box');
    this._lists = {};
    this._nav = this._nav || [];
    // Shelf pictures are asked in the small size; where Picnic has none, the usual one is taken.
    this.shadowRoot.addEventListener('error', (e) => {
      const img = e.target;
      if (img && img.tagName === 'IMG' && img.dataset.full && img.src !== img.dataset.full) { noSmallPictures(); img.src = img.dataset.full; }
    }, true);
    if (typeof MutationObserver !== 'undefined') new MutationObserver(() => this._watchRows()).observe($('body'), { childList: true, subtree: true });
    $('back').addEventListener('click', () => this._back());
    $('back2').addEventListener('click', () => this._back());
    this.addEventListener('keydown', (e) => { if (e.key === 'Escape' && (this._nav.length || this._sheetOpen())) { e.stopPropagation(); this._back(); } });
    // The round button only appears once the header is far from the thumb: after scrolling down.
    $('body').addEventListener('scroll', () => this._box.classList.toggle('scrolled', $('body').scrollTop > 160), { passive: true });
    $('next').addEventListener('click', () => this._routeNext());
    $('form').addEventListener('submit', (e) => { e.preventDefault(); const q = $('q').value.trim(); if (q) { $('q').blur(); this._showSearch(q); } });
    $('cart').addEventListener('click', () => this.showCart());
    $('body').addEventListener('click', (e) => {
      const d = e.target.closest('[data-dept]');
      if (d) return this._walkTo(d);
      if (e.target.closest('.checkout')) return this.showCart();
      if (e.target.closest('.routebtn')) return this._routeStart();
      const k = e.target.closest('[data-kiosk]');
      if (k) return k.dataset.kiosk === 'recipes' ? this._showRecipes() : this._showWishes();
      const j = e.target.closest('[data-jump]');
      if (j) return this._showDept(j.dataset.jump);
      const sec = e.target.closest('[data-sec]');
      if (sec && this._all) return this._allSection(+sec.dataset.sec);
      if (e.target.closest('[data-offers]')) return this._showOffers();
      const f = e.target.closest('[data-fav]');
      if (f) return this._toggleFav(f);
    });
    this._drag = new DragController(this._box, {
      items: '.p',
      item: (el) => (this._lists[el.dataset.list] || [])[+el.dataset.i],
      visual: (p) => ({ image: p.image }),
      targets: () => [{ el: $('cart'), id: 'cart', margin: 36 }],
      onTap: (p, el) => { flyTo(this._box, el, $('cart'), p.image); this._take(p, el).catch(() => {}); },
      onDrop: (p, el) => this._take(p, el).catch(() => {}),
    });
    if (window.ResizeObserver) {
      new ResizeObserver(() => {
        const narrow = this._box.clientWidth < 640;
        this._box.classList.toggle('narrow', narrow);
        if (narrow !== this._narrow) { this._narrow = narrow; if (this._view === 'market') this._showMarket(); }
      }).observe(this._box);
    }
  }

  _render() {
    if (!this._box || !this._hass) return;
    const $ = (id) => this.shadowRoot.getElementById(id);
    this._box.style.height = this._config.height;
    $('q').placeholder = this.t('search_placeholder');
    this._backLabel(this._nav[this._nav.length - 2]?.title || this.t('back'));
    if (this._missing) { $('body').innerHTML = `<div class="notice">${esc(this.t('setup_missing'))}</div>`; return; }
    if (!this._view) this._showMarket();
  }

  _stateChanged(prev, state) {
    this._prepareCatalog();
    const $ = (id) => this.shadowRoot.getElementById(id);
    const cart = state.cart || {};
    this.shadowRoot.querySelectorAll('.n').forEach((e) => { e.textContent = cart.count ?? '–'; });
    this.shadowRoot.querySelectorAll('.sum').forEach((e) => { e.textContent = this.money(cart.total); });
    if (prev && prev.cart?.count !== cart.count) [$('cart'), this.shadowRoot.querySelector('.checkout')].forEach((e) => {
      if (e) { e.classList.remove('bounce'); void e.offsetWidth; e.classList.add('bounce'); }
    });
    const listsChanged = !prev || prev.staples !== state.staples || prev.offers !== state.offers || prev.country !== state.country || prev.pantry !== state.pantry || prev.wishes !== state.wishes || prev.can_scan !== state.can_scan;
    // While the cart is driving the floor stays as it is; the next view shows the new state anyway.
    if (this._view === 'market' && listsChanged && !this._walking && !this._routing) this._showMarket();
    if (!this._view) this._render();
    if (this._sheetKind === 'wishes' && (!prev || prev.wishes !== state.wishes)) this._drawWishes();
  }

  connectedCallback() {
    super.connectedCallback();
    this._pop = this._pop || (() => this._onPop());
    window.addEventListener('popstate', this._pop);
    // The cart must stay in sight: when the card is taller than the screen and the page scrolls,
    // cart, back button, toast and sheets are lifted to the visible lower edge.
    this._pin = this._pin || (() => { if (!this._pinRaf) this._pinRaf = requestAnimationFrame(() => { this._pinRaf = 0; this._pinNow(); }); });
    window.addEventListener('scroll', this._pin, { capture: true, passive: true });
    window.addEventListener('resize', this._pin, { passive: true });
    window.visualViewport?.addEventListener('resize', this._pin);
    window.visualViewport?.addEventListener('scroll', this._pin);
    this._pin();
  }

  _pinNow() {
    const box = this._box;
    if (!box || !this.isConnected) return;
    const r = box.getBoundingClientRect();
    const vv = window.visualViewport;
    const bottom = vv ? vv.offsetTop + vv.height : window.innerHeight;
    const lift = Math.max(0, Math.min(Math.round(r.bottom - bottom), r.height - 150));
    if (lift !== this._lift) { this._lift = lift; box.style.setProperty('--lift', `${lift}px`); }
  }

  disconnectedCallback() { super.disconnectedCallback(); clearInterval(this._tick); this._tick = null; window.removeEventListener('popstate', this._pop); this._hist = false;
    window.removeEventListener('scroll', this._pin, { capture: true }); window.removeEventListener('resize', this._pin);
    window.visualViewport?.removeEventListener('resize', this._pin); window.visualViewport?.removeEventListener('scroll', this._pin); }

  // A product from the shelf goes into the cart; something missing from the pantry is reordered (and marked as ordered there).
  _take(p, el) {
    if (this._config.wish_mode) {
      // On the dashboards of the children a tap is a wish; whoever does the shopping accepts it.
      if (el) el.classList.add('busy');
      return this.run(this._hub.call('wish/add', { name: p.name, product_id: p.uid || String(p.id || '').startsWith('name:') ? null : p.id, image: p.image || null, price: p.promo_price ?? p.price ?? null }),
        this.t('wished', { name: p.name })).finally(() => { if (el) { el.classList.remove('busy'); el.classList.add('ok'); setTimeout(() => el.classList.remove('ok'), 1400); } });
    }
    if (!p.uid) return this.addToCart(p, el);
    if (el) el.classList.add('busy');
    return this.run(this._hub.call('pantry/reorder', { uid: p.uid }), this.t('added', { name: p.name }))
      .finally(() => { if (el) { el.classList.remove('busy'); el.classList.add('ok'); setTimeout(() => el.classList.remove('ok'), 1400); } });
  }

  /** Pantry items that run low or are used up, per department. */
  _needs() {
    const need = {};
    (this._state?.pantry || []).forEach((p) => {
      if (p.status !== 'low' && p.status !== 'empty') return;
      const d = departmentOf(p.name, this._hidden);
      if (d) (need[d] = need[d] || []).push(p);
    });
    return need;
  }

  /** Weekly budget: a number in the card options or the state of a helper (e.g. input_number). */
  _budget() {
    const b = this._config.budget;
    if (b == null || b === '') return 0;
    if (typeof b === 'number') return b;
    if (/^[\d.,]+$/.test(String(b))) return parseFloat(String(b).replace(',', '.')) || 0;
    return parseFloat(this._hass.states?.[b]?.state) || 0;
  }

  /** Delivery slot of the Picnic integration: found by its sensors, whatever they are called. */
  _slot() {
    const hass = this._hass; const reg = hass.entities || {};
    const state = (key, option) => {
      const id = (option && this._config[option]) || Object.keys(reg).find((e) => reg[e].platform === 'picnic' && reg[e].translation_key === key);
      return id ? hass.states?.[id]?.state : undefined;
    };
    const date = (key, option) => { const v = state(key, option); const d = v ? new Date(v) : null; return d && !Number.isNaN(d.getTime()) ? d : null; };
    const now = Date.now();
    const fmt = (d) => new Intl.DateTimeFormat(hass.locale?.language || hass.language || 'en', { weekday: 'short', hour: '2-digit', minute: '2-digit' }).format(d);
    const deadline = date('selected_slot_max_order_time', 'deadline_entity');
    const start = date('selected_slot_start', 'slot_entity');
    const minimum = parseFloat(state('selected_slot_min_order_value')) || 0;
    if (deadline && deadline.getTime() > now) {
      const min = Math.floor((deadline.getTime() - now) / 60000);
      const left = min >= 2880 ? `${Math.floor(min / 1440)} d` : min >= 60 ? `${Math.floor(min / 60)} h ${min % 60} min` : `${min} min`;
      return { text: `🚚 ${start ? `${fmt(start)} · ` : ''}${this.t('order_by', { time: fmt(deadline), left })}`, soon: min < 180, minimum };
    }
    const next = date('next_delivery_eta_start') || date('next_delivery_slot_start');
    if (next && next.getTime() > now) return { text: `🚚 ${this.t('delivery', { time: fmt(next) })}`, soon: false, minimum: 0 };
    if (state('selected_slot_start') !== undefined) return { text: `🚚 ${this.t('no_slot')}`, soon: false, minimum };
    return null;
  }

  // ------------------------------------------------------------------ wishes and recipes
  closeSheet() { super.closeSheet(); this._sheetKind = null; this._histSync(); }
  sheet(html, onReady) { super.sheet(html, onReady); this._histSync(); }

  _showWishes() { this.sheet('<div id="wishes"></div>'); this._sheetKind = 'wishes'; this._drawWishes(); }

  _drawWishes() {
    const root = this.shadowRoot.getElementById('wishes');
    if (!root) return;
    const wishes = this._state?.wishes || []; const mine = !!this._config.wish_mode;
    const typed = root.querySelector('#w-name')?.value || '';
    root.innerHTML = `<h3>💝 ${esc(this.t('wishes'))} <span class="muted">${wishes.length || ''}</span></h3>
      <div class="cart-list">${wishes.map((w) => `<div class="cart-row wish-row">
        ${w.image ? `<img src="${esc(w.image)}" alt="" loading="lazy">` : '<span class="cart-ph">🎁</span>'}
        <div class="cart-name">${esc(w.name)}<span class="by">${esc(w.by ? this.t('wish_by', { name: w.by }) : '')}${w.price != null ? ` · ${this.money(w.price)}` : ''}</span></div>
        ${mine ? '' : `<button class="yes" data-yes="${esc(w.uid)}" aria-label="${esc(this.t('wish_accept'))}">✓</button>`}
        <button class="no" data-no="${esc(w.uid)}" aria-label="${esc(this.t('wish_decline'))}">✕</button></div>`).join('') || `<p class="muted">${esc(this.t('wishes_empty'))}</p>`}</div>
      <form class="inline" id="w-form"><label class="field">${esc(this.t('wish_new'))}<input id="w-name" autocomplete="off" enterkeyhint="send"></label>
        <button class="btn primary">💝 ${esc(this.t('wish_send'))}</button></form>
      ${!mine && wishes.length > 1 ? `<div class="row"><button class="btn primary" id="w-all">🛒 ${esc(this.t('wish_all'))}</button></div>` : ''}`;
    root.querySelector('#w-name').value = typed;
    root.querySelector('#w-form').onsubmit = (e) => {
      e.preventDefault();
      const input = root.querySelector('#w-name'); const name = input.value.trim();
      if (!name) { input.focus(); return; }
      input.value = '';
      this.run(this._hub.call('wish/add', { name }), this.t('wished', { name })).catch(() => {});
    };
    root.querySelectorAll('[data-yes]').forEach((b) => { b.onclick = () => { b.disabled = true; this.run(this._hub.call('wish/accept', { uid: b.dataset.yes })).then((r) => this.toast(this.t('added', { name: r.name }))).catch(() => { b.disabled = false; }); }; });
    root.querySelectorAll('[data-no]').forEach((b) => { b.onclick = () => this.run(this._hub.call('wish/remove', { uid: b.dataset.no })).catch(() => {}); });
    const all = root.querySelector('#w-all');
    if (all) all.onclick = async () => { all.disabled = true; for (const w of wishes) { try { await this._hub.call('wish/accept', { uid: w.uid }); } catch (err) { this.toast(this.t('failed', { error: err?.message || err }), { error: true }); break; } } };
  }

  _showRecipes() {
    const recent = this._state?.recipes || [];
    this.sheet(`<h3>👩‍🍳 ${esc(this.t('recipe_title'))}</h3>
      <form class="inline" id="r-form"><label class="field">${esc(this.t('recipe_dish'))}<input id="r-dish" autocomplete="off" enterkeyhint="search"></label>
        <label class="field" style="flex:0 0 76px">${esc(this.t('recipe_persons'))}<select id="r-persons">${[1, 2, 3, 4, 5, 6, 8].map((n) => `<option${n === (this._config.persons || 4) ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
        <button class="btn primary">${esc(this.t('recipe_go'))}</button></form>
      <div class="chips" style="margin-top:10px">${recent.map((r) => `<button class="chip" data-dish="${esc(r.dish)}" data-persons="${r.persons || 4}">${esc(r.dish)}</button>`).join('')}</div>
      <div id="r-out"></div>`, (root) => {
      const out = root.querySelector('#r-out'); const input = root.querySelector('#r-dish');
      const plan = async (dish, persons) => {
        out.innerHTML = `<p class="thinking">${esc(this.t('recipe_thinking'))}</p>`;
        let res;
        try { res = await this._hub.call('recipe/plan', { dish, persons }); } catch (err) { out.innerHTML = `<p class="notice">${esc(err?.message || err)}</p>`; return; }
        const missing = res.ingredients.filter((i) => !i.have).length;
        out.innerHTML = `<h3 style="margin-top:14px">${esc(res.dish)} <span class="muted">${esc(this.t('recipe_missing', { n: missing, all: res.ingredients.length }))}</span></h3>
          ${res.ingredients.map((i, k) => `<label class="ingr${i.have ? ' have' : ''}"><input type="checkbox" data-k="${k}"${i.have ? '' : ' checked'}><span>${esc(i.name)}</span>
            <small>${i.have ? `✓ ${esc(this.t('recipe_have'))}` : `🟡 ${esc(this.t('recipe_need'))}`}</small></label>`).join('')}
          <div class="row"><button class="btn primary" id="r-add"></button></div>`;
        const add = out.querySelector('#r-add');
        const picked = () => [...out.querySelectorAll('input:checked')].map((c) => res.ingredients[+c.dataset.k].name);
        const label = () => { add.textContent = `🛒 ${this.t('recipe_add', { n: picked().length })}`; add.disabled = !picked().length; };
        out.onchange = label; label();
        add.onclick = async () => {
          add.disabled = true; add.textContent = this.t('loading');
          try {
            const r = await this.run(this._hub.call('recipe/add', { names: picked() }));
            this.closeSheet();
            this.toast(r.failed.length ? this.t('recipe_partly', { n: r.added.length, failed: r.failed.join(', ') }) : this.t('recipe_done', { n: r.added.length }), { error: !r.added.length });
          } catch { label(); }
        };
      };
      root.querySelector('#r-form').onsubmit = (e) => { e.preventDefault(); const dish = input.value.trim(); if (dish) { input.blur(); plan(dish, +root.querySelector('#r-persons').value); } else input.focus(); };
      root.querySelectorAll('[data-dish]').forEach((b) => { b.onclick = () => { input.value = b.dataset.dish; root.querySelector('#r-persons').value = b.dataset.persons; plan(b.dataset.dish, +b.dataset.persons); }; });
      if (!recent.length) setTimeout(() => input.focus(), 50);
    });
  }

  // ------------------------------------------------------------------ shopping route
  _routeStops() {
    const need = this._needs();
    return floorPlan(this._narrow, this._hidden).route.filter((id) => need[id]);
  }

  _routeStart() {
    const stops = this._routeStops();
    if (!stops.length) return;
    this._route = { stops, i: 0 };
    this._routeGo();
  }

  // Shows the market with the route, then the cart drives to the next stop.
  _routeGo() {
    this._showMarket();
    const id = this._route.stops[this._route.i];
    const token = this._token;
    this._routing = true;
    setTimeout(() => {
      this._routing = false;
      if (token !== this._token || !this._route) return;
      const el = this.shadowRoot.querySelector(`[data-dept="${id}"]`);
      if (el) this._walkTo(el);
    }, this._live ? 700 : 0);
  }

  _routeNext() {
    if (!this._route) return;
    this._route.i += 1;
    if (this._route.i < this._route.stops.length) { this._routeGo(); return; }
    this._route = null;
    this._showMarket();
    const me = this.shadowRoot.querySelector('.me'); const till = this.shadowRoot.querySelector('.checkout');
    if (me && till) { this._me = [parseFloat(till.style.left) + parseFloat(till.style.width) / 2, parseFloat(till.style.top) - 3]; me.classList.add('drive'); me.style.left = `${this._me[0]}%`; me.style.top = `${this._me[1]}%`; }
    this.toast(this.t('route_done'));
    setTimeout(() => { if (this._view === 'market') this.showCart(); }, this._live ? 600 : 0);
  }

  get _hidden() { return this._config.hidden || []; }
  // Animations can be switched off for slow displays; the system setting "reduce motion" does the same.
  get _live() { return this._config.animations !== false && !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); }
  _label(dept) { return dept.label[lang(this._hass)] || dept.label.en; }
  _dept(id) {
    const base = DEPARTMENTS[id];
    const custom = (this._config.departments || {})[id];
    return custom ? { ...base, ...custom, label: custom.label ? { en: custom.label, de: custom.label } : base.label } : base;
  }

  // ------------------------------------------------------------------ views
  _showMarket() {
    this._view = 'market';
    this._trailReport();
    this._trail(null);
    this._nav = [];
    this._histSync();
    this._token = (this._token || 0) + 1;
    const $ = (id) => this.shadowRoot.getElementById(id);
    this._box.classList.remove('in-aisle');
    $('back').hidden = true;
    $('back2').hidden = true;
    $('next').hidden = true;
    $('cart').hidden = true;
    $('title').textContent = `🛒 ${this._config.title || this.t('market')}`;
    const plan = floorPlan(this._narrow, this._hidden);
    const st = this._state || {};
    const staples = {}; const offers = {}; const need = {};
    const route = this._route; const stopsNow = route ? route.stops : [];
    (st.staples || []).forEach((s) => { const d = departmentOf(s.name, this._hidden); if (d) staples[d] = (staples[d] || 0) + 1; });
    (st.offers || []).forEach((o) => { const d = departmentOf(o.name, this._hidden) || departmentOf(o.matches, this._hidden); if (d) offers[d] = (offers[d] || 0) + 1; });
    // What runs low or is used up in the pantry shows where you have to go.
    Object.entries(this._needs()).forEach(([d, items]) => { need[d] = items.length; });
    const live = this._live;
    const extras = { bakery: '<span class="steam"><i></i><i></i><i></i></span>', frozen: '<span class="snow"><i>❄</i><i>❄</i><i>❄</i><i>❄</i></span>' };
    const slot = this._slot(); let slotAt = null;
    const place = ([x, y, w, h], i) => `left:${x}%;top:${y}%;width:${w}%;height:${h}%;--i:${i}`;
    const cells = plan.items.map(({ id, box, look }, i) => {
      if (id === 'promo') {
        const nO = (st.offers || []).length; const nS = (st.staples || []).length;
        return `<button class="dept promo" style="${place(box, i)}" data-dept="promo">
          <span class="emo">🏷️</span><span class="nm">${esc(this.t('for_you'))}</span>
          <span class="mini">${nO ? `<b class="b-red">% ${esc(this.t('offers_n', { n: nO }))}</b>` : ''}${nS ? `<b class="b-light">★ ${nS}</b>` : ''}</span></button>`;
      }
      if (id === 'checkout') {
        const budget = this._budget(); const total = Number(st.cart?.total) || 0;
        const minimum = slot?.minimum || 0;
        const bar = budget > 0 ? `<i class="bar${total >= budget ? ' over' : ''}"><i style="width:${Math.min(100, Math.round((total / budget) * 100))}%"></i></i>
          <span class="of">${esc(this.t('budget_of', { budget: this.money(budget) }))}</span>`
          : minimum > total ? `<span class="of">${esc(this.t('min_left', { amount: this.money(minimum - total) }))}</span>` : '';
        const ware = live ? `<span class="ware">${(st.cart?.lines || []).filter((l) => l.image).slice(0, 3).map((l, k) => `<img style="--k:${k}" src="${esc(l.image)}" alt="">`).join('')}</span>` : '';
        slotAt = [box[0] + box[2] / 2, box[1] - 1.2];
        return `<div class="checkout" style="${place(box, i)}" role="button" title="${esc(this.t('checkout'))}"><i class="till"></i><i class="till"></i><i class="till"></i>${ware}
          <span class="total"><span>🛒 <b class="n">${esc(st.cart?.count ?? '–')}</b> <small class="sum">${esc(this.money(st.cart?.total))}</small></span>${bar}</span></div>`;
      }
      if (id === 'recipes' || id === 'wishes') {
        if (id === 'recipes' && !st.can_scan) return '';
        const n = id === 'wishes' ? (st.wishes || []).length : 0;
        return `<button class="dept kiosk ${id}" style="${place(box, i)}" data-kiosk="${id}">
          <span class="emo">${id === 'recipes' ? '👩‍🍳' : '💝'}</span><span class="nm">${esc(this.t(id))}</span>
          <span class="mini">${n ? `<b class="b-red">${n}</b>` : ''}</span></button>`;
      }
      const d = this._dept(id);
      const tint = TINT[id] || (id === 'fruit' ? ['#f0553f', '#f6d04d'] : id === 'veg' ? ['#f0553f', '#bfe58a'] : []);
      const badges = `${need[id] ? `<b class="b-need">${esc(this.t('missing_n', { n: need[id] }))}</b>` : ''}${staples[id] ? `<b class="b-light">★ ${staples[id]}</b>` : ''}${offers[id] ? `<b class="b-red">% ${offers[id]}</b>` : ''}`;
      const stop = stopsNow.indexOf(id);
      const stopCls = stop < 0 ? '' : stop < route.i ? ' stop-done' : stop === route.i ? ' stop-next' : '';
      const stopNo = stop < 0 ? '' : `<span class="stopno">${stop < route.i ? '✓' : stop + 1}</span>`;
      return `<button class="dept ${d.kind} ${look}${offers[id] ? ' offer' : ''}${this._flash === id ? ' flash' : ''}${stopCls}" data-dept="${id}"
        style="${place(box, i)}${tint.map((c, k) => `;--c${k + 1}:${c}`).join('')}">
        <span class="emo">${d.emoji}</span><span class="nm">${esc(this._label(d))}</span><span class="mini">${badges}</span>${stopNo}${live ? extras[d.kind] || '' : ''}</button>`;
    }).join('');
    const signs = plan.aisles.map(([x, y], i) => `<span class="sign" style="left:${x}%;top:${y}%" title="${esc(this.t('aisle', { n: i + 1 }))}">${i + 1}</span>`).join('');
    const doors = Object.entries(plan.doors).map(([key, [x, w]]) => `<span class="door ${key}" style="left:${x}%;width:${w}%"><i></i><i></i><span>${esc(this.t(key))} ${key === 'exit' ? '⬇' : '⬆'}</span></span>`).join('');
    const me = this._me || plan.start;
    const intro = !this._seen; this._seen = true; this._flash = null;
    // Two customers stroll through the aisles (only decoration, they never catch a tap).
    const a = plan.aisles; const ys = plan.walk;
    const walkers = live ? [[a[1], a[2], '#3f7fbf', '#5a3b22', 34, 0], [a[a.length - 1], a[a.length - 2], '#d9603f', '#e8c36a', 41, -17]].map(([p, q, c, hair, t, d]) =>
      `<span class="walker" style="--x1:${p[0]}%;--x2:${q[0]}%;--y1:${ys[0]}%;--y2:${ys[1]}%;--y3:${ys[2]}%;--c:${c};--hair:${hair};--t:${t}s;--d:${d}s"><i></i></span>`).join('') : '';
    // The route as a dotted line from the cart through the remaining stops to the checkout.
    let path = '';
    if (route) {
      // The cart stands in front of a department; between two stops the way runs along the aisles.
      const at = (id) => { const it = plan.items.find((x) => x.id === id); return it ? [it.box[0] + it.box[2] / 2, id === 'checkout' ? it.box[1] - 3 : Math.min(97, it.box[1] + it.box[3] + 2.5)] : null; };
      const stopsAt = [me, ...route.stops.slice(route.i).map(at), at('checkout')].filter(Boolean);
      const pts = [stopsAt[0]];
      stopsAt.slice(1).forEach((q) => {
        const from = pts[pts.length - 1];
        if (Math.abs(from[1] - q[1]) > 3) {
          const mid = (from[0] + q[0]) / 2;
          const ax = plan.aisles.map(([x]) => x).reduce((best, x) => (Math.abs(x - mid) < Math.abs(best - mid) ? x : best));
          pts.push([ax, from[1]], [ax, q[1]]);
        }
        pts.push(q);
      });
      path = `<svg class="path" viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points="${pts.map((q) => q.join(',')).join(' ')}"/></svg>`;
    }
    const slotChip = slot && slotAt ? `<span class="slot${slot.soon ? ' soon' : ''}" style="left:${slotAt[0]}%;top:${slotAt[1]}%">${esc(slot.text)}</span>` : '';
    const stops = route ? [] : this._routeStops();
    const evening = this._hass.states?.['sun.sun']?.state === 'below_horizon';
    $('body').innerHTML = `<div class="plan${intro ? ' intro' : ''}${live ? ' live' : ''}${stops.length ? ' has-route' : ''}"><div class="floor${evening ? ' evening' : ''}">${cells}${signs}${doors}${walkers}${path}${slotChip}
      <span class="me" style="left:${me[0]}%;top:${me[1]}%"><span>🛒</span></span></div></div>
      ${stops.length ? `<div class="routebar"><button class="routebtn">▶ ${esc(this.t('route_start', { n: stops.length }))}</button></div>` : `<div class="hint">${esc(this.t('market_hint'))}</div>`}<div class="ver">v${VERSION}</div>`;
    // The countdown of the delivery slot stays current while the market is open.
    if (!this._tick) this._tick = setInterval(() => {
      const chip = this.shadowRoot.querySelector('.slot'); const now = chip && this._view === 'market' ? this._slot() : null;
      if (now) { chip.textContent = now.text; chip.classList.toggle('soon', now.soon); }
    }, 30000);
  }

  // The cart drives to the department, then its shelves open.
  _walkTo(el) {
    const id = el.dataset.dept;
    const me = this.shadowRoot.querySelector('.me');
    if (this._view !== 'market' || !me || !this._live) { if (me) this._me = [parseFloat(el.style.left) + parseFloat(el.style.width) / 2, Math.min(97, parseFloat(el.style.top) + parseFloat(el.style.height) + 2.5)]; return this._showDept(id); }
    const x = parseFloat(el.style.left) + parseFloat(el.style.width) / 2;
    const y = Math.min(97, parseFloat(el.style.top) + parseFloat(el.style.height) + 2.5);
    this._me = [x, y];
    if (this._walking) return undefined;
    this._walking = true;
    el.classList.add('go');
    me.classList.add('drive');
    me.style.left = `${x}%`; me.style.top = `${y}%`;
    const token = this._token;
    const floor = this.shadowRoot.querySelector('.floor');
    setTimeout(() => { if (token === this._token && floor) { floor.style.transformOrigin = `${x}% ${y}%`; floor.classList.add('zoom'); } }, 380);
    setTimeout(() => { this._walking = false; if (token === this._token) this._showDept(id); }, 620);
    return undefined;
  }

  _showDept(id) {
    if (id === 'promo') return this._showPromo();
    const d = this._dept(id);
    if (!d) return;
    this._trail('open', { v: VERSION, dept: id, sections: null, total: null, n: 0 });
    const country = (this._state?.country || 'de').toLowerCase();
    const staples = (this._state?.staples || []).filter((s) => departmentOf(s.name, this._hidden) === id);
    const boards = [];
    const missing = (this._needs()[id] || []).map((p) => ({ uid: p.uid, id: p.product_id || `name:${p.name}`, name: p.name, image: p.image, unit: p.location || '' }));
    if (missing.length) boards.push({ label: this.t('missing_here'), items: missing });
    // Our favourites of this department come first, the whole assortment follows below.
    const mine = new Set((this._favIds || {})[id] || []);
    const favs = (this._state?.staples || []).filter((s) => s.pinned && (staples.includes(s) || mine.has(s.product_id)));
    if (favs.length) boards.push({ label: this.t('favourites_here'), items: favs, staple: true, wrap: true });
    const usual = staples.filter((s) => !favs.includes(s));
    if (usual.length) boards.push({ label: this.t('always_here'), items: usual, staple: true });
    d.shelves.forEach((s) => boards.push({
      label: s.label[lang(this._hass)] || s.label.en || s.label,
      terms: Array.isArray(s.terms) ? s.terms : (s.terms[country] || s.terms.de),
    }));
    const top = boards.filter((b) => b.items);
    const shelves = boards.filter((b) => !b.items);
    this._showAisle(`${d.emoji} ${this._label(d)}`, { kind: 'dept', id }, top, `${d.kind}${COUNTERS.includes(id) ? ' counter' : ''} d-${id}`, '',
      `<div class="allbar" id="allbar"></div><div id="allbody"><section class="board"><div class="rail"><span>&nbsp;</span></div><div class="shelfrow">${placeholderTiles()}</div></section></div>`);
    this._deptCatalog(id, d, top, shelves, this._token);
    const r = this._route;
    if (r && r.stops[r.i] === id) {
      const next = r.stops[r.i + 1]; const nd = next && this._dept(next);
      const btn = this.shadowRoot.getElementById('next');
      btn.textContent = `${r.i + 1}/${r.stops.length} · ${nd ? this.t('next_stop', { dept: this._narrow ? nd.emoji : `${nd.emoji} ${this._label(nd)}` }) : this.t('to_checkout')}`;
      btn.hidden = false;
    } else if (r) this._route = null;
  }

  _showPromo() {
    const st = this._state || {};
    const boards = [];
    const favs = (st.staples || []).filter((s) => s.pinned);
    boards.push(favs.length ? { label: this.t('favourites'), items: favs, wrap: true, staple: true } : { label: this.t('favourites'), items: [], hint: this.t('favourites_empty') });
    if ((st.offers || []).length) boards.push({ label: this.t('offers_for_you'), items: st.offers.map((o) => ({ ...o, promo: true })), wrap: true });
    if ((st.staples || []).length) boards.push({ label: this.t('your_staples'), items: st.staples, wrap: true, staple: true });
    this._showAisle(`🏷️ ${this.t('for_you')}`, { kind: 'dept', id: 'promo' }, boards, 'promo', `<button class="jump all" data-offers="1">🏷️ ${esc(this.t('all_offers'))}</button>`);
  }

  _showSearch(q) {
    const id = departmentOf(q, this._hidden);
    let jump = '';
    if (id) {
      const d = this._dept(id); const n = aisleOf(id, this._narrow);
      const dept = `${d.emoji} ${this._label(d)}`;
      jump = `<button class="jump" data-jump="${id}">${esc(n ? this.t('lies_in_aisle', { n, dept }) : this.t('lies_in', { dept }))}</button>`;
      this._flash = id; // back in the market this department lights up
    }
    this._showAisle(`🔍 „${q}“`, { kind: 'search', id: q }, [{ label: this.t('results_for', { q }), terms: [q], limit: 40, wrap: true }], 'shelf', jump);
  }

  // Shelves of a department as the catalogue needs them: search terms of the Picnic country.
  _shelves(d) {
    const country = (this._state?.country || 'de').toLowerCase();
    return d.shelves.map((s) => ({
      label: String(s.label[lang(this._hass)] || s.label.en || s.label).slice(0, 80),
      terms: (Array.isArray(s.terms) ? s.terms : (s.terms[country] || s.terms.de)).slice(0, 8),
    }));
  }

  // A department shows everything Picnic sells there, straight from the copy Home Assistant keeps.
  // Only while that copy is still being collected the old shelves (a few search hits each) stand in.
  async _deptCatalog(id, d, top, shelves, token, quiet = false) {
    const $ = (i) => this.shadowRoot.getElementById(i);
    let st = null;
    if (!this._noCatalog) {
      try { st = await this._hub.call('catalog/status', { dept: id, shelves: this._shelves(d) }); } catch (e) { this._noCatalog = true; }
      if (token !== this._token) return;
    }
    if (st && Array.isArray(st.favourites)) {
      // Home Assistant knows which favourites stand in this department, whatever they are called.
      this._favIds = this._favIds || {};
      const before = (this._favIds[id] || []).join();
      this._favIds[id] = st.favourites;
      if (before !== st.favourites.join() && !quiet) { this._showDept(id); return; }
    }
    const sections = ((st && st.sections) || []).map((x, i) => ({ ...x, i, label: x.label || this._label(d) })).filter((x) => x.count);
    if (sections.length) {
      this._all = { id, sections, total: st.total, updated: st.updated, sec: -1, items: [] };
      $('allbar').innerHTML = `<div class="allsum">${esc(this.t('all_count', { n: st.total }))}</div>
        <div class="chips">${sections.map((x) => `<button class="chip" data-sec="${x.i}">${esc(x.label || this._label(d))} <small>${x.count}</small></button>`).join('')}</div>`;
      this._allShelves();
      return;
    }
    if (!quiet) {
      const boards = top.concat(shelves);
      this._boards = boards;
      $('allbody').innerHTML = `${st ? `<div class="allwait small">${esc(this.t('all_loading'))}<i><b id="allprog"></b></i></div>` : ''}
        ${shelves.map((b, k) => `<section class="board" data-board="${top.length + k}">${this._boardHtml(b, top.length + k)}</section>`).join('')}`;
      shelves.forEach((b, k) => this._fill(b, top.length + k, token));
    }
    if (!st) return;
    const pr = st.progress || { done: 0, total: 1 };
    const bar = $('allprog'); if (bar) bar.style.width = `${Math.round(100 * pr.done / Math.max(1, pr.total))}%`;
    setTimeout(() => { if (token === this._token) this._deptCatalog(id, d, top, shelves, token, true); }, 4000);
  }

  // Every product Picnic has on offer, department by department (read from the catalogues).
  async _showOffers(quiet = false) {
    const $ = (i) => this.shadowRoot.getElementById(i);
    let token = this._token;
    if (!quiet) {
      this._showAisle(`🏷️ ${this.t('all_offers')}`, { kind: 'offers', id: '' }, [], 'promo', `<div class="allbar" id="allbar"></div><div id="allbody"><div class="allwait">${esc(this.t('offers_loading'))}<i><b id="allprog"></b></i></div></div>`);
      token = this._token;
    }
    let st;
    try { st = await this._hub.call('catalog/offers'); } catch (e) { st = null; }
    if (token !== this._token) return;
    if (!st) { $('allbody').innerHTML = `<div class="empty">${esc(this.t('picnic_silent'))}</div>`; return; }
    const sections = st.depts.map((x, i) => { const d = this._dept(x.dept); return d && !this._hidden.includes(x.dept) ? { i, key: x.dept, count: x.count, label: `${d.emoji} ${this._label(d)}` } : null; }).filter(Boolean);
    if (!sections.length) {
      if (!quiet) this._prepareCatalog(true);
      const bar = $('allprog'); if (bar) bar.style.width = `${Math.min(90, 8 + st.built * 5)}%`;
      if (!st.building && st.built && quiet) { $('allbody').innerHTML = `<div class="empty">${esc(this.t('offers_none'))}</div>`; return; }
      setTimeout(() => { if (token === this._token) this._showOffers(true); }, 4000);
      return;
    }
    const total = sections.reduce((n, x) => n + x.count, 0);
    this._all = { offers: true, sections, total, sec: -1, items: [] };
    $('allbar').innerHTML = `<div class="allsum">${esc(this.t('offers_count', { n: total }))}${st.building ? ` · ${esc(this.t('all_refreshing'))}` : ''}</div>
      <div class="chips">${sections.map((x) => `<button class="chip" data-sec="${x.i}">${esc(x.label)} <small>${x.count}</small></button>`).join('')}</div>`;
    this._allShelves();
  }

  _favs() {
    return new Set((this._state?.staples || []).filter((s) => s.pinned).flatMap((s) => [s.id, s.product_id]).filter(Boolean));
  }

  // The heart on a tile: remember this product for the next shopping trip.
  _toggleFav(btn) {
    const el = btn.closest('.p');
    const p = el && (this._lists[el.dataset.list] || [])[+el.dataset.i];
    if (!p) return undefined;
    const on = !btn.classList.contains('on');
    btn.classList.toggle('on', on); btn.classList.add('pop'); btn.setAttribute('aria-pressed', String(on));
    const generic = String(p.id || '').startsWith('name:');
    return this.run(this._hub.call('pin', {
      name: p.name, product_id: generic ? (p.product_id || null) : p.id, image: p.image || null,
      price: p.promo_price ?? p.price ?? null, unit: p.unit || null, pinned: on,
    }), this.t(on ? 'favourite_added' : 'favourite_removed', { name: p.name })).catch(() => btn.classList.toggle('on', !on));
  }

  // One category (or the offers of one department): everything at once, drawn shelf by shelf
  // in small steps so a slow display stays responsive.
  // The old look: one shelf per category, shelf below shelf. A shelf is filled when it scrolls into reach.
  _allShelves() {
    const a = this._all; const token = this._token;
    const sc = this.shadowRoot.getElementById('body');
    const body = this.shadowRoot.getElementById('allbody');
    a.data = {}; a.shown = new Set(); a.wait = {};
    const per = Math.max(2, Math.floor(((sc.clientWidth || 360) - 30) / 122));
    // An empty shelf is as tall as the filled one will be, so nothing jumps when it is filled (phones do not
    // keep the scroll position by themselves), and it is plain: no pictures, no animation, nothing to keep in memory.
    const tall = (x) => 34 + Math.max(1, Math.ceil(x.count / per)) * 206;
    const empty = (x) => `<div class="rail"><span>${esc(x.label || '')}</span></div><div class="shelfrow w ghost"></div>`;
    body.innerHTML = a.sections.map((x) => `<section class="board" data-board="${100 + x.i}" data-sec-i="${x.i}" style="min-height:${tall(x)}px">${empty(x)}</section>`).join('');
    if (this._io) this._io.disconnect();
    const boards = [...body.querySelectorAll('[data-sec-i]')];
    if (typeof IntersectionObserver === 'undefined') { boards.slice(0, 4).forEach((el) => this._allFill(a, +el.dataset.secI, el, token)); return; }
    // Only the shelves around what you see are drawn. A shelf that is far away is put aside again,
    // so even a department with hundreds of products stays light for a phone.
    this._io = new IntersectionObserver((entries) => entries.forEach((e) => {
      const el = e.target; const i = +el.dataset.secI;
      clearTimeout(a.wait[i]);
      if (e.isIntersecting) {
        // A short pause: shelves you only fly past are not filled.
        if (!a.shown.has(i)) a.wait[i] = setTimeout(() => { if (token === this._token && this._all === a) this._allFill(a, i, el, token); }, 120);
      } else if (a.shown.has(i)) {
        a.wait[i] = setTimeout(() => {
          if (token !== this._token || this._all !== a || !a.shown.has(i)) return;
          a.shown.delete(i);
          el.style.minHeight = `${el.offsetHeight}px`;
          if (this._rowIo) el.querySelectorAll('[data-vrow]').forEach((r) => this._rowIo.unobserve(r));
          el.innerHTML = empty(a.sections.find((x) => x.i === i));
        }, 1500);
      }
    }), { root: sc, rootMargin: '600px 0px' });
    boards.forEach((el) => this._io.observe(el));
    this._trail('shelves', { sections: a.sections.length, total: a.total });
  }

  // A whole department: read from the device if the copy there is the one Home Assistant has now,
  // otherwise downloaded once in one piece and stored on the device. After that nothing is loaded while you browse.
  _bundle(id, updated) {
    this._bundles = this._bundles || new Map();
    const have = this._bundles.get(id);
    if (have && have.updated === updated) return have.promise;
    const promise = (async () => {
      const key = `dept:${this._config.entry_id || ''}:${id}`;
      let copy = null;
      try { copy = await deviceGet(key); } catch (e) { /* no device store */ }
      if (copy && copy.updated === updated && Array.isArray(copy.sections)) return copy;
      const fresh = await this._hub.call('catalog/all', { dept: id });
      if (!fresh || !Array.isArray(fresh.sections) || !fresh.sections.length) return null;
      deviceSet(key, fresh);
      return fresh;
    })().catch(() => null);
    this._bundles.set(id, { updated, promise });
    // The lists of two departments are kept in memory at most; the others wait on the device.
    for (const k of [...this._bundles.keys()].slice(0, -2)) this._bundles.delete(k);
    return promise;
  }

  // The products of one shelf.
  _allData(a, i) {
    if (!a.data[i]) {
      const meta = a.sections.find((x) => x.i === i);
      const hidden = new Set(this._state?.excluded || []);
      const single = () => this._hub.call('catalog/page', { ...(a.offers ? { dept: meta.key, promo: true } : { dept: a.id, section: i }), offset: 0, limit: 2000 })
        .then((page) => page.products.filter((p) => !p.excluded), () => { delete a.data[i]; return null; });
      a.data[i] = a.offers ? single() : this._bundle(a.id, a.updated).then((b) => (b && b.sections[i] ? b.sections[i].products.filter((p) => !hidden.has(p.id)) : single()));
    }
    return a.data[i];
  }

  async _allFill(a, i, el, token) {
    if (a.shown.has(i)) return;
    a.shown.add(i);
    const meta = a.sections.find((x) => x.i === i);
    const items = await this._allData(a, i);
    if (token !== this._token || this._all !== a || !a.shown.has(i)) return;
    const board = items ? { label: meta.label || '', items, wrap: true } : { label: meta.label || '', items: [], error: true };
    const sc = this.shadowRoot.getElementById('body');
    const before = el.offsetHeight; const above = el.getBoundingClientRect().bottom < sc.getBoundingClientRect().top;
    el.innerHTML = this._boardHtml(board, 100 + i);
    el.style.minHeight = '';
    // A shelf above you that turns out taller or shorter must not push what you are looking at.
    if (above && !ANCHORS) sc.scrollTop += el.offsetHeight - before;
    this._trail('filled', { n: a.shown.size });
  }

  // A sign above the shelves leads straight to its shelf.
  _allSection(i) {
    this.shadowRoot.querySelector(`#allbody [data-board="${100 + i}"]`)?.scrollIntoView({ block: 'start' }); // a jump, not a ride: the shelves in between stay untouched
  }

  _backLabel(text) {
    this.shadowRoot.getElementById('back').textContent = `‹ ${text}`;
    this.shadowRoot.getElementById('back2').setAttribute('aria-label', text);
  }

  // A note on the device about where in the market you are. It is removed when you come back to the market.
  // If the page dies in a department (a phone that runs out of memory closes it without a word), the note
  // is still there at the next start and is handed to Home Assistant, so the cause can be found.
  _trail(step, extra) {
    try {
      const key = 'picnic-market:trail';
      if (step === null) { localStorage.removeItem(key); this._trailNow = null; return; }
      this._trailNow = { ...(this._trailNow || {}), ...(extra || {}), step, t: Date.now() };
      localStorage.setItem(key, JSON.stringify(this._trailNow));
    } catch (e) { /* no storage */ }
  }

  _trailReport() {
    try {
      if (!this._trailRead) {
        this._trailRead = true;
        const key = 'picnic-market:trail';
        const left = JSON.parse(localStorage.getItem(key) || 'null');
        localStorage.removeItem(key);
        if (left && Date.now() - left.t < 3 * 24 * 3600e3) this._left = left;
      }
      if (!this._left || !this._hub || !this._state) return;
      const left = this._left; this._left = null;
      this._hub.call('client/log', { info: { ...left, lost: true, now: VERSION, ago_s: Math.round((Date.now() - left.t) / 1000),
        ua: navigator.userAgent.slice(0, 160), w: window.innerWidth, h: window.innerHeight, dpr: window.devicePixelRatio, mem: navigator.deviceMemory || null } }).catch(() => {});
    } catch (e) { /* nothing to report */ }
  }

  // Once a day the card asks the integration to keep every department's catalogue fresh.
  _prepareCatalog(now = false) {
    if ((this._prepared && !now) || !this._state || !this._hub) return;
    this._prepared = true;
    const key = 'picnic-market:catalog-prepared';
    try { if (!now && Date.now() - +(localStorage.getItem(key) || 0) < 20 * 3600e3) return; localStorage.setItem(key, String(Date.now())); } catch (e) { /* no storage */ }
    setTimeout(async () => {
      for (const id of Object.keys(DEPARTMENTS)) {
        const d = this._dept(id);
        if (!d || this._hidden.includes(id)) continue;
        let st;
        try { st = await this._hub.call('catalog/status', { dept: id, shelves: this._shelves(d), prepare: true }); } catch (e) { return; }
        // The device keeps its own copy of every department, fetched once after each rebuild (not on a data-saving connection).
        if (st && st.state === 'ready' && st.updated && !navigator.connection?.saveData && this._view === 'market') {
          try {
            const key = `dept:${this._config.entry_id || ''}:${id}`;
            const copy = await deviceGet(key);
            if (!copy || copy.updated !== st.updated) {
              const fresh = await this._hub.call('catalog/all', { dept: id });
              if (fresh && fresh.sections && fresh.sections.length) await deviceSet(key, fresh);
              await new Promise((r) => setTimeout(r, 400));
            }
          } catch (e) { /* next time */ }
        }
      }
    }, now ? 0 : 6000);
  }

  // One step back, from wherever you are: a sheet closes, a view returns to the one you came from.
  _back() {
    if (this._sheetOpen()) return this.closeSheet();
    if (!this._nav.length) return undefined;
    this._nav.pop();
    const prev = this._nav.pop(); // shown again below, which puts it back on the path
    if (!prev) { this._route = null; this.shadowRoot.getElementById('q').value = ''; return this._showMarket(); }
    if (prev.kind === 'search') return this._showSearch(prev.id);
    if (prev.kind === 'offers') return this._showOffers();
    return this._showDept(prev.id);
  }

  _sheetOpen() { const el = this.shadowRoot?.getElementById('sheet'); return !!el && !el.hidden; }

  // The back key of the phone or browser does the same as the back button, instead of leaving the dashboard.
  _histSync() {
    if (this._config.history_back === false) return;
    const deep = this.isConnected && (this._nav.length > 0 || this._sheetOpen());
    try {
      if (deep && !this._hist) { this._hist = true; history.pushState({ ...(history.state || {}), picnicMarket: true }, ''); }
      else if (!deep && this._hist) {
        this._hist = false;
        if (history.state?.picnicMarket) { this._skipPop = true; history.back(); }
      }
    } catch (e) { /* no history here (preview, kiosk): the buttons still work */ }
  }

  _onPop() {
    if (this._skipPop) { this._skipPop = false; return; }
    if (!this._hist) return;
    this._hist = false;
    this._back();
    this._histSync();
  }

  _showAisle(title, nav, boards, kind, extra = '', after = '') {
    this._view = 'aisle';
    const top = this._nav[this._nav.length - 1];
    if (!top || top.kind !== nav.kind || top.id !== nav.id) this._nav.push({ ...nav, title });
    if (this._nav.length > 12) this._nav.shift();
    this._histSync();
    this._all = null;
    const token = (this._token = (this._token || 0) + 1);
    const $ = (id) => this.shadowRoot.getElementById(id);
    this._box.classList.add('in-aisle');
    $('back').hidden = false;
    $('back2').hidden = false;
    const from = this._nav[this._nav.length - 2];
    this._backLabel(from ? from.title : this.t('back'));
    $('next').hidden = true;
    $('cart').hidden = false;
    $('title').textContent = title;
    this._lists = {};
    this._boards = boards;
    $('body').innerHTML = `<div class="aisle ${kind}"><div class="hint">${esc(this.t('shelf_hint'))}</div>${extra}
      ${boards.map((b, i) => `<section class="board" data-board="${i}">${this._boardHtml(b, i)}</section>`).join('')}${after}<div class="spacer"></div></div>`;
    $('body').scrollTop = 0;
    boards.forEach((b, i) => { if (!b.items) this._fill(b, i, token); });
  }

  _boardHtml(b, i) { return this._rowsHtml(b, i).join(''); }

  // A board as its parts: the rail with the name, then one piece of HTML per shelf.
  _rowsHtml(b, i) {
    const rail = `<div class="rail"><span>${esc(b.label)}</span></div>`;
    if (!b.items) return [`${rail}<div class="shelfrow">${placeholderTiles()}</div>`];
    if (!b.items.length) return [`${rail}<div class="shelfrow"><div class="empty">${esc(b.error ? this.t('picnic_silent') : (b.hint || this.t('shelf_empty')))}</div></div>`];
    const key = `b${i}`;
    this._lists[key] = b.items;
    const staples = new Set((this._state?.staples || []).flatMap((s) => [s.id, s.product_id]).filter(Boolean));
    const favs = this._favs();
    const hearts = !this._config.wish_mode && !b.plain;
    const tiles = (from, to) => b.items.slice(from, to).map((p, k) => tileHtml({
      p, i: from + k, list: key, money: (v) => this.money(v), staple: b.staple || staples.has(p.id),
      fav: hearts ? !!(p.pinned || favs.has(p.id)) : undefined, favLabel: this.t('favourite'),
    })).join('');
    if (!b.wrap && b.items.length <= ROW_MAX) return [`${rail}<div class="shelfrow">${tiles(0, b.items.length)}</div>`];
    // Many products: several shelves below each other so nothing hides off-screen.
    const width = (this.shadowRoot.getElementById('body').clientWidth || 360) - 20;
    const per = Math.max(2, Math.floor((width - 10) / 122));
    const count = Math.ceil(b.items.length / per);
    const rows = [rail];
    if (count <= ROWS_AT_ONCE) {
      for (let s = 0; s < b.items.length; s += per) rows.push(`<div class="shelfrow w${s ? ' next' : ''}">${tiles(s, s + per)}</div>`);
      return rows;
    }
    // A fixed upper limit, however large Picnic's assortment gets: of a long shelf only the rows around
    // what you see hold products; the others are empty boards that are filled when you scroll there.
    this._rowMake = this._rowMake || {};
    this._rowMake[key] = (k) => tiles(k * per, k * per + per);
    for (let k = 0; k < count; k++) rows.push(`<div class="shelfrow w vrow${k ? ' next' : ''}" data-vrow="${key}:${k}"></div>`);
    return rows;
  }

  // Watches the empty boards of long shelves (see above) and fills or clears them as they come and go.
  _watchRows() {
    const root = this.shadowRoot.getElementById('body');
    const fresh = root.querySelectorAll('[data-vrow]:not([data-w])');
    if (!fresh.length) return;
    const fill = (el) => { const [key, k] = el.dataset.vrow.split(':'); const make = this._rowMake?.[key]; if (make && !el.firstChild) { el.innerHTML = make(+k); el.style.minHeight = ''; } };
    if (typeof IntersectionObserver === 'undefined') { fresh.forEach((el) => { el.dataset.w = '1'; fill(el); }); return; }
    if (!this._rowIo) {
      this._rowWait = new WeakMap();
      this._rowIo = new IntersectionObserver((entries) => entries.forEach((e) => {
        const el = e.target;
        clearTimeout(this._rowWait.get(el));
        if (e.isIntersecting) fill(el);
        else if (el.firstChild) this._rowWait.set(el, setTimeout(() => { if (!el.isConnected) return; el.style.minHeight = `${el.offsetHeight}px`; el.innerHTML = ''; }, 1200));
      }), { root, rootMargin: '500px 0px' });
    }
    fresh.forEach((el) => { el.dataset.w = '1'; this._rowIo.observe(el); });
  }

  async _fill(b, i, token) {
    const limit = b.limit || this._config.per_shelf;
    const results = await Promise.all(b.terms.map((term) => this._hub.search(term, limit).catch(() => null)));
    if (token !== this._token) return;
    const seen = new Set(); const items = [];
    results.forEach((r) => (r || []).forEach((p) => { if (!seen.has(p.id) && !p.excluded) { seen.add(p.id); items.push(p); } }));
    b.items = items.slice(0, b.limit || 16);
    b.error = results.every((r) => r === null);
    const section = this.shadowRoot.querySelector(`.board[data-board="${i}"]`);
    if (section) section.innerHTML = this._boardHtml(b, i);
  }
}
