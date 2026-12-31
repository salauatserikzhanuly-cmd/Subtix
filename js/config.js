// ===== НАСТРОЙКИ: скорость, жизни, враги, оружие =====
// ===== НАСТРОЙКИ ИГРЫ: меняйте числа, сохраните файл и обновите страницу =====
const CFG = {
  playable: 10, // сколько уровней открыто игроку (всего 10)
  heroSpeed: 65,
  fastSpeed: 85, // скорость героя и на коньках
  hp: { easy: 5, normal: 3, hard: 2 }, // жизни по режимам
  weapons: [
    // name название, rate пауза, speed скорость, dmg урон, r размер, from с какого уровня
    { name: 'Снежок', rate: 0.5, speed: 130, dmg: 1, r: 2, from: 1, color: '#ffffff' },
    {
      name: 'Хлопушка',
      rate: 0.8,
      speed: 120,
      dmg: 1,
      r: 2,
      from: 2,
      color: '#ffd84a',
      spread: 3,
    },
    {
      name: 'Фейерверк',
      rate: 1,
      speed: 100,
      dmg: 2,
      r: 4,
      from: 4,
      color: '#ff6ad5',
      pierce: true,
    },
  ],
};

// ===== НОВЫЕ ОРУЖИЯ: покупаются в Арсенале за монеты (price = цена) =====
// type: boomerang (возвращается), mine (взрыв по площади, radius), chain (молния по цепочке, chain целей)
// jitter = разброс, life = время полёта, range = дальность
CFG.weapons.push(
  { name: 'Серпантин', rate: 0.13, speed: 150, dmg: 0.4, r: 1, color: '#ff6ad5', price: 40, jitter: 0.15, life: 1.1 },
  { name: 'Леденец', rate: 0.7, speed: 110, dmg: 1.5, r: 3, color: '#ff8ad0', price: 60, pierce: true, type: 'boomerang', life: 2.6, range: 90 },
  { name: 'Ёлочная мина', rate: 1.4, dmg: 3, radius: 38, color: '#ffd84a', price: 80, type: 'mine' },
  { name: 'Гирлянда', rate: 0.9, dmg: 1.2, range: 110, chain: 3, color: '#6ad1ff', price: 100, type: 'chain' },
  { name: 'Бенгальский', rate: 0.08, speed: 90, dmg: 0.35, r: 3, color: '#ffb02e', price: 120, pierce: true, jitter: 0.25, life: 0.35, range: 45 },
);
