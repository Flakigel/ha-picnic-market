// The cabinet is sized by its dashboard column, not the viewport.
export const PANTRY_CSS = `
  .box { container-type:inline-size; min-height:420px; --floor:#f7f6ef; --ink:#153d32; --trim:#16614f;
    --face:#fff; --chip:#e4ece4; --rim:#cbd9ce; --glass:#c3dfec; --steel:#edf4f5; --depth:#97b4c3; }
  .box.dark { --floor:#102724; --ink:#ecf8f2; --trim:#154d41; --face:#1c3833; --chip:#274540; --rim:#3b5f55;
    --glass:#254453; --steel:#486578; --depth:#132f3d; }
  .box svg { display:block; width:21px; height:21px; flex:none; }
  .box button { touch-action:manipulation; }
  .box button:focus-visible, .box input:focus-visible, .box select:focus-visible { outline:3px solid #228ed5; outline-offset:1px; }
  .box .head, .box.dark .head { background:var(--trim); color:#fff; padding:8px 14px; border:none; gap:9px; }
  .head > svg { width:27px; height:27px; }
  .head .title { font-size:clamp(17px,2.4cqw,22px); letter-spacing:-.025em; }
  .iconbtn { border:none; border-radius:14px; width:42px; height:42px; display:grid; place-items:center;
    padding:0; color:white; background:#ffffff22; cursor:pointer; }
  .iconbtn#add { color:#174332; background:#ffce61; }
  .iconbtn#add svg { stroke-width:2.5; width:24px; height:24px; }
  .filters { display:flex; flex-wrap:wrap; gap:6px; justify-content:space-between; padding:10px 12px 0; }
  .filters:empty { display:none; }
  .filters > div { display:flex; flex-wrap:wrap; gap:5px; max-width:100%; }
  .filters .chip { display:inline-flex; align-items:center; justify-content:center; gap:5px; min-height:35px; max-width:100%;
    font-size:13px; font-weight:650; border:none; border-radius:12px; color:var(--ink); background:var(--chip);
    padding:6px 11px; overflow-wrap:anywhere; }
  .filters .chip svg { width:16px; height:16px; }
  .filters .chip.on { color:#fff; background:#15624d; }
  .filters .alert { color:#754100; background:#ffecbc; }
  .filters .due { color:#943627; background:#ffe3d7; }
  .filters .alert.on { color:#fff; background:#944a04; }
  .filters .due.on { color:#fff; background:#a23426; }
  .box.dark .filters .chip.on { box-shadow:inset 0 0 0 1px #ffffff90; }
  .body { min-height:0; overflow-x:hidden; scrollbar-width:thin; }
  .rooms { display:grid; gap:18px; padding:12px; grid-template-columns:minmax(0,1fr); }
  .cab { --metal:linear-gradient(115deg,#ffffff75,transparent 36%,#ffffff15 60%,#00000012),var(--steel);
    position:relative; border-radius:21px; padding:0 10px 11px; background:var(--metal); border:1px solid var(--depth);
    box-shadow:inset 0 2px 0 #ffffff80,inset 0 -3px 0 #264b5a24,0 6px 12px #112e3a18; }
  .cab-title { display:flex; align-items:center; gap:7px; color:#194354; margin:0; padding:9px 5px;
    font-size:16px; line-height:1.16; font-weight:750; letter-spacing:-.015em; }
  .cab-title span { flex:1; min-width:0; overflow-wrap:anywhere; }
  .cab-title small { font-size:12px; font-weight:650; letter-spacing:0; padding:4px 9px;
    border-radius:12px; background:#ffffffa8; font-variant-numeric:tabular-nums; }
  .dark .cab-title { color:#f1fbff; }
  .dark .cab-title small { background:#17363d91; }
  .inside { position:relative; display:flex; align-items:stretch; gap:8px; }
  .inside > div { position:relative; min-width:0; flex:1; border-radius:12px; overflow:hidden;
    padding:9px 5px 6px; display:flex; flex-direction:column; gap:4px;
    background:linear-gradient(90deg,#30576b1c,transparent 9%,transparent 91%,#30576b1c),
      radial-gradient(ellipse at 50% 0%, #ffffffed, transparent 56%),var(--glass);
    box-shadow:inset 0 3px 7px #28465740,0 1px 0 #ffffff95; }
  .inside .doorcol:not(:only-child) { flex:0 0 28%; }
  .dark .inside > div { background:radial-gradient(ellipse at 50% 0%,#6aaacc4f,transparent 55%),var(--glass); }
  .fridge .inside > div::before, .freezer .inside > div::before { content:''; position:absolute; top:3px; left:25%; right:25%;
    height:4px; background:#fff; border-radius:4px; box-shadow:0 0 5px 2px #f4ffffbb,0 3px 16px 3px #8ce2ffbb; }
  .comp { position:relative; flex:1; min-height:70px; padding:4px 4px 9px; display:flex; flex-direction:column;
    border-radius:6px; background:linear-gradient(180deg,#f6fcff33,transparent 40%,#8bc5de18 95%,#47769044);
    box-shadow:0 5px 7px -5px #255974aa; }
  .comp::after { content:''; position:absolute; pointer-events:none; bottom:0; left:0; right:0; height:6px;
    background:linear-gradient(180deg,#fff 0 18%,#c2e8f780 20% 62%,#7bb2cbb0 68% 80%,#ddefff);
    border-radius:4px; box-shadow:0 2px 3px #23546535; }
  .doorcol .comp, .comp.crisper, .freezer .comp { border:1px solid #ffffff99; border-radius:11px;
    box-shadow:inset 0 -12px 18px #ffffff24,0 3px 5px #204a672b; }
  .doorcol .comp::after, .comp.crisper::after, .freezer .comp::after { bottom:0; height:8px; border-radius:0 0 9px 9px;
    background:linear-gradient(117deg,transparent 28%,#ffffff96 29% 42%,transparent 43%),linear-gradient(#fff,#c8effea6,#77b2ce9c); }
  .comp.crisper { background:linear-gradient(150deg,#dcf8e988,#aadbd766); }
  .dark .comp.crisper { background:#245348; }
  .cab.freezer { --glass:#add5ef; --steel:#dcebf6; --depth:#8cacc2; }
  .dark .cab.freezer { --glass:#1f425e; --steel:#396181; --depth:#173247; }
  .freezer .comp { background:linear-gradient(120deg,#ffffff37 22%,transparent 22% 54%,#ffffff26 54% 60%,transparent 60%); }
  .freezer .comp::before, .comp.crisper::before { content:''; position:absolute; bottom:2px; left:40%; width:20%; height:5px;
    border-radius:8px; z-index:1; background:#f6fcff; box-shadow:0 1px 2px #28465c99; pointer-events:none; }
  .cab.shelf { --steel:#e8c89f; --glass:#f4dfc2; --depth:#b49165; }
  .dark .cab.shelf { --steel:#72573d; --glass:#47382c; --depth:#332921; }
  .shelf .comp::after { background:linear-gradient(#ffe1a7,#c99055 40% 74%,#946538); }
  .comp .label { font-size:12px; font-weight:720; letter-spacing:.005em; line-height:1.2; color:#2c5365;
    margin:1px 0 5px; padding:1px 4px; overflow-wrap:anywhere; }
  .shelf .label, .shelf .cab-title { color:#634326; }
  .comp.crisper .label { color:#1e5c4c; }
  .dark .comp .label, .dark .cab-title { color:#e4f6ff; }
  .comp.drop-hover { transform:none !important; box-shadow:inset 0 0 0 3px #1672b9 !important; background:#76cfff5c; }
  .items { display:grid; align-items:start; gap:8px 4px; margin-block:auto;
    grid-template-columns:repeat(auto-fit, minmax(min(100%,clamp(58px,11cqw,95px)),1fr)); }
  .items:empty { min-height:45px; }
  .box .it { position:relative; cursor:grab; display:flex; flex-direction:column; align-items:center; min-width:0;
    justify-self:center; width:100%; max-width:150px; border:none; border-radius:11px; padding:1px 0 3px; background:none; color:#142f3e; -webkit-user-select:none; user-select:none;
    -webkit-touch-callout:none; touch-action:pan-y; transition:transform .15s, opacity .15s; }
  .dark .it { color:#fff; }
  .box .it:focus-visible { outline-offset:0; }
  @media (hover:hover) { .it:hover { background:#ffffff59; } .dark .it:hover { background:#0002; } }
  .pic { display:grid; place-items:center; width:100%; height:clamp(50px,13cqw,82px); font-size:36px; line-height:1; }
  .pic .fallback { display:grid; place-items:center; width:100%; height:100%; }
  .pic img + .fallback { display:none; }
  .pic img { display:block; width:94%; height:100%; min-height:0; min-width:0; max-width:84px; object-fit:contain; border-radius:9px; pointer-events:none; }
  .pic svg { width:100%; height:100%; max-width:88px; min-height:0; filter:drop-shadow(0 3px 2px #14394720); }
  .it .nm, .it .date, .it .state { max-width:100%; box-sizing:border-box; overflow-wrap:anywhere; text-align:center;
    line-height:1.15; font-weight:650; font-size:clamp(11px,1.9cqw,13px); }
  .it .nm { margin:2px 0; line-height:16px; text-wrap:balance; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }
  .it .qty { position:absolute; top:0; right:max(2%, calc(50% - 46px)); min-width:20px; box-sizing:border-box; padding:3px 5px;
    background:#164f42; border-radius:20px; box-shadow:0 1px 4px #18394526; color:white; font-size:12px; line-height:1.12; font-weight:750; }
  .it .state, .it .date { padding:2px 6px; margin-bottom:2px; border-radius:8px; font-size:11px; font-weight:700; }
  .it .date.later { color:#13583b; background:#dcf7de; }
  .it .date.soon, .it.st-low .state { color:#694103; background:#ffe399; }
  .it .date.past, .it.st-empty .state, .it.st-empty .qty { background:#b72f25; color:white; }
  .it.st-ordered .state { background:#dbeeff; color:#154772; }
  .it.st-empty .pic { opacity:.64; filter:grayscale(.45); }
  .it.pressed { transform:translateY(-2px); }
  .it.busy, .it.lifted { opacity:.45; }
  .it.swiping { transition:none; z-index:3; }
  .it.swiping::before { position:absolute; top:18px; z-index:2; font-size:13px; font-weight:800; color:#fff; padding:3px 7px; border-radius:10px; opacity:.5; }
  .it.swiping.sw-right::before, .it.swiping.sw-left::before { opacity:1; }
  .it.swiping.to-right::before { content:'−1'; background:#1360a7; left:0; }
  .it.swiping.to-left::before { content:'🛒'; background:#186048; right:0; }
  .wish .it.swiping.to-left::before { content:'♥'; }
  .dock { display:flex; flex:none; justify-content:space-between; gap:8px; align-items:center; padding:9px 12px;
    border-top:1px solid var(--rim); background:var(--face); }
  .dock button { position:static; flex:none; display:flex; align-items:center; justify-content:center; gap:6px; box-sizing:border-box;
    cursor:pointer; height:48px; border-radius:15px; border:none; font-size:13px; font-weight:650; padding:0 14px; box-shadow:none; }
  .dock .bin { background:#ffebe5; color:#96332b; }
  .dock .cartbtn { background:#09654a; color:white; flex-direction:row; width:auto; }
  .dock .cartbtn b, .dock .cartbtn small { font-size:14px; font-weight:700; }
  .dock .sum:not(:empty) { border-left:1px solid #ffffff69; padding-left:8px; }
  .dock .bin.drop-hover { box-shadow:0 0 0 4px #b72a20 !important; }
  .dock .cartbtn.drop-hover { box-shadow:0 0 0 4px #078652 !important; }
  .dock .help { padding:0 6px; color:inherit; background:transparent; min-width:36px; }
  .dock .help span { font-size:12px; }
  .dock .drop-hover, .box.dragging .cartbtn { transform:scale(1.03) !important; }
  .box .toast { bottom:76px; width:max-content; max-width:min(480px, calc(100% - 24px)); border-radius:16px; box-sizing:border-box; z-index:50; }
  .box .toast span { white-space:normal; overflow-wrap:anywhere; line-height:1.3; }
  .box .toast button { flex:none; }
  .box .sheet-in { background:var(--face); color:var(--ink); box-sizing:border-box; max-width:570px; margin:auto auto 0;
    padding:16px; max-height:96%; overflow-x:hidden; }
  .sheet-in .detail-head { display:flex; gap:10px; align-items:center; margin-bottom:10px; }
  .detail-head .pic { width:62px; flex:none; height:62px; }
  .detail-head h3 { margin:0; overflow-wrap:anywhere; }
  .sheet-in .field { font-weight:600; min-width:0; }
  .sheet-in .field input, .sheet-in .field select { min-width:0; box-sizing:border-box; max-width:100%; width:100%;
    color:var(--ink); font-size:16px; font-weight:400; border-color:var(--rim); background:var(--floor); }
  .sheet-in .two { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px; }
  .sheet-in .stepper button, .sheet-in .btn, .sheet-in .chip { min-height:40px; background:var(--chip); border:0; color:var(--ink); }
  .sheet-in .stepper button { width:40px; }
  .sheet-in .btn.primary, .sheet-in .chip.on { background:#14644d; color:#fff; }
  .sheet-in .btn.danger { background:#ffe5de; color:#962e20; }
  .sheet-in .row { align-items:stretch; }
  .sheet-in .row button { flex:1 1 auto; }
  .sheet-in .sheet-x { background:var(--chip); }
  .sheet-in .cart-name { overflow-wrap:anywhere; }
  .sheet-in .cart-row { border-color:var(--rim); }
  .dark .sheet-in .field input { color-scheme:dark; }
  .sheet-in .amount { display:flex; align-items:center; justify-content:space-between; margin-block:10px; }
  .check { display:flex; gap:8px; align-items:center; margin:12px 0; font-size:14px; }
  .sugg { display:flex; flex-direction:column; gap:4px; margin-top:6px; max-height:200px; overflow:auto; }
  .sugg button { display:flex; align-items:center; gap:10px; border:1px solid var(--rim); background:none; border-radius:10px; padding:6px 8px; cursor:pointer; text-align:left; overflow-wrap:anywhere; }
  .sugg button.on { border-color:#15684b; box-shadow:inset 0 0 0 2px #15684b; }
  .sugg img { width:36px; height:36px; object-fit:contain; }
  .sugg small { opacity:.75; display:block; }
  .empty { color:inherit; padding:8px; text-align:center; }
  @container (max-width:640px) {
    .filters { padding:8px 8px 0; }
    .filters > div { flex:1 1 100%; display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); }
    .filters > div > :last-child:nth-child(odd) { grid-column:1 / -1; }
    .filters .chip { padding:6px 5px; font-size:12px; }
    .rooms { padding:9px 6px 12px; }
    .cab { padding:0 6px 9px; border-radius:16px; }
    .cab-title { padding:8px 3px; font-size:15px; }
    .inside { gap:5px; }
    .inside > div { padding:8px 3px 4px; }
    .inside .doorcol:not(:only-child) { flex-basis:26%; }
    .comp { padding:4px 2px 9px; }
    .comp .label { padding:0 2px; font-size:11px; }
    .items { gap:6px 3px; }
    .dock { padding:8px; gap:4px; }
    .dock button { padding:0 10px; font-size:12px; }
    .dock .help span { display:none; }
    .it .nm { line-height:14px; letter-spacing:-.02em; }
    .it .qty { right:max(2%, calc(50% - 32px)); }
    .it .date, .it .state { font-size:10px; padding:2px 4px; }
  }
  @container (max-width:410px) {
    .box .head { padding:6px 9px; gap:6px; }
    .box .sheet-in { padding:12px; }
    .cart-row { display:grid; grid-template-columns:40px 1fr auto; gap:5px; }
    .cart-row img, .cart-row .cart-ph { grid-row:1 / 3; }
    .cart-name { grid-column:2 / -1; }
    .cart-list { clear:both; }
    .cart-price { justify-self:end; }
    .it .qty { font-size:11px; padding:2px 4px; min-width:17px; }
  }
  @container (max-width:335px) {
    .dock .bin span { display:none; }
    .items { grid-template-columns:repeat(auto-fit,minmax(min(100%,54px),1fr)); }
    .filters .chip svg { display:none; }
    .sheet-in .chip { font-size:13px; padding:6px 10px; }
  }
  @media (prefers-reduced-motion:reduce) { .box .it, .box .cartbtn, .box .toast { transition:none; animation:none; } }
`;
