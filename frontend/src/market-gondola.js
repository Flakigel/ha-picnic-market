// The narrow end of each shelving unit faces the central aisle. Each row
// repeats one 18 × 24 package, tinted by the <use> that places it.
const path = (d, fill = 'currentColor') => `<path d="${d}" fill="${fill}"/>`;
const cream = '#fff8dd', sheen = '#ffffff73', shade = '#2c122c4d';
const box = path('M1 0H18V24H1Z') + path('M1 0H18V2H3V22H1Z', sheen) +
  path('M15 0H18V24H15Z', shade);
const bag = path('M0 0H18L17 4Q20 11 17 20L18 24H0L1 20Q-1 10 1 4Z') +
  path('M0 1H18V3H0ZM2 5H4V18L2 20Z', sheen) + path('M16 3L17 4Q20 11 17 20L18 23H0V21H14Z', shade);
const wrap = path('M0 8H18V19H0Z', cream);
const glass = path('M2 5H5V21H2Z', sheen) + path('M13 4H17V23H12Z', shade);
const jar = path('M1 22V10L4 6H14L17 10V22Q17 24 15 24H3Q1 24 1 22') +
  path('M2 4H16V8H2Z', cream) + path('M1 12H17V20H1Z', '#ffedb9') + glass;
const tin = path('M1 2H17V23H1Z') + wrap + glass +
  path('M0 1Q9-1 18 1V4H0ZM0 21H18V24H0Z', '#cedadd') +
  path('M2 1H14V2H2ZM1 21H7V23H1Z', '#fff');
const tomato = path('M4 13a5 5 0 1 0 10 0a5 5 0 1 0-10 0', '#f53526') +
  path('M4 9H8L10 6V9H14L8 12Z', '#20712b');

// Colours alternate in small groups like facings of the same brand.
const rows = new Map([
  ['breakfast', [
    [box + path('M3 5L13 3V7L3 9ZM3 14H14Q9 26 3 14', cream) +
      path('M4 14Q8 7 13 14Z', '#ffda42'), '#ef6430', '#178aae'],
    [jar + path('M5 15Q9 11 13 15Q9 24 5 15'), '#bb1746', '#83422b'],
  ]],
  ['baking', [
    [bag + path('M1 7Q9 4 17 7V20H1Z', cream) +
      path('M9 19L4 14L8 15L5 10L8 11L9 7L11 11L14 10L11 15L15 14Z', '#d48520'), '#cb5d3c', '#52afbd'],
    [path('M6 3H12V8L16 12V24H2V12L6 8Z') + path('M5 0H13V4H5ZM2 14H16V21H2Z', cream) +
      path('M5 20Q6 14 12 15Q11 20 5 20', '#50841e') + glass, '#e99d15', '#6c952a'],
  ]],
  ['sweets', [
    [box + path('M3 1H15V12H3Z', '#713726') +
      path('M3 1H8V5H3ZM10 1H15V5H10ZM3 7H8V11H3Z', '#b66943') +
      path('M1 10L16 14L7 18Z', cream), '#f64382', '#9d4ccd'],
    [bag + path('M1 8L5 10Q9 3 13 10L17 8V16L13 14Q9 21 5 14L1 16Z', cream), '#ef3384', '#269bd0'],
  ]],
  ['snacks', [
    [bag + path('M2 9L16 6V10L2 13Z', cream) +
      path('M4 19Q3 12 11 13Q10 19 4 19M9 19Q15 12 16 17Q15 21 9 19', '#ffdc51'), '#e3381a', '#f78b14'],
    [bag + path('M2 12Q9-1 16 12Q9 25 2 12', '#ffd825') +
      path('M1 11L17 9V13L1 15Z', cream), '#e33521', '#34853d'],
  ]],
  ['household', [
    [path('M6 3H12V8Q20 15 16 24H2Q0 14 6 8Z') +
      path('M5 0H13V5H5Z', '#ff7553') + path('M9 10Q-2 22 9 22Q20 22 9 10', cream), '#37cacc', '#3799ef'],
    [path('M3 4H10V7Q18 7 18 13V24H1V11L3 9ZM12 10V16H15Q16 10 12 10') +
      path('M2 0H11V5H2Z', '#ffd453') + path('M1 15Q7 6 13 15Q7 28 1 15', cream), '#179a87', '#3879de'],
  ]],
  ['pets', [
    [bag + path('M4 18Q9 5 14 18Q9 20 4 18M2 9H6V13H2ZM7 6H11V11H7ZM12 9H16V13H12Z', cream), '#9236b6', '#db9141'],
    [box + path('M5 12L11 9Q12 4 15 8L16 12L13 13L7 16Q6 21 3 17L2 13Z', cream), '#dd5d34', '#813dac'],
  ]],
  ['pasta', [
    [box + path('M4 0H13V22H4Z', '#ffc64a') + path('M6 0H7V22H6ZM9 0H10V22H9Z', cream) +
      path('M1 11H15V17H1Z') + path('M4 13H12V15H4Z', '#ef3426'), '#1554a4', '#19815d'],
    [jar + tomato, '#bf3421', '#639638'],
  ]],
  ['cans', [
    [tin + tomato, '#ea382d', '#189978'],
    [tin + path('M4 11H8V15H4ZM9 13H13V17H9ZM10 9H14V12H10Z'), '#80a323', '#db8e16'],
  ]],
]);

const rail = path('M0 0H104V7H0Z', '#94a1a0') + path('M0 0H104V2H0Z', '#fffae5') +
  path('M0 6H104V8H0Z', '#443331') + path('M9 1H24V7H9ZM70 1H85V7H70Z', '#ffcf45') +
  path('M42 1H57V7H42Z', '#fff') + path('M12 3H19V5H12ZM45 3H52V5H45ZM73 3H80V5H73Z', '#6d4930');

export function gondolaArt(id, right = false) {
  const stock = rows.get(id);
  if (!stock) return '';
  const prefix = 'pm-gondola-' + id;
  const shelves = stock.map(([pack, a, b], level) => {
    const key = prefix + level;
    const items = (level ? [b, b, a, a, a] : [a, a, a, b, b]).map((color, i) =>
      `<use href="#${key}" x="${5 + i * 19}" color="${color}"/>`).join('');
    return `<g transform="translate(0 ${13 + 32 * level})"><defs><g id="${key}">${pack}</g></defs>${items}` +
      path('M4 0H100V24H4Z', `url(#${prefix}-light)`) + `<g transform="translate(0 24)">${rail}</g></g>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" class="gondola-art" aria-hidden="true" focusable="false" width="100%" height="100%" viewBox="0 0 120 80" preserveAspectRatio="none">` +
    `<defs><linearGradient id="${prefix}-light" x2="0" y2="1">` +
    '<stop stop-color="#36112055"/><stop offset=".23" stop-color="#fff5c820"/>' +
    '<stop offset=".73" stop-color="#fff5c800"/><stop offset="1" stop-color="#35102766"/></linearGradient></defs>' +
    `<g transform="${right ? 'translate(120 0) scale(-1 1)' : 'translate(0 0)'}">` +
    path('M0 9L16 0H120V68L102 80H2V77H0Z', '#3b302b') +
    path('M0 9L16 0H120L104 9Z', '#efbd7c') + path('M5 8L16 2H113L103 8Z', '#ffd997') +
    path('M104 9L120 0V64L104 77Z', '#9b5b36') + path('M107 13L117 7V62L107 70Z', '#703c2c') +
    path('M104 37L120 26V32L104 44ZM104 69L120 57V63L104 76Z', '#bd8157') +
    path('M0 9H104V14H0ZM0 14H4V74H0ZM100 14H104V74H100Z', '#ce873f') +
    path('M0 9H104V11H0ZM1 13H3V72H1ZM101 13H103V72H101Z', '#ffe6ad') +
    shelves + '</g></svg>';
}
