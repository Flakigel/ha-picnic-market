// Picnic Market cards – registered automatically by the integration.
import { registerEditors } from './editors.js';
import { PicnicMarketCard } from './market-card.js';
import { PicnicPantryCard } from './pantry-card.js';
import { PicnicSearchCard } from './search-card.js';
import { COPYRIGHT, ORIGIN, VERSION } from './version.js';


const CARDS = [
  ['picnic-market-card', PicnicMarketCard, 'Picnic Market', 'The supermarket seen from above – tap a department, drag products into the cart.'],
  ['picnic-search-card', PicnicSearchCard, 'Picnic Search', 'Search, matching offers and staples in one card.'],
  ['picnic-pantry-card', PicnicPantryCard, 'Picnic Pantry', 'Fridge, freezer and cupboard with compartments – drag to move, sort out or reorder.'],
];

CARDS.forEach(([type, cls]) => { if (!customElements.get(type)) customElements.define(type, cls); });
registerEditors();

window.customCards = window.customCards || [];
CARDS.forEach(([type, , name, description]) => {
  if (!window.customCards.some((c) => c.type === type)) {
    window.customCards.push({ type, name, description, preview: true, documentationURL: 'https://github.com/Flakigel/ha-picnic-market' });
  }
});

console.info(`%c PICNIC MARKET %c ${VERSION} %c ${COPYRIGHT} · ${ORIGIN}`, 'background:#2e7d32;color:#fff;border-radius:3px 0 0 3px;padding:2px 4px',
  'background:#444;color:#fff;border-radius:0 3px 3px 0;padding:2px 4px', 'color:inherit');
