// Fixed shop geometry. The entrance looks towards (200, 240) at the back of the aisle.
const path = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
const line = (d, stroke, w = 1) => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}"/>`;
const box = (x, y, w, h, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;
const oval = (cx, cy, rx, ry, fill) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}"/>`;
const pair = (art) => art + `<g transform="translate(400 0) scale(-1 1)">${art}</g>`;
const round = (n) => Math.round(n * 10) / 10;

// Project identical stone tiles onto the floor. Keep all the joints in one path.
function tiles() {
  let joints = '', highlights = '';
  let previous = 45;
  for (let row = 1; row <= 13; row++) {
    const depth = Math.min(360, 45 / (1 - row * .068));
    const a = round(240 + previous), b = round(240 + depth);
    const x = (n, d) => round(200 + (n - .5) * .39 * d);
    joints += `M0 ${a}H400`;
    for (let n = -11; n <= 12; n++) {
      if ((n + row) % 2 !== 0 || x(n + 1, previous) < 0 || x(n, previous) > 400) continue;
      highlights += `M${x(n, previous)} ${a}H${x(n + 1, previous)}L${x(n + 1, depth)} ${b}H${x(n, depth)}Z`;
    }
    previous = depth;
  }
  for (let n = -11.5; n <= 11.5; n++) {
    joints += `M${round(200 + 17.55 * n)} 285L${round(200 + 140.4 * n)} 600`;
  }
  return path(highlights, '#fff8e816') + line(joints, '#162c3538', 1.15)
    + `<g transform="translate(0 1)">${line(joints, '#fffdf043', .7)}</g>`;
}
const ceramic = tiles();

export function interior() {
  const prefix = 'pm-room-';
  const paint = (key) => `url(#${prefix}${key})`;
  const use = (key, x, y, scale = 1) =>
    `<use href="#${prefix}${key}" transform="translate(${x} ${y}) scale(${scale})"/>`;
  const gradient = (name, colors, direction = 'vertical') => {
    const tag = direction === 'radial' ? 'radialGradient' : 'linearGradient';
    return `<${tag} id="${prefix}${name}" ${direction === 'vertical' ? 'x2="0" y2="1"' : ''}>` +
      colors.map((color, i) => `<stop offset="${i / (colors.length - 1)}" stop-color="${color}"/>`).join('')
      + `</${tag}>`;
  };
  const beam = 'var(--pm-beam, #606863)';
  const rim = 'var(--pm-rim, #d5d4bd)';
  const black = 'var(--pm-black, #293c3d)';

  const lights = `
    <g id="${prefix}lamp">
      ${oval(0, 9, 54, 51, paint('aura'))}
      ${path('M-16 0L-37 74H37L16 0Z', paint('cone'))}
      ${box(-4, -26, 8, 12, paint('enamel'))}
      ${box(-4, -23, 8, 2, '#c18b43')}
      ${path('M-20 1Q-20-4-15-6Q-10-10-8-17Q-5-20 7-18Q10-10 15-6Q20-4 20 1Z', paint('enamel'))}
      ${path('M-16-5Q-10-8-8-16L-4-17Q-5-11-8-7Z', '#d2f3dd48')}
      ${oval(0, 1, 21, 4.7, '#132c2c')}
      ${oval(0, 1.8, 20, 4.2, '#edb255')}
      ${oval(0, 2, 17.5, 3.25, '#fffce9')}
      ${oval(0, 2.5, 19, 8, paint('aura'))}
    </g>`;

  const plants = `
    <g id="${prefix}sprig">
      ${line('M0 0Q-5 12 0 21T-1 48', '#335529', 1.7)}
      ${path('M-2 14Q-16 17-17 1Q-6 1-2 14M-2 17Q0 3 12 5Q9 18-2 17M1 29Q-10 33-14 19Q-3 17 1 29M0 37Q-1 25 11 23Q12 33 0 37M0 41Q6 48-1 56Q-9 49 0 41', '#255936')}
      ${path('M-2 14Q-6 2-17 1L-2 14M-2 17Q1 3 12 5L-2 17M1 29Q-2 17-14 19ZM0 37Q1 24 11 23ZM0 41Q-9 49-1 56Z', '#71a23e')}
    </g>
    <g id="${prefix}pot">
      ${line('M-12 0L0-39L12 0', black, 1.4)}
      ${path('M-15 0H15L11 17Q0 21-11 17Z', paint('enamel'))}
      ${box(-15, 0, 30, 2, '#bb914e')}
      ${use('sprig', -9, -6, .82)}${use('sprig', 10, -5, .61)}${use('sprig', 1, -8, .47)}
      ${path('M0-2Q-8-19-19-14Q-15-5 0-2M-2-2Q4-20 17-14Q11-4-2-2M-1-2Q-11-14-1-23Q9-13-1-2', '#498534')}
      ${path('M-1-2Q-11-14-1-23ZM-2-2Q4-20 17-14ZM0-2Q-8-19-19-14Z', '#9ac748')}
    </g>`;

  const defs = [
    gradient('roof', ['var(--roof0, #686d68)', 'var(--roof1, #a6a99b)', 'var(--roof2, #d4cbb6)']),
    gradient('oak', ['var(--oak0, #d79246)', 'var(--oak1, #edb874)', 'var(--oak2, #c98443)', 'var(--oak3, #975332)']),
    gradient('tile', ['var(--tile0, #c5b396)', 'var(--tile1, #e3dace)', 'var(--tile2, #b6b7ab)']),
    gradient('enamel', ['#143731', '#387663', '#225046', '#113332', '#0b2627'], 'horizontal'),
    gradient('aura', ['#fff8cfd9', '#ffda841f', '#ffdb9800'], 'radial'),
    gradient('cone', ['#fff7c247', '#ffe1a014', '#ffd77d00']),
    gradient('strip', ['#fffed2', '#ffdf9588', '#ffd88700']),
    gradient('pool', ['#fffcec9c', '#fff9d04d', '#ffecd500'], 'radial'),
    gradient('reflection', ['#ffffed00', '#fdfbf249', '#fff6db95', '#fffbe120', '#f9fefc00']),
    gradient('side', ['var(--side0, #40323992)', 'var(--side1, #654b422e)', 'var(--side2, #76433500)'], 'horizontal'),
    `<pattern id="${prefix}slats" width="21" height="160" patternUnits="userSpaceOnUse">
      ${path('M1 0H10V160H1Z', '#ffeca31b')}
      ${line('M1 0V160M11 0V160', '#492816ad', 1.7)}
      ${line('M2.5 0V160M12.5 0V160', '#ffdf8a7a', 1)}
      ${line('M8 0Q6 72 8 160M17 0Q16 90 18 160', '#7c441e45', .6)}
    </pattern>`,
    lights, plants,
  ].join('');

  const rails = pair(
    path('M60 0H76L143 128H135Z', black)
    + path('M62 0H72L141 128H136Z', rim)
    + path('M105 0H118L162 128H156Z', beam)
    + path('M9 0H13L113 128H111Z', black)
    + path('M151 0H156L180 128H177Z', black)
  );
  const crossing = [[18, 8], [62, 6], [91, 4], [113, 3]].map(([y, h]) =>
    box(0, y, 400, h, beam) + box(0, y, 400, h / 4, rim) + box(0, y + h, 400, h * .62, black)
  ).join('');
  const lamps = pair(
    path('M107 0H131L168 121H154Z', '#fff5c225')
    + path('M111 0H126L164 119H156Z', black)
    + path('M114 0H124L163 119H158Z', '#ffedb9')
    + path('M115 0H122L162 119H159Z', '#fffff4')
    + path('M5 0H16L115 121H108Z', '#fffedbce')
    + line('M49 0V54M88 28V100', black, 1.5)
    + box(43, 0, 12, 4, black) + box(84, 28, 8, 3, black)
    + use('lamp', 88, 106, .63) + use('lamp', 49, 67, 1.14)
  );

  const wallFace = 'M0 100H400V297L360 285H40L0 297Z';
  const walls = path(wallFace, paint('oak')) + path(wallFace, paint('slats'))
    + pair(path('M0 100L40 128V285L0 297Z', '#47251963')
      + path('M0 101L40 128V137L0 113Z', black)
      + path('M0 113L40 137V139L0 116Z', '#ffefbc')
      + path('M0 115L40 139V187L0 176Z', paint('cone'))
      + box(38, 128, 4, 157, '#5231228f'))
    + box(40, 128, 320, 9, black) + box(40, 131, 320, 1, beam)
    + box(40, 137, 320, 2, '#fffaee') + box(40, 139, 320, 19, paint('strip'))
    + [65, 155, 245, 335].map((x) => oval(x, 146, 54, 44, paint('aura'))).join('')
    + box(40, 274, 320, 11, black)
    + pair(path('M0 284L40 274V285L0 297Z', black));
  const ceiling = path('M0 0H400V100L360 128H40L0 100Z', paint('roof'))
    + `<clipPath id="${prefix}ceiling"><path d="M0 0H400V100L360 128H40L0 100Z"/></clipPath>`
    + `<g clip-path="${paint('ceiling')}">${rails}${crossing}</g>`
    + lamps + pair(line('M20 68V119', black, 1.5) + use('pot', 20, 157, 1));

  const floor = box(0, 285, 400, 315, paint('tile'))
    + oval(200, 356, 161, 122, paint('pool'))
    + pair(path('M0 285H123L43 600H0Z', paint('side'))
      + path('M177 300H184L101 600H52Z', paint('reflection'))
      + path('M164 308H171L104 481H79Z', paint('reflection'))
      + path('M190 312H193L166 597H146Z', '#fffde21a')
      + oval(163, 382, 21, 5, paint('pool'))
      + oval(146, 448, 32, 7, paint('pool')))
    + box(0, 287, 400, 30, paint('cone')) + ceramic;
  return `<svg class="interior" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%"
      viewBox="0 0 400 600" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <defs>${defs}</defs>${floor}${walls}${ceiling}
  </svg>`;
}
