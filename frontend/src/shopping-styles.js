export const SHOPPING_CSS = `
  .box .sheet-in:has(.plan-tabs) { position:relative; display:flex; flex-direction:column; width:100%; height:96%;
    padding:10px; max-width:740px; box-sizing:border-box; max-height:96%; overflow:hidden; }
  .sheet-in:has(.plan-tabs) .sheet-x { position:absolute; top:10px; right:10px; z-index:1; }
  .plan-tabs { display:flex; align-items:center; margin:0 50px 9px 0; gap:3px; flex:none; background:#15725b15;
    padding:3px; border-radius:14px; }
  .plan-tabs button, .shopping button, .goal-form button, .sheet-in .plan-edit, .duplicate-actions button {
    border:0; border-radius:11px; font-size:13px; font-weight:700; cursor:pointer; padding:8px 11px; min-height:40px;
    background:#17806915; color:inherit; line-height:1.2; overflow-wrap:anywhere; }
  .plan-tabs button { flex:1; padding:5px 2px; min-width:0; background:none; font-size:clamp(11px,3.55cqw,14px); }
  .plan-tabs button[aria-pressed=true], .sheet-in button.plan-primary { background:#12694e; color:white; }
  .box.dark .plan-tabs { background:#0b211f80; }
  .box.dark .plan-tabs button[aria-pressed=true], .box.dark .sheet-in button.plan-primary { background:#ffe099; color:#183e31; }
  .box.dark .sheet-in .plan-edit { background:#e4faeb17; }
  .shopping { --plan-bg:#eef5ef; --plan-face:white; --plan-ink:#18392e; display:flex; flex-direction:column;
    color:var(--plan-ink); background:var(--plan-bg); overflow:hidden; border-radius:14px; flex:1; min-height:0; }
  .box.dark .shopping { --plan-bg:#102723; --plan-face:#1b3c35; --plan-ink:#effff5; }
  .shopping input { flex:none; border:1px solid #7fa79d; border-radius:11px; background:white;
    color:#102d23; font:inherit; font-size:16px; height:42px; margin:9px 9px 4px; padding:0 10px; min-width:0; }
  .plan-results { overflow:auto; flex:1; min-height:0; overscroll-behavior:contain; padding:5px 9px 12px; }
  .plan-overview { display:flex; gap:3px; flex-direction:column; border-radius:12px; background:linear-gradient(114deg,#155341,#19715b);
    padding:13px 15px; color:white; }
  .plan-overview b { font-size:19px; line-height:1.28; }
  .plan-overview span, .plan-place { font-size:12px; line-height:1.35; opacity:.87; }
  .plan-results h4 { font-size:14px; margin:15px 3px 7px; color:var(--plan-ink); }
  .plan-row { padding:9px 12px 10px; margin:0 0 8px; background:var(--plan-face); border:1px solid #819f951f;
    box-shadow:0 2px 3px #072d2110; border-radius:15px; overflow-wrap:anywhere; }
  .plan-top,.plan-heading { display:flex; gap:9px; align-items:center; margin:0 0 5px; font-size:15px; line-height:1.22; }
  .plan-top strong { flex:1; min-width:0; }
  .plan-state { padding:5px 8px; border-radius:9px; background:#ffe4a8; font-size:12px; font-weight:700;
    color:#653b0b; max-width:42%; }
  .plan-cart .plan-state,.plan-enough .plan-state { color:#16523e; background:#d1f6df; }
  .plan-empty .plan-state { color:#89291e; background:#ffe3d8; }
  .plan-image { flex:none; display:grid; place-items:center; width:39px; height:39px; border-radius:12px; background:#ecf4ed; color:#16513b; }
  .plan-image svg { width:34px; height:34px; }
  .plan-metric { font-size:13px; line-height:1.42; font-weight:600; }
  .plan-track { height:6px; background:#85968d47; border-radius:4px; position:relative; overflow:hidden; margin:7px 0; }
  .plan-track i,.plan-track b { position:absolute; inset:0 auto 0 0; background:#eab348; }
  .plan-track b { background:#16966c; }
  .box.dark .plan-track b { background:#70dcb0; }
  .plan-actions, .goal-actions, .duplicate-actions { display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin:9px 0 0; }
  .plan-actions .plan-edit { padding:8px; font-size:12px; }
  .plan-actions [data-fill] { flex:1; }
  .plan-actions button:disabled,.goal-form button:disabled { opacity:.58; cursor:wait; }
  .plan-heading { clear:both; margin:0 0 17px; overflow-wrap:anywhere; font-size:17px; }
  .plan-heading span:not(.plan-image) { display:block; font-size:13px; margin:2px 0; }
  .goal-form, [data-duplicate] { clear:both; padding:8px 1px; font-size:14px; line-height:1.4; overflow-wrap:anywhere; }
  .goal-form label { display:block; font-weight:650; }
  .goal-set { display:flex; gap:6px; margin:9px 0; }
  .goal-set button { width:48px; font-size:21px; }
  .goal-set input { min-width:0; flex:1; font-size:19px; text-align:center; min-height:44px; border:1px solid #81b6a2;
    border-radius:11px; background:#f7fbf7; color:#13382d; }
  .goal-actions button, .duplicate-actions button { min-height:44px; flex:1; }
  .goal-form #goal-remove { margin:12px 0 0; width:100%; color:#912d18; background:#fee8db; }
  .plan-error { padding:10px; font-size:14px; border-radius:10px; color:#862613; background:#fee7df; }
  [data-duplicate] p { padding:12px; border-radius:12px; background:#ffedc8; color:#64421d; }
  [data-duplicate] strong { font-size:17px; }
  .stock-detail > .plan-edit { width:100%; margin:0 0 9px; }
  .home-btn { position:relative; }
  .home-btn [data-plan-count] { position:absolute; right:-5px; top:-5px; min-width:18px; height:18px;
     line-height:18px; font-size:11px; background:#a63825; border:1px solid #fff4d4; color:white; border-radius:12px; }
`;
