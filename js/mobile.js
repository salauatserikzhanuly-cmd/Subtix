// ===== ТЕЛЕФОНЫ: два пальца, джойстик, полный экран, экран не гаснет =====
let moveId = null;
const ring = document.createElement('div');
ring.style.cssText = 'position:fixed;width:80px;height:80px;margin:-40px;border:3px solid #ffffff70;border-radius:50%;pointer-events:none;display:none;z-index:5';
document.body.append(ring);
// палец, который ведёт героя, один: остальные касания поля его не сбивают
for (const type of ['pointerdown', 'pointermove', 'pointerup', 'pointercancel'])
  addEventListener(type, (e) => {
    if (e.target !== cv) return;
    if (start && e.pointerId !== moveId) return e.stopPropagation();
    if (type === 'pointerdown') {
      moveId = e.pointerId;
      if (st === 'play' && e.pointerType === 'touch') Object.assign(ring.style, { display: 'block', left: e.clientX + 'px', top: e.clientY + 'px' });
    } else if (type !== 'pointermove') ring.style.display = 'none';
  }, true);
// второй палец не создаёт click, поэтому нажимаем кнопку сами
hud.addEventListener('pointerdown', (e) => {
  const b = e.target.closest('button');
  if (b && !e.isPrimary && !b.disabled) { e.preventDefault(); b.click(); }
});
addEventListener('contextmenu', (e) => e.preventDefault());
addEventListener('gesturestart', (e) => e.preventDefault());

// экран не гаснет во время игры
let lock = null, asking = false;
setInterval(async () => {
  if (st !== 'play') ring.style.display = 'none';
  if (!navigator.wakeLock || asking) return;
  const need = st === 'play' && !document.hidden;
  asking = true;
  try {
    if (need && (!lock || lock.released)) lock = await navigator.wakeLock.request('screen');
    else if (!need && lock) { await lock.release(); lock = null; }
  } catch (e) {}
  asking = false;
}, 1000);

const menuMob = menu;
menu = function (page) {
  menuMob(page);
  const root = document.documentElement;
  if (page !== 'main' || !root.requestFullscreen || matchMedia('(display-mode: standalone)').matches) return;
  const b = document.createElement('button');
  b.textContent = 'Полный экран';
  b.onclick = () => (document.fullscreenElement ? document.exitFullscreen() : root.requestFullscreen()).catch(() => {});
  ui.append(b);
};
menu('main');
