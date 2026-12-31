// ===== РИСОВАНИЕ: спрайты, кадр, интерфейс поверх игры =====
function bake(key, rows, pal) {
  if (cache[key]) return cache[key];
  const c = document.createElement('canvas');
  c.width = rows[0].length + 2;
  c.height = rows.length + 2;
  const g = c.getContext('2d'),
    on = (i, j) => rows[j] && rows[j][i] && rows[j][i] !== '.';
  for (let j = -1; j <= rows.length; j++)
    for (let i = -1; i <= rows[0].length; i++) {
      let col;
      if (on(i, j)) col = pal[rows[j][i]];
      else if (on(i - 1, j) || on(i + 1, j) || on(i, j - 1) || on(i, j + 1)) col = '#141427';
      if (col) {
        g.fillStyle = col;
        g.fillRect(i + 1, j + 1, 1, 1);
      }
    }
  return (cache[key] = c);
}

function stamp(im, p, k) {
  x.imageSmoothingEnabled = false;
  x.fillStyle = '#1a2a4a40';
  x.fillRect(
    snap(p.x - cam.x - (im.width * k) / 3),
    snap(p.y - cam.y + (im.height * k) / 2 - 2),
    (im.width * k * 2) / 3,
    3,
  );
  x.drawImage(
    im,
    snap(p.x - cam.x - (im.width * k) / 2),
    snap(p.y - cam.y - (im.height * k) / 2),
    im.width * k,
    im.height * k,
  );
}

function person(name, p, walk, k = 1) {
  const f = walk ? Math.floor(t * 7) % 2 : 0,
    [b, pal] = LOOK[name];
  stamp(bake(name + f, [...b, ...LEGS[f]], { ...base, ...pal }), p, k);
}

function art(w, h, fn) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d');
  fn((col, a, b, cw, ch) => {
    g.fillStyle = col;
    g.fillRect(a, b, cw, ch);
  });
  return c;
}

function box(c, a, b, w, h) {
  x.fillStyle = c;
  x.fillRect(snap(a), snap(b), w, h);
}

function sprite(s, p, k) {
  s.forEach((row, j) =>
    [...row].forEach((c, i) => {
      if (c !== '.') box(COL[c], p.x - cam.x + (i - 4) * k, p.y - cam.y + (j - 4) * k, k, k);
    }),
  );
}

function text(s, y, size = 10, c = COL.w) {
  x.font = `bold ${size}px monospace`;
  x.textAlign = 'center';
  x.fillStyle = COL.k;
  x.fillText(s, W / 2 + 1, y + 1, W - 8);
  x.fillStyle = c;
  x.fillText(s, W / 2, y, W - 8);
}

function draw() {
  x.setTransform(3, 0, 0, 3, 0, 0);
  cam = {
    x: snap(clamp(hero.x - W / 2, 0, WW - W)),
    y: snap(clamp(hero.y - H / 2, 0, WH - H)),
  };
  x.fillStyle = '#dbe8f8';
  x.fillRect(0, 0, W, H);
  x.drawImage(ground, -cam.x, -cam.y);
  const items = props.map((p) => ({
    y: p.y,
    d: () => x.drawImage(p.im, snap(p.x - p.im.width / 2 - cam.x), snap(p.y - p.im.height - cam.y)),
  }));
  const add = (y, d) => items.push({ y, d });
  if (L().kind === 'gifts')
    add(TREE.y, () => {
      const a = TREE.x - cam.x,
        b = TREE.y - cam.y;
      box('#5a3820', a - 4, b, 8, 8);
      for (let j = 0; j < 34; j++) {
        const half = 2 + j * 0.45 + (j % 11) * 0.5;
        box('#1f7a4a', a - half, b - 34 + j, half * 2, 1);
        if (j % 11 < 2) box('#eef6ff', a - half, b - 34 + j, half * 2, 1);
      }
      for (let i = 0; i < 12; i++)
        box(
          ['#ffd84a', '#ff5a5a', '#6ad1ff'][(i + Math.floor(t * 3)) % 3],
          a - 9 + ((i * 7) % 18),
          b - 24 + ((i * 5) % 22),
          2,
          2,
        );
      box(COL.y, a - 3, b - 39, 6, 6);
    });
  [
    ['zere', ZP, 'Зере', zUsed],
    ['sala', SP, 'Салауат', sUsed],
  ].forEach(([s, p, n, u]) =>
    add(p.y + 9, () => {
      person(s, p, false);
      x.font = 'bold 8px monospace';
      x.textAlign = 'center';
      x.fillStyle = COL.k;
      x.fillText(u ? n : n + ' !', p.x - cam.x, p.y - cam.y - 12);
    }),
  );
  gifts.forEach((g) =>
    add(g.y, () =>
      stamp(bake('gift', PRESENT, COL), { x: g.x, y: g.y + Math.sin(t * 4 + g.x) * 1.5 }, 1),
    ),
  );
  foes.forEach((f) =>
    add(f.y + 7, () =>
      stamp(
        foeSprite(f),
        { x: f.x, y: f.y + (Math.sin(t * 6 + f.ph) > 0 ? 1 : 0) },
        1,
      ),
    ),
  );
  if (fight) add(boss.y + 16, () => person(BOSS[L().boss].look, boss, true, 2));
  add(MEET.y + 9, () => {
    const [look, name] = NPC[L().npc];
    person(look, MEET, false);
    x.font = 'bold 8px monospace';
    x.textAlign = 'center';
    x.fillStyle = COL.k;
    x.fillText(met ? name : name + ' !', MEET.x - cam.x, MEET.y - cam.y - 12);
  });
  add(hero.y + 9, () => {
    if (inv <= 0 || Math.floor(t * 10) % 2) person(Save.data.prize ? 'herogold' : 'hero', hero, Math.hypot(vel.x, vel.y) > 12);
  });
  items.sort((a, b) => a.y - b.y).forEach((i) => i.d());
  if (typeof lights === 'function') lights(); // js/design.js
  coal.forEach((s) => box(s.snow ? '#5fa8e8' : COL.k, s.x - cam.x - 2, s.y - cam.y - 2, 5, 5));
  balls.forEach((s) => {
    box(COL.b, s.x - cam.x - s.r - 1, s.y - cam.y - s.r - 1, s.r * 2 + 2, s.r * 2 + 2);
    box(s.c, s.x - cam.x - s.r, s.y - cam.y - s.r, s.r * 2, s.r * 2);
  });
  if (OPT.hq)
    for (const [a, b] of LAMPS) {
      x.fillStyle = '#ffd36b30';
      x.beginPath();
      x.arc(a - cam.x, b - cam.y - 18, 14 + Math.sin(t * 3 + a), 0, 7);
      x.fill();
    }
  snow.forEach(
    (s, i) =>
      (OPT.hq || i % 3 === 0) &&
      box(COL.w, s.x + Math.sin(t + i) * 3, s.y, i % 5 ? 1 : 2, i % 5 ? 1 : 2),
  );
  if (st !== 'title' && !window.HUD2) {
    text(
      !fight
        ? `Уровень ${level} · Подарки ${got}/${need}`
        : `${BOSS[L().boss].name}: ${Math.max(0, bossHp)}/${BOSS[L().boss].hp}`,
      14,
    );
    text('♥'.repeat(Math.max(hp, 0)), 28, 12, COL.r);
  }
  if (st === 'play' && L().kind === 'gifts' && !fight && got === need)
    text('Неси подарки к ёлке! ↓', 44, 10, COL.y);
  if (st === 'play' && msgT > 0) text(msg, 300, 9, COL.y);
  if (st !== 'play') {
    box('#0d1526cc', 0, 90, W, 140);
    if (st === 'title') {
      text('СУБТИКС', 125, 22, COL.y);
      text('Сердце Зимы', 145, 12);
      text('Веди пальцем, чтобы идти', 185, 9);
      text(saved() > 1 ? `Продолжить: уровень ${saved()}` : 'Нажми, чтобы начать', 210);
    }
    if (st === 'story' || st === 'end' || st === 'talk') {
      const [who, ...lines] = (st === 'end' ? endPages() : st === 'talk' ? dlg.p : STORY[L().story])[
        pg
      ];
      text(who, 120, 14, COL.y);
      lines.forEach((s, i) => text(s, 150 + i * 14, 9));
      text('Нажми дальше ▶', 214, 9);
    }
    if (st === 'clear') {
      text('Уровень пройден!', 155, 13, COL.y);
      text('Нажми дальше', 190);
    }
    if (st === 'lose') {
      text('Снег победил…', 155, 13);
      text('Нажми, чтобы повторить', 190);
    }
    if (st === 'win') {
      text('С Новым годом!', 120, 16, COL.y);
      text('Лёд растаял, Санта спасён.', 145, 9);
      text('★', 185, 34, COL.y);
      text('Приз: Звезда Зимы', 210);
    }
  }
}
