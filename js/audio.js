// ===== ЗВУК: сигналы и мелодия =====
function beep(f, d = 0.12, v = 0.05, type = 'square', when = 0) {
  const vol = type === 'triangle' ? OPT.music : OPT.sfx;
  if (!ac || !vol) return;
  const o = ac.createOscillator(),
    g = ac.createGain(),
    a = ac.currentTime + when;
  o.type = type;
  o.frequency.value = f;
  g.gain.setValueAtTime(v * vol, a);
  g.gain.exponentialRampToValueAtTime(0.001, a + d);
  o.connect(g).connect(ac.destination);
  o.start(a);
  o.stop(a + d);
}

function au() {
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    ac.resume();
  } catch (e) {}
}
