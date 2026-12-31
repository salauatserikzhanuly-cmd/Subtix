// ===== ГЛАВНОЕ МЕНЮ: картинка и расположение =====
// Уютная комната с камином: анимируется (огонь, гирлянда, снег за окном)
function drawRoom(g, tt) {
  const r = (c, a, b, w, h) => { g.fillStyle = c; g.fillRect(a, b, w, h); };
  r('#4a2a1a', 0, 0, 240, 136);
  for (let j = 0; j < 136; j += 8) r('#3b2114', 0, j, 240, 1);
  r('#6b4226', 0, 114, 240, 22);
  for (let j = 114; j < 136; j += 6) r('#55331c', 0, j, 240, 1);
  g.fillStyle = '#ff9a3c22'; g.beginPath(); g.ellipse(120, 90, 80 + Math.sin(tt * 9) * 3, 40, 0, 0, 7); g.fill();
  // окно
  r('#7a4a28', 170, 18, 58, 50); r('#0f1e48', 174, 22, 50, 42);
  for (let i = 0; i < 14; i++) r('#cfe0ff', 176 + ((i * 37) % 46), 24 + ((i * 17) % 20), 1, 1);
  for (let i = 0; i < 4; i++) { const px = 180 + i * 12; for (let j = 0; j < 14; j++) r('#08122e', px - j / 2, 50 + j, j + 1, 1); }
  r('#dbe8f8', 174, 60, 50, 4);
  for (let i = 0; i < 10; i++) r('#ffffff', 174 + ((i * 29 + tt * 12) % 50), 22 + ((i * 13 + tt * 22) % 40), 1, 1);
  r('#7a4a28', 198, 22, 2, 42); r('#7a4a28', 174, 42, 50, 2);
  // камин
  r('#8a4b32', 84, 40, 72, 74);
  for (let j = 40; j < 114; j += 6) for (let a = 84 + ((j / 6) % 2) * 6; a < 156; a += 12) r('#6e3a28', a, j, 1, 6), r('#6e3a28', 84, j, 72, 1);
  r('#6b3a22', 78, 34, 84, 7); r('#a6683a', 78, 34, 84, 2);
  r('#150a06', 98, 62, 44, 52);
  r('#5a3820', 104, 106, 32, 6);
  for (let i = 0; i < 7; i++) {
    const h = 14 + Math.sin(tt * 8 + i * 1.7) * 5 + (i % 3) * 4, ax = 102 + i * 5;
    r('#ff5a1a', ax, 106 - h, 5, h); r('#ffb02e', ax + 1, 106 - h * 0.7, 3, h * 0.7); r('#ffe27a', ax + 1, 106 - h * 0.35, 3, h * 0.35);
  }
  ['#d83a3a', '#2f9e5b', '#8a4ac0'].forEach((c, i) => { r(c, 92 + i * 24, 41, 5, 11); r('#f4f8ff', 92 + i * 24, 41, 5, 2); r(c, 92 + i * 24 - 2, 50, 7, 3); });
  // венок и бант
  g.strokeStyle = '#1f7a4a'; g.lineWidth = 4; g.beginPath(); g.arc(120, 22, 11, 0, 7); g.stroke();
  r('#d83a3a', 114, 28, 12, 4); r('#d83a3a', 118, 14, 4, 6);
  // ёлка
  for (let j = 0; j < 80; j++) { const hw = 3 + j * 0.28 + (j % 14) * 0.5; r(j % 14 < 2 ? '#2f8f5a' : '#1f6b4a', 36 - hw, 28 + j, hw * 2, 1); }
  r('#5a3820', 33, 108, 6, 6);
  for (let i = 0; i < 16; i++) r(['#ffd84a', '#ff5a5a', '#6ad1ff', '#ffffff'][(i + Math.floor(tt * 2)) % 4], 22 + ((i * 11) % 28), 40 + ((i * 7) % 62), 2, 2);
  r('#ffd84a', 33, 22, 6, 6); r('#ffd84a', 35, 19, 2, 12);
  [['#d83a3a', 14], ['#3a6fd8', 44], ['#2f9e5b', 56]].forEach(([c, a]) => { r(c, a, 106, 12, 9); r('#ffd84a', a + 5, 106, 2, 9); });
  // гирлянда
  for (let i = 0; i < 40; i++) {
    const a = i * 6, b = 3 + Math.sin(i / 3) * 3;
    r('#2a1a10', a, b + 1, 6, 1);
    r(['#d83a3a', '#ffd84a', '#4ad17a', '#4ab8ff'][(i + Math.floor(tt * 2)) % 4], a + 2, b + 2, 2, 3);
  }
  // ковёр и герои
  g.fillStyle = '#2f6b3a'; g.beginPath(); g.ellipse(120, 124, 56, 9, 0, 0, 7); g.fill();
  g.strokeStyle = '#a83a3a'; g.lineWidth = 1; g.beginPath(); g.ellipse(120, 124, 50, 7, 0, 0, 7); g.stroke();
  [['zere', 96], ['hero', 114], ['sala', 132]].forEach(([name, a], i) => {
    const [rows, pal] = LOOK[name];
    g.drawImage(bake(name + 0, [...rows, ...LEGS[0]], { ...base, ...pal }), a, 100 + Math.round(Math.sin(tt * 3 + i) * 1));
  });
}
function menuScene() {
  const c = document.createElement('canvas');
  c.width = 240; c.height = 136; c.id = 'scene';
  drawRoom(c.getContext('2d'), 0);
  return c;
}
function roomLoop(now) {
  const c = document.getElementById('scene');
  if (c && !ui.hidden) drawRoom(c.getContext('2d'), now / 1000);
  requestAnimationFrame(roomLoop);
}
requestAnimationFrame(roomLoop);

const plainMenu = menu;
menu = function (page) {
  plainMenu(page);
  ui.dataset.page = page || '';
  if (page !== 'main') return;
  const play = ui.querySelector('button');
  play.textContent = `▶ Играть · уровень ${saved()}`;
  ui.insertBefore(menuScene(), play);
};
shown = null;
menu('main');
