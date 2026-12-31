// ===== HD-ПЕРСОНАЖИ: герой и боссы, анимация шага и атаки =====
// [шапка, волосы, куртка, кожа, штаны, особенность]
const HD = {
  hero: ['#d83a3a', '#6b3f22', '#2f9e5b', '#f2b98f', '#2c3566', 'scarf'],
  herogold: ['#ffd84a', '#6b3f22', '#e8b020', '#f2b98f', '#2c3566', 'scarf'],
  hmur: ['#3d3148', '#8d8794', '#66546e', '#d9b7a0', '#2c2438', 'beard'],
  elf: ['#5a1f6e', '#202020', '#35204a', '#cfd8b0', '#241432', 'ears'],
  jack: ['#e8fbff', '#e8fbff', '#2f8fc4', '#cfe6ff', '#1f4a7a', 'spikes'],
  king: ['#ffd84a', '#bfe3ff', '#3b4f9e', '#cfe0f5', '#1f2a5c', 'crown beard cape'],
  santa: ['#c92a2a', '#f4f8ff', '#c92a2a', '#f2b98f', '#8f1d1d', 'beard'],
  metel: ['#e6f4ff', '#e6f4ff', '#7aa8d8', '#e0eeff', '#5a80b8', 'long cape'],
  golem: ['#6aa0d0', '#6aa0d0', '#7fb0d8', '#bfe3ff', '#3a6a9a', 'wide spikes'],
  mirror: ['#1a1a2e', '#1a1a2e', '#4a2a5e', '#b8a8d8', '#2a1a3a', 'scarf cape'],
  keeper: ['#c9a050', '#e8e0c0', '#3a4a6a', '#f2c9a0', '#222c44', 'beard clock'],
  queen: ['#9fe8ff', '#e8f4ff', '#6a4ac0', '#e6f0ff', '#3a2a80', 'crown long cape'],
  zere: ['#c9408f', '#24161a', '#e0567a', '#f2b98f', '#2c3566', 'long'],
  sala: ['#2b62b8', '#1d1512', '#e89a2c', '#f2b98f', '#2c3566', ''],
  iskra: ['#2f9e5b', '#c8641e', '#ffd84a', '#f2b98f', '#2c3566', 'long ears'],
  makar: ['#5a3820', '#d0d0d0', '#7a5a3a', '#f2b98f', '#3a2a1a', 'beard'],
  timur: ['#8a5a32', '#1d1512', '#4a7a8a', '#f2b98f', '#2c3566', ''],
  aisulu: ['#8a2f3a', '#c9c9d4', '#7a4a8a', '#f2b98f', '#3a2a4a', 'long'],
  vend: ['#d86a2a', '#4a2a1a', '#2f8f8f', '#f2b98f', '#2c3566', 'long'],
  miner: ['#e0a020', '#8a6a4a', '#555a6a', '#f2b98f', '#3a3a4a', 'beard'],
  fisher: ['#6a8a3a', '#3a2a1a', '#8a5a2a', '#f2b98f', '#2c3566', ''],
  apprentice: ['#a03030', '#2a1a1a', '#3a3a5a', '#f2b98f', '#2c2438', ''],
  snegur: ['#6ab0ff', '#f4f8ff', '#e8f4ff', '#f6e8e0', '#8ab0e0', 'long'],
};
function hdSprite(name, step, atk) {
  const key = 'hd' + name + step + atk;
  if (cache[key]) return cache[key];
  const [hat, hair, coat, skin, pants, extra] = HD[name], has = (f) => extra.includes(f);
  const c = art(26, 32, (r) => {
    const wide = has('wide') ? 2 : 0, lift = step === 1 ? 1 : 0, lift2 = step === 2 ? 1 : 0;
    if (has('cape')) { r('#24306a', 5, 15, 16, 12); r('#3a4a92', 4, 22, 18, 6); }
    // ноги и ботинки
    r(pants, 9, 24, 3, 5 - lift); r(pants, 14, 24, 3, 5 - lift2);
    r('#3a2418', 8, 28 - lift, 4, 3); r('#3a2418', 14, 28 - lift2, 4, 3);
    // куртка с тенью и мехом
    r(coat, 8 - wide, 15, 10 + wide * 2, 10); r('#00000035', 15 + wide, 15, 3, 10); r('#ffffff30', 8 - wide, 16, 2, 8);
    r('#f4f8ff', 8 - wide, 23, 10 + wide * 2, 2); r('#2a1a10', 8 - wide, 20, 10 + wide * 2, 1); r('#ffd84a', 12, 20, 2, 1);
    // руки: при атаке подняты
    for (const [a, s] of [[5 - wide, lift], [18 + wide, lift2]]) {
      const top = atk ? 10 : 16 + s;
      r(coat, a, top, 3, 7); r('#f4f8ff', a, atk ? top : top + 5, 3, 1); r(skin, a, atk ? top - 2 : top + 7, 3, 2);
    }
    // голова
    r(skin, 8, 7, 10, 9); r('#00000025', 16, 8, 2, 8);
    r(hair, 7, 7, 2, has('long') ? 16 : 6); r(hair, 17, 7, 2, has('long') ? 16 : 6); r(hair, 9, 7, 8, 1);
    r('#1a1a2e', 10, 10, 2, 2); r('#1a1a2e', 14, 10, 2, 2); r('#ffffff', 10, 10, 1, 1); r('#ffffff', 14, 10, 1, 1);
    r('#e8807080', 9, 12, 2, 1); r('#e8807080', 15, 12, 2, 1); r('#7a3a30', 12, 13, 2, 1);
    if (has('beard')) { r(hair, 8, 13, 10, 5); r(hair, 10, 18, 6, 2); r('#7a3a30', 12, 14, 2, 1); }
    if (has('ears')) { r(skin, 5, 8, 2, 3); r(skin, 19, 8, 2, 3); r(skin, 4, 7, 1, 2); r(skin, 21, 7, 1, 2); }
    // головной убор
    if (has('crown')) { r('#ffd84a', 8, 4, 10, 3); for (const a of [8, 12, 16]) r('#ffd84a', a, 1, 2, 3); r('#ff4a7a', 12, 5, 2, 1); }
    else if (has('spikes')) for (let i = 0; i < 5; i++) r(hat, 7 + i * 3 - (i > 3), 3 + (i % 2) * 2, 2, 5);
    else { r(hat, 8, 3, 10, 4); r(hat, 10, 2, 7, 1); r(hat, 17, 4, 3, 3); r('#f4f8ff', 7, 6, 12, 2); r('#f4f8ff', 19, 6, 3, 3); }
    if (has('scarf')) { r('#d83a3a', 8, 15, 10, 2); r('#a82a2a', 15, 17, 3, 5 + lift); }
    if (has('clock')) { r('#ffd84a', 10, 16, 6, 6); r('#f4f8ff', 11, 17, 4, 4); r('#1a1a2e', 13, 17, 1, 3); }
    if (atk) { r('#fff3a0', 5 - wide, 5, 3, 1); r('#fff3a0', 6 - wide, 4, 1, 3); r('#fff3a0', 18 + wide, 5, 3, 1); r('#fff3a0', 19 + wide, 4, 1, 3); }
  });
  // тёмный контур вокруг фигуры
  const out = document.createElement('canvas'); out.width = 28; out.height = 34;
  const g = out.getContext('2d'), sil = document.createElement('canvas'); sil.width = 26; sil.height = 32;
  const s = sil.getContext('2d');
  s.drawImage(c, 0, 0); s.globalCompositeOperation = 'source-in'; s.fillStyle = '#141427'; s.fillRect(0, 0, 26, 32);
  for (const [a, b] of [[0, 1], [2, 1], [1, 0], [1, 2]]) g.drawImage(sil, a, b);
  g.drawImage(c, 1, 1);
  return (cache[key] = out);
}
let heroAtk = 0, bossAtk = 0, lastFire = 0, lastThr = 0, facing = 1;
const personFlat = person;
person = function (name, p, walk, k = 1) {
  if (!HD[name]) return personFlat(name, p, walk, k);
  const isHero = p === hero, isBoss = p === boss;
  if (isHero) { if (fire > lastFire + 0.05) heroAtk = t + 0.15; lastFire = fire; if (Math.abs(vel.x) > 8) facing = Math.sign(vel.x); }
  if (isBoss) { if (thr > lastThr + 0.5) bossAtk = t + 0.4; lastThr = thr; }
  const atk = (isHero && t < heroAtk) || (isBoss && t < bossAtk) ? 1 : 0;
  const step = walk ? 1 + (Math.floor(t * 7) % 2) : 0;
  const im = hdSprite(name, step, atk), size = isHero ? 2 / 3 : k * 2 / 3;
  if (isHero && facing < 0) {
    x.save(); x.translate((p.x - cam.x) * 2, 0); x.scale(-1, 1); stamp(im, p, size); x.restore();
  } else stamp(im, p, size);
};
// крупные портреты в диалогах
Object.assign(FACE, { Метелица: 'metel', Голем: 'golem', Двойник: 'mirror', Хранитель: 'keeper', Стужа: 'queen' });
const drawNoFace = draw;
draw = function () {
  drawNoFace();
  if (!['story', 'talk', 'end'].includes(st)) return;
  const pages = st === 'end' ? endPages() : st === 'talk' ? dlg.p : STORY[L().story];
  const name = FACE[pages[pg] && pages[pg][0]];
  if (!HD[name]) return;
  x.fillStyle = '#1b2a55'; x.fillRect(67, 41, 46, 52);
  x.imageSmoothingEnabled = false;
  x.drawImage(hdSprite(name, 0, 0), 69, 42, 42, 51);
};
