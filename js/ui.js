// ===== МЕНЮ И УПРАВЛЕНИЕ: кнопки, нажатия, пауза, снег в меню =====
function tap() {
  au();
  if (st === 'play') return false;
  if (st === 'title' || st === 'pause') return true;
  if (false) {
  } else if (st === 'talk') {
    if (++pg >= dlg.p.length) {
      st = 'play';
      if (dlg.done) dlg.done();
    }
  } else if (st === 'story') {
    if (++pg >= STORY[L().story].length) {
      load();
      st = 'play';
    }
  } else if (st === 'end') {
    if (++pg >= endPages().length) afterEnd();
  } else if (st === 'clear') {
    level++;
    save(level);
    load();
    st = 'story';
  } else if (st === 'lose') {
    load();
    st = 'play';
  } else {
    level = 1;
    load();
    st = 'title';
    menu('main');
  }
  return true;
}

function saveOpt() {
  try {
    localStorage.setItem('subtix-opt', JSON.stringify(OPT));
  } catch (e) {}
}

function start_(n) {
  au();
  level = n;
  load();
  st = 'story';
  menu();
}

function nextWeapon() {
  do {
    wp = (wp + 1) % CFG.weapons.length;
  } while (CFG.weapons[wp].from > level);
  wb.textContent = CFG.weapons[wp].name;
}

function pause() {
  if (st === 'play') {
    st = 'pause';
    end();
    menu('pause');
  }
}

function menu(page) {
  ui.classList.toggle('enter', page !== shown);
  shown = page;
  ui.innerHTML = '';
  ui.hidden = !page;
  hud.hidden = !!page;
  wb.textContent = CFG.weapons[wp].name;
  if (!page) return;
  const add = (tag, text, fn) => {
    const e = document.createElement(tag);
    e.textContent = text;
    if (fn) e.onclick = fn;
    ui.append(e);
    return e;
  };
  const names = { easy: 'Лёгкий', normal: 'Обычный', hard: 'Сложный' };
  if (page === 'main') {
    add('h1', 'СУБТИКС');
    add('p', 'Сердце Зимы');
    add('button', '▶ Играть', () => start_(saved()));
    add('button', 'Выбор уровня', () => menu('levels'));
    add('button', 'Настройки', () => menu('opts'));
  }
  if (page === 'pause') {
    add('h1', 'Пауза');
    add('button', 'Продолжить', () => {
      st = 'play';
      menu();
    });
    add('button', 'Настройки', () => menu('opts'));
    add('button', 'В меню', () => {
      st = 'title';
      menu('main');
    });
  }
  if (page === 'levels') {
    add('h1', 'Уровни');
    LEVELS.map((l) => l.name).forEach((n, i) => {
      add('button', `${i + 1}. ${n}`, () => start_(i + 1)).disabled = i + 1 > saved();
    });
    add('button', 'Назад', () => menu('main'));
  }
  if (page === 'opts') {
    add('h1', 'Настройки');
    const tog = (label, fn) =>
      add('button', label, () => {
        au();
        fn();
        saveOpt();
        menu('opts');
      });
    tog(
      'Режим: ' + names[OPT.mode],
      () => (OPT.mode = { easy: 'normal', normal: 'hard', hard: 'easy' }[OPT.mode]),
    );
    tog(
      'Музыка: ' + Math.round(OPT.music * 100) + '%',
      () => (OPT.music = OPT.music >= 2 ? 0 : OPT.music + 0.5),
    );
    tog(
      'Звуки: ' + Math.round(OPT.sfx * 100) + '%',
      () => (OPT.sfx = OPT.sfx >= 2 ? 0 : OPT.sfx + 0.5),
    );
    tog('Песня: ' + ['Авто (по уровням)', 'Колокольчики', 'Спокойная'][OPT.song || 0], () => (OPT.song = ((OPT.song || 0) + 1) % 3));
    tog('Графика: ' + (OPT.hq ? 'высокая' : 'простая'), () => (OPT.hq = !OPT.hq));
    add('button', 'Назад', () => menu(st === 'pause' ? 'pause' : 'main'));
  }
}

function brush(e) {
  const m = { x: e.clientX, y: e.clientY },
    dx = mouse ? clamp(m.x - mouse.x, -30, 30) : 0;
  mouse = m;
  if (ui.hidden) return;
  for (const b of ui.querySelectorAll('button')) {
    const p = piles.get(b.textContent.split(':')[0]),
      r = b.getBoundingClientRect();
    if (!p) continue;
    p.forEach((h, i) => {
      const px = r.left + i * BIN;
      if (h > 0 && Math.abs(px - m.x) < 22 && m.y > r.top - 24 && m.y < r.bottom) {
        for (let n = 0; n < Math.min(h / 2, 3); n++)
          flakes.push({
            x: px,
            y: r.top - rnd(h),
            vx: dx * 5 + rnd(60) - 30,
            vy: -rnd(90),
            s: 2 + rnd(2),
            loose: true,
          });
        p[i] = 0;
      }
    });
  }
}

function fxLoop(now) {
  const dt = Math.min((now - before) / 1000, 0.05);
  before = now;
  const w = innerWidth,
    h = innerHeight,
    d = Math.min(devicePixelRatio || 1, 2);
  if (fx.width !== Math.round(w * d) || fx.height !== Math.round(h * d)) {
    fx.width = Math.round(w * d);
    fx.height = Math.round(h * d);
  }
  f.setTransform(d, 0, 0, d, 0, 0);
  f.clearRect(0, 0, w, h);
  f.fillStyle = '#fff';
  if (!ui.hidden) {
    const max = OPT.hq ? 160 : 60;
    if (flakes.length < max && rnd(1) < (dt * max) / 4)
      flakes.push({
        x: rnd(w),
        y: -5,
        vx: rnd(20) - 10,
        vy: 35 + rnd(45),
        s: 2 + rnd(3),
      });
    const btns = [...ui.querySelectorAll('button')].map((b) => {
      const key = b.textContent.split(':')[0],
        r = b.getBoundingClientRect(),
        n = Math.floor(r.width / BIN);
      if (!piles.has(key)) piles.set(key, Array(n).fill(0));
      return { r, p: piles.get(key) };
    });
    for (let i = flakes.length - 1; i >= 0; i--) {
      const s = flakes[i],
        oy = s.y;
      if (s.loose) s.vy += 300 * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      let landed = false;
      if (!s.loose)
        for (const { r, p } of btns) {
          const c = Math.floor((s.x - r.left) / BIN);
          if (c >= 0 && c < p.length) {
            const top = r.top - p[c];
            if (oy <= top && s.y > top) {
              p[c] = Math.min(p[c] + 1.5, 11);
              landed = true;
              break;
            }
          }
        }
      if (landed || s.y > h) flakes.splice(i, 1);
      else f.fillRect(s.x, s.y, s.s, s.s);
    }
    for (const { r, p } of btns)
      p.forEach((v, i) => {
        if (v > 0) f.fillRect(r.left + i * BIN, r.top - v, BIN, v + 2);
      });
  } else {
    flakes.length = 0;
    if (start && st === 'play') {
      const l = Math.max(1, Math.hypot(stick.x, stick.y));
      f.globalAlpha = 0.3;
      f.beginPath();
      f.arc(start.x, start.y, 44, 0, 7);
      f.fill();
      f.globalAlpha = 0.7;
      f.beginPath();
      f.arc(start.x + (stick.x / l) * 40, start.y + (stick.y / l) * 40, 18, 0, 7);
      f.fill();
      f.globalAlpha = 1;
    }
  }
  requestAnimationFrame(fxLoop);
}
