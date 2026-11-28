import { BIRTHDAY_CONFIG as CFG } from './config.js?v=13';
import { getDoodleSvg } from './assets/doodles.js';

const stageEl = document.getElementById('stage');
const backBtn = document.getElementById('back-btn');
const progressNav = document.getElementById('progress-nav');
const progressList = document.getElementById('progress-list');
const soundBtn = document.getElementById('sound-btn');
const confettiCanvas = document.getElementById('confetti-canvas');

const JOURNEY_STEPS = [
  'envelope',
  'gift',
  'cover',
  'letter',
  'memories',
  'loveCards',
  'questions',
  'candles',
  'wish',
  'hearts',
  'finalLetter',
  'finale',
];

const state = {
  screen: 'gate',
  unlockedPasscode: false,
  envelopeOpen: false,
  bottlePulled: false,
  memoryIndex: 0,
  flippedCards: new Set(),
  questionIndex: 0,
  noCount: 0,
  questionAccepted: false,
  candlesOut: [false, false, false],
  wishPhase: 'ready', // ready | forming | sent
  poppedHearts: new Set(),
  finalEnvelopeOpen: false,
  musicEnabled: false,
  countdownTimer: null,
  audioCtx: null,
  melodyTimer: null,
};

const params = new URLSearchParams(window.location.search);
const previewUnlock = params.get('preview') === 'unlock';
const countdownTarget = new Date(`${CFG.unlockDateIST}T${CFG.unlockTimeIST}+05:30`);

/* --------------------------------------------------------------------------
 * Temporal / Timezone Helpers (Asia/Kolkata & Asia/Tokyo)
 * -------------------------------------------------------------------------- */
async function ensureTemporal() {
  if (typeof globalThis.Temporal !== 'undefined') {
    return true;
  }
  try {
    const mod = await import('https://esm.sh/temporal-polyfill@0.3.0');
    globalThis.Temporal = mod.Temporal;
    return true;
  } catch {
    return false;
  }
}

function getISTCountdownStatus() {
  if (!CFG.enableCountdownLock || previewUnlock) {
    return { isUnlocked: true, days: 0, hours: 0, minutes: 0, seconds: 0, istTime: '', jstTime: '' };
  }

  if (typeof globalThis.Temporal !== 'undefined') {
    const nowIST = Temporal.Now.zonedDateTimeISO('Asia/Kolkata');
    const nowJST = nowIST.withTimeZone('Asia/Tokyo');
    const unlockIST = Temporal.PlainDate.from(CFG.unlockDateIST)
      .toPlainDateTime(CFG.unlockTimeIST)
      .toZonedDateTime('Asia/Kolkata');

    const diff = nowIST.until(unlockIST, {
      largestUnit: 'day',
      smallestUnit: 'second',
      roundingMode: 'ceil',
    });
    const isUnlocked = nowIST.epochMilliseconds >= unlockIST.epochMilliseconds;

    return {
      isUnlocked,
      days: Math.max(0, diff.days),
      hours: Math.max(0, diff.hours),
      minutes: Math.max(0, diff.minutes),
      seconds: Math.max(0, diff.seconds),
      istTime: nowIST.toLocaleString('en-IN', {
        hour: 'numeric',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      }),
      jstTime: nowJST.toLocaleString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      }),
    };
  }

  // Fallback if Temporal polyfill CDN is blocked/offline
  const targetMs = countdownTarget.getTime();
  const diffMs = targetMs - Date.now();
  const isUnlocked = Number.isNaN(targetMs) || diffMs <= 0;
  const totalSec = Math.max(0, Math.ceil(diffMs / 1000));

  const formatZone = (tz) =>
    new Intl.DateTimeFormat('en-IN', {
      timeZone: tz,
      hour: 'numeric',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }).format(new Date());

  return {
    isUnlocked,
    days: Math.floor(totalSec / 86400),
    hours: Math.floor((totalSec % 86400) / 3600),
    minutes: Math.floor((totalSec % 3600) / 60),
    seconds: totalSec % 60,
    istTime: formatZone('Asia/Kolkata'),
    jstTime: formatZone('Asia/Tokyo'),
  };
}

/* --------------------------------------------------------------------------
 * Web Audio Music Box & Gentle Sound Effects
 * -------------------------------------------------------------------------- */
const HAPPY_BDAY_NOTES = [
  [261.63, 0.35], [261.63, 0.25], [293.66, 0.55], [261.63, 0.55], [349.23, 0.55], [329.63, 0.95],
  [261.63, 0.35], [261.63, 0.25], [293.66, 0.55], [261.63, 0.55], [392.0, 0.55], [349.23, 0.95],
  [261.63, 0.35], [261.63, 0.25], [523.25, 0.55], [440.0, 0.55], [349.23, 0.55], [329.63, 0.55], [293.66, 0.9],
  [466.16, 0.35], [466.16, 0.25], [440.0, 0.55], [349.23, 0.55], [392.0, 0.55], [349.23, 1.1],
];

function playTone(freq, duration = 0.25, volume = 0.05) {
  if (!state.musicEnabled) return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  if (!state.audioCtx) state.audioCtx = new AudioCtx();
  if (state.audioCtx.state === 'suspended') state.audioCtx.resume();

  const ctx = state.audioCtx;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.001, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(volume, ctx.currentTime + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + duration + 0.02);
}

function startMusicLoop() {
  stopMusicLoop();
  let idx = 0;
  const step = () => {
    if (!state.musicEnabled) return;
    const [freq, sec] = HAPPY_BDAY_NOTES[idx];
    playTone(freq, sec * 0.9, 0.045);
    idx = (idx + 1) % HAPPY_BDAY_NOTES.length;
    state.melodyTimer = window.setTimeout(step, sec * 1000);
  };
  step();
}

function stopMusicLoop() {
  if (state.melodyTimer) {
    clearTimeout(state.melodyTimer);
    state.melodyTimer = null;
  }
}

soundBtn.addEventListener('click', () => {
  state.musicEnabled = !state.musicEnabled;
  soundBtn.setAttribute('aria-pressed', String(state.musicEnabled));
  soundBtn.querySelector('.sound-icon').textContent = state.musicEnabled ? '♫' : '♪';
  if (state.musicEnabled) {
    startMusicLoop();
  } else {
    stopMusicLoop();
  }
});

/* --------------------------------------------------------------------------
 * Confetti Burst Engine (Reduced Motion Aware)
 * -------------------------------------------------------------------------- */
let confettiParticles = [];
let confettiRaf = null;

function launchConfetti(count = 75) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = confettiCanvas.getContext('2d');
  if (!ctx) return;

  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;

  const colors = ['#ff5b86', '#ffd166', '#a78bfa', '#7ce08a', '#ff9ebb', '#ffffff'];
  for (let i = 0; i < count; i += 1) {
    confettiParticles.push({
      x: Math.random() * confettiCanvas.width,
      y: -20 - Math.random() * 80,
      w: 7 + Math.random() * 6,
      h: 5 + Math.random() * 5,
      vx: (Math.random() - 0.5) * 4,
      vy: 2.5 + Math.random() * 4.5,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.16,
      color: colors[i % colors.length],
      life: 140 + Math.random() * 60,
    });
  }

  if (confettiRaf) return;
  const tick = () => {
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    confettiParticles = confettiParticles.filter((p) => p.life > 0 && p.y < confettiCanvas.height + 30);
    for (const p of confettiParticles) {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vRot;
      p.life -= 1;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = Math.min(1, p.life / 40);
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }
    if (confettiParticles.length > 0) {
      confettiRaf = requestAnimationFrame(tick);
    } else {
      confettiRaf = null;
      ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }
  };
  confettiRaf = requestAnimationFrame(tick);
}

/* --------------------------------------------------------------------------
 * Navigation with Directional View Transitions + Fallback
 * -------------------------------------------------------------------------- */
function navigateTo(nextScreen, direction = 'forward') {
  if (state.countdownTimer) {
    clearInterval(state.countdownTimer);
    state.countdownTimer = null;
  }

  const updateDOM = () => {
    state.screen = nextScreen;
    render();
    const heading = stageEl.querySelector('h1, h2');
    if (heading) {
      heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
    }
  };

  if (!document.startViewTransition) {
    updateDOM();
    return;
  }

  document.startViewTransition({
    update: updateDOM,
    types: [direction],
  });
}

backBtn.addEventListener('click', () => {
  const idx = JOURNEY_STEPS.indexOf(state.screen);
  if (idx > 0) {
    navigateTo(JOURNEY_STEPS[idx - 1], 'backward');
  }
});

function updateTopChrome() {
  const idx = JOURNEY_STEPS.indexOf(state.screen);
  const inJourney = idx !== -1;

  document.body.classList.toggle('is-finale', state.screen === 'finale');
  backBtn.hidden = !inJourney || idx === 0;
  progressNav.hidden = !inJourney;

  if (inJourney) {
    const items = JOURNEY_STEPS.map((step, i) => {
      const li = document.createElement('li');
      li.className = 'progress-dot';
      if (i < idx) li.classList.add('is-done');
      if (i === idx) {
        li.classList.add('is-active');
        li.setAttribute('aria-current', 'step');
      }
      const label = document.createElement('span');
      label.className = 'visually-hidden';
      label.textContent = `Step ${i + 1} of ${JOURNEY_STEPS.length}`;
      li.appendChild(label);
      return li;
    });
    progressList.replaceChildren(...items);
  } else {
    progressList.replaceChildren();
  }
}

/* --------------------------------------------------------------------------
 * Render Screens
 * -------------------------------------------------------------------------- */
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function createPhoto(src, alt, className) {
  const img = el('img', className);
  img.src = src;
  img.alt = alt;
  img.draggable = false;
  return img;
}

function renderGateScreen() {
  const card = el('section', 'card');
  const doodle = el('div', 'doodle-wrap');
  doodle.innerHTML = getDoodleSvg('ghost');

  const h1 = el('h1', 'card-title', `A secret note for ${CFG.herName}`);
  const sub = el('p', 'card-subtitle', 'Before you unwrap your birthday surprise, answer one tiny question.');

  const form = el('form', 'gate-form');
  form.noValidate = true;

  const field = el('div', 'gate-field');
  const label = el('label', 'gate-label', CFG.passcodePrompt);
  label.htmlFor = 'passcode-input';

  const hint = el('span', 'gate-hint', CFG.passcodeHint);
  hint.id = 'passcode-help';

  const input = document.createElement('input');
  input.type = 'text';
  input.id = 'passcode-input';
  input.name = 'passcode';
  input.className = 'passcode-input';
  input.inputMode = 'numeric';
  input.maxLength = 8;
  input.pattern = '\\d{8}';
  input.placeholder = 'DDMMYYYY';
  input.autocomplete = 'off';
  input.setAttribute('autocorrect', 'off');
  input.setAttribute('autocapitalize', 'none');
  input.spellcheck = false;
  input.enterKeyHint = 'done';
  input.required = true;
  input.setAttribute('aria-describedby', 'passcode-help passcode-error');

  const slots = el('div', 'date-slots', '__ / __ / ____');
  const errorEl = el('p', 'error-msg', '');
  errorEl.id = 'passcode-error';
  errorEl.setAttribute('role', 'status');
  errorEl.setAttribute('aria-live', 'polite');

  const formatPreview = (val) => {
    const digits = val.replace(/\D/g, '').slice(0, 8);
    const pad = digits.padEnd(8, '_');
    return `${pad.slice(0, 2)} / ${pad.slice(2, 4)} / ${pad.slice(4, 8)}`;
  };

  let touched = false;

  input.addEventListener('input', () => {
    input.setCustomValidity('');
    input.removeAttribute('aria-invalid');
    errorEl.textContent = '';
    slots.textContent = formatPreview(input.value);
  });

  input.addEventListener('blur', () => {
    if (!touched && input.value.length === 0) return;
    touched = true;
    if (input.value.trim() && !/^\d{8}$/.test(input.value.trim())) {
      input.setAttribute('aria-invalid', 'true');
      errorEl.textContent = 'Please enter 8 digits in DDMMYYYY format.';
    }
  });

  const submitBtn = el('button', 'btn-primary', 'Unlock my surprise ♥');
  submitBtn.type = 'submit';

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    touched = true;
    const raw = input.value.trim();

    if (!/^\d{8}$/.test(raw)) {
      input.setAttribute('aria-invalid', 'true');
      errorEl.textContent = 'Please enter 8 digits in DDMMYYYY format.';
      card.classList.remove('shake');
      void card.offsetWidth;
      card.classList.add('shake');
      input.focus();
      return;
    }

    if (raw !== CFG.firstMetDDMMYYYY) {
      input.setAttribute('aria-invalid', 'true');
      errorEl.textContent = 'Hmm, not quite that date — try again ♥';
      card.classList.remove('shake');
      void card.offsetWidth;
      card.classList.add('shake');
      input.focus();
      return;
    }

    state.unlockedPasscode = true;
    playTone(523.25, 0.25, 0.05);
    const status = getISTCountdownStatus();
    if (status.isUnlocked) {
      navigateTo('envelope', 'forward');
    } else {
      navigateTo('countdown', 'forward');
    }
  });

  field.append(label, hint, input, slots, errorEl);
  form.append(field, submitBtn);

  card.append(doodle, h1, sub, form);
  stageEl.replaceChildren(card);
}

function renderCountdownScreen() {
  const card = el('section', 'card');
  const badge = el('span', 'distance-badge', `${CFG.fromLocation} ✈ ${CFG.herLocation}`);
  const doodle = el('div', 'doodle-wrap');
  doodle.innerHTML = getDoodleSvg('flight');

  const h1 = el('h1', 'card-title', `Almost your birthday, ${CFG.herName}`);
  const sub = el('p', 'card-subtitle', 'Time until your surprise opens ♥');

  const grid = el('div', 'countdown-grid');
  const makeBox = (label) => {
    const box = el('div', 'time-box');
    const num = el('span', 'time-num', '00');
    const lbl = el('span', 'time-label', label);
    box.append(num, lbl);
    return { box, num };
  };

  const dBox = makeBox('Days');
  const hBox = makeBox('Hours');
  const mBox = makeBox('Mins');
  const sBox = makeBox('Secs');
  grid.append(dBox.box, hBox.box, mBox.box, sBox.box);

  const formatDeadline = (timeZone) => new Intl.DateTimeFormat('en-US', {
    timeZone,
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(countdownTarget);

  const clocks = el('div', 'tz-clocks');
  const istPill = el('div', 'tz-pill');
  const istLabel = el('span', '', '🇮🇳 India (IST)');
  const istVal = el('strong', '', '--:--');
  istPill.append(istLabel, istVal, el('span', '', `Opens ${formatDeadline('Asia/Kolkata')}`));

  const jstPill = el('div', 'tz-pill');
  const jstLabel = el('span', '', '🇯🇵 Japan (JST)');
  const jstVal = el('strong', '', '--:--');
  jstPill.append(jstLabel, jstVal, el('span', '', `Opens ${formatDeadline('Asia/Tokyo')}`));

  clocks.append(istPill, jstPill);

  const updateTick = () => {
    const status = getISTCountdownStatus();
    if (status.isUnlocked) {
      launchConfetti(65);
      navigateTo('envelope', 'forward');
      return;
    }
    dBox.num.textContent = String(status.days).padStart(2, '0');
    hBox.num.textContent = String(status.hours).padStart(2, '0');
    mBox.num.textContent = String(status.minutes).padStart(2, '0');
    sBox.num.textContent = String(status.seconds).padStart(2, '0');
    istVal.textContent = status.istTime;
    jstVal.textContent = status.jstTime;
  };

  card.append(badge, doodle, h1, sub, grid, clocks);
  stageEl.replaceChildren(card);
  state.countdownTimer = window.setInterval(updateTick, 1000);
  updateTick();
}

function renderEnvelopeScreen() {
  const card = el('section', 'card');
  const h1 = el('h1', 'card-title', 'Tap to open your surprise');
  const sub = el('p', 'card-subtitle', `Something small and handmade for ${CFG.herName}`);

  const btn = el('button', 'interactive-stage-btn');
  btn.type = 'button';
  btn.setAttribute('aria-label', 'Tap to open birthday envelope');

  const env = el('div', `envelope-box ${state.envelopeOpen ? 'is-open' : ''}`);
  const flap = el('div', 'envelope-flap');
  const heart = el('div', 'wax-heart', '♥');
  env.append(flap, heart);
  btn.appendChild(env);

  btn.addEventListener('click', () => {
    env.classList.add('is-open');
    state.envelopeOpen = true;
    playTone(587.33, 0.2, 0.05);
    window.setTimeout(() => navigateTo('gift', 'forward'), 320);
  });

  const hint = el('span', 'handwritten', 'tap the wax seal ♥');
  card.append(h1, sub, btn, hint);
  stageEl.replaceChildren(card);
}

function renderGiftScreen() {
  const card = el('section', 'card');
  const pill = el('span', 'distance-badge', '✨ YOUR SURPRISE IS WAITING');
  const h1 = el('h1', 'card-title', 'Tap the gift to open');

  const btn = el('button', 'interactive-stage-btn');
  btn.type = 'button';
  btn.setAttribute('aria-label', 'Tap the pink gift box to unwrap your birthday card');

  const gift = el('div', 'gift-box');
  const bow = el('div', 'gift-bow', '🎀');
  const lid = el('div', 'gift-lid');
  const body = el('div', 'gift-body');
  gift.append(bow, lid, body);
  btn.appendChild(gift);

  btn.addEventListener('click', () => {
    playTone(659.25, 0.3, 0.06);
    launchConfetti(85);
    window.setTimeout(() => navigateTo('cover', 'forward'), 260);
  });

  card.append(pill, h1, btn);
  stageEl.replaceChildren(card);
}

function renderPolaroid(item) {
  const frame = el('figure', 'polaroid');
  frame.style.margin = '0';
  const photo = el('div', 'polaroid-photo');
  if (item.image) {
    photo.classList.add('has-photo');
    photo.append(createPhoto(item.image, item.title || item.caption));
    if (item.sticker) {
      photo.append(el('span', 'polaroid-sticker', item.sticker));
    }
  } else {
    photo.innerHTML = getDoodleSvg(item.theme || 'bunny');
  }
  const cap = el('figcaption', 'polaroid-caption', item.caption || item.title);
  frame.append(photo, cap);
  if (item.date) {
    frame.append(el('div', 'polaroid-meta', item.date));
  }
  return frame;
}

function renderCoverScreen() {
  const card = el('section', 'card');
  const h1 = el('h1', 'card-title', CFG.cover.title);
  const sub = el('p', 'card-subtitle', `♥ ${CFG.cover.subtitle}`);

  const polaroid = renderPolaroid({
    image: CFG.cover.polaroidImage,
    theme: CFG.cover.polaroidTheme,
    caption: CFG.cover.polaroidCaption,
  });

  const nextBtn = el('button', 'btn-primary', CFG.cover.cta);
  nextBtn.type = 'button';
  nextBtn.addEventListener('click', () => navigateTo('letter', 'forward'));

  card.append(h1, sub, polaroid, nextBtn);
  stageEl.replaceChildren(card);
}

function renderLetterScreen() {
  const card = el('section', 'card');
  const h1 = el('h1', 'card-title', CFG.letter.greeting);

  const sheet = el('article', 'letter-sheet');
  for (const para of CFG.letter.paragraphs) {
    sheet.appendChild(el('p', '', para));
  }
  sheet.appendChild(el('p', 'handwritten', CFG.fromName));

  const bottleArea = el('div', 'bottle-pull');
  const ribbonBtn = el('button', 'ribbon-btn', `🍾 ${CFG.letter.bottlePrompt}`);
  ribbonBtn.type = 'button';
  ribbonBtn.setAttribute('aria-expanded', String(state.bottlePulled));

  const scrollNote = el('div', 'secret-scroll', CFG.letter.bottleSecret);
  scrollNote.hidden = !state.bottlePulled;

  ribbonBtn.addEventListener('click', () => {
    state.bottlePulled = !state.bottlePulled;
    ribbonBtn.setAttribute('aria-expanded', String(state.bottlePulled));
    scrollNote.hidden = !state.bottlePulled;
    if (state.bottlePulled) playTone(587.33, 0.25, 0.04);
  });

  bottleArea.append(ribbonBtn, scrollNote);

  const nextBtn = el('button', 'btn-primary', CFG.letter.cta);
  nextBtn.type = 'button';
  nextBtn.addEventListener('click', () => navigateTo('memories', 'forward'));

  card.append(h1, sheet, bottleArea, nextBtn);
  stageEl.replaceChildren(card);
}

function renderMemoriesScreen() {
  const card = el('section', 'card');
  const h1 = el('h1', 'card-title', 'Our little memories');
  const sub = el('p', 'card-subtitle', 'Swipe or tap through our polaroid stack');

  const current = CFG.memories[state.memoryIndex];
  const polaroid = renderPolaroid(current);

  const deckControls = el('div', 'deck-controls');
  const prevMem = el('button', 'btn-secondary', '← Prev');
  prevMem.type = 'button';
  const counter = el('span', 'deck-counter', `${state.memoryIndex + 1} / ${CFG.memories.length}`);
  const nextMem = el('button', 'btn-secondary', 'Next →');
  nextMem.type = 'button';

  const stepMemory = (delta) => {
    const len = CFG.memories.length;
    state.memoryIndex = (state.memoryIndex + delta + len) % len;
    playTone(493.88, 0.16, 0.04);
    renderMemoriesScreen();
  };

  prevMem.addEventListener('click', () => stepMemory(-1));
  nextMem.addEventListener('click', () => stepMemory(1));

  // Touch swipe support on polaroid
  let startX = null;
  polaroid.addEventListener('pointerdown', (e) => {
    startX = e.clientX;
  });
  polaroid.addEventListener('pointerup', (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 36) {
      stepMemory(dx < 0 ? 1 : -1);
    }
    startX = null;
  });

  deckControls.append(prevMem, counter, nextMem);

  const nextBtn = el('button', 'btn-primary', 'things i love about you ♥');
  nextBtn.type = 'button';
  nextBtn.addEventListener('click', () => navigateTo('loveCards', 'forward'));

  card.append(h1, sub, polaroid, deckControls, nextBtn);
  stageEl.replaceChildren(card);
}

function renderLoveCardsScreen() {
  const card = el('section', 'card');
  const h1 = el('h1', 'card-title', 'Things I love about you');
  const sub = el('p', 'card-subtitle', 'Tap each mini card to flip it open');

  const grid = el('div', 'love-grid');

  for (const item of CFG.loveCards) {
    const flipped = state.flippedCards.has(item.id);
    const btn = el('button', `love-card-btn ${flipped ? 'is-flipped' : ''}`);
    btn.type = 'button';
    btn.setAttribute('aria-pressed', String(flipped));

    const visual = el('span', flipped && item.image ? 'love-card-photo' : 'love-card-doodle');
    if (flipped && item.image) {
      visual.append(createPhoto(item.image, `Photo for ${item.label}`));
    } else {
      visual.innerHTML = getDoodleSvg(item.doodle);
    }

    if (flipped) {
      btn.append(visual, el('strong', 'love-card-title', item.title), el('span', 'love-card-note', item.note));
    } else {
      btn.append(visual, el('strong', 'love-card-title', item.label), el('span', 'love-card-note', item.frontHint));
    }

    btn.addEventListener('click', () => {
      if (state.flippedCards.has(item.id)) {
        state.flippedCards.delete(item.id);
      } else {
        state.flippedCards.add(item.id);
        playTone(587.33, 0.16, 0.04);
      }
      renderLoveCardsScreen();
    });

    grid.appendChild(btn);
  }

  const revealAllBtn = el('button', 'btn-secondary', 'Flip all open ✨');
  revealAllBtn.type = 'button';
  revealAllBtn.addEventListener('click', () => {
    CFG.loveCards.forEach((c) => state.flippedCards.add(c.id));
    renderLoveCardsScreen();
  });

  const nextBtn = el('button', 'btn-primary', 'a few questions for you ♥');
  nextBtn.type = 'button';
  nextBtn.addEventListener('click', () => navigateTo('questions', 'forward'));

  card.append(h1, sub, grid, revealAllBtn, nextBtn);
  stageEl.replaceChildren(card);
}

function renderQuestionsScreen() {
  const { questions } = CFG;
  const question = questions[state.questionIndex];
  const isLast = state.questionIndex === questions.length - 1;
  const card = el('section', 'card');
  const count = el('p', 'card-subtitle', `Question ${state.questionIndex + 1} of ${questions.length}`);
  const icon = el('span', 'question-icon', question.icon);
  icon.setAttribute('aria-hidden', 'true');
  const heading = el('h1', 'card-title', question.prompt);
  const reply = el('p', 'question-reply');
  reply.setAttribute('role', 'status');

  const choices = el('div', 'question-choices');
  const yesBtn = el('button', 'btn-primary', 'Yes ♥');
  const noBtn = el('button', 'btn-secondary', 'No');
  const nextBtn = el('button', 'btn-primary', isLast ? 'Time for cake 🎂' : 'Next question →');
  yesBtn.type = noBtn.type = nextBtn.type = 'button';

  const updateAnswer = () => {
    const { questionAccepted, noCount } = state;
    if (questionAccepted) {
      reply.textContent = question.yesReply;
    } else if (noCount > 0) {
      const replyIndex = noCount - 1;
      const extraIndex = replyIndex - question.noReplies.length;
      reply.textContent = question.noReplies[replyIndex] ??
        question.extraNoReplies[extraIndex % question.extraNoReplies.length].replace('{count}', String(noCount));
    }
    choices.hidden = questionAccepted;
    nextBtn.hidden = !questionAccepted;
  };

  noBtn.addEventListener('click', () => {
    state.noCount += 1;
    playTone(349.23, 0.18, 0.04);
    updateAnswer();
  });
  yesBtn.addEventListener('click', () => {
    state.questionAccepted = true;
    playTone(659.25, 0.2, 0.045);
    updateAnswer();
    nextBtn.focus();
  });
  nextBtn.addEventListener('click', () => {
    nextBtn.disabled = true;
    if (isLast) {
      navigateTo('candles', 'forward');
      return;
    }
    state.questionIndex += 1;
    state.noCount = 0;
    state.questionAccepted = false;
    navigateTo('questions', 'forward');
  });

  updateAnswer();
  choices.append(yesBtn, noBtn);
  card.append(count, icon, heading, choices, reply, nextBtn);
  stageEl.replaceChildren(card);
}

function renderCandlesScreen() {
  const card = el('section', 'card');
  const allOut = state.candlesOut.every(Boolean);

  const h1 = el('h1', 'card-title', allOut ? CFG.cake.doneTitle : CFG.cake.heading);
  const sub = el('p', 'card-subtitle', allOut ? CFG.cake.doneSubtext : CFG.cake.subtext);

  const cakeStage = el('div', 'cake-stage');
  const candlesRow = el('div', 'candles-row');

  state.candlesOut.forEach((isOut, index) => {
    const candleBtn = el('button', `candle-btn ${isOut ? 'is-out' : ''}`);
    candleBtn.type = 'button';
    candleBtn.setAttribute('aria-label', isOut ? `Candle ${index + 1} blown out` : `Blow out candle ${index + 1}`);

    const smoke = el('span', 'smoke-puff', '☁️');
    smoke.setAttribute('aria-hidden', 'true');
    const flame = el('span', 'flame');
    flame.setAttribute('aria-hidden', 'true');
    const stick = el('span', 'candle-stick');
    stick.setAttribute('aria-hidden', 'true');

    candleBtn.append(smoke, flame, stick);
    candleBtn.addEventListener('click', () => {
      if (state.candlesOut[index]) return;
      state.candlesOut[index] = true;
      playTone(440 + index * 60, 0.18, 0.045);
      if (state.candlesOut.every(Boolean)) {
        launchConfetti(60);
      }
      renderCandlesScreen();
    });
    candlesRow.appendChild(candleBtn);
  });

  const tierTop = el('div', 'cake-tier-top');
  const tierBot = el('div', 'cake-tier-bottom');
  const plate = el('div', 'cake-plate');
  cakeStage.append(candlesRow, tierTop, tierBot, plate);

  card.append(h1, sub, cakeStage);

  if (!allOut) {
    const blowAll = el('button', 'btn-secondary', 'Blow all candles 💨');
    blowAll.type = 'button';
    blowAll.addEventListener('click', () => {
      state.candlesOut = [true, true, true];
      launchConfetti(65);
      playTone(587.33, 0.25, 0.05);
      renderCandlesScreen();
    });
    card.appendChild(blowAll);
  } else {
    const nextBtn = el('button', 'btn-primary', CFG.cake.cta);
    nextBtn.type = 'button';
    nextBtn.addEventListener('click', () => navigateTo('wish', 'forward'));
    card.appendChild(nextBtn);
  }

  stageEl.replaceChildren(card);
}

function renderWishScreen() {
  const card = el('section', 'card');
  const orb = el('div', `wish-orb ${state.wishPhase === 'sent' ? 'is-sent' : ''}`, state.wishPhase === 'sent' ? '🌙' : '🌟');

  if (state.wishPhase === 'ready') {
    const h1 = el('h1', 'card-title', CFG.wish.heading);
    const sub = el('p', 'card-subtitle', CFG.wish.subtext);
    const wishBtn = el('button', 'btn-primary', CFG.wish.cta);
    wishBtn.type = 'button';
    wishBtn.addEventListener('click', () => {
      state.wishPhase = 'forming';
      playTone(523.25, 0.25, 0.05);
      renderWishScreen();
      window.setTimeout(() => {
        state.wishPhase = 'sent';
        launchConfetti(50);
        playTone(783.99, 0.35, 0.05);
        renderWishScreen();
      }, 900);
    });
    card.append(orb, h1, sub, wishBtn);
  } else if (state.wishPhase === 'forming') {
    const h1 = el('h1', 'card-title', CFG.wish.formingText);
    const sub = el('p', 'card-subtitle', 'Sending sparkles across the sky…');
    card.append(orb, h1, sub);
  } else {
    const h1 = el('h1', 'card-title', CFG.wish.sentHeading);
    const sub = el('p', 'card-subtitle', CFG.wish.sentSubtext);
    const nextBtn = el('button', 'btn-primary', CFG.wish.nextCta);
    nextBtn.type = 'button';
    nextBtn.addEventListener('click', () => navigateTo('hearts', 'forward'));
    card.append(orb, h1, sub, nextBtn);
  }

  stageEl.replaceChildren(card);
}

const HEART_POSITIONS = [
  { id: 0, left: '14%', top: '18%' },
  { id: 1, left: '68%', top: '16%' },
  { id: 2, left: '42%', top: '44%' },
  { id: 3, left: '18%', top: '68%' },
  { id: 4, left: '72%', top: '64%' },
];

function renderHeartsScreen() {
  const card = el('section', 'card');
  const count = state.poppedHearts.size;
  const target = CFG.challenge.targetCount;
  const done = count >= target;

  const h1 = el('h1', 'card-title', CFG.challenge.heading);
  const sub = el('p', 'card-subtitle', done ? CFG.challenge.completeText : CFG.challenge.subtext);

  const arena = el('div', 'heart-arena');
  for (const pos of HEART_POSITIONS) {
    const popped = state.poppedHearts.has(pos.id);
    const btn = el('button', `pop-heart-btn ${popped ? 'is-popped' : ''}`, '♥');
    btn.type = 'button';
    btn.style.left = pos.left;
    btn.style.top = pos.top;
    btn.setAttribute('aria-label', `Pop heart ${pos.id + 1}`);
    btn.disabled = popped;

    btn.addEventListener('click', () => {
      if (state.poppedHearts.has(pos.id)) return;
      state.poppedHearts.add(pos.id);
      playTone(523.25 + state.poppedHearts.size * 55, 0.16, 0.05);
      if (state.poppedHearts.size >= target) {
        launchConfetti(55);
        renderHeartsScreen();
        window.setTimeout(() => navigateTo('finalLetter', 'forward'), 700);
      } else {
        renderHeartsScreen();
      }
    });
    arena.appendChild(btn);
  }

  const meter = el('div', 'heart-meter');
  meter.setAttribute('aria-label', `${count} of ${target} hearts popped`);
  for (let i = 0; i < target; i += 1) {
    meter.appendChild(el('span', `meter-slot ${i < count ? 'is-filled' : ''}`, '♥'));
  }

  card.append(h1, sub, arena, meter);
  stageEl.replaceChildren(card);
}

function renderFinalLetterScreen() {
  const card = el('section', 'card');
  const h1 = el('h1', 'card-title', CFG.finalLetter.heading);

  if (!state.finalEnvelopeOpen) {
    const sub = el('p', 'card-subtitle', CFG.finalLetter.envelopeText);
    const btn = el('button', 'interactive-stage-btn');
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Unseal final birthday letter');
    const env = el('div', 'envelope-box');
    env.append(el('div', 'envelope-flap'), el('div', 'wax-heart', '♥'));
    btn.appendChild(env);
    btn.addEventListener('click', () => {
      state.finalEnvelopeOpen = true;
      playTone(587.33, 0.25, 0.05);
      renderFinalLetterScreen();
    });
    card.append(h1, sub, btn);
  } else {
    const sheet = el('article', 'letter-sheet');
    sheet.appendChild(el('p', 'handwritten', CFG.finalLetter.greeting));
    for (const p of CFG.finalLetter.body) {
      sheet.appendChild(el('p', '', p));
    }
    const nextBtn = el('button', 'btn-primary', CFG.finalLetter.cta);
    nextBtn.type = 'button';
    nextBtn.addEventListener('click', () => {
      launchConfetti(120);
      navigateTo('finale', 'forward');
    });
    card.append(h1, sheet, nextBtn);
  }

  stageEl.replaceChildren(card);
}

function renderFinaleScreen() {
  const card = el('section', 'card card-finale');
  const badge = el('span', 'finale-badge', CFG.finale.badge);
  const h1 = el('h1', 'finale-title', CFG.finale.title);
  const sub = el('p', 'card-subtitle', CFG.finale.subtitle);
  sub.style.color = '#f5e4ff';

  const burstBtn = el('button', 'btn-secondary', 'Throw more confetti 🎉');
  burstBtn.type = 'button';
  burstBtn.addEventListener('click', () => {
    launchConfetti(100);
    playTone(659.25, 0.3, 0.05);
  });

  const replayBtn = el('button', 'btn-primary', CFG.finale.replayCta);
  replayBtn.type = 'button';
  replayBtn.addEventListener('click', () => {
    state.envelopeOpen = false;
    state.bottlePulled = false;
    state.memoryIndex = 0;
    state.flippedCards.clear();
    state.questionIndex = 0;
    state.noCount = 0;
    state.questionAccepted = false;
    state.candlesOut = [false, false, false];
    state.wishPhase = 'ready';
    state.poppedHearts.clear();
    state.finalEnvelopeOpen = false;
    navigateTo('envelope', 'backward');
  });

  card.append(badge, h1, sub);
  if (CFG.finale.finaleImage) {
    card.append(createPhoto(CFG.finale.finaleImage, CFG.finale.finaleImageAlt, 'finale-photo'));
  }
  card.append(burstBtn, replayBtn);
  stageEl.replaceChildren(card);
}

function render() {
  updateTopChrome();

  switch (state.screen) {
    case 'gate':
      renderGateScreen();
      break;
    case 'countdown':
      renderCountdownScreen();
      break;
    case 'envelope':
      renderEnvelopeScreen();
      break;
    case 'gift':
      renderGiftScreen();
      break;
    case 'cover':
      renderCoverScreen();
      break;
    case 'letter':
      renderLetterScreen();
      break;
    case 'memories':
      renderMemoriesScreen();
      break;
    case 'loveCards':
      renderLoveCardsScreen();
      break;
    case 'questions':
      renderQuestionsScreen();
      break;
    case 'candles':
      renderCandlesScreen();
      break;
    case 'wish':
      renderWishScreen();
      break;
    case 'hearts':
      renderHeartsScreen();
      break;
    case 'finalLetter':
      renderFinalLetterScreen();
      break;
    case 'finale':
      renderFinaleScreen();
      break;
    default:
      renderGateScreen();
  }
}

(async function init() {
  await ensureTemporal();
  render();
})();
