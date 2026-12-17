// Fixed local artwork. No icon fonts, CDN, or dependency on an HA icon renderer.
const paths = {
  cube: '<path d="M12 2 3 7v10l9 5 9-5V7ZM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5"/>',
  map: '<path d="m2 5 7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17m6-14v17"/>',
  shop: '<path fill="#fff5d8" stroke="none" d="M4 10h16v11H4z"/><path fill="#16644e" stroke="none" d="M7 14h5v7H7zm7 0h4v4h-4z"/><path stroke="none" fill="#ffb745" d="M4 3h16l3 6a2.75 2.75 0 0 1-5.5 0A2.75 2.75 0 0 1 12 9a2.75 2.75 0 0 1-5.5 0A2.75 2.75 0 0 1 1 9z"/><path stroke="none" fill="#fff5d8" d="M8 3h4v6a2.75 2.75 0 0 1-5.5 0zm8 0h4l3 6a2.75 2.75 0 0 1-5.5 0z"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.8"/><path d="m16 16 5 5"/>',
  truck: '<path d="M2 5h12v12H9m-5 0H2V9m12-1h4l4 5v4h-1m-5 0h-2m4-8v4h4"/><circle cx="6.5" cy="17.5" r="2.2"/><circle cx="18.5" cy="17.5" r="2.2"/>',
  cart: '<path d="M2 4h3l3 11h11l3-8H6m2 8-1 2h12"/><circle cx="9" cy="20" r=".8"/><circle cx="18" cy="20" r=".8"/>',
  route: '<circle cx="5" cy="18" r="2.6"/><circle cx="19" cy="6" r="2.6"/><path d="M7.6 18H17a3 3 0 0 0 0-6H7a3 3 0 0 1 0-6h9.4"/>',
  next: '<path d="m9 5 7 7-7 7"/>',
  recipes: '<path d="M6 14a4.5 4.5 0 1 1 1.5-8.8 5 5 0 0 1 9 0A4.5 4.5 0 1 1 18 14v7H6zm0 3h12m-7 0-1-5m3 5 1-5"/>',
  wishes: '<path fill="#f46281" d="M12 21 3.8 13C-2 6.6 6 0 12 6.2 18 0 26 6.6 20.2 13Z"/><path stroke="#fff" d="M5.5 9c0-1.1.8-2 2-2"/>',
  promo: '<path fill="#fff6d8" stroke="none" d="m2 12 10-10h8q2 0 2 2v8L12 22q-1 1-2 0l-8-8q-1-1 0-2"/><circle cx="17.5" cy="6.5" r="1.7" fill="#ce4229" stroke="none"/><path stroke="#ce4229" d="m10.5 9.5.5 7M8 13h.1m5.4 0h.1"/>',
};
export const marketIcon = (name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths[name]}</svg>`;
