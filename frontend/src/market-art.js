// Small shelf still lifes. Each drawing is self-contained, so multiple markets can share a page.
const path = (d, fill, stroke = 'none', w = 1.5) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
const line = (d, stroke, w = 2) => path(d, 'none', stroke, w);
const oval = (cx, cy, rx, ry, fill) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}"/>`;
const dot = (x, y, r, color) => oval(x, y, r, r, color);
const box = (x, y, w, h, r, color) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${color}"/>`;
const group = (transform, art) => `<g transform="${transform}">${art}</g>`;
const white = '#fffdf1', cream = '#ffefc0', pine = '#12523f', leaf = '#389748', lime = '#90cb38';
const gold = '#ffbe24', orange = '#ef7916', red = '#ee3c31', cherry = '#b81f3b', blue = '#2077ac', navy = '#18466b';

const leaves = group('rotate(-10)', [
  path('M0 0Q-16 2-17-12Q-2-13 0 0', leaf),
  path('M0 0Q1-17 18-13Q15 1 0 0', lime),
  line('M-11-8L0 0 12-10', pine, 1.4),
].join(''));

const tomato = [
  oval(0, 0, 14, 12, cherry),
  oval(-2, -2, 12, 10, red),
  path('M0-12L8-15 5-11 11-8 3-9 0-5-2-9-10-8-5-12-7-15Z', pine),
  line('M-10-2Q-10-4-8-5', '#ffb28e', 2.5),
].join('');

const citrus = [
  dot(0, 0, 14, orange), dot(0, -1, 13, gold), dot(0, -1, 11, white), dot(0, -1, 9.5, '#ffb31e'),
  line('M-10-1H10M0-11V9M-7-8L7 6M-7 6L7-8', white, 1.5), dot(0, -1, 2.5, white),
].join('');

const egg = [
  path('M0-13C-10-13-17 12 0 12C17 12 10-13 0-13', '#d78140'),
  oval(-2, -2, 8, 11, '#f4b672'), oval(-5, -5, 2, 3.5, cream),
].join('');

const art = {
  fruit: [
    // Pear, apple and a little bunch of blueberries.
    line('M61 18Q61 10 69 5', '#744120', 3),
    path('M63 11Q54 13 49 2Q63 0 63 11', leaf),
    path('M65 13C53 10 54 26 47 32C34 46 50 58 66 55C82 53 89 41 78 30C69 23 75 17 65 13Z', '#78a92a', '#55862e'),
    path('M64 13C52 12 57 23 46 33C34 53 65 60 72 43C78 32 67 27 68 18Q67 14 64 13Z', '#c4dc35'),
    line('M62 18L59 24', '#fcf5af', 3),
    path('M34 22C11 9 2 37 19 53C25 59 29 55 35 55C42 58 49 57 54 44C61 27 52 15 34 22Z', cherry, '#992136'),
    path('M33 23C10 10 5 41 24 51C46 60 60 21 43 21Z', '#f83c34'),
    path('M33 18Q18 19 14 6Q30 4 33 18Z', '#148546'),
    line('M34 23Q31 10 41 6', '#62381e', 3),
    line('M17 34Q18 28 23 27', '#ffb390', 4),
    ...[[61,49],[77,49],[69,55]].map(([x,y]) => group(`translate(${x} ${y})`,
      dot(0,0,6.8,'#3f3678') + dot(-1,-1,5.5,'#625db8') + dot(-2,-3,1.6,'#bbc9ff'))),
  ],
  veg: [
    path('M30 51L14 27 27 28 31 35 31 16 41 18 39 35 49 24 53 28 39 52Z', lime, leaf),
    line('M30 48L35 53 42 46', leaf, 3),
    ...[[20,24,12],[27,16,11],[36,19,15],[50,21,11],[31,27,10]].map(([x,y,r]) =>
      oval(x,y+2,r,r,'#136c43') + dot(x-2,y-2,r-2,leaf) + oval(x-5,y-6,3,2,'#83c43a')),
    group('translate(68 29) rotate(47)', [
      path('M-4 0Q-26-19-8-15L-6-10Q-9-30 2-23L3-11Q11-23 15-15L5 0Z', '#188246'),
      path('M-4 0Q-15-12-10-12L-3-7Q-5-22 0-18L1-6Q8-17 9-11L3 0Z', lime),
      path('M-11 3C-11-5 11-5 11 3Q10 19 2 39Q0 42-2 39Q-11 17-11 3', orange, '#c35b16'),
      path('M-10 4Q-7-2 5 0Q5 16 0 36Z', '#ffa927'),
      line('M-8 9H-2M3 16H8M-5 23H0','#c55a15'),
    ].join('')),
    group('translate(25 46)',tomato),
  ],
  bread: [
    group('translate(55 29) rotate(47)', [
      box(-10,-32,21,65,11,'#aa4e1b'), box(-10,-33,17,63,9,'#f5a134'),
      ...[-21,-8,5,18].map(y => group(`translate(0 ${y})`,path('M-9 4Q-4-6 7-5Q3 3-9 4',cream))),
    ].join('')),
    path('M9 42Q11 19 35 21Q54 19 65 36L64 48Q57 57 30 58Q9 57 9 42Z', '#aa4e1b', '#8e431d'),
    path('M10 41Q14 19 34 21Q53 19 65 36Q59 50 32 50Q10 50 10 41', '#ea8f21'),
    path('M12 37Q22 14 47 24Q22 26 12 37', '#ffbd47'),
    ...[21,32,43].map(x => group(`translate(${x} 23)`,path('M-2 2Q10 1 10 17Q4 7-2 2',cream))),
    group('translate(68 44) rotate(-8)',[
      path('M-12-7C-17-18 17-20 15-5L13 12Q0 16-14 11Z', '#ab5119', '#8a4319'),
      path('M-9-5C-16-14 13-16 12-6L10 9Q0 12-11 9Z', cream),
      dot(-6,-5,2,'#e6b365'),dot(5,4,2.4,'#e6b365'),dot(4,-5,1.6,'#e6b365'),dot(-4,5,1.4,'#e6b365'),
    ].join('')),
  ],
  dairy: [
    path('M15 18L24 9V4H51V9L60 18V51L44 56H15Z', '#d6f1ff', blue),
    path('M44 18L51 9 60 18V51L44 56Z', '#79bfe1'),
    box(24,4,27,6,1,blue),path('M15 18L24 10H51L44 18Z', '#80d4f4'),
    path('M15 23H44V47H15Z', '#228bc7'),path('M44 23L60 22V43L44 47Z', '#185a9a'),
    path('M29 26C26 32 22 34 22 38A7 7 0 0 0 36 38Q36 34 29 26Z',white),
    line('M18 20V50', white,2),
    group('translate(65 39) rotate(-15)',egg),
    path('M37 33H60L58 53Q48 60 39 54Z', '#e3f7ff', '#589cbf'),
    path('M39 39H59L57 53Q48 58 41 53Z',white),oval(49,39,10,2.5,'#ffecb4'),
    line('M42 37L43 50',white),group('translate(75 47) rotate(22)',egg),
  ],
  cheese: [
    group('translate(29 26) rotate(-20)',leaves),
    path('M14 30L53 9Q77 9 84 23V45L14 55Z', '#d5690e', '#b75912'),
    path('M14 30L83 23V41Q78 42 79 46L14 52Z', '#ffb71c'),
    path('M14 30L53 9Q63 9 65 12Q64 16 70 16L74 15Q79 17 84 23Z', '#ffe569', '#dda01b'),
    ...[[26,37,3,3],[46,42,6,5],[63,31,4,4],[73,39,3,3],[53,18,6,3],[34,24,4,2]].map(([x,y,w,h]) =>
      oval(x,y+1,w,h,'#ffef9d') + oval(x,y,w,h,'#dc7710') + oval(x+1,y+1,w-1,h-1,'#eb9116')),
    line('M16 31L80 24',cream,1.5),
    ...[[59,49],[72,48],[80,54],[66,55]].map(([x,y])=> dot(x,y,6,'#74336d') + dot(x-1,y-2,4,'#9b498c') + dot(x-2,y-3,1.4,'#f7abdb')),
    group('translate(77 45) scale(.6)',leaves),
  ],
  meat: [
    path('M10 42C7 17 39 2 61 10C76 15 71 24 81 33C95 50 72 59 50 55C31 51 15 64 10 42Z', '#9d2941','#89213b'),
    path('M10 36C7 17 39 0 61 8C76 13 71 22 81 31C93 48 69 54 50 49C31 45 12 60 10 36Z', '#ffded1', '#c46259'),
    path('M15 34C17 17 49 4 61 14C67 21 61 29 52 31C36 33 33 49 20 43Q14 41 15 34Z', '#ec4949'),
    path('M40 43C48 34 67 37 68 23L78 33C86 43 70 48 61 46Z','#cc3546'),
    line('M24 24Q29 28 30 39M31 19Q37 22 40 33M43 14Q45 21 50 27M52 39Q62 39 62 44', '#ff9984',2.5),
    oval(32,32,7,6,'#ffcfbd'),oval(32,32,4,3.8,'#a8433d'),
    group('translate(56 54) rotate(-21)',line('M-15 0H30',pine,2.2) + [-7,1,9,17].map(x=>group(`translate(${x} 0)`,path('M0 0L10-8 7 0 12 7Z',leaf))).join('')),
  ],
  fish: [
    path('M23 27L6 15Q12 31 6 46L24 37M36 17L45 6Q54 7 59 17M37 44L51 54 56 41', '#238eb6', navy),
    path('M20 31C40 6 72 10 86 31C76 51 35 56 20 31Z', '#51c6ce',navy,2),
    path('M21 31C44 26 67 16 85 31Q59-2 21 31Z', blue),
    path('M23 33Q48 44 85 31C77 49 36 54 23 33Z', '#e1faf0'),
    line('M65 18Q53 30 66 43M32 24L38 32M41 20L47 28M51 17L55 24', '#246b8c',2.5),
    path('M53 32L39 35Q48 45 53 32Z',blue),
    dot(72,27,5,white),dot(73,27,3,navy),dot(74,26,1,white),
    line('M77 34Q79 36 83 34',navy,1.6),
    group('translate(68 48) rotate(20)',citrus),
  ],
  frozen: [
    ...[[68,31,12],[27,40,-15],[55,45,7]].map(([x,y,a])=>group(`translate(${x} ${y}) rotate(${a})`,[
      path('M-14-10L-5-15H15V8L7 14H-14Z','#83d9ec','#448ec8'),
      path('M-14-10L-5-15H15L7-10Z','#e7ffff'),path('M7-10L15-15V8L7 14Z','#428fc9'),
      line('M-10 4V-6H-2M-3 6L2 1',white,2.5),
    ].join(''))),
    group('translate(43 24)', [0,60,120,180,240,300].map(a=>group(`rotate(${a})`,line('M0 0V-21M-6-17L0-11 6-17',blue,4.5))).join('') +
      [0,60,120,180,240,300].map(a=>group(`rotate(${a})`,line('M0 0V-21M-6-17L0-11 6-17',white,1.9))).join('') + dot(0,0,5,white)),
    path('M13 11L16 17 22 19 16 21 13 27 11 21 5 19 11 17ZM81 4L83 10 89 12 83 14 81 20 79 14 73 12 79 10',blue),
  ],
  pasta: [
    group('translate(30 34) rotate(-10)',[
      ...Array.from({length:10},(_,i)=>line(`M${i*1.8-8} 19L${i*3-14} ${-27+i%3*3}`,i%2?'#e79215':'#ffc83a',3)),
      path('M-13-5H13L11 21H-11Z',blue,navy),line('M-10-2H10M-9 17H9',cream,2),
      oval(0,7,8,6,white),line('M-4 9Q0 3 4 6',orange,3),
    ].join('')),
    box(47,20,30,35,6,cherry), path('M48 27Q48 23 54 23H69V53H53Q48 52 48 48Z',red),
    box(47,30,30,17,1,cream),box(48,15,28,8,2,pine),line('M51 17H70','#509b64'),
    group('translate(62 40) scale(.5)',tomato),
    group('translate(76 46) rotate(25) scale(.8)',leaves),group('translate(74 50) scale(.8)',tomato),
  ],
  cans: [
    ...[[30,32,1,red,cherry],[64,39,.84,'#53aa61',pine]].map(([x,y,s,color,dark],i)=>group(`translate(${x} ${y}) scale(${s})`,[
      oval(0,20,19,6,'#557276'),box(-19,-20,38,41,2,'#88a4a8'),oval(0,18,19,6,'#c9dddd'),
      path('M-19-15Q0-8 19-15V17Q0 24-19 17Z',dark),
      path('M-19-15Q-7-10 10-13V19Q-7 22-19 17Z',color),
      oval(0,-20,19,6,'#def0f2'),oval(0,-20,15,4,'#779296'),oval(0,-19,13,3,'#b7d0d1'),
      line('M-3-19L5-20', '#486968',2.5),line('M-15-10V13','#fff9',2),
      oval(0,3,12,12,cream),
      i ? dot(-3,0,4,leaf)+dot(5,2,4,lime)+dot(-1,9,4,leaf):group('translate(0 5) scale(.71)',tomato),
    ].join(''))),
    group('translate(48 55) scale(.64)',leaves),
  ],
  breakfast: [
    group('translate(65 29) rotate(13)',[
      path('M-17 19V-4C-32-31 31-31 17-4V19Q0 23-17 19', '#bd5d19','#944523'),
      path('M-13 15V-6C-24-24 23-24 13-6V15Z',cream),box(-9,-7,18,17,4,'#f99e37'),
      path('M-6 2Q-4-10 7-5Q12 6 1 7Q-8 9-6 2',red),
    ].join('')),
    oval(36,52,31,6,'#20787d'),oval(36,50,31,5,'#8edbd7'),
    line('M50 29C74 18 70 48 49 43','#187b87',6),
    path('M12 24Q11 55 33 54Q55 55 55 24Z','#147981'),
    path('M12 24Q12 51 31 51Q45 50 46 27Z','#30b1ae'),
    oval(33.5,24,21.5,7,white),oval(34,25,18,5,'#653323'),oval(34,26,15,3.8,'#975239'),
    line('M18 33L21 40','#8ce4dd',3),
    line('M26 16C31 10 20 9 25 4M38 15C43 10 32 9 37 4','#b78b6f',2.7),
    group('translate(74 50) rotate(-37)',oval(0,0,9,6,'#632e1d')+line('M-7 0Q-2-2 0 0T7 0','#bd8554')),
  ],
  baking: [
    path('M13 16L10 6H49L45 16Q53 28 51 53L8 54Q5 29 13 16Z', '#d2a463','#aa692c'),
    path('M14 16L12 8H41L37 16Q45 37 42 51H10Q7 30 14 16Z',cream),
    line('M13 14H44',red,4),path('M10 24H43V46H9Z','#cf5238'),
    line('M25 42V28M25 35L19 30M25 40L31 35M25 31L29 27',cream,3),
    group('translate(65 30) rotate(36)',[
      line('M0 5Q-25-24 0-25Q25-24 0 5M0 5Q-11-25 0-25Q11-25 0 5V-25','#496e84',2.2),
      box(-4,3,8,28,4,pine),box(-4,4,8,6,1,'#73bfaa'),
    ].join('')),
    group('translate(47 46) rotate(25)',egg),
    path('M56 45Q64 25 76 41Q80 41 86 48Z',white,'#dbad6c'),
    path('M54 45H89Q85 59 71 59Q57 59 54 45Z',blue),line('M56 48H87','#81d8f8',2.5),
  ],
  sweets: [
    line('M67 21L59 55', '#986552',5),line('M67 21L59 55',white,3),
    dot(68,20,17,cherry),dot(68,19,16,'#fc5b90'),
    line('M68 19Q72 14 74 20C76 31 55 29 58 16C60 3 83 5 82 22',white,3.6),
    group('translate(31 32) rotate(-19)',[
      box(-17,-27,34,52,3,'#542c25'),
      ...[-24,-12,0].flatMap(y=>[-14,1].map(x=>box(x,y,13,10,1.5,'#99532f')+line(`M${x+2} ${y+7}v-5h8`,'#d58b58'))),
      path('M-18-6L-7-2 0-4 9 1 18-3V21H-18Z',white),
      path('M-19-1L19 6V25H-19Z','#d42c66'),path('M-19-1L10 5V25H-19Z','#fa4274'),
      line('M-14 17L-8 10-2 17 4 11',cream,3),
    ].join('')),
    group('translate(69 49) rotate(14)',path('M-4 0L-18-7V7ZM4 0L18-7V7Z','#683ca3')+
      dot(0,0,10,'#9166d5')+line('M-6-4L1-7M-6 3L6-2M0 8L6 5',white,3)),
  ],
  snacks: [
    group('translate(39 31) rotate(-9)',[
      path('M-23-25H23Q18-8 23 3L20 21 24 27H-23L-19 20Q-27 4-20-18Z', '#bd2836','#a02323'),
      path('M-21-22H16Q11 1 15 22H-18Q-26 7-19-15Z',red),
      line('M-20-21H20M-19 21H19','#ff9965',2.6),
      path('M-22-9Q3-2 21-14L22 4Q1 14-22 8Z',gold),
      path('M-11-3Q1-13 12-4Q8 10-11 5Z',cream),line('M-7 1L4-3',orange,2.4),
    ].join('')),
    ...[[68,32,19],[70,41,-14],[56,49,22]].map(([x,y,a])=>group(`translate(${x} ${y}) rotate(${a})`,
      path('M-14 2Q-5-13 12-6Q19 2 5 8Q-3 10-14 2Z',gold,'#dc7716')+
      path('M-14 2Q1 3 12-6Q-2-13-14 2Z','#ffe693')+line('M-8 3Q0 7 9 1','#f3991e'))),
  ],
  drinks: [
    path('M20 7H34V18Q43 23 43 31V52Q42 59 14 55L12 51V31Q12 23 20 18Z',pine),
    path('M22 9H30V20Q36 24 36 32V55H16V28L22 20Z','#289568'),
    box(18,4,18,7,2,navy),box(12,30,31,17,1,cream),
    path('M12 39Q19 34 27 39T43 39V47H12Z','#56b8d2'),line('M23 14L23 21 18 26','#a2e8b3',3),
    box(46,17,29,39,6,'#c6640c'),box(46,19,22,36,5,'#ff9123'),
    oval(60,17,14,4,'#7899a6'),oval(60,16,14,3,'#e6f4f3'),oval(61,16,6,1.5,'#678796'),
    line('M52 24V45',cream,2),path('M46 42Q63 43 75 28V37Q61 52 46 49Z',white),
    group('translate(74 46) rotate(-18)',citrus),
    path('M75 33Q78 20 90 23Q87 34 75 33',leaf),
  ],
  household: [
    path('M23 11H39V17Q49 22 51 33V52Q51 57 45 57H15Q9 57 10 50L13 28Q14 19 23 17Z', '#135f90'),
    path('M23 15H35L32 23Q26 36 37 55H15Q11 55 13 45L15 25Z','#1b9dbe'),
    box(20,5,21,10,3,'#ff7b32'),line('M24 7H36','#ffc076'),
    path('M39 23Q45 23 45 37Q39 42 36 35Q33 28 39 23Z', '#baf0f3'),
    oval(25,38,10,12,white),path('M25 30Q12 46 25 46Q38 46 25 30', '#64cc93'),
    group('translate(66 34) rotate(10)',[
      line('M6-19L13-10',navy,3),path('M-8-25H14L21-21V-17H7L5-13H-7Z',navy),box(16,-26,6,9,1,orange),
      box(-7,-16,13,7,1,'#e38722'),
      path('M-8-10H7Q18 2 16 19Q16 23 10 23H-11Q-16 23-14 15L-6 0Z','#13a496',pine),
      path('M-8-8H6Q11-2 9 7H-10Z','#9ae8e2'),
      path('M-10 5Q4 6 15 0V12L-14 18Z',white),
    ].join('')),
    ...[[12,14,6],[51,9,4],[50,19,3],[83,44,7],[79,56,4]].map(([x,y,r])=>
      dot(x,y,r,'#70c8d6')+dot(x,y,r-1,'#c2f0f3')+dot(x-r*.4,y-r*.4,r*.34,white)),
  ],
  pets: [
    group('translate(35 31) rotate(-7)',[
      path('M-19-24H18L16-16Q23 3 20 22L17 25H-17Q-24 12-17-16Z', '#8e438c','#663071'),
      path('M-17-16H11Q18 6 12 23H-16Q-22 12-17-16Z','#bd65a2'),
      line('M-17-20H16',cream,3),
      ...[[-12,-3],[-5,-9],[4,-9],[11,-3]].map(([x,y])=>oval(x,y,3.3,4.4,cream)),
      path('M-10 9C-10 6-4-2 0-2S10 6 10 9Q10 15 0 12Q-10 15-10 9',cream),
    ].join('')),
    group('translate(64 20) rotate(-28)',path('M-11-4C-17-16-27-6-21 0C-27 8-14 14-11 4H11C18 15 27 6 21 0C27-8 16-14 11-4Z',white,'#c68b43',2)),
    oval(63,41,20,6,'#733e21'),
    ...[[49,39],[55,36],[62,38],[69,35],[75,39],[58,41],[67,41]].map(([x,y])=>
      dot(x,y,4.3,'#985325')+dot(x-1,y-1,2.8,'#d58941')),
    path('M43 40Q62 47 83 40L89 55Q64 61 37 55Z','#b22726'),
    path('M43 40Q60 45 77 42L80 55Q57 58 38 54Z','#f15031'),
    line('M46 45L44 51','#ffab65',3),
  ],
};

export function marketArt(id) {
  const shapes = art[id];
  if (!Array.isArray(shapes)) return '';
  return `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" viewBox="0 0 96 64" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="48" cy="56" rx="38" ry="5" fill="#163928" opacity=".17"/>${shapes.join('')}</svg>`;
}
