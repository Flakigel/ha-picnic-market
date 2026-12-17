// Styles shared by all cards. Colours follow the Home Assistant theme where it matters
// (cards, text) and stay "supermarket-like" where the shop look is the point.
export const BASE_CSS = `
  .stock-line { display:flex; align-items:center; gap:9px; justify-content:space-between; padding:9px 0;
    font-size:14px; line-height:1.35; border-bottom:1px solid #718a802e; text-align:left; overflow-wrap:anywhere; }
  .stock-line strong, .stock-line span { display:block; }
  .stock-line span { font-size:12px; font-weight:500; opacity:.87; }
  .stock-line b { white-space:nowrap; padding:4px 7px; color:#16523e; background:#e2f5e8; border-radius:8px; }
  .cart-stock { margin-top:5px; font-size:12px; font-weight:500; overflow-wrap:anywhere; white-space:normal; }
  .cart-stock summary { cursor:pointer; padding:5px 7px; width:fit-content; color:#134734; background:#dbf3e6; border-radius:8px; font-weight:700; }
  .cart-stock .stock-line { font-size:12px; flex-wrap:wrap; gap:4px; }
  .cart-stock .stock-line span { font-size:11px; }
  .cart-stock[open] { min-width:0; }
  .cart-row:has(.cart-stock[open]) { flex-wrap:wrap; }
  .cart-row:has(.cart-stock[open]) .cart-name { flex-basis:calc(100% - 60px); }
  .cart-row:has(.cart-stock[open]) .stepper { margin-left:auto; }
  /* Reserve the same shelf height with or without a stock button. */
  .p:has([data-stock]) .img { height:70px; }
  .p .stock-slot:not(:empty) { height:34px; display:flex; justify-content:center; align-items:center; }
  .aisle .stock-slot { background:white; }
  .p [data-stock] { pointer-events:auto; display:flex; cursor:pointer; padding:0 6px; justify-content:center; align-items:center;
    border:1px solid #ffffffbe; border-radius:9px; color:white; background:#0b5b46; box-shadow:0 1px 5px #132f384a;
    min-height:31px; line-height:1.1; font-size:11px; font-weight:750; gap:3px; touch-action:manipulation; }
  .p [data-stock] svg { height:14px; width:14px; flex:none; }
  .p [data-stock].low { background:#ffdf8b; color:#623900; }
  .p [data-stock].empty { background:#a23325; }
  .p [data-stock].ordered { background:#18578b; }
  .p [data-stock]:focus-visible, .cart-stock summary:focus-visible { outline:3px solid #007bcd; }

  :host { display:block; }
  ha-card { display:block; overflow:hidden; }
  .box { position:relative; display:flex; flex-direction:column; overflow:hidden;
    --floor:#e7e3db; --line:rgba(0,0,0,.06); --ink:#2b2b2b; --tile:#fff; --accent:#2e7d32;
    background:var(--floor); color:var(--ink); font-family:var(--ha-font-family-body, var(--paper-font-body1_-_font-family, system-ui, sans-serif));
    -webkit-tap-highlight-color:transparent; }
  .box.dark { --floor:#2a2c2f; --line:rgba(255,255,255,.06); --ink:#ececec; --tile:#f7f7f7; }
  [hidden] { display:none !important; }
  button { font:inherit; color:inherit; }
  .head { display:flex; align-items:center; gap:10px; padding:10px 12px; background:rgba(0,0,0,.04); border-bottom:1px solid var(--line); flex:0 0 auto; min-height:44px; }
  .box.dark .head { background:rgba(255,255,255,.04); }
  .title { font-weight:700; font-size:17px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; flex:1; min-width:0; }
  .pill { border:none; border-radius:12px; padding:9px 14px; background:var(--primary-color,#03a9f4); color:#fff; cursor:pointer; font-weight:600; flex:0 0 auto; }
  .search { flex:0 1 240px; min-width:110px; }
  .search input { -webkit-appearance:none; appearance:none; width:100%; box-sizing:border-box; font:inherit; font-size:15px; padding:9px 12px;
    border-radius:12px; border:1px solid var(--line); background:rgba(255,255,255,.75); color:#222; outline:none; }
  .box.dark .search input { background:rgba(255,255,255,.1); color:#eee; }
  .body { flex:1 1 auto; overflow:auto; position:relative; overscroll-behavior:contain; }
  .hint { font-size:12px; opacity:.7; text-align:center; padding:6px 10px 10px; }
  .muted { opacity:.65; font-weight:400; }
  .small { font-size:12px; }
  .empty { padding:18px 8px 22px; font-size:13px; opacity:.7; }

  /* product tile (front view of a shelf) */
  .p { position:relative; flex:0 0 112px; width:112px; display:flex; flex-direction:column; cursor:grab; scroll-snap-align:start;
    -webkit-user-select:none; user-select:none; -webkit-touch-callout:none; touch-action:pan-x pan-y; transition:transform .15s ease, opacity .15s ease; }
  .p .img { height:104px; background:var(--tile); border-radius:10px 10px 4px 4px; display:flex; align-items:center; justify-content:center; box-shadow:0 2px 4px rgba(0,0,0,.15); }
  .p .img img { max-width:92%; max-height:92%; object-fit:contain; pointer-events:none; -webkit-user-drag:none; }
  .p .img .emo { font-size:44px; }
  .p .name { font-size:12px; line-height:1.2; margin:5px 2px 3px; height:2.4em; overflow-wrap:anywhere; overflow:hidden; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; }
  .p .tag { background:#fff; color:#111; border-radius:4px 4px 0 0; padding:3px 6px 4px; height:40px; box-sizing:border-box; display:flex; flex-direction:column;
    align-items:flex-start; border:1px solid rgba(0,0,0,.15); border-bottom:none; }
  .p .tag .z { display:flex; gap:5px; align-items:baseline; white-space:nowrap; }
  .p .tag b { font-size:15px; line-height:1.1; }
  .p .tag s { font-size:11px; opacity:.65; }
  .p .tag small { font-size:10px; opacity:.7; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:100%; }
  .p .tag.promo { background:#ffe14d; }
  .p .tag.promo b { color:#d0021b; }
  .p .flag { position:absolute; top:6px; left:-4px; background:#e2231a; color:#fff; font-size:10px; font-weight:800; padding:2px 7px; border-radius:0 6px 6px 0;
    max-width:100px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; box-shadow:0 1px 3px rgba(0,0,0,.3); }
  .p .fav { position:absolute; top:2px; right:2px; width:36px; height:36px; border:none; border-radius:50%; background:rgba(255,255,255,.85); color:#b9b9b9; font-size:19px; line-height:1;
    cursor:pointer; display:flex; align-items:center; justify-content:center; box-shadow:0 1px 3px rgba(0,0,0,.25); padding:0; }
  .p .fav.on { color:#e2231a; }
  .p .fav.pop { animation:bounce .35s; }
  .p .star { position:absolute; top:6px; right:6px; background:rgba(0,0,0,.55); color:#ffd54a; font-size:12px; width:22px; height:22px; border-radius:50%;
    display:flex; align-items:center; justify-content:center; }
  .p .x { position:absolute; top:4px; right:4px; width:26px; height:26px; border-radius:50%; border:none; background:rgba(0,0,0,.5); color:#fff; font-size:13px; cursor:pointer; }
  .p.pressed { transform:translateY(-4px) scale(1.03); }
  .p.lifted { opacity:.25; }
  .p.busy { opacity:.55; }
  .p.ok .img { box-shadow:0 0 0 3px #2e9d5b, 0 2px 4px rgba(0,0,0,.15); }
  .p.ok::after { content:'✓'; position:absolute; top:36px; left:50%; transform:translateX(-50%); width:36px; height:36px; border-radius:50%; background:#2e9d5b;
    color:#fff; font-size:22px; font-weight:800; display:flex; align-items:center; justify-content:center; animation:pop .45s ease; }
  .p.placeholder .img { background:rgba(0,0,0,.08); box-shadow:none; animation:pulse 1.2s ease-in-out infinite; }
  .p.placeholder .tag { opacity:.3; }

  /* cart button, ghost, toast, sheet */
  .cartbtn { position:absolute; right:14px; bottom:calc(14px + var(--lift, 0px)); z-index:5; width:88px; height:88px; border-radius:50%; border:none; cursor:pointer;
    background:radial-gradient(circle at 35% 30%, #4caf50, #2e7d32); color:#fff; display:flex; flex-direction:column; align-items:center; justify-content:center;
    box-shadow:0 6px 18px rgba(0,0,0,.35); transition:transform .15s ease, box-shadow .15s ease; }
  .cartbtn .ico { font-size:28px; line-height:1; }
  .cartbtn b { font-size:16px; line-height:1.1; }
  .cartbtn small { font-size:11px; opacity:.95; }
  .box.dragging .cartbtn { transform:scale(1.1); box-shadow:0 0 0 6px rgba(76,175,80,.35), 0 6px 18px rgba(0,0,0,.35); }
  .drop-hover { transform:scale(1.15) !important; box-shadow:0 0 0 8px rgba(76,175,80,.5), 0 8px 22px rgba(0,0,0,.35) !important; }
  .bounce { animation:bounce .5s ease; }
  .ghost { position:absolute; left:0; top:0; z-index:20; width:80px; height:80px; border-radius:14px; background:#fff; display:flex; align-items:center; justify-content:center;
    pointer-events:none; box-shadow:0 10px 24px rgba(0,0,0,.35); font-size:40px; will-change:transform; }
  .ghost img { max-width:88%; max-height:88%; object-fit:contain; }
  .ghost.fly { transition:transform .42s cubic-bezier(.4,0,.2,1), opacity .42s ease; }
  .toast { position:absolute; left:50%; bottom:calc(116px + var(--lift, 0px)); transform:translateX(-50%); z-index:30; background:rgba(30,30,30,.94); color:#fff; padding:9px 10px 9px 16px;
    border-radius:999px; font-size:14px; max-width:86%; display:flex; align-items:center; gap:10px; box-shadow:0 4px 14px rgba(0,0,0,.3); }
  .toast span { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .toast button { border:none; background:#ffd54a; color:#222; font-weight:700; border-radius:999px; padding:5px 12px; cursor:pointer; flex:0 0 auto; }
  .toast.error { background:#c62828; }
  .toast.in { animation:slidein .25s ease; }
  .sheet { position:absolute; inset:0; bottom:var(--lift, 0px); z-index:40; background:rgba(0,0,0,.35); display:flex; align-items:flex-end; }
  .sheet-in { position:relative; width:100%; max-height:80%; overflow:auto; box-sizing:border-box; padding:16px 16px 20px; background:var(--card-background-color,#fff);
    color:var(--primary-text-color,#222); border-radius:18px 18px 0 0; box-shadow:0 -6px 20px rgba(0,0,0,.25); }
  .sheet-in h3 { margin:0 40px 10px 0; font-size:17px; }
  .sheet-x { position:sticky; float:right; top:0; margin:-6px -6px 0 8px; z-index:2; width:44px; height:44px; border:none; border-radius:50%; background:rgba(0,0,0,.08); color:inherit; font-size:20px; cursor:pointer; }
  .cart-row { display:flex; align-items:center; gap:10px; padding:7px 0; border-bottom:1px solid var(--divider-color, rgba(0,0,0,.1)); font-size:14px; }
  .cart-row img, .cart-ph { width:40px; height:40px; object-fit:contain; flex:0 0 40px; display:flex; align-items:center; justify-content:center; font-size:24px; }
  .cart-name { flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; }
  .cart-name small { display:block; opacity:.6; font-size:12px; }
  .cart-price { font-variant-numeric:tabular-nums; white-space:nowrap; }
  .stepper { display:flex; align-items:center; gap:6px; }
  .stepper button { width:32px; height:32px; border-radius:50%; border:1px solid var(--divider-color, rgba(0,0,0,.2)); background:none; font-size:18px; cursor:pointer; }
  .stepper b { min-width:22px; text-align:center; }
  .chips { display:flex; gap:6px; flex-wrap:wrap; }
  .chip { border:1px solid var(--divider-color, rgba(0,0,0,.2)); background:none; border-radius:999px; padding:6px 12px; cursor:pointer; font-size:14px; }
  .chip.on { background:var(--primary-color,#03a9f4); color:#fff; border-color:transparent; }
  .field { display:flex; flex-direction:column; gap:4px; margin:10px 0; font-size:13px; }
  .field select, .field input { font:inherit; font-size:15px; padding:9px 10px; border-radius:10px; border:1px solid var(--divider-color, rgba(0,0,0,.2));
    background:var(--card-background-color,#fff); color:inherit; }
  .row { display:flex; gap:8px; flex-wrap:wrap; margin-top:14px; }
  .btn { border:none; border-radius:12px; padding:10px 14px; cursor:pointer; font-weight:600; background:rgba(0,0,0,.08); }
  .btn.primary { background:var(--primary-color,#03a9f4); color:#fff; }
  .btn.danger { background:#c62828; color:#fff; }
  .notice { margin:16px; padding:14px; border-radius:12px; background:rgba(0,0,0,.06); font-size:14px; }
  @keyframes pop { 0%{transform:translateX(-50%) scale(.4)} 60%{transform:translateX(-50%) scale(1.15)} 100%{transform:translateX(-50%) scale(1)} }
  @keyframes bounce { 0%{transform:scale(1)} 35%{transform:scale(1.18)} 100%{transform:scale(1)} }
  @keyframes pulse { 0%,100%{opacity:.55} 50%{opacity:1} }
  @keyframes slidein { from{opacity:0; transform:translate(-50%, 8px)} to{opacity:1; transform:translate(-50%, 0)} }
  @media (prefers-reduced-motion: reduce) { .bounce, .p.ok::after, .p.placeholder .img, .toast.in { animation:none; } .ghost.fly { transition:none; } }
`;

/** Product tile used by market and search card. */
// Picnic serves every picture in several sizes; a shelf tile only needs the small one.
let smallOk = true;
export const noSmallPictures = () => { smallOk = false; };
const small = (url) => (smallOk ? String(url).replace(/\/medium\.png$/, '/small.png') : url);

export const tileHtml = ({ p, i, list, money, stock = '', removable = false, staple = false, hideLabel = '', fav, favLabel = '' }) => {
  const promo = !!p.promo;
  const price = promo && p.promo_price != null
    ? `<span class="z"><b>${money(p.promo_price)}</b><s>${money(p.regular_price)}</s></span>`
    : `<span class="z"><b>${money(p.price) || '&nbsp;'}</b></span>`;
  const e = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  return `<div class="p${promo ? ' promo' : ''}" data-list="${e(list)}" data-i="${i}" title="${e(p.name)}">
    <div class="img">${p.image ? `<img draggable="false" loading="lazy" decoding="async" width="104" height="104" src="${e(small(p.image))}" data-full="${e(p.image)}" alt="">` : '<span class="emo">🛍️</span>'}</div>
    ${promo ? `<span class="flag">${e((p.promo_label || '%').slice(0, 18))}</span>` : ''}
    ${removable ? `<button class="x" data-hide="${i}" aria-label="${e(hideLabel)}">✕</button>` : fav !== undefined ? `<button class="fav${fav ? ' on' : ''}" data-fav="${i}" aria-label="${e(favLabel)}" aria-pressed="${fav ? 'true' : 'false'}">♥</button>` : staple ? '<span class="star">★</span>' : ''}
    <div class="name">${e(p.name)}</div><div class="stock-slot">${stock}</div>
    <div class="tag${promo ? ' promo' : ''}">${price}<small>${e(p.unit || '')}</small></div></div>`;
};

export const placeholderTiles = (n = 5) =>
  Array.from({ length: n }, () => '<div class="p placeholder"><div class="img"></div><div class="name">&nbsp;</div><div class="tag"><b>&nbsp;</b></div></div>').join('');
