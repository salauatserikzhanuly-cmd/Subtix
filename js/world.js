// ===== МИР: загрузка уровня, расстановка объектов =====
function deco(r) {
  for (const [a, b] of LAMPS) {
    r('#2b3350', a - 1, b - 18, 2, 18);
    r('#2b3350', a - 4, b - 24, 8, 7);
    r('#ffd36b', a - 3, b - 23, 6, 5);
    r('#eef6ff', a - 5, b - 26, 10, 3);
  }
  for (const [a, b] of [
    [105, 120],
    [260, 150],
    [100, 330],
    [270, 420],
    [110, 600],
    [255, 610],
  ]) {
    r('#f4f8ff', a, b, 3, 14);
    for (let i = 0; i < 14; i += 4) r('#d83a3a', a, b + i, 3, 2);
    r('#d83a3a', a, b - 2, 7, 3);
  }
  for (const y of [175, 480])
    for (let a = 8; a < 100; a += 10) {
      r('#8a5a32', a, y, 3, 10);
      r('#8a5a32', a, y + 3, 10, 2);
      r('#eef6ff', a - 1, y - 1, 5, 2);
    }
  for (const [a, b] of [
    [275, 95],
    [85, 290],
    [280, 345],
    [90, 510],
    [230, 90],
  ]) {
    for (let j = 0; j < 18; j++) {
      const h = 1 + (j >> 1);
      r('#1f7a4a', a - h, b + j, h * 2, 1);
    }
    r('#ffd84a', a - 2, b - 3, 4, 4);
    r('#ff4a4a', a - 3, b + 8, 2, 2);
    r('#4ab8ff', a + 2, b + 12, 2, 2);
    r('#ffd84a', a - 5, b + 15, 2, 2);
    r('#5a3820', a - 2, b + 18, 4, 4);
  }
}

function build() {
  const SPOTS = [
    [46, 96],
    [312, 92],
    [66, 236],
    [298, 250],
    [42, 392],
    [318, 400],
    [54, 556],
    [312, 564],
    [182, 130],
  ];
  const walls = ['#e8d3a8', '#c98f62', '#b8c4d8'],
    roofs = ['#b8423a', '#3f6fb0', '#6a4a9c', '#3d8a5a'];
  props = SPOTS.map(([a, b], i) => {
    let im, w, h;
    if (L().theme === 'village' || (L().theme === 'factory' && i % 2 === 0)) {
      im = house(
        L().theme === 'factory' ? '#a8503c' : walls[i % 3],
        L().theme === 'factory' ? '#4a4e6a' : roofs[i % 4],
      );
      w = 46;
      h = 44;
    } else if (L().theme === 'factory') {
      im = crate();
      w = 18;
      h = 12;
    } else if (L().theme === 'palace') {
      im = pillar();
      w = 16;
      h = 10;
    } else {
      im = pine();
      w = 18;
      h = 30;
    }
    return { im, x: a, y: b, w, h };
  });
  solids = props.map((p) => ({ x: p.x - p.w / 2, y: p.y - p.h, w: p.w, h: p.h }));
  // преграды из декора: фонари, трости, заборы, ёлочки и главная ёлка
  const wall = (x, y, w, h) => solids.push({ x, y, w, h });
  for (const [a, b] of LAMPS) wall(a - 3, b - 24, 6, 24);
  for (const [a, b] of [
    [105, 120],
    [260, 150],
    [100, 330],
    [270, 420],
    [110, 600],
    [255, 610],
  ])
    wall(a - 1, b - 2, 7, 16);
  for (const y of [175, 480]) wall(8, y - 1, 95, 11);
  for (const [a, b] of [
    [275, 95],
    [85, 290],
    [280, 345],
    [90, 510],
    [230, 90],
  ])
    wall(a - 7, b, 14, 22);
  if (L().kind === 'gifts') wall(166, 526, 28, 42);
  ground = art(WW, WH, (r) => {
    // базовый цвет снега для каждого уровня
    r(L().ground, 0, 0, WW, WH);

    // ===== DETAIL SNOW TEXTURE REMASTER =====

    // Мелкая зернистость снега
    for (let i = 0; i < 1800; i++) {
      const a = rnd(WW) | 0;
      const b = rnd(WH) | 0;

      const col = ['#eef6ff', '#dceafa', '#c5d9ee', '#f8fbff', '#b8cde5'][i % 5];

      r(col, a, b, i % 4 === 0 ? 3 : 1, 1);
    }

    // Мягкие голубые тени и ледяные пятна
    for (let i = 0; i < 130; i++) {
      const a = rnd(WW) | 0;
      const b = rnd(WH) | 0;
      const w = 8 + (rnd(12) | 0);
      const h = 2 + (rnd(3) | 0);

      r('#b7cce5', a, b, w, h);
      r('#dceafa', a + 2, b - 1, w - 4, 1);
    }

    // Маленькие снежные кристаллы
    for (let i = 0; i < 70; i++) {
      const a = rnd(WW) | 0;
      const b = rnd(WH) | 0;

      r('#ffffff', a, b, 3, 1);
      r('#ffffff', a + 1, b - 1, 1, 3);
      r('#c5d9ee', a + 2, b + 1, 1, 1);
    }

    // Снежные холмики и мягкие сугробы
    for (let i = 0; i < 45; i++) {
      const a = rnd(WW) | 0;
      const b = rnd(WH) | 0;
      const w = 12 + (rnd(22) | 0);

      r('#c5d9ee', a, b, w, 2);
      r('#eaf4ff', a + 2, b - 1, w - 4, 2);
      r('#ffffff', a + 4, b - 2, w - 8, 1);
    }
    if (L().theme === 'lake')
      for (let j = -190; j < 190; j++) {
        const half = Math.sqrt(1 - (j / 190) ** 2) * 135;
        r('#7fbfe6', 180 - half, 300 + j, half * 2, 1);
        if (j % 23 === 0) r('#cdeeff', 180 - half * 0.6, 300 + j, half * 0.7, 1);
      }
    else
      for (let b = 20; b < 580; b += 6) {
        const a = 180 + Math.sin(b / 60) * 22;
        r('#a9bfde', a - 14, b, 28, 6);
        r('#bdd0ea', a - 10 + (b % 12), b + 2, 4, 2);
      }
    for (let i = 0; i < 60; i++) {
      const a = rnd(WW) | 0,
        b = rnd(WH) | 0;
      r('#9fb6da', a, b + 3, 10, 2);
      r('#f4f9ff', a + 1, b, 8, 3);
    }
    deco(r);
  });
}

function load() {
  hero = { x: 180, y: 520 };
  vel = { x: 0, y: 0 };
  hp = CFG.hp[OPT.mode];
  if (CFG.weapons[wp].from > level) wp = 0;
  got = 0;
  inv = 2;
  fire = 0;
  thr = 1.5;
  bossHp = BOSS[L().boss].hp;
  boss = { x: 180, y: 380 };
  fight = L().kind === 'boss';
  met = false;
  need = L().gifts;
  pg = 0;
  zUsed = false;
  sUsed = false;
  msgT = 0;
  balls = [];
  coal = [];
  start = null;
  stick = { x: 0, y: 0 };
  gifts = Array.from({ length: need }, () => ({ x: 30 + rnd(300), y: 30 + rnd(440) }));
  const mk = (type) => ({
    type,
    x: 20 + rnd(320),
    y: 20 + rnd(400),
    hp: 2,
    cd: 1 + rnd(2),
    ph: rnd(6),
    a: rnd(6),
  });
  foes =
    L().kind === 'gifts'
      ? [
          ...Array.from({ length: L().snowmen }, () => mk('snow')),
          ...Array.from({ length: L().wolves }, () => mk('wolf')),
        ]
      : [];
  build();
  for (const g of gifts)
    while (blocked(g.x, g.y)) {
      g.x = 30 + rnd(300);
      g.y = 30 + rnd(440);
    }
  for (const e of foes)
    while (blocked(e.x, e.y)) {
      e.x = 20 + rnd(320);
      e.y = 20 + rnd(400);
    }
}
