"use strict";

/* =========================================================
   Text per language
   ========================================================= */

const LANG = {
  "Merry Christmas!": {
    label: "Christmas in",
    units: ["days", "hours", "min", "sec"],
    today: "It's Christmas! 🎄",
    lights: { warm: "warm", multi: "colourful", redgold: "red & gold", cool: "icy" },
  },
  "Feliz Natal!": {
    label: "Faltam para o Natal",
    units: ["dias", "horas", "min", "seg"],
    today: "É Natal! 🎄",
    lights: { warm: "quentes", multi: "coloridas", redgold: "vermelho e ouro", cool: "geladas" },
  },
  "Feliz Navidad!": {
    label: "Navidad en",
    units: ["días", "horas", "min", "seg"],
    today: "¡Es Navidad! 🎄",
  },
  "Joyeux Noël!": {
    label: "Noël dans",
    units: ["jours", "heures", "min", "sec"],
    today: "C'est Noël ! 🎄",
  },
  "Frohe Weihnachten!": {
    label: "Weihnachten in",
    units: ["Tage", "Std", "Min", "Sek"],
    today: "Es ist Weihnachten! 🎄",
  },
};

const GIFTS = {
  en: [
    "Why are Christmas trees so fond of the past? Because the present is beneath them.",
    "What do you call a snowman with a six-pack? An abdominal snowman.",
    "Why is the Christmas tree bad at knitting? It keeps dropping its needles.",
    "What does Santa do in his garden? Hoe, hoe, hoe.",
    "Coupon: one extra-long hug, valid all year.",
    "You've unlocked a second helping of dessert. Guilt-free.",
    "May your coffee be hot and your Wi-Fi strong this Christmas.",
    "What do elves learn at school? The elf-abet.",
    "Warm socks, warm drinks, warm people. That's the plan.",
    "This present is worth one wish: you pick tonight's film.",
  ],
  pt: [
    "Porque é que as árvores de Natal gostam do passado? Porque o presente está debaixo delas.",
    "Porque é que a árvore de Natal não sabe tricotar? Deixa sempre cair as agulhas.",
    "Vale um abraço extra-longo, válido o ano inteiro.",
    "Desbloqueaste uma segunda fatia de bolo-rei. Sem culpa.",
    "Que o bacalhau seja bom e as rabanadas sejam muitas.",
    "Que o café esteja quente e o Wi-Fi forte este Natal.",
    "Meias quentes, bebidas quentes, pessoas queridas. É esse o plano.",
    "Este presente vale um pedido: escolhes o filme de hoje à noite.",
    "Qual é o doce preferido do Pai Natal? O bolo-rei, claro, que é da realeza.",
    "Vale uma tarde de sofá, manta e filmes de Natal.",
  ],
};

/* =========================================================
   DOM
   ========================================================= */

const $ = (id) => document.getElementById(id);
const canvas = $("scene");
const ctx = canvas.getContext("2d");
const greetingEl = $("greeting");
const picker = $("greeting-picker");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isSmall = Math.min(window.innerWidth, window.innerHeight) < 600;

const store = {
  get(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage full or blocked: ignore */
    }
  },
};

/* ---------- Shared card from the URL ---------- */

const params = new URLSearchParams(location.search);
const clean = (value, max) => (value ?? "").replace(/\s+/g, " ").trim().slice(0, max);
const card = {
  to: clean(params.get("to"), 30),
  msg: clean(params.get("msg"), 160),
  from: clean(params.get("from"), 30),
};
const urlLang = params.get("lang");

let lang = LANG[urlLang] ? urlLang : store.get("greeting-choice", "Merry Christmas!");
if (!LANG[lang]) lang = "Merry Christmas!";
picker.value = lang;

const t = () => LANG[lang];

const renderGreeting = () => {
  const base = lang;
  greetingEl.textContent = card.to ? `${base.replace(/\s*!$/, "")}, ${card.to}!` : base;
  const msgEl = $("card-msg");
  const fromEl = $("card-from");
  msgEl.hidden = !card.msg;
  msgEl.textContent = card.msg;
  fromEl.hidden = !card.from;
  fromEl.textContent = card.from ? `— ${card.from}` : "";
  document.title = greetingEl.textContent;
};

/* ---------- Countdown ---------- */

const pad = (n) => String(n).padStart(2, "0");

const tickCountdown = () => {
  const now = new Date();
  const year = now.getFullYear();
  const isChristmasDay = now.getMonth() === 11 && now.getDate() === 25;
  const units = $("cd-units");
  const today = $("cd-today");
  const label = $("cd-label");

  if (isChristmasDay) {
    units.hidden = true;
    label.hidden = true;
    today.hidden = false;
    today.textContent = t().today;
    return;
  }
  units.hidden = false;
  label.hidden = false;
  today.hidden = true;

  let target = new Date(year, 11, 25);
  if (now > target) target = new Date(year + 1, 11, 25);
  const diff = Math.max(0, target - now);
  const s = Math.floor(diff / 1000);
  $("cd-d").textContent = Math.floor(s / 86400);
  $("cd-h").textContent = pad(Math.floor((s % 86400) / 3600));
  $("cd-m").textContent = pad(Math.floor((s % 3600) / 60));
  $("cd-s").textContent = pad(s % 60);
};

const renderLabels = () => {
  const l = t();
  $("cd-label").textContent = l.label;
  ["d", "h", "m", "s"].forEach((k, i) => {
    $(`cd-l${k}`).textContent = l.units[i];
  });
  updateLightsLabel();
  tickCountdown();
};

picker.addEventListener("change", () => {
  lang = picker.value;
  store.set("greeting-choice", lang);
  renderGreeting();
  renderLabels();
});

setInterval(tickCountdown, 1000);

/* ---------- Music (Spotify embed) ---------- */

const musicToggle = $("music-toggle");
const musicPanel = $("music-panel");
const spotify = $("spotify");
const playlistSrc = (id) => `https://open.spotify.com/embed/playlist/${id}?utm_source=generator&theme=0`;

const setMusicOpen = (open) => {
  musicPanel.hidden = !open;
  musicToggle.setAttribute("aria-expanded", String(open));
  if (open && !spotify.src) {
    const selected = musicPanel.querySelector('.tab[aria-selected="true"]');
    spotify.src = playlistSrc(selected.dataset.playlist);
  }
};

musicToggle.addEventListener("click", () => setMusicOpen(musicPanel.hidden));
$("music-close").addEventListener("click", () => setMusicOpen(false));
musicPanel.querySelectorAll(".tab[data-playlist]").forEach((tab) => {
  tab.addEventListener("click", () => {
    musicPanel.querySelectorAll(".tab[data-playlist]").forEach((other) => {
      other.setAttribute("aria-selected", String(other === tab));
    });
    spotify.src = playlistSrc(tab.dataset.playlist);
  });
});

/* ---------- Card builder ---------- */

const cardDialog = $("card-dialog");
const cardForm = $("card-form");

$("card-open").addEventListener("click", () => {
  cardForm.elements.to.value = card.to;
  cardForm.elements.msg.value = card.msg;
  cardForm.elements.from.value = card.from;
  $("card-link").hidden = true;
  cardDialog.showModal();
});

$("card-create").addEventListener("click", async () => {
  const data = {
    to: clean(cardForm.elements.to.value, 30),
    msg: clean(cardForm.elements.msg.value, 160),
    from: clean(cardForm.elements.from.value, 30),
  };
  const query = new URLSearchParams();
  Object.entries(data).forEach(([key, value]) => value && query.set(key, value));
  query.set("lang", lang);
  const url = `${location.origin}${location.pathname}?${query}`;

  Object.assign(card, data);
  renderGreeting();
  history.replaceState(null, "", `?${query}`);

  $("card-url").value = url;
  $("card-link").hidden = false;

  if (navigator.share && isSmall) {
    try {
      await navigator.share({ title: greetingEl.textContent, url });
    } catch {
      /* user closed the share sheet */
    }
  }
});

$("card-copy").addEventListener("click", async () => {
  const input = $("card-url");
  try {
    await navigator.clipboard.writeText(input.value);
  } catch {
    input.select();
    document.execCommand("copy");
  }
  $("card-copy").textContent = "Copied ✓";
  setTimeout(() => {
    $("card-copy").textContent = "Copy";
  }, 1600);
});

/* ---------- Presents ---------- */

const giftDialog = $("gift-dialog");
let lastGift = -1;

document.querySelectorAll(".present").forEach((present) => {
  present.addEventListener("click", () => {
    const list = lang === "Feliz Natal!" ? GIFTS.pt : GIFTS.en;
    let i = Math.floor(Math.random() * list.length);
    if (i === lastGift) i = (i + 1) % list.length;
    lastGift = i;

    present.classList.add("is-open");
    const rect = present.getBoundingClientRect();
    spawnBurst((rect.left + rect.width / 2) * DPR, rect.top * DPR, 46);

    setTimeout(() => {
      $("gift-text").textContent = list[i];
      giftDialog.showModal();
    }, 450);
  });
});

giftDialog.addEventListener("close", () => {
  document.querySelectorAll(".present.is-open").forEach((p) => p.classList.remove("is-open"));
});

/* =========================================================
   Scene
   ========================================================= */

const rand = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[(Math.random() * arr.length) | 0];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const easeOutCubic = (x) => 1 - Math.pow(1 - x, 3);

let W = 0;
let H = 0;
let DPR = 1;
let cx = 0;
let baseY = 0;
let treeH = 0;
let R = 0;
let D = 0;

const presentsEl = $("presents");

const resize = () => {
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  W = canvas.width = Math.floor(window.innerWidth * DPR);
  H = canvas.height = Math.floor(window.innerHeight * DPR);
  cx = W / 2;
  const portrait = H > W;
  baseY = H * (portrait ? 0.6 : 0.68);
  const topY = H * (portrait ? 0.2 : 0.13);
  treeH = baseY - topY;
  R = Math.min(treeH * 0.4, W * 0.4);
  D = treeH * 2.6;
  presentsEl.style.top = `${(baseY + treeH * 0.07) / DPR}px`;
};
window.addEventListener("resize", resize);
resize();

/* ---------- Sprites ---------- */

const makeGlow = ([r, g, b], size = 48) => {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g2 = c.getContext("2d");
  const grad = g2.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, `rgba(${r},${g},${b},0.9)`);
  grad.addColorStop(0.25, `rgba(${r},${g},${b},0.35)`);
  grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
  g2.fillStyle = grad;
  g2.fillRect(0, 0, size, size);
  return c;
};

const BAUBLE_COLORS = {
  red: ["#ff6b6b", "#c8202f", "#5c0910"],
  gold: ["#fff0b8", "#d9a441", "#6e4a10"],
  silver: ["#ffffff", "#c9ced6", "#5d6470"],
  blue: ["#9cc0ff", "#2d5fb8", "#0e2350"],
  green: ["#a8f0c0", "#2e8b57", "#0d3520"],
  pink: ["#ffd0dd", "#e07a9a", "#6e2338"],
};

const makeBauble = ([light, mid, dark]) => {
  const size = 64;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d");
  const cxb = 32;
  const cyb = 36;
  const r = 24;
  // cap
  g.fillStyle = "#b8923a";
  g.fillRect(cxb - 4, cyb - r - 6, 8, 7);
  g.fillStyle = "#e8c66d";
  g.fillRect(cxb - 4, cyb - r - 6, 3, 7);
  // ball
  const grad = g.createRadialGradient(cxb - 8, cyb - 9, 2, cxb, cyb, r);
  grad.addColorStop(0, light);
  grad.addColorStop(0.45, mid);
  grad.addColorStop(1, dark);
  g.fillStyle = grad;
  g.beginPath();
  g.arc(cxb, cyb, r, 0, Math.PI * 2);
  g.fill();
  // highlight
  g.fillStyle = "rgba(255,255,255,0.75)";
  g.beginPath();
  g.ellipse(cxb - 9, cyb - 10, 5, 3, -0.6, 0, Math.PI * 2);
  g.fill();
  return c;
};

const BAUBLES = Object.fromEntries(
  Object.entries(BAUBLE_COLORS).map(([name, cols]) => [name, makeBauble(cols)])
);

const LIGHT_MODES = {
  warm: [[255, 214, 150]],
  multi: [[255, 70, 70], [60, 220, 110], [80, 150, 255], [255, 190, 60], [255, 120, 200]],
  redgold: [[255, 60, 60], [255, 200, 90]],
  cool: [[200, 230, 255], [150, 200, 255]],
};
const LIGHT_ORDER = ["warm", "multi", "redgold", "cool"];
const LIGHT_GLOWS = {};
for (const [mode, cols] of Object.entries(LIGHT_MODES)) {
  LIGHT_GLOWS[mode] = cols.map((c) => ({ glow: makeGlow(c), core: `rgb(${c.map((v) => Math.min(255, v + 40)).join(",")})` }));
}
const SPARK = {
  gold: makeGlow([255, 205, 110]),
  red: makeGlow([255, 80, 80]),
  white: makeGlow([255, 250, 235]),
  green: makeGlow([110, 230, 140]),
};

/* ---------- Tree model (normalised coordinates) ---------- */

const TIERS = 7;
const profile = (h) => {
  const u = (h * TIERS) % 1;
  return (1 - h) * (1 - u * 0.24);
};

const NEEDLE_SHADES = ["#0b2a18", "#0f3520", "#134127", "#18502f", "#1e6038", "#277243", "#33874f"];
const needles = [];
const needleCount = Math.round((isSmall ? 1700 : 3000) * (reducedMotion ? 0.7 : 1));
for (let i = 0; i < needleCount; i++) {
  const h = 1 - Math.sqrt(Math.random());
  needles.push({
    h,
    rf: 1 - Math.pow(Math.random(), 1.8) * 0.6,
    a: Math.random() * Math.PI * 2,
    len: rand(5, 11),
    tone: rand(-1.5, 1.5),
  });
}

const LIGHT_LOOPS = 6.5;
const bulbs = [];
const bulbCount = isSmall ? 120 : 190;
for (let i = 0; i < bulbCount; i++) {
  const h = 0.02 + (i / bulbCount) * 0.93;
  bulbs.push({
    h,
    a: h * LIGHT_LOOPS * Math.PI * 2,
    phase: Math.random() * Math.PI * 2,
    speed: rand(0.8, 2),
    colorIndex: i,
  });
}

const BEAD_LOOPS = 3.2;
const beads = [];
const beadCount = isSmall ? 260 : 420;
for (let s = 0; s < 2; s++) {
  for (let i = 0; i < beadCount / 2; i++) {
    const h = 0.05 + (i / (beadCount / 2)) * 0.85;
    beads.push({ h, a: h * BEAD_LOOPS * Math.PI * 2 + s * Math.PI });
  }
}

const defaultBaubleColors = ["red", "red", "gold", "gold", "silver", "red", "gold"];
const ornaments = [];
for (let i = 0; i < (isSmall ? 26 : 38); i++) {
  ornaments.push({
    h: rand(0.05, 0.86),
    a: Math.random() * Math.PI * 2,
    color: pick(defaultBaubleColors),
    size: rand(0.85, 1.15),
    mine: false,
  });
}

const savedOrnaments = store.get("xmas-ornaments", []);
if (Array.isArray(savedOrnaments)) {
  for (const o of savedOrnaments.slice(0, 200)) {
    if (
      o &&
      typeof o.h === "number" &&
      typeof o.a === "number" &&
      o.h >= 0 &&
      o.h <= 1 &&
      BAUBLES[o.color]
    ) {
      ornaments.push({ h: o.h, a: o.a, color: o.color, size: 1, mine: true });
    }
  }
}

const saveMine = () => {
  store.set(
    "xmas-ornaments",
    ornaments.filter((o) => o.mine).map(({ h, a, color }) => ({ h, a, color }))
  );
};

const skyStars = [];
for (let i = 0; i < (isSmall ? 110 : 200); i++) {
  skyStars.push({
    x: Math.random(),
    y: Math.pow(Math.random(), 1.3) * 0.75,
    size: rand(0.5, 1.4),
    phase: Math.random() * Math.PI * 2,
    speed: rand(0.4, 1.6),
  });
}

const snow = [];
for (let i = 0; i < (isSmall ? 90 : 160) * (reducedMotion ? 0.4 : 1); i++) {
  const near = Math.random() < 0.18;
  snow.push({
    x: Math.random(),
    y: Math.random(),
    r: near ? rand(2.2, 3.6) : rand(0.8, 2),
    speed: near ? rand(40, 65) : rand(14, 35),
    sway: rand(8, 30),
    phase: Math.random() * Math.PI * 2,
    alpha: near ? 0.85 : rand(0.4, 0.75),
  });
}

const sparks = [];

/* ---------- Settings: lights, snow, decorate ---------- */

let lightMode = store.get("xmas-lights", "warm");
if (!LIGHT_MODES[lightMode]) lightMode = "warm";
let snowOn = store.get("xmas-snow", true) !== false;
let decorating = false;
let baubleColor = "red";

const lightsBtn = $("lights-toggle");
function updateLightsLabel() {
  const names = t().lights ?? LANG["Merry Christmas!"].lights;
  const prefix = lang === "Feliz Natal!" ? "Luzes" : "Lights";
  lightsBtn.textContent = `💡 ${prefix}: ${names[lightMode]}`;
}
lightsBtn.addEventListener("click", () => {
  lightMode = LIGHT_ORDER[(LIGHT_ORDER.indexOf(lightMode) + 1) % LIGHT_ORDER.length];
  store.set("xmas-lights", lightMode);
  updateLightsLabel();
});

const snowBtn = $("snow-toggle");
const updateSnow = () => {
  snowBtn.textContent = snowOn ? "❄ Snow on" : "❄ Snow off";
  snowBtn.setAttribute("aria-pressed", String(snowOn));
};
snowBtn.addEventListener("click", () => {
  snowOn = !snowOn;
  store.set("xmas-snow", snowOn);
  updateSnow();
});
updateSnow();

const decorateBtn = $("decorate-toggle");
const swatches = $("swatches");
const decorateHint = $("decorate-hint");
decorateBtn.addEventListener("click", () => {
  decorating = !decorating;
  decorateBtn.setAttribute("aria-pressed", String(decorating));
  decorateBtn.textContent = decorating ? "✓ Done" : "✚ Decorate";
  swatches.hidden = !decorating;
  decorateHint.hidden = !decorating;
  document.body.classList.toggle("decorating", decorating);
});
swatches.querySelectorAll(".swatch").forEach((sw) => {
  sw.addEventListener("click", () => {
    baubleColor = sw.dataset.color;
    swatches.querySelectorAll(".swatch").forEach((o) => o.setAttribute("aria-pressed", String(o === sw)));
  });
});
$("clear-ornaments").addEventListener("click", () => {
  for (let i = ornaments.length - 1; i >= 0; i--) if (ornaments[i].mine) ornaments.splice(i, 1);
  saveMine();
});

/* ---------- Projection ---------- */

let rotation = 0;
const BASE_ROT = reducedMotion ? 0.05 : 0.22;
let rotVel = BASE_ROT;
let tilt = 0.12;
let cosT = Math.cos(tilt);
let sinT = Math.sin(tilt);

const P = { x: 0, y: 0, s: 1, z: 0 };
const project = (X, Y, Z) => {
  const yc = Y - treeH * 0.5;
  const y2 = yc * cosT - Z * sinT;
  const z2 = yc * sinT + Z * cosT;
  const s = D / (D + z2);
  P.x = cx + X * s;
  P.y = baseY - treeH * 0.5 - y2 * s;
  P.s = s;
  P.z = z2;
  return P;
};

/* ---------- Interaction ---------- */

let pointer = null;

function spawnBurst(x, y, n = 26) {
  const colors = [SPARK.gold, SPARK.gold, SPARK.red, SPARK.white, SPARK.green];
  for (let i = 0; i < n; i++) {
    const ang = Math.random() * Math.PI * 2;
    const sp = rand(60, 260) * DPR;
    sparks.push({
      x,
      y,
      vx: Math.cos(ang) * sp,
      vy: Math.sin(ang) * sp - 80 * DPR,
      life: 0,
      max: rand(0.8, 1.5),
      size: rand(5, 10),
      sprite: pick(colors),
    });
  }
}

const findTreeSpot = (sx, sy) => {
  let best = null;
  let bestDist = 26 * DPR;
  for (let h = 0.03; h <= 0.9; h += 0.01) {
    const r = R * profile(h) * 1.02;
    for (let k = 0; k < 120; k++) {
      const a = (k / 120) * Math.PI * 2;
      const wa = a + rotation;
      project(r * Math.cos(wa), h * treeH, r * Math.sin(wa));
      if (P.z > 0) continue;
      const d = Math.hypot(P.x - sx, P.y - sy);
      if (d < bestDist) {
        bestDist = d;
        best = { h, a };
      }
    }
  }
  return best;
};

canvas.addEventListener("pointerdown", (event) => {
  pointer = { lastX: event.clientX, moved: 0 };
  canvas.setPointerCapture(event.pointerId);
});

canvas.addEventListener("pointermove", (event) => {
  if (!pointer) return;
  const dx = event.clientX - pointer.lastX;
  pointer.moved += Math.abs(dx);
  pointer.lastX = event.clientX;
  rotVel += dx * 0.01;
});

canvas.addEventListener("pointerup", (event) => {
  const tap = pointer && pointer.moved < 8;
  pointer = null;
  if (!tap) return;
  const sx = event.clientX * DPR;
  const sy = event.clientY * DPR;
  if (decorating) {
    const spot = findTreeSpot(sx, sy);
    if (spot) {
      ornaments.push({ ...spot, color: baubleColor, size: 1, mine: true, born: performance.now() });
      saveMine();
    }
    return;
  }
  spawnBurst(sx, sy);
});

canvas.addEventListener("pointercancel", () => {
  pointer = null;
});

/* ---------- Drawing ---------- */

const passNeedles = [NEEDLE_SHADES.map(() => []), NEEDLE_SHADES.map(() => [])];
const passDeco = [[], []];

const buildPasses = (time, progress) => {
  for (const pass of passNeedles) for (const list of pass) list.length = 0;
  passDeco[0].length = 0;
  passDeco[1].length = 0;
  const reveal = progress * 1.05;

  for (const n of needles) {
    if (n.h > reveal) continue;
    const r = R * profile(n.h) * n.rf;
    const wa = n.a + rotation;
    const ca = Math.cos(wa);
    project(r * ca, n.h * treeH, r * Math.sin(wa));
    const front = P.z <= 0 ? 1 : 0;
    const depth = clamp((R - P.z) / (2 * R), 0, 1); // 1 = nearest
    const light = 0.25 + depth * 0.75 * (0.6 + 0.4 * n.rf);
    const shade = clamp(Math.round(light * (NEEDLE_SHADES.length - 1) + n.tone), 0, NEEDLE_SHADES.length - 1);
    const len = n.len * DPR * P.s;
    passNeedles[front][shade].push(P.x, P.y, P.x + ca * len, P.y + len * 0.55);
  }

  for (const b of beads) {
    if (b.h > reveal) continue;
    const r = R * profile(b.h) * 1.01;
    const wa = b.a + rotation;
    project(r * Math.cos(wa), b.h * treeH, r * Math.sin(wa));
    passDeco[P.z <= 0 ? 1 : 0].push({ type: 0, x: P.x, y: P.y, s: P.s, z: P.z });
  }

  for (const o of ornaments) {
    if (o.h > reveal) continue;
    const r = R * profile(o.h) * 1.03;
    const wa = o.a + rotation;
    project(r * Math.cos(wa), o.h * treeH, r * Math.sin(wa));
    const grow = o.born ? easeOutCubic(clamp((time - o.born) / 350, 0, 1)) : clamp((reveal - o.h) * 10, 0, 1);
    passDeco[P.z <= 0 ? 1 : 0].push({ type: 1, x: P.x, y: P.y, s: P.s * o.size * grow, z: P.z, color: o.color });
  }

  const glows = LIGHT_GLOWS[lightMode];
  const secs = time / 1000;
  for (const b of bulbs) {
    if (b.h > reveal) continue;
    const r = R * profile(b.h) * 1.0;
    const wa = b.a + rotation;
    project(r * Math.cos(wa), b.h * treeH, r * Math.sin(wa));
    const tw = 0.7 + 0.3 * Math.sin(secs * b.speed + b.phase);
    passDeco[P.z <= 0 ? 1 : 0].push({
      type: 2,
      x: P.x,
      y: P.y,
      s: P.s,
      z: P.z,
      tw,
      g: glows[b.colorIndex % glows.length],
    });
  }
};

const drawNeedles = (front) => {
  ctx.lineWidth = 1.6 * DPR;
  ctx.lineCap = "round";
  passNeedles[front].forEach((coords, shade) => {
    if (!coords.length) return;
    ctx.strokeStyle = NEEDLE_SHADES[shade];
    ctx.beginPath();
    for (let i = 0; i < coords.length; i += 4) {
      ctx.moveTo(coords[i], coords[i + 1]);
      ctx.lineTo(coords[i + 2], coords[i + 3]);
    }
    ctx.stroke();
  });
};

const drawDeco = (front) => {
  const list = passDeco[front];
  list.sort((a, b) => b.z - a.z);
  const dim = front ? 1 : 0.55;
  for (const d of list) {
    if (d.type === 0) {
      ctx.globalAlpha = dim;
      ctx.fillStyle = "#e2b75a";
      ctx.beginPath();
      ctx.arc(d.x, d.y, 1.5 * DPR * d.s, 0, Math.PI * 2);
      ctx.fill();
    } else if (d.type === 1) {
      const size = 17 * DPR * d.s;
      if (size < 1) continue;
      ctx.globalAlpha = front ? 1 : 0.6;
      ctx.drawImage(BAUBLES[d.color], d.x - size / 2, d.y - size * 0.55, size, size);
    } else {
      const g = 16 * DPR * d.s;
      ctx.globalCompositeOperation = "lighter";
      ctx.globalAlpha = d.tw * dim * 0.85;
      ctx.drawImage(d.g.glow, d.x - g / 2, d.y - g / 2, g, g);
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = dim;
      ctx.fillStyle = d.g.core;
      ctx.beginPath();
      ctx.arc(d.x, d.y, 1.6 * DPR * d.s, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
};

const drawTrunk = (progress) => {
  if (progress <= 0) return;
  const w = R * 0.16;
  const top = baseY - treeH * 0.02;
  const h = treeH * 0.08;
  const grad = ctx.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0);
  grad.addColorStop(0, "#2a160b");
  grad.addColorStop(0.5, "#5a3418");
  grad.addColorStop(1, "#24130a");
  ctx.fillStyle = grad;
  ctx.globalAlpha = clamp(progress * 4, 0, 1);
  ctx.fillRect(cx - w / 2, top, w, h);
  ctx.globalAlpha = 1;
};

const drawGround = () => {
  const gy = baseY + treeH * 0.07;
  ctx.save();
  ctx.translate(cx, gy);
  ctx.scale(1, 0.16);
  const gr = Math.max(W, R * 3);
  const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, gr * 0.6);
  grad.addColorStop(0, "rgba(235,240,255,0.22)");
  grad.addColorStop(0.5, "rgba(200,215,245,0.08)");
  grad.addColorStop(1, "rgba(200,215,245,0)");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, 0, gr * 0.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // warm light pooling under the tree
  const warm = ctx.createRadialGradient(cx, gy, 0, cx, gy, R * 1.4);
  warm.addColorStop(0, "rgba(255,190,110,0.16)");
  warm.addColorStop(1, "rgba(255,190,110,0)");
  ctx.fillStyle = warm;
  ctx.fillRect(cx - R * 1.4, gy - R * 1.4, R * 2.8, R * 2.8);
};

const drawSky = (secs) => {
  ctx.fillStyle = "#fff8e8";
  for (const s of skyStars) {
    ctx.globalAlpha = 0.35 + 0.45 * (0.5 + 0.5 * Math.sin(secs * s.speed + s.phase));
    const size = s.size * DPR;
    ctx.fillRect(s.x * W, s.y * H, size, size);
  }
  ctx.globalAlpha = 1;
};

/* Realistic faceted gold star */
const drawStar = (secs, progress) => {
  const appear = clamp((progress - 0.9) / 0.1, 0, 1);
  if (appear <= 0) return;
  project(0, treeH * 1.03, 0);
  const x = P.x;
  const y = P.y;
  const size = treeH * 0.058 * easeOutCubic(appear);
  const inner = size * 0.42;
  const turn = Math.cos(rotation * 0.6) * 0.18 + 0.82; // gentle sway, never edge-on

  // soft halo
  const halo = ctx.createRadialGradient(x, y, 0, x, y, size * 2.6);
  halo.addColorStop(0, `rgba(255,220,150,${0.28 * appear})`);
  halo.addColorStop(1, "rgba(255,220,150,0)");
  ctx.fillStyle = halo;
  ctx.fillRect(x - size * 3, y - size * 3, size * 6, size * 6);

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(turn, 1);
  ctx.globalAlpha = appear;

  const pts = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? size : inner;
    const ang = -Math.PI / 2 + (i * Math.PI) / 5;
    pts.push([Math.cos(ang) * r, Math.sin(ang) * r]);
  }
  const lightDir = -0.7 + Math.sin(secs * 0.7) * 0.15;
  for (let i = 0; i < 10; i += 2) {
    const tip = pts[i];
    const left = pts[(i + 9) % 10];
    const right = pts[(i + 1) % 10];
    const armAngle = Math.atan2(tip[1], tip[0]);
    const lit = 0.5 + 0.5 * Math.cos(armAngle - lightDir);
    // two facets per arm: one lit, one in shade
    ctx.fillStyle = `hsl(42, 85%, ${52 + lit * 26}%)`;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(left[0], left[1]);
    ctx.lineTo(tip[0], tip[1]);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = `hsl(38, 80%, ${30 + lit * 18}%)`;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(tip[0], tip[1]);
    ctx.lineTo(right[0], right[1]);
    ctx.closePath();
    ctx.fill();
  }
  // rim
  ctx.strokeStyle = "rgba(255,236,180,0.85)";
  ctx.lineWidth = Math.max(1, size * 0.04);
  ctx.lineJoin = "round";
  ctx.beginPath();
  pts.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
  ctx.closePath();
  ctx.stroke();
  // centre gem glint
  ctx.fillStyle = "rgba(255,255,240,0.9)";
  ctx.beginPath();
  ctx.arc(0, 0, size * 0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // occasional glint
  const glint = Math.max(0, Math.sin(secs * 0.9)) ** 12;
  if (glint > 0.02) {
    ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = glint;
    const gs = size * 1.4;
    ctx.drawImage(SPARK.white, x + size * 0.35 - gs / 2, y - size * 0.45 - gs / 2, gs, gs);
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
  }
};

const drawSnow = (dt, secs) => {
  if (!snowOn) return;
  ctx.fillStyle = "#ffffff";
  for (const f of snow) {
    f.y += (f.speed * DPR * dt) / H;
    if (f.y > 1.03) {
      f.y = -0.03;
      f.x = Math.random();
    }
    const x = f.x * W + Math.sin(secs * 0.7 + f.phase) * f.sway * DPR;
    ctx.globalAlpha = f.alpha;
    ctx.beginPath();
    ctx.arc(x, f.y * H, f.r * DPR, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
};

const drawSparks = (dt) => {
  ctx.globalCompositeOperation = "lighter";
  for (let i = sparks.length - 1; i >= 0; i--) {
    const s = sparks[i];
    s.life += dt;
    if (s.life > s.max) {
      sparks.splice(i, 1);
      continue;
    }
    s.vx *= 1 - 1.8 * dt;
    s.vy = s.vy * (1 - 1.8 * dt) + 220 * DPR * dt;
    s.x += s.vx * dt;
    s.y += s.vy * dt;
    const size = s.size * DPR;
    ctx.globalAlpha = 1 - s.life / s.max;
    ctx.drawImage(s.sprite, s.x - size / 2, s.y - size / 2, size, size);
  }
  ctx.globalCompositeOperation = "source-over";
  ctx.globalAlpha = 1;
};

/* ---------- Loop ---------- */

const INTRO = reducedMotion ? 0.01 : 2.6;
const start = performance.now();
let last = start;

const frame = (now) => {
  const dt = Math.min((now - last) / 1000, 0.05);
  last = now;
  const secs = (now - start) / 1000;
  const progress = easeOutCubic(clamp(secs / INTRO, 0, 1));

  if (!pointer) rotVel += (BASE_ROT - rotVel) * Math.min(1, 1.5 * dt);
  rotation += rotVel * dt;

  ctx.clearRect(0, 0, W, H);
  drawSky(secs);
  drawGround();
  drawTrunk(progress);

  buildPasses(now, progress);
  drawNeedles(0);
  drawDeco(0);
  drawNeedles(1);
  drawDeco(1);
  drawStar(secs, progress);

  drawSparks(dt);
  drawSnow(dt, secs);

  requestAnimationFrame(frame);
};

renderGreeting();
renderLabels();
requestAnimationFrame(frame);
