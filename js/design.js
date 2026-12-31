// ===== ДИЗАЙН: вечерний свет, портреты в диалогах. Меняйте цвета и размеры здесь =====
const shade = document.createElement('canvas');
shade.width = W;
shade.height = H;
const sg = shade.getContext('2d');

// круг света: стирает темноту и добавляет цветное свечение
// заранее нарисованные круги света: так быстрее, чем градиенты на каждом кадре
const lightCache = {};
function lightSprite(r, color) {
  const key = r + color;
  if (lightCache[key]) return lightCache[key];
  const c = document.createElement('canvas');
  c.width = c.height = r * 2;
  const g = c.getContext('2d'), gr = g.createRadialGradient(r, r, 2, r, r, r);
  gr.addColorStop(0, color);
  gr.addColorStop(1, color.slice(0, 7) + '00');
  g.fillStyle = gr;
  g.fillRect(0, 0, r * 2, r * 2);
  return (lightCache[key] = c);
}
function glow(wx, wy, radius, color) {
  const a = Math.round(wx - cam.x), b = Math.round(wy - cam.y), r = Math.max(4, Math.round(radius / 2) * 2);
  if (a < -r || a > W + r || b < -r || b > H + r) return;
  sg.globalCompositeOperation = 'destination-out';
  sg.drawImage(lightSprite(r, '#000000ff'), a - r, b - r);
  x.drawImage(lightSprite(r, color), a - r, b - r);
}

function lights() {
  if (!OPT.hq) return;
  sg.globalCompositeOperation = 'source-over';
  sg.clearRect(0, 0, W, H);
  sg.fillStyle = L().night;
  sg.fillRect(0, 0, W, H);
  const flicker = Math.sin(t * 4) * 2;
  glow(hero.x, hero.y, 58 * (L().sight || 1), '#fff2c020');
  for (const [a, b] of LAMPS) glow(a, b - 20, 46 + flicker, '#ffb84a55');
  if (['village', 'factory'].includes(L().theme)) for (const p of props) glow(p.x, p.y - 14, 40, '#ffa03a38');
  if (L().kind === 'gifts') glow(TREE.x, TREE.y - 14, 56 + flicker, '#ffd84a40');
  for (const g of gifts) glow(g.x, g.y, 18, '#ff6a8a45');
  if (fight) glow(boss.x, boss.y, 60, '#8ad0ff45');
  x.drawImage(shade, 0, 0);
}

// рамка диалога и крупный портрет того, кто говорит
const FACE = {
  Зере: 'zere', Салауат: 'sala', Субтикс: 'hero', Санта: 'santa', Хмур: 'hmur', Шип: 'elf',
  Джек: 'jack', Король: 'king', 'Дед Макар': 'makar', Искра: 'iskra', Пуговка: 'button',
  Тимур: 'timur', 'Ажеке Айсулу': 'aisulu',
};
const drawWorld = draw;
draw = function () {
  drawWorld();
  if (!['story', 'talk', 'end'].includes(st)) return;
  const pages = st === 'end' ? endPages() : st === 'talk' ? dlg.p : STORY[L().story];
  x.strokeStyle = '#f6dfad';
  x.lineWidth = 2;
  x.strokeRect(3, 93, W - 6, 134);
  const name = FACE[pages[pg] && pages[pg][0]];
  if (!name) return;
  const [rows, pal] = LOOK[name];
  const face = bake(name + 0, [...rows, ...LEGS[0]], { ...base, ...pal });
  x.fillStyle = '#1b2a55';
  x.fillRect(66, 40, 48, 54);
  x.strokeRect(66, 40, 48, 54);
  x.imageSmoothingEnabled = false;
  x.drawImage(face, 69, 42, face.width * 3, face.height * 3);
};
