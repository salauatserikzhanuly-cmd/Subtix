// ===== Достижения, секрет, установка игры (кино-сцены теперь в js/scenes.js) =====
const ACH = {
  first: ['Первая победа', 'победить первого босса'],
  santa: ['Санта свободен', 'пройти уровень 5'],
  heart: ['Сердце Зимы', 'пройти уровень 10'],
  clean: ['Без царапины', 'победить босса без урона'],
  rich: ['Копилка', 'накопить 100 монет'],
  secret: ['Тайный снег', '???'],
};
function unlock(k) {
  if (Save.data.ach[k]) return;
  Save.update((d) => { d.ach[k] = 1; });
  const e = document.createElement('div');
  e.textContent = '★ ' + ACH[k][0];
  e.style.cssText = 'position:fixed;top:calc(env(safe-area-inset-top,0px) + 56px);left:50%;transform:translateX(-50%);background:#ffd84a;color:#1a1a2e;padding:8px 14px;border-radius:8px;z-index:60;font:bold 14px monospace;white-space:nowrap';
  document.body.append(e);
  setTimeout(() => e.remove(), 2500);
}

let prevSt = st, clean = true, wasFight = false;
const hurt8 = hurt;
hurt = function () {
  const h = hp;
  hurt8();
  if (hp < h) { clean = false; if (navigator.vibrate && OPT.vibe !== false) navigator.vibrate(80); }
};
const update8 = update;
update = function (dt) {
  update8(dt);
  if (fight && !wasFight) clean = true;
  wasFight = fight;
  if (Save.data.coins >= 100) unlock('rich');
  if (st === prevSt) return;
  const from = prevSt;
  prevSt = st;
  // победа над боссом: уровень закончен
  if (from === 'play' && (st === 'end' || (st === 'talk' && !fight && met !== null && bossHp <= 0))) {
    unlock('first');
    if (clean) unlock('clean');
    if (level === 5) unlock('santa');
    if (level === 10) unlock('heart');
  }
};

let taps = 0, installEvt = null;
addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installEvt = e; });
const menu8 = menu;
menu = function (page) {
  menu8(page);
  const add = (tag, text, fn) => {
    const e = document.createElement(tag);
    e.textContent = text;
    if (fn) e.onclick = fn;
    ui.append(e);
  };
  if (page === 'main') {
    add('button', 'Достижения', () => menu('ach'));
    if (installEvt) add('button', 'Установить игру', () => { installEvt.prompt(); installEvt = null; menu('main'); });
    const title = ui.querySelector('h1');
    if (title) title.onclick = () => {
      if (++taps === 5 && !Save.data.ach.secret) { addCoins(50); unlock('secret'); }
    };
  }
  if (page === 'ach') {
    add('h1', 'Достижения');
    for (const [k, [n, d]] of Object.entries(ACH)) add('p', (Save.data.ach[k] ? '★ ' : '☆ ') + n + ': ' + d);
    add('button', 'Назад', () => menu('main'));
  }
};
menu('main');
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
