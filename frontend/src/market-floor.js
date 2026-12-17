// The map scales to the card width, independent of the dashboard viewport.
export const FLOOR_CSS = `
  .box { container-type:inline-size; --floor:#f7f6ef; --ink:#163c34; --accent:#05684e; --trim:#16614f; }
  .box.dark { --floor:#142c2b; --ink:#f6faf3; --trim:#0c4239; --accent:#60d4ae; }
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
    max-width:calc(100% - 24px); margin:5px 0; padding:5px 13px; border-radius:12px; text-align:center;
    font-weight:600; font-size:12px; line-height:1.35; text-wrap:balance; overflow-wrap:anywhere; color:#19533e; background:#dcefe1; }
  .slot svg { width:18px; height:18px; }
  .slot.soon { color:#942916; background:#ffe3d4; }
  .in-aisle .slot { display:none; }

  /* The plan and the action bar share the space left by the actual slot text. */
  .box:not(.in-aisle) .body { display:flex; flex-direction:column; }
  .plan { flex:1 0 410px; position:relative; isolation:isolate; overflow:hidden; padding:6px 6px 12px; box-sizing:border-box; }
  .narrow .plan { flex-basis:476px; padding:5px 5px 12px; }
  .floor { position:relative; height:100%; box-sizing:border-box; isolation:isolate; border-radius:12px;
    background:radial-gradient(ellipse at 50% 30%,#fffcf0,#e4d9c4 78%,#b49d84);
    box-shadow:inset 0 0 0 2px #38221948,inset 0 8px 24px #3215084d; transition:transform .26s ease-in, opacity .26s ease-in; }
  .floor.evening { background:radial-gradient(ellipse at 50% 36%,#fff5cd,#c5a889 90%); }
  .dark .floor { background:radial-gradient(ellipse at 50% 30%,#747975,#444949 75%,#353633); }
  .dark .floor.evening { background:radial-gradient(ellipse at 50% 30%,#827462,#524d47 75%,#343531); }
  .floor.zoom { transform:scale(1.7); opacity:0; }
  .tiling { position:absolute; inset:0; overflow:hidden; border-radius:inherit; pointer-events:none; }
  .tiling::before { content:""; position:absolute; inset:-45% -30% -18%; transform:perspective(80cqw) rotateX(38deg);
    background:repeating-linear-gradient(90deg, #fff5 0 1px,#180d0926 1px 2px,transparent 2px var(--sq)),
      repeating-linear-gradient(#fff5 0 1px,#180d0926 1px 2px,transparent 2px var(--sq)),
      conic-gradient(#fff1 25%,#63390909 25% 50%,#fff1 50% 75%,#63390909 75%) 0 0/calc(2 * var(--sq)) calc(2 * var(--sq));
    --sq:clamp(35px,8cqw,65px); }
  .tiling::after { content:""; position:absolute; inset:0 0 auto; height:13%; border-radius:inherit;
    background:linear-gradient(180deg,#30201685,transparent 30%,#25150aad),
      repeating-linear-gradient(90deg,#86502d 0 2px,#bc7543 2px 6px,#d39b6a 6px 8px); box-shadow:0 6px 12px #291b104d; }
  .dept, .checkout { position:absolute; box-sizing:border-box; margin:0; padding:0; font:inherit; cursor:pointer;
    -webkit-tap-highlight-color:transparent; touch-action:manipulation; }
  .dept { isolation:isolate; --rail:#234c45; display:flex; flex-direction:column; align-items:center; justify-content:center;
    border:0; color:white; background:none; overflow:visible; transition:transform .16s ease; }
  .dept::before { content:""; position:absolute; bottom:4%; left:7%; right:7%; height:13%; background:#2618044f;
    border-radius:45%; box-shadow:0 3px 6px 2px #22160445; z-index:-1; }
  .dept .emo { display:flex; align-items:center; justify-content:center; flex:1 1 0%; min-height:0;
    width:100%; font-size:clamp(18px,4cqw,34px); line-height:1; pointer-events:none; }
  .dept .emo svg { width:100%; height:100%; overflow:hidden; }
  .dept .nm { position:relative; flex:none; display:block; font-size:clamp(11px,1.25cqw,16px); line-height:1.12; letter-spacing:-.01em;
    font-weight:740; text-align:center; text-wrap:balance; overflow-wrap:anywhere; max-width:100%; box-sizing:border-box;
    background:var(--rail); padding:3px 7px; border-radius:4px; box-shadow:inset 0 1px #fff3,0 2px #0005,0 3px 4px #150f0438; }
  .dept .short-name { display:none; }
  .dept.back { flex-direction:column-reverse; gap:1px; }
  .dept.back .nm { padding:3px 10px; border-bottom:2px solid #ffc66a; background:#163f38; }
  .dept.back .emo { background:#415c61; box-shadow:0 2px #1e3034,0 5px 5px #27181159; }
  .dept.back[data-dept=meat] .nm { border-color:#ff8c77; }
  .dept.back[data-dept=fish] .nm { border-color:#77d8fc; }
  .dept.fresh, .dept.bakery { --rail:#315627; }
  .dept.bakery { --rail:#784222; }
  .dept.cool, .dept.drinks { --rail:#24495d; }
  .dept.frozen { --rail:#126086; }
  .dept.frozen .nm { position:absolute; bottom:0; left:50%; transform:translateX(-50%); }
  .dept.frozen .emo { padding-bottom:6px; }
  .dept.shelf.offer .nm { --rail:#a72b20; }
  .dept .mini { pointer-events:none; position:absolute; top:1px; right:1px; display:flex; flex-wrap:wrap;
    max-width:100%; justify-content:flex-end; z-index:2; gap:1px; }
  .dept.back .mini { top:auto; bottom:1px; }
  .mini b { font-size:11px; line-height:1.15; font-weight:780; padding:2px 5px; border-radius:5px;
    box-shadow:0 1px 2px #22111150,inset 0 1px #fff5; white-space:nowrap; }
  .b-light { background:#fff; color:#3e524a; }
  .b-red { background:#c52e20; color:#fff; }
  .b-need { background:#ffcf47; color:#422e00; }
  .dept.promo, .dept.kiosk { border-radius:9px; gap:3px; border:2px solid #ffebba; color:#fff;
    background:linear-gradient(145deg,#de4831,#a72712); box-shadow:0 3px #884021,0 5px 6px #34140061; }
  .dept.promo .emo { flex:0 1 42%; width:44%; }
  .dept.promo .nm, .dept.kiosk .nm { padding:0; color:inherit; box-shadow:none; background:none; }
  .dept.promo .mini { position:static; flex-wrap:wrap; justify-content:center; }
  .dept.promo .b-red { color:#982810; background:#fff1cf; }
  .dept.kiosk::before, .dept.promo::before { display:none; }
  .dept.kiosk { flex-direction:row; background:linear-gradient(145deg,#fff8df,#ffdcac); color:#814214; }
  .dept.kiosk.wishes { background:linear-gradient(145deg,#fff5fc,#ffc9d3); color:#9d3051; border-color:#fff1fa; }
  .dept.kiosk .emo { flex:0 1 35%; max-width:34px; height:76%; }
  .dept:focus-visible, .checkout:focus-visible, .routebtn:focus-visible, .viewbtn:focus-visible, .turn:focus-visible {
    outline:3px solid #1672c4; outline-offset:1px; z-index:6; }
  /* Lifting the hit box makes a stationary pointer leave and re-enter its
     lower edge repeatedly, e.g. after the checkout dialog closes. */
  @media (hover:hover) {
    .floor .dept .emo { pointer-events:none; transition:translate .16s ease; }
    .floor .dept:hover .emo { translate:0 -3px; }
  }
  .dept:active, .dept.go { transform:translateY(2px); }
  .plan.intro .dept, .plan.intro .checkout { animation:rise .35s ease-out backwards; animation-delay:calc(var(--i) * 15ms); }
  @keyframes rise { from { opacity:0; transform:translateY(-5px); } }
  @keyframes need { 50% { transform:scale(1.08); } }
  .live .dept.flash { animation:flash .6s ease-in-out 3; z-index:3; }
  @keyframes flash { 50% { box-shadow:0 0 0 4px #f4ad19,0 6px 9px #16382629; } }
  .sign { box-sizing:border-box; position:absolute; transform:translate(-50%, -50%); width:clamp(16px,2.4cqw,22px); aspect-ratio:1; border-radius:5px;
    background:#12483d; border:1px solid #fff4; color:white; font-size:12px; font-weight:750; display:grid;
    place-items:center; pointer-events:none; box-shadow:0 2px #0006; }
  .door { position:absolute; bottom:0; height:5px; pointer-events:none; }
  .door span { position:absolute; bottom:7px; left:50%; transform:translateX(-50%); white-space:nowrap; font-size:10px; font-weight:760;
    letter-spacing:.06em; text-transform:uppercase; }
  .me { position:absolute; z-index:4; transform:translate(-50%, -50%); width:30px; height:30px; border-radius:50%; background:#fff;
    color:#08654a; display:grid; place-items:center; box-shadow:0 0 0 2px #158160,0 3px 6px #16382630; pointer-events:none;
    transition:left .42s cubic-bezier(.5,0,.2,1), top .42s cubic-bezier(.5,0,.2,1); }
  .me span { display:flex; }
  .me.drive { transition:left .26s cubic-bezier(.5,0,.3,1), top .26s cubic-bezier(.5,0,.3,1) .2s; }
  .me.drive span { animation:wobble .23s ease-in-out 2; }
  @keyframes wobble { 25% { transform:rotate(-14deg); } 75% { transform:rotate(10deg); } }
  .checkout { color:#fff;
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

  .checkout { background:linear-gradient(155deg,#165c48,#08382e); border:3px solid #25443e; border-radius:10px;
    box-shadow:inset 0 2px 0 #408169,0 2px 0 #899c91,0 5px 0 #223433,0 7px 8px #19160cb3; }
  .checkout .till { position:relative; }
  .checkout .till::after { content:""; position:absolute; left:-2px; right:-2px; top:8%; height:2px; background:#ffb579; box-shadow:0 0 4px #ff5f28; }
  .live .checkout .till::after { animation:scanner 3s ease-in-out infinite; }
  @keyframes scanner { 0%,65%,100% { opacity:.4; } 80% { opacity:1; } }
  .routebar { position:sticky; bottom:0; z-index:5; display:flex; flex:none; align-items:center; justify-content:center; gap:8px; padding:4px 8px 7px; background:var(--floor); }
  .routebtn, .viewbtn { display:flex; align-items:center; justify-content:center; gap:7px; min-height:44px;
    border:none; border-radius:12px; padding:8px 16px; font:inherit; font-weight:750; font-size:14px; cursor:pointer;
    color:#183e31; background:#ffcd56; box-shadow:0 2px 0 #db9f28; }
  .viewbtn { color:white; background:#156150; box-shadow:0 2px #043c30; }
  .viewbtn svg { width:20px; height:20px; }
  .box:not(.in-aisle) .body { scroll-padding-bottom:60px; }
  .routebtn:active, .viewbtn:active { transform:translateY(2px); box-shadow:none; }
  .routebar .hint { padding:0; max-width:42ch; }
  .plan .ver { position:absolute; left:50%; transform:translateX(-50%); bottom:0; font-size:9px; line-height:11px;
    background:var(--floor); border-radius:4px 4px 0 0; opacity:.87; padding:0 4px; pointer-events:none; }

  .narrow .head { padding:7px 10px; gap:6px; }
  .narrow .head .brand { width:28px; height:28px; }

  .narrow .dept .nm { font-size:clamp(10px,2.95cqw,14px); padding:2px 4px; }
  .narrow .dept.kiosk .nm, .narrow .door.exit span { display:none; }
  .narrow .dept.kiosk .emo { flex-basis:68%; }
  .narrow .dept .mini b { font-size:clamp(9px,2.5cqw,11px); padding:2px 3px; }
  .narrow .dept.promo { gap:1px; }
  .narrow .dept.kiosk:has(.b-red) .emo { margin-right:15%; }
  .narrow .dept.promo .nm { font-size:12px; }
  .narrow .sign { width:clamp(10px,3.6cqw,17px); font-size:10px; }
  .narrow .door span { font-size:9px; }
  .narrow .me { width:18px; height:18px; }
  .narrow .me svg { width:13px; height:13px; }
  .narrow .routebtn, .narrow .viewbtn { padding:7px; gap:5px; font-size:clamp(11px,3.2cqw,14px); }
  .narrow .routebtn { flex:1; max-width:340px; }
  .narrow .viewbtn { flex:1 0 34%; max-width:40%; }
  .narrow .routebar .hint { font-size:11px; flex:1 1 60%; }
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
    .me { width:22px; height:22px; }
    .me svg { width:16px; height:16px; }
    .door span { font-size:9px; }
  }
  @container (max-width:480px) {
    .narrow .head .search { flex-basis:46%; }
    .narrow .head .search input { padding-left:32px; }
    .narrow .head .search svg { left:9px; width:17px; }
    .narrow .search input::placeholder { font-size:13px; }

    .narrow .routebtn svg:last-child { display:none; }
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

  .live .counter-glint, .live .display-glint { animation:glimmer 8s ease-in-out infinite; animation-delay:calc(var(--i) * -.5s); }
  .live .counter-glint { animation-name:cold-glass; }
  @keyframes cold-glass { 0%,60%,100% { transform:translateX(-4px); opacity:.5; }
    78% { transform:translateX(15px); opacity:1; } 90% { transform:translateX(10px); opacity:.75; } }
  @keyframes glimmer { 0%, 62%, 100% { opacity:.52; } 75% { opacity:1; } 90% { opacity:.32; } }
  .plan:not(.live) *, .plan:not(.live) *::before, .plan:not(.live) *::after { animation:none !important; transition:none !important; }
  @media (prefers-reduced-motion: reduce) {
    .plan *, .plan *::before, .plan *::after, .aisle { animation:none !important; transition:none !important; }
    .walker, .steam, .snow, .ware, .automatic-doors { display:none; }
  }
  .walker { position:absolute; inset:0; pointer-events:none; z-index:0; animation:stroll var(--t, 30s) linear infinite; animation-delay:var(--d, 0s); }

  .walker i { position:absolute; left:-7px; top:-9px; width:14px; height:16px; border-radius:6px; background:var(--c);
    box-shadow:inset 0 -4px #14232777,0 3px 3px #331e0859; animation:step .65s ease-in-out infinite alternate; }
  .walker i::before { content:""; position:absolute; left:1px; top:-4px; width:12px; height:11px; border-radius:50%;
    background:var(--hair); box-shadow:0 2px #ffc792,inset 1px 2px #fff3; }
  .walker i::after { content:""; position:absolute; left:-1px; top:10px; width:14px; height:9px; border:1px solid #758388; border-radius:2px;
    background:radial-gradient(circle at 30% 45%,#da5d34 0 2px,transparent 3px),radial-gradient(circle at 70% 40%,#87b72f 0 2px,transparent 3px),#dee7e8; }
  @keyframes step { from { transform:rotate(-4deg); } to { transform:rotate(4deg) translateY(-1px); } }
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
  .stopno { position:absolute; top:0; left:0; z-index:3; min-width:22px; height:22px; box-sizing:border-box; padding:0 5px; border-radius:11px; background:#1e88e5; color:#fff;
    font-size:12px; font-weight:800; display:flex; align-items:center; justify-content:center; box-shadow:0 0 0 2px #fff, 0 3px 6px rgba(0,0,0,.35); }
  .dept.stop-next { z-index:2; } .live .dept.stop-next .stopno { animation:need 1.1s ease-in-out infinite; }
  .dept:has(.stopno) .mini .b-light, .dept:has(.stopno) .mini .b-red { display:none; }
  .narrow .dept .stopno { min-width:17px; height:17px; font-size:10px; padding:0 3px; }
  .dept.stop-done .stopno { background:#2e9d5b; }
  #next { background:#1e88e5; white-space:nowrap; }
`;
