// ===== ПЕРСОНАЖИ: пиксели и цвета. Одна буква = один цвет, точка = пусто =====
const BODY = [
  '....HHHH....',
  '...HHHHHH...',
  '..wwwwwwww..',
  '..hssssssh..',
  '..hskssksh..',
  '..hssssssh..',
  '...ssssss...',
  '..ccwwwwcc..',
  '.ccccwwcccc.',
  '.sccccccccs.',
  '..cccccccc..',
  '..cccccccc..',
];

const LEGS = [
  ['...pp..pp...', '..bbb..bbb..'],
  ['....pppp....', '...bbbbbb...'],
];

const GIRL = BODY.map((r, i) =>
  i > 5 && i < 11 ? r.slice(0, 1) + 'h' + r.slice(2, 10) + 'h' + r.slice(11) : r,
);

const BEARD = BODY.map((r, i) =>
  i > 5 && i < 10 ? r.slice(0, 3) + 'wwwwww' + r.slice(9) : r,
);

const base = { s: '#f2b98f', k: '#1a1a2e', w: '#f4f8ff', b: '#3a2418', p: '#2c3566' };

const LOOK = {
  hero: [BODY, { H: '#d83a3a', h: '#6b3f22', c: '#2f9e5b' }],
  zere: [GIRL, { H: '#c9408f', h: '#24161a', c: '#e0567a' }],
  sala: [BODY, { H: '#2b62b8', h: '#1d1512', c: '#e89a2c' }],
  santa: [BEARD, { H: '#c92a2a', h: '#f4f8ff', c: '#c92a2a', p: '#8f1d1d' }],
};

const SNOWMAN = [
  '...kkkk...',
  '...kkkk...',
  '..kkkkkk..',
  '..wwwwww..',
  '..wkwwkw..',
  '..wwooww..',
  '...rrrr...',
  '.wwwwrwww.',
  'wwwwkwwwww',
  'wwwwwwwwww',
  'wwwwkwwwww',
  '.wwwwwwww.',
];

const PRESENT = [
  '.yy....yy.',
  '..yy..yy..',
  'rrrryyrrrr',
  'yyyyyyyyyy',
  '.rrryyrrr.',
  '.rrryyrrr.',
  '.rrryyrrr.',
  '.rrryyrrr.',
];

const WOLF = [
  '.........aa.',
  '.a......aaaa',
  'aa.....aakaa',
  '.aaaaaaaaaaw',
  '..aaaaaaaa..',
  '..awwwwwaa..',
  '..a.a..a.a..',
  '..a.a..a.a..',
];

// ===== БОССЫ И ЖИТЕЛИ: имя, жизни, тип атаки, диалоги [кто, строки...] =====
const ELF = [
  '.......HH...',
  '.....HHHH...',
  '..HHHHHHHH..',
  ...BODY.slice(3, 4),
  '.shskssksh s.'.replace(' ', ''),
  ...BODY.slice(5),
];

const KING = ['..y..yy..y..', '..yy.yy.yy..', '..yyyyyyyy..', ...BEARD.slice(3)];

Object.assign(LOOK, {
  hmur: [BEARD, { H: '#3d3148', h: '#8d8794', c: '#66546e', s: '#d9b7a0' }],
  elf: [ELF, { H: '#5a1f6e', h: '#202020', c: '#35204a', s: '#cfd8b0' }],
  jack: [BODY, { H: '#e8fbff', h: '#e8fbff', c: '#2f8fc4', s: '#cfe6ff' }],
  king: [KING, { h: '#bfe3ff', c: '#3b4f9e', s: '#cfe0f5', p: '#1f2a5c' }],
  makar: [BEARD, { H: '#5a3820', h: '#d0d0d0', c: '#7a5a3a' }],
  iskra: [GIRL, { H: '#2f9e5b', h: '#c8641e', c: '#ffd84a' }],
  button: [
    BODY,
    { H: '#1a1a2e', h: '#eef6ff', c: '#eef6ff', s: '#eef6ff', p: '#c5d8f0' },
  ],
  timur: [BODY, { H: '#8a5a32', h: '#1d1512', c: '#4a7a8a' }],
  aisulu: [GIRL, { H: '#8a2f3a', h: '#c9c9d4', c: '#7a4a8a' }],
});

// ===== ВНЕШНОСТЬ НОВЫХ ПЕРСОНАЖЕЙ (продолжение истории) =====
Object.assign(LOOK, {
  metel: [GIRL, { h: '#e6f4ff', c: '#7aa8d8', s: '#e0eeff', H: '#e6f4ff' }],
  golem: [BODY, { H: '#6aa0d0', h: '#6aa0d0', c: '#7fb0d8', s: '#bfe3ff', p: '#3a6a9a' }],
  mirror: [BODY, { H: '#1a1a2e', h: '#1a1a2e', c: '#4a2a5e', s: '#b8a8d8', p: '#2a1a3a' }],
  keeper: [BEARD, { H: '#c9a050', h: '#e8e0c0', c: '#3a4a6a' }],
  queen: [KING, { h: '#e8f4ff', c: '#6a4ac0', s: '#e6f0ff', p: '#3a2a80' }],
  vend: [GIRL, { H: '#d86a2a', h: '#4a2a1a', c: '#2f8f8f' }],
  miner: [BEARD, { H: '#e0a020', h: '#8a6a4a', c: '#555a6a' }],
  fisher: [BODY, { H: '#6a8a3a', h: '#3a2a1a', c: '#8a5a2a' }],
  apprentice: [BODY, { H: '#a03030', h: '#2a1a1a', c: '#3a3a5a' }],
  snegur: [GIRL, { H: '#6ab0ff', h: '#f4f8ff', c: '#e8f4ff', s: '#f6e8e0' }],
  herogold: [BODY, { H: '#ffd84a', h: '#6b3f22', c: '#e8b020' }],
});
const BAT = ['.a......a.', 'aaa.aa.aaa', 'aaaaaaaaaa', '.aar..raa.', '..aaaaaa..', '...a..a...'];
const TURRET = ['....bb....', '...bwbb...', '..bbwbbb..', '..bbwbbb..', '.bbbbwbbb.', '..bbbbbb..', '.kkkkkkkk.', 'kkkkkkkkkk', 'kkkkkkkkkk'];
