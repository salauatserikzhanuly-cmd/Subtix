// ===== ЭТАП 7: музыка по ситуациям, звуки интерфейса, секреты, достижения, настройки, адаптация =====
// Мелодии записаны текстом: нота (C4, F#5, Bb3), точка = пауза, дефис = продлить предыдущую ноту.
// Одна позиция = восьмая нота. bpm = темп. Меняйте и добавляйте свои мелодии в TRACKS.
const TRACKS = {
  menu: { bpm: 76, wave: 'triangle', mel: 'E5 - G5 - A5 - G5 - E5 - D5 - C5 - . . D5 - F5 - E5 - D5 - C5 - . . . .', bass: 'C3 . . . G2 . . . A2 . . . F2 . . . C3 . . . G2 . . . F2 . . . G2 . . .' },
  village: { bpm: 108, wave: 'triangle', mel: 'C5 . E5 . G5 . E5 . C5 . E5 . G5 - . . D5 . F5 . A5 . F5 . D5 . F5 . A5 - . .', bass: 'C3 . G2 . C3 . G2 . F2 . C3 . F2 . C3 .' },
  forest: { bpm: 90, wave: 'triangle', mel: 'A4 - C5 - E5 - D5 - C5 - A4 - . . B4 - D5 - E5 - D5 - B4 - G4 - . .', bass: 'A2 . . . . . E2 . F2 . . . . . G2 .' },
  lake: { bpm: 70, wave: 'sine', mel: 'D5 - . F5 - . A5 - . G5 - F5 - E5 - . . D5 - . F5 - . E5 - . C5 - D5 - . - . .', bass: 'D3 . . . . . . . Bb2 . . . . . . . A2 . . . . . . . D3 . . . . . . .' },
  factory: { bpm: 120, wave: 'square', vol: 0.5, mel: 'E4 E4 . G4 . E4 . B4 A4 A4 . C5 . A4 . E5 D4 D4 . F4 . D4 . A4 G4 . B4 . D5 . . .', bass: 'E2 . E2 . E2 . E2 . A2 . A2 . A2 . A2 .' },
  palace: { bpm: 84, wave: 'triangle', mel: 'C5 - . Eb5 - G5 - . F5 - Eb5 - D5 - . . Ab4 - . C5 - Eb5 - . D5 - C5 - B4 - . .', bass: 'C3 . . . . . G2 . Ab2 . . . . . G2 .' },
  boss: { bpm: 150, wave: 'square', vol: 0.45, mel: 'D5 D5 F5 D5 A5 D5 F5 D5 Bb4 Bb4 D5 Bb4 F5 Bb4 D5 Bb4 C5 C5 E5 C5 G5 C5 E5 C5 A4 A4 C5 A4 E5 A4 G4 A4', bass: 'D3 D3 D3 D3 D3 D3 D3 D3 Bb2 Bb2 Bb2 Bb2 Bb2 Bb2 Bb2 Bb2' },
  bossfinal: { bpm: 160, wave: 'square', vol: 0.45, mel: 'E5 G5 B5 G5 E5 G5 B5 G5 C5 E5 G5 E5 C5 E5 G5 E5 D5 F#5 A5 F#5 D5 F#5 A5 F#5 B4 D5 F#5 D5 B4 D5 F#5 D5', bass: 'E2 E2 E2 E2 C2 C2 C2 C2 D2 D2 D2 D2 B1 B1 B1 B1' },
  story: { bpm: 64, wave: 'triangle', mel: 'G4 - - - B4 - - - D5 - - - B4 - - - C5 - - - E5 - - - D5 - - - G4 - - -', bass: 'G2 . . . . . . . C3 . . . . . . .' },
  north: { bpm: 58, wave: 'sine', mel: 'E4 - - - Bb4 - - - A4 - - - G4 - - - F4 - - - C5 - - - B4 - - - E4 - - -', bass: 'E2 . . . . . . . . . . . . . . .' },
  cave: { bpm: 80, wave: 'sine', mel: 'E5 . B5 . E6 . B5 . D5 . A5 . D6 . A5 . C5 . G5 . C6 . G5 . B4 . F#5 . B5 . F#5 .', bass: 'E2 . . . . . . . D2 . . . . . . .' },
  clock: { bpm: 100, wave: 'square', vol: 0.35, mel: 'C5 . . . C5 . . . G4 . . . G4 . . . Ab4 . . . Ab4 . . . F4 . . . G4 . . .', bass: 'C3 . C3 . C3 . C3 . Ab2 . Ab2 . G2 . G2 .' },
  finale: { bpm: 96, wave: 'triangle', mel: 'C5 - E5 - G5 - C6 - B5 - G5 - E5 - G5 - A5 - F5 - A5 - C6 - B5 - G5 - E5 - C5 -', bass: 'C3 . G2 . C3 . G2 . F2 . C3 . G2 . C3 .' },
  bells: { bpm: 120, wave: 'triangle', mel: 'E5 . E5 . E5 - . . E5 . E5 . E5 - . . E5 . G5 . C5 . D5 . E5 - - - . . . .', bass: 'C3 . . . G2 . . .' },
  calm: { bpm: 72, wave: 'sine', mel: 'G4 . C5 . E5 . C5 . G4 . B4 . D5 . B4 . A4 . C5 . E5 . C5 . F4 . A4 . C5 . A4 .', bass: 'C3 . . . . . . . F2 . . . . . . .' },
};
const NOTE_IDX = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
function hz(n) {
  const m = /^([A-G])(#|b)?(\d)$/.exec(n);
  if (!m) return 0;
  return 440 * Math.pow(2, (12 * (+m[3] + 1) + NOTE_IDX[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) - 69) / 12);
}
function parsePattern(str) {
  const tk = str.trim().split(/\s+/), ev = [];
  for (let i = 0; i < tk.length; i++) {
    if (tk[i] === '.' || tk[i] === '-') continue;
    let l = 1;
    while (tk[i + l] === '-') l++;
    ev.push({ s: i, f: hz(tk[i]), l });
  }
  return { ev, len: tk.length };
}
for (const k in TRACKS) { const T = TRACKS[k]; T.m = parsePattern(T.mel); T.b = parsePattern(T.bass); }

// какая музыка нужна сейчас
function musicKey() {
  if (OPT.song === 1) return 'bells';
  if (OPT.song === 2) return 'calm';
  if (st === 'scene' && sc) return { village: 'story', north: 'north', cave: 'cave', tower: 'clock', dawn: 'finale', fireworks: 'finale', room: 'finale' }[sc.steps[sc.i].bg] || 'story';
  if (['play', 'talk', 'story', 'end'].includes(st)) {
    if (fight) return L().final ? 'bossfinal' : 'boss';
    return { village: 'village', forest: 'forest', lake: 'lake', factory: 'factory', palace: 'palace' }[L().theme] || 'village';
  }
  return 'menu';
}
let musicGain = null, mCur = null, mStep = 0, mNext = 0;
function musicVoice(f, t0, dur, wave, vol) {
  const o = ac.createOscillator(), g = ac.createGain();
  o.type = wave; o.frequency.value = f;
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.linearRampToValueAtTime(vol, t0 + 0.02);
  g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
  o.connect(g).connect(musicGain);
  o.start(t0); o.stop(t0 + dur + 0.05);
}
function musicTick() {
  if (!ac || ac.state !== 'running') return;
  const key = musicKey(), want = OPT.mute ? 0 : OPT.music * 0.5;
  if (!musicGain || key !== mCur) { // смена мелодии: старые ноты замолкают, новая плавно нарастает
    if (musicGain) musicGain.disconnect();
    musicGain = ac.createGain(); musicGain.gain.value = 0.0001; musicGain.connect(ac.destination);
    mCur = key; mStep = 0; mNext = ac.currentTime + 0.1;
  }
  musicGain.gain.setTargetAtTime(Math.max(want, 0.0001), ac.currentTime, 0.2);
  const T = TRACKS[key], eighth = 30 / T.bpm;
  while (mNext < ac.currentTime + 0.4) {
    const s = mStep % T.m.len, sb = mStep % T.b.len;
    for (const e of T.m.ev) if (e.s === s) musicVoice(e.f, mNext, e.l * eighth * 0.95, T.wave, 0.5 * (T.vol || 1));
    for (const e of T.b.ev) if (e.s === sb) musicVoice(e.f, mNext, e.l * eighth * 1.6, 'sine', 0.55);
    mNext += eighth; mStep++;
  }
}
setInterval(musicTick, 120);

// --- общие настройки звука и звуки интерфейса ---
const beepBase = beep;
beep = function (...a) { if (!OPT.mute) beepBase(...a); };
addEventListener('pointerdown', (e) => {
  au();
  if (e.target && e.target.closest && e.target.closest('button')) beepBase(660, 0.04, 0.03);
});
const unlockBase = unlock;
unlock = function (k) { const had = Save.data.ach[k]; unlockBase(k); if (!had) [784, 988, 1319].forEach((f, i) => beep(f, 0.18, 0.05, 'square', i * 0.1)); };
const hurtV = hurt;
hurt = function () { // вибрация выключается в настройках
  const was = navigator.vibrate; if (OPT.vibe === false) navigator.vibrate = () => {};
  hurtV(); navigator.vibrate = was;
};

// --- секреты: в каждом уровне спрятана тайная снежинка ---
const SEC = [[336, 616], [22, 600], [338, 30], [24, 34], [190, 616], [340, 330], [20, 330], [190, 24], [330, 470], [30, 480]];
let secretSpot = null, lastNovaCd = 0, achT = 0;
const loadS7 = load;
load = function () {
  loadS7();
  const [a, b] = SEC[level - 1];
  secretSpot = (Save.data.flakes || []).includes(level) ? null : { x: a, y: b };
  while (secretSpot && blocked(secretSpot.x, secretSpot.y)) secretSpot.x += secretSpot.x > WW / 2 ? -8 : 8;
};
const flakeCount = () => (Save.data.flakes || []).length;
Object.assign(ACH, {
  flakes: ['Коллекционер', 'найти все 10 тайных снежинок'],
  arsenal: ['Полный арсенал', 'купить всё оружие'],
  hunter: ['Охотник на боссов', 'победить 5 боссов'],
  master: ['Мастер улучшений', 'прокачать любое улучшение до максимума'],
  blast: ['Взрывной характер', 'использовать снежный взрыв 10 раз'],
  rich2: ['Богач', 'накопить 500 монет'],
});
function checkAch() {
  const d = Save.data;
  if (flakeCount() >= 10) unlock('flakes');
  if (CFG.weapons.every((w, i) => !w.price || d.weapons.includes(i))) unlock('arsenal');
  if ((d.stats.boss || 0) >= 5) unlock('hunter');
  if (Object.keys(UP).some((k) => upLv(k) >= UP[k].max)) unlock('master');
  if ((d.stats.nova || 0) >= 10) unlock('blast');
  if (d.coins >= 500) unlock('rich2');
}
const bossDownS7 = bossDown;
bossDown = function () { bossDownS7(); Save.update((d) => { d.stats.boss = (d.stats.boss || 0) + 1; }); };
const updateS7 = update;
update = function (dt) {
  updateS7(dt);
  if (st !== 'play') return;
  if (cdN > lastNovaCd + 5) Save.update((d) => { d.stats.nova = (d.stats.nova || 0) + 1; });
  lastNovaCd = cdN;
  if (secretSpot && dist(hero, secretSpot) < 11) {
    Save.update((d) => { d.flakes = [...(d.flakes || []), level]; d.coins += 25; });
    burst(secretSpot, '#bfe8ff');
    [1047, 1319, 1568].forEach((f, i) => beep(f, 0.15, 0.05, 'square', i * 0.08));
    msg = 'Тайная снежинка! +25 монет (' + flakeCount() + '/10)'; msgT = 3;
    secretSpot = null;
  }
  if ((achT -= dt) <= 0) { achT = 0.5; checkAch(); }
};
const drawS7 = draw;
draw = function () {
  drawS7();
  if (st !== 'play' || !secretSpot) return;
  x.setTransform(3, 0, 0, 3, 0, 0);
  const a = secretSpot.x - cam.x, b = secretSpot.y - cam.y, near = dist(hero, secretSpot) < 70, pulse = Math.sin(t * 4);
  if (!near && pulse < 0.9) return; // издалека только редкий блик
  const r = near ? 3 + Math.round(pulse) : 1;
  box('#bfe8ff', a - r, b, r * 2 + 1, 1); box('#bfe8ff', a, b - r, 1, r * 2 + 1);
  if (near) { box('#ffffff', a - 1, b - 1, 3, 3); box('#bfe8ff', a - r + 1, b - r + 1, 1, 1); box('#bfe8ff', a + r - 1, b + r - 1, 1, 1); }
};

// --- настройки: вибрация, левша, звук, сброс прогресса; кнопка звука на экране ---
const menuS7 = menu;
menu = function (page) {
  menuS7(page);
  const mk = (text, fn) => { const b = document.createElement('button'); b.textContent = text; b.onclick = fn; ui.insertBefore(b, ui.lastElementChild); return b; };
  if (page === 'opts') {
    const tog = (label, fn) => mk(label, () => { au(); fn(); saveOpt(); menu('opts'); });
    tog('Вибрация: ' + (OPT.vibe === false ? 'выкл' : 'вкл'), () => (OPT.vibe = OPT.vibe === false));
    tog('Кнопки: ' + (OPT.lefty ? 'для левши' : 'для правши'), () => (OPT.lefty = !OPT.lefty));
    tog('Весь звук: ' + (OPT.mute ? 'выкл' : 'вкл'), () => (OPT.mute = !OPT.mute));
    const r = mk('Сбросить прогресс', () => {
      if (r._arm) {
        try { localStorage.removeItem(SAVE_KEY); localStorage.removeItem('subtix-level'); } catch (e) {}
        Save.data = Save.load(); menu('main');
      } else { r._arm = true; r.textContent = 'Нажмите ещё раз: удалить всё'; setTimeout(() => { r._arm = false; r.textContent = 'Сбросить прогресс'; }, 3000); }
    });
  }
  if (page === 'ach') {
    const p = document.createElement('p');
    p.textContent = `Снежинки: ${flakeCount()}/10 · Боссов: ${Save.data.stats.boss || 0}`;
    ui.insertBefore(p, ui.lastElementChild);
  }
};
document.body.classList.toggle('lefty', !!OPT.lefty);
const applyLefty = () => document.body.classList.toggle('lefty', !!OPT.lefty);
const saveOptS7 = saveOpt;
saveOpt = function () { saveOptS7(); applyLefty(); };
const mb = document.createElement('button');
mb.id = 'mb'; mb.onclick = () => { OPT.mute = !OPT.mute; saveOpt(); setText(mb, OPT.mute ? '🔇' : '🔊'); };
hud.append(mb);
setText(mb, OPT.mute ? '🔇' : '🔊');

// --- подсказка: игра рассчитана на вертикальный экран ---
const rot = document.createElement('div');
rot.id = 'rot'; rot.textContent = '↻ Поверните телефон вертикально';
document.body.append(rot);
