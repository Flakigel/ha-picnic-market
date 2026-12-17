// Merchandise is drawn from the front with a view onto each sloping shelf.
// Use a private set of paint servers and reusable shapes per cabinet.
const box = (x, y, w, h, radius, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${radius}" fill="${fill}"/>`;
const oval = (cx, cy, rx, ry, fill) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}"/>`;
const path = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
const stroke = (d, color, w = 1.5) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}"/>`;
const row = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('');
const white = '#fffdf1', brass = '#ffc767', oak = '#9b5128', shade = '#301e2359';

function cabinet(id, size, draw) {
  const prefix = 'pm-display-' + id + '-';
  const defs = [];
  const paint = (key, stops, horizontal = false) => {
    const name = prefix + key;
    defs.push(`<linearGradient id="${name}" ${horizontal ? '' : 'x2="0" y2="1"'}>` +
      stops.map((s, i) => `<stop offset="${i / (stops.length - 1)}" stop-color="${s}"/>`).join('') +
      '</linearGradient>');
    return `url(#${name})`;
  };
  const stock = (key, svg) => {
    const name = prefix + key;
    defs.push(`<g id="${name}">${svg}</g>`);
    return (x, y, angle = 0, scale = 1) =>
      `<use href="#${name}" transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})"/>`;
  };
  const body = draw({ paint, stock });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 ${size}" preserveAspectRatio="none" aria-hidden="true" focusable="false" stroke-linejoin="round" stroke-linecap="round"><defs>${defs.join('')}</defs>${body}</svg>`;
}

function woodenStand({ paint, stock }, goods) {
  const wood = paint('pine', ['#fff0ab', '#e6a054', '#ca7736', '#9d4c25']);
  const post = paint('post', ['#9a552b', '#f4b863', '#d0803d', '#864425'], true);
  const pin = stock('pin', oval(0, 0, 1.4, 1.5, '#713c22') + oval(-.4, -.5, .8, .8, '#d6a071'));
  return [
    box(6, 90, 108, 22, 4, '#63371f'), box(12, 93, 96, 15, 2, '#41281f'),
    path('M1 88 11 8Q12 4 17 4H103Q108 4 109 8L119 88Z', oak),
    path('M3 86 13 8H107L117 86Z', '#543220'),
    box(12, 4, 96, 8, 3, wood),
    goods(wood),
    path('M0 86 11 8 16 8 8 86ZM120 86 109 8 104 8 112 86Z', post),
    stroke('M2 85 12 9M113 85 105 9', '#ffdb8d', 2),
    box(0, 84, 120, 23, 3, oak), box(0, 84, 120, 11, 2, wood),
    box(1, 96, 118, 10, 2, wood), stroke('M1 85H119', '#ffe8a6', 2),
    stroke('M18 90Q42 88 58 91M83 100H107M25 102H64', '#94451b55', 1),
    ...[1, 110].map((x) => box(x, 84, 9, 24, 2, post) + pin(x + 4, 89) + pin(x + 4, 102)),
    box(46, 91, 28, 8, 4, '#ffdc85'), box(46, 90, 28, 8, 4, '#64351e'),
  ].join('');
}

function produce(brush, vegetables) {
  const { paint, stock } = brush;
  const round = (name, light, base, dark, crown) => stock(name,
    oval(0, 3, 10, 10, shade) + oval(0, 0, 9.7, 9.5, paint(name + '-skin', [light, base, dark])) +
    stroke('M-6-2Q-5-5-3-5', '#fff9ddaa', 2.3) + crown);
  const leaf = path('M0-7Q-9-6-9-13Q-2-14 0-7', '#427c2e') + stroke('M0-7 2-12', '#654028', 1.8);
  const red = round('red', '#ff8560', '#f52c24', '#a61227', vegetables
    ? path('M0-6 4-11 3-7 8-6 2-5 0-1-2-5-7-6-3-7-4-11Z', '#255e31') : leaf);
  const pile = (art, cx, cy) => [[-13, -9], [2, -11], [14, -7], [-8, 0], [8, 1], [-17, 12], [15, 10], [0, 12]]
    .map(([x, y], i) => art(cx + x, cy + y, i % 2 ? 18 : -13, cy < 50 ? .89 : 1)).join('');
  let back, front;
  if (vegetables) {
    const broccoli = stock('broccoli', path('M-4 12-6 2H6L3 13Z', '#a8d457') +
      [[-6, -1], [6, -1], [0, 2], [0, -6]].map(([x, y]) =>
        oval(x, y, 5.8, 6, '#17603d') + oval(x - .5, y - 2, 5.4, 4.5, '#4d9d36') +
        oval(x - 2, y - 4, 2.6, 1.5, '#a3d842')).join(''));
    const cucumber = stock('cucumber', box(-6, -20, 12, 41, 6,
      paint('peel', ['#336f2b', '#96cd4c', '#348c39', '#0d5638'], true)) +
      stroke('M-2-16V8', '#c4e47c') + stroke('M2 3V16', '#71b143'));
    const carrot = stock('carrot', path('M-2-8-12-19-4-16-3-23 1-16 7-22 4-10Z', '#79b942') +
      path('M-6-9Q-6-14 5-12Q10-11 3 19Q1 27-1 20Z', paint('root', ['#ffb620', '#f67e0f', '#d94816'], true)) +
      stroke('M-3-8-1 4', '#ffde5b', 2) + stroke('M4-4H1M4 4H2M-2 10H0', '#cd4717'));
    back = pile(broccoli, 36, 27) + row(5, (i) => cucumber(69 + i * 8, 26 + i % 2 * 4, 13, .86));
    front = row(5, (i) => carrot(15 + i * 9, 65 + i % 2 * 4, -15 + 3 * i)) + pile(red, 85, 66);
  } else {
    const orange = round('orange', '#ffe161', '#ff9d14', '#df5c0b', oval(0, -7, 2, 1.2, '#9a7719'));
    const green = round('apple', '#ebf978', '#9dce32', '#538122', leaf);
    const banana = stock('banana', path('M-17-10Q-4 9 15-7Q12 9-4 8Q-15 7-17-10', '#d68811') +
      path('M-17-10Q-4 6 15-7Q10 5-3 5Q-14 5-17-10', '#ffdc2f') +
      stroke('M-15-6Q-5 6 11-3', '#fff994', 2) + stroke('M-17-11-16-8M15-8 14-7', '#806128', 2.4));
    back = pile(orange, 35, 27) + pile(green, 84, 27);
    front = pile(red, 34, 66) + row(5, i => banana(84 + (i % 2 ? 6 : -4), 55 + i * 6, 28 - 14 * i, 1.2));
  }
  return woodenStand(brush, (wood) => back + box(8, 43, 104, 7, 1, wood) + front + box(58, 8, 4, 77, 1, '#eab467'));
}

function bakery(brush) {
  const { stock, paint } = brush;
  const crust = paint('crust', ['#ad4e18', '#ffcd69', '#e18a28', '#ab471b'], true);
  const baked = paint('baked', ['#ffda78', '#ef932f', '#9c3619']);
  const baguette = stock('baguette', box(-7, 0, 15, 51, 7.5, crust) +
    row(4, i => stroke(`M-4 ${10 + 9 * i}l7-4`, '#aa521c', 3.8) + stroke(`M-4 ${9 + 9 * i}l7-4`, '#ffeba6', 2.7)));
  const loaf = stock('loaf', oval(0, 2, 17, 12, '#7b3218') + oval(0, 0, 17, 12, baked) +
    row(3, i => stroke(`M${-10 + i * 8} -3q5-8 10-5`, '#fff3b7', 2.8)));
  const roll = stock('roll', oval(0, 1, 11, 10, '#904422') + oval(0, 0, 11, 10, baked) +
    stroke('M-6-4Q0 3 6-5M-4 4Q0-3 3-7', '#fff2b5', 2.3));
  return woodenStand(brush, (wood) =>
    row(4, i => baguette(16 + i * 14, 3 + i % 2 * 5, -12 + i * 6)) +
    loaf(82, 16, -14) + loaf(91, 32, -19) + loaf(72, 39, 9, .88) +
    box(8, 43, 104, 8, 1, wood) + box(58, 11, 5, 33, 1, wood) +
    path('M11 52H109L113 85H7Z', '#f8dbac') +
    row(5, i => roll(19 + i * 20, 60, 16 * i, .95)) +
    row(4, i => roll(24 + i * 24, 76, -24 * i, 1.15)));
}

function steel({ paint }) {
  return paint('steel', ['#62848f', '#c4e3e5', '#fcfff9', '#accad0', '#567e90'], true);
}

function milkCase({ stock, paint }) {
  const carton = (key, color) => stock(key, box(-9, -31, 18, 31, 1, white) +
    path('M-9-31-5-38H7L9-31Z', color) + path('M5-31 7-38 9-31V0H5Z', '#6190a8') +
    path('M-9-6Q-3-10 5-6V0H-9Z', color) + box(-5, -40, 12, 2, 1, white) +
    path('M-2-26Q-11-14-2-13Q7-14-2-26Z', color) + oval(-3, -17, 1, 1.5, '#fff8'));
  const blue = carton('milk', '#288cc9'), green = carton('organic', '#42a06a');
  const yoghurt = (key, color) => stock(key,
    path('M-11-18H11L8 0H-8Z', '#c5d9de') + path('M-11-18H7L5 0H-8Z', white) +
    oval(0, -18, 12, 3, color) + box(-12, -18, 24, 3, 1, color) +
    oval(-1, -8, 4, 4, color) + path('M-1-11Q-1-16 5-14Q4-10-1-11Z', '#539338'));
  const berry = yoghurt('berry', '#eb4264'), mango = yoghurt('mango', '#ffad1b');
  const egg = stock('egg', path('M0-15C-9-15-12 5 0 5S9-15 0-15Z', paint('shell', ['#fff3d4', '#edaa59', '#bf6832'], true)));
  const tray = stock('tray', box(-21, -22, 42, 18, 4, '#a79c76') +
    row(3, i => egg(-14 + 14 * i, -14, 0, .9)) + row(3, i => egg(-14 + 14 * i, -5)) +
    path('M-22-9H22L19 0H-19Z', '#d2c49b') + stroke('M-21-9H21', '#fff0c7', 2) +
    stroke('M-9-6-8-2M9-6 8-2', '#918769', 3));
  return [
    ...[21, 42, 74, 95].map((x, i) => (i < 2 ? blue : green)(x, 59)),
    row(4, i => (i % 2 ? berry : mango)(23 + i * 24, 84)),
    row(4, i => (i % 2 ? mango : berry)(23 + i * 24, 101)),
    tray(34, 143), tray(86, 143),
  ].join('');
}

function bottles({ stock, paint }) {
  const bottle = (name, liquid, label, cap) => stock(name,
    path('M-4-36H4V-28Q4-26 8-22V-3Q8 0 5 0H-5Q-8 0-8-3V-22Q-4-26-4-28Z',
      paint(name + '-glass', liquid, true)) +
    box(-4.5, -38, 9, 4, 1, cap) + box(-8, -20, 16, 13, 1, label) +
    path('M3-20H8V-7H4Z', '#102f4638') + oval(-1, -14, 4, 4, cap) +
    stroke('M-2-32V-28L-5-23M-5-18V-9M-5-5V-3', '#ffffff96', 2));
  const juice = bottle('juice', ['#c86a10', '#ffcb35', '#f28212', '#b34715'], '#fff7b2', '#58a43c');
  const cola = bottle('cola', ['#2f1e25', '#86442d', '#432123', '#201920'], '#e63023', '#ffe8c7');
  const water = bottle('water', ['#408d9d', '#b9fdfe', '#52b9da', '#2d6898'], '#ecfeff', '#146aaa');
  const lime = bottle('lime', ['#176441', '#93cb44', '#349345', '#15683a'], '#f9da55', '#15766b');
  const pop = bottle('pop', ['#9d2533', '#ff7541', '#e32f32', '#b6172a'], '#fffaf0', '#ef4633');
  return [[juice, juice, juice, pop, pop], [lime, lime, cola, cola, cola], [water, water, water, lime, lime]]
    .map((shelf, j) => shelf.map((make, i) => make(22 + i * 19, 59 + 42 * j, 0, i < 2 && j === 1 ? .9 : 1)).join('')).join('');
}

function upright(brush, chilled) {
  const { paint } = brush, trim = steel(brush);
  const led = paint('led', ['#ffffff', '#c5f8ff', '#6fa6c3']);
  const inside = paint('well', chilled ? ['#6cabbf', '#164664'] : ['#638085', '#233b42']);
  const rail = paint('rail', ['#f9ffff', '#8caab2', '#527689']);
  const reflection = '<g class="display-glint">' +
    path('M11 45 32 19H48L11 83ZM11 96 53 24 11 109ZM68 140 109 71V96L81 140Z', '#ffffff26') +
    '</g>';
  return [
    box(3, 10, 114, 164, 5, '#243e49'),
    path('M0 13 9 2Q10 0 14 0H106Q110 0 111 2L120 13Z', '#cbe0dc'),
    stroke('M9 4H110M12 1H108', '#fff', 1.8),
    box(0, 9, 120, 159, 4, trim), box(6, 14, 108, 136, 2, '#183a49'),
    ...[17, 64, 106].map((y, i) => box(10, y, 100, i ? 40 : 45, 1, inside) + box(11, y, 98, 4, 1, led)),
    ...[59, 101, 143].map(y => path(`M9 ${y}l7-7h88l7 7Z`, '#65909d')),
    chilled ? milkCase(brush) : bottles(brush),
    ...[59, 101, 143].map(y => box(8, y, 104, 6, 1, rail) + box(22, y, 12, 5, 1, brass) + box(77, y, 14, 5, 1, white)),
    chilled ? reflection + box(56, 16, 7, 133, 1, trim) + box(51, 65, 4, 36, 2, '#365362') +
      box(65, 65, 4, 36, 2, '#365362') + stroke('M52 67V96M66 67V96', '#d9f9ff') : '',
    box(2, 9, 116, 9, 3, rail), box(7, 12, 106, 5, 2, led),
    box(7, 153, 106, 10, 3, '#415f69'),
    row(22, i => box(10 + i * 4.6, 154, 2, 8, 1, '#1e3342')),
  ].join('');
}

function chest(brush) {
  const { paint, stock } = brush, trim = steel(brush);
  const face = paint('face', ['#e9ffff', '#9fdcde', '#5397ae']);
  const glass = paint('glass', ['#17576c', '#9ddfe5', '#528a9e']);
  const packet = (id, fill, art) => stock(id,
    box(-17, -11, 34, 24, 2, '#163e54') + box(-17, -13, 34, 23, 2, fill) +
    path('M-16-12H16V-9H-16Z', '#fff6') + art + box(6, 4, 8, 4, 1, white));
  const pizza = packet('pizza', '#c84337', oval(0, -1, 12, 8, '#ffd967') +
    stroke('M-4-5h1M5-1h1M-5 2h1', '#d64b38', 4));
  const peas = packet('peas', '#409d63', oval(-3, 0, 9, 6, '#daed69') + oval(3, -3, 5, 4, '#abdb27'));
  const fish = packet('fish', '#267bbd', path('M-13-6-6-3Q3-10 12-1Q4 7-6 1L-13 5Z', '#e8ffff'));
  const ice = packet('ice', '#cc6193', oval(-6, -2, 7, 6, '#ffe2bc') + oval(3, -1, 6, 7, '#fff'));
  const snow = stock('crystal', row(3, i => `<g transform="rotate(${i * 60})">` +
    stroke('M0-7V7M-2-5 0-3 2-5M-2 5 0 3 2 5', white, 1.4) + '</g>'));
  const door = (x, goods) => [
    box(x, 6, 144, 36, 3, glass),
    ...goods.map((item, i) => item(x + 21 + i * 34, 21, i % 2 ? -7 : 6)),
    box(x, 7, 144, 34, 3, '#c6f7ff47'),
    `<g class="display-glint" transform="translate(${x} 7)">`,
    path('M7 32 27 0H52L32 32ZM39 32 59 0H64L44 32ZM99 32 119 0H131L111 32Z', '#fff6'), '</g>',
    box(x + 1, 6, 142, 3, 1, '#efffff'), box(x + 52, 33, 40, 6, 3, '#537285'),
    box(x + 53, 32, 38, 4, 2, white),
  ].join('');
  return [
    box(7, 42, 466, 30, 5, '#2b4d60'),
    path('M0 44 11 4Q12 0 17 0H463Q468 0 469 4L480 44Z', trim),
    path('M5 44 16 3H464L475 44Z', '#c3e6ee'),
    door(16, [pizza, pizza, pizza, peas]), door(168, [peas, peas, fish, fish]), door(320, [fish, ice, ice, ice]),
    box(0, 41, 480, 26, 4, face), box(0, 42, 480, 5, 2, '#f4ffff'),
    row(2, i => box(153 + 157 * i, 48, 4, 19, 1, trim)),
    ...[30, 240, 450].map(x => snow(x, 56)),
    ...[48, 371].map(x => box(x, 51, 61, 11, 2, '#447487') +
      row(11, i => box(x + 4 + 5.2 * i, 53, 2, 7, 1, '#204a61'))),
  ].join('');
}

export function displayArt(id) {
  switch (id) {
    case 'fruit': case 'veg': return cabinet(id, '120 112', brush => produce(brush, id === 'veg'));
    case 'bread': return cabinet(id, '120 112', bakery);
    case 'dairy': case 'drinks': return cabinet(id, '120 174', brush => upright(brush, id === 'dairy'));
    case 'frozen': return cabinet(id, '480 72', chest);
    default: return '';
  }
}
