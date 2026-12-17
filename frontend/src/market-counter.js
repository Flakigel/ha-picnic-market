// Three continuous sections of the same chilled display, viewed from the aisle.
// Each shadow root gets its own gradients, food shapes and reflections.
const path = (d, fill, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
const stroke = (d, color, width = 1) => path(d, 'none', `stroke="${color}" stroke-width="${width}"`);
const oval = (cx, cy, rx, ry, fill) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}"/>`;
const rect = (x, y, w, h, fill, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const group = (transform, contents) => `<g transform="${transform}">${contents}</g>`;
const vertical = (id, stops) => `<linearGradient id="${id}" x2="0" y2="1">${stops.map(([offset, color]) =>
  `<stop offset="${offset}%" stop-color="${color}"/>`).join('')}</linearGradient>`;

const herb = path('M0 0Q-10 1-10-6Q-3-7 0 0M0 0Q-6-9 0-12Q4-8 0 0M0 0Q6-10 11-7Q10 1 0 0', '#238143')
  + path('M0 0Q-6-1-8-5Q-4-6 0 0M0 0Q-4-9 0-12Q1-6 0 0M0 0Q6-10 11-7Q4-5 0 0', '#9dce32');

const lemon = oval(0, 0, 8, 7, '#c37815') + oval(0, -1.5, 8, 6.5, '#ffbe09') + oval(0, -1.5, 6.6, 5.3, '#fffddd')
  + oval(0, -1.5, 5.6, 4.5, '#ffdc33') + stroke('M-6-1.5H6M0-6V3M-4-5L4 2M4-5L-4 2', '#ffffe4', .85);

function butcher(put, define) {
  const steak = 'M-17 1C-18-8-10-12-2-9C3-7 20-10 18-1C16 9 2 11-8 10Q-16 9-17 1Z';
  define('steak', group('translate(0 3)', path(steak, '#90222a'))
    + path(steak, '#ffcfad', 'stroke="#aa2b2e"')
    + path('M-15 0Q-14-10-4-8Q3-5 0 1Q-5 11-12 6Q-15 4-15 0M5-5Q20-7 15 1Q13 7 0 8Q-4 7 3 2Q5 1 5-5', '#ce303a')
    + path('M-11-3Q-9-8-3-6L-7-3ZM8-4L13-3L6 0Z', '#ff6b5d')
    + stroke('M-9-7L-10-2L-6 2L-8 6M10-5L6 2L10 5', '#ffad9a', 1.15));
  define('link', path('M-17 1Q-12-5 2-4Q19-5 18 2Q17 5 13 5Q-4 1-13 6Q-17 6-17 1', '#902518')
    + path('M-16 0Q-7-7 14-4Q19-3 17 1Q16 3 10 2Q2-1-13 4Q-17 4-16 0', '#ed7238')
    + stroke('M-12 0Q-5-4 11-3', '#ffb165', 1.7)
    + path('M-16 2L-19 1L-18 5ZM17-1L20-2L20 2Z', '#af4025'));
  define('slice', oval(0, 1, 10, 7, '#aa3730') + oval(0, -1, 10, 7, '#ffe2bd')
    + oval(0, -1, 8.6, 5.9, '#cd3745')
    + path('M-6-2l3-1 1 2-3 1ZM0 2l2-2 2 2-3 1ZM1-5l4 1-1 2-3-1ZM-6 1l2 1-1 1Z', '#ffbd9c'));
  return put('herb', 14, 22, -24) + put('steak', 29, 21, -6, .95)
    + put('steak', 26, 34, -12, 1.12) + put('herb', 47, 42, -18, .8)
    + put('herb', 95, 23, 45, .85) + put('link', 77, 18, -4) + put('link', 80, 25, -5)
    + put('link', 82, 32, -4) + put('link', 78, 40, -7, 1.1) + put('herb', 61, 43, -30, .65)
    + put('slice', 119, 20) + put('slice', 132, 18) + put('slice', 143, 21)
    + put('slice', 119, 29) + put('slice', 132, 27) + put('slice', 143, 30)
    + put('slice', 119, 38) + put('slice', 132, 36) + put('slice', 143, 39)
    + put('herb', 150, 43, 42, .75);
}

function fishmonger(put, define) {
  define('salmon', path('M-18 2L-11-5L18-3L16 4L-16 7Z', '#a84231')
    + path('M-18-1L-11-7L16-6Q21-4 16 1L-17 5Z', '#ff734d', 'stroke="#ffb377" stroke-width="1"')
    + stroke('M-10-6Q-4-4-10 4M-4-6Q2-3-4 3M2-6Q8-3 2 3M8-6Q14-3 8 2', '#ffc49e', 1.5)
    + stroke('M-17 6L16 3', '#364a5a', 1.4));
  define('trout', path('M-21 2L-26-5L-16-2Q-8-7 7-5Q18-4 21 3Q18 7 5 8Q-7 8-16 3L-25 9Z', '#3378a1')
    + path('M-14-4L-3-11L4-6L-4-3M-10 5L-5 10L0 6Z', '#145373')
    + path('M-18 0Q5-15 21 1Q6 16-18 0', '#e4fbff', 'stroke="#23516d" stroke-width="1"')
    + path('M-17 0Q2-12 17-3Q11-4 9 1Q-5-2-17 0', '#118dba')
    + stroke('M-11-2Q0-8 10-5M10-4Q6 0 11 5', '#1d5775', 1.5)
    + path('M5 0L-3 4L0 0M19 1L16 1L18 2', '#2c7394')
    + oval(14, -1.5, 2.45, 2.4, '#fff') + oval(14, -1.5, 1.6, 1.65, '#122a35'));
  define('prawn', path('M5 4Q-1 8-5 3Q-8-1-4-5Q4-11 10-1L9 5L11 9L5 8L6 5Q9-2 2-3Q-3-3-1 0Q0 2 5 0Z', '#c84334')
    + path('M4 3Q-5 6-6 0Q-6-9 3-8Q12-7 9 4L7 4Q7-6 0-3Q-5 1 4 0Z', '#ff9361')
    + stroke('M-5-4L-2-2M0-7L1-4M7-5L5-3', '#fff2bd', 1.7));
  return put('salmon', 27, 18, -6, .96) + put('salmon', 28, 27, -6, 1.04)
    + put('salmon', 28, 37, -6, 1.13) + put('herb', 15, 42, -38, .82) + put('lemon', 19, 38, 20, .87)
    + put('trout', 82, 21, -11, .96) + put('trout', 81, 35, -13)
    + put('herb', 92, 45, 30, .85) + put('lemon', 96, 38, -20)
    + put('prawn', 118, 20, -40, 1.15) + put('prawn', 131, 18, 30) + put('prawn', 142, 22, 98, 1.13)
    + put('prawn', 118, 35, -62) + put('prawn', 134, 35, 18, 1.28) + put('lemon', 149, 37, 26, .83);
}

function dairy(put, define) {
  define('wedge', path('M-17 0L-12-11L17-2V8L-17 11Z', '#ca6814')
    + path('M-17 0L-12-11L17-2L-17 2Z', '#ffec85')
    + path('M-15 2L17-2V8L-15 11Z', '#ffbe2d')
    + stroke('M-15 2L16-2', '#fff9b7', 1.2)
    + oval(-7, 5, 3.1, 2.5, '#de7617') + oval(8, 3, 2.1, 2, '#d67619')
    + oval(-6, -4, 3, 1.5, '#ffad0c') + oval(-6, -4, 2.2, .8, '#da8d10'));
  define('brie', path('M-15 0H15V6C14 14-15 14-15 6Z', '#ce984b')
    + path('M-14-1H14V5C13 12-14 12-14 5Z', '#eed997')
    + oval(0, -1, 15, 6.5, '#fffbea') + oval(0, -1, 12, 4.9, '#fff3ce')
    + stroke('M-11 4L-11 7M-8 6V9M-4 6V9M1 7V10M6 6V9M10 5V8', '#fffae8', 1));
  define('grapes', oval(-3, -5, 4, 4, '#6d2855') + oval(3, -4, 4.2, 4.1, '#91417b')
    + oval(-4, 0, 4, 4, '#90356a') + oval(1, 2, 3.7, 4, '#592456')
    + path('M-6-7l3-1-1 2ZM1-6l3-1-1 2ZM-6-1l3-2-1 3Z', '#ff9bcf'));
  return put('wedge', 28, 23, 6) + put('wedge', 26, 34, -3, 1.15) + put('herb', 44, 43, 46, .78)
    + put('wedge', 71, 22, -19, .8)
    + path('M59 23H101V33C101 48 59 48 59 33Z', '#b62a1b')
    + path('M60 22H100V31C100 44 60 44 60 31Z', '#ef4026')
    + oval(80, 22, 21, 10, '#f97932') + oval(80, 22, 19, 8.8, '#ffe366')
    + path('M81 22L101 26L101 35L81 33L68 42V31Z', '#e7821a')
    + path('M81 22L100 26V34L81 32Z', '#ffc225')
    + path('M69 32L81 22V32L69 41Z', '#ffda54') + stroke('M68 31L81 22L100 26', '#fff9c3', 1.4)
    + oval(74, 19, 3.8, 1.9, '#eab01b') + oval(87, 16, 2.9, 1.6, '#f2ac09')
    + put('grapes', 96, 39, 14, .92) + put('grapes', 88, 42, 12, .76)
    + put('brie', 138, 30, -4, 1.13) + put('brie', 138, 20, 6)
    + put('brie', 121, 34, 3, .92) + put('herb', 118, 26, -32)
    + put('grapes', 116, 22, -26, 1.15);
}

function trays(ice) {
  return [28, 80, 132].map((x) => group(`translate(${x} 0)`,
    path('M-21 11H21L26 48H-26Z', '#eefcfe')
    + path('M-19 12H19L24 45H-24Z', ice ? '#94cade' : '#3f4b51')
    + path('M-19 12H19L20 16H-20Z', ice ? '#68a4bd' : '#26343c')
    + (ice ? path('M-22 38L-14 28L-20 21L-10 12L2 17L11 12L19 17L17 25L22 34L14 44L5 40L-5 44L-15 41L-23 45Z', '#e0fbff')
      + path('M-20 40L-17 30L-11 36ZM12 14L18 17L10 23ZM-5 44L-8 40L2 38ZM21 36L12 32L21 30Z', '#fff') : '')
    + oval(0, 37, 21.5, 7.5, '#11203745')
    + path('M-26 48H26L24 51H-24Z', '#8eabb6'))).join('');
}

function priceCards() {
  return [28, 80, 132].map((x) => group(`translate(${x} 42)`,
    path('M-2 0H2V7H-2Z', '#485056')
    + rect(-9, -3, 18, 8, '#374449', 1.4) + rect(-8, -3, 16, 6.7, '#fffef0', .8)
    + rect(-8, -3, 16, 1.8, '#ef553b') + rect(-6, 0, 6, 1.7, '#485056', .6)
    + rect(4, -.4, 2.8, 2.5, '#485056', .4))).join('');
}

const departments = { meat: butcher, fish: fishmonger, cheese: dairy };

export function counterArt(id) {
  if (!Object.prototype.hasOwnProperty.call(departments, id)) return '';
  const prefix = `pm-${id}-`;
  const definitions = [];
  const define = (name, art) => definitions.push(`<g id="${prefix}${name}">${art}</g>`);
  const put = (name, x, y, a = 0, scale = 1) =>
    `<use href="#${prefix}${name}" transform="translate(${x} ${y}) rotate(${a}) scale(${scale})"/>`;
  const paint = (name) => `url(#${prefix}${name})`;
  define('herb', herb);
  if (id === 'fish') define('lemon', lemon);
  const products = departments[id](put, define);
  return `<svg class="counter-art" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 160 72" preserveAspectRatio="none" aria-hidden="true" focusable="false" stroke-linejoin="round" stroke-linecap="round">
    <defs>
      ${definitions.join('')}
      ${vertical(prefix + 'steel', [[0, '#f6ffff'], [19, '#c0d8dd'], [62, '#738e9a'], [83, '#aac2c6'], [100, '#627b87']])}
      ${vertical(prefix + 'back', [[0, '#153948'], [20, '#689baa'], [48, '#c8e8ee'], [100, '#567986']])}
      ${vertical(prefix + 'glass', [[0, '#deffff68'], [12, '#aaf1ff20'], [32, '#fbffff00'], [75, '#b7f4ff06'], [93, '#cefaff54'], [100, '#70bbda88']])}
    </defs>
    ${rect(0, 0, 160, 72, '#162d38')}
    ${rect(0, 0, 160, 5, paint('steel'))}
    ${rect(0, 5, 160, 47, paint('back'))}
    ${rect(0, 6, 160, 3.5, '#86daed')}
    ${rect(0, 6, 160, 2, '#faffff')}
    ${trays(id === 'fish')}${products}${priceCards()}
    ${rect(0, 5, 160, 45, paint('glass'))}
    <g class="counter-glint">
      ${path('M28 6H49Q27 29 18 50H3Q12 25 28 6M55 6H60Q40 28 31 50H26Q34 28 55 6M128 6H140Q119 28 113 50H102Q110 25 128 6', '#ffffff36')}
    </g>
    ${stroke('M0 19Q80 13 160 19M0 47H160', '#f4ffff66', 1.3)}
    ${path('M0 5H3Q0 26 3 50H0ZM160 5H157Q160 26 157 50H160Z', '#d2f6ff99')}
    ${rect(0, 50, 160, 6, paint('steel'))}
    ${rect(0, 57, 160, 12, paint('steel'))}
    ${rect(5, 59, 150, 8, '#354b55', 1.6)}
    ${stroke('M7 61H153M7 64H153', '#132734', 1.5)}
    ${stroke('M7 62H153M7 65H153', '#76929c', .7)}
    ${path('M29 59H32V67H29ZM79 59H82V67H79ZM129 59H132V67H129Z', '#6b858b')}
  </svg>`;
}
