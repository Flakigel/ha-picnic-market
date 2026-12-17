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
  .box.panel { min-height:220px; max-height:max(220px,calc(var(--room,100dvh) - max(env(safe-area-inset-bottom,0px),var(--safe-area-inset-bottom,0px)))); }
  .box .head, .box.dark .head { background:linear-gradient(112deg,#105947,#103d35); box-shadow:inset 0 -1px #ffcf6a70; }
  .filters { flex:none; max-height:30%; overflow:auto; scrollbar-width:thin; }
  .filters .chip, .iconbtn, .dock button:not(.help) { box-shadow:inset 0 1px #ffffff38,inset 0 -2px #0f27191a,0 1px 2px #19322512; }
  .cab { --metal:linear-gradient(98deg,#6e8a96,#ecf5f8 3%,#94abb4 7%,#d1e4eb 27%,#f0f8fc 44%,#a1bcc9 89%,#e0f0f4 97%,#728b96);
    --edge:#7292a1; --sign:#114f43; --stripe:#f1c15b;
    position:relative; border-radius:20px; padding:0 10px 12px; background:var(--metal); border:1px solid var(--edge);
    box-shadow:inset 0 2px 0 #ffffffa9,inset 0 -4px 0 #203d503b,0 7px 12px -4px #081e2973; }
  .dark .cab { --metal:linear-gradient(103deg,#26404b,#90a9b5 3%,#486373 9%,#688395 33%,#9fb5bf 52%,#446072 90%,#859faa 98%,#263d46); }
  .cab-title { display:flex; align-items:center; gap:7px; color:#f4fffe; margin:5px 0; padding:6px 12px;
    background:linear-gradient(107deg,#ffffff10,transparent 36%,#0002 70%),var(--sign); border-radius:12px 12px 5px 5px;
    font-size:16px; line-height:1.16; font-weight:750; letter-spacing:-.015em; border-bottom:2px solid var(--stripe);
    box-shadow:inset 0 2px #031f2547,0 1px #ffffff9e; }
  .cab-title span { flex:1; min-width:0; overflow-wrap:anywhere; }
  .cab-title small { font-size:12px; font-weight:650; letter-spacing:0; padding:4px 9px; color:#f5fff9;
    border-radius:7px; background:#051e24a1; box-shadow:inset 0 1px 2px #052430,0 1px #ffffff53; font-variant-numeric:tabular-nums; }
  .inside { position:relative; display:flex; align-items:stretch; gap:8px; isolation:isolate; border-radius:12px;
    padding:30px 11px 11px; box-shadow:0 1px 1px 1px #ffffff75,0 -1px 2px 2px #082a3899; }
  .inside > div { position:relative; min-width:0; flex:1; box-sizing:border-box; display:flex; flex-direction:column; gap:6px; }
  .inside .main + .doorcol { flex:0 0 28%; padding-left:6px; border-left:3px solid #f1fdff9e;
    box-shadow:inset 5px 0 8px -6px #00283db3,-2px 0 #32576888; }
  .comp { position:relative; flex:1 0 auto; min-height:70px; padding:3px 4px 11px; display:flex; flex-direction:column;
    border-radius:5px; background:linear-gradient(180deg,#0b334022,transparent 19%,transparent 80%,#08374322); }
  .comp::before, .comp::after { content:''; position:absolute; pointer-events:none; left:-2px; right:-2px; }
  .comp::before { bottom:7px; height:23px; clip-path:polygon(5% 0,95% 0,100% 100%,0 100%);
    background:linear-gradient(110deg, transparent 30%,#fff5 31% 39%,transparent 40% 72%,#fff6 73% 80%,transparent 81%),
      linear-gradient(#528a9f69,#b4e6f4a8 40%,#dbfafdb0); border-top:1px solid #f0ffffad; }
  .comp::after { bottom:0; height:8px; border-radius:3px;
    background:linear-gradient(115deg,transparent 15%,#ffffffaf 16% 26%,transparent 27% 68%,#fff9 69% 71%,transparent 72%),
      linear-gradient(#fff 0 14%,#b0e1ed 18% 44%,#74afc1 55%,#48869e 79%,#ccf2fb 82%);
    box-shadow:0 3px 5px -1px #0e344c91,inset 0 0 0 1px #eeffff82; }
  .doorcol .comp, .comp.crisper, .freezer .comp { border:1px solid #f3ffffac; border-radius:11px;
    box-shadow:inset 0 -8px 13px #dffbff47,0 2px 4px #0923374d; background:#5aa4be21; }
  .doorcol .comp::before, .comp.crisper::before, .freezer .comp::before { bottom:1px; height:29%; left:0; right:0;
    clip-path:none; border-radius:4px 4px 10px 10px; background:linear-gradient(116deg,#b4ebff3b 19%,#fffffe5e 19.5% 26%,transparent 26.5% 70%,#fff4 70.5% 72%,transparent 73%),linear-gradient(#c0eeff14,#88cadd61); }
  .doorcol .comp::after, .comp.crisper::after, .freezer .comp::after { left:0; right:0; height:10px; border-radius:0 0 9px 9px;
    background:linear-gradient(120deg,transparent 23%,#ffffff9c 24% 31%,transparent 32%),linear-gradient(#fff,#bce3ee 23%,#72a5bf 71%,#315972 88%,#caebf6); }
  .comp.crisper, .freezer .comp { padding-bottom:14px; }
  .comp.crisper { background:linear-gradient(175deg,#57b68633,#24956147); --sign:#205839; }
  .comp.crisper .items::after, .freezer .items::after { content:''; position:absolute; bottom:4px; left:37%; width:26%; height:7px;
    border-radius:8px; z-index:1; background:linear-gradient(#648592,#c5e1eb 35%,#fff 55%,#a2bfcc); box-shadow:0 2px 3px #153d53bf; pointer-events:none; }
  .cab.freezer { --sign:#145079; --stripe:#8cdeff; }
  .cab.shelf, .dark .cab.shelf { --metal:repeating-linear-gradient(86deg,transparent 0 6px,#ffdb8d17 7px,transparent 10px),linear-gradient(98deg,#855130,#ecbb79 4%,#b87944 10%,#d8a76a 58%,#ab6e33 90%,#db9d59 97%,#79401d);
    --edge:#91623e; --sign:#633c24; --stripe:#eab973; }
  .shelf .comp::before { background:linear-gradient(#9b5d247a,#f3c585); }
  .shelf .comp::after { background:linear-gradient(#ffe1a7,#c99055 40% 74%,#946538); }
  .cab.fridge.secondary { --sign:#193659; --stripe:#ffb781; --edge:#0f2030;
    --metal:linear-gradient(98deg,#0b192a,#728ba1 3%,#21364a 8%,#506981 40%,#223951 72%,#14253b 90%,#69829c 97%,#122438);
    --copper:linear-gradient(90deg,#803f26,#f8aa72 17%,#ffe8c7 34%,#d68555 65%,#a9532e 90%,#ffd1a0); }
  .secondary .cab-title { background:linear-gradient(113deg,#375777,#11243b 39%,#1d334e 88%,#314961); }
  .secondary .cab-title > svg { color:var(--stripe); }
  .secondary .inside { box-shadow:0 1px 1px 1px #e6a079,0 -1px 2px 2px #091427; }
  .secondary .inside .main + .doorcol { border-color:#ffa96b; box-shadow:inset 4px 0 8px -6px #000b,-2px 0 #53321f; }
  .secondary .comp::after {
    background:var(--copper) left center / 8px 100% no-repeat,var(--copper) right center / 8px 100% no-repeat,
      linear-gradient(115deg,transparent 11%,#fff8 11.5% 22%,transparent 23% 69%,#fff6 70% 74%,transparent 75%),
      linear-gradient(#fff 0 15%,#b4e6ff 18%,#6796bf 41%,#233d60 79%,#a5e1fc 88%);
    box-shadow:0 3px 5px -1px #0e1e3ba8,inset 0 0 0 1px #ffffff59; }
  .secondary .comp.crisper .items::after { background:linear-gradient(#7a422d,#f9c59e 32%,#fff3d8 50%,#c47a50); }
  .secondary .empty { color:#fff; opacity:1; }

  /* Exposed timber uprights with dark corner fittings and a recessed wall. */
  .cab.shelf.rack { --sign:#20463e; --stripe:#f9ca7b; --edge:transparent;
    --metal:linear-gradient(90deg,#3b271a,#f7c784 3px,#96562e 6px,#512d18 10px,transparent 10px calc(100% - 10px),#512d18 calc(100% - 10px),#96562e calc(100% - 6px),#e2a35c calc(100% - 3px),#3b271a);
    border-radius:5px; box-shadow:inset 0 5px #3a4d49,inset 0 -7px #243a37,0 6px 9px -5px #1d100999; }
  .rack .cab-title { border-radius:2px; background:linear-gradient(110deg,#fff1,transparent 40%,#0002 70%),var(--sign);
    box-shadow:inset 0 1px #9ca792,inset 0 -2px #11211ca3,0 4px 0 #694225; }
  .rack .inside { border-radius:3px; box-shadow:0 1px 1px #674224,0 -2px 0 #ffc980; }
  .rack .comp { background:linear-gradient(#41231132,transparent 22%,transparent 70%,#673a1d1a); }
  .rack .comp::before { height:25px; bottom:9px; clip-path:polygon(7% 0,93% 0,100% 100%,0 100%);
    border-color:#85562d; background:repeating-linear-gradient(2deg,#93531a17 0 1px,transparent 1px 5px),
      linear-gradient(#a56a38,#dfab6d 24%,#f0c991 62%,#ffe0ab);
    box-shadow:inset 0 2px 4px #69320e38; }
  .rack .comp::after { height:10px; border-radius:2px;
    --stud:radial-gradient(circle,#ffe9a7 1px,#bc863e 2px,#162725 2.5px,transparent 3px);
    background:var(--stud) left center / 14px 100% no-repeat,var(--stud) right center / 14px 100% no-repeat,
      linear-gradient(90deg,#354945 14px,transparent 14px calc(100% - 14px),#354945 calc(100% - 14px)),
      repeating-linear-gradient(178deg,#6e3c181f 0 1px,transparent 1px 3px),
      linear-gradient(#ffe2a8,#d4944f 38%,#b67033 81%,#774321);
    box-shadow:inset 0 1px #fff4bf91,inset 0 -1px #46220e8a,0 4px 5px -2px #2e140ca8; }
  .cab.rack.spices { --sign:#713320; --stripe:#ffd488; }
  .rack.spices .comp::before { background:linear-gradient(#935832,#f0b467 62%,#ffdb9a); }
  .rack.spices .comp::after { box-shadow:inset 0 1px #fff6cf91,inset 0 -1px #733c15,0 -2px #ffd68a,0 -4px #a86429,0 4px 5px -2px #2e140ca8; }
  .dark .rack .comp::before { filter:brightness(.7); }
  .dark .secondary .it .nm { background:#122642ed; }
  .box:not(.dark) .rack .it .nm, .box:not(.dark) .secondary .it .nm { text-shadow:0 1px 2px #fff,0 0 4px #fff; }
  .box:not(.dark) .rack .it .nm { border-radius:4px; background:#fff7e2db; box-shadow:0 0 0 2px #fff7e2db; }
  .comp .label { align-self:center; font-size:12px; font-weight:700; line-height:1.15; color:#fff; max-width:100%;
    margin:0 0 3px; padding:4px 9px; border-radius:7px; text-align:center; box-sizing:border-box; overflow-wrap:anywhere;
    background:var(--sign); box-shadow:inset 0 1px #ffffff57,0 2px 0 #0f293bc2,0 3px 5px #14394b42; }
  .comp .label:has(.scan-place) { padding:0; }
  .box .scan-place { display:flex; align-items:center; justify-content:center; gap:6px; min-height:28px; max-width:100%;
    cursor:pointer; padding:4px 9px; color:inherit; border-radius:inherit; background:none; border:0; overflow-wrap:anywhere; }
  .box .scan-place svg { width:15px; height:15px; color:var(--stripe); }
  .scan-place:hover { background:#ffffff17; }
  .fridge-doors { display:none; }
  @media (prefers-reduced-motion:no-preference) {
    .motion .fridge-doors { display:flex; position:absolute; inset:0; z-index:5; pointer-events:none; overflow:hidden;
      border-radius:11px; perspective:940px; perspective-origin:50% 34%; }
    .fridge-doors i { flex:1; position:relative; transform-origin:left; --angle:-98deg; border-radius:10px 6px 6px 10px;
      background:linear-gradient(105deg,#fff3,transparent 21% 45%,#fff3 49%,transparent 62%),linear-gradient(90deg,#6f8793,#d6e5ea 5%,#abbdc5 32%,#eff8fb 80%,#9baeb7 98%,#324851);
      box-shadow:inset 0 2px 2px #fff9,inset 0 -4px 5px #142b3859,0 0 16px #0a2335; backface-visibility:hidden;
      animation:open-fridge 930ms cubic-bezier(.42,0,.2,1) var(--elapsed) both; }
    .fridge-doors i + i { transform-origin:right; --angle:98deg; border-radius:6px 10px 10px 6px;
      background:linear-gradient(78deg,transparent 28%,#fff5 45%,transparent 60%),linear-gradient(90deg,#43535c,#9eb7c2 2%,#dfecef 16%,#c2d3d9 61%,#99aeb7 93%,#dce4e8 98%,#617686); }
    .fridge-doors i::after { content:''; position:absolute; top:21%; height:36%; right:7%; width:clamp(10px,4cqw,20px); border-radius:10px;
      background:linear-gradient(90deg,#426171,#f0ffff 32%,#a4bfca 69%,#527182); box-shadow:2px 4px 5px #102f4199; }
    .fridge-doors i + i::after { left:7%; }
    .secondary .fridge-doors i { background:linear-gradient(116deg,transparent 29%,#b7d3e824 40%,transparent 50%),var(--metal); }
    .secondary .fridge-doors i::after { background:var(--copper); }
    .fridge-doors i:first-child::before { content:''; position:absolute; top:10%; left:23%; width:44%; height:22px; border-radius:7px;
      background:radial-gradient(circle at 30% 50%,#66f9a1 2px,transparent 3px),linear-gradient(#6cdddf,#6cdddf) 67% 50% / 28% 3px no-repeat,#112f3a;
      box-shadow:0 1px 2px white,inset 0 2px 3px #071820; }
    @keyframes open-fridge { 0%,8% { transform:rotateY(0); } 75% { opacity:1; } 100% { transform:rotateY(var(--angle)); opacity:0; visibility:hidden; } }
    .motion .it:hover .pic { transform:translateY(-3px) scale(1.05); }
    .motion .it .pic { transition:transform .2s ease-out; }
  }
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
  .pic svg { width:100%; height:100%; max-width:88px; min-height:0; filter:drop-shadow(1px 4px 2px #0b2b4338); }
  .it .nm, .it .date, .it .state { max-width:100%; box-sizing:border-box; overflow-wrap:anywhere; text-align:center;
    line-height:1.15; font-weight:650; font-size:clamp(11px,1.9cqw,13px); }
  .it .nm { margin:2px 0; line-height:16px; text-wrap:balance; position:relative; font-weight:720; }
  .doorcol .it .nm, .crisper .it .nm, .freezer .it .nm { border-radius:5px; background:#effbffe0; padding:0 3px; }
  .dark .it .nm { background:#14333eeb; padding:0 3px; border-radius:5px; }
  .dark .shelf .it .nm { background:#38291deb; }
  .dark .crisper .it .nm { background:#133b32eb; }
  .it .qty { position:absolute; top:0; right:max(2%, calc(50% - 46px)); min-width:20px; box-sizing:border-box; padding:3px 5px;
    background:#164f42; border-radius:20px; box-shadow:0 1px 4px #18394526; color:white; font-size:12px; line-height:1.12; font-weight:750; }
  .it .state, .it .date { position:relative; padding:2px 6px; margin-bottom:2px; border-radius:8px; font-size:11px; font-weight:700; }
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
    .inside { gap:5px; padding:27px 8px 10px; }
    .inside .main + .doorcol { flex-basis:27%; padding-left:3px; border-width:2px; }
    .comp { padding:3px 2px 10px; }
    .comp .label { font-size:11px; }
    .box .scan-place { padding:3px 7px; }
    .doorcol .scan-place { gap:3px; padding-inline:4px; }
    .doorcol .scan-place svg { width:12px; height:12px; }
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
    .doorcol .scan-place svg, .dock .bin span { display:none; }
    .items { grid-template-columns:repeat(auto-fit,minmax(min(100%,54px),1fr)); }
    .filters .chip svg { display:none; }
    .sheet-in .chip { font-size:13px; padding:6px 10px; }
  }
  @media (prefers-reduced-motion:reduce) { .box .it, .box .cartbtn, .box .toast { transition:none; animation:none; } }
`;
