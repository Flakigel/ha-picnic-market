// The map scales to the card width, independent of the dashboard viewport.
export const FLOOR_CSS = `
  .box { container-type:inline-size; --floor:#f7f6ef; --ink:#163c34; --accent:#05684e; --trim:#16614f; --slab:#f0ede1; }
  .box.dark { --floor:#142c2b; --ink:#f6faf3; --trim:#0c4239; --slab:#243e3c; --accent:#60d4ae; }
  .box .head, .box.dark .head { background:var(--trim); color:#fff; border:0; gap:9px; padding:10px 16px; }
  .head .brand, .search svg, .slot svg, .me svg, .routebtn svg, .checkout svg { width:20px; height:20px; flex:none; }
  .head .brand { display:flex; width:34px; height:34px; }
  .in-aisle .brand { display:none; }
  .box:not(.in-aisle) .title { font-size:clamp(16px,2.1cqw,22px); font-weight:750; letter-spacing:-.03em; }
  .box .head .search { position:relative; flex-basis:clamp(156px,43cqw,320px); }
  .search svg { position:absolute; top:50%; left:11px; transform:translateY(-50%); color:#386b5a; pointer-events:none; }
  .box .head .search input { border:0; padding:9px 10px 9px 39px; height:42px; font-size:16px; border-radius:14px; background:#fff; color:#152e26; }
  .head .search input::placeholder { color:#576860; opacity:1; }
  .head .search input:focus, .head button:focus-visible { outline:3px solid #ffc548; outline-offset:2px; }
  .head .pill.back { background:#fff; color:#14523f; }
  .slot { align-self:center; display:flex; align-items:center; justify-content:center; gap:7px; flex:none; box-sizing:border-box;
    max-width:calc(100% - 24px); margin:8px 0 0; padding:5px 13px; border-radius:12px; text-align:center;
    font-weight:600; font-size:12px; line-height:1.35; text-wrap:balance; overflow-wrap:anywhere; color:#19533e; background:#dcefe1; }
  .slot svg { width:18px; height:18px; }
  .slot.soon { color:#942916; background:#ffe3d4; }
  .in-aisle .slot { display:none; }
  .plan { padding:10px 12px 14px; height:calc(100% - 48px); min-height:495px; box-sizing:border-box; overflow:hidden; }
  .plan.has-route { height:calc(100% - 54px); }
  .floor { position:relative; height:100%; box-sizing:border-box; border:5px solid var(--trim); border-radius:17px;
    background:linear-gradient(90deg, var(--line) 1px, transparent 1px) center / 38px 38px,
      linear-gradient(var(--line) 1px, transparent 1px) center / 38px 38px,
      radial-gradient(ellipse, #ffffff35, transparent 80%), var(--slab);
    box-shadow:inset 0 1px 5px #142b211f,0 3px 0 #092c2321;
    transition:transform .26s ease-in, opacity .26s ease-in; }
  .floor.zoom { transform:scale(1.7); opacity:0; }
  .floor.evening { --slab:#f2e3cc; }
  .dark .floor.evening { --slab:#3e3a34; }
  .dept, .checkout { position:absolute; box-sizing:border-box; margin:0; padding:0; font:inherit; cursor:pointer;
    -webkit-tap-highlight-color:transparent; touch-action:manipulation; }
  .dept { --h:4px; --side:#b6946c; --paint:#fff2d6; display:flex; flex-direction:column; align-items:center; justify-content:center;
    gap:4px; padding:4px 2px; border:1px solid #233b301a; border-radius:12px; color:#1e392e;
    background:linear-gradient(150deg,#ffffff70,transparent 70%), var(--paint);
    box-shadow:inset 0 2px 0 #ffffff9e,0 var(--h) 0 var(--side),0 6px 9px #16382629;
    transition:transform .15s ease, box-shadow .15s ease; }
  .dept.fresh { --paint:#d5ecad; --side:#7c9f49; }
  .dept.bakery { --paint:#ffdda0; --side:#bf8346; }
  .dept.cool { --paint:#d6ecf7; --side:#78a8c0; }
  .dept.drinks { --paint:#dce4fb; --side:#7e94be; }
  .dept[data-dept=meat], .dept[data-dept=sweets] { --paint:#ffddd7; --side:#d9897c; }
  .dept[data-dept=cheese], .dept[data-dept=snacks] { --paint:#ffe5a7; --side:#c59c52; }
  .dept[data-dept=household] { --paint:#cceee5; --side:#76b9a2; }
  .dept[data-dept=pets] { --paint:#e9def5; --side:#aa90bc; }
  .dept[data-dept=cans] { --paint:#ffe2c7; --side:#d5946d; }
  .dept.frozen { --paint:#bce8fa; --side:#548dab; flex-direction:row; gap:9px;
    background:repeating-linear-gradient(115deg,#ffffff24 0 18px,transparent 18px 24px,#ffffff40 24px 29px,transparent 29px 92px), var(--paint); }
  .dept.shelf.offer { border-top:3px solid #cd392b; }
  .dept .emo { display:flex; justify-content:center; align-items:center; width:92%; max-width:116px; height:62%; min-height:0;
    font-size:clamp(18px,4cqw,34px); line-height:1; }
  .dept .emo svg { width:100%; height:100%; }
  .dept.side .emo, .dept.drinks .emo { max-height:85px; }
  .narrow .dept.back .mini:has(.b-need):has(.b-red) { top:-5px; }
  .dept .nm { display:block; font-size:clamp(11px,1.34cqw,15px); line-height:1.14; letter-spacing:-.015em; font-weight:720;
    text-align:center; text-wrap:balance; overflow-wrap:anywhere; max-width:100%; }
  .dept .short-name { display:none; }
  .dept.frozen .emo, .dept.cool.back .emo, .dept.kiosk .emo { height:95%; width:30%; max-width:80px; }
  .dept.frozen .emo { width:20%; }
  .dept.cool.back, .dept.kiosk { flex-direction:row; }
  .dept.cool.back .nm, .dept.kiosk .nm { max-width:63%; }
  .dept .mini { pointer-events:none; position:absolute; top:-6px; right:-3px; display:flex; gap:3px; z-index:2; }
  .dept.back .mini, .dept.side .mini, .dept.bakery .mini { top:-3px; }
  .mini b { font-size:11px; line-height:1.15; font-weight:750; padding:3px 6px; border-radius:999px;
    box-shadow:0 1px 3px #162b2330; white-space:nowrap; }
  .b-light { background:#fff; color:#3e524a; }
  .b-red { background:#bf3226; color:#fff; }
  .b-need { background:#ffcb38; color:#422e00; }
  .dept.promo { --side:#9c3120; --paint:#cd3b27; color:#fff; border:0; border-radius:19px;
    background:linear-gradient(150deg,#df4831,#b93120); box-shadow:0 var(--h) 0 var(--side),0 6px 9px #38181624; }
  .dept.promo .emo { width:32%; height:40%; }
  .dept.promo .mini { position:static; flex-wrap:wrap; justify-content:center; }
  .dept.promo .b-red { color:#982810; background:#fff1cf; }
  .dept.kiosk { --paint:#ffdeb1; --side:#c88547; color:#814214; }
  .dept.kiosk.wishes { --paint:#ffdfea; --side:#cd849d; color:#a53858; }
  .dept.kiosk .emo { max-width:34px; }
  .dept:focus-visible, .checkout:focus-visible, .routebtn:focus-visible { outline:3px solid #1672c4; outline-offset:2px; z-index:6; }
  @media (hover:hover) { .dept:hover { transform:translateY(-2px); box-shadow:inset 0 0 0 2px #17664e,0 var(--h) 0 var(--side),0 8px 11px #16382635; } }
  .dept:active, .dept.go { transform:translateY(2px); box-shadow:0 1px 0 var(--side), 0 3px 6px #16382620; }
  .plan.intro .dept, .plan.intro .checkout { animation:rise .35s ease-out backwards; animation-delay:calc(var(--i) * 18ms); }
  @keyframes rise { from { opacity:0; transform:translateY(-6px); } }
  @keyframes need { 50% { transform:scale(1.08); } }
  .dept.flash { animation:flash .6s ease-in-out 3; z-index:3; }
  @keyframes flash { 50% { box-shadow:0 0 0 4px #f4ad19,0 6px 9px #16382629; } }
  .sign { position:absolute; transform:translate(-50%, -50%); width:clamp(17px,2.4cqw,24px); aspect-ratio:1; border-radius:50%;
    background:var(--trim); color:#fff; font-size:12px; font-weight:750; display:grid; place-items:center; pointer-events:none; }
  .door { position:absolute; bottom:-5px; height:5px; pointer-events:none; }
  .door span { position:absolute; bottom:11px; left:50%; transform:translateX(-50%); white-space:nowrap; font-size:10px; font-weight:750;
    letter-spacing:.06em; text-transform:uppercase; }
  .me { position:absolute; z-index:4; transform:translate(-50%, -50%); width:30px; height:30px; border-radius:50%; background:#fff;
    color:#08654a; display:grid; place-items:center; box-shadow:0 0 0 2px #158160,0 3px 6px #16382630; pointer-events:none;
    transition:left .42s cubic-bezier(.5,0,.2,1), top .42s cubic-bezier(.5,0,.2,1); }
  .me span { display:flex; }
  .me.drive { transition:left .26s cubic-bezier(.5,0,.3,1), top .26s cubic-bezier(.5,0,.3,1) .2s; }
  .me.drive span { animation:wobble .23s ease-in-out 2; }
  @keyframes wobble { 25% { transform:rotate(-14deg); } 75% { transform:rotate(10deg); } }
  .checkout { border:0; border-radius:14px; background:#0b533f; color:#fff; box-shadow:inset 0 2px 0 #ffffff26,0 4px 0 #08372d,0 7px 10px #0e31282b;
    display:flex; align-items:center; justify-content:space-between; padding:4px 3% 4px 2%; gap:10px; }
  .checkout .till { width:21%; height:86%; border-radius:6px; background:repeating-linear-gradient(#25453f 0 7px,#193631 7px 10px); border:2px solid #89b3a5; }
  .checkout .total { display:flex; flex-direction:column; align-items:center; gap:3px; font-size:clamp(15px,1.8cqw,20px);
    font-weight:750; font-variant-numeric:tabular-nums; min-width:0; }
  .checkout .digits { display:flex; gap:6px; align-items:center; white-space:nowrap; }
  .checkout .sum { font-size:inherit; border-left:1px solid #ffffff50; padding-left:8px; }
  .checkout .bar { width:100%; min-width:120px; height:5px; border-radius:4px; background:#ffffff40; overflow:hidden; }
  .checkout .bar i { display:block; height:100%; border-radius:4px; background:#94ecae; transition:width .5s ease, background-color .3s; }
  .checkout .bar.over i { background:#ffb13e; }
  .checkout .of { overflow-wrap:anywhere; font-size:11px; font-weight:600; color:#d5eee4; }
  .checkout .bar.over + .of { color:#ffd47c; }
  .checkout .bar.over + .of::before { content:"! "; font-weight:800; }
  .checkout > svg { background:#ffffff24; padding:5px; border-radius:50%; }
  .checkout.bounce { animation:none; }
  .checkout.bounce .total { animation:sum-pop .45s ease; }
  @keyframes sum-pop { 40% { transform:scale(1.09); } }
  .ware { position:absolute; left:7%; width:12%; top:8%; bottom:8%; overflow:hidden; pointer-events:none; }
  .ware img { position:absolute; left:50%; transform:translateX(-50%); width:26px; aspect-ratio:1; object-fit:contain; border-radius:6px;
    background:#fff; animation:ride 4.5s linear infinite; animation-delay:calc(var(--k) * -1.5s); }
  @keyframes ride { from { top:-65%; } to { top:110%; } }
  .routebar { display:flex; justify-content:center; padding:0 10px 6px; }
  .routebtn { display:flex; align-items:center; justify-content:center; gap:10px; min-height:44px; border:none; border-radius:16px; padding:9px 16px;
    font:inherit; font-weight:750; font-size:14px; cursor:pointer; color:#183e31; background:#ffcd56; box-shadow:0 2px 0 #db9f28; }
  .routebtn:active { transform:translateY(2px); box-shadow:none; }
  .narrow .plan { padding:9px 6px 12px; min-height:522px; }
  .narrow .floor { border-radius:13px; border-width:4px; background-size:26px 26px,26px 26px,auto,auto; }
  .narrow .head { padding:7px 10px; gap:6px; }
  .narrow .head .brand { width:28px; height:28px; }
  .narrow .dept { --h:3px; border-radius:9px; gap:2px; padding:3px 1px; }
  .narrow .dept .nm { font-size:clamp(10px,2.95cqw,13px); line-height:1.08; }
  .narrow .dept .emo { max-height:63px; }
  .narrow .dept.cool.back .emo { width:36%; }
  .narrow .dept.shelf .emo { height:68%; }
  .narrow .dept.cool.back .nm { max-width:60%; }
  .narrow .dept.kiosk .nm, .narrow .door.exit span { display:none; }
  .narrow .dept.kiosk .emo { width:68%; height:75%; }
  .narrow .dept.promo { border-radius:14px; }
  .narrow .dept.promo .nm { font-size:12px; }
  .narrow .dept.promo .emo { width:50%; }
  .narrow .dept .mini { gap:2px; }
  .narrow .dept.shelf:has(.b-need) { padding-top:7px; }
  .narrow .dept.shelf .mini:has(.b-need):has(.b-red), .narrow .dept.fresh .mini:has(.b-need):has(.b-red) { flex-direction:column; align-items:flex-end; }
  .narrow .dept.shelf:has(.b-need):has(.b-red) .emo { width:62%; align-self:flex-start; }
  .narrow .dept .mini b { font-size:10px; padding:2px 4px; }
  .narrow .dept.side .mini { right:-2px; }
  .narrow .sign { width:clamp(12px,4cqw,18px); font-size:10px; }
  .narrow .door span { font-size:9px; }
  .narrow .me { width:20px; height:20px; }
  .narrow .me svg { width:14px; height:14px; }
  .narrow .routebtn { width:min(100%,360px); }
  .narrow .checkout { padding:3px 6px; gap:3px; justify-content:center; }
  .narrow .checkout .till, .narrow .ware { display:none; }
  .narrow .checkout .total { gap:5px; font-size:clamp(13px,4cqw,18px); }
  .narrow .checkout .digits { gap:4px; flex-wrap:wrap; justify-content:center; }
  .narrow .checkout .sum { padding-left:5px; }
  .narrow .checkout > svg { width:15px; padding:0; background:none; }
  .narrow .checkout .bar { min-width:80px; }
  .narrow .checkout .of { font-size:10px; }
  @container (max-width:900px) {
    .box:not(.narrow) .dept.kiosk { flex-direction:column; gap:0; }
    .box:not(.narrow) .dept.kiosk .nm { max-width:100%; }
    .box:not(.narrow) .dept.kiosk .emo { width:48%; height:58%; }
    .dept .mini .b-light { display:none; }
    .dept .full-name { display:none; }
    .dept .short-name { display:inline; }
    .dept .mini b { padding:3px 4px; }
    .dept.back .mini, .dept.side .mini { top:-4px; }
    .dept.side .emo { width:85%; }
    .me { width:22px; height:22px; }
    .me svg { width:16px; height:16px; }
    .door span { font-size:9px; }
  }
  @container (max-width:480px) {
    .narrow .dept.side .mini { flex-direction:column; align-items:flex-end; }
    .narrow .dept.side .emo { margin-top:17px; }
    .narrow .head .search { flex-basis:46%; }
    .narrow .head .search input { padding-left:32px; }
    .narrow .head .search svg { left:9px; width:17px; }
    .narrow .search input::placeholder { font-size:13px; }
    .narrow .dept.shelf.offer { padding-top:5px; }
    .narrow .dept.cool.back .emo { width:32%; }
    .narrow .dept.cool.back .nm { max-width:65%; }
    .narrow .dept.cool.back.offer .nm { margin-top:8px; }
  }
  @container (max-width:350px) {
    .narrow .head { padding-inline:6px; gap:4px; }
    .narrow .head .brand { width:23px; height:23px; }
    .narrow .head .title { font-size:15px; }
    .narrow .head .search { flex-basis:45%; }
    .narrow .head .search input { padding:6px 8px; }
    .narrow .head .search svg { display:none; }
    .narrow .dept .mini b { padding:2px; font-size:9px; }
    .narrow .checkout > svg { display:none; }
    .narrow .dept .nm { font-size:10px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .dept, .dept *, .checkout, .aisle, .me, .me *, .checkout .total, .floor, .door i, .live .path polyline,
    .live .dept.stop-next .stopno, .checkout .bar i { animation:none !important; transition:none !important; }
    .walker, .steam, .snow, .ware { display:none; }
  }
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
  .path { position:absolute; inset:0; width:100%; height:100%; pointer-events:none; z-index:1; overflow:visible; }
  .path polyline { fill:none; stroke:#1e88e5; stroke-width:4; stroke-linecap:round; stroke-linejoin:round; stroke-dasharray:2 11; vector-effect:non-scaling-stroke; opacity:.85; }
  .live .path polyline { animation:march 1s linear infinite; }
  @keyframes march { to { stroke-dashoffset:-13; } }
  .stopno { position:absolute; top:-9px; left:-7px; z-index:3; min-width:22px; height:22px; box-sizing:border-box; padding:0 5px; border-radius:11px; background:#1e88e5; color:#fff;
    font-size:12px; font-weight:800; display:flex; align-items:center; justify-content:center; box-shadow:0 0 0 2px #fff, 0 3px 6px rgba(0,0,0,.35); }
  .dept.stop-next { z-index:2; } .live .dept.stop-next .stopno { animation:need 1.1s ease-in-out infinite; }
  .dept.stop-done .stopno { background:#2e9d5b; }
  #next { background:#1e88e5; white-space:nowrap; }
`;
