// ===== АРСЕНАЛ: оружие, способности (E, R), монеты и улучшения =====
// Цены и параметры оружия: js/config.js. Улучшения: список UP ниже.
const UP = {
  dmg: { name: 'Урон', max: 5, price: 20 },
  hp: { name: 'Жизни', max: 3, price: 40 },
  spd: { name: 'Скорость', max: 4, price: 25 },
  rate: { name: 'Темп стрельбы', max: 5, price: 30 },
};
const upLv = (k) => Save.data.upgrades[k] || 0;
const upCost = (k) => UP[k].price * (upLv(k) + 1);
const dm = () => 1 + 0.1 * upLv('dmg');
const owned = (i) => {
  const w = CFG.weapons[i];
  return w.price ? Save.data.weapons.includes(i) : (w.from || 1) <= level;
};
const addCoins = (n) => n > 0 && Save.update((d) => { d.coins += n; });
const BASE = { heroSpeed: CFG.heroSpeed, fastSpeed: CFG.fastSpeed };
let cdN = 0, cdS = 0, shieldT = 0, fx2 = [], mines = [];

function hitFoe(f, d) {
  f.hp -= d;
  beep(260, 0.05, 0.04);
  const i = foes.indexOf(f);
  if (f.hp <= 0 && i >= 0) foes.splice(i, 1);
}
function hitBoss(d) {
  if (!fight) return;
  beep(330, 0.06, 0.04);
  if ((bossHp -= d) <= 0) bossDown();
}
const hitAny = (t, d) => (t === boss ? hitBoss(d) : hitFoe(t, d));

// --- способности ---
function nova() {
  if (st !== 'play' || cdN > 0) return;
  cdN = 9;
  beep(180, 0.4, 0.08, 'sawtooth');
  for (const f of [...foes]) if (dist(f, hero) < 72) { hitFoe(f, 2 * dm()); const a = toward(hero, f, 40); f.x += a.x; f.y += a.y; }
  if (fight && dist(boss, hero) < 82) hitBoss(3 * dm());
  coal = coal.filter((s) => dist(s, hero) > 72);
  fx2.push({ k: 'ring', x: hero.x, y: hero.y, t: 0, max: 0.5, r: 72, c: '#bfe8ff' });
}
function shield() {
  if (st !== 'play' || cdS > 0) return;
  cdS = 16;
  shieldT = 3;
  beep(660, 0.2, 0.05);
}

// --- стрельба: обычные снаряды, бумеранг, мины, цепная молния ---
shoot = function (dt) {
  const w = CFG.weapons[wp];
  const all = fight ? [boss] : foes;
  for (const f of all) { // скорость цели нужна, чтобы стрелять с упреждением
    f.vx = dt > 0 ? (f.x - (f.lx ?? f.x)) / dt : 0;
    f.vy = dt > 0 ? (f.y - (f.ly ?? f.y)) / dt : 0;
    f.lx = f.x; f.ly = f.y;
  }
  fire -= dt;
  if (fire > 0) return;
  let best, bd = w.range || (fight ? 150 : 100);
  for (const f of all) { const d = dist(f, hero); if (d < bd) { bd = d; best = f; } }
  if (!best) return;
  fire = w.rate * (sUsed ? 0.75 : 1) * (1 - 0.06 * upLv('rate'));
  const sp = w.speed || 100, tt = Math.min(bd / sp, 0.7), a = toward(hero, { x: best.x + (best.vx || 0) * tt, y: best.y + (best.vy || 0) * tt }, sp), d = w.dmg * dm();
  if (w.type === 'mine') {
    const m = toward(hero, best, Math.min(bd, 70));
    mines.push({ x: hero.x + m.x, y: hero.y + m.y, t: 1.1, r: w.radius, d });
  } else if (w.type === 'chain') {
    let from = hero, left = [...all], pts = [{ x: hero.x, y: hero.y }];
    for (let i = 0; i < w.chain; i++) {
      let nx, nd = w.range;
      for (const f of left) { const q = dist(f, from); if (q < nd) { nd = q; nx = f; } }
      if (!nx) break;
      left.splice(left.indexOf(nx), 1);
      pts.push({ x: nx.x, y: nx.y });
      hitAny(nx, d);
      from = nx;
    }
    fx2.push({ k: 'bolt', pts, t: 0, max: 0.18, c: w.color });
    beep(900, 0.08, 0.03);
  } else {
    const n = w.spread || 1;
    for (let i = 0; i < n; i++) {
      const o = (i - (n - 1) / 2) * 0.3 + (w.jitter ? (rnd(2) - 1) * w.jitter : 0), c = Math.cos(o), s = Math.sin(o);
      balls.push({ x: hero.x, y: hero.y, vx: a.x * c - a.y * s, vy: a.x * s + a.y * c, d, r: w.r, c: w.color,
        pierce: w.pierce, l: w.life || 1.5, boom: w.type === 'boomerang', sp: w.speed });
    }
    beep(520, 0.04, 0.02);
  }
};

nextWeapon = function () {
  do wp = (wp + 1) % CFG.weapons.length; while (!owned(wp));
  wb.textContent = CFG.weapons[wp].name;
};

// --- обновление: бумеранги, мины, монеты ---
const updateBase = update;
update = function (dt) {
  if (st !== 'play') return updateBase(dt);
  CFG.heroSpeed = BASE.heroSpeed * (1 + 0.05 * upLv('spd'));
  CFG.fastSpeed = BASE.fastSpeed * (1 + 0.05 * upLv('spd'));
  const n0 = foes.length, g0 = got, f0 = fight;
  cdN = Math.max(0, cdN - dt); cdS = Math.max(0, cdS - dt); shieldT = Math.max(0, shieldT - dt);
  for (const s of balls) if (s.boom) {
    s.t = (s.t || 0) + dt;
    if (s.t > 0.7) { const a = toward(s, hero, s.sp); s.vx = a.x; s.vy = a.y; }
    if (s.t > 0.75 && dist(s, hero) < 8) s.l = -1;
  }
  updateBase(dt);
  for (const m of mines) {
    if ((m.t -= dt) > 0) continue;
    for (const f of [...foes]) if (dist(f, m) < m.r) hitFoe(f, m.d);
    if (fight && dist(boss, m) < m.r + 10) hitBoss(m.d);
    fx2.push({ k: 'ring', x: m.x, y: m.y, t: 0, max: 0.35, r: m.r, c: '#ffb02e' });
    beep(120, 0.3, 0.1, 'sawtooth');
  }
  mines = mines.filter((m) => m.t > 0);
  for (const e of fx2) e.t += dt;
  fx2 = fx2.filter((e) => e.t < e.max);
  let c = Math.max(0, n0 - foes.length);
  if (!f0 && fight) c = 0;
  c += (got - g0) * 2;
  if (f0 && !fight && bossHp <= 0) c += 20;
  addCoins(c);
};

const hurtOuter = hurt;
hurt = function () { if (shieldT <= 0) hurtOuter(); };
const loadBase = load;
load = function () {
  loadBase();
  if (!owned(wp)) wp = 0;
  hp += upLv('hp');
  cdN = cdS = shieldT = 0; mines = []; fx2 = [];
};

// --- рисование эффектов и кнопки на экране ---
const coinsEl = document.createElement('div'), ab1 = document.createElement('button'), ab2 = document.createElement('button');
coinsEl.id = 'coins'; ab1.id = 'ab1'; ab2.id = 'ab2';
ab1.onclick = nova; ab2.onclick = shield;
hud.append(coinsEl, ab1, ab2);
const setText = (el, s) => { if (el._t !== s) { el._t = s; el.textContent = s; } };
const drawArsenal = draw;
draw = function () {
  drawArsenal();
  x.setTransform(3, 0, 0, 3, 0, 0);
  for (const m of mines) {
    const a = m.x - cam.x, b = m.y - cam.y;
    box(Math.floor(t * 6) % 2 ? '#ff4a4a' : '#ffd84a', a - 3, b - 2, 6, 4);
    box('#5a3820', a - 3, b + 2, 6, 2);
  }
  for (const e of fx2) {
    x.globalAlpha = 1 - e.t / e.max;
    x.strokeStyle = e.c; x.lineWidth = 2; x.beginPath();
    if (e.k === 'ring') x.arc(e.x - cam.x, e.y - cam.y, e.r * (e.t / e.max), 0, 7);
    else e.pts.forEach((p, i) => (i ? x.lineTo(p.x - cam.x, p.y - cam.y + Math.sin(i * 9 + t * 60)) : x.moveTo(p.x - cam.x, p.y - cam.y)));
    x.stroke();
    x.globalAlpha = 1;
  }
  if (shieldT > 0) {
    x.strokeStyle = '#6ad1ff'; x.lineWidth = 1.5; x.beginPath();
    x.arc(hero.x - cam.x, hero.y - cam.y, 13 + Math.sin(t * 10), 0, 7); x.stroke();
  }
  setText(coinsEl, `⭐ ${Save.data.coins}`);
  setText(ab1, cdN > 0 ? `❄ ${Math.ceil(cdN)}` : '❄ Взрыв');
  setText(ab2, cdS > 0 ? `🛡 ${Math.ceil(cdS)}` : '🛡 Щит');
  ab1.disabled = cdN > 0; ab2.disabled = cdS > 0;
};
addEventListener('keydown', (e) => { if (e.code === 'KeyE') nova(); if (e.code === 'KeyR') shield(); });

// --- меню: кнопка «Арсенал» и сам магазин ---
const menuBase = menu;
menu = function (page) {
  menuBase(page);
  if (page === 'main') {
    const b = document.createElement('button');
    b.textContent = '⭐ Арсенал';
    b.onclick = () => menu('shop');
    const btns = ui.querySelectorAll('button');
    ui.insertBefore(b, btns[btns.length - 1]);
  }
  if (page !== 'shop') return;
  const add = (tag, text, fn) => { const e = document.createElement(tag); e.textContent = text; if (fn) e.onclick = fn; ui.append(e); return e; };
  const coins = Save.data.coins;
  add('h1', 'Арсенал');
  add('p', `Монеты: ${coins}`);
  for (const k in UP) {
    const maxed = upLv(k) >= UP[k].max;
    add('button', `${UP[k].name} ${upLv(k)}/${UP[k].max}${maxed ? '' : ' · ' + upCost(k)}`, () => {
      Save.update((d) => { d.coins -= upCost(k); d.upgrades[k] = upLv(k) + 1; });
      menu('shop');
    }).disabled = maxed || coins < upCost(k);
  }
  CFG.weapons.forEach((w, i) => {
    if (!w.price) return;
    if (owned(i)) add('button', '✓ ' + w.name).disabled = true;
    else add('button', `${w.name} · ${w.price}`, () => {
      Save.update((d) => { d.coins -= w.price; d.weapons.push(i); });
      menu('shop');
    }).disabled = coins < w.price;
  });
  add('button', 'Назад', () => menu('main'));
};
