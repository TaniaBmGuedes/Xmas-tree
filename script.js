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
    "Congratulations! You got socks. Again. 🧦",
    "Valid for one dish-washing exemption on Christmas Eve. Non-transferable.",
    "\"Just one more cookie\" is officially the most-told lie of the season.",
    "This gift is eco-friendly: it's empty. It's the thought that counts. 😇",
    "Rudolph's nose is red because he found Grandma's eggnog. Keep it between us.",
    "Good for one full hour of TV-remote control. Use it wisely.",
    "Santa is coming by Uber this year. The reindeer are on strike.",
    "You've earned one guilt-free \"I told you so\".",
    "Why did the Christmas tree go to therapy? It kept losing its needles.",
    "This gift gives you a 3-second head start when your aunt asks about your love life. 🏃",
    "You behaved… sort of. Santa gave you the benefit of the doubt.",
    "What do snowmen eat for breakfast? Frosted Flakes. ❄️",
  ],
  pt: [
    "Parabéns! Ganhaste meias. Outra vez. 🧦",
    "Vale uma isenção de lavar a loiça na consoada. Não é transmissível.",
    "«Só mais uma filhó» é oficialmente a mentira mais dita no Natal.",
    "Este presente é ecológico: não tem nada lá dentro. A intenção é que conta. 😇",
    "O Rudolfo tem o nariz vermelho porque descobriu o licor da avó. Fica entre nós.",
    "Vale o comando da televisão durante uma hora inteira. Usa com sabedoria.",
    "Este ano o Pai Natal vem de Uber. As renas estão em greve.",
    "Ganhaste o direito de dizer «eu bem avisei» uma vez, sem consequências.",
    "Quando a tia perguntar «então, e namorados?», este presente dá-te 3 segundos de avanço. 🏃",
    "Portaste-te bem… mais ou menos. O Pai Natal deu-te o benefício da dúvida.",
    "Desbloqueaste a melhor fatia do bolo-rei. A fava fica para o primo.",
    "As rabanadas comidas de pé não contam como calorias. Palavra do Pai Natal.",
    "Vale uma sesta depois do almoço de Natal sem ninguém te acordar. 😴",
    "O que disse o boneco de neve ao outro? «Cheira-me a cenoura.» ❄️",
    "Porque é que as árvores de Natal gostam do passado? Porque o presente está debaixo delas.",
    "Porque é que a árvore de Natal não sabe tricotar? Deixa sempre cair as agulhas.",
    "O Pai Natal viu o teu histórico de pesquisas. Está tudo bem. Mais ou menos.",
    "Vale um «não» educado ao terceiro prato de bacalhau. Usa só em emergências.",
    "Os duendes pediram aumento. Este ano os presentes vêm com IVA.",
    "Desbloqueaste: escolher a música no carro durante a viagem toda. 🎶",
    "O teu pijama de Natal está oficialmente aprovado para usar até fevereiro.",
    "Vale um abraço extra-longo, válido o ano inteiro. 🤗",
    "Aviso: o tio vai contar a mesma piada do ano passado. Ri-te na mesma.",
    "O Pai Natal só trabalha um dia por ano e mesmo assim chega atrasado. Inspira-te.",
    "Este presente vale 10 minutos de silêncio absoluto na sala. Boa sorte.",
    "Ganhaste um passe VIP para a última rabanada. Corre.",
    "O Pai Natal desce pela chaminé porque o elevador estava avariado. Outra vez.",
    "Desbloqueaste o direito de abrir os presentes primeiro. Os primos que esperem.",
    "Este cupão anula uma pergunta incómoda à mesa. Escolhe bem o momento.",
    "A avó diz que estás mais magro. Aproveita e repete a sobremesa.",
    "Vale uma manhã de 26 de dezembro sem despertador. ⏰",
    "O GPS das renas avariou. Se o teu presente for parar ao vizinho, já sabes porquê.",
    "Parabéns! És oficialmente a pessoa mais simpática deste ecrã. 🏆",
    "Este presente traz uma garantia de 0 anos e 0 meses. Aproveita enquanto dura.",
    "O Pai Natal mandou dizer que as tuas cartas vinham cheias de erros ortográficos.",
    "Vale um lugar no sofá ao pé da lareira. Sem negociação.",
    "Se ninguém te viu comer o chocolate do calendário do advento, não aconteceu.",
    "Desbloqueaste a capacidade de embrulhar presentes sem gastar meio rolo de fita-cola. (Mentira.)",
    "O Pai Natal usa fato vermelho para disfarçar as nódoas de vinho. Truque profissional.",
    "Vale um «fui eu que fiz» numa sobremesa comprada na pastelaria. O segredo morre contigo.",
    "Porque é que o Pai Natal é bom em karaté? Porque tem cinto preto. 🥋",
    "As renas votaram: és a pessoa preferida delas. O Rudolfo absteve-se.",
    "Ganhaste um bilhete para a maratona de filmes de Natal. Pipocas não incluídas. 🍿",
    "Atenção: este presente explode de alegria em 3, 2, 1… 🎉",
    "O Pai Natal está de dieta. Este ano só aceita bolachas integrais.",
    "Vale uma desculpa para fugir mais cedo do jantar de Natal da empresa.",
    "Os duendes estão em teletrabalho. Por isso é que este presente demorou.",
    "Desbloqueaste a habilidade secreta de desembaraçar as luzes de Natal à primeira. (Lenda.)",
    "Este presente vem com um elogio grátis: estás com ótimo aspeto hoje. ✨",
    "Natal é quando um homem quiser… mas o bolo-rei é só agora. Aproveita.",
    "O teu presente verdadeiro está escondido atrás do sofá. Ou não. Vai ver.",
    "Vale um pedido: escolhes o filme de hoje à noite.",
    "O Pai Natal pediu para não comeres as bolachas dele. Ignora-o.",
    "Porque é que o Pai Natal tem um jardim? Para fazer ho-ho-hortas. 🥕",
    "Ganhaste uma dose extra de paciência para a reunião de família. Vais precisar.",
    "As luzes da árvore estão ligadas ao teu humor. Sorri para ver se brilham mais. 😄",
    "O duende responsável pelo teu presente foi de férias. Volta em janeiro.",
    "Vale um mergulho na caixa dos chocolates. Sem testemunhas.",
    "Curiosidade: o Pai Natal também perde as chaves do trenó. Todos os anos.",
    "Este cupão troca uma meia por um chocolate. Negoceia com quem quiseres.",
    "Desbloqueaste: dormir até ao meio-dia no dia 25 sem culpa.",
    "O Pai Natal confirmou: estás na lista dos bem-comportados. Por um triz.",
    "Vale uma vitória garantida no próximo jogo de tabuleiro. Ninguém precisa de saber. 🎲",
    "A rena Dançarina anda a ter aulas de kizomba. Os ensaios são à noite.",
    "Este presente é um abraço embrulhado. Desembrulha com cuidado. 💛",
    "O peru de Natal pediu asilo político. Vamos comer bacalhau.",
    "Ganhaste o direito de não partilhar o teu último bombom. Lei de Natal, artigo 1.º.",
    "Os duendes estão a fazer horas extra porque alguém pediu uma consola em junho.",
    "Vale uma ida à cozinha às 3 da manhã para assaltar o frigorífico. 🌙",
    "O Pai Natal veste vermelho porque o verde já estava ocupado pela árvore.",
    "Desbloqueaste a coragem de provar o licor caseiro do tio. Boa sorte.",
    "Porque é que o Pai Natal não precisa de redes sociais? Já sabe quem se portou mal.",
    "Este presente traz sorte a dobrar: uma para ti e outra para quem te mandou isto.",
    "Vale um passeio para ver as luzes de Natal da cidade. Leva cachecol. 🧣",
    "O teu signo diz que este Natal vais comer demasiado. Os astros não mentem.",
    "As renas fizeram uma lista de quem lhes deixa cenouras. Estás em primeiro.",
    "Ganhaste um minuto de fama: grita «Feliz Natal!» e toda a gente vai olhar para ti.",
    "Vale um «adorei!» convincente quando abrires mais um par de meias.",
    "O Pai Natal tentou entrar pela chaminé, mas tens aquecimento central. Deixou isto à porta.",
    "Desbloqueaste a receita secreta das filhós da avó. Ela vai negar que existe.",
    "Este presente dá-te o poder de escolher quem lava a loiça. Usa-o com responsabilidade.",
    "Vale uma tarde de sofá, manta e filmes de Natal.",
    "Que o café esteja quente e o Wi-Fi forte este Natal. ☕",
    "Que o bacalhau seja bom e as rabanadas sejam muitas.",
    "Meias quentes, bebidas quentes, pessoas queridas. É esse o plano.",
    "Qual é o doce preferido do Pai Natal? O bolo-rei, claro, que é da realeza. 👑",
    "O Pai Natal faz milhões de entregas numa noite sem se queixar. Tu consegues pôr a mesa.",
    "Desbloqueaste: um dia inteiro de pijama sem ninguém comentar.",
    "Vale um elogio sincero ao arroz da sogra. Mesmo que esteja empapado.",
    "O teu presente foi embrulhado por um duende estagiário. Desculpa a fita-cola.",
    "Ganhaste um ano novo cheio de coisas boas. Entrega a partir de 1 de janeiro. 🎆",
    "O Pai Natal pergunta se ainda tens o presente do ano passado na caixa. Tens, não tens?",
    "Vale um brinde com espumante a meio da tarde. Porque é Natal. 🥂",
    "As bolas da árvore apostaram qual cai primeiro este ano. As fichas estão na vermelha.",
    "Este presente vem com banda sonora. Experimenta cantarolar «Let it snow». 🎶",
    "Desbloqueaste a melhor cadeira da mesa: a que fica longe do tio das perguntas.",
    "O boneco de neve mandou dizer que está com calor. Abre a janela.",
    "Vale uma guerra de almofadas. Ganha quem se render primeiro aos chocolates.",
    "Porque é que o Pai Natal se ri tanto? Porque não é ele que paga a conta da luz.",
    "Se o presente não servir, a culpa é das renas. Elas é que tiraram as medidas.",
    "O melhor presente és tu. Pronto, já está, foi lamechas. Feliz Natal! 💛",
  ],
};

const UI = {
  pt: {
    chooseLang: "Escolher língua", jazzOn: "♪ Jazz de fundo: ligado", jazzOff: "♪ Jazz de fundo: desligado",
    clear: "Limpar as minhas", decorate: "✚ Decorar", done: "✓ Feito",
    hint: "Toca na árvore para pendurar uma bola", close: "Fechar", 
    lightsPrefix: "Luzes",
    openPresent: "Abrir presente",
    presentHint: "🎁 Clica num presente para o abrir",
    presentHintTouch: "🎁 Agita o telemóvel ou toca num presente",
    story0: "Faz scroll, que a árvore não se monta sozinha", story0Touch: "Desliza, que a árvore não se monta sozinha", story1: "Primeiro, os ramos. O manual perdeu-se…", story2: "depois, a fita que o gato já queria roubar",
    story3: "as bolas: metade sobrevive até aos Reis", story4: "as luzes, só três horas a desembaraçar…", story5: "e a estrela! Está direita? Mais ou menos ✨",
  },
  en: {
    chooseLang: "Choose language", jazzOn: "♪ Background jazz: on", jazzOff: "♪ Background jazz: off",
    clear: "Clear mine", decorate: "✚ Decorate", done: "✓ Done",
    hint: "Tap the tree to hang a bauble", close: "Close", 
    lightsPrefix: "Lights",
    openPresent: "Open present",
    presentHint: "🎁 Click a present to open it",
    presentHintTouch: "🎁 Shake your phone or tap a present",
    story0: "Scroll, this tree won't build itself", story0Touch: "Swipe, this tree won't build itself", story1: "First, the branches. We lost the manual…", story2: "then the garland the cat wanted to steal",
    story3: "the baubles: half will make it to January", story4: "the lights, only three hours to untangle…", story5: "and the star! Is it straight? Sort of ✨",
  },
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
// same query as the phone block in style.css (matches upright and sideways)
const isPhone = window.matchMedia("(max-width: 700px), (max-height: 500px) and (pointer: coarse)").matches;
const isTouch = window.matchMedia("(pointer: coarse)").matches;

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

let lang = store.get("greeting-choice", "Feliz Natal!");
if (!LANG[lang]) lang = "Feliz Natal!";
picker.value = lang;

const t = () => LANG[lang];
const ui = () => (lang === "Feliz Natal!" ? UI.pt : UI.en);

const renderUI = () => {
  document.documentElement.lang = lang === "Feliz Natal!" ? "pt-PT" : "en";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    el.textContent = (isTouch && ui()[`${key}Touch`]) || ui()[key];
  });
  document.querySelectorAll(".present").forEach((p) => p.setAttribute("aria-label", ui().openPresent));
  const presentHint = document.getElementById("present-hint");
  if (presentHint) presentHint.textContent = isTouch ? ui().presentHintTouch : ui().presentHint;
  const decorateBtn = document.getElementById("decorate-toggle");
  if (decorateBtn) {
    decorateBtn.textContent = decorateBtn.getAttribute("aria-pressed") === "true" ? ui().done : ui().decorate;
  }
};

const renderGreeting = () => {
  greetingEl.textContent = lang;
  document.title = lang;
};

/* ---------- Countdown ---------- */

const pad = (n) => String(n).padStart(2, "0");

const setUnit = (id, value) => {
  const el = $(id);
  if (el.textContent === value) return;
  el.textContent = value;
  if (!reducedMotion && el.animate) {
    el.animate(
      [
        { transform: "translateY(-35%)", opacity: 0 },
        { transform: "translateY(0)", opacity: 1 },
      ],
      { duration: 320, easing: "cubic-bezier(0.2, 0.9, 0.3, 1.3)" }
    );
  }
};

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
  setUnit("cd-d", String(Math.floor(s / 86400)));
  setUnit("cd-h", pad(Math.floor((s % 86400) / 3600)));
  setUnit("cd-m", pad(Math.floor((s % 3600) / 60)));
  setUnit("cd-s", pad(s % 60));
};

const renderLabels = () => {
  const l = t();
  $("cd-label").textContent = l.label;
  ["d", "h", "m", "s"].forEach((k, i) => {
    $(`cd-l${k}`).textContent = l.units[i];
  });
  renderUI();
  updateLightsLabel();
  if (typeof updateBgToggle === "function") updateBgToggle();
  tickCountdown();
};

picker.addEventListener("change", () => {
  lang = picker.value;
  store.set("greeting-choice", lang);
  renderGreeting();
  renderLabels();
  resize();
});

setInterval(tickCountdown, 1000);

/* ---------- Music ---------- */
/* Background jazz (royalty-free) starts on the first tap/click/key.
   The ♪ button opens the Spotify "Christmas Hits" playlist; playing a song there pauses the jazz. */

const audio = $("bg-audio");
const musicToggle = $("music-toggle");
const musicPanel = $("music-panel");
const bgToggle = $("bg-toggle");
const embedHost = $("spotify-embed");
const PLAYLIST_ID = "37i9dQZF1DX0Yxoavh5qJV";
// compact player on phones (always visible, scaled down in CSS)
const EMBED_HEIGHT = isPhone ? 80 : 352;
let jazzOn = store.get("xmas-music", true) !== false;
let spotifyPlaying = false;
let spotifyLoaded = false;

const playJazz = async () => {
  if (!jazzOn || spotifyPlaying) return;
  try {
    await audio.play();
  } catch {
    /* blocked until the visitor interacts */
  }
};

const updateBgToggle = () => {
  bgToggle.textContent = jazzOn ? ui().jazzOn : ui().jazzOff;
  bgToggle.setAttribute("aria-pressed", String(jazzOn));
  if (isPhone) {
    musicToggle.setAttribute("aria-pressed", String(jazzOn));
    musicToggle.setAttribute("aria-label", bgToggle.textContent);
  }
};

audio.volume = 0.7;
if (!isPhone) audio.preload = "auto"; // phones only download it when it plays

bgToggle.addEventListener("click", () => {
  jazzOn = !jazzOn;
  store.set("xmas-music", jazzOn);
  if (jazzOn) playJazz();
  else audio.pause();
  updateBgToggle();
});

const loadSpotify = () => {
  if (spotifyLoaded) return;
  spotifyLoaded = true;
  window.onSpotifyIframeApiReady = (IFrameAPI) => {
    IFrameAPI.createController(
      embedHost,
      { uri: `spotify:playlist:${PLAYLIST_ID}`, width: "100%", height: EMBED_HEIGHT },
      (controller) => {
        controller.addListener("playback_update", (event) => {
          const playing = event?.data ? !event.data.isPaused : false;
          if (playing === spotifyPlaying) return;
          spotifyPlaying = playing;
          if (playing) audio.pause();
          else playJazz();
        });
      }
    );
  };
  const script = document.createElement("script");
  script.src = "https://open.spotify.com/embed/iframe-api/v1";
  script.async = true;
  script.onerror = () => {
    const frame = document.createElement("iframe");
    frame.title = "Spotify";
    frame.width = "100%";
    frame.height = String(EMBED_HEIGHT);
    frame.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
    frame.src = `https://open.spotify.com/embed/playlist/${PLAYLIST_ID}?utm_source=generator&theme=0`;
    frame.style.border = "0";
    embedHost.replaceWith(frame);
  };
  document.head.appendChild(script);
};

const setPanel = (open) => {
  musicPanel.hidden = !open;
  musicToggle.setAttribute("aria-expanded", String(open));
  if (open) loadSpotify();
};

if (isPhone) {
  // the mini player stays on screen, so ♪ just turns the background jazz on and off
  musicToggle.removeAttribute("aria-expanded");
  musicToggle.removeAttribute("aria-controls");
  musicPanel.hidden = false;
  musicToggle.addEventListener("click", () => bgToggle.click());
  window.addEventListener("load", () => setTimeout(loadSpotify, 600));
} else {
  musicToggle.addEventListener("click", () => setPanel(musicPanel.hidden));
}
$("music-close").addEventListener("click", () => setPanel(false));

["pointerdown", "keydown"].forEach((type) => {
  window.addEventListener(type, () => playJazz(), { once: true });
});

/* ---------- Presents ---------- */

const giftDialog = $("gift-dialog");

// Shuffle bag: every phrase appears once before any repeats (kept between visits)
const nextGift = (key, size) => {
  const storeKey = `gift-bag-${key}`;
  let bag = store.get(storeKey, []);
  if (!Array.isArray(bag) || bag.some((n) => !Number.isInteger(n) || n < 0 || n >= size)) bag = [];
  if (!bag.length) {
    bag = Array.from({ length: size }, (_, n) => n);
    for (let k = bag.length - 1; k > 0; k--) {
      const j = Math.floor(Math.random() * (k + 1));
      [bag[k], bag[j]] = [bag[j], bag[k]];
    }
  }
  const next = bag.pop();
  store.set(storeKey, bag);
  return next;
};

document.querySelectorAll(".present").forEach((present) => {
  present.addEventListener("click", () => {
    const key = lang === "Feliz Natal!" ? "pt" : "en";
    const list = GIFTS[key];
    const i = nextGift(key, list.length);

    present.classList.add("is-open");
    const rect = present.getBoundingClientRect();
    spawnConfetti((rect.left + rect.width / 2) * DPR, rect.top * DPR, 90);
    spawnBurst((rect.left + rect.width / 2) * DPR, rect.top * DPR, 18);

    setTimeout(() => {
      $("gift-text").textContent = list[i];
      giftDialog.showModal();
    }, 450);
  });
});

giftDialog.addEventListener("close", () => {
  document.querySelectorAll(".present.is-open").forEach((p) => p.classList.remove("is-open"));
  if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
});

/* Shake the phone to open a random present */
const openRandomPresent = () => {
  if (giftDialog.open || !document.body.classList.contains("built")) return;
  const all = document.querySelectorAll(".present");
  all[Math.floor(Math.random() * all.length)].click();
};

let lastShake = 0;
let lastAccel = null;
const onMotion = (event) => {
  const a = event.accelerationIncludingGravity;
  if (!a || a.x === null) return;
  if (lastAccel) {
    const delta = Math.abs(a.x - lastAccel.x) + Math.abs(a.y - lastAccel.y) + Math.abs(a.z - lastAccel.z);
    const now = performance.now();
    if (delta > 32 && now - lastShake > 1800) {
      lastShake = now;
      openRandomPresent();
    }
  }
  lastAccel = { x: a.x, y: a.y, z: a.z };
};

if (isTouch && "DeviceMotionEvent" in window) {
  const needsPermission = typeof DeviceMotionEvent.requestPermission === "function";
  if (needsPermission) {
    // iOS asks once, after the first tap
    window.addEventListener(
      "pointerup",
      () => {
        DeviceMotionEvent.requestPermission()
          .then((state) => {
            if (state === "granted") window.addEventListener("devicemotion", onMotion);
          })
          .catch(() => {});
      },
      { once: true }
    );
  } else {
    window.addEventListener("devicemotion", onMotion);
  }
}

/* =========================================================
   Scene
   ========================================================= */

/* Scroll-driven build: 0 = empty scene, 1 = finished tree */
let build = reducedMotion ? 1 : 0;
let prevBuild = build;
const stage = (from, span) => clamp((build - from) / span, 0, 1);
const STAGES = () => ({
  trunk: stage(0.03, 0.07),
  branches: stage(0.08, 0.32),
  beads: stage(0.4, 0.14),
  baubles: stage(0.54, 0.16),
  lights: stage(0.7, 0.13),
});
const STAR_AT = 0.85;
const BUILT_AT = 0.93;

if ("scrollRestoration" in history) history.scrollRestoration = "manual";
window.scrollTo(0, 0);

let scrollMax = 0; // measured in resize(): reading it every frame forces a layout
const scrollTarget = () => {
  if (reducedMotion) return 1;
  return scrollMax > 0 ? clamp(window.scrollY / scrollMax, 0, 1) : 1;
};

const storyLines = Array.from(document.querySelectorAll(".story-line"));
let wasBuilt = false;
const updateStoryUI = () => {
  for (const line of storyLines) {
    const on = build > Number(line.dataset.from) && build <= Number(line.dataset.to);
    line.classList.toggle("is-on", on);
  }
  const isBuilt = build >= BUILT_AT;
  if (isBuilt !== wasBuilt) {
    wasBuilt = isBuilt;
    document.body.classList.toggle("built", isBuilt);
  }
};
const rand = (a, b) => a + Math.random() * (b - a);
const easeOutBounce = (x) => {
  const n = 7.5625;
  const d = 2.75;
  if (x < 1 / d) return n * x * x;
  if (x < 2 / d) return n * (x -= 1.5 / d) * x + 0.75;
  if (x < 2.5 / d) return n * (x -= 2.25 / d) * x + 0.9375;
  return n * (x -= 2.625 / d) * x + 0.984375;
};
const pick = (arr) => arr[(Math.random() * arr.length) | 0];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const easeOutCubic = (x) => 1 - Math.pow(1 - x, 3);
const easeInOutCubic = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const lerp = (a, b, k) => a + (b - a) * k;

let W = 0;
let H = 0;
let DPR = 1;
let cx = 0;
let baseY = 0;
let treeH = 0;
let R = 0;
let D = 0;

const presentsEl = $("presents");
let groundSprite = null;
let needleScale = 1;

const resize = () => {
  DPR = Math.min(window.devicePixelRatio || 1, isSmall ? 1.5 : 2);
  W = canvas.width = Math.floor(window.innerWidth * DPR);
  H = canvas.height = Math.floor(window.innerHeight * DPR);
  cx = W / 2;
  const portrait = H > W;
  baseY = H * (portrait ? 0.68 : 0.72);
  treeH = baseY - H * (portrait ? 0.22 : 0.11);
  if (isPhone && portrait) {
    // fill exactly the free space between the top of the screen and the greeting
    const countdownEl = $("countdown");
    const topbarEl = document.querySelector(".topbar");
    const free0 = (countdownEl.offsetTop + countdownEl.offsetHeight + 8) * DPR;
    const free1 = (document.querySelector(".greeting-wrap").offsetTop - $("present-hint").offsetHeight - 26) * DPR;
    // the star rises 10% above the tree and the presents sit 7% below it
    const below = (free1 - free0) / 1.17;
    // it can also rise between the countdown and the buttons, if the star fits in that gap
    const gap = Math.min(cx / DPR - countdownEl.offsetLeft - countdownEl.offsetWidth, topbarEl.offsetLeft - cx / DPR) - 4;
    const between = Math.min((free1 - (countdownEl.offsetTop - 4) * DPR) / 1.17, (gap * DPR) / 0.075);
    treeH = Math.min(Math.max(below, between), W * 1.32);
    needleScale = Math.max(1, treeH / DPR / 330);
    baseY = free1 - treeH * 0.07;
  }
  if (isPhone && !portrait) {
    // sideways: the tree takes the full height, texts and player sit on the left
    treeH = (H - 22 * DPR) / 1.17;
    baseY = H - 8 * DPR - treeH * 0.07;
    needleScale = 1;
  }
  R = isPhone ? Math.min(treeH * 0.45, W * 0.43) : Math.min(treeH * 0.4, W * 0.4);
  if (isPhone && !portrait) R = Math.min(R, (cx - (musicPanel.offsetLeft + musicPanel.offsetWidth) * DPR) / 1.15);
  D = treeH * 2.6;
  presentsEl.style.top = `${(baseY + treeH * 0.07) / DPR}px`;
  scrollMax = document.documentElement.scrollHeight - window.innerHeight;
  groundSprite = null;
};
window.addEventListener("resize", resize);
resize();
document.fonts?.ready.then(resize);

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

// light bulb: coloured dot with a white centre
const makeCore = (color) => {
  const c = document.createElement("canvas");
  c.width = c.height = 24;
  const g = c.getContext("2d");
  for (const [fill, r] of [[color, 11], ["#ffffff", 5]]) {
    g.fillStyle = fill;
    g.beginPath();
    g.arc(12, 12, r, 0, Math.PI * 2);
    g.fill();
  }
  return c;
};

const LIGHT_MODES = {
  warm: [[255, 214, 150]],
  multi: [[255, 70, 70], [60, 220, 110], [80, 150, 255], [255, 190, 60], [255, 120, 200]],
  redgold: [[255, 60, 60], [255, 200, 90]],
  cool: [[200, 230, 255], [150, 200, 255]],
};
const LIGHT_ORDER = ["warm", "multi", "redgold", "cool"];
const LIGHT_GLOWS = {};
for (const [mode, cols] of Object.entries(LIGHT_MODES)) {
  LIGHT_GLOWS[mode] = cols.map((c) => ({ glow: makeGlow(c), core: makeCore(`rgb(${c.map((v) => Math.min(255, v + 40)).join(",")})`) }));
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
const needleCount = Math.round((isSmall ? 2100 : 3000) * (reducedMotion ? 0.7 : 1));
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
for (let i = 0; i < (isSmall ? 30 : 46); i++) {
  ornaments.push({
    h: rand(0.05, 0.86),
    a: Math.random() * Math.PI * 2,
    color: pick(defaultBaubleColors),
    size: rand(0.85, 1.15),
    mine: false,
    phase: Math.random() * Math.PI * 2,
    order: Math.random(),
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
      ornaments.push({ h: o.h, a: o.a, color: o.color, size: 1, mine: true, phase: Math.random() * 6.28, order: Math.random() });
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
const confetti = [];
const rings = [];
const shootingStars = [];

/* ---------- Settings: lights, decorate ---------- */

let lightMode = store.get("xmas-lights", "warm");
if (!LIGHT_MODES[lightMode]) lightMode = "warm";
let decorating = false;
let baubleColor = "red";

const lightsBtn = $("lights-toggle");
function updateLightsLabel() {
  const names = t().lights ?? LANG["Merry Christmas!"].lights;
  lightsBtn.textContent = `💡 ${ui().lightsPrefix}: ${names[lightMode]}`;
}
lightsBtn.addEventListener("click", () => {
  lightMode = LIGHT_ORDER[(LIGHT_ORDER.indexOf(lightMode) + 1) % LIGHT_ORDER.length];
  store.set("xmas-lights", lightMode);
  updateLightsLabel();
});

const decorateBtn = $("decorate-toggle");
const swatches = $("swatches");
const decorateHint = $("decorate-hint");
decorateBtn.addEventListener("click", () => {
  decorating = !decorating;
  decorateBtn.setAttribute("aria-pressed", String(decorating));
  decorateBtn.textContent = decorating ? ui().done : ui().decorate;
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

let sceneSecs = 0;
let shakeAmp = 0;
let shakeX = 0;
let swingAmp = 0;
let flash = 0;

const P = { x: 0, y: 0, s: 1, z: 0 };
const project = (X, Y, Z) => {
  const yc = Y - treeH * 0.5;
  const y2 = yc * cosT - Z * sinT;
  const z2 = yc * sinT + Z * cosT;
  const s = D / (D + z2);
  P.x = cx + X * s + shakeX * clamp(Y / treeH, 0, 1.2);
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

function spawnConfetti(x, y, n = 70) {
  const colors = ["#c8202f", "#e23b48", "#1f8a4c", "#2fae63", "#d9a441", "#f3d27a", "#ffffff"];
  for (let i = 0; i < n; i++) {
    const ang = -Math.PI / 2 + rand(-1.1, 1.1);
    const sp = rand(250, 650) * DPR;
    confetti.push({
      x,
      y,
      vx: Math.cos(ang) * sp,
      vy: Math.sin(ang) * sp,
      rot: Math.random() * Math.PI,
      vr: rand(-10, 10),
      flip: Math.random() * Math.PI,
      vf: rand(6, 14),
      w: rand(4, 7),
      h: rand(8, 12),
      color: pick(colors),
      life: 0,
      max: rand(2.2, 3.4),
    });
  }
}

const findTreeSpot = (sx, sy, radius = 26) => {
  let best = null;
  let bestDist = radius * DPR;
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
      ornaments.push({ ...spot, color: baubleColor, size: 1, mine: true, born: performance.now(), order: 0, phase: Math.random() * 6.28 });
      saveMine();
    }
    return;
  }
  if (findTreeSpot(sx, sy, 40)) {
    shakeAmp = 1;
    swingAmp = Math.max(swingAmp, 0.55);
    flash = 1;
    for (let i = 0; i < 22; i++) {
      sparks.push({
        x: sx + rand(-30, 30) * DPR,
        y: sy + rand(-20, 20) * DPR,
        vx: rand(-40, 40) * DPR,
        vy: rand(-60, 20) * DPR,
        life: 0,
        max: rand(1, 1.8),
        size: rand(4, 7),
        sprite: SPARK.gold,
      });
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
const passLights = [[], []];

const buildPasses = (time, st) => {
  for (const pass of passNeedles) for (const list of pass) list.length = 0;
  passDeco[0].length = 0;
  passDeco[1].length = 0;
  passLights[0].length = 0;
  passLights[1].length = 0;
  const reveal = st.branches * 1.05;

  for (const n of needles) {
    if (n.h > reveal) continue;
    const grow = clamp((reveal - n.h) * 14, 0, 1);
    const r = R * profile(n.h) * n.rf * (0.4 + 0.6 * grow);
    const wa = n.a + rotation;
    const ca = Math.cos(wa);
    project(r * ca, n.h * treeH, r * Math.sin(wa));
    const front = P.z <= 0 ? 1 : 0;
    const depth = clamp((R - P.z) / (2 * R), 0, 1); // 1 = nearest
    const light = 0.25 + depth * 0.75 * (0.6 + 0.4 * n.rf);
    const shade = clamp(Math.round(light * (NEEDLE_SHADES.length - 1) + n.tone), 0, NEEDLE_SHADES.length - 1);
    const len = n.len * DPR * P.s * grow * needleScale;
    passNeedles[front][shade].push(P.x, P.y, P.x + ca * len, P.y + len * 0.55);
  }

  for (const b of beads) {
    if ((b.h - 0.05) / 0.85 > st.beads) continue;
    const r = R * profile(b.h) * 1.01;
    const wa = b.a + rotation;
    project(r * Math.cos(wa), b.h * treeH, r * Math.sin(wa));
    passDeco[P.z <= 0 ? 1 : 0].push({ type: 0, x: P.x, y: P.y, s: P.s, z: P.z });
  }

  for (const o of ornaments) {
    const drop = clamp((st.baubles - o.order * 0.75) / 0.25, 0, 1);
    if (drop <= 0 && !o.born) continue;
    const r = R * profile(o.h) * 1.03;
    const wa = o.a + rotation;
    project(r * Math.cos(wa), o.h * treeH, r * Math.sin(wa));
    if (!o.born) P.y -= (1 - easeOutBounce(drop)) * H * 0.6;
    const grow = o.born ? easeOutCubic(clamp((time - o.born) / 350, 0, 1)) : clamp(drop * 4, 0, 1);
    const sw = swingAmp * Math.sin(sceneSecs * 7 + (o.phase ?? 0)) * (0.6 + o.h * 0.6);
    const glint = Math.pow(Math.max(0, Math.sin(sceneSecs * 0.9 + (o.phase ?? 0) * 3)), 30) + flash * 0.5;
    passDeco[P.z <= 0 ? 1 : 0].push({ type: 1, x: P.x, y: P.y, s: P.s * o.size * grow, z: P.z, color: o.color, sw, glint });
  }

  const glows = LIGHT_GLOWS[lightMode];
  const secs = sceneSecs;
  const cycle = secs / 9;
  const prog = reducedMotion ? 0 : Math.floor(cycle) % 4;
  const prevProg = reducedMotion ? 0 : (prog + 3) % 4;
  const blend = clamp((cycle % 1) * 9, 0, 1);
  const tick = Math.floor(secs * 4);
  const pattern = (k, b) => {
    if (k === 1) return 0.2 + 0.8 * Math.pow(Math.max(0, Math.sin(b.h * 16 - secs * 3.4)), 2);
    if (k === 2) return (b.colorIndex + tick) % 3 === 0 ? 1 : 0.22;
    if (k === 3) return 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(secs * 1.7 - b.h * 3));
    return 0.65 + 0.35 * Math.sin(secs * b.speed * 1.6 + b.phase);
  };
  if (st.lights <= 0) return;
  for (const b of bulbs) {
    const r = R * profile(b.h) * 1.0;
    const wa = b.a + rotation;
    project(r * Math.cos(wa), b.h * treeH, r * Math.sin(wa));
    const on = clamp((st.lights * 1.25 - b.h) * 6, 0, 1);
    const level = lerp(pattern(prevProg, b), pattern(prog, b), blend);
    const tw = on * (level + flash * 0.6);
    passLights[P.z <= 0 ? 1 : 0].push({
      x: P.x,
      y: P.y,
      s: P.s,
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
      const size = 25 * DPR * d.s;
      if (size < 1) continue;
      ctx.globalAlpha = front ? 1 : 0.7;
      if (Math.abs(d.sw) > 0.01) {
        ctx.save();
        ctx.translate(d.x, d.y - size * 0.55);
        ctx.rotate(d.sw);
        ctx.drawImage(BAUBLES[d.color], -size / 2, 0, size, size);
        ctx.restore();
      } else {
        ctx.drawImage(BAUBLES[d.color], d.x - size / 2, d.y - size * 0.55, size, size);
      }
      if (front && d.glint > 0.05) {
        const gs = size * 0.9 * d.glint;
        ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = d.glint;
        ctx.drawImage(SPARK.white, d.x - size * 0.17 - gs / 2, d.y - size * 0.2 - gs / 2, gs, gs);
        ctx.globalCompositeOperation = "source-over";
      }
    }
  }

  // lights in two batches (glow, then bulb): switching blend mode per light is slow on phones
  const lights = passLights[front];
  const lightDim = front ? 1 : 0.7;
  ctx.globalCompositeOperation = "lighter";
  for (const d of lights) {
    const g = 30 * DPR * d.s * (0.75 + d.tw * 0.5);
    ctx.globalAlpha = Math.min(1, d.tw * lightDim);
    ctx.drawImage(d.g.glow, d.x - g / 2, d.y - g / 2, g, g);
  }
  ctx.globalCompositeOperation = "source-over";
  for (const d of lights) {
    const c = 5 * DPR * d.s;
    ctx.globalAlpha = lightDim * (0.35 + 0.65 * Math.min(1, d.tw));
    ctx.drawImage(d.g.core, d.x - c / 2, d.y - c / 2, c, c);
  }
  ctx.globalAlpha = 1;
};

const drawTrunk = (progress) => {
  if (progress <= 0) return;
  const w = R * 0.16;
  const top = baseY - treeH * 0.02;
  const h = treeH * 0.08 * progress;
  const grad = ctx.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0);
  grad.addColorStop(0, "#2a160b");
  grad.addColorStop(0.5, "#5a3418");
  grad.addColorStop(1, "#24130a");
  ctx.fillStyle = grad;
  ctx.globalAlpha = clamp(progress * 4, 0, 1);
  ctx.fillRect(cx - w / 2, top + treeH * 0.08 - h, w, h);
  ctx.globalAlpha = 1;
};

const paintGround = (ctx) => {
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

// the ground never changes, so paint it once per size and reuse it
const drawGround = () => {
  if (!groundSprite) {
    groundSprite = document.createElement("canvas");
    groundSprite.width = W;
    groundSprite.height = H;
    paintGround(groundSprite.getContext("2d"));
  }
  ctx.drawImage(groundSprite, 0, 0);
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

/* ---------- 3D gold star ---------- */

const STAR_PTS = [];
for (let i = 0; i < 10; i++) {
  const r = i % 2 === 0 ? 1 : 0.4;
  const ang = Math.PI / 2 + (i * Math.PI) / 5;
  STAR_PTS.push([Math.cos(ang) * r, Math.sin(ang) * r, 0]);
}
const STAR_DEPTH = 0.3;
const LIGHT = (() => {
  const v = [-0.45, 0.6, 0.75];
  const l = Math.hypot(...v);
  return v.map((c) => c / l);
})();
const HALF = (() => {
  const v = [LIGHT[0], LIGHT[1], LIGHT[2] + 1];
  const l = Math.hypot(...v);
  return v.map((c) => c / l);
})();

const STAR_FALL_SECONDS = 1.25;
let starFallStart = -1;
let starLandTime = -10;
const starTrail = [];
let starLanded = reducedMotion;
const glints = [];

const renderStar3D = (x, y, size, theta, alpha) => {
  const c = Math.cos(theta);
  const sn = Math.sin(theta);
  const rot = ([px, py, pz]) => [px * c + pz * sn, py, -px * sn + pz * c];
  const pts = STAR_PTS.map(rot);
  const front = rot([0, 0, STAR_DEPTH]);
  const back = rot([0, 0, -STAR_DEPTH]);
  const faces = [];
  for (let i = 0; i < 10; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % 10];
    faces.push([front, a, b], [back, b, a]);
  }
  const shaded = faces.map((f) => {
    const [p0, p1, p2] = f;
    const u = [p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]];
    const v = [p2[0] - p0[0], p2[1] - p0[1], p2[2] - p0[2]];
    let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    const len = Math.hypot(...n) || 1;
    n = n.map((k) => k / len);
    const cen = [(p0[0] + p1[0] + p2[0]) / 3, (p0[1] + p1[1] + p2[1]) / 3, (p0[2] + p1[2] + p2[2]) / 3];
    if (n[0] * cen[0] + n[1] * cen[1] + n[2] * cen[2] < 0) n = n.map((k) => -k);
    const diff = Math.max(0, n[0] * LIGHT[0] + n[1] * LIGHT[1] + n[2] * LIGHT[2]);
    const spec = Math.pow(Math.max(0, n[0] * HALF[0] + n[1] * HALF[1] + n[2] * HALF[2]), 24);
    const k = 0.22 + 0.78 * diff;
    const r = Math.min(255, lerp(92, 255, k) + spec * 140);
    const g = Math.min(255, lerp(56, 206, k) + spec * 150);
    const bl = Math.min(255, lerp(12, 110, k) + spec * 170);
    return { f, z: cen[2], color: `rgb(${r | 0},${g | 0},${bl | 0})`, visible: n[2] > -0.05 };
  });
  shaded.sort((a, b) => a.z - b.z);

  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha = alpha;
  ctx.lineJoin = "round";
  ctx.lineWidth = Math.max(0.6, size * 0.012);
  for (const s of shaded) {
    if (!s.visible) continue;
    const [p0, p1, p2] = s.f;
    ctx.fillStyle = s.color;
    ctx.strokeStyle = s.color;
    ctx.beginPath();
    ctx.moveTo(p0[0] * size, -p0[1] * size);
    ctx.lineTo(p1[0] * size, -p1[1] * size);
    ctx.lineTo(p2[0] * size, -p2[1] * size);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
  return pts;
};

const drawSparkle = (x, y, size, alpha) => {
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  for (let i = 0; i < 2; i++) {
    const grad = ctx.createLinearGradient(-size, 0, size, 0);
    grad.addColorStop(0, "rgba(255,240,200,0)");
    grad.addColorStop(0.5, "rgba(255,252,235,1)");
    grad.addColorStop(1, "rgba(255,240,200,0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(-size, 0);
    ctx.lineTo(0, -size * 0.06);
    ctx.lineTo(size, 0);
    ctx.lineTo(0, size * 0.06);
    ctx.closePath();
    ctx.fill();
    ctx.rotate(Math.PI / 2);
  }
  ctx.drawImage(SPARK.white, -size * 0.35, -size * 0.35, size * 0.7, size * 0.7);
  ctx.restore();
};

const drawStar = (secs, dt) => {
  if (build < STAR_AT) {
    starFallStart = -1;
    starLanded = false;
    starTrail.length = 0;
    return;
  }
  if (reducedMotion) starLanded = true;
  if (starFallStart < 0) starFallStart = secs;
  const size = treeH * 0.07;
  project(0, treeH + size * 0.55, 0);
  const tx = P.x;
  const ty = P.y;

  let x = tx;
  let y = ty;
  let theta = Math.sin(secs * 0.7) * 0.55;
  let scale = 1;

  if (!starLanded) {
    const k = clamp((secs - starFallStart) / STAR_FALL_SECONDS, 0, 1);
    const e = easeInOutCubic(k);
    const sx = cx + W * 0.42;
    const sy = -size * 3;
    const ctrlX = cx + W * 0.32;
    const ctrlY = ty - H * 0.02;
    x = (1 - e) * (1 - e) * sx + 2 * (1 - e) * e * ctrlX + e * e * tx;
    y = (1 - e) * (1 - e) * sy + 2 * (1 - e) * e * ctrlY + e * e * ty;
    theta += (1 - e) * 14;
    scale = 0.55 + 0.45 * e;
    starTrail.push({ x, y, life: 0 });
    if (Math.random() < 0.7) {
      sparks.push({ x, y, vx: rand(-30, 30) * DPR, vy: rand(-10, 40) * DPR, life: 0, max: rand(0.6, 1.2), size: rand(4, 8), sprite: SPARK.gold });
    }
    if (k >= 1) {
      starLanded = true;
      starLandTime = secs;
      flash = 1.4;
      shakeAmp = 0.7;
      swingAmp = 0.6;
      rings.push({ x: tx, y: ty, life: 0, max: 1.1 });
      for (let i = 0; i < 46; i++) {
        const ang = Math.random() * Math.PI * 2;
        const sp = rand(80, 320) * DPR;
        sparks.push({ x: tx, y: ty, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, life: 0, max: rand(0.8, 1.6), size: rand(5, 10), sprite: pick([SPARK.gold, SPARK.white]) });
      }
    }
  } else {
    const since = secs - starLandTime;
    if (since < 0.8) scale = 1 + Math.sin(since * 16) * 0.12 * (1 - since / 0.8);
  }

  // trail
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  for (let i = starTrail.length - 1; i >= 0; i--) {
    const p = starTrail[i];
    p.life += dt;
    if (p.life > 0.45) {
      starTrail.splice(i, 1);
      continue;
    }
    const a = 1 - p.life / 0.45;
    const g = size * 1.3 * a;
    ctx.globalAlpha = a * 0.8;
    ctx.drawImage(SPARK.gold, p.x - g / 2, p.y - g / 2, g, g);
  }
  ctx.restore();

  // halo
  const pulse = 0.85 + 0.15 * Math.sin(secs * 2) + flash * 0.4;
  const halo = ctx.createRadialGradient(x, y, 0, x, y, size * 3 * pulse);
  halo.addColorStop(0, "rgba(255,214,140,0.38)");
  halo.addColorStop(0.4, "rgba(255,190,100,0.12)");
  halo.addColorStop(1, "rgba(255,190,100,0)");
  ctx.fillStyle = halo;
  ctx.fillRect(x - size * 3.5, y - size * 3.5, size * 7, size * 7);

  const pts = renderStar3D(x, y, size * scale, theta, 1);

  // glints on the tips
  if (starLanded && !reducedMotion && Math.random() < dt * 1.4) {
    glints.push({ tip: ((Math.random() * 5) | 0) * 2, life: 0, max: 0.7 });
  }
  for (let i = glints.length - 1; i >= 0; i--) {
    const g = glints[i];
    g.life += dt;
    if (g.life > g.max) {
      glints.splice(i, 1);
      continue;
    }
    const p = pts[g.tip];
    const a = Math.sin((g.life / g.max) * Math.PI);
    drawSparkle(x + p[0] * size * scale, y - p[1] * size * scale, size * 0.9 * a, a);
  }

  // a little glitter falling from the star
  if (starLanded && !reducedMotion && Math.random() < dt * 4) {
    sparks.push({ x: x + rand(-0.5, 0.5) * size, y: y + size * 0.3, vx: rand(-15, 15) * DPR, vy: rand(-20, 0) * DPR, life: 0, max: rand(1.2, 2), size: rand(3, 5), sprite: SPARK.gold });
  }
};

/* ---------- Shooting stars ---------- */

let nextShooting = 6;
const drawShootingStars = (dt) => {
  nextShooting -= dt;
  if (nextShooting <= 0 && !reducedMotion) {
    nextShooting = rand(7, 14);
    const fromLeft = Math.random() < 0.5;
    const sp = rand(900, 1300) * DPR;
    const ang = rand(0.2, 0.45);
    shootingStars.push({
      x: fromLeft ? rand(0, W * 0.35) : rand(W * 0.65, W),
      y: rand(0, H * 0.25),
      vx: (fromLeft ? 1 : -1) * Math.cos(ang) * sp,
      vy: Math.sin(ang) * sp,
      life: 0,
      max: rand(0.6, 0.9),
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
    const tx = s.x - s.vx * 0.1;
    const ty = s.y - s.vy * 0.1;
    const grad = ctx.createLinearGradient(s.x, s.y, tx, ty);
    grad.addColorStop(0, `rgba(255,248,230,${0.85 * fade})`);
    grad.addColorStop(1, "rgba(255,248,230,0)");
    ctx.strokeStyle = grad;
    ctx.lineWidth = 1.4 * DPR;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(s.x, s.y);
    ctx.lineTo(tx, ty);
    ctx.stroke();
  }
};

const drawSnow = (dt, secs) => {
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
  for (let i = rings.length - 1; i >= 0; i--) {
    const r = rings[i];
    r.life += dt;
    if (r.life > r.max) {
      rings.splice(i, 1);
      continue;
    }
    const k = r.life / r.max;
    ctx.globalAlpha = (1 - k) * 0.7;
    ctx.strokeStyle = "rgba(255,220,150,1)";
    ctx.lineWidth = 3 * DPR * (1 - k);
    ctx.beginPath();
    ctx.arc(r.x, r.y, easeOutCubic(k) * treeH * 0.45, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.globalCompositeOperation = "source-over";
  ctx.globalAlpha = 1;
};

const drawConfetti = (dt) => {
  for (let i = confetti.length - 1; i >= 0; i--) {
    const c = confetti[i];
    c.life += dt;
    if (c.life > c.max || c.y > H + 40) {
      confetti.splice(i, 1);
      continue;
    }
    c.vx *= 1 - 2.2 * dt;
    c.vy = c.vy * (1 - 2.2 * dt) + 520 * DPR * dt;
    c.x += c.vx * dt + Math.sin(c.flip) * 0.6 * DPR;
    c.y += c.vy * dt;
    c.rot += c.vr * dt;
    c.flip += c.vf * dt;
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.rotate(c.rot);
    ctx.scale(1, Math.cos(c.flip));
    ctx.globalAlpha = clamp((c.max - c.life) * 2, 0, 1);
    ctx.fillStyle = c.color;
    ctx.fillRect((-c.w / 2) * DPR, (-c.h / 2) * DPR, c.w * DPR, c.h * DPR);
    ctx.restore();
  }
  ctx.globalAlpha = 1;
};

/* ---------- Loop ---------- */

const start = performance.now();
let last = start;

const frame = (now) => {
  const dt = Math.min((now - last) / 1000, 0.05);
  last = now;
  const secs = (now - start) / 1000;
  sceneSecs = secs;

  prevBuild = build;
  build += (scrollTarget() - build) * Math.min(1, dt * 8);
  if (Math.abs(scrollTarget() - build) < 0.0005) build = scrollTarget();
  const st = STAGES();
  updateStoryUI();

  tilt = lerp(0.5, 0.12, easeInOutCubic(st.branches));
  cosT = Math.cos(tilt);
  sinT = Math.sin(tilt);

  if (!pointer) rotVel += (BASE_ROT - rotVel) * Math.min(1, 1.5 * dt);
  rotation += rotVel * dt + (build - prevBuild) * 9;
  swingAmp = Math.max(swingAmp * Math.exp(-dt * 1.1), Math.min(0.35, Math.abs(rotVel - BASE_ROT) * 0.25));
  shakeAmp *= Math.exp(-dt * 3);
  shakeX = shakeAmp * Math.sin(secs * 17) * R * 0.04;
  flash = Math.max(0, flash - dt * 1.8);

  ctx.clearRect(0, 0, W, H);
  drawSky(secs);
  drawShootingStars(dt);
  drawGround();
  drawTrunk(st.trunk);

  buildPasses(now, st);
  drawNeedles(0);
  drawDeco(0);
  drawNeedles(1);
  drawDeco(1);
  drawStar(secs, dt);

  drawSparks(dt);
  drawConfetti(dt);
  drawSnow(dt, secs);

  requestAnimationFrame(frame);
};

renderGreeting();
renderLabels();
requestAnimationFrame(frame);
