// ===== ЯДРО: общие переменные, подключение событий, запуск игры =====
// ===== ЛОГИКА ИГРЫ: движение, враги, рисование, меню =====
const x = document.getElementById('c').getContext('2d'),
  cv = x.canvas;

const OPT = { mode: 'normal', music: 1, sfx: 1, song: 0, hq: true };

try {
  Object.assign(OPT, JSON.parse(localStorage.getItem('subtix-opt')));
} catch (e) {}

let wp = 0;

const snap = (v) => Math.round(v * 3) / 3;

const W = 180,
  H = 320,
  WW = 360,
  WH = 640,
  TREE = { x: 180, y: 560 };

const COL = {
  r: '#d83a3a',
  w: '#f4f8ff',
  s: '#f2b98f',
  g: '#2f9e5b',
  y: '#ffd84a',
  b: '#35508f',
  o: '#ff8a2a',
  k: '#1a1a2e',
};

const HERO = [
  '..rrrr..',
  '.rrrrrrw',
  '..ssss..',
  '..sksk..',
  '.gggggg.',
  'sggggggs',
  '..bbbb..',
  '..k..k..',
];

const GIFT = [
  '.y....y.',
  '..y..y..',
  'rrryyrrr',
  'rrryyrrr',
  'yyyyyyyy',
  'rrryyrrr',
  'rrryyrrr',
  'rrryyrrr',
];

const SNOW = [
  '..kkkk..',
  '..wwww..',
  '..wkwk..',
  '..wwow..',
  '.wwwwww.',
  'wwwkwwww',
  'wwwwwwww',
  '.wwwwww.',
];

const SANTA = [
  '...rr...',
  '..rrrrw.',
  '.wwwwww.',
  '.skssks.',
  'wwwwwwww',
  'rwwwwwwr',
  'rrkyykrr',
  '.kk..kk.',
];

const ZERE = [
  '..kkkk..',
  '.kkkkkk.',
  '.kssssk.',
  '.ksksks.',
  'k.oooo.k',
  'ksoooosk',
  '..oooo..',
  '..k..k..',
];

const SALA = [
  '..bbbb..',
  '.bbbbbb.',
  '..ssss..',
  '..sksk..',
  '.yyyyyy.',
  'syyyyyys',
  '..kkkk..',
  '..k..k..',
];

const ZP = { x: 140, y: 540 },
  SP = { x: 222, y: 540 };

let pg = 0,
  zUsed,
  sUsed,
  msg = '',
  msgT = 0;

let st = 'title',
  level = 1,
  hp,
  got,
  need,
  boss,
  bossHp,
  hero,
  vel,
  cam = { x: 0, y: 0 },
  inv,
  fire,
  thr,
  t = 0,
  gifts,
  foes,
  balls,
  coal,
  start = null,
  stick = { x: 0, y: 0 },
  keys = {};

const rnd = (n) => Math.random() * n,
  clamp = (v, a, b) => Math.max(a, Math.min(b, v)),
  dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

const toward = (a, b, s) => {
  const d = dist(a, b) || 1;
  return { x: ((b.x - a.x) / d) * s, y: ((b.y - a.y) / d) * s };
};

const snow = Array.from({ length: 60 }, () => ({ x: rnd(W), y: rnd(H) }));

let ac,
  note = 0;

// Мелодии: числа это частоты нот, 0 это пауза
const SONGS = [
  [659, 659, 659, 0, 659, 659, 659, 0, 659, 784, 523, 587, 659, 0, 0, 0],
  [392, 0, 523, 523, 659, 0, 587, 0, 523, 0, 440, 440, 392, 0, 0, 0],
];

// музыка теперь в js/stage7.js (TRACKS)

const cache = {};

let ground,
  props = [],
  solids = [];

const pine = () =>
  art(32, 44, (r) => {
    r('#5a3820', 13, 35, 6, 9);
    for (let n = 0; n < 3; n++) {
      const top = 2 + n * 10;
      for (let j = 0; j < 15; j++) {
        const half = 2 + Math.floor(j * (0.6 + n * 0.2));
        r(j % 4 === 3 ? '#14503f' : '#1f6b4f', 16 - half, top + j, half * 2, 1);
        if (j < 5) r('#eef6ff', 16 - half, top + j, half * 2, 1);
      }
      r('#c5d8f0', 9 - n * 2, top + 5, 4, 2);
      r('#c5d8f0', 19 + n, top + 5, 4, 2);
    }
  });

const house = (wall, roof) =>
  art(60, 58, (r) => {
    r('#5b4636', 40, 4, 8, 16);
    r('#eef6ff', 39, 2, 10, 4);
    r(wall, 8, 28, 44, 28);
    r('#6b4126', 8, 28, 3, 28);
    r('#6b4126', 49, 28, 3, 28);
    r('#6b4126', 8, 40, 44, 2);
    r('#8c8fa8', 7, 53, 46, 5);
    for (let j = 0; j < 22; j++) {
      const half = 8 + Math.floor(j * 1.05);
      r(j % 4 === 3 ? '#00000055' : roof, 30 - half, 8 + j, half * 2, 1);
      if (j % 4 === 3) r(roof, 30 - half, 8 + j, half * 2, 1);
      if (j < 7) r('#eef6ff', 30 - half, 8 + j, half * 2, 1);
    }
    r('#eef6ff', 1, 29, 58, 3);
    for (let i = 3; i < 58; i += 5)
      r(['#ff4a4a', '#ffd84a', '#4ad17a', '#4ab8ff'][i % 4], i, 33, 2, 3);
    r('#1f7a4a', 27, 44, 7, 6);
    r('#ff4a4a', 29, 46, 3, 2);
    for (let i = 4; i < 56; i += 7) r('#bfe3ff', i, 32, 2, 3 + (i % 3));
    r('#3d2415', 25, 43, 11, 13);
    r('#ffd84a', 33, 49, 2, 2);
    for (const a of [13, 39]) {
      r('#3d2415', a, 35, 10, 11);
      r('#ffd36b', a + 1, 36, 8, 9);
      r('#3d2415', a + 4, 36, 2, 9);
      r('#eef6ff', a - 1, 45, 12, 2);
    }
  });

const pillar = () =>
  art(20, 46, (r) => {
    r('#7fc4ee', 4, 8, 12, 36);
    r('#d6f1ff', 6, 8, 3, 36);
    r('#4d8fc4', 13, 8, 3, 36);
    r('#eef6ff', 2, 4, 16, 6);
    r('#eef6ff', 1, 42, 18, 4);
  });

const crate = () =>
  art(18, 18, (r) => {
    r('#5a3820', 0, 3, 18, 15);
    r('#b5793d', 2, 5, 14, 11);
    for (let i = 0; i < 11; i++) r('#5a3820', 3 + i, 5 + i, 2, 2);
    r('#eef6ff', 0, 0, 18, 5);
  });

const LAMPS = [
  [120, 200],
  [240, 330],
  [125, 450],
  [245, 500],
];

const MEET = { x: 225, y: 470 };

let fight = false,
  met = false,
  dlg,
  dash,
  volley = 0,
  sway = 0;

const blocked = (a, b) =>
  solids.some((s) => a > s.x - 5 && a < s.x + s.w + 5 && b > s.y - 5 && b < s.y + s.h + 5);

const end = () => {
  start = null;
  stick = { x: 0, y: 0 };
};

cv.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  if (!tap()) {
    start = { x: e.clientX, y: e.clientY };
    cv.setPointerCapture(e.pointerId);
  }
});

cv.addEventListener('pointermove', (e) => {
  if (start) stick = { x: (e.clientX - start.x) / 40, y: (e.clientY - start.y) / 40 };
});

cv.addEventListener('pointerup', end);

addEventListener('pointerup', () => {
  if (ac) ac.resume();
});

cv.addEventListener('pointercancel', end);

addEventListener('keydown', (e) => {
  if (e.code.startsWith('Arrow') || e.code === 'Space') e.preventDefault();
  keys[e.code] = true;
  if ((e.code === 'Space' || e.code === 'Enter') && !e.repeat) tap();
});

addEventListener('keyup', (e) => (keys[e.code] = false));

addEventListener('blur', () => {
  keys = {};
  end();
});

let last = performance.now();

function loop(now) {
  update(Math.min((now - last) / 1000, 0.05));
  last = now;
  if (ui.hidden) draw();
  requestAnimationFrame(loop);
}

const ui = document.getElementById('ui'),
  hud = document.getElementById('hud'),
  wb = document.getElementById('wb');

let shown;

wb.onclick = () => {
  nextWeapon();
  wb.blur();
};

document.getElementById('pb').onclick = pause;

addEventListener('keydown', (e) => {
  if (e.code === 'KeyQ' && st === 'play') nextWeapon();
  if (e.code === 'Escape' || e.code === 'KeyP') pause();
});

addEventListener('blur', pause);

// ===== Снег в меню и джойстик на экране =====
const fx = document.createElement('canvas');

fx.id = 'fx';

document.body.append(fx);

const f = fx.getContext('2d'),
  piles = new Map(),
  flakes = [],
  BIN = 6;

let mouse = null;

addEventListener('pointermove', brush);

addEventListener('pointerdown', (e) => {
  mouse = null;
  brush(e);
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    keys = {};
    end();
    pause();
  }
});

addEventListener('contextmenu', (e) => e.preventDefault());

let before = performance.now();

load();

menu('main');

requestAnimationFrame(loop);

requestAnimationFrame(fxLoop);
