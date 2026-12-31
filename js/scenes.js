// ===== КИНО: заставки между уровнями, финал и титры =====
// Шаг сцены: { bg: фон, cast: [кто на экране], say: [кто говорит, строка, строка...], sp: кто подсвечен }
// Фоны: village, room, north, cave, tower, dawn, fireworks
const SCENES = {
  intro: [
    { bg: 'village', cast: ['hero'], say: ['Рассказчик', 'В городке Снежинске живёт', 'мальчик Субтикс. Завтра Новый год,', 'а площадь стоит без огней.'] },
    { bg: 'village', cast: ['hero'], say: ['Субтикс', 'Мне снился странный сон:', 'кто-то плакал во льду...'] },
    { bg: 'village', cast: ['hero', 'zere'], say: ['Зере', 'Субтикс! Подарки пропали!', 'Все до единого!'] },
    { bg: 'village', cast: ['hero', 'zere', 'sala'], say: ['Салауат', 'И часы на площади встали.', 'Это не простая метель.'] },
    { bg: 'village', cast: ['hero', 'zere', 'sala'], say: ['Зере', 'Следы саней ведут в лес.', 'Пойдём вместе!'] },
    { bg: 'village', cast: [], say: ['Рассказчик', 'Так началась самая длинная', 'ночь в году...'] },
  ],
  north: [
    { bg: 'dawn', cast: ['santa', 'hero', 'zere'], say: ['Санта', 'Спасибо, друзья. Я вспомнил,', 'кого забыл: самого себя.'] },
    { bg: 'dawn', cast: ['santa', 'hero', 'zere', 'sala'], say: ['Салауат', 'Часы пошли! Праздник', 'спасён... кажется?'] },
    { bg: 'north', cast: [], say: ['Рассказчик', 'Но с севера пришёл', 'чёрный снег. Это был зов.'] },
    { bg: 'north', cast: ['iskra', 'hero'], say: ['Искра', 'Осколки были лишь частью.', 'Само Сердце Зимы там, на севере.'] },
    { bg: 'north', cast: ['iskra', 'hero', 'zere', 'sala'], say: ['Субтикс', 'Тогда идём. Все вместе.'] },
  ],
  crystal: [
    { bg: 'cave', cast: ['golem'], say: ['Рассказчик', 'Осколок в груди Голема треснул,', 'и из него вышел тихий голос.'] },
    { bg: 'cave', cast: ['queen'], sp: 'queen', say: ['Голос', 'Меня зовут Стужа.', 'Я была Зимой. Потом меня забыли.'] },
    { bg: 'cave', cast: ['hero', 'zere', 'sala'], say: ['Зере', 'Она не злая. Она потерялась.'] },
    { bg: 'cave', cast: ['hero', 'zere', 'sala'], say: ['Салауат', 'Найдём её. Но сначала', 'озеро и часы.'] },
  ],
  clock: [
    { bg: 'tower', cast: ['keeper'], say: ['Хранитель', 'Тик... так... Спасибо.', 'Я так устал держать время.'] },
    { bg: 'tower', cast: ['apprentice', 'hero', 'zere'], say: ['Мирас', 'Полночь! Часы бьют!'] },
    { bg: 'fireworks', cast: [], say: ['Рассказчик', 'Над Снежинском взлетели огни,', 'хотя до цели ещё далеко.'] },
    { bg: 'fireworks', cast: ['snegur', 'hero', 'zere', 'sala'], say: ['Снегурочка', 'На рассвете ворота Севера', 'откроются. Это ваш шанс.'] },
  ],
  finale: [
    { bg: 'dawn', cast: [], say: ['Рассказчик', 'Лёд растаял. Сердце Зимы', 'снова забилось тёплым светом.'] },
    { bg: 'dawn', cast: ['queen', 'hero'], say: ['Стужа', 'Можно мне остаться?', 'Я буду тихой зимой.'] },
    { bg: 'dawn', cast: ['queen', 'hero', 'santa'], say: ['Санта', 'Конечно. У нас найдётся', 'место и для тебя.'] },
    { bg: 'room', cast: ['hero', 'zere', 'sala', 'santa', 'hmur'], sp: 'hmur', say: ['Рассказчик', 'И в ту ночь у камина собрались', 'все: герои и бывшие враги.'] },
    { bg: 'room', cast: ['hero', 'zere', 'sala', 'santa', 'hmur'], say: ['Хмур', 'А можно... мне тоже', 'кусочек пирога?'] },
    { bg: 'room', cast: ['hero', 'zere', 'sala', 'santa', 'hmur'], say: ['Зере', 'Конечно! Теперь ты', 'часть нашего праздника.'] },
    { bg: 'room', cast: ['hero', 'zere', 'sala', 'santa', 'hmur'], sp: 'hero', say: ['Все', 'С НОВЫМ ГОДОМ!'] },
    { bg: 'village', credits: true },
  ],
};
// Титры: строка с # будет золотой. Впишите своё имя вместо подсказки
const CREDITS = ['#СУБТИКС', 'Сердце Зимы', '', '#Идея и сюжет', 'Автор идеи: впишите имя', '', '#Герои', 'Субтикс · Зере · Салауат', 'Санта · Искра · Дед Макар', 'Пуговка · Тимур · Айсулу', '', '#Боссы', 'Хмур · Шип · Ледяной Джек', 'Снежный Король · Метелица', 'Голем · Двойник', 'Хранитель Времени · Стужа', '', '#Сделано с помощью', 'Claude от Anthropic', '', 'С Новым годом!'];

let sc = null;
const skipBtn = document.createElement('button');
skipBtn.id = 'skip'; skipBtn.textContent = 'Пропустить ▶▶'; skipBtn.hidden = true;
document.body.append(skipBtn);
const look = (n) => (n === 'hero' && Save.data.prize ? 'herogold' : n);
const sceneText = (s) => s.say.slice(1).join('\n');

function playScene(name, done) {
  sc = { steps: SCENES[name], i: 0, t0: t, done, prev: null };
  st = 'scene'; keys = {}; end();
  ui.hidden = true; hud.hidden = true; skipBtn.hidden = false;
  if (name === 'intro') Save.update((d) => { d.seen = { ...(d.seen || {}), intro: true }; });
}
function endScene() {
  const d = sc && sc.done;
  sc = null; skipBtn.hidden = true; hud.hidden = false; st = 'play';
  if (d) d();
}
function sceneTap() {
  const s = sc.steps[sc.i];
  if (s.credits) return endScene();
  const total = sceneText(s).length;
  if ((t - sc.t0) * 40 < total) { sc.t0 = t - total / 40 - 1; return; }
  sc.prev = s; sc.i++; sc.t0 = t;
  if (sc.i >= sc.steps.length) endScene();
}
skipBtn.onclick = () => sc && endScene();

// --- что происходит после боссов ---
function afterBoss() { if (L().scene) playScene(L().scene, () => { st = 'clear'; }); else st = 'clear'; }
function afterEnd() {
  const next = () => { st = level < Math.min(CFG.playable, LEVELS.length) ? 'clear' : 'win'; };
  if (L().scene) playScene(L().scene, next); else next();
}
const tapScene = tap;
tap = function () { if (st === 'scene') { sceneTap(); return true; } return tapScene(); };
const startNew = start_;
start_ = function (n) {
  const seen = (Save.data.seen || {}).intro;
  if (n === 1 && !seen) { au(); level = 1; load(); menu(); playScene('intro', () => startNew(1)); } else startNew(n);
};

// --- фоны ---
const roomCv = document.createElement('canvas');
roomCv.width = 240; roomCv.height = 136;
const grad = (a, b) => { const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); x.fillStyle = g; x.fillRect(0, 0, W, H); };
function sceneBg(k, tt) {
  x.imageSmoothingEnabled = false;
  if (k === 'room') {
    box('#4a2a1a', 0, 0, W, H); drawRoom(roomCv.getContext('2d'), tt);
    x.drawImage(roomCv, 30, 0, 180, 136, 0, 70, 180, 136); box('#6b4226', 0, 206, W, 30); return;
  }
  const sky = { village: ['#0c1a3d', '#2a3a7a'], north: ['#05040f', '#2a0e3e'], cave: ['#050a1e', '#0e2a5a'], tower: ['#12081a', '#3a2a5a'], dawn: ['#3a2a6a', '#ffb070'], fireworks: ['#06081c', '#1a2a5a'] }[k];
  grad(sky[0], sky[1]);
  if (k !== 'dawn' && k !== 'cave') for (let i = 0; i < 50; i++) box('#dceaff', (i * 67) % 180, (i * 29) % 130, 1, 1);
  if (k === 'village') {
    x.fillStyle = '#ffeeb0'; x.beginPath(); x.arc(140, 40, 12, 0, 7); x.fill();
    [[6, 'e8d3a8', 'b8423a'], [100, 'c98f62', '3f6fb0']].forEach(([a, w, r]) => x.drawImage(house('#' + w, '#' + r), a, 120));
  }
  if (k === 'north') {
    for (let b = 0; b < 3; b++) { x.fillStyle = ['#2fd08a22', '#7a4ae822', '#4ab8ff22'][b]; for (let a = 0; a < W; a += 2) x.fillRect(a, 30 + b * 12 + Math.sin(a / 20 + tt + b) * 8, 2, 26); }
    x.fillStyle = `rgba(150,40,220,${0.35 + Math.sin(tt * 3) * 0.12})`; x.beginPath(); x.arc(90, 150, 38, 0, 7); x.fill();
    box('#0a0614', 76, 128, 28, 30); box('#241040', 82, 118, 16, 14);
  }
  if (k === 'cave') for (let i = 0; i < 9; i++) { const a = 10 + i * 20, h = 40 + ((i * 37) % 40); x.fillStyle = `rgba(120,${200 + (i % 3) * 20},255,${0.55 + Math.sin(tt * 2 + i) * 0.2})`; x.beginPath(); x.moveTo(a, 200); x.lineTo(a + 8, 200 - h); x.lineTo(a + 16, 200); x.fill(); }
  if (k === 'tower') {
    x.fillStyle = '#e8dcb0'; x.beginPath(); x.arc(90, 90, 54, 0, 7); x.fill();
    x.strokeStyle = '#3a2a1a'; x.lineWidth = 3; x.stroke();
    for (let i = 0; i < 12; i++) box('#3a2a1a', 90 + Math.sin((i * Math.PI) / 6) * 46 - 1, 90 - Math.cos((i * Math.PI) / 6) * 46 - 1, 3, 3);
    x.beginPath(); x.moveTo(90, 90); x.lineTo(90 + Math.sin(tt) * 36, 90 - Math.cos(tt) * 36); x.moveTo(90, 90); x.lineTo(90 + Math.sin(tt / 12) * 26, 90 - Math.cos(tt / 12) * 26); x.stroke();
  }
  if (k === 'fireworks') for (let b = 0; b < 4; b++) {
    const ph = (tt * 0.7 + b * 0.5) % 2, cx = 30 + b * 40, cy = 50 + (b % 2) * 30;
    for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; box(['#ff6a8a', '#ffd84a', '#6ad1ff', '#8aff8a'][b], cx + Math.cos(a) * ph * 22, cy + Math.sin(a) * ph * 22 + ph * ph * 6, 2, 2); }
  }
  if (k === 'dawn') { x.fillStyle = '#fff0b0'; x.beginPath(); x.arc(90, 150, 26, 0, 7); x.fill(); }
  box(k === 'cave' ? '#0a1830' : k === 'north' ? '#0c0a18' : '#c9d8ee', 0, 200, W, 36);
  for (const s of snow) box(COL.w, s.x, s.y, 1, 1);
}

// --- кадр сцены ---
const drawScenePrev = draw;
draw = function () {
  if (st !== 'scene' || !sc) return drawScenePrev();
  const s = sc.steps[sc.i], tt = t - sc.t0;
  x.setTransform(3, 0, 0, 3, 0, 0); cam = { x: 0, y: 0 };
  sceneBg(s.bg, t);
  if (s.credits) {
    const y0 = H - tt * 22;
    CREDITS.forEach((l, i) => txt(l.replace('#', ''), W / 2, y0 + i * 16, l[0] === '#' ? 11 : 9, l[0] === '#' ? COL.y : COL.w, 'center'));
    if (y0 + CREDITS.length * 16 < 40) sc.t0 = t - 1e4 / 22 * 0 - (H + CREDITS.length * 16) / 22;
  } else {
    const n = s.cast.length, big = n <= 3 ? 3 : 2, sp = s.sp || FACE[s.say[0]];
    s.cast.forEach((name, i) => {
      const slide = sc.prev && sc.prev.cast && sc.prev.cast.includes(name) ? 0 : (1 - clamp(tt * 4, 0, 1)) * 40;
      const px = n === 1 ? W / 2 : 24 + (i * (W - 48)) / (n - 1);
      x.globalAlpha = !sp || name === sp || n === 1 ? 1 : 0.5;
      person(look(name), { x: px + (i % 2 ? slide : -slide), y: 186 + Math.sin(t * 3 + i) * 1.2, fl: px > W / 2 }, false, big);
      x.globalAlpha = 1;
    });
    box('#000000', 0, 0, W, 24); box('#000000', 0, 226, W, 94);
    const typed = sceneText(s).slice(0, Math.floor(tt * 40));
    if (Math.floor(tt * 40) % 3 === 0 && typed.length < sceneText(s).length && typed.slice(-1) !== ' ') beep(260 + (typed.length % 5) * 30, 0.02, 0.012);
    txt(s.say[0], W / 2, 248, 11, COL.y, 'center');
    typed.split('\n').forEach((l, i) => txt(l, W / 2, 268 + i * 14, 9, COL.w, 'center'));
    if (typed.length >= sceneText(s).length) txt('▶', W - 12, 312, 9, COL.y, 'right');
  }
  const k = sc.prev && sc.prev.bg === s.bg ? 0 : clamp(1 - tt * 3, 0, 1);
  if (k > 0) { x.fillStyle = `rgba(0,0,0,${k})`; x.fillRect(0, 0, W, H); }
};
