// ===== УРОВНИ: вся информация об уровне в одном месте =====
// kind: 'gifts' = собрать подарки, потом босс; 'boss' = сразу бой с боссом
// theme: village, forest, lake, factory, palace (вид и препятствия)
// boss / npc / story: номера в списках BOSS, NPC, STORY (js/story.js)
// ending: после босса показать финал ENDING
const lv = (o) => ({ kind: 'gifts', gifts: 0, snowmen: 0, wolves: 0, ice: false, ...o });
const LEVELS = [
  lv({
    name: 'Деревня',
    gifts: 5,
    snowmen: 3,
    wolves: 0,
    theme: 'village',
    ground: '#dbe8f8',
    night: '#14245a80',
    boss: 0,
    npc: 0,
    story: 0,
  }),
  lv({
    name: 'Лес',
    gifts: 7,
    snowmen: 5,
    wolves: 1,
    theme: 'forest',
    ground: '#c9dcef',
    night: '#0a2a3a8c',
    boss: 1,
    npc: 1,
    story: 1,
  }),
  lv({
    name: 'Озеро',
    gifts: 9,
    snowmen: 7,
    wolves: 3,
    theme: 'lake',
    ice: true,
    ground: '#d3e6f7',
    night: '#10306470',
    boss: 2,
    npc: 2,
    story: 2,
  }),
  lv({
    name: 'Фабрика',
    gifts: 11,
    snowmen: 9,
    wolves: 4,
    theme: 'factory',
    ground: '#cfd6e8',
    night: '#2a123f85',
    boss: 3,
    npc: 3,
    story: 3,
  }),
  lv({
    name: 'Дворец Санты',
    kind: 'boss',
    theme: 'palace',
    ground: '#b9c3e6',
    night: '#2b0a3085',
    boss: 4,
    npc: 4,
    story: 4,
    ending: true,
  }),
  // 6-10: продолжение после Санты. wind = сила ветра, icicles = падающие сосульки, sight = обзор в тумане (1 = обычный)
  lv({ name: 'Ярмарка Метелицы', gifts: 9, snowmen: 6, wolves: 2, theme: 'village', wind: 26, ground: '#d8e6f5', night: '#1a1f5c80', boss: 5, npc: 5, story: 5 }),
  lv({ name: 'Кристальная пещера', gifts: 10, snowmen: 4, wolves: 2, turrets: 3, theme: 'palace', ground: '#a9c4e6', night: '#0a1a4a90', boss: 6, npc: 6, story: 6 }),
  lv({ name: 'Зеркальное озеро', gifts: 11, snowmen: 5, wolves: 3, bats: 4, icicles: true, theme: 'lake', ice: true, ground: '#d0e8f8', night: '#10306a70', boss: 7, npc: 7, story: 7 }),
  lv({ name: 'Часовая башня', gifts: 12, snowmen: 6, wolves: 3, bats: 5, turrets: 3, sight: 0.55, theme: 'factory', ground: '#c8cfe6', night: '#12081aa8', boss: 8, npc: 8, story: 8 }),
  lv({ name: 'Сердце Зимы', kind: 'boss', theme: 'palace', wind: 10, icicles: true, ground: '#aab6e6', night: '#240a38a0', boss: 9, npc: 9, story: 9, ending: true, final: true, endText: ENDING2 }),
];
for (let i = STORY.length; i < LEVELS.length; i++)
  STORY.push([['Скоро', 'Продолжение истории', 'появится позже']]);
const L = () => LEVELS[level - 1]; // текущий уровень
const endPages = () => L().endText || ENDING; // финальные реплики после босса

// заставки, которые показываются после босса уровня (список SCENES в js/scenes.js)
LEVELS[4].scene = 'north';
LEVELS[6].scene = 'crystal';
LEVELS[8].scene = 'clock';
LEVELS[9].scene = 'finale';
