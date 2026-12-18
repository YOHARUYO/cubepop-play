/* Passport impressions. Coordinates and ink are local to each stamp, so the same
   illustration can be shown in the album and the clear dialog at once. */
(function (root) {
  'use strict';
  const paper = '#fff8e9';
  const group = (transform, art) => `<g transform="${transform}">${art}</g>`;
  const cut = d => `<path d="${d}" fill="${paper}"/>`;
  const path = d => `<path d="${d}"/>`;
  const dot = (x, y, radius, fill = 'currentColor') =>
    `<circle cx="${x}" cy="${y}" r="${radius}" fill="${fill}"/>`;
  const line = (d, width, color = 'currentColor') =>
    `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}"/>`;
  const tile = (x, y, size, radius = 4) =>
    `<rect x="${x}" y="${y}" width="${size}" height="${size}" rx="${radius}"/>`;
  const repeat = (count, art) => Array.from({length: count}, (_, i) =>
    group(`rotate(${i * 360 / count} 50 50)`, art)).join('');
  const glint = (x, y, scale = 1) => group(`translate(${x} ${y}) scale(${scale})`,
    path('M0-7Q1-1 7 0Q1 1 0 7Q-1 1-7 0Q-1-1 0-7'));
  const star = (x, y, scale = 1) => group(`translate(${x} ${y}) scale(${scale})`,
    path('M0-6 1.8-2 6-1.6 2.9 1.3 3.7 5.5 0 3.4-3.7 5.5-2.9 1.3-6-1.6-1.8-2Z'));

  // A curved laurel and three stars frame a clear central disc of radius 30.
  const sprig = line('M42 86Q18 81 14 58', 2) +
    path('M37 85Q29 82 31 74Q38 77 37 85ZM27 79Q19 73 23 66Q29 71 27 79Z' +
      'M18 68Q13 62 19 55Q23 63 18 68ZM15 53Q9 45 16 39Q20 47 15 53Z');
  const frame = `<circle cx="50" cy="50" r="45.5" fill="${paper}" stroke="currentColor" stroke-width="3.5"/>
    <circle cx="50" cy="50" r="41.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <circle cx="50" cy="50" r="47.5" fill="none" stroke="currentColor" stroke-width="3.6" stroke-dasharray=".8 6.3"/>` +
    sprig + group('translate(100 0) scale(-1 1)', sprig) +
    star(50, 15, .87) + star(33, 19, .65) + star(67, 19, .65) +
    dot(20, 30, 2.3) + dot(80, 30, 2.3) + glint(50, 86, .71);

  // The same bomb shape is used singly, in pairs and in a pyramid.
  const bomb = (x, y, scale, tilt = 0, band = false, shine = true) =>
    group(`translate(${x} ${y}) rotate(${tilt}) scale(${scale})`,
      line('M0-13Q-2-23 8-21', 3) + glint(11, -21, .88) +
      path('M-5-9V-16H5V-9Z') + dot(0, 0, 13) +
      (shine ? line('M-8-4Q-7-7-4-8', 2.6, paper) : '') +
      (band ? cut('M-13-2H13V4H-13Z') + dot(0, 1, 2.2) : ''));
  const shrink = (scale, art) => group(`translate(50 50) scale(${scale}) translate(-50 -50)`, art);
  const rail = shrink(.86, tile(29, 29, 42, 8) +
    cut('M28 41H72V59H28Z') +
    path('M18 50L34 39V46H41V54H34V61ZM82 50L66 39V46H59V54H66V61Z') + dot(50, 50, 5) +
    line('M38 35H51', 2.6, paper));
  const flash = path('M0-17 4-9 13-13 10-4 18 0 10 4 14 13 4 10 0 18-4 9-14 13-10 4-18 0-9-4-13-13-4-9Z') +
    cut('M0-10 2-3 9-1 3 2 1 10-2 3-10 1-3-2Z');

  const names = [
    '네 잎 큐브', '폭탄의 길', '이어진 고리', '두 빛깔',
    '여섯 꽃잎', '수평선', '십자 불꽃', '쌍둥이 폭탄', '하늘길',
    '이슬 방울', '불꽃 축제', '여덟 조각', '무지개', '폭탄 삼총사',
    '첫눈 송이', '쌍둥이 설산', '갈라진 빙벽', '서리 폭탄', '눈길 발자국',
    '수정 숲', '빙하의 보석', '겹겹이 얼음', '쇄빙 불꽃', '알프스 정상',
    '두 잎 새싹', '담쟁이 길', '불꽃 장미', '황금 열쇠', '덩굴 고리',
    '교차 열쇠', '축제의 분수', '네 잎 클로버', '비밀의 문', '왕관의 비밀',
    '쌍둥이별', '오각 별자리', '별의 궤도', '별빛 나침반', '별의 탄생',
    '별똥별', '고리 행성', '초승달의 밤', '소용돌이 은하', '별빛 정원'
  ];
  const reflect = art => art + group('translate(100 0) scale(-1 1)', art);
  const ring = (x, y, r, width) => dot(x, y, r) + dot(x, y, r-width, paper);
  // Each stamp keeps its silhouette and all negative space inside the laurel.
  const snow = repeat(6, line('M50 50V24M43 30L50 37L57 30', 4.8)) +
    dot(50, 50, 9) + dot(50, 50, 4.5, paper);
  const footprint = path('M-7-5C-7-18 7-18 7-5L6 3H-6ZM-6 6H6V10Q6 15 0 15Q-6 15-6 10Z') +
    line('M-3-7Q-3-10 0-10', 2.2, paper);
  const crystal = path('M0-24L8-15V10L0 18L-8 10V-15Z') +
    cut('M0-18L4-13V8L0 11ZM-3-12V-2L-5 1V-10Z');
  const keyhole = dot(50, 53, 5.5, paper) + cut('M47 55H53L55 65H45Z');
  const smallKey = ring(50, 31, 8, 4.5) + line('M50 39V73M50 70H57M50 62H55', 5);
  const sparkle = (x, y, scale) => group(`translate(${x} ${y}) scale(${scale})`, flash);
  const orbit = line('M25 53A25 25 0 0 1 63 29', 5) + path('M62 21L69 36L52 35Z');
  const designs = {
    // Four matching tiles, a line bomb and a two-link cascade.
    7: ['#c33548', repeat(4, tile(29, 29, 19, 5) + dot(38.5, 38.5, 4, paper))],
    8: ['#205f98', bomb(47, 58, 1.36, 6, true)],
    9: ['#ad521e', shrink(.85, group('rotate(-36 50 50)',
      line('M45 43C38 33 20 38 20 50S37 67 45 57M55 43C62 33 80 38 80 50S63 67 55 57M37 50H63', 7))) +
      line('M30 30L35 35M65 65L70 70', 3.5)],
    10: ['#853ea1',
      group('rotate(-13 38 45)', tile(24, 30, 30, 6) + dot(39, 45, 7.5, paper)) +
      group('rotate(12 59 56)', `<rect x="42" y="39" width="33" height="33" rx="7" stroke="${paper}" stroke-width="3"/>` +
        cut('M58.5 65C55 62 44 53 51 48Q55 45 58.5 50Q63 45 67 48C73 54 63 62 58.5 65'))],
    // Six petals, horizontal line, intersecting lines, twins, vertical line.
    11: ['#067c67', repeat(6, path('M50 41Q34 24 50 23Q66 24 50 41')) + dot(50, 50, 6)],
    12: ['#2861b1', rail],
    13: ['#b33364', path('M41 23H59V40H77V60H59V77H41V60H23V40H41Z') +
      cut('M50 35 55 45 65 50 55 55 50 65 45 55 35 50 45 45Z') +
      repeat(4, line('M30 30L35 35', 4))],
    14: ['#7951b5', bomb(35.5, 56, .98, -17) +
      group('translate(100 0) scale(-1 1)', bomb(35.5, 56, .98, -17))],
    15: ['#00798f', group('rotate(90 50 50)', rail)],
    // Two colours, a double detonation, eight tiles, a rainbow and three bombs.
    16: ['#c14c27', shrink(.92, path('M40 22C38 31 23 41 23 53A17 17 0 0 0 57 53C57 41 43 30 40 22Z' +
      'M68 36C66 42 59 51 59 57A10 10 0 0 0 79 57C79 50 71 42 68 36Z') +
      line('M30 52Q30 58 36 61', 4, paper) + dot(65, 57, 2.3, paper))],
    17: ['#c3283a', group('translate(39 40) scale(.84)', flash) + group('translate(61 60) scale(.84)', flash) +
      line('M34 61L29 66M66 39L71 34', 3.5)],
    18: ['#417636', repeat(4, tile(28, 28, 12, 3) + tile(44, 28, 12, 3)) + glint(50, 50, 1.2)],
    19: ['#7041ba', tile(28, 28, 44, 8) +
      line('M33 54A17 17 0 0 1 67 54M39 54A11 11 0 0 1 61 54M45 54A5 5 0 0 1 55 54', 3.5, paper) +
      cut('M28 56H72V59H28ZM38 63H62V66H38Z')],
    20: ['#115c85', bomb(50, 42, .77, -4) + bomb(37.5, 62, .79, -37) +
      group('translate(100 0) scale(-1 1)', bomb(37.5, 62, .79, -37))],

    // Alps. Cutouts in the cool inks show snow caps, ice facets and cracks.
    21: ['#1472ab', snow],
    22: ['#176777', path('M24 62L42 27L54 48L62 35L76 62Z') +
      cut('M34 49L42 36L50 49L45 47L42 51L39 47ZM57 51L62 43L68 53L62 50L59 53Z') +
      line('M35 69H65', 3.5) + glint(62, 28, .78)],
    23: ['#354e96', tile(28, 28, 44, 7) +
      cut('M50 27H58L47 45L60 44L44 73H39L50 51L38 52Z') +
      line('M33 41V37Q33 33 37 33H42M59 67H63Q67 67 67 63V59', 3, paper)],
    24: ['#006f99', bomb(48, 56, 1.48, 3, false, false) +
      group('translate(-2 6)', shrink(.5, repeat(6, line('M50 50V26M43 31L50 39L57 31', 5.4, paper))))],
    25: ['#5d49a2', group('translate(40 59) rotate(-17)', footprint) +
      group('translate(59 40) rotate(14)', footprint) + glint(35, 35) + glint(65, 64, .84)],
    26: ['#1a617d', reflect(group('translate(33 55) rotate(-24) scale(.77)', crystal)) +
      group('translate(50 46)', crystal) + line('M41 71H59', 4)],
    27: ['#086c73', path('M23 44L34 30H66L77 44L50 73Z') +
      cut('M29 43H39L43 34H36ZM44 43H56L52 34H48ZM61 43H71L64 34H57ZM44 48H56L50 65Z') +
      reflect(glint(28, 59, .7))],
    28: ['#365897', shrink(.92, path('M24 37L50 24L76 37L50 50ZM24 42L48 54V63L24 51ZM76 42L52 54V63L76 51Z' +
      'M24 56L48 68V76L24 64ZM76 56L52 68V76L76 64Z') + cut('M36 37L50 30L55 32L41 39Z'))],
    29: ['#7042a2', sparkle(50, 50, 1.06) +
      repeat(4, path('M46 23L53 25L49 32ZM29 32L38 29L35 38Z'))],
    30: ['#17518d', path('M26 65L38 46L42 51L51 36L61 52L65 47L74 65Z') +
      cut('M42 58L51 43L60 58L54 55L51 59L48 55Z') + line('M51 38V23M35 71H65', 3.5) +
      path('M51 23L70 28L51 34Z') + glint(34, 35)],

    // Royal garden. Leaves and scrolls echo the vines around the gates.
    31: ['#287345', path('M46 52Q24 55 23 32Q46 30 46 52ZM52 55Q52 27 77 29Q78 55 52 55Z') +
      line('M50 71Q50 58 41 47M49 62L58 49M37 72H63', 4.5) +
      line('M32 40L39 46M67 38L60 47', 3, paper)],
    32: ['#0b776c', line('M35 71Q57 69 51 50T63 27M48 64L62 57M52 55L38 48', 4) +
      path('M44 43Q23 43 29 59Q42 60 44 43ZM57 62Q58 44 76 46Q76 62 57 62ZM51 43Q38 41 39 26Q53 27 51 43Z') +
      glint(65, 36, .8)],
    33: ['#b12a54', group('translate(0 -7)', repeat(6, path('M50 51C32 39 46 23 54 27Q65 32 50 51Z')) +
      line('M61 48C63 37 48 33 42 41C34 51 45 63 55 57Q63 50 52 46Q45 46 49 51', 3.4, paper)) +
      reflect(path('M48 73Q28 74 27 59Q42 58 48 73Z'))],
    34: ['#ac5714', group('rotate(42 50 50)', ring(50, 36, 13, 6.5) +
      line('M50 48V76M50 72H61M50 62H58', 7)) + glint(32, 35) + glint(67, 62, .8)],
    35: ['#1b7151', group('rotate(-35 50 50)',
      line('M45 41H35A9 9 0 0 0 35 59H45M55 41H65A9 9 0 0 1 65 59H55M41 50H59', 6)) +
      path('M46 42Q25 41 28 27Q44 25 46 42ZM54 58Q75 59 72 73Q56 75 54 58Z') +
      line('M35 33l6 5M65 67l-6-5', 2.5, paper)],
    36: ['#7249a7', reflect(group('rotate(42 50 50)', smallKey)) + glint(50, 29, .83)],
    37: ['#12689d', reflect(line('M50 54C50 20 25 29 26 44', 4) + dot(27, 49, 2.7)) +
      path('M25 54H75Q71 65 53 65V70H63V74H37V70H47V65Q29 65 25 54Z') +
      line('M50 54V37', 4) + glint(50, 29, 1.2)],
    38: ['#377438', group('rotate(-12 50 50)', repeat(4,
      path('M50 49C30 34 42 19 50 29C58 19 70 34 50 49Z') + line('M50 36V44', 2.8, paper))) +
      line('M52 53Q61 65 69 66', 4.5) + dot(50, 50, 4, paper)],
    39: ['#964172', path('M28 69V45A22 22 0 0 1 72 45V69H64V45A14 14 0 0 0 36 45V69Z') +
      line('M31 72H69', 4) + glint(50, 51, 1.64) + dot(50, 28, 2.5, paper)],
    40: ['#a4491c', path('M24 38L39 47L50 29L61 47L76 38L69 65H31Z') +
      dot(25, 38, 4) + dot(75, 38, 4) + dot(50, 28, 4) + line('M34 71H66', 5) +
      group('translate(10 10) scale(.8)', keyhole)],

    // Starlight. Large negative spaces separate stars from their orbits.
    41: ['#5e4eac', line('M38 59L62 40', 5) + star(38, 59, 2.6) +
      star(62, 40, 2.6) + glint(35, 32, .83) + glint(67, 67, .8)],
    42: ['#26669b', repeat(5, line('M50 30L69 44', 3.7) + star(50, 30, 1.53)) + glint(50, 50, 1.2)],
    43: ['#6941a1', shrink(.92, orbit + group('rotate(180 50 50)', orbit)) + star(50, 50, 2.45)],
    44: ['#25538d', ring(50, 50, 22, 3.6) +
      repeat(4, path('M50 21L58 50H42Z')) + dot(50, 50, 6, paper)],
    45: ['#9a3576', bomb(47, 56, 1.39, 7, false, false) +
      group('translate(47 56) scale(1.95)', cut('M0-6 1.8-2 6-1.6 2.9 1.3 3.7 5.5 0 3.4-3.7 5.5-2.9 1.3-6-1.6-1.8-2Z')) +
      glint(27, 39, .72) + glint(71, 58, .7)],
    46: ['#82469c', star(62, 41, 2.72) +
      line('M47 43Q34 46 25 55M50 50Q38 55 31 64M55 56Q45 61 40 71', 4.25) + glint(37, 32)],
    47: ['#314995', group('rotate(-28 50 50)', dot(50, 50, 19) +
      line('M31 45Q2 62 53 57Q93 50 69 45', 8, paper) +
      line('M30 45Q5 61 53 56Q91 50 70 45', 4)) + glint(31, 31, .76) + dot(69, 68, 3)],
    48: ['#7443a6', path('M50 25A25 25 0 1 0 75 57A23 23 0 0 1 50 25Z') +
      star(62, 40, 1.77) + glint(73, 30, .63)],
    49: ['#4351a3', repeat(3, line('M50 40C35 40 31 63 46 75', 6) +
      dot(56, 76, 2.5)) + glint(50, 50, .9)],
    50: ['#8e356a', repeat(10, path('M50 51Q36 32 50 22Q64 32 50 51Z')) +
      dot(50, 50, 17, paper) + star(50, 50, 2.25)]
  };

  function svg(n) {
    if (!Object.prototype.hasOwnProperty.call(designs, n)) return '';
    const [ink, icon] = designs[n];
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true" focusable="false" color="${ink}" fill="currentColor" stroke-linecap="round" stroke-linejoin="round">${frame}${icon}</svg>`;
  }
  const name = n => Object.prototype.hasOwnProperty.call(designs, n) ? names[n-7] : '';
  root.StampArt = Object.freeze({svg, name});
})(window);
