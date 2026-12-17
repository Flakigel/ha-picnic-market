// Self-contained product miniatures. The name only selects an illustration and is never part of its markup.
const p = (d, fill, stroke = 'none', w = 1.2) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
const l = (d, color, width = 2) => p(d, 'none', color, width);
const e = (cx, cy, rx, ry, fill) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}"/>`;
const c = (x, y, r, color) => e(x, y, r, r, color);
const r = (x, y, w, h, rad, color) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rad}" fill="${color}"/>`;
const g = (transform, art) => `<g transform="${transform}">${art}</g>`;
const at = (x, y, angle, scale, art) => g(`translate(${x} ${y}) rotate(${angle}) scale(${scale})`, art);
const white = '#fffefa', cream = '#fff4cc', gold = '#ffbf23', amber = '#e98119', scarlet = '#ec392e', wine = '#a21b32';
const pine = '#145339', green = '#259449', lime = '#8bc844', blue = '#287ecc', navy = '#144c81', ice = '#c9e6f4';
const leaves = p('M0 0Q-10 1-12-9Q-3-10 0 0', green) + p('M0 0Q1-12 13-9Q10 1 0 0',lime) + l('M-8-6L0 0 9-7',pine,1);
const tomato = e(0,0,14,13,wine)+e(-1,-1,13,12,scarlet)+e(-4,-2,9,10,'#ff5533')+
  p('M0-10L7-13 5-9 11-7 3-7 0-3-2-7-10-6-5-10-6-13Z',pine)+l('M-10-1Q-9-5-6-5','#ffc3a0',2.4);
const egg = p('M0-12C-8-12-16 12 0 12S8-12 0-12','#ce7735','#a96133')+e(-1.5,-1,7.5,10.5,'#f3b974')+e(-4,-5,2,3.5,cream);
const salami = c(0,0,12.5,'#7c1d21')+c(0,0,11.5,'#ffd3ab')+c(0,0,10,'#cf4540')+
  [[-5,-4,2],[4,-6,1.4],[2,2,2.4],[-5,4,1.6],[6,5,1.3],[0,-3,1]].map(([x,y,a])=>c(x,y,a,cream)).join('');
const bean = e(0,0,8.5,5.8,'#41211c')+e(-1,-1,7.5,4.7,'#8e4d2a')+l('M-7 0Q-1-3 1 0T7 0','#e4a866',1.7);
const cap = (color, shine, w=19) => r(32-w/2,4,w,8,2,color)+e(32,4.6,w/2,1.6,shine)+
  l('M27 7V10M30 7V10M33 7V10',shine,1.3);
const sauce = (mustard) => {
  const dark = mustard ? '#ba6011' : '#9d1c2b';
  const base = mustard ? gold : '#e73227';
  const trim = mustard ? navy : pine;
  return [
    p('M25 14H39V19Q39 21 45 26Q49 30 48 36L47 53Q47 59 32 59T17 53L16 36Q15 30 19 26Q25 21 25 19Z',dark,dark),
    p('M25 15H35Q35 21 40 27Q44 32 41 53Q40 58 26 57Q18 57 18 52L17 34Q17 29 22 25Q27 21 25 15',base),
    l('M27 20Q27 24 22 27L20 31',mustard?'#ffeb8f':'#ff9678',2.6),
    p('M24 12Q24 9 27 9L29 3H35L37 9Q41 9 40 12V16H24Z',trim),
    l('M26 11H37M30 5L30 8',mustard?'#68b8d7':'#6dc989',1.6),
    p('M18 33L24 32Q32 26 40 32L46 33L44 46Q32 57 20 46Z',white,trim,1.8),
    mustard ? (p('M23 39L32 32 41 39 32 48Z',gold)+l('M27 41L32 35 37 41',navy,2.8)) : at(32,40,0,.59,tomato),
    l('M22 53L25 54',mustard?'#fff092':'#ff8065',2.6),
  ].join('');
};
const tub = (top, side, badge, picture) => [
  p('M8 20H56L53 49Q52 55 31 56T11 49Z',side,'#6a8fa1'),
  p('M9 23L45 22 43 53Q13 56 12 48Z',white),
  p('M10 31Q25 40 54 32L53 47Q35 56 11 47Z',badge),
  p('M47 24H55L53 48 45 51Z','#08355226'),
  e(32,23,26,8,side), r(6,17,52,6,2,side), e(32,17,26,8,top),
  e(32,17,22,6,white), e(32,17,18,4,top),l('M14 17Q18 14 26 14',white,1.6),
  e(30,40,12,10,white),picture,
].join('');

// Reuse the fruit and vegetable shapes at label scale on jars, tins and juice.
const apple = [
  p('M0-12C-14-23-24-9-18 6Q-10 23 0 17Q12 23 18 5C25-11 13-21 0-12Z',wine,'#8e2427'),
  p('M0-12C-12-21-22-9-17 5Q-11 19 0 14Q12 16 15 0Q17-17 0-12Z',scarlet),
  p('M0-11Q-2-26 16-23Q13-13 0-11Z',lime,pine),
  l('M0-10Q-1-18-6-21','#643120',3),l('M-13-3Q-12-9-7-10','#ffb695',3.3),
].join('');
const spice = (powder, lid, art) => [
  r(15,9,34,50,8,'#7494a1'),r(16,10,32,47,7,'#e1f3f5'),
  r(18,18,28,37,5,powder),e(32,19,14,2.4,powder),e(32,19,14,2.4,'#ffffff3b'),
  p('M38 16H46V50Q46 56 37 55Z','#220e1235'),
  ...[[24,22],[29,24],[37,21],[42,23],[26,50],[34,52],[41,49]].map(([x,y])=>c(x,y,1.3,'#2f1e1659')),
  r(15,7,34,10,2.5,lid),e(32,7,17,3,lid),e(32,6.6,15,2,'#ffffff47'),
  l('M20 11V14M24 11V14M28 11V14M32 11V14M36 11V14M40 11V14M44 11V14','#fff5',1.8),
  p('M17 25Q32 29 47 25V45Q32 49 17 45Z',cream),c(32,36,11,lid),c(32,36,9.5,white),
  art,l('M19 18V23M20 47V51','#ffffffbf',2.4),
].join('');
const mound = (color) => p('M23 41L30 31Q32 28 34 31L41 41Z',color,'#9f5a1a')+
  l('M28 38L32 32',cream,2.5)+c(35,38,1.5,'#8b411e');
const chili = p('M25 42Q32 39 33 32Q39 28 40 34Q38 41 25 42Z',scarlet,wine)+
  l('M35 32Q36 28 40 29',pine,2.6)+l('M30 40L35 36','#ffad75',1.5);
const tin = (label, art) => [
  p('M10 13H54V52C54 61 10 61 10 52Z','#7c9daa','#526b79'),
  p('M11 14H53V51C53 58 11 58 11 51Z',label),
  p('M11 23Q32 29 53 23V45Q32 51 11 45Z',cream),
  p('M42 13H53V54L42 57Z','#17243847'),l('M15 19V48','#ffffff78',3),
  l('M11 51C11 58 53 58 53 51','#eafaff',2.3),c(32,36,14,white),art,
  e(32,13,23,6.8,'#526978'),e(32,12,23,6.5,'#e4f0ef'),e(32,12,20,5,'#879fa8'),
  e(32,12.5,18,3.8,'#bfd0d3'),e(36,12,6,2.7,'#617986'),e(36,11,6,2.3,white),e(36,11,3,1.3,'#809898'),
].join('');
const corn = g('rotate(22 32 36)',[
  r(26,24,12,23,6,amber),
  ...[28,32,36,40].map(y=>c(29.5,y,2.3,'#ffe878')+c(34.5,y,2.2,gold)),
  p('M32 49Q22 45 21 32Q32 37 32 49Z',green)+p('M31 49Q29 37 43 31Q44 43 31 49Z',lime,pine),
].join(''));
const beans = [[26,31,-36],[38,34,43],[29,42,18]].map(([x,y,a])=>at(x,y,a,.9,
  p('M-7 0C-7-8 7-8 7 0Q7 7 0 3Q-6 7-7 0Z','#bd4131','#80202b')+l('M-4-1Q-3-4 1-3','#ff9e7d'))).join('');
const drink = (juice) => [
  p('M24 10H40V17C40 22 48 22 48 32V54C48 62 16 62 16 54V32C16 22 24 22 24 17Z',juice?'#d57f1e':'#4186b3',juice?'#9e521c':navy),
  p('M25 11H37V18C37 23 43 24 43 31V55Q20 59 18 53V31C18 23 25 23 25 18Z',juice?'#ffc039':'#7ddcff'),
  cap(juice?pine:blue,juice?lime:ice),l('M26 17Q26 21 21 26M21 51V54','#ffffffaf',2.8),
  p('M17 29Q32 33 47 29V49Q32 53 17 49Z',juice?cream:white),
  juice ? at(32,40,0,.54,apple) : [
    p('M17 42Q24 35 33 40Q41 44 47 37V48Q32 52 17 48Z',blue),
    l('M18 45Q27 40 34 44T46 43','#6bd5f7',2),c(29,35,3.2,'#4fc4f2'),c(37,36,1.7,blue),
    c(35,24,2.1,white),c(40,28,1.3,white),c(30,20,1.2,white),
  ].join(''),
].join('');

// Prefer an explicit package or spice name over the fresh pepper and tomato.
const prepared = [
  [/\b(?:paprika[ ,()-]*(?:pulver|edelsuss|edelsuess|rosenscharf|gerauchert|gemahlen)|geraucherte paprika|smoked paprika|paprika powder)\b/,
    spice('#df4922',scarlet,mound(scarlet))],
  [/\b(?:dosentomaten|tomaten(?:stucke|[ ,()-]+(?:(?:aus der|in der|in) )?(?:dose|konserve|stuckig|gehackt|geschalt))|(?:dose|konserve|stuckige|gehackte|geschalte) tomaten|canned tomatoes)\b/,
    tin(scarlet,at(32,36,0,.92,tomato))],
];

const products = [
  [/ketchup|catsup/, sauce(false)],
  [/senf|mustard/, sauce(true)],
  [/frischk(?:ä|ae)se|cream cheese|quark|cottage cheese/, at(0,10,0,1,g('scale(1 .82)',tub('#7fc877','#348464',green,at(30,43,0,.75,leaves))))],
  [/gouda|emmental|cheddar|k(?:ä|ae)se|cheese/, [
    p('M5 31L36 12Q50 11 59 24V47Q57 54 5 56Z','#c96514','#9c5013'),
    p('M5 30L58 23V45Q45 50 5 52Z',gold),
    p('M5 30L36 11Q43 10 46 14Q46 18 52 16Q57 19 59 23Z','#ffe470','#de8b14'),
    ...[[14,36,3,3],[29,43,5,4],[42,32,4,4],[52,40,3,3],[37,19,5,3],[23,25,3,1.5]].map(([x,y,w,h])=>
      e(x,y+1,w,h,'#ffef9d')+e(x,y,w,h,'#d76f13')+e(x+.8,y+1,w-.9,h-.9,'#ed9217')),
    l('M7 31L56 24',cream,1.7),
  ].join('')],
  [/salami|pepperoni|wurst|sausage/, [
    p('M17 33L8 16 15 15 13 8 24 17Z',wine),l('M11 17L21 10',cream,3),
    p('M9 30Q4 14 23 10Q38 16 50 29L36 48Q24 44 9 30Z','#852430','#621b22'),
    p('M8 25Q7 15 23 10Q36 15 50 29L43 39Q27 33 8 25Z','#c13835'),
    l('M12 20Q14 15 21 14M15 28Q23 19 32 16M23 32Q32 23 37 21','#ed8e66',2.5),
    at(42,38,12,1.22,salami),at(27,46,15,1,salami),at(46,49,10,.88,salami),
  ].join('')],
  [/jogh?urt|yogh?urt|skyr/, [
    p('M11 16H53L47 52Q46 58 31 58T17 52Z','#c5cce4','#736397'),
    p('M12 16H42L38 55Q19 57 18 51Z',white),
    p('M14 26Q33 34 51 24L48 46Q33 54 17 45Z','#ce3374'),
    p('M43 28L51 24 48 46 39 50Z','#932263'),e(32,17,23,7,'#86356e'),e(32,14,24,7,'#fa78a0'),
    e(32,14,19,5,'#fff0f2'),p('M48 13L60 17 52 21 44 17Z','#ea5289'),
    e(31,37,11,11,white),p('M31 34C17 24 26 46 31 46S45 24 31 34',scarlet),
    at(31,34,6,.58,leaves),l('M28 37V38M32 40V41M34 36V37',cream,1.4),
  ].join('')],
  [/butter(?!milch|milk)/, [
    p('M3 32L22 19 59 24 61 48 42 57 4 52Z','#b28b42','#99722c'),
    p('M4 33L22 20 59 24 42 36Z','#fff2bc'),p('M4 33L42 36V55L4 51Z','#ffcb40'),
    p('M42 36L59 24 60 47 42 55Z','#e7a639'),l('M5 33L42 36 58 24',white,2),
    p('M7 36L38 39V52L7 48Z',blue),p('M43 39L57 29 58 43 43 51Z',navy),
    l('M12 42L18 45 24 42 32 46',cream,3),p('M19 22L24 19 32 20 17 33 10 33Z',white),
    p('M23 24L35 15 53 17 43 26 43 32 23 30Z','#ffd653','#d79d1d'),
    p('M23 24L35 15 53 17 43 26Z','#fff29c'),p('M43 26L53 17V23L43 32Z','#eeb02a'),
  ].join('')],
  [/paprika|bell pepper|capsicum|sweet pepper/, [
    p('M26 22Q29 11 22 8Q28 3 31 7Q36 10 34 21Z',green,pine,2),
    p('M17 20Q22 12 31 19Q41 12 47 21Q59 23 53 45Q48 60 39 55Q33 63 24 55Q11 56 9 38Q7 21 17 20Z',wine,'#8b1724'),
    p('M19 50Q11 48 10 35Q10 19 21 21Q17 37 23 49Z','#ed3025'),
    p('M37 20Q46 14 51 24Q56 38 44 50Q40 52 39 41Z','#dc2c32'),
    p('M20 31Q20 19 31 20Q42 21 39 40Q38 58 30 56Q20 57 20 31Z','#fe462d'),
    l('M24 31Q25 25 29 25M15 33L16 28M44 23L47 26','#ffa088',3),
    p('M30 16L17 16 26 21 24 26 32 21 40 23 37 19 45 16Z',pine),
  ].join('')],
  [/gurke|cucumber|gherkin/, [
    g('rotate(36 32 32)',[
      r(18,2,24,57,12,pine),r(18,3,19,55,10,green),r(20,6,9,46,5,'#65b943'),
      l('M24 11L24 38','#b7df71',2.8),l('M34 9V48','#12673d',2.5),
      ...[11,22,33,44].map(y=>c(29,y,1.6,pine)+c(21,y+5,1.3,'#3a9538')),
    ].join('')),
    ...[[9,44],[22,49],[35,52]].map(([x,y])=>at(x+8,y,17,.8,
      e(0,2,14,10,pine)+e(0,-2,14,10,green)+e(0,-2,12,8.5,'#cef384')+e(0,-2,7,5,'#f5f6b6')+
      l('M-4-3L-2-2M3-5L2-3M1 0V2','#8fbc50'))),
  ].join('')],
  [/tomat/, at(39,26,14,1.42,tomato)+at(21,40,-14,1.25,tomato)+at(44,45,19,1,tomato)+
    l('M18 26Q31 26 38 11Q33 7 28 8M38 11Q43 9 49 12',pine,3.4)],
  [/schokolad|chocolate|schoko/, g('rotate(-10 32 32)',[
    r(15,5,35,52,3,'#512622'),
    ...[8,19,30].flatMap(y=>[18,33].map(x=>r(x,y,13,9,1.5,'#945036')+l(`M${x+2} ${y+6}v-4h8`,'#d58b58'))),
    p('M14 26L23 30 31 28 42 33 51 29V53H14Z',ice,'#7798b1'),
    p('M13 30L51 37V58H13Z','#702064'),p('M13 30L44 36V58H13Z','#a13281'),
    l('M16 35L41 40M17 54H41','#ffc251',1.5),l('M20 48L26 42 31 48 36 44',cream,3),
  ].join(''))],
  [/milch|milk|haferdrink|oat drink/, [
    p('M23 9H41V18Q41 20 46 25Q50 28 50 34V54Q50 60 32 60T14 54V34Q14 28 18 25Q23 20 23 18Z','#bdd9eb','#6e9eb9'),
    p('M24 10H36V18Q36 22 41 28V56Q18 59 16 53V33Q16 29 21 25Q24 21 24 18Z',white),
    cap(navy,'#54b1ff',22),p('M15 29Q32 33 49 29V50Q32 55 15 50Z',blue),
    p('M41 30L49 29V50L41 52Z',navy),l('M19 33V48','#66c8ff',2.6),
    p('M31 33Q24 41 24 44A7 6 0 0 0 38 44Q38 41 31 33Z',white),
    l('M27 43Q27 46 30 46','#89ceec'),l('M20 54L26 55',white,2.7),
  ].join('')],
  [/eier|\bei\b|\beggs?\b/, [
    p('M4 31L16 17 59 21 61 42 50 56 7 52Z','#5d887b','#356858'),
    ...[[20,21,0],[34,21,7],[49,23,7],[13,33,-7],[28,34,-8],[43,35,0]].map(([x,y,a])=>at(x,y,a,.92,egg)),
    p('M3 34L14 38 20 34 28 40 35 36 43 41 51 38 61 28 59 43 50 56 7 52Z','#93cabe','#507f73'),
    p('M51 38L61 28 59 43 50 56Z','#4d8177'),l('M10 39L13 48M24 42L26 51M40 43L41 52','#65a598',4),
    l('M12 39L14 46M26 42L27 48M42 44L43 49','#c6f2da',1.7),
  ].join('')],
  [/pizza/, [
    e(32,34,28,25,'#a74d16'),e(32,30,28,25,'#f2a640'),e(32,30,24,21,'#c93219'),e(32,30,22,19,'#ffcf59'),
    ...[[17,27],[27,18],[42,22],[44,37],[28,42],[30,30]].map(([x,y])=>c(x,y,5.2,'#b72a21')+c(x-1,y-1,4,scarlet)+c(x-2,y-2,1.3,'#ff9b59')),
    ...[[20,35],[35,14],[51,29],[34,39]].map(([x,y])=>at(x,y,-14,.38,leaves)),
    l('M10 19Q17 10 27 9M46 12L50 15','#ffe591',3),
  ].join('')],
  [/\beis\b|speiseeis|eiscreme|eiskrem|vanilleeis|schokoeis|ice[ -]?cream|gelato/, [
    p('M14 30L32 60 50 30Z','#da8530','#a8521a'),p('M14 30L32 60 39 30Z','#ffba55'),
    l('M19 38L29 32M23 45L40 34M28 52L40 44M24 33L41 44M20 38L37 50M27 50L34 55','#ad6725',1.8),
    c(44,23,11,'#62301e'),c(43,21,10,'#95502a'),c(20,25,11,'#d78927'),c(19,23,10,cream),
    p('M11 30Q17 35 23 30Q31 36 38 30Q43 34 52 28Q51 38 43 35Q41 44 38 35Q34 38 29 36Q21 39 20 34Q14 36 11 30Z','#f16389'),
    c(31,17,13,'#ed5f8c'),c(29,15,11,'#ff98ba'),l('M22 14L26 10M31 19L34 17M15 22L17 19',white,2.4),
    l('M37 9L35 11M29 24L26 22M45 19L48 21',cream,2.5),
  ].join('')],
  [/lachs|salmon/, [
    p('M5 38L26 12Q42 8 58 26L56 40Q43 51 24 57L7 48Z','#194b5b','#103943'),
    p('M6 38L25 13Q41 9 58 25L55 36Q45 48 24 53L8 45Z','#e3543e'),
    p('M6 38L24 12Q40 7 58 25Q47 31 25 46Z','#ff8861','#bd4532'),
    l('M19 20Q25 16 31 20L44 33M15 26Q22 23 28 27L37 37M10 33Q17 31 24 34L31 41M29 12L42 18 51 29M9 39L25 48 52 31','#ffdbc0',2.2),
    l('M31 53Q37 44 51 42M43 47L44 38M42 47H54M36 50L36 42M36 50L48 53',pine,2.4),
  ].join('')],
  [/spaghetti|spagetti|nudeln|pasta/, g('rotate(8 32 32)',[
    p('M18 5H46L44 58H20Z','#bf6414','#9a4f15'),
    ...Array.from({length:9},(_,i)=>l(`M${20+i*3} 6L${22+i*2.5} 57`,i%2?'#ee991c':'#ffce4d',2.8)),
    r(17,4,30,6,1,pine),r(19,53,26,6,1,pine),
    p('M18 23L45 22 44 43 19 44Z','#ac261a'),p('M19 23L39 22 38 43 20 44Z',scarlet),
    e(31,33,10,8,cream),at(31,36,0,.62,leaves),l('M22 13V20M23 46V50',cream,2),
  ].join(''))],
  [/(?:\b|langkorn|vollkorn|jasmin|natur|wild|sushi)reis\b|\brice\b|basmati|risotto/, [
    p('M13 5H51L49 13Q58 27 52 51L55 58H9L12 51Q6 27 15 13Z','#1b5083',navy),
    p('M15 8H43L41 13Q49 27 42 51L43 56H11L14 50Q10 22 17 14Z',blue),
    p('M14 16Q32 21 51 16L54 43Q38 51 11 45Z',ice),
    p('M15 16Q29 19 43 17L45 44Q31 48 12 44Z',white),
    ...[[20,34],[26,30],[33,27],[38,33],[44,31]].map(([x,y])=>at(x,y,-24,1,e(0,0,3.8,6,'#ffe5a7'))),
    p('M16 33H48Q46 45 32 45T16 33Z',navy),l('M18 35H46','#519dab'),
    l('M16 9H43M18 52H41','#7bcefa',2.3),at(38,28,12,.54,leaves),
  ].join('')],
  [/kaffee|coffee|espresso/, [
    p('M11 9L38 4 48 9 51 53 42 58 7 56Z','#46281c','#331e19'),
    p('M11 9L38 6 42 57 8 55Z','#90502d'),p('M11 14L39 12 41 47 8 47Z','#602d22'),
    p('M38 5L48 10 47 23 39 16Z','#c5844c'),l('M14 11L36 9M12 52H38','#f5bd6f'),
    e(25,30,12,13,cream),at(25,30,-48,1.06,bean),
    at(46,45,24,.94,bean),at(53,54,-38,1,bean),at(36,54,-16,.96,bean),
  ].join('')],
];

// Match whole words here, after named dishes and existing products such as curry ketchup.
const pantryGoods = [
  [/\b(?:salz|speisesalz|jodsalz|meersalz|steinsalz|tafelsalz|krautersalz|salt)\b/, spice('#ecfaff',blue,
    p('M24 40L29 32 34 39 37 35 40 41H24Z',ice,navy)+c(35,31,1.8,blue))],
  [/\b(?:pfeffer(?:korner)?|peppercorns?|black pepper)\b/, spice('#594738','#293946',
    [[28,34],[36,33],[33,40]].map(([x,y])=>c(x,y,3.8,'#3b2b26')+c(x-1,y-1,1.4,'#a78e74')).join(''))],
  [/\b(?:curry(?:pulver| powder)?|madrascurry)\b/, spice('#cf7718','#975320',mound(amber))],
  [/\b(?:kurkuma(?:pulver)?|turmeric)\b/, spice(gold,'#d46816',mound(gold))],
  [/\b(?:chill?i(?:pulver|flocken|schoten| powder| flakes)?|cayennepfeffer)\b(?![ -]+con carne)/, spice('#b42a1d',wine,chili)],
  [/\boregano\b(?![ ,()-]+frisch)/, spice('#789337',pine,at(32,41,-10,.68,leaves))],
  [/\bbasilikum\b(?![ ,()-]+frisch)|\bdried basil\b/, spice(green,'#396b21',at(32,40,20,.62,leaves)+at(31,35,-20,.46,leaves))],
  [/\b(?:dosen(?:zucker)?mais|zuckermais|mais|canned corn|sweetcorn)\b/, tin(green,corn)],
  [/^bohnen$|\b(?:dosenbohnen|dosenkidneybohnen|kidneybohnen|kidney beans|baked beans|canned beans|bohnen[ ,()-]+(?:(?:aus der|in der|in) )?(?:dose|konserve))\b|\b(?:dose|konserve)\s+(?:(?:rote|schwarze|weisse)\s+)?bohnen\b/, tin(wine,beans)],
  [/\b(?:[a-z]*(?:konfiture|marmelade)|fruchtaufstrich|jam|marmalade)\b/, [
    r(10,16,44,43,9,'#77404d'),r(12,16,40,41,8,'#b82249'),r(14,18,28,37,7,'#e53756'),
    p('M11 26Q32 29 53 26V47Q32 51 11 47Z',cream),e(32,38,15,12,white),
    p('M32 34C17 24 21 42 32 47C43 42 47 24 32 34Z',scarlet,wine),
    at(32,34,0,.7,leaves),l('M26 36V37M32 41V42M37 36V37',cream,1.7),
    p('M13 11H51L57 23Q52 26 47 22Q39 28 32 22Q24 28 17 22Q10 26 7 23Z',cream,wine),
    r(10,8,44,10,3,scarlet),e(32,9,22,4,'#ff7461'),
    ...[14,24,34,44].map(x=>r(x,12,5,5,0,white)+r(x+4,18,5,5,0,'#ff9b8e')),
    l('M15 28V46','#ffffff99',2.7),
  ].join('')],
  [/\b(?:mineralwasser|sprudelwasser|tafelwasser|wasser|sprudel|(?:mineral |sparkling )?water)\b/, drink(false)],
  [/\b(?:apfel[ -]?(?:direkt)?saft|apple juice)\b/, drink(true)],
  [/\b(?:apfel|aepfel|apples?)\b(?![ -]+(?:saft|mus|kuchen|chips|essig|juice|pie|sauce))/, at(32,35,-8,1.23,apple)],
  [/\b(?:bananen?|bananas?)\b/, [
    p('M34 14Q40 35 13 44Q4 47 8 37Q27 29 28 14Z',gold,'#b66813',1.8),
    p('M39 14C51 32 39 55 14 54L8 48Q40 39 33 15Z','#ffe84d','#af641b',1.8),
    p('M43 14C65 32 48 62 21 58L17 53Q47 44 38 16Z',gold,'#bf6810',1.8),
    p('M43 15C59 35 41 53 21 55Q50 42 39 15Z','#fff271'),
    l('M23 45Q36 39 36 26M15 37Q24 33 27 27',cream,2.6),
    p('M27 17L31 5 38 6 44 17Z',lime,'#7c7723'),l('M31 6L37 7M7 38V42M10 49L13 52M19 54L21 57','#74441e',3.4),
  ].join('')],
  [/\b(?:orangen?|apfelsinen?)\b(?![ -]+(?:saft|juice))/, [
    c(26,32,22,'#cd6018'),c(25,31,20.5,'#ff961c'),c(22,28,16,'#ffb524'),
    l('M12 29Q13 23 18 20','#fff2ab',3.5),at(27,14,8,1.18,leaves),
    c(44,42,17,amber),c(44,42,15,cream),c(44,42,13,'#ff9c12'),
    ...[0,45,90,135].map(a=>g('rotate('+a+' 44 42)',l('M44 28V56',cream,1.8))),
    c(44,42,2.5,cream),
  ].join('')],
];

export function pantryArt(name) {
  const key = String(name ?? '').normalize('NFC').toLowerCase();
  // Fold accents for the new whole-word rules so that Äpfel starts on a word boundary.
  const folded = key.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss');
  const match = prepared.find(([pattern]) => pattern.test(folded))
    || products.find(([pattern]) => pattern.test(key))
    || pantryGoods.find(([pattern]) => pattern.test(folded));
  if (!match) return '';
  return `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" viewBox="0 0 64 64" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="32" cy="56.5" rx="23" ry="4.5" fill="#133c35" opacity=".17"/>${match[1]}</svg>`;
}
