// ===== ГРАФИКА: объёмные спрайты, мягкие тени, декор, эффекты =====
const bakeFlat = bake;
bake = function (key, rows, pal) {
  if (cache['v' + key]) return cache['v' + key];
  const c = bakeFlat(key, rows, pal), g = c.getContext('2d');
  // свет сверху слева, тень снизу справа (только внутри контура)
  rows.forEach((row, j) => [...row].forEach((p, i) => {
    if (p === '.') return;
    const air = (a, b) => !rows[b] || !rows[b][a] || rows[b][a] === '.';
    const col = air(i, j - 1) || air(i - 1, j) ? '#ffffff55' : air(i, j + 1) || air(i + 1, j) || j > rows.length * 0.7 ? '#10103055' : null;
    if (col) { g.fillStyle = col; g.fillRect(i + 1, j + 1, 1, 1); }
  }));
  return (cache['v' + key] = c);
};
stamp = function (im, p, k) {
  const a = p.x - cam.x, b = p.y - cam.y, w = im.width * k, h = im.height * k;
  x.imageSmoothingEnabled = false;
  x.fillStyle = '#0a153045';
  x.beginPath(); x.ellipse(a, b + h / 2 - 1, w * 0.4, 2.5, 0, 0, 7); x.fill();
  const bob = Math.sin(t * 3 + p.x) > 0.6 ? 1 / 3 : 0;
  x.drawImage(im, snap(a - w / 2), snap(b - h / 2 - bob), w, h);
};

const loadFlat = load;
load = function () {
  loadFlat();
  const g = ground.getContext('2d');
  let s = level * 97;
  const r = (n) => (s = (s * 16807) % 2147483647) % n;
  const oval = (c, a, b, w, h) => { g.fillStyle = c; g.beginPath(); g.ellipse(a, b, w, h, 0, 0, 7); g.fill(); };
  const theme = L().theme;
  for (let n = 0; n < 70; n++) {
    const a = r(WW), b = r(WH), w = 5 + r(9);
    // сугроб с тенью и бликом
    oval('#5f7fb040', a + 1, b + 2, w, w * 0.4);
    oval('#f4f9ffb0', a, b, w, w * 0.4);
    oval('#ffffff', a - w / 3, b - 1, w / 3, 1);
    if (n % 3) continue;
    const c = r(WW), d = r(WH);
    g.fillStyle = theme === 'palace' ? '#8fe3ff' : theme === 'factory' ? '#d85a5a' : '#2f7a5a';
    for (let i = -2; i <= 2; i++) g.fillRect(c + i * 2, d - 6 + Math.abs(i) * 2, 2, 7 - Math.abs(i) * 2);
    g.fillStyle = '#ffffff'; g.fillRect(c, d - 7, 2, 2);
  }
};

let sparks = [], lastGot = 0, lastBoss = 0;
function burst(p, color) {
  for (let i = 0; i < 14; i++) sparks.push({ x: p.x, y: p.y, vx: rnd(80) - 40, vy: rnd(80) - 55, l: 0.4 + rnd(0.3), color });
}
let drawnAt = 0;
const drawFlat = draw;
draw = function () {
  drawFlat();
  if (!OPT.hq || st !== 'play') return;
  const dt = Math.min(Math.max(t - drawnAt, 0), 0.05);
  drawnAt = t;
  if (got > lastGot) burst(hero, '#ffd84a');
  if (fight && bossHp < lastBoss) burst(boss, '#9fe8ff');
  lastGot = got; lastBoss = fight ? bossHp : 0;
  sparks = sparks.filter((s) => (s.l -= dt) > 0);
  for (const s of sparks) {
    s.x += s.vx * dt; s.y += s.vy * dt; s.vy += 90 * dt;
    box(s.color, s.x - cam.x, s.y - cam.y, 2, 2);
  }
  // мерцающая звезда на ёлке и огоньки подарков
  const star = (p, dy, r) => {
    const a = p.x - cam.x, b = p.y - cam.y + dy;
    box('#fff3a0', a - r, b, r * 2 + 1, 1); box('#fff3a0', a, b - r, 1, r * 2 + 1);
  };
  if (L().kind === 'gifts' && !fight) star(TREE, -36, 3 + Math.round(Math.sin(t * 5)));
  gifts.forEach((p, i) => Math.sin(t * 4 + i * 2) > 0.7 && star({ x: p.x + 5, y: p.y }, -5, 2));
  const v = x.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.65);
  v.addColorStop(0, '#0000'); v.addColorStop(1, '#05082060');
  x.fillStyle = v; x.fillRect(0, 35, W, H - 35);
};
load();
