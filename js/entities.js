// ===== ИГРОВАЯ ЛОГИКА: герой, враги, боссы, стрельба, диалоги =====
function foeAI(dt) {
  const hard = OPT.mode === 'hard' ? 1.25 : OPT.mode === 'easy' ? 0.75 : 1;
  for (const f of foes) {
    const d = dist(f, hero);
    let v = { x: Math.cos(f.a) * 10, y: Math.sin(f.a) * 10 };
    f.cd -= dt;
    if (rnd(1) < dt * 0.5) f.a = rnd(6.28);
    if (f.type === 'wolf') {
      // волк: замирает, потом делает рывок
      if (f.cd <= 0 && d < 110) {
        f.dash = toward(f, hero, 110 * hard);
        f.cd = 2.4;
      }
      if (f.cd > 1.9 && f.dash) v = f.dash;
      else if (d < 110) v = { x: 0, y: 0 };
    } else if (d < 120) {
      // снеговик: держит дистанцию и бросает ледышки
      const to = toward(f, hero, (14 + level * 4) * hard);
      v = d > 55 ? to : { x: -to.y, y: to.x };
      if (f.cd <= 0) {
        const a = toward(f, hero, 60 * hard);
        coal.push({ x: f.x, y: f.y, vx: a.x, vy: a.y, snow: true });
        f.cd = 2.5 + rnd(1.5);
      }
    }
    for (const o of foes)
      if (o !== f && dist(o, f) < 22) {
        const p = toward(o, f, 20);
        v = { x: v.x + p.x, y: v.y + p.y };
      }
    const nx = clamp(f.x + v.x * dt, 8, WW - 8),
      ny = clamp(f.y + v.y * dt, 8, WH - 8);
    if (!blocked(nx, f.y)) f.x = nx;
    else f.a += 2;
    if (!blocked(f.x, ny)) f.y = ny;
    if (d < 9) hurt();
  }
}

function shoot(dt) {
  const w = CFG.weapons[wp];
  fire -= dt;
  if (fire > 0) return;
  const all = fight ? [boss] : foes;
  let best,
    bd = fight ? 150 : 100;
  for (const f of all) {
    const d = dist(f, hero);
    if (d < bd) {
      bd = d;
      best = f;
    }
  }
  if (!best) return;
  fire = w.rate * (sUsed ? 0.75 : 1);
  const a = toward(hero, best, w.speed),
    n = w.spread || 1;
  for (let i = 0; i < n; i++) {
    const o = (i - (n - 1) / 2) * 0.3,
      c = Math.cos(o),
      s = Math.sin(o);
    balls.push({
      x: hero.x,
      y: hero.y,
      vx: a.x * c - a.y * s,
      vy: a.x * s + a.y * c,
      d: w.dmg,
      r: w.r,
      c: w.color,
      pierce: w.pierce,
      l: 1.5,
    });
  }
  beep(520, 0.04, 0.02);
}

function talk(p, done) {
  if (!p || !p.length) return done && done();
  dlg = { p, done };
  pg = 0;
  st = 'talk';
  keys = {};
  end();
}

function startFight() {
  fight = true;
  foes = [];
  coal = [];
  balls = [];
  hp = Math.max(hp, CFG.hp[OPT.mode]);
  boss = { x: 180, y: 380 };
  thr = 1.5;
  dash = null;
  sway = 0;
  talk(BOSS[L().boss].intro, () => (inv = 2));
}

function bossDown() {
  fight = false;
  coal = [];
  [523, 659, 784, 1047].forEach((n, i) => beep(n, 0.4, 0.06, 'square', i * 0.15));
  if (L().ending) {
    st = 'end';
    pg = 0;
  } else
    talk(BOSS[L().boss].outro, () => afterBoss());
}

function bossAI(dt) {
  const B = BOSS[L().boss],
    p = bossHp > B.hp * 0.66 ? 1 : bossHp > B.hp * 0.33 ? 2 : 3,
    ice = B.type === 'ring' || B.type === 'both';
  const shot = (vx, vy) => coal.push({ x: boss.x, y: boss.y, vx, vy, snow: ice });
  thr -= dt;
  if (B.type === 'dash') {
    if (dash && thr > 1.3) {
      boss.x = clamp(boss.x + dash.x * dt, 20, WW - 20);
      boss.y = clamp(boss.y + dash.y * dt, 250, 500);
    }
  } else boss.x = 180 + Math.sin((sway += dt * p * 0.7)) * 65;
  if (thr <= 0) {
    thr = 2 - p * 0.3;
    volley++;
    if (B.type === 'ring' || (B.type === 'both' && volley % 2)) {
      const n = 5 + p * 2;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * 6.28 + volley * 0.4;
        shot(Math.cos(a) * 48, Math.sin(a) * 48);
      }
    } else {
      const a = toward(boss, hero, 55 + p * 14);
      if (B.type === 'dash') dash = toward(boss, hero, 70 + p * 15);
      for (let i = 1 - p; i < p; i++) shot(a.x + i * 22, a.y);
    }
  }
  if (dist(hero, boss) < 16) hurt();
}

function hurt() {
  if (inv > 0) return;
  inv = 1.5;
  beep(140, 0.3, 0.08, 'sawtooth');
  if (--hp <= 0) st = 'lose';
}

function update(dt) {
  t += dt;
  for (const s of snow) {
    s.y += 20 * dt;
    if (s.y > H) {
      s.y = 0;
      s.x = rnd(W);
    }
  }
  if (st !== 'play') return;
  let ix = stick.x,
    iy = stick.y;
  if (keys.ArrowLeft || keys.KeyA) ix = -1;
  if (keys.ArrowRight || keys.KeyD) ix = 1;
  if (keys.ArrowUp || keys.KeyW) iy = -1;
  if (keys.ArrowDown || keys.KeyS) iy = 1;
  const l = Math.hypot(ix, iy);
  if (l > 1) {
    ix /= l;
    iy /= l;
  }
  const grip = Math.min(1, (L().ice ? 1.8 : 14) * dt);
  const sp = sUsed ? CFG.fastSpeed : CFG.heroSpeed;
  msgT -= dt;
  if (!zUsed && dist(hero, ZP) < 14) {
    zUsed = true;
    hp++;
    msg = 'Зере: держи какао! +1 ♥';
    msgT = 3;
  }
  if (!sUsed && dist(hero, SP) < 14) {
    sUsed = true;
    msg = 'Салауат: вот быстрые коньки!';
    msgT = 3;
  }
  vel.x += (ix * sp - vel.x) * grip;
  vel.y += (iy * sp - vel.y) * grip;
  const nx = clamp(hero.x + vel.x * dt, 8, WW - 8),
    ny = clamp(hero.y + vel.y * dt, 8, WH - 8);
  if (!blocked(nx, hero.y)) hero.x = nx;
  if (!blocked(hero.x, ny)) hero.y = ny;
  inv -= dt;
  gifts = gifts.filter((g) => {
    if (dist(g, hero) < 10) {
      got++;
      beep(988);
      beep(1319, 0.15, 0.05, 'square', 0.08);
      return false;
    }
    return true;
  });
  foeAI(dt);
  shoot(dt);
  if (!fight) {
    if (L().kind === 'gifts' && got === need && dist(hero, TREE) < 42) startFight();
  } else bossAI(dt);
  if (st === 'play' && !met && dist(hero, MEET) < 16) {
    met = true;
    talk(NPC[L().npc][2]);
  }
  for (const s of [...coal, ...balls]) {
    s.x += s.vx * dt;
    s.y += s.vy * dt;
  }
  coal = coal.filter((s) => {
    if (blocked(s.x, s.y)) return false;
    if (dist(s, hero) < 6) {
      hurt();
      return false;
    }
    return s.x > 0 && s.x < WW && s.y > 0 && s.y < WH;
  });
  balls = balls.filter((s) => {
    s.l -= dt;
    if (s.l < 0) return false;
    const f = foes.find((f) => dist(s, f) < 7 + s.r && !(s.hit && s.hit.has(f)));
    if (f) {
      if (s.pierce) (s.hit = s.hit || new Set()).add(f);
      f.hp -= s.d;
      beep(260, 0.05, 0.04);
      if (f.hp <= 0) foes.splice(foes.indexOf(f), 1);
      return !!s.pierce;
    }
    if (fight && dist(s, boss) < 14 && !(s.hit && s.hit.has(boss))) {
      beep(330, 0.06, 0.04);
      if ((bossHp -= s.d) <= 0) bossDown();
      if (s.pierce) (s.hit = s.hit || new Set()).add(boss);
      return !!s.pierce;
    }
    return s.x > 0 && s.x < WW && s.y > 0 && s.y < WH;
  });
}
