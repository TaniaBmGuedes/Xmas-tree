"use strict";

/* =========================================================
   Controls: music, aurora, greeting
   ========================================================= */

const audio = document.getElementById("bg-audio");
const soundToggle = document.getElementById("sound-toggle");
const aurora = document.getElementById("aurora");
const auroraToggle = document.getElementById("aurora-toggle");
const greetingEl = document.querySelector(".greeting");
const wishEl = document.getElementById("wish");
const greetingPicker = document.getElementById("greeting-picker");
const hintEl = document.getElementById("hint");
const canvas = document.getElementById("scene");

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const WISHES = {
  "Merry Christmas!": "wishing you warmth, wonder & light",
  "Feliz Natal!": "que não te falte calor, magia e luz",
  "Feliz Navidad!": "que no te falte calor, magia y luz",
  "Joyeux Noël!": "de la chaleur, de la magie et de la lumière",
  "Frohe Weihnachten!": "Wärme, Zauber und Licht für dich",
};

/* ---------- Audio + analyser (lights breathe with the music) ---------- */

let analyser = null;
let freqData = null;
let audioEnergy = 0;

const setupAnalyser = () => {
  if (analyser || !audio) return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  try {
    const actx = new AudioCtx();
    const source = actx.createMediaElementSource(audio);
    analyser = actx.createAnalyser();
    analyser.fftSize = 256;
    analyser.smoothingTimeConstant = 0.8;
    source.connect(analyser);
    analyser.connect(actx.destination);
    freqData = new Uint8Array(analyser.frequencyBinCount);
    audio.addEventListener("play", () => actx.resume());
  } catch (error) {
    console.warn("Audio analyser unavailable:", error);
    analyser = null;
  }
};

if (audio && soundToggle) {
  audio.loop = true;

  const setState = (isPlaying) => {
    soundToggle.innerHTML = `<span aria-hidden="true">♪</span> ${isPlaying ? "Pause music" : "Play music"}`;
    soundToggle.setAttribute("aria-pressed", isPlaying ? "true" : "false");
  };

  const tryPlay = async () => {
    setupAnalyser();
    try {
      await audio.play();
    } catch (error) {
      console.error("Audio playback failed:", error);
    }
  };

  soundToggle.addEventListener("click", (event) => {
    event.stopPropagation();
    if (audio.paused) tryPlay();
    else audio.pause();
  });

  window.addEventListener(
    "pointerdown",
    (event) => {
      if (event.target.closest(".controls")) return;
      if (audio.paused) tryPlay();
    },
    { once: true }
  );

  audio.addEventListener("play", () => setState(true));
  audio.addEventListener("pause", () => setState(false));
}

/* ---------- Aurora ---------- */

if (aurora && auroraToggle) {
  let isAuroraOn = true;
  const setAurora = (next) => {
    aurora.classList.toggle("is-on", next);
    auroraToggle.innerHTML = `<span aria-hidden="true">✦</span> ${next ? "Aurora on" : "Aurora off"}`;
    auroraToggle.setAttribute("aria-pressed", next ? "true" : "false");
  };
  setAurora(isAuroraOn);
  auroraToggle.addEventListener("click", () => {
    isAuroraOn = !isAuroraOn;
    setAurora(isAuroraOn);
  });
}

/* ---------- Greeting ---------- */

const renderGreeting = (text, delaySeconds) => {
  if (!greetingEl) return;
  greetingEl.textContent = "";
  greetingEl.setAttribute("aria-label", text);
  greetingEl.style.setProperty("--d", `${delaySeconds}s`);

  let index = 0;
  for (const ch of text) {
    const span = document.createElement("span");
    if (ch === " ") {
      span.className = "gap";
    } else {
      span.className = "ch";
      span.textContent = ch;
      span.style.setProperty("--i", String(index));
      index += 1;
    }
    span.setAttribute("aria-hidden", "true");
    greetingEl.appendChild(span);
  }

  if (wishEl) {
    wishEl.textContent = WISHES[text] ?? "";
    wishEl.style.setProperty("--wish-delay", `${delaySeconds + index * 0.07 + 0.6}s`);
    wishEl.style.animation = "none";
    void wishEl.offsetWidth; // restart the fade
    wishEl.style.animation = "";
  }
};

if (greetingEl) {
  const saved = localStorage.getItem("greeting-choice");
  const initial = saved && WISHES[saved] ? saved : greetingPicker?.value || "Merry Christmas!";
  if (greetingPicker) greetingPicker.value = initial;
  renderGreeting(initial, reducedMotion ? 0 : 2.4);

  greetingPicker?.addEventListener("change", (event) => {
    const value = event.target.value;
    renderGreeting(value, 0);
    localStorage.setItem("greeting-choice", value);
  });
}

/* =========================================================
   Scene
   ========================================================= */

const ctx = canvas.getContext("2d");
const isSmall = Math.min(window.innerWidth, window.innerHeight) < 600;
const DENSITY = isSmall ? 0.55 : 1;

const PALETTE = {
  gold: [255, 206, 120],
  warm: [255, 236, 200],
  rose: [255, 140, 175],
  ruby: [255, 80, 110],
  ice: [170, 220, 255],
  violet: [190, 150, 255],
  emerald: [90, 255, 180],
  white: [255, 255, 255],
};

const makeSprite = ([r, g, b], size = 64) => {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g2 = c.getContext("2d");
  const grad = g2.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.12, `rgba(${r},${g},${b},1)`);
  grad.addColorStop(0.35, `rgba(${r},${g},${b},0.35)`);
  grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
  g2.fillStyle = grad;
  g2.fillRect(0, 0, size, size);
  return c;
};

const SPRITES = Object.fromEntries(
  Object.entries(PALETTE).map(([name, rgb]) => [name, makeSprite(rgb)])
);
const SNOW_SPRITE = (() => {
  const size = 64;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g2 = c.getContext("2d");
  const grad = g2.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, "rgba(255,255,255,0.95)");
  grad.addColorStop(0.4, "rgba(230,240,255,0.45)");
  grad.addColorStop(1, "rgba(230,240,255,0)");
  g2.fillStyle = grad;
  g2.fillRect(0, 0, size, size);
  return c;
})();

const rand = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[(Math.random() * arr.length) | 0];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const easeOutCubic = (x) => 1 - Math.pow(1 - x, 3);

/* ---------- Geometry (recomputed on resize) ---------- */

let W = 0;
let H = 0;
let DPR = 1;
let cx = 0;
let baseY = 0;
let treeH = 0;
let R = 0;
let D = 0;

const resize = () => {
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  W = canvas.width = Math.floor(window.innerWidth * DPR);
  H = canvas.height = Math.floor(window.innerHeight * DPR);
  cx = W / 2;
  const portrait = H > W;
  baseY = H * (portrait ? 0.66 : 0.7);
  const topY = H * (portrait ? 0.16 : 0.1);
  treeH = baseY - topY;
  R = Math.min(treeH * 0.4, W * 0.38);
  D = treeH * 2.4;
};
window.addEventListener("resize", resize);
resize();

/* ---------- Tree particles (normalised: h 0..1 up, rf radius factor, a angle) ---------- */

const body = [];
const bodyColors = ["emerald", "emerald", "ice", "warm", "gold", "emerald"];
for (let i = 0; i < Math.round(1500 * DENSITY); i++) {
  const h = 1 - Math.sqrt(Math.random());
  body.push({
    h,
    rf: 1 - Math.pow(Math.random(), 2.5) * 0.6,
    a: Math.random() * Math.PI * 2,
    size: rand(0.6, 1.6),
    phase: Math.random() * Math.PI * 2,
    speed: rand(1, 3.5),
    sprite: SPRITES[pick(bodyColors)],
    alpha: rand(0.25, 0.7),
  });
}

const GARLANDS = [
  { color: "gold", phase: 0, count: 300 },
  { color: "rose", phase: (Math.PI * 2) / 3, count: 260 },
  { color: "ice", phase: (Math.PI * 4) / 3, count: 260 },
];
const LOOPS = 5.5;
for (const g of GARLANDS) {
  g.count = Math.round(g.count * (isSmall ? 0.7 : 1));
  g.sprite = SPRITES[g.color];
}

const ornaments = [];
const ornamentColors = ["gold", "ruby", "ice", "violet", "rose", "gold", "warm"];
for (let i = 0; i < Math.round(56 * (isSmall ? 0.75 : 1)); i++) {
  const h = rand(0.04, 0.9) * (1 - Math.random() * 0.15);
  ornaments.push({
    h,
    a: Math.random() * Math.PI * 2,
    size: rand(3.2, 5.2),
    phase: Math.random() * Math.PI * 2,
    speed: rand(0.6, 1.6),
    sprite: SPRITES[pick(ornamentColors)],
  });
}

const sky = [];
for (let i = 0; i < Math.round(220 * DENSITY); i++) {
  sky.push({
    x: Math.random(),
    y: Math.pow(Math.random(), 1.4) * 0.85,
    size: rand(0.4, 1.4),
    phase: Math.random() * Math.PI * 2,
    speed: rand(0.5, 2),
    sprite: Math.random() < 0.15 ? SPRITES.ice : SPRITES.white,
  });
}

const snow = [];
const SNOW_LAYERS = [
  { count: 70, size: [0.8, 1.6], speed: [12, 24], alpha: 0.45 },
  { count: 50, size: [1.6, 3], speed: [26, 45], alpha: 0.65 },
  { count: 22, size: [4, 8], speed: [50, 80], alpha: 0.35 },
];
SNOW_LAYERS.forEach((layer, li) => {
  const n = Math.round(layer.count * (reducedMotion ? 0.4 : DENSITY));
  for (let i = 0; i < n; i++) {
    snow.push({
      layer: li,
      x: Math.random(),
      y: Math.random(),
      size: rand(...layer.size),
      speed: rand(...layer.speed),
      sway: rand(10, 40),
      phase: Math.random() * Math.PI * 2,
      alpha: layer.alpha * rand(0.6, 1),
    });
  }
});

const dust = [];
const bursts = [];
const shootingStars = [];

/* ---------- Interaction ---------- */

let rotation = 0;
let rotVel = reducedMotion ? 0.08 : 0.28;
const BASE_ROT = rotVel;
let tilt = 0.16;
let tiltTarget = 0.16;
let parallaxX = 0;
let flash = 0;
let pointer = null;

const spawnBurst = (x, y) => {
  const colors = ["gold", "rose", "ice", "violet", "warm", "ruby"];
  const n = isSmall ? 55 : 85;
  for (let i = 0; i < n; i++) {
    const ang = Math.random() * Math.PI * 2;
    const sp = rand(80, 420) * DPR;
    bursts.push({
      x,
      y,
      vx: Math.cos(ang) * sp,
      vy: Math.sin(ang) * sp - 60 * DPR,
      life: 0,
      max: rand(1.1, 2.2),
      size: rand(1.5, 3.5),
      sprite: SPRITES[pick(colors)],
      twinkle: Math.random() < 0.35,
    });
  }
  bursts.push({ ring: true, x, y, life: 0, max: 0.9 });
  flash = 1;
};

canvas.addEventListener("pointerdown", (event) => {
  pointer = { x: event.clientX, lastX: event.clientX, moved: 0 };
  canvas.setPointerCapture(event.pointerId);
});

canvas.addEventListener("pointermove", (event) => {
  const nx = event.clientX / window.innerWidth - 0.5;
  const ny = event.clientY / window.innerHeight - 0.5;
  parallaxX = nx;
  tiltTarget = 0.16 + ny * 0.18;
  if (pointer) {
    const dx = event.clientX - pointer.lastX;
    pointer.moved += Math.abs(dx);
    pointer.lastX = event.clientX;
    rotVel += dx * 0.012;
  }
});

const endPointer = (event) => {
  if (pointer && pointer.moved < 8) {
    spawnBurst(event.clientX * DPR, event.clientY * DPR);
    hintEl?.classList.add("is-gone");
  }
  pointer = null;
};
canvas.addEventListener("pointerup", endPointer);
canvas.addEventListener("pointercancel", () => {
  pointer = null;
});

/* ---------- Projection ---------- */

const P = { x: 0, y: 0, s: 1, z: 0 };
let cosT = 1;
let sinT = 0;

// X/Z horizontal (px), Y up from the base (px)
const project = (X, Y, Z) => {
  const yc = Y - treeH * 0.5;
  const y2 = yc * cosT - Z * sinT;
  const z2 = yc * sinT + Z * cosT;
  const s = D / (D + z2);
  P.x = cx + X * s + parallaxX * 30 * DPR * (1 - s);
  P.y = baseY - treeH * 0.5 - y2 * s;
  P.s = s;
  P.z = z2;
  return P;
};

const depthFade = (z) => clamp(0.3 + 0.7 * ((R - z) / (2 * R)), 0.15, 1);

const draw = (sprite, x, y, size, alpha) => {
  if (alpha <= 0.01) return;
  ctx.globalAlpha = alpha > 1 ? 1 : alpha;
  ctx.drawImage(sprite, x - size / 2, y - size / 2, size, size);
};

/* ---------- Render pieces ---------- */

const drawSky = (t) => {
  for (const s of sky) {
    const tw = 0.55 + 0.45 * Math.sin(t * s.speed + s.phase);
    draw(s.sprite, s.x * W, s.y * H, s.size * 6 * DPR, tw * 0.8);
  }
};

const drawGround = (progress, energy) => {
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.translate(cx, baseY + treeH * 0.02);
  ctx.scale(1, 0.2);
  const gr = R * 1.6;
  const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, gr);
  const a = 0.32 * progress * (1 + energy * 0.5 + flash * 0.4);
  grad.addColorStop(0, `rgba(255,200,130,${a})`);
  grad.addColorStop(0.4, `rgba(255,140,175,${a * 0.4})`);
  grad.addColorStop(1, "rgba(120,140,255,0)");
  ctx.fillStyle = grad;
  ctx.globalAlpha = 1;
  ctx.beginPath();
  ctx.arc(0, 0, gr, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
};

const drawTree = (t, progress, energy) => {
  const glow = 1 + energy * 0.7 + flash * 0.6;
  const reveal = progress * 1.04;

  for (const p of body) {
    if (p.h > reveal) continue;
    const fadeIn = clamp((reveal - p.h) * 12, 0, 1);
    const r = R * (1 - p.h) * p.rf;
    const a = p.a + rotation;
    project(r * Math.cos(a), p.h * treeH, r * Math.sin(a));
    const tw = 0.5 + 0.5 * Math.sin(t * p.speed + p.phase);
    draw(
      p.sprite,
      P.x,
      P.y,
      p.size * 7 * DPR * P.s,
      p.alpha * (0.4 + tw * 0.6) * depthFade(P.z) * fadeIn * glow
    );
  }

  const flow = t * 0.018;
  for (const g of GARLANDS) {
    for (let k = 0; k < g.count; k++) {
      const h = (k / g.count + flow) % 1;
      if (h > reveal) continue;
      const r = R * (1 - h) * 1.04;
      const a = h * LOOPS * Math.PI * 2 + g.phase + rotation;
      project(r * Math.cos(a), h * treeH, r * Math.sin(a));
      const chase = 0.55 + 0.45 * Math.sin(h * 60 - t * 4 + g.phase);
      draw(g.sprite, P.x, P.y, 7.5 * DPR * P.s, chase * depthFade(P.z) * 0.95 * glow);
    }
  }

  for (const o of ornaments) {
    if (o.h > reveal) continue;
    const pop = clamp((reveal - o.h) * 8, 0, 1);
    const r = R * (1 - o.h) * 1.06;
    const a = o.a + rotation;
    project(r * Math.cos(a), o.h * treeH, r * Math.sin(a));
    const tw = 0.6 + 0.4 * Math.sin(t * o.speed * 2 + o.phase);
    const size = o.size * 7 * DPR * P.s * (0.8 + tw * 0.35 + energy * 0.5) * easeOutCubic(pop);
    draw(o.sprite, P.x, P.y, size, depthFade(P.z) * tw * glow);
  }
};

const drawDust = (dt, t) => {
  if (!reducedMotion && Math.random() < dt * 40 * DENSITY) {
    dust.push({
      h: 0,
      a: Math.random() * Math.PI * 2,
      speed: rand(0.06, 0.12),
      spin: rand(0.8, 1.6),
      size: rand(0.8, 1.8),
      sprite: Math.random() < 0.7 ? SPRITES.gold : SPRITES.warm,
    });
  }
  for (let i = dust.length - 1; i >= 0; i--) {
    const d = dust[i];
    d.h += d.speed * dt;
    d.a += d.spin * dt;
    if (d.h > 1.05) {
      dust.splice(i, 1);
      continue;
    }
    const r = R * (1 - d.h) * 1.3 + Math.sin(t * 2 + d.a) * R * 0.03;
    const a = d.a + rotation;
    project(r * Math.cos(a), d.h * treeH, r * Math.sin(a));
    const life = Math.sin(Math.PI * clamp(d.h, 0, 1));
    draw(d.sprite, P.x, P.y, d.size * 6 * DPR * P.s, life * depthFade(P.z) * 0.9);
  }
};

const starPath = (r1, r2) => {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? r1 : r2;
    const ang = -Math.PI / 2 + (i * Math.PI) / 5;
    ctx.lineTo(Math.cos(ang) * r, Math.sin(ang) * r);
  }
  ctx.closePath();
};

const drawTopper = (t, progress, energy) => {
  const appear = clamp((progress - 0.92) / 0.08, 0, 1);
  if (appear <= 0) return;
  project(0, treeH * 1.035, 0);
  const x = P.x;
  const y = P.y;
  const pulse = 1 + Math.sin(t * 2.2) * 0.06 + energy * 0.25 + flash * 0.2;
  const k = easeOutCubic(appear) * pulse;
  const size = treeH * 0.055 * k;

  ctx.save();
  ctx.globalCompositeOperation = "lighter";

  draw(SPRITES.gold, x, y, size * 14, 0.55 * appear);
  draw(SPRITES.warm, x, y, size * 6, 0.8 * appear);

  // rotating light rays
  ctx.translate(x, y);
  ctx.rotate(t * 0.15);
  const rays = 14;
  for (let i = 0; i < rays; i++) {
    const len = size * (i % 2 ? 4.5 : 7.5) * (0.85 + 0.15 * Math.sin(t * 3 + i));
    const grad = ctx.createLinearGradient(0, 0, len, 0);
    grad.addColorStop(0, "rgba(255,240,200,0.55)");
    grad.addColorStop(1, "rgba(255,200,120,0)");
    ctx.fillStyle = grad;
    ctx.globalAlpha = appear;
    ctx.beginPath();
    ctx.moveTo(0, -size * 0.12);
    ctx.lineTo(len, 0);
    ctx.lineTo(0, size * 0.12);
    ctx.closePath();
    ctx.fill();
    ctx.rotate((Math.PI * 2) / rays);
  }
  ctx.restore();

  // the star itself
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(Math.cos(t * 0.8) * 0.25 + 0.75, 1);
  ctx.globalCompositeOperation = "source-over";
  ctx.globalAlpha = appear;
  ctx.shadowColor = "rgba(255,210,130,1)";
  ctx.shadowBlur = size * 1.4;
  const g = ctx.createRadialGradient(0, -size * 0.2, 0, 0, 0, size);
  g.addColorStop(0, "#fffdf3");
  g.addColorStop(0.45, "#ffe3a1");
  g.addColorStop(1, "#f2a93b");
  ctx.fillStyle = g;
  starPath(size, size * 0.42);
  ctx.fill();
  ctx.restore();
};

const drawSnow = (dt, t) => {
  for (const f of snow) {
    f.y += (f.speed * DPR * dt) / H;
    if (f.y > 1.05) {
      f.y = -0.05;
      f.x = Math.random();
    }
    const x = f.x * W + Math.sin(t * 0.6 + f.phase) * f.sway * DPR;
    draw(SNOW_SPRITE, x, f.y * H, f.size * 3 * DPR, f.alpha);
  }
};

let nextShooting = 3;
const drawShootingStars = (dt) => {
  nextShooting -= dt;
  if (nextShooting <= 0 && !reducedMotion) {
    nextShooting = rand(4, 9);
    const fromLeft = Math.random() < 0.5;
    const sp = rand(900, 1400) * DPR;
    const ang = rand(0.25, 0.5);
    shootingStars.push({
      x: fromLeft ? rand(0, W * 0.4) : rand(W * 0.6, W),
      y: rand(0, H * 0.3),
      vx: (fromLeft ? 1 : -1) * Math.cos(ang) * sp,
      vy: Math.sin(ang) * sp,
      life: 0,
      max: rand(0.7, 1.1),
    });
  }
  for (let i = shootingStars.length - 1; i >= 0; i--) {
    const s = shootingStars[i];
    s.life += dt;
    if (s.life > s.max) {
      shootingStars.splice(i, 1);
      continue;
    }
    s.x += s.vx * dt;
    s.y += s.vy * dt;
    const fade = Math.sin((s.life / s.max) * Math.PI);
    const tx = s.x - s.vx * 0.12;
    const ty = s.y - s.vy * 0.12;
    const grad = ctx.createLinearGradient(s.x, s.y, tx, ty);
    grad.addColorStop(0, `rgba(255,245,220,${0.9 * fade})`);
    grad.addColorStop(1, "rgba(255,245,220,0)");
    ctx.globalAlpha = 1;
    ctx.strokeStyle = grad;
    ctx.lineWidth = 1.6 * DPR;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(s.x, s.y);
    ctx.lineTo(tx, ty);
    ctx.stroke();
    draw(SPRITES.warm, s.x, s.y, 14 * DPR, fade);
  }
};

const drawBursts = (dt, t) => {
  for (let i = bursts.length - 1; i >= 0; i--) {
    const b = bursts[i];
    b.life += dt;
    if (b.life > b.max) {
      bursts.splice(i, 1);
      continue;
    }
    const k = b.life / b.max;
    if (b.ring) {
      ctx.globalAlpha = (1 - k) * 0.6;
      ctx.strokeStyle = "rgba(255,225,170,1)";
      ctx.lineWidth = 2 * DPR * (1 - k);
      ctx.beginPath();
      ctx.arc(b.x, b.y, easeOutCubic(k) * 120 * DPR, 0, Math.PI * 2);
      ctx.stroke();
      continue;
    }
    b.vx *= 1 - 1.6 * dt;
    b.vy = b.vy * (1 - 1.6 * dt) + 160 * DPR * dt;
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    const tw = b.twinkle ? 0.5 + 0.5 * Math.sin(t * 25 + i) : 1;
    draw(b.sprite, b.x, b.y, b.size * 7 * DPR, (1 - k) * tw);
  }
};

/* ---------- Loop ---------- */

const INTRO = reducedMotion ? 0.01 : 3.4;
const start = performance.now();
let last = start;

const readEnergy = () => {
  if (!analyser || !audio || audio.paused) {
    audioEnergy *= 0.92;
    return audioEnergy;
  }
  analyser.getByteFrequencyData(freqData);
  let sum = 0;
  const bins = 10;
  for (let i = 1; i <= bins; i++) sum += freqData[i];
  const target = clamp((sum / bins / 255 - 0.35) * 1.8, 0, 1);
  audioEnergy += (target - audioEnergy) * 0.25;
  return audioEnergy;
};

const frame = (now) => {
  const dt = Math.min((now - last) / 1000, 0.05);
  last = now;
  const t = (now - start) / 1000;
  const progress = easeOutCubic(clamp(t / INTRO, 0, 1));
  const energy = readEnergy();

  rotVel += (BASE_ROT - rotVel) * (pointer ? 0 : 1.2 * dt);
  rotation += rotVel * dt;
  tilt += (tiltTarget - tilt) * 3 * dt;
  cosT = Math.cos(tilt);
  sinT = Math.sin(tilt);
  flash = Math.max(0, flash - dt * 1.4);

  ctx.globalCompositeOperation = "source-over";
  ctx.globalAlpha = 1;
  ctx.clearRect(0, 0, W, H);

  ctx.globalCompositeOperation = "lighter";
  drawSky(t);
  drawShootingStars(dt);
  drawGround(progress, energy);
  drawTree(t, progress, energy);
  drawDust(dt, t);
  drawTopper(t, progress, energy);
  ctx.globalCompositeOperation = "lighter";
  drawBursts(dt, t);
  ctx.globalCompositeOperation = "source-over";
  drawSnow(dt, t);

  requestAnimationFrame(frame);
};

requestAnimationFrame(frame);
