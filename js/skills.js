// ===== СПОСОБНОСТИ БОССОВ: у каждого своя. Меняйте паузы (cd) и длительность здесь =====
const SKILL = {
  hmur: { name: 'Чёрная туча', cd: 9 },
  elf: { name: 'Ледяные шипы', cd: 7 },
  jack: { name: 'Заморозка!', cd: 11 },
  king: { name: 'Королевское кольцо', cd: 8 },
  santa: { name: 'Мешок игрушек', cd: 4.5 },
  metel: { name: 'Порыв метели', cd: 8 },
  golem: { name: 'Камнепад', cd: 6 },
  mirror: { name: 'Зазеркалье: управление наоборот', cd: 10 },
  keeper: { name: 'Стоп, время!', cd: 9 },
  queen: { name: 'Власть Стужи', cd: 6 },
};
let fxs, zones, toys;
function resetSkills() {
  fxs = { cd: 4, freeze: 0, dark: 0, mirror: 0, slow: 0, gust: 0, gx: 0, sayT: 0, say: '' };
  zones = []; toys = [];
}
resetSkills();
const say = (s) => { fxs.say = s; fxs.sayT = 1.8; };
// новая попытка всегда начинается без заморозки и прочих эффектов
const loadSk = load;
load = function () { loadSk(); resetSkills(); };
// красный круг предупреждает: через wait секунд сработает hit()
const zone = (a, b, r, color, hit, wait = 1.2) => zones.push({ x: clamp(a, 10, WW - 10), y: clamp(b, 10, WH - 10), r, color, hit, t: wait, max: wait });
const toy = (kind, vx, vy, life = 4) => toys.push({ kind, x: boss.x, y: boss.y, vx, vy, l: life });
const CAST = {
  hmur: () => (fxs.dark = 4),
  elf: () => { for (let i = 0; i < 5; i++) zone(hero.x + (i ? rnd(100) - 50 : 0), hero.y + (i ? rnd(100) - 50 : 0), 14, '#b060ff', hurt); },
  jack: () => zone(hero.x, hero.y, 30, '#7fe0ff', () => { fxs.freeze = 5; say('Заморожен на 5 секунд!'); }),
  king: () => {
    const gap = Math.floor(rnd(14)), c = { x: hero.x, y: hero.y };
    for (let i = 0; i < 14; i++) if ((i + 14 - gap) % 14 > 2) {
      const a = (i / 14) * 6.283;
      zone(c.x + Math.cos(a) * 42, c.y + Math.sin(a) * 42, 10, '#bfe3ff', hurt, 1.5);
    }
  },
  santa: () => {
    const kind = ['ball', 'rocket', 'train', 'top'][Math.floor(rnd(4))], a = toward(boss, hero, 1);
    say('Санта достаёт: ' + { ball: 'мячики', rocket: 'ракету', train: 'паровозик', top: 'юлу' }[kind]);
    if (kind === 'ball') for (const o of [-0.5, 0, 0.5]) toy(kind, (a.x + o) * 65, a.y * 65);
    if (kind === 'rocket') toy(kind, a.x * 50, a.y * 50, 3.5);
    if (kind === 'train') for (let i = 0; i < 5; i++) toys.push({ kind, x: boss.x - a.x * i * 12, y: boss.y - a.y * i * 12, vx: a.x * 75, vy: a.y * 75, l: 5 });
    if (kind === 'top') toy(kind, a.x * 40, a.y * 40, 5);
  },
  metel: () => { fxs.gust = 3; fxs.gx = rnd(1) < 0.5 ? -40 : 40; },
  golem: () => { for (let i = 0; i < 3; i++) zone(hero.x + (i ? rnd(90) - 45 : 0), hero.y + (i ? rnd(90) - 45 : 0), 22, '#8a9ab8', hurt, 1.3 + i * 0.3); },
  mirror: () => (fxs.mirror = 4),
  keeper: () => (fxs.slow = 4),
  queen: () => { const k = ['jack', 'elf', 'santa', 'metel', 'king'][Math.floor(rnd(5))]; CAST[k](); },
};
const bossAI9 = bossAI;
bossAI = function (dt) {
  if (fxs.freeze > 0) thr = Math.max(thr, 0.8); // пока герой заморожен, обычные атаки ждут
  bossAI9(dt);
  const look = BOSS[L().boss].look, s = SKILL[look];
  if (!s || st !== 'play') return;
  if (fxs.freeze <= 0 && (fxs.cd -= dt) <= 0) { fxs.cd = s.cd; say(s.name); bossAtk = t + 0.6; CAST[look](); }
};
const hurt9 = hurt;
hurt = function () {
  hurt9();
  if (fxs.freeze > 0) inv = Math.max(inv, fxs.freeze + 1); // во льду не больше одного удара
};
const update9 = update;
update = function (dt) {
  const ox = hero && hero.x, oy = hero && hero.y, playing = st === 'play';
  update9(dt);
  if (!fight) { if (fxs.cd !== 4) resetSkills(); return; }
  if (!playing || st !== 'play') return;
  let dx = hero.x - ox, dy = hero.y - oy;
  if (fxs.freeze > 0) { dx = dy = 0; vel.x = vel.y = 0; }
  else {
    if (fxs.mirror > 0) { dx = -dx; dy = -dy; }
    if (fxs.slow > 0) { dx *= 0.4; dy *= 0.4; }
    if (fxs.gust > 0) dx += fxs.gx * dt;
  }
  const nx = clamp(ox + dx, 8, WW - 8), ny = clamp(oy + dy, 8, WH - 8);
  hero.x = blocked(nx, oy) ? ox : nx;
  hero.y = blocked(hero.x, ny) ? oy : ny;
  for (const k of ['freeze', 'dark', 'mirror', 'slow', 'gust', 'sayT']) fxs[k] = Math.max(0, fxs[k] - dt);
  zones = zones.filter((z) => {
    if ((z.t -= dt) > 0) return true;
    if (dist(z, hero) < z.r) z.hit();
    return false;
  });
  toys = toys.filter((o) => {
    if (o.kind === 'rocket') { const a = toward(o, hero, 90 * dt); o.vx = (o.vx + a.x) * 0.98; o.vy = (o.vy + a.y) * 0.98; }
    if (o.kind === 'top') { const a = Math.atan2(o.vy, o.vx) + dt * 3; o.vx = Math.cos(a) * 55; o.vy = Math.sin(a) * 55; }
    o.x += o.vx * dt; o.y += o.vy * dt;
    if (o.kind === 'ball') { if (o.x < 8 || o.x > WW - 8) o.vx *= -1; if (o.y < 8 || o.y > WH - 8) o.vy *= -1; }
    if (dist(o, hero) < 8) { hurt(); return false; }
    return (o.l -= dt) > 0;
  });
};
const draw9 = draw;
draw = function () {
  draw9();
  if (!fight || st !== 'play') return;
  const circle = (a, b, r, c) => { x.fillStyle = c; x.beginPath(); x.arc(a - cam.x, b - cam.y, r, 0, 7); x.fill(); };
  for (const z of zones) { circle(z.x, z.y, z.r, z.color + '40'); circle(z.x, z.y, z.r * (1 - z.t / z.max), z.color + '90'); }
  for (const o of toys) {
    const a = o.x - cam.x, b = o.y - cam.y;
    if (o.kind === 'ball') { circle(o.x, o.y, 5, '#d83a3a'); box('#ffffff', a - 4, b - 1, 8, 2); }
    if (o.kind === 'rocket') { box('#f4f8ff', a - 3, b - 5, 6, 9); box('#d83a3a', a - 2, b - 8, 4, 3); box('#ffb02e', a - 2, b + 4, 4, 3); }
    if (o.kind === 'train') { box('#2f9e5b', a - 5, b - 4, 10, 7); box('#ffd84a', a - 2, b - 7, 4, 3); box('#1a1a2e', a - 4, b + 3, 3, 3); box('#1a1a2e', a + 2, b + 3, 3, 3); }
    if (o.kind === 'top') { const w = 4 + Math.round(Math.sin(t * 30) * 3); box('#8a4ac0', a - w, b - 3, w * 2, 5); box('#ffd84a', a - 1, b - 7, 2, 4); box('#8a4ac0', a - 2, b + 2, 4, 3); }
  }
  if (fxs.freeze > 0) {
    box('#9fe8ff90', hero.x - cam.x - 10, hero.y - cam.y - 13, 20, 24);
    text(String(Math.ceil(fxs.freeze)), hero.y - cam.y - 17, 10, '#9fe8ff');
  }
  if (fxs.dark > 0) {
    const g = x.createRadialGradient(hero.x - cam.x, hero.y - cam.y, 30, hero.x - cam.x, hero.y - cam.y, 80);
    g.addColorStop(0, '#0000'); g.addColorStop(1, '#0a0414f0');
    x.fillStyle = g; x.fillRect(0, 35, W, H - 35);
  }
  if (fxs.gust > 0) for (let i = 0; i < 14; i++) box('#ffffffa0', (((i * 37 + t * fxs.gx * 8) % W) + W) % W, 40 + ((i * 53) % 270), 14, 1);
  if (fxs.sayT > 0) text(fxs.say, 58, 8, '#ffd84a');
};
