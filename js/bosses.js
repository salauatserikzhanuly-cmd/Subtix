// ===== ПРОДОЛЖЕНИЕ: новые враги (турель, летучая мышь), ветер, сосульки, боссы 6-10, награда =====
Object.assign(FACE, { Метелица: 'metel', Голем: 'golem', Двойник: 'mirror', Хранитель: 'keeper', Стужа: 'queen',
  Карлыгаш: 'vend', Борис: 'miner', Ерлан: 'fisher', Мирас: 'apprentice', Снегурочка: 'snegur' });

// --- спрайты врагов ---
function foeSprite(f) {
  if (f.type === 'wolf') return bake('wolf', WOLF, { a: '#6f86b8', k: '#ff4a4a', w: '#eef6ff' });
  if (f.type === 'bat') return bake('bat', BAT, { a: '#4a3a7a', r: '#ff4a4a' });
  if (f.type === 'turret') return bake('turret', TURRET, { b: '#5ab8f0', w: '#e8fbff', k: '#2b3350' });
  return bake('snowman', SNOWMAN, COL);
}

// --- поведение турелей (стоят и стреляют крестом) и летучих мышей (быстро кружат) ---
const isSpecial = (f) => f.type === 'bat' || f.type === 'turret';
const foeAIBase = foeAI;
foeAI = function (dt) {
  const sp = foes.filter(isSpecial);
  if (sp.length) foes = foes.filter((f) => !isSpecial(f));
  foeAIBase(dt);
  if (!sp.length) return;
  foes = foes.concat(sp);
  for (const f of sp) {
    f.cd -= dt;
    const d = dist(f, hero);
    if (f.type === 'bat') {
      f.ph += dt * 5;
      const to = toward(f, hero, 48 + level * 2);
      f.x = clamp(f.x + to.x * dt + Math.cos(f.ph) * 30 * dt, 8, WW - 8);
      f.y = clamp(f.y + to.y * dt + Math.sin(f.ph * 1.3) * 30 * dt, 8, WH - 8);
    } else if (f.cd <= 0 && d < 170) {
      f.cd = 2.2;
      f.a = (f.a || 0) + 0.4;
      for (let i = 0; i < 4; i++) coal.push({ x: f.x, y: f.y, vx: Math.cos(f.a + i * 1.571) * 50, vy: Math.sin(f.a + i * 1.571) * 50, snow: true });
    }
    if (d < 9) hurt();
  }
};

// --- механики: ветер и падающие сосульки ---
let ice2 = [], iceT = 1, bsA = 0;
const loadM = load;
load = function () {
  loadM();
  ice2 = []; iceT = 1; bsA = 0;
  const Lv = L();
  const add = (type, n, hp) => {
    for (let i = 0; i < n; i++) {
      const f = { type, x: 20 + rnd(320), y: 20 + rnd(400), hp, cd: 1 + rnd(2), ph: rnd(6), a: rnd(6) };
      while (blocked(f.x, f.y) || dist(f, hero) < 80) { f.x = 20 + rnd(320); f.y = 20 + rnd(400); }
      foes.push(f);
    }
  };
  add('turret', Lv.turrets || 0, 4);
  add('bat', Lv.bats || 0, 1);
};
const updateM = update;
update = function (dt) {
  updateM(dt);
  if (st !== 'play') return;
  const Lv = L();
  if (Lv.wind) {
    const nx = clamp(hero.x + Math.sin(t * 0.5) * Lv.wind * dt, 8, WW - 8);
    if (!blocked(nx, hero.y)) hero.x = nx;
  }
  if (Lv.icicles) {
    if ((iceT -= dt) <= 0) {
      iceT = 1.6;
      ice2.push({ x: clamp(hero.x + rnd(90) - 45, 12, WW - 12), y: clamp(hero.y + rnd(90) - 45, 12, WH - 12), t: 1 });
    }
    for (const c of ice2) if ((c.t -= dt) <= 0) {
      c.done = true;
      if (dist(c, hero) < 14) hurt();
      fx2.push({ k: 'ring', x: c.x, y: c.y, t: 0, max: 0.3, r: 14, c: '#bfe8ff' });
    }
    ice2 = ice2.filter((c) => !c.done);
  }
};
const drawM = draw;
draw = function () {
  drawM();
  if (st === 'title') return;
  x.setTransform(3, 0, 0, 3, 0, 0);
  for (const c of ice2) {
    x.fillStyle = `rgba(255,60,60,${0.25 + (1 - c.t) * 0.4})`;
    x.beginPath(); x.arc(c.x - cam.x, c.y - cam.y, 14 * (1.1 - c.t * 0.4), 0, 7); x.fill();
  }
  if (L().wind && st === 'play') txt(Math.sin(t * 0.5) > 0 ? 'ветер →' : '← ветер', W - 6, 38, 8, '#bfe8ff', 'right');
};

// --- новые боссы ---
const bossBase = bossAI;
bossAI = function (dt) {
  const B = BOSS[L().boss];
  if (!['spiral', 'slam', 'mirror', 'clock', 'final'].includes(B.type)) return bossBase(dt);
  const p = bossHp > B.hp * 0.66 ? 1 : bossHp > B.hp * 0.33 ? 2 : 3;
  const shot = (vx, vy) => coal.push({ x: boss.x, y: boss.y, vx, vy, snow: true });
  const ring = (n, sp, off = 0) => { for (let i = 0; i < n; i++) shot(Math.cos(off + (i / n) * 6.283) * sp, Math.sin(off + (i / n) * 6.283) * sp); };
  const fan = (sp) => { const a = toward(boss, hero, sp); for (let i = -p; i <= p; i++) { const c = Math.cos(i * 0.23), s = Math.sin(i * 0.23); shot(a.x * c - a.y * s, a.x * s + a.y * c); } };
  const snowman = () => foes.length < 4 && foes.push({ type: 'snow', x: boss.x, y: boss.y + 20, hp: 2, cd: 2, ph: 0, a: 0 });
  thr -= dt;
  if (B.type === 'spiral') { // Метелица: вращающийся поток снега
    boss.x = 180 + Math.sin((sway += dt * 0.5)) * 80;
    if (thr <= 0) { thr = 0.14 - p * 0.015; bsA += 0.55; const v = 45 + p * 8; shot(Math.cos(bsA) * v, Math.sin(bsA) * v); if (p > 1) shot(-Math.cos(bsA) * v, -Math.sin(bsA) * v); }
  } else if (B.type === 'slam') { // Голем: идёт на героя и бьёт кольцом
    const to = toward(boss, hero, 16 + p * 5);
    boss.x = clamp(boss.x + to.x * dt, 30, WW - 30); boss.y = clamp(boss.y + to.y * dt, 260, 470);
    if (thr <= 0) { thr = 3 - p * 0.5; ring(8 + p * 4, 55, rnd(6)); if (p >= 2) snowman(); }
  } else if (B.type === 'mirror') { // Двойник: появляется рядом и стреляет веером
    if (thr <= 0) { thr = 2.2 - p * 0.35; boss.x = clamp(hero.x + (rnd(2) - 1) * 90, 30, WW - 30); boss.y = clamp(hero.y - 90 - rnd(40), 250, 430); fan(60 + p * 10); }
  } else if (B.type === 'clock') { // Хранитель: вращающиеся стрелки
    boss.x = 180 + Math.sin((sway += dt * 0.3)) * 50; bsA += dt * 1.2;
    if (thr <= 0) { thr = 0.22; const n = 2 + p; for (let k = 0; k < n; k++) shot(Math.cos(bsA + (k * 6.283) / n) * 48, Math.sin(bsA + (k * 6.283) / n) * 48); }
  } else { // Стужа: три фазы, смешивает все приёмы
    boss.x = 180 + Math.sin((sway += dt * 0.45)) * 70;
    if (thr <= 0) {
      thr = [1.8, 1.3, 0.9][p - 1]; volley++;
      const m = volley % 3;
      if (m === 0) ring(10 + p * 3, 52, (bsA += 0.3)); else if (m === 1) fan(62); else if (p > 1) snowman(); else ring(6, 40, rnd(6));
    }
  }
  if (dist(hero, boss) < 16) hurt();
};

// --- награда за прохождение: золотой герой и монеты ---
const bossDownM = bossDown;
bossDown = function () {
  bossDownM();
  if (L().final) {
    Save.update((d) => { d.prize = true; d.coins += 500; });
  }
};
