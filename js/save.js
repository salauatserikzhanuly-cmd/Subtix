// ===== СОХРАНЕНИЕ: один объект с версией. Новые поля добавляйте в fresh() =====
const SAVE_KEY = 'subtix-save-v2';
const Save = {
  data: null,
  fresh: () => ({
    v: 2,
    maxLevel: 1,
    coins: 0,
    weapons: [0],
    upgrades: {},
    ach: {},
    stats: { runs: 0, wins: 0 },
  }),
  load() {
    let d = null;
    try {
      d = JSON.parse(localStorage.getItem(SAVE_KEY));
    } catch (e) {}
    if (!d || d.v !== 2) {
      d = Save.fresh();
      try {
        d.maxLevel = Math.max(1, parseInt(localStorage.getItem('subtix-level')) || 1);
      } catch (e) {} // перенос из старой версии
    }
    return { ...Save.fresh(), ...d };
  },
  write() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(Save.data));
    } catch (e) {}
  },
  update(fn) {
    fn(Save.data);
    Save.write();
  },
};
Save.data = Save.load();
const saved = () => Math.max(1, Math.min(Save.data.maxLevel, CFG.playable, LEVELS.length));
const save = (n) =>
  Save.update((d) => {
    d.maxLevel = Math.max(d.maxLevel, Math.min(n, LEVELS.length));
  });
