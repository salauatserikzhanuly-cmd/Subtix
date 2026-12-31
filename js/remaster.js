// ===== РЕМАСТЕР: панель интерфейса, повороты героев, следы и снежная пыль, вспышка урона =====
window.HUD2 = true; // отключает старый текстовый интерфейс в render.js

const puffs = [];
let stepT = 0, side = 1, flash = 0;

// --- персонажи смотрят в сторону движения (p.fl = true: влево) ---
const personRight = person;
person = function (name, p, walk, k = 1) {
  if (!p.fl) return personRight(name, p, walk, k);
  const px = snap(p.x - cam.x);
  x.save();
  x.translate(px, 0);
  x.scale(-1, 1);
  x.translate(-px, 0);
  personRight(name, p, walk, k);
  x.restore();
};

// --- вспышка при ударе ---
const hurtPlain = hurt;
hurt = function () {
  const before = inv;
  hurtPlain();
  if (inv > before) flash = 0.3;
};

// --- следы на снегу и снежная пыль под ногами ---
const updatePlain = update;
update = function (dt) {
  updatePlain(dt);
  if (st !== 'play') return;
  flash = Math.max(0, flash - dt);
  if (vel.x < -6) hero.fl = true;
  else if (vel.x > 6) hero.fl = false;
  for (const f of foes) f.fl = hero.x < f.x;
  if (fight) boss.fl = hero.x < boss.x;
  if (Math.hypot(vel.x, vel.y) > 15 && (stepT -= dt) <= 0) {
    stepT = 0.16;
    side = -side;
    ground.getContext('2d').fillStyle = '#9fb6da';
    ground.getContext('2d').fillRect(Math.round(hero.x - 1 + side * 2), Math.round(hero.y + 6), 2, 2);
    puffs.push({ x: hero.x, y: hero.y + 7, vx: rnd(16) - 8, vy: -rnd(14), l: 0.5 });
  }
  for (const p of puffs) { p.x += p.vx * dt; p.y += p.vy * dt; p.l -= dt; }
  while (puffs.length && puffs[0].l <= 0) puffs.shift();
};

// --- панель сверху: сердца, подарки, полоса босса ---
const HEART = ['.xx.xx.', 'xxxxxxx', 'xxxxxxx', '.xxxxx.', '..xxx..', '...x...'];
function txt(s, a, b, size, col, align = 'left') {
  x.font = `bold ${size}px monospace`;
  x.textAlign = align;
  x.fillStyle = COL.k; x.fillText(s, a + 1, b + 1);
  x.fillStyle = col; x.fillText(s, a, b);
}
function hud2() {
  if (st === 'title') return;
  x.fillStyle = '#2a1a12d9'; x.fillRect(0, 0, W, 22);
  x.fillStyle = '#8a5a32'; x.fillRect(0, 22, W, 2);
  const maxHp = Math.max(CFG.hp[OPT.mode], hp), blink = hp <= 1 && Math.floor(t * 4) % 2;
  for (let i = 0; i < maxHp; i++)
    HEART.forEach((row, j) => [...row].forEach((c, a) => {
      if (c === 'x') box(i < hp ? (blink ? '#ffffff' : '#e03a4a') : '#4a2a30', 5 + i * 9 + a, 7 + j, 1, 1);
    }));
  txt(L().name, W / 2 - 2, 15, L().name.length > 12 ? 6 : 8, COL.y, 'center');
  if (!fight) {
    x.drawImage(bake('gift', PRESENT, COL), W - 46, 5);
    txt(`${got}/${need}`, W - 30, 16, 9, got === need ? COL.y : COL.w);
  } else {
    const B = BOSS[L().boss], r = clamp(bossHp / B.hp, 0, 1);
    x.fillStyle = '#141427'; x.fillRect(19, 28, 142, 9);
    x.fillStyle = '#5a1a22'; x.fillRect(21, 30, 138, 5);
    x.fillStyle = r > 0.33 ? '#e03a4a' : '#ff8a2a'; x.fillRect(21, 30, Math.round(138 * r), 5);
    txt(B.name, W / 2, 46, 8, COL.w, 'center');
  }
}

const drawPlain = draw;
draw = function () {
  drawPlain();
  x.setTransform(3, 0, 0, 3, 0, 0);
  for (const p of puffs) box('#ffffff' + Math.round(clamp(p.l * 2, 0, 1) * 255).toString(16).padStart(2, '0'), p.x - cam.x, p.y - cam.y, 2, 2);
  if (flash > 0) { x.fillStyle = `rgba(255,50,60,${flash})`; x.fillRect(0, 0, W, H); }
  hud2();
};
