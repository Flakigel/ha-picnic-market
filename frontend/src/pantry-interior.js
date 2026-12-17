// Fixed-width metalwork surrounds a fluid back panel. The SVG uses CSS pixels
// for the frame, percentages for spans, and no global viewBox to stretch it.
export const INTERIOR_CSS = `
  .inside > svg.pantry-interior { position:absolute; inset:0; width:100%; height:100%; z-index:-1;
    border-radius:11px; overflow:hidden; pointer-events:none; user-select:none; }
  .pantry-interior { --lining:#e9f8fb; --recess:#93bdcd; --pool:#bafaff66; --edge:#618998; }
  .dark .pantry-interior { --lining:#254957; --recess:#112b36; --pool:#69dfff30; --edge:#284855; }
  .pantry-interior[data-finish=ice] { --lining:#e0f6ff; --recess:#79abd3; --pool:#c1efff99; --edge:#46759a; }
  .dark .pantry-interior[data-finish=ice] { --lining:#244665; --recess:#102238; --pool:#61b8ff38; --edge:#23496c; }
  .pantry-interior[data-finish=oak] { --lining:#f8e6c6; --recess:#bf8854; --pool:#ffdc8599; --edge:#814623; }
  .dark .pantry-interior[data-finish=oak] { --lining:#594432; --recess:#352116; --pool:#ffd66d33; --edge:#6e3c22; }
  .pantry-interior[data-finish=secondary] { --lining:#e8f4ff; --recess:#88a5cb; --pool:#dbfaffbd; --edge:#23384e; }
  .dark .pantry-interior[data-finish=secondary] { --lining:#2a4568; --recess:#0d192f; --pool:#83ceff4d; --edge:#101d31; }
  .inside > .pantry-interior[data-finish=rack] { --lining:#fff6e3; --recess:#d4be9e; --pool:#ffdc8abc; --edge:#51301c; border-radius:3px; }
  .dark .pantry-interior[data-finish=rack] { --lining:#4a423b; --recess:#281f1b; --pool:#ffbe5647; --edge:#402218; }
`;

const rect = (x, y, w, h, fill, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const face = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
const full = '100%';
let instance = 0;

export function pantryInterior(type, variant = '') {
  const wood = type === 'shelf';
  const ice = type === 'freezer';
  const rack = wood && variant === 'rack';
  const secondary = type === 'fridge' && variant === 'secondary';
  const finish = rack ? 'rack' : secondary ? 'secondary' : wood ? 'oak' : ice ? 'ice' : 'steel';
  const prefix = 'pm-liner-' + (++instance) + '-';
  const paint = (key) => `url(#${prefix}${key})`;
  const mirror = (name, art) => `<g id="${prefix}${name}">${art}</g><use x="-100%" transform="scale(-1 1)" href="#${prefix}${name}"/>`;
  const gradient = (name, colors, direction = 'vertical') => {
    const tag = direction === 'spot' ? 'radialGradient' : 'linearGradient';
    return `<${tag} id="${prefix}${name}"${direction === 'vertical' ? ' x2="0" y2="1"' : ''}>` +
      colors.map((color, i) => `<stop offset="${i / (colors.length - 1)}" stop-color="${color}"/>`).join('') +
      `</${tag}>`;
  };
  const pattern = (name, width, height, art) =>
    `<pattern id="${prefix}${name}" width="${width}" height="${height}" patternUnits="userSpaceOnUse">${art}</pattern>`;
  const lamp = wood ? '#ffe5a0' : ice ? '#8bd5ff' : '#93f6ff';
  const trim = secondary ? ['#0c1826', '#92a7bf', '#384e68', '#192c42', '#506780', '#0a1728']
    : rack ? ['#724221', '#ffe1a3', '#de9e5e', '#cd8d4a', '#b17239', '#65351b']
    : wood ? ['#6b361b', '#fcce8e', '#b67036', '#914926', '#e4a95c', '#63351a']
    : ['#223c47', '#f4ffff', '#8ca7b1', '#536c78', '#bccfd5', '#2d4955'];
  const defs = [
    gradient('lining', ['var(--recess)', 'var(--lining)', 'var(--lining)', 'var(--lining)', 'var(--recess)'], 'across'),
    gradient('side', ['var(--edge)', 'var(--recess)', 'var(--lining)', 'var(--edge)'], 'across'),
    gradient('cap', trim), gradient('gasket', trim, 'across'),
    gradient('pool', ['var(--pool)', wood ? '#ffcb6100' : '#8be9ff00'], 'spot'),
    gradient('shade', ['#0410214d', '#12233800']),
    pattern('mount', 4, 17, rect(0, 4, 2, 6, '#ffffff79', 1) + rect(0, 3, 2, 6, '#17282e77', 1)),
    rack ? pattern('grain', 152, 15,
      face('M0 5C25 6 46 2 65 5S99 9 152 5Q89 12 64 6T0 5M0 13Q28 10 66 13T152 13V14Q96 17 61 14T0 13', '#5b2b184d') +
      face('M8 9Q30 6 53 9T94 10Q66 13 52 10T8 9M78 4Q89 0 105 3Q89 7 78 4', '#ffe5ae73') +
      face('M83 3Q90 2 99 3Q90 5 83 3', '#61321d66'))
      : wood ? pattern('grain', 71, 116,
      face('M0 0H2V116H0ZM14 0Q20 57 14 116Q16 57 14 0M50 0Q38 58 50 116Q42 60 50 0', '#6c341417') +
      face('M3 0H4V116H3ZM34 9Q42 40 34 109Q40 52 34 9', '#ffedca49'))
      : pattern('fins', 5, 14, face('M2 3H4L3 11H1Z', '#7a98a4') + face('M2 3H3L2 11H1Z', '#c2d7df')),
    rack ? pattern('wall', 67, 1, rect(0, 0, 1, 1, '#56291515') + rect(1, 0, 2, 1, '#fff4d51a')) : '',
    secondary ? gradient('copper', ['#733822', '#ffe4be', '#ce7b4e', '#7f442b'], 'across') : '',
  ].join('');

  const svg = (art) => `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" class="pantry-interior"
      data-finish="${finish}" aria-hidden="true" focusable="false" preserveAspectRatio="none">
    <defs>${defs}</defs>${rect(0, 0, full, full, paint('lining'))}${art}
  </svg>`;
  const glow = (x) => `<ellipse cx="${x}" cy="23" rx="33%" ry="113" fill="${paint('pool')}"/>`;

  // Open rack: the wall is visible between the two uprights. Keep the
  // diagonal brackets and bolts at the ends, clear of the compartment names.
  if (rack) {
    const bolt = (x, y) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#141d20"/>
      <circle cx="${x}" cy="${y - .4}" r="2" fill="#d39855"/><circle cx="${x - .5}" cy="${y - 1}" r="1" fill="#ffe1a2"/>`;
    const upright = rect(0, 0, 17, full, '#6d4026') + rect(0, 0, 9, full, paint('gasket')) +
      rect(10, 0, 5, full, '#a66b35') + rect(12, 0, 3, full, paint('mount')) +
      face('M8 51L42 18H52L9 60Z', '#321b1638') + face('M8 44L38 15H47L8 54Z', '#3d524d') +
      face('M8 51L44 15H47L8 55Z', '#152b28');
    const bracket = face('M0 0H30V16H12V40L9 43H0Z', '#203834') +
      face('M1 1H29V5H5V41H1Z', '#557069') + bolt(6, 8) + bolt(23, 8) + bolt(6, 35);
    const beam = rect(0, 0, full, 23, 'var(--edge)') + rect(0, 0, full, 16, paint('cap')) +
      rect(0, 0, full, 15, paint('grain')) + rect(0, 23, full, 24, paint('shade'));
    const light = rect('17%', 16, '15%', 7, '#221911', 3) + rect('18%', 17, '13%', 6, '#eca454', 3) +
      rect('19%', 18, '11%', 4, '#fff6db', 2);
    return svg(rect(0, 0, full, full, paint('wall')) + glow('24.5%') + glow('75.5%') + mirror('post', upright) + beam +
      mirror('bracket', bracket + light) +
      `<g transform="translate(0 -10)">${rect(0, full, full, 10, '#243a37')}
        <g transform="translate(0 1)">${rect(2, full, full, 2, '#617972')}</g></g>`);
  }

  // The posts are mirrored about the far edge. The slots keep their pitch
  // when a long shopping list pushes the drawer farther down the card.
  const post = rect(0, 0, 14, full, paint('side')) + rect(0, 0, 5, full, paint('gasket')) +
    (secondary ? rect(1, 0, 3, full, paint('copper')) + rect(5, 0, 4, full, '#6ccaff') +
        rect(6, 0, 2, full, '#efffff') : rect(5, 0, 2, full, wood ? '#f5bc7977' : '#e1ffffb3')) +
    rect(9, 0, 3, full, paint('mount')) + rect(14, 0, 1, full, '#122a3540') +
    face('M4 24L15 34V36L4 26Z', '#10202d55') +
    face('M5 24H15V34Z', '#0b253344');
  const panel = rect(0, 0, full, 18, paint('cap')) +
    rect(0, 16, full, 10, 'var(--edge)') + rect(0, 17, full, 8, paint('shade')) +
    (secondary ? mirror('strip', rect('4%', 18, '40%', 5, '#78cdff', 2.5) + rect('5%', 19, '38%', 3, '#fff', 1.5))
      : rect('7%', 18, '86%', 5, lamp, 2.5) + rect('8%', 19, '84%', 3, '#fffefa', 1.5)) +
    rect(0, 25, full, 12, paint('shade'));
  const badge = secondary ? `
    ${rect(-29, 0, 58, 24, paint('copper'), 8)}${rect(-27, 1, 54, 21, '#101f32', 7)}
    ${[-12, 12].map(x => `<g transform="translate(${x} 11.5)">
      <circle r="8.5" fill="#091525" stroke="#7186a1"/>
      ${[0, 72, 144, 216, 288].map(a => `<path transform="rotate(${a})" d="M0 0Q-7-8 1-7Q5-7 0 0" fill="#97afc9"/>`).join('')}
      <circle r="2.5" fill="${paint('copper')}"/></g>`).join('')}` : `
      ${rect(-21, 0, 42, 16, paint('gasket'), 3)}
      ${rect(-17, 1, 34, 13, '#122b32', 3)}
      <g transform="translate(-7 7.5)" stroke="${lamp}" stroke-width="1.25" stroke-linecap="round">
        ${[0, 60, 120].map(a => `<path transform="rotate(${a})" d="M0 -4.5V4.5M-1 -3.8L0 -3 1 -3.8M-1 3.8L0 3 1 3.8" fill="none"/>`).join('')}
      </g>
      ${rect(2, 6, 9, 3, ice ? '#59c9ff' : '#4cf2ac', 1.5)}`;
  const cooling = rect('7%', 3, '86%', 10, '#dfedf4', 4) + rect('7%', 2, '86%', 10, '#19333e', 4) +
    rect('8%', 2, '84%', 10, paint('fins')) +
    `<defs><g id="${prefix}badge">${badge}</g></defs><use x="50%" href="#${prefix}badge"/>`;
  const base = `<g transform="translate(0 -10)">${rect(0, full, full, 10, paint('cap'))}
    <g transform="translate(0 1)">${rect('4%', full, '92%', 1, '#ffffffc2')}</g></g>`;

  const lights = glow('32%') + glow('68%');
  const header = panel + (wood ? rect(0, 0, full, 16, paint('grain')) : cooling);
  return svg((wood ? rect(0, 0, full, full, paint('grain')) : '') + mirror('post', post) +
    (secondary ? lights + header : header + lights) + base);
}
