(function () {
  'use strict';

  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  if (gsap && ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const RING = 2 * Math.PI * 52;
  const TEAM_COLORS = ['#e46a6e', '#74b78e', '#f0bd6b', '#88b9d9'];

  function esc(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ------------------------------------------------------------------
     100 cards. Each card: one familiar word and four tempting bans.
     ------------------------------------------------------------------ */
  const CARDS = [
    { w: 'Santa Claus', f: ['presents', 'reindeer', 'beard', 'chimney'] },
    { w: 'Christmas tree', f: ['presents', 'decorate', 'pine', 'December'] },
    { w: 'Snowman', f: ['winter', 'carrot', 'melt', 'coal'] },
    { w: 'Reindeer', f: ['antlers', 'sleigh', 'Rudolph', 'Santa'] },
    { w: 'Sleigh', f: ['Santa', 'reindeer', 'snow', 'ride'] },
    { w: 'Presents', f: ['gift', 'wrap', 'bow', 'Christmas'] },
    { w: 'Stocking', f: ['sock', 'fireplace', 'gifts', 'chimney'] },
    { w: 'Christmas Eve', f: ['December', 'night', 'tomorrow', 'presents'] },
    { w: 'Christmas Day', f: ['presents', 'dinner', 'family', 'December'] },
    { w: 'Snowball', f: ['throw', 'fight', 'cold', 'hit'] },
    { w: 'Snowflake', f: ['white', 'winter', 'unique', 'melt'] },
    { w: 'Fireplace', f: ['fire', 'logs', 'warm', 'chimney'] },
    { w: 'Candle', f: ['flame', 'wax', 'wick', 'light'] },
    { w: 'Christmas market', f: ['stalls', 'Glühwein', 'lights', 'Vienna'] },
    { w: 'Fairy lights', f: ['bulbs', 'glow', 'tree', 'plug'] },
    { w: 'Advent calendar', f: ['chocolate', 'doors', 'December', 'countdown'] },
    { w: 'Christmas carols', f: ['songs', 'sing', 'church', 'Silent Night'] },
    { w: 'Christmas cookies', f: ['bake', 'vanilla', 'sweet', 'eat'] },
    { w: 'Gingerbread', f: ['honey', 'spices', 'cookie', 'Christmas'] },
    { w: 'Gingerbread house', f: ['candy', 'roof', 'walls', 'cookies'] },
    { w: 'Mistletoe', f: ['kiss', 'berries', 'ceiling', 'Christmas'] },
    { w: 'Holly', f: ['red berries', 'green', 'prickly', 'leaves'] },
    { w: 'Wreath', f: ['door', 'circle', 'leaves', 'welcome'] },
    { w: 'Bell', f: ['ring', 'jingle', 'sound', 'church'] },
    { w: 'Angel', f: ['wings', 'halo', 'heaven', 'Gabriel'] },
    { w: 'Star', f: ['sky', 'shine', 'Bethlehem', 'wise men'] },
    { w: 'Manger', f: ['baby', 'hay', 'stable', 'animals'] },
    { w: 'Nativity scene', f: ['Mary', 'Joseph', 'stable', 'Jesus'] },
    { w: 'Three Wise Men', f: ['kings', 'gifts', 'star', 'east'] },
    { w: 'Shepherd', f: ['sheep', 'field', 'staff', 'night'] },
    { w: 'Wish list', f: ['Santa', 'paper', 'write', 'toys'] },
    { w: 'Elf', f: ['Santa', 'workshop', 'toys', 'pointy ears'] },
    { w: 'North Pole', f: ['Santa', 'cold', 'workshop', 'reindeer'] },
    { w: 'Chimney', f: ['smoke', 'roof', 'bricks', 'Santa'] },
    { w: 'Snow globe', f: ['shake', 'glass', 'snow', 'souvenir'] },
    { w: 'Christmas card', f: ['paper', 'wishes', 'post', 'family'] },
    { w: 'Christmas sweater', f: ['knit', 'reindeer', 'snowflake', 'ugly'] },
    { w: 'Christmas dinner', f: ['family', 'table', 'food', 'roast'] },
    { w: 'Roast goose', f: ['Christmas', 'dinner', 'crispy', 'bird'] },
    { w: 'Hot chocolate', f: ['cocoa', 'milk', 'marshmallows', 'warm'] },
    { w: 'Marshmallow', f: ['sweet', 'white', 'campfire', 'hot chocolate'] },
    { w: 'Candy cane', f: ['peppermint', 'red', 'white', 'hook'] },
    { w: 'Tinsel', f: ['shiny', 'silver', 'decorations', 'tree'] },
    { w: 'Bauble', f: ['ornament', 'glass', 'ball', 'tree'] },
    { w: 'Nutcracker', f: ['wooden', 'soldier', 'teeth', 'ballet'] },
    { w: 'Snow angel', f: ['lie down', 'arms', 'wings', 'snow'] },
    { w: 'Icicle', f: ['ice', 'roof', 'hang', 'freeze'] },
    { w: 'Winter jacket', f: ['warm', 'zip', 'cold', 'coat'] },
    { w: 'Earmuffs', f: ['ears', 'warm', 'fluffy', 'winter'] },
    { w: 'Ski goggles', f: ['eyes', 'snow', 'sunglasses', 'mountain'] },
    { w: 'Skiing', f: ['snow', 'mountain', 'Austria', 'downhill'] },
    { w: 'Snowboard', f: ['board', 'mountain', 'winter', 'jumps'] },
    { w: 'Sledding', f: ['hill', 'snow', 'slide', 'winter'] },
    { w: 'Ice skating', f: ['ice', 'skates', 'rink', 'glide'] },
    { w: 'Ski lift', f: ['mountain', 'cable', 'up', 'snow'] },
    { w: 'Igloo', f: ['ice', 'house', 'blocks', 'snow'] },
    { w: 'Polar bear', f: ['Arctic', 'white', 'ice', 'cold'] },
    { w: 'Penguin', f: ['bird', 'ice', 'Antarctica', 'black and white'] },
    { w: "New Year's Eve", f: ['fireworks', 'midnight', 'December 31', 'party'] },
    { w: 'Fireworks', f: ['sky', 'bang', 'colourful', 'New Year'] },
    { w: "New Year's resolution", f: ['promise', 'January', 'goal', 'change'] },
    { w: 'Midnight', f: ['twelve', 'clock', 'night', 'dark'] },
    { w: 'Secret Santa', f: ['anonymous', 'presents', 'draw names', 'Christmas'] },
    { w: 'Christmas holidays', f: ['school', 'two weeks', 'December', 'no lessons'] },
    { w: 'Rudolph', f: ['red nose', 'reindeer', 'Santa', 'foggy'] },
    { w: 'Grinch', f: ['green', 'steals', 'heart', 'Christmas'] },
    { w: 'Jingle Bells', f: ['song', 'sing', 'sleigh', 'chorus'] },
    { w: 'Silent Night', f: ['song', 'Austria', 'church', 'sing'] },
    { w: 'Last Christmas', f: ['Wham', 'George Michael', 'song', 'heartbreak'] },
    { w: 'Advent wreath', f: ['four candles', 'Sundays', 'December', 'green'] },
    { w: 'Star singers', f: ['costumes', 'sing', 'donations', 'door'] },
    { w: 'Christkind', f: ['baby', 'angel', 'presents', 'Christmas'] },
    { w: 'Krampus', f: ['December', 'horns', 'scare', 'evil'] },
    { w: 'Nikolo', f: ['December 6', 'boots', 'sweets', 'bishop'] },
    { w: 'Lebkuchen', f: ['honey', 'cookie', 'heart', 'gingerbread'] },
    { w: 'Sachertorte', f: ['chocolate', 'cake', 'Vienna', 'jam'] },
    { w: 'Apfelstrudel', f: ['apple', 'pastry', 'dessert', 'vanilla sauce'] },
    { w: 'Kaiserschmarrn', f: ['pancake', 'sugar', 'jam', 'raisins'] },
    { w: 'Wiener Schnitzel', f: ['veal', 'breaded', 'fried', 'lemon'] },
    { w: 'Semmel', f: ['bread', 'roll', 'butter', 'crispy'] },
    { w: 'Almdudler', f: ['herbs', 'sweet', 'Austrian', 'drink'] },
    { w: 'Mozartkugel', f: ['chocolate', 'Mozart', 'Salzburg', 'pistachio'] },
    { w: 'Kinderpunsch', f: ['hot', 'sweet', 'mug', 'Christmas market'] },
    { w: 'Punschkrapfen', f: ['pink', 'pastry', 'rum', 'square'] },
    { w: 'Leberkäse', f: ['meat', 'loaf', 'sandwich', 'pork'] },
    { w: 'Döner', f: ['kebab', 'flatbread', 'meat', 'sauce'] },
    { w: 'Red Bull', f: ['energy drink', 'wings', 'caffeine', 'Austria'] },
    { w: 'Prater', f: ['Vienna', 'Ferris wheel', 'amusement park', 'Riesenrad'] },
    { w: 'Vienna', f: ['capital', 'Austria', 'Danube', 'Opera'] },
    { w: 'The Alps', f: ['mountains', 'Austria', 'skiing', 'snow'] },
    { w: 'School', f: ['students', 'teachers', 'lessons', 'homework'] },
    { w: 'Homework', f: ['teacher', 'school', 'learn', 'write'] },
    { w: 'Exam', f: ['test', 'study', 'grade', 'nervous'] },
    { w: 'Beanie', f: ['hat', 'head', 'wool', 'winter'] },
    { w: 'Scarf', f: ['neck', 'warm', 'wool', 'winter'] },
    { w: 'Gloves', f: ['hands', 'fingers', 'warm', 'winter'] },
    { w: 'Snow boots', f: ['feet', 'waterproof', 'warm', 'winter'] },
    { w: 'Frozen', f: ['Elsa', 'Disney', 'snowman', 'Let It Go'] },
    { w: 'Ski holiday', f: ['skiing', 'snow', 'mountains', 'week'] },
    { w: 'Wrapping paper', f: ['presents', 'tape', 'tear', 'Christmas'] }
  ];

  const MARQUEE_WORDS = ['Krampus', 'Sachertorte', 'Silent Night', 'Christkind', 'Snowman', 'Kaiserschmarrn', 'Grinch', 'Lebkuchen', 'Ski lift', 'Kinderpunsch', 'Nikolo', 'Frozen'];
  const SAMPLE_WORDS = ['Krampus', 'Silent Night', 'Christmas market', 'Kaiserschmarrn', 'Grinch'];

  /* ------------------------------------------------------------------ State */
  const state = {
    view: 'home',
    teams: [],
    currentTeam: 0,
    deck: [],
    index: 0,
    turnPoints: 0,
    turnLog: [],
    ready: true,
    revealing: false,
    turnOver: false,
    finished: true,
    roundReason: null,
    settings: null
  };

  const setup = {
    mode: 'classic',
    duration: 60,
    teamCount: 4,
    names: ['Team 1', 'Team 2', 'Team 3', 'Team 4']
  };

  const timer = {
    totalMs: 60000,
    remainingMs: 60000,
    running: false,
    endAt: 0,
    raf: 0,
    lastTickSec: 60
  };

  let homeScrollY = 0;
  let toastTween = null;
  let toastTimer = 0;

  /* ------------------------------------------------------------------ Sound */
  const Sound = (function () {
    let ctx = null;
    let enabled = true;
    try {
      enabled = window.localStorage.getItem('ycs-sound') !== 'off';
    } catch (err) {
      enabled = true;
    }

    function ensure() {
      if (!enabled) return null;
      try {
        if (!ctx) {
          const AudioCtor = window.AudioContext || window.webkitAudioContext;
          if (!AudioCtor) return null;
          ctx = new AudioCtor();
        }
        if (ctx.state === 'suspended') ctx.resume().catch(function () {});
        return ctx;
      } catch (err) {
        return null;
      }
    }

    function chime(notes, type, volume) {
      if (!enabled) return;
      const audio = ensure();
      if (!audio) return;
      const now = audio.currentTime;
      notes.forEach(function (note) {
        const freq = note[0];
        const start = note[1];
        const duration = note[2];
        const osc = audio.createOscillator();
        const gain = audio.createGain();
        osc.type = type || 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.0001, now + start);
        gain.gain.linearRampToValueAtTime(volume || 0.05, now + start + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + start + duration);
        osc.connect(gain);
        gain.connect(audio.destination);
        osc.start(now + start);
        osc.stop(now + start + duration + 0.04);
      });
    }

    return {
      isEnabled: function () { return enabled; },
      toggle: function () {
        enabled = !enabled;
        try { window.localStorage.setItem('ycs-sound', enabled ? 'on' : 'off'); } catch (err) {}
        if (enabled) ensure();
        return enabled;
      },
      unlock: function () { ensure(); },
      click: function () { chime([[660, 0, 0.04]], 'sine', 0.016); },
      next: function () { chime([[523.25, 0, 0.06]], 'sine', 0.022); },
      flip: function () { chime([[392, 0, 0.07], [523.25, 0.04, 0.08], [659.25, 0.08, 0.13]], 'triangle', 0.026); },
      tick: function () { chime([[880, 0, 0.055]], 'square', 0.012); },
      correct: function () { chime([[659.25, 0, 0.14], [783.99, 0.08, 0.16], [987.77, 0.16, 0.28]], 'sine', 0.055); },
      taboo: function () { chime([[160, 0, 0.18], [110, 0.1, 0.28]], 'triangle', 0.065); },
      timeUp: function () { chime([[783.99, 0, 0.2], [659.25, 0.18, 0.2], [523.25, 0.36, 0.42]], 'sine', 0.062); }
    };
  })();

  /* ------------------------------------------------------------------ Elements */
  const html = document.documentElement;
  const body = document.body;
  const homeView = $('#homeView');
  const gameView = $('#gameView');
  const brandBtn = $('#brandBtn');
  const howBtn = $('#howBtn');
  const soundBtn = $('#soundBtn');
  const fsBtn = $('#fsBtn');
  const sampleStage = $('#sampleStage');
  const sampleDots = $('#sampleDots');
  const samplePrev = $('#samplePrev');
  const sampleNext = $('#sampleNext');
  const marqueeTrack = $('#marqueeTrack');
  const scrubText = $('#scrubText');

  const turnDot = $('#turnDot');
  const turnTeamName = $('#turnTeamName');
  const turnModeLabel = $('#turnModeLabel');
  const timerCluster = $('#timerCluster');
  const timerToggle = $('#timerToggle');
  const ringProgress = $('#ringProgress');
  const timerDisplay = $('#timerDisplay');
  const timerState = $('#timerState');
  const timerReset = $('#timerReset');
  const scoreboard = $('#scoreboard');
  const endTurnBtn = $('#endTurnBtn');

  const prevBtn = $('#prevBtn');
  const nextBtn = $('#nextBtn');
  const prevBtnMobile = $('#prevBtnMobile');
  const nextBtnMobile = $('#nextBtnMobile');
  const deckWrap = $('#deckWrap');
  const tabooCard = $('#tabooCard');
  const cardFront = $('#cardFront');
  const cardBack = $('#cardBack');
  const cardCount = $('#cardCount');
  const cardWord = $('#cardWord');
  const forbiddenList = $('#forbiddenList');
  const cardStatus = $('#cardStatus');
  const backTeamName = $('#backTeamName');
  const backHint = $('#backHint');
  const startTurnBtn = $('#startTurnBtn');
  const skipBtn = $('#skipBtn');
  const tabooBtn = $('#tabooBtn');
  const gotBtn = $('#gotBtn');
  const gameToast = $('#gameToast');

  const setupDialog = $('#setupDialog');
  const setupForm = $('#setupForm');
  const setupClose = $('#setupClose');
  const setupTimerValue = $('#setupTimerValue');
  const setupRange = $('#setupRange');
  const timerMinus = $('#timerMinus');
  const timerPlus = $('#timerPlus');
  const setupStartLabel = $('#setupStartLabel');
  const previewModeLine = $('#previewModeLine');
  const modeChoices = $$('.mode-choice');
  const presetBtns = $$('[data-preset]');
  const countBtns = $$('[data-count]');
  const teamFields = $$('.team-field');
  const teamInputs = $$('.team-name-input');

  const howDialog = $('#howDialog');
  const howClose = $('#howClose');
  const roundDialog = $('#roundDialog');
  const roundTitle = $('#roundTitle');
  const roundSub = $('#roundSub');
  const roundTeamLine = $('#roundTeamLine');
  const roundPoints = $('#roundPoints');
  const roundPointsLabel = $('#roundPointsLabel');
  const roundTotal = $('#roundTotal');
  const roundLog = $('#roundLog');
  const roundPrimary = $('#roundPrimary');
  const roundResume = $('#roundResume');
  const roundFinish = $('#roundFinish');
  const roundSecondaryRow = $('#roundSecondaryRow');

  const summaryDialog = $('#summaryDialog');
  const summaryTitle = $('#summaryTitle');
  const summarySub = $('#summarySub');
  const summaryList = $('#summaryList');
  const playAgainBtn = $('#playAgainBtn');
  const changeSetupBtn = $('#changeSetupBtn');
  const summaryHomeBtn = $('#summaryHomeBtn');
  const confettiLayer = $('#confettiLayer');

  const quitDialog = $('#quitDialog');
  const quitKeep = $('#quitKeep');
  const quitLeave = $('#quitLeave');

  /* ------------------------------------------------------------------ Helpers */
  function modeLabel(mode) {
    return (mode || (state.settings && state.settings.mode) || setup.mode) === 'team' ? 'Team Guess' : 'Classic Taboo';
  }

  function formatTime(ms) {
    const total = Math.max(0, Math.ceil(ms / 1000));
    const mins = Math.floor(total / 60);
    const secs = total % 60;
    return String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0');
  }

  function shuffled(list) {
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const temp = copy[i];
      copy[i] = copy[j];
      copy[j] = temp;
    }
    return copy;
  }

  function makeDeck() {
    return shuffled(CARDS).map(function (card) {
      return { w: card.w, f: card.f.slice(), status: null, teamId: null };
    });
  }

  function wordSizeClass(word) {
    const len = word.length;
    if (len <= 10) return 'word-xl';
    if (len <= 14) return 'word-lg';
    if (len <= 18) return 'word-md';
    return 'word-sm';
  }

  function getCard() {
    return state.deck[state.index] || null;
  }

  function findNextOpen(start) {
    const len = state.deck.length;
    if (!len) return -1;
    for (let i = 0; i < len; i += 1) {
      const idx = ((start + i) % len + len) % len;
      if (state.deck[idx].status === null) return idx;
    }
    return -1;
  }

  function openCardsRemain() {
    return state.deck.some(function (card) { return card.status === null; });
  }

  function anyOpenDialog() {
    return !!document.querySelector('dialog[open]');
  }

  function syncBodyLock() {
    const locked = anyOpenDialog() || body.dataset.view === 'game';
    html.classList.toggle('is-locked', locked);
  }

  function openModal(dialog, focusTarget) {
    if (dialog.open) return;
    dialog.showModal();
    syncBodyLock();
    const panel = $('.modal-panel', dialog);
    if (panel && gsap && !reduceMotion) {
      gsap.fromTo(panel, { y: 26, opacity: 0, scale: 0.975 }, { y: 0, opacity: 1, scale: 1, duration: 0.45, ease: 'power3.out', clearProps: 'transform' });
    }
    if (focusTarget) {
      window.setTimeout(function () {
        if (dialog.open) focusTarget.focus({ preventScroll: true });
      }, 50);
    }
  }

  function closeModal(dialog) {
    if (dialog && dialog.open) dialog.close();
    syncBodyLock();
  }

  /* ------------------------------------------------------------------ Carousel + marquee */
  const sampleCards = SAMPLE_WORDS.map(function (word) {
    return CARDS.find(function (card) { return card.w === word; });
  }).filter(Boolean);
  let sampleIndex = 0;

  function buildSamples() {
    const star = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 2.5c1.3 8.4 5.1 12.2 13.5 13.5C21.1 17.3 17.3 21.1 16 29.5 14.7 21.1 10.9 17.3 2.5 16 10.9 14.7 14.7 10.9 16 2.5Z"/></svg>';
    sampleStage.innerHTML = sampleCards.map(function (card, i) {
      return '<article class="sample-slide" data-sample="' + i + '" data-pos="x">' +
        '<div class="sample-top"><span>' + star + ' From the deck</span><span>Taboo</span></div>' +
        '<p class="sample-word">' + esc(card.w) + '</p>' +
        '<div class="sample-forbidden">' + card.f.map(function (word) { return '<span>' + esc(word) + '</span>'; }).join('') + '</div>' +
        '</article>';
    }).join('');
    sampleDots.innerHTML = sampleCards.map(function (card, i) {
      return '<button class="carousel-dot" type="button" data-dot="' + i + '" aria-label="Show sample card: ' + esc(card.w) + '"></button>';
    }).join('');
    renderSamples();
  }

  function renderSamples() {
    const total = sampleCards.length;
    $$('.sample-slide', sampleStage).forEach(function (slide, i) {
      const rel = ((i - sampleIndex) % total + total) % total;
      let pos = 'x';
      if (rel === 0) pos = '0';
      else if (rel === 1) pos = '1';
      else if (rel === total - 1) pos = '-1';
      slide.setAttribute('data-pos', pos);
    });
    $$('.carousel-dot', sampleDots).forEach(function (dot, i) {
      const active = i === sampleIndex;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-current', active ? 'true' : 'false');
    });
  }

  function moveSample(delta) {
    sampleIndex = (sampleIndex + delta + sampleCards.length) % sampleCards.length;
    renderSamples();
    Sound.next();
  }

  function buildMarquee() {
    const star = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 2.5c1.3 8.4 5.1 12.2 13.5 13.5C21.1 17.3 17.3 21.1 16 29.5 14.7 21.1 10.9 17.3 2.5 16 10.9 14.7 14.7 10.9 16 2.5Z"/></svg>';
    const groupHtml = '<div class="marquee-group">' + MARQUEE_WORDS.map(function (word) {
      return '<span class="marquee-item">' + esc(word) + star + '</span>';
    }).join('') + '</div>';
    marqueeTrack.innerHTML = groupHtml + groupHtml;
    if (gsap && !reduceMotion) {
      const loop = gsap.to(marqueeTrack, { xPercent: -50, duration: 38, ease: 'none', repeat: -1 });
      const marquee = $('.marquee');
      marquee.addEventListener('mouseenter', function () { loop.pause(); });
      marquee.addEventListener('mouseleave', function () { loop.resume(); });
    }
  }

  /* ------------------------------------------------------------------ Timer */
  function updateTimerUI() {
    const rem = Math.max(0, timer.remainingMs);
    timerDisplay.textContent = formatTime(rem);
    const fraction = timer.totalMs > 0 ? Math.min(1, Math.max(0, rem / timer.totalMs)) : 0;
    ringProgress.style.strokeDashoffset = String(RING * (1 - fraction));
    const low = !state.ready && !state.turnOver && timer.running && rem <= 10000 && rem > 0;
    timerCluster.classList.toggle('is-low', low);
    timerCluster.classList.toggle('is-ready', state.ready && !state.turnOver && !state.finished);

    let label = 'start';
    if (timer.running) label = 'go';
    else if (state.turnOver || rem <= 0) label = 'done';
    else if (!state.ready) label = 'paused';
    timerState.textContent = label;

    let aria = 'Start turn and timer';
    if (state.turnOver || rem <= 0) aria = 'Time is up';
    else if (timer.running) aria = 'Pause timer';
    else if (!state.ready) aria = 'Start or resume timer';
    timerToggle.setAttribute('aria-label', aria);
    timerToggle.setAttribute('aria-pressed', timer.running ? 'true' : 'false');
  }

  function setTimerDuration(ms) {
    window.cancelAnimationFrame(timer.raf);
    timer.totalMs = ms;
    timer.remainingMs = ms;
    timer.running = false;
    timer.lastTickSec = Math.ceil(ms / 1000);
    updateTimerUI();
  }

  function startTimer() {
    if (state.turnOver || state.finished) return;
    if (timer.remainingMs <= 0) timer.remainingMs = timer.totalMs;
    timer.running = true;
    timer.endAt = performance.now() + timer.remainingMs;
    timer.lastTickSec = Math.ceil(timer.remainingMs / 1000);
    window.cancelAnimationFrame(timer.raf);
    timer.raf = window.requestAnimationFrame(timerTick);
    updateTimerUI();
    updateCardControls();
  }

  function pauseTimer() {
    if (!timer.running) return;
    timer.remainingMs = Math.max(0, timer.endAt - performance.now());
    timer.running = false;
    window.cancelAnimationFrame(timer.raf);
    if (timer.remainingMs <= 0) {
      onTimeUp();
      return;
    }
    updateTimerUI();
    updateCardControls();
  }

  function timerTick() {
    if (!timer.running) return;
    timer.remainingMs = Math.max(0, timer.endAt - performance.now());
    const sec = Math.ceil(timer.remainingMs / 1000);
    if (timer.remainingMs <= 10000 && timer.remainingMs > 0 && sec !== timer.lastTickSec) {
      timer.lastTickSec = sec;
      Sound.tick();
    }
    updateTimerUI();
    if (timer.remainingMs <= 0) {
      timer.running = false;
      onTimeUp();
      return;
    }
    timer.raf = window.requestAnimationFrame(timerTick);
  }

  function resetTimer() {
    if (state.ready || state.turnOver || state.finished) return;
    window.cancelAnimationFrame(timer.raf);
    timer.running = false;
    timer.remainingMs = timer.totalMs;
    timer.lastTickSec = Math.ceil(timer.totalMs / 1000);
    updateTimerUI();
    updateCardControls();
    Sound.click();
    showToast('Timer reset');
  }

  function onTimeUp() {
    if (state.turnOver || state.finished) return;
    window.cancelAnimationFrame(timer.raf);
    timer.running = false;
    timer.remainingMs = 0;
    state.turnOver = true;
    updateTimerUI();
    updateCardControls();
    Sound.timeUp();
    showRoundModal('time');
  }

  /* ------------------------------------------------------------------ Card rendering */
  function updateTurnInfo() {
    const team = state.teams[state.currentTeam];
    if (!team) return;
    turnTeamName.textContent = team.name;
    turnDot.style.background = team.color;
    turnModeLabel.textContent = modeLabel();
    backTeamName.textContent = team.name + ' · ' + modeLabel();
    backHint.textContent = (state.settings && state.settings.mode === 'team')
      ? 'One guesser. The whole team explains. Press Space or tap the button to start the timer.'
      : 'One describer. Everyone else guesses. Press Space or tap the button to start the timer.';
  }

  function renderScoreboard() {
    scoreboard.innerHTML = state.teams.map(function (team, i) {
      return '<span class="score-chip' + (i === state.currentTeam ? ' is-current' : '') + '">' +
        '<span class="score-dot" style="background:' + team.color + '" aria-hidden="true"></span>' +
        '<span class="score-name">' + esc(team.name) + '</span>' +
        '<span class="score-pts">' + team.score + '</span>' +
        '</span>';
    }).join('');
  }

  function canBrowse() {
    return !state.ready && !state.revealing && !state.turnOver && !state.finished && !!state.deck.length;
  }

  function updateCardControls() {
    const browse = canBrowse();
    const card = getCard();
    const mark = browse && !!card && card.status === null;
    [prevBtn, prevBtnMobile, nextBtn, nextBtnMobile].forEach(function (btn) { btn.disabled = !browse; });
    skipBtn.disabled = !browse;
    tabooBtn.disabled = !mark;
    gotBtn.disabled = !mark;
    endTurnBtn.disabled = state.ready || state.revealing || state.turnOver || state.finished;
    timerReset.disabled = state.ready || state.revealing || state.turnOver || state.finished;
    timerToggle.disabled = state.revealing || state.turnOver || state.finished;
  }

  function renderCard() {
    const card = getCard();
    if (!card) return;
    cardWord.textContent = card.w;
    cardWord.className = 'card-word ' + wordSizeClass(card.w);
    forbiddenList.innerHTML = card.f.map(function (word) {
      return '<li><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8.5 8.5l7 7M15.5 8.5l-7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span>' + esc(word) + '</span></li>';
    }).join('');
    cardCount.textContent = 'Card ' + (state.index + 1) + ' of ' + state.deck.length;
    const used = card.status !== null;
    cardStatus.hidden = !used;
    cardStatus.classList.toggle('is-correct', card.status === 'correct');
    if (card.status === 'correct') {
      const owner = state.teams.find(function (team) { return team.id === card.teamId; });
      cardStatus.textContent = 'Scored by ' + (owner ? owner.name : 'a team');
    } else if (card.status === 'taboo') {
      cardStatus.textContent = 'Taboo — card lost';
    } else {
      cardStatus.textContent = '';
    }
    updateCardControls();
  }

  function showCardBack() {
    if (gsap) {
      gsap.killTweensOf([cardBack, cardFront]);
      gsap.set([cardBack, cardFront], { clearProps: 'all' });
    }
    tabooCard.classList.add('is-ready');
    tabooCard.classList.remove('is-revealed');
  }

  function animateCardChange(direction) {
    if (!gsap || reduceMotion) return;
    gsap.killTweensOf(cardFront);
    gsap.fromTo(cardFront, { x: direction * 46, rotate: direction * 1.1, opacity: 0.35 }, { x: 0, rotate: 0, opacity: 1, duration: 0.42, ease: 'power3.out', clearProps: 'transform,opacity', overwrite: 'auto' });
    const bits = cardFront.querySelectorAll('[data-reveal]');
    gsap.fromTo(bits, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.36, stagger: 0.045, delay: 0.05, ease: 'power2.out', clearProps: 'transform,opacity', overwrite: 'auto' });
  }

  function finishReveal() {
    state.revealing = false;
    if (gsap) gsap.set(cardBack, { clearProps: 'all' });
    updateCardControls();
  }

  function revealCard() {
    if (!state.ready) return;
    state.ready = false;
    state.revealing = true;
    if (gsap) {
      gsap.set(cardBack, { visibility: 'visible', opacity: 1, pointerEvents: 'none' });
      gsap.set(cardFront, { opacity: 0 });
    }
    tabooCard.classList.remove('is-ready');
    tabooCard.classList.add('is-revealed');
    updateTimerUI();
    updateCardControls();
    Sound.flip();
    startTimer();

    if (!gsap || reduceMotion) {
      finishReveal();
      return;
    }

    const tl = gsap.timeline({ onComplete: finishReveal });
    tl.to(cardBack, { rotateY: -78, opacity: 0, duration: 0.3, ease: 'power2.in' })
      .fromTo(cardFront, { rotateY: 70, y: 18, opacity: 0 }, { rotateY: 0, y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, '-=0.04')
      .fromTo(cardFront.querySelectorAll('[data-reveal]'), { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.38, stagger: 0.055, ease: 'power2.out' }, '-=0.42');
  }

  function toggleTimerOrStart() {
    if (state.finished || state.turnOver) return;
    if (state.ready) {
      revealCard();
      return;
    }
    if (state.revealing) return;
    if (timer.running) {
      pauseTimer();
      Sound.click();
    } else if (timer.remainingMs > 0) {
      startTimer();
      Sound.click();
    }
  }

  function goToCard(delta) {
    if (!canBrowse()) return;
    state.index = (state.index + delta + state.deck.length) % state.deck.length;
    renderCard();
    animateCardChange(delta);
    Sound.next();
  }

  /* ------------------------------------------------------------------ Feedback */
  function showToast(message) {
    if (!gameToast) return;
    window.clearTimeout(toastTimer);
    if (toastTween) toastTween.kill();
    gameToast.textContent = message;
    if (!gsap || reduceMotion) {
      gameToast.style.opacity = '1';
      gameToast.style.transform = 'translate(-50%, 0)';
      toastTimer = window.setTimeout(function () {
        gameToast.style.opacity = '0';
        gameToast.style.transform = 'translate(-50%, 10px)';
        gameToast.textContent = '';
      }, 1500);
      return;
    }
    toastTween = gsap.timeline()
      .fromTo(gameToast, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.26, ease: 'power2.out' })
      .to(gameToast, { y: 8, opacity: 0, duration: 0.3, delay: 1.3, ease: 'power2.in', onComplete: function () { gameToast.textContent = ''; } });
  }

  function floatPoint(text) {
    if (!gsap || reduceMotion) return;
    const rect = gotBtn.getBoundingClientRect();
    const pop = document.createElement('span');
    pop.className = 'point-pop';
    pop.textContent = text;
    pop.setAttribute('aria-hidden', 'true');
    pop.style.left = (rect.left + rect.width / 2) + 'px';
    pop.style.top = (rect.top - 6) + 'px';
    document.body.appendChild(pop);
    gsap.fromTo(pop, { xPercent: -50, y: 0, opacity: 0, scale: 0.7 }, {
      y: -54, opacity: 1, scale: 1.15, duration: 0.4, ease: 'back.out(1.8)',
      onComplete: function () {
        gsap.to(pop, { y: -96, opacity: 0, duration: 0.5, ease: 'power2.in', onComplete: function () { pop.remove(); } });
      }
    });
  }

  /* ------------------------------------------------------------------ Scoring + turns */
  function canActOnCard() {
    return canBrowse() && !anyOpenDialog() && getCard() && getCard().status === null;
  }

  function markCard(result) {
    if (!canActOnCard()) return;
    const card = getCard();
    const team = state.teams[state.currentTeam];
    if (!card || !team) return;

    card.status = result;
    card.teamId = result === 'correct' ? team.id : null;
    state.turnLog.push({ word: card.w, result: result });

    if (result === 'correct') {
      team.score += 1;
      state.turnPoints += 1;
      Sound.correct();
      floatPoint('+1');
      showToast(team.name + ' +1 · ' + card.w);
    } else {
      Sound.taboo();
      showToast('Taboo — ' + card.w + ' is lost');
    }
    renderScoreboard();

    const nextIdx = findNextOpen(state.index + 1);
    if (nextIdx === -1) {
      onDeckComplete();
      return;
    }
    state.index = nextIdx;
    renderCard();
    animateCardChange(1);
  }

  function onDeckComplete() {
    if (state.turnOver || state.finished) return;
    window.cancelAnimationFrame(timer.raf);
    timer.running = false;
    state.turnOver = true;
    updateTimerUI();
    updateCardControls();
    Sound.timeUp();
    showRoundModal('deck');
  }

  function endTurnEarly() {
    if (state.ready || state.revealing || state.turnOver || state.finished) return;
    pauseTimer();
    if (state.turnOver) return;
    state.turnOver = true;
    updateTimerUI();
    updateCardControls();
    showRoundModal(timer.remainingMs > 0 ? 'ended' : 'time');
  }

  function logIcon(result) {
    if (result === 'correct') {
      return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    }
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
  }

  function showRoundModal(reason) {
    state.roundReason = reason;
    const team = state.teams[state.currentTeam];
    const points = state.turnPoints;
    const remain = openCardsRemain();

    roundTeamLine.textContent = team.name + ' · ' + modeLabel();
    if (reason === 'time') {
      roundTitle.textContent = "Time's up!";
      roundSub.textContent = 'That is the end of the turn. Pass the device along and keep the scores coming.';
    } else if (reason === 'deck') {
      roundTitle.textContent = 'Deck cleared!';
      roundSub.textContent = 'Every card has been played. Here is how the last turn went.';
    } else {
      roundTitle.textContent = 'Turn ended';
      roundSub.textContent = 'Stopped a little early. You can still jump back in if you need to.';
    }
    roundPoints.textContent = points > 0 ? '+' + points : '0';
    roundPointsLabel.textContent = points === 1 ? 'point this turn' : 'points this turn';
    roundTotal.textContent = team.name + ' now has ' + team.score + ' ' + (team.score === 1 ? 'point' : 'points') + '.';

    if (!state.turnLog.length) {
      roundLog.innerHTML = '<span class="log-empty">No cards scored this turn.</span>';
    } else {
      roundLog.innerHTML = state.turnLog.map(function (entry) {
        const ok = entry.result === 'correct';
        return '<span class="log-chip ' + (ok ? 'is-ok' : 'is-bad') + '">' + logIcon(entry.result) + esc(entry.word) + '</span>';
      }).join('');
    }

    const canResume = reason === 'ended' && timer.remainingMs > 0;
    roundResume.hidden = !canResume;

    if (reason === 'deck' || !remain) {
      roundPrimary.textContent = 'See final scores';
      roundPrimary.dataset.action = 'summary';
      roundFinish.hidden = true;
    } else {
      const nextTeam = state.teams[(state.currentTeam + 1) % state.teams.length];
      roundPrimary.textContent = 'Pass to ' + nextTeam.name;
      roundPrimary.dataset.action = 'next';
      roundFinish.hidden = false;
      roundFinish.textContent = 'Final scores';
    }
    roundSecondaryRow.hidden = roundResume.hidden && roundFinish.hidden;
    openModal(roundDialog, roundPrimary);
  }

  function prepareTurn() {
    const nextOpen = findNextOpen(state.index);
    if (nextOpen === -1) {
      showSummary();
      return;
    }
    state.index = nextOpen;
    state.turnPoints = 0;
    state.turnLog = [];
    state.ready = true;
    state.revealing = false;
    state.turnOver = false;
    state.finished = false;
    state.roundReason = null;
    window.cancelAnimationFrame(timer.raf);
    timer.running = false;
    timer.remainingMs = timer.totalMs;
    timer.lastTickSec = Math.ceil(timer.totalMs / 1000);

    updateTurnInfo();
    renderScoreboard();
    renderCard();
    showCardBack();
    updateTimerUI();
    updateCardControls();

    if (gsap && !reduceMotion) {
      gsap.fromTo(deckWrap, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', clearProps: 'transform,opacity' });
    }
  }

  function nextTurn() {
    closeModal(roundDialog);
    state.currentTeam = (state.currentTeam + 1) % state.teams.length;
    prepareTurn();
    Sound.next();
  }

  /* ------------------------------------------------------------------ Summary */
  function joinNames(names) {
    if (names.length <= 1) return names[0] || '';
    if (names.length === 2) return names[0] + ' and ' + names[1];
    return names.slice(0, -1).join(', ') + ', and ' + names[names.length - 1];
  }

  function launchConfetti() {
    if (!gsap || reduceMotion || !confettiLayer) return;
    confettiLayer.innerHTML = '';
    const colors = ['#efba6a', '#f6ecd8', '#d94b50', '#74b78e', '#ffd99c'];
    const height = summaryDialog.querySelector('.modal-panel').clientHeight + 80;
    for (let i = 0; i < 34; i += 1) {
      const piece = document.createElement('i');
      piece.className = 'confetti-piece';
      piece.style.left = ((i * 37) % 100) + '%';
      piece.style.width = (i % 3 === 0 ? 6 : 8) + 'px';
      piece.style.height = (i % 4 === 0 ? 14 : 9) + 'px';
      piece.style.borderRadius = (i % 2 === 0 ? '2px' : '50%');
      piece.style.background = colors[i % colors.length];
      confettiLayer.appendChild(piece);
      gsap.fromTo(piece, { y: -30, x: 0, rotate: 0, opacity: 0 }, {
        y: height, x: ((i * 53) % 140) - 70, rotate: ((i * 97) % 720) - 360, opacity: 1,
        duration: 2 + ((i * 13) % 12) / 10, delay: (i % 7) * 0.07, ease: 'power1.in',
        onComplete: function () { piece.style.opacity = '0'; }
      });
    }
    window.setTimeout(function () { if (confettiLayer) confettiLayer.innerHTML = ''; }, 4200);
  }

  function showSummary() {
    window.cancelAnimationFrame(timer.raf);
    timer.running = false;
    state.turnOver = true;
    state.finished = true;
    updateTimerUI();
    updateCardControls();

    const sorted = state.teams.map(function (team, i) {
      return { id: team.id, name: team.name, color: team.color, score: team.score, order: i };
    }).sort(function (a, b) { return b.score - a.score || a.order - b.order; });
    const top = sorted[0].score;
    const winners = sorted.filter(function (team) { return team.score === top; });

    if (top === 0) {
      summaryTitle.textContent = 'A very polite tie.';
      summarySub.textContent = 'Nobody scored this time. Shuffle the deck and go again.';
    } else if (winners.length === 1) {
      summaryTitle.textContent = winners[0].name + ' takes it!';
      summarySub.textContent = 'First place with ' + top + ' ' + (top === 1 ? 'point' : 'points') + '.';
    } else {
      summaryTitle.textContent = "It's a tie!";
      summarySub.textContent = joinNames(winners.map(function (team) { return team.name; })) + ' share first place with ' + top + ' ' + (top === 1 ? 'point' : 'points') + '.';
    }

    summaryList.innerHTML = sorted.map(function (team) {
      const rank = 1 + sorted.filter(function (other) { return other.score > team.score; }).length;
      const winner = top > 0 && team.score === top;
      return '<li class="summary-row' + (winner ? ' is-winner' : '') + '">' +
        '<span class="summary-rank">' + rank + '</span>' +
        '<span class="summary-team"><span class="summary-dot" style="background:' + team.color + '" aria-hidden="true"></span><span>' + esc(team.name) + '</span></span>' +
        '<span class="summary-score">' + team.score + '<small>' + (team.score === 1 ? 'pt' : 'pts') + '</small></span>' +
        '</li>';
    }).join('');

    closeModal(roundDialog);
    openModal(summaryDialog, playAgainBtn);
    launchConfetti();
  }

  function playAgain() {
    const settings = state.settings;
    if (!settings) return;
    closeModal(summaryDialog);
    state.teams = settings.names.map(function (name, i) {
      return { id: i, name: name, color: TEAM_COLORS[i], score: 0 };
    });
    state.currentTeam = 0;
    state.deck = makeDeck();
    state.index = 0;
    state.turnPoints = 0;
    state.turnLog = [];
    state.ready = true;
    state.revealing = false;
    state.turnOver = false;
    state.finished = false;
    state.roundReason = null;
    window.cancelAnimationFrame(timer.raf);
    timer.running = false;
    timer.remainingMs = timer.totalMs;
    timer.lastTickSec = Math.ceil(timer.totalMs / 1000);
    if (gameView.hidden) showGameView();
    updateTurnInfo();
    renderScoreboard();
    renderCard();
    showCardBack();
    updateTimerUI();
    updateCardControls();
    if (gsap && !reduceMotion) {
      gsap.fromTo(deckWrap, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', clearProps: 'transform,opacity' });
    }
    Sound.click();
  }

  /* ------------------------------------------------------------------ Setup */
  function renderSetup() {
    modeChoices.forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.dataset.mode === setup.mode ? 'true' : 'false');
    });
    setupTimerValue.textContent = String(setup.duration);
    setupRange.value = String(setup.duration);
    const pct = ((setup.duration - 15) / (180 - 15)) * 100;
    setupRange.style.setProperty('--pct', pct.toFixed(2) + '%');
    presetBtns.forEach(function (btn) {
      const active = Number(btn.dataset.preset) === setup.duration;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    countBtns.forEach(function (btn) {
      const active = Number(btn.dataset.count) === setup.teamCount;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    teamFields.forEach(function (field, i) {
      field.hidden = i >= setup.teamCount;
      const input = $('input', field);
      if (input && document.activeElement !== input) input.value = setup.names[i] || '';
    });
    previewModeLine.textContent = setup.mode === 'team'
      ? 'Team Guess: one guesses, the team describes.'
      : 'Classic Taboo: one describes, the team guesses.';
    const first = (setup.names[0] || '').trim() || 'Team 1';
    setupStartLabel.textContent = 'Start with ' + first;
  }

  function openSetup(mode) {
    if (mode === 'classic' || mode === 'team') setup.mode = mode;
    renderSetup();
    const selected = modeChoices.find(function (btn) { return btn.dataset.mode === setup.mode; });
    openModal(setupDialog, selected || setupClose);
  }

  function setSetupDuration(seconds) {
    setup.duration = Math.min(180, Math.max(15, Math.round(seconds / 5) * 5));
    renderSetup();
  }

  function startGame() {
    teamInputs.forEach(function (input) {
      const i = Number(input.dataset.team);
      setup.names[i] = input.value.trim() || 'Team ' + (i + 1);
    });
    const names = setup.names.slice(0, setup.teamCount);
    state.settings = {
      mode: setup.mode,
      duration: setup.duration,
      teamCount: setup.teamCount,
      names: names.slice()
    };
    state.teams = names.map(function (name, i) {
      return { id: i, name: name, color: TEAM_COLORS[i], score: 0 };
    });
    state.currentTeam = 0;
    state.deck = makeDeck();
    state.index = 0;
    state.turnPoints = 0;
    state.turnLog = [];
    state.ready = true;
    state.revealing = false;
    state.turnOver = false;
    state.finished = false;
    state.roundReason = null;

    window.cancelAnimationFrame(timer.raf);
    timer.totalMs = setup.duration * 1000;
    timer.remainingMs = timer.totalMs;
    timer.running = false;
    timer.lastTickSec = setup.duration;

    closeModal(setupDialog);
    showGameView();
    updateTurnInfo();
    renderScoreboard();
    renderCard();
    showCardBack();
    updateTimerUI();
    updateCardControls();

    if (gsap && !reduceMotion) {
      gsap.fromTo('.game-hud', { y: -14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', clearProps: 'transform,opacity' });
      gsap.fromTo(deckWrap, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, delay: 0.08, ease: 'power3.out', clearProps: 'transform,opacity' });
      gsap.fromTo('.game-actions', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, delay: 0.16, ease: 'power3.out', clearProps: 'transform,opacity' });
    }
    Sound.click();
  }

  /* ------------------------------------------------------------------ View switching */
  function showGameView() {
    homeScrollY = window.scrollY || window.pageYOffset || 0;
    homeView.hidden = true;
    gameView.hidden = false;
    body.dataset.view = 'game';
    state.view = 'game';
    if (homeView.contains(document.activeElement)) brandBtn.focus({ preventScroll: true });
    syncBodyLock();
    gameView.scrollTop = 0;
  }

  function exitToHome() {
    window.cancelAnimationFrame(timer.raf);
    timer.running = false;
    state.finished = true;
    state.revealing = false;
    Array.from(document.querySelectorAll('dialog[open]')).forEach(function (dialog) { dialog.close(); });
    if (gameToast) {
      if (toastTween) toastTween.kill();
      gameToast.textContent = '';
      gameToast.style.opacity = '0';
    }
    gameView.hidden = true;
    homeView.hidden = false;
    body.dataset.view = 'home';
    state.view = 'home';
    syncBodyLock();
    const previousBehavior = html.style.scrollBehavior;
    html.style.scrollBehavior = 'auto';
    window.scrollTo(0, homeScrollY || 0);
    html.style.scrollBehavior = previousBehavior;
    window.requestAnimationFrame(function () {
      if (ScrollTrigger) ScrollTrigger.refresh();
    });
  }

  function openHow() {
    if (state.view === 'game' && timer.running) pauseTimer();
    openModal(howDialog, howClose);
  }

  /* ------------------------------------------------------------------ Modal wiring */
  setupClose.addEventListener('click', function () { closeModal(setupDialog); });
  howClose.addEventListener('click', function () { closeModal(howDialog); });
  [setupDialog, howDialog, quitDialog].forEach(function (dialog) {
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) closeModal(dialog);
    });
  });
  [roundDialog, summaryDialog].forEach(function (dialog) {
    dialog.addEventListener('cancel', function (event) { event.preventDefault(); });
  });
  $$('dialog.modal').forEach(function (dialog) {
    dialog.addEventListener('close', syncBodyLock);
  });

  setupForm.addEventListener('submit', function (event) {
    event.preventDefault();
    startGame();
  });

  modeChoices.forEach(function (btn) {
    btn.addEventListener('click', function () {
      setup.mode = btn.dataset.mode === 'team' ? 'team' : 'classic';
      renderSetup();
      Sound.click();
    });
  });
  presetBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      setup.duration = Number(btn.dataset.preset);
      renderSetup();
      Sound.click();
    });
  });
  countBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      setup.teamCount = Number(btn.dataset.count);
      renderSetup();
      Sound.click();
    });
  });
  timerMinus.addEventListener('click', function () { setSetupDuration(setup.duration - 5); Sound.click(); });
  timerPlus.addEventListener('click', function () { setSetupDuration(setup.duration + 5); Sound.click(); });
  setupRange.addEventListener('input', function () { setSetupDuration(Number(setupRange.value)); });
  teamInputs.forEach(function (input) {
    input.addEventListener('input', function () {
      const i = Number(input.dataset.team);
      setup.names[i] = input.value;
      const first = (setup.names[0] || '').trim() || 'Team 1';
      setupStartLabel.textContent = 'Start with ' + first;
    });
  });

  roundPrimary.addEventListener('click', function () {
    if (roundPrimary.dataset.action === 'summary') {
      showSummary();
    } else {
      nextTurn();
    }
  });
  roundResume.addEventListener('click', function () {
    if (state.roundReason !== 'ended' || timer.remainingMs <= 0) return;
    closeModal(roundDialog);
    state.turnOver = false;
    startTimer();
    Sound.click();
  });
  roundFinish.addEventListener('click', function () {
    showSummary();
  });

  playAgainBtn.addEventListener('click', playAgain);
  changeSetupBtn.addEventListener('click', function () {
    const mode = state.settings ? state.settings.mode : setup.mode;
    closeModal(summaryDialog);
    exitToHome();
    openSetup(mode);
  });
  summaryHomeBtn.addEventListener('click', function () {
    closeModal(summaryDialog);
    exitToHome();
  });

  quitKeep.addEventListener('click', function () { closeModal(quitDialog); });
  quitLeave.addEventListener('click', function () {
    closeModal(quitDialog);
    exitToHome();
  });

  /* ------------------------------------------------------------------ Global controls */
  brandBtn.addEventListener('click', function () {
    if (body.dataset.view !== 'game') {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      return;
    }
    if (summaryDialog.open) {
      closeModal(summaryDialog);
      exitToHome();
      return;
    }
    if (roundDialog.open || howDialog.open || quitDialog.open) return;
    openModal(quitDialog, quitKeep);
  });
  howBtn.addEventListener('click', openHow);
  document.addEventListener('click', function (event) {
    const opener = event.target.closest('[data-open-setup]');
    if (opener) {
      Sound.unlock();
      openSetup(opener.dataset.openSetup);
      return;
    }
    const howOpener = event.target.closest('[data-open-how]');
    if (howOpener) {
      Sound.unlock();
      openHow();
    }
  });

  soundBtn.addEventListener('click', function () {
    Sound.toggle();
    updateSoundUI();
    if (Sound.isEnabled()) Sound.click();
  });

  function updateSoundUI() {
    const on = Sound.isEnabled();
    body.classList.toggle('is-muted', !on);
    soundBtn.setAttribute('aria-label', on ? 'Mute sound' : 'Unmute sound');
    soundBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    soundBtn.title = on ? 'Mute sound' : 'Unmute sound';
  }

  function updateFsUI() {
    const full = !!document.fullscreenElement;
    body.classList.toggle('is-fullscreen', full);
    fsBtn.setAttribute('aria-label', full ? 'Exit fullscreen' : 'Enter fullscreen');
    fsBtn.title = full ? 'Exit fullscreen' : 'Enter fullscreen';
  }

  fsBtn.addEventListener('click', function () {
    try {
      if (!document.fullscreenElement) {
        if (document.documentElement.requestFullscreen) {
          const result = document.documentElement.requestFullscreen();
          if (result && result.catch) result.catch(function () {});
        }
      } else if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    } catch (err) {}
  });
  document.addEventListener('fullscreenchange', updateFsUI);
  if (!document.documentElement.requestFullscreen) fsBtn.hidden = true;

  samplePrev.addEventListener('click', function () { moveSample(-1); });
  sampleNext.addEventListener('click', function () { moveSample(1); });
  sampleDots.addEventListener('click', function (event) {
    const dot = event.target.closest('[data-dot]');
    if (!dot) return;
    sampleIndex = Number(dot.dataset.dot);
    renderSamples();
    Sound.next();
  });

  timerToggle.addEventListener('click', toggleTimerOrStart);
  timerReset.addEventListener('click', resetTimer);
  startTurnBtn.addEventListener('click', toggleTimerOrStart);
  endTurnBtn.addEventListener('click', endTurnEarly);
  prevBtn.addEventListener('click', function () { goToCard(-1); });
  nextBtn.addEventListener('click', function () { goToCard(1); });
  prevBtnMobile.addEventListener('click', function () { goToCard(-1); });
  nextBtnMobile.addEventListener('click', function () { goToCard(1); });
  skipBtn.addEventListener('click', function () { goToCard(1); });
  tabooBtn.addEventListener('click', function () { markCard('taboo'); });
  gotBtn.addEventListener('click', function () { markCard('correct'); });

  /* ------------------------------------------------------------------ Keyboard */
  document.addEventListener('keydown', function (event) {
    const tag = (event.target && event.target.tagName ? event.target.tagName : '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || (event.target && event.target.isContentEditable)) return;
    if (anyOpenDialog()) return;
    if (body.dataset.view !== 'game' || state.finished || state.turnOver) return;
    if (event.ctrlKey || event.metaKey || event.altKey) return;

    if (event.code === 'Space') {
      event.preventDefault();
      if (!event.repeat) toggleTimerOrStart();
      return;
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      if (!event.repeat) goToCard(-1);
      return;
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      if (!event.repeat) goToCard(1);
      return;
    }
    if (event.repeat) return;
    const key = event.key.toLowerCase();
    if (key === 'g') {
      event.preventDefault();
      markCard('correct');
    } else if (key === 't') {
      event.preventDefault();
      markCard('taboo');
    } else if (key === 's') {
      event.preventDefault();
      goToCard(1);
    }
  });

  document.addEventListener('visibilitychange', function () {
    if (!document.hidden && timer.running) {
      window.cancelAnimationFrame(timer.raf);
      timerTick();
    }
  });

  document.addEventListener('pointerdown', function () { Sound.unlock(); }, { passive: true });

  /* ------------------------------------------------------------------ Snow */
  function initSnow() {
    const canvas = $('#snowCanvas');
    if (!canvas || reduceMotion) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let width = 0;
    let height = 0;
    let flakes = [];
    let raf = 0;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(95, Math.max(36, Math.round(width / 18)));
      flakes = [];
      for (let i = 0; i < count; i += 1) {
        flakes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 2 + 0.6,
          speed: Math.random() * 0.34 + 0.14,
          drift: Math.random() * 0.5 - 0.25,
          phase: Math.random() * Math.PI * 2
        });
      }
    }

    function draw(now) {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#f6ecd8';
      for (let i = 0; i < flakes.length; i += 1) {
        const f = flakes[i];
        f.y += f.speed;
        f.x += Math.sin(now * 0.0006 + f.phase) * 0.22 + f.drift * 0.12;
        if (f.y > height + 8) { f.y = -8; f.x = Math.random() * width; }
        if (f.x < -12) f.x = width + 12;
        if (f.x > width + 12) f.x = -12;
        ctx.globalAlpha = 0.26 + (f.r / 2.8) * 0.48;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = window.requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });
    raf = window.requestAnimationFrame(draw);
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        window.cancelAnimationFrame(raf);
      } else {
        window.cancelAnimationFrame(raf);
        raf = window.requestAnimationFrame(draw);
      }
    });
  }

  /* ------------------------------------------------------------------ Scroll storytelling */
  function initScrollEffects() {
    if (!gsap || !ScrollTrigger) return;

    const raw = scrubText.getAttribute('data-text') || scrubText.textContent || '';
    scrubText.textContent = '';
    scrubText.setAttribute('aria-label', raw);
    raw.trim().split(/\s+/).forEach(function (word, i) {
      if (i > 0) scrubText.appendChild(document.createTextNode(' '));
      const span = document.createElement('span');
      span.className = 'scrub-word';
      span.setAttribute('aria-hidden', 'true');
      span.textContent = word;
      scrubText.appendChild(span);
    });

    if (reduceMotion) return;

    gsap.set('.scrub-word', { opacity: 0.12 });
    gsap.to('.scrub-word', {
      opacity: 1,
      ease: 'none',
      stagger: 0.12,
      scrollTrigger: {
        trigger: scrubText,
        start: 'top 80%',
        end: 'bottom 55%',
        scrub: 0.5,
        invalidateOnRefresh: true
      }
    });

    $$('[data-media]').forEach(function (frame) {
      const shade = $('.media-shade', frame);
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: frame,
          start: 'top 94%',
          end: 'bottom 6%',
          scrub: 0.5,
          invalidateOnRefresh: true
        }
      });
      tl.fromTo(frame, { scale: 0.8, opacity: 1 }, { scale: 1, ease: 'power1.out', duration: 0.46 })
        .fromTo(shade, { opacity: 0.35 }, { opacity: 0.72, ease: 'none', duration: 0.25 }, 0.18)
        .to(shade, { opacity: 1, ease: 'power1.in', duration: 0.24 }, 0.72)
        .to(frame, { opacity: 0.2, ease: 'power1.in', duration: 0.28 }, 0.72);
    });

    window.requestAnimationFrame(function () { ScrollTrigger.refresh(); });
  }

  /* ------------------------------------------------------------------ Init */
  function init() {
    if (gsap) gsap.defaults({ overwrite: 'auto' });
    buildSamples();
    buildMarquee();
    initSnow();
    initScrollEffects();
    updateSoundUI();
    updateFsUI();
    ringProgress.style.strokeDasharray = String(RING);
    ringProgress.style.strokeDashoffset = '0';
    updateTimerUI();
    syncBodyLock();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        if (ScrollTrigger) ScrollTrigger.refresh();
      }).catch(function () {});
    }
    window.addEventListener('load', function () {
      if (ScrollTrigger) ScrollTrigger.refresh();
    });
  }

  init();
})();
