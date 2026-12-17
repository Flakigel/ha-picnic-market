// Small, self-contained storage scenes. All products sit on a local baseline.
const p = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
const l = (d, stroke, w = 1) => `<path d="${d}" stroke="${stroke}" stroke-width="${w}" fill="none"/>`;
const b = (x, y, w, h, fill, r = 1) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const e = (x, y, rx, ry, fill) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}"/>`;
const g = (transform, parts) => `<g transform="${transform}">${parts.join('')}</g>`;
const at = (x, y, scale, ...parts) => g(`translate(${x} ${y}) scale(${scale})`, parts);
const white = '#fffcf1', dark = '#203849', shade = '#0b203452', light = '#ffffff88';
const red = '#df4c30', green = '#88b928', gold = '#ffb62e', blue = '#1881b6', teal = '#228b83';
const wood = 'url(#_oak)', metal = 'url(#_steel)', glass = 'url(#_glass)', ice = 'url(#_ice)';
const palettes = {
  steel: '#96aab7 #f9fcff #b7cad5 #8597a8 #edf8ff',
  glass: '#16223367 #ffffff82 #ffffff00 #05101c0a #01192d65',
  navy: '#102335 #315373 #1e405b #0c2136 #294967',
  brass: '#864426 #ffcf89 #f9a764 #974d24',
  oak: '#995634 #d9904c #f4bb75 #ce8145 #974a27',
  ice: '#598da9 #c7f7ff #edffff #97d8e5',
  inside: '#462c26 #895338 #633a26',
  glaze: '#124c57 #43b2a1 #128381 #074154',
  apple: '#ff8051 #f33c27 #9d1324',
  orange: '#ffdd56 #ff9a19 #dd5206',
  pear: '#edf683 #aecb2b #608925',
  grape: '#ad80c9 #673d93 #382350',
  shadow: '#15192378 #17273536 #18273800',
};

function jar(color, lid = gold, spice = false) {
  return [
    e(0, 0, 7, 1.6, shade),
    b(-6, -16, 12, 16, '#dae6dd', 3),
    b(-5.6, -14, 11.2, 13.5, color, 2.4),
    e(0, -13.6, 5.3, 1.15, light),
    spice ? p('M-3-11h1v1h-1zm5-1h1v1H2zM-2-3h1v1h-1zm4 0h1v1H2', '#45160677') : '',
    b(-5.5, -10.5, 11, 6, '#fff0c8', 1.4),
    spice ? p('M0-9.6l2 2-2 2-2-2Z', color) : e(0, -7.5, 2.5, 2.4, color),
    b(-6, -16, 12, 16, glass, 3), l('M-4-12v7', light),
    b(-5.6, -18.8, 11.2, 4, lid), b(-5.6, -18.8, 11.2, 4, glass),
    e(0, -18.7, 5.6, 1.25, spice ? '#fac989' : '#ffebbd'),
  ].join('');
}

function bottle(color) {
  return [
    e(0, 0, 5.5, 1.3, shade),
    p('M-2-23H2V-17C2-14 5-15 5-10V-2Q5 1 0 0Q-5 1-5-2V-10C-5-15-2-14-2-17Z', color),
    b(-5, -11, 10, 7, '#fff2c9'), e(0, -7.5, 2.6, 2.5, color), b(-5, -14, 10, 14, glass, 3),
    l('M-1-20v4l-2 3v7', light, 1.2), b(-2.6, -24, 5.2, 3, gold),
  ].join('');
}

function box(color, milk = false) {
  return [
    p(milk ? 'M0-15L3-20H11L14-16Z' : 'M0-17L4-19H14L10-17Z', white),
    b(0, milk ? -16 : -17, 10, milk ? 16 : 17, color, .3),
    p('M10 0V-17L14-19V-2Z', color), p('M10 0V-17L14-19V-2Z', shade),
    p('M0-10Q5-7 10-11V-4Q5-1 0-5Z', white), e(5, -7, 2.1, 2, color),
    milk ? b(2, -21, 10, 2.4, color) : l('M2-15H7', light, 1.5),
  ].join('');
}

const can = (color) => [
  b(-7, -15, 14, 15, metal, 1.6), b(-7, -13, 14, 11, color),
  e(0, -7, 4, 3.8, white), e(0, -7, 2.4, 2.2, color), b(-7, -15, 14, 15, glass),
  e(0, -15, 7, 1.6, '#f4f3df'), e(0, -15, 5.7, 1, '#9ba29f'),
].join('');

function fridge(night) {
  const panel = night ? 'url(#_navy)' : metal;
  const trim = night ? 'url(#_brass)' : metal;
  const side = night ? '#0c2032' : '#607688';
  const face = [
    b(2, 86, 69, 5, dark), b(0, 0, 74, 88, dark, 3), b(0, 0, 37, 64, panel, 2),
    b(2, 2, 34, 60, '#39677c', 2), b(4, 4, 32, 57, ice, 2),
    p('M4 5L10 10V56L4 61Z', '#558ba4'), p('M4 4H36V9H10Z', '#91bfd4'),
    b(9, 6, 26, 2, '#fff', 1), l('M6 9V56', '#e9ffff', 1.8),
    ...[22, 39, 55].map((y) => at(4, y, 1,
      p('M0 0L6-4H32V0Z', '#f0ffff'), b(0, 0, 32, 2, '#518ba2'), l('M0 0H32', '#c4faff', 1.5))),
    at(10, 21, .68, box(blue, true)), at(25, 21, .57, bottle('#26845d')), at(32, 21, .58, bottle(gold)),
    at(14, 38, .72, jar(red, red)), at(24, 38, .61, jar(blue)), at(32, 38, .51, jar(green)),
    e(14, 49, 5, 5, green), e(22, 49, 5, 4.7, red), e(30, 48, 5.8, 6, '#41a844'),
    b(5, 49, 31, 11, '#bdebf4a1', 1.7), l('M6 49H35M15 52H26', white, 1.7),
    b(37, 0, 37, 64, panel, 2), l('M39 1H72V61', light, .7),
    b(40, 13, 3.5, 42, shade), b(39, 12, 3.4, 42, trim, 1.5),
    b(47, 15, 21, 28, side, 2), b(48, 16, 19, 26, '#122630', 1.5),
    b(50, 23, 15, 17, 'url(#_navy)'), p('M50 40L53 37H63L65 40Z', metal),
    b(55, 22, 5, 3, side), l('M52 19H57M61 19H63', '#63eeff', 1.8),
    p('M44 47L73 33V42L44 56Z', '#ffffff12'),
    b(0, 66, 74, 22, panel, 2), b(8, 69, 58, 4, shade, 2), b(7, 68, 58, 3, trim, 1.4),
    l('M3 86H71', '#000e2150'),
  ];
  return [
    e(78, 96, 73, 15, 'url(#_shadow)'),
    p('M42 13L62 4H134L114 16Z', panel),
    p('M114 16L134 4V88L114 103Z', side), l('M115 80L134 67', dark, 2),
    g('matrix(1 .045 0 1 40 12)', face),
    g('matrix(1 -.38 0 1 13 22)', [
      b(-3, 0, 31, 65, panel, 2), b(0, 1, 26, 62, '#d4edf2', 1.7),
      b(2, 3, 22, 57, ice, 1.5), l('M4 4V58', white, 1.4),
      at(9, 27, .73, bottle(red)), at(18, 27, .79, bottle('#679433')),
      at(9, 55, .82, bottle('#f09b16')), at(18, 55, .81, bottle('#187c66')),
      ...[21, 49].map(y => at(1, y, 1, b(0, 0, 25, 9, '#b9e8f4bc', 2), l('M0 0H25', white, 2), b(0, 8, 25, 2, '#5599b0'))),
      b(-5, 10, 2.5, 44, trim),
    ]),
  ].join('');
}

function pantry(open) {
  const board = (y) => at(0, y, 1, p('M0 0L10-5H104L94 0Z', '#fbc17e'), p('M94 0L104-5V-1L94 4Z', '#93502a'),
    b(0, 0, 94, 4, wood), l('M1 0H93', '#ffe1a3'), b(4, 4, 86, 1.7, '#22100431'));
  const post = (x) => at(x, 0, 1, b(0, 0, 5, 91, dark), b(1, 0, 1, 89, '#748799'),
    ...[6, 16, 34, 43, 61, 70, 85].map(y => b(3, y, 1, 2, '#071d2c')));
  const door = [
    b(0, 0, 22, 86, wood, 1.6), b(3, 4, 16, 78, '#8e4828', 1.6), b(4, 6, 14, 75, '#d18b52', 1.3),
    l('M5 80V7H17M9 10V59', '#ffcf8780', 1.2), b(16, 35, 3, 19, 'url(#_brass)'),
  ];
  return [
    e(80, 97, 77, 14, 'url(#_shadow)'),
    g('matrix(1 .04 0 1 30 9)', [
      ...(open ? [at(10, -5, .99, post(0), post(90)), l('M12 5L100 82M100 5L12 82', '#486078', 2)]
        : [b(0, 0, 96, 89, 'url(#_inside)'), p('M94 0L104-5V83L94 89Z', '#804124')]),
      ...[0, 27, 55, 83].map(board),
      at(13, 26, .96, jar(red)), at(27, 26, 1.06, jar('#8ea62c', red)),
      at(40, 26, .9, jar('#dfa029', teal)), at(48, 26, 1.05, box(teal)),
      at(61, 26, .98, box(gold)), at(76, 26, .87, bottle('#237c54')), at(85, 26, .9, bottle('#e79a28')),
      at(6, 54, 1.12, box(red)), at(19, 54, 1, box(blue)),
      ...[red, green, red].map((color, i) => at(39 + i * 14, 54, .96, can(color))),
      at(81, 54, 1.1, jar('#fda128', red)),
      ...[teal, teal, '#964124', '#a9621d'].map((color, i) => at(11 + i * 11, 82, .97, bottle(color))),
      at(49, 82, 1.15, box('#eb8c1f')), at(73, 82, .95, jar(red)), at(85, 82, .95, jar(teal)),
      ...(open ? [post(0), post(90)] : [
        g('matrix(-1 .47 0 1 1 2)', door), g('matrix(1 .35 0 1 93 2)', door),
      ]),
    ]),
  ].join('');
}

function spices() {
  const colors = ['#d5411d', '#fcac13', '#738830', '#73492c', '#cc572f', '#517428', '#ffc649'];
  return [
    e(78, 96, 74, 14, 'url(#_shadow)'),
    g('matrix(1 .055 0 1 17 10)', [
      p('M114 81L133 67V-4L121 1V29L114 34Z', '#784023'),
      p('M-3 31L9 25V41H-3Z', '#b5733d'),
      b(9, 0, 115, 50, wood, 3), b(12, 4, 109, 40, '#864324'),
      ...[0, 1].map(i => at(9 - i * 9, 38 + i * 35, 1,
        p('M0 0L10-6H124L114 0Z', '#ffc87c'),
        ...colors.map((_, j) => at(9 + j * 16, -2, 1, g('scale(1.27 1.52)',
          [jar(colors[(j + i * 3) % 7], wood, true)]))),
        b(-1, -3, 117, 10, wood, 2), l('M1-2H113', '#ffecb5', 1.5),
        e(4, 2, 1.5, 1.5, dark), e(110, 2, 1.5, 1.5, dark))),
      b(-3, 31, 5, 50, '#99502a'), b(113, 32, 5, 50, '#9d4c22'),
    ]),
  ].join('');
}

function fruit() {
  return [
    e(80, 99, 78, 12, 'url(#_shadow)'),
    p('M7 79L26 67H152L134 91H7Z', '#f9c177'),
    p('M7 79L134 85 152 67V79L134 97 7 91Z', wood),
    l('M12 80L133 86 149 70', '#ffe8af', 1.6), l('M16 74L138 80', '#cc813e'),
    e(79, 80, 58, 9, 'url(#_shadow)'), b(57, 78, 46, 7, 'url(#_glaze)', 3),
    e(79, 52, 50, 11, '#0f4e56'),
    p('M36 17C35 41 58 47 91 32C74 63 26 58 31 16Z', '#eb8b08'),
    p('M36 9Q56 37 86 21C71 45 38 41 31 11Z', '#ffcf27'),
    l('M39 18Q51 32 73 27', '#fff189', 3), l('M31 15L29 9', '#673e23', 4),
    p('M94 21C91 33 69 47 96 53C131 57 112 32 108 22Q101 9 94 21Z', 'url(#_pear)'),
    l('M101 18Q100 12 104 8', '#7b471e', 2.8), p('M104 12Q118 15 122 5Q107 3 104 12', '#429333'),
    e(52, 48, 17, 16, 'url(#_orange)'), l('M41 44Q43 39 48 38', '#fff1aa', 2.7),
    p('M78 34C53 24 56 66 77 63C101 69 106 23 78 34Z', 'url(#_apple)'),
    l('M78 35L75 26', '#663b22', 2.6), p('M77 31Q92 34 96 23Q82 20 77 31', '#4b9930'),
    l('M65 45Q65 40 70 39', '#ffbb9b', 3),
    p('M29 52Q79 67 129 52Q119 87 79 83T29 52Z', 'url(#_glaze)'),
    l('M29 52Q79 67 129 52', '#fff3cb', 3), l('M34 60Q79 73 124 60', '#f7be5b', 1.8),
    l('M44 67L51 72', light, 3),
    ...[[115,36],[106,43],[119,46],[99,50],[111,54],[123,55],[105,62],[117,65],[110,72]].map(([x,y]) =>
      e(x, y, 6, 6, 'url(#_grape)') + e(x-2, y-2, 1.6, 1, light)),
    p('M117 37Q120 21 135 28Q131 39 117 37', '#45973c'),
  ].join('');
}

function freezer() {
  return [
    e(82, 96, 75, 15, 'url(#_shadow)'),
    g('matrix(1 .055 0 1 15 4)', [
      b(6, 83, 91, 9, dark), b(22, 0, 104, 35, metal, 4),
      b(26, 3, 96, 29, '#6d96a9', 3), b(29, 6, 90, 25, ice, 3), b(50, 25, 50, 3, white),
      p('M0 49L22 30H126L103 49Z', white), p('M6 48L24 33H117L99 48Z', '#226586'),
      at(20, 51, 1.1, box(blue)), at(37, 51, 1, box(teal)), at(52, 51, .85, box(gold)),
      at(71, 50, 1.1, box(red)), at(88, 49, .85, box('#53afdf')),
      l('M9 46H101M11 42H107M21 43V49M37 43V49M53 43V49M70 43V49M85 43V49', '#d2f6ff', 1.4),
      p('M103 49L126 30V69L103 88Z', '#7693a5'), b(0, 48, 104, 41, metal, 2),
      b(1, 50, 102, 38, '#eaf7fbaf', 2), b(33, 48, 36, 6, dark, 2), b(36, 48, 30, 2, metal),
      b(78, 75, 21, 9, dark, 2), e(83, 79, 2, 2, '#60ee94'), l('M89 79H95', '#84dcff', 2),
      ...[0, 60, 120].map(a => g(`translate(51 70) rotate(${a})`, [
        l('M0-12V12M-4-10L0-6 4-10M-4 10L0 6 4 10', blue, 2.5)])),
      ...[0,1,2,3].map(i => l(`M110 ${69+i*3}l10-8`, dark, 1.3)),
    ]),
  ].join('');
}

const scenes = {
  fridge: () => fridge(false), secondary: () => fridge(true), rack: () => pantry(true),
  shelf: () => pantry(false), spices, fruit, freezer,
};
let instance = 0;
export function storageArt(kind) {
  const draw = Object.prototype.hasOwnProperty.call(scenes, kind) ? scenes[kind] : scenes.shelf;
  const body = draw();
  const prefix = 'stock-art-' + (++instance) + '-';
  const gradients = Object.entries(palettes).filter(([key]) => body.includes('#_' + key + ')')).map(([key, colors]) => {
    const radial = ['shadow', 'apple', 'pear', 'grape', 'orange'].includes(key);
    const tag = radial ? 'radialGradient' : 'linearGradient';
    const direction = radial ? (key === 'shadow' ? '' : 'cx="30%" cy="24%" r="80%"')
      : ['ice', 'inside'].includes(key) ? 'x2="0" y2="1"' : '';
    const stops = colors.split(' ').map((color, i, all) =>
      `<stop offset="${i / (all.length - 1)}" stop-color="${color}"/>`).join('');
    return `<${tag} id="${prefix + key}" ${direction}>${stops}</${tag}>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 112" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round"><defs>${gradients}</defs>${body.replaceAll('#_', '#' + prefix)}</svg>`;
}
