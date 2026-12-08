/* ==========================================================================
   БІЛІМ ВОКЗАЛЫ — Vanilla JavaScript Game Engine (Offline HTML5 + Web Audio)
   ========================================================================== */
(function () {
  'use strict';

  /* -------------------- ӘДЕПКІ ДЕРЕКТЕР -------------------- */
  const STORAGE_KEY_SETTINGS = 'bilim_vokzaly_settings_v1';
  const STORAGE_KEY_QUESTIONS = 'bilim_vokzaly_questions_v1';

  const WAGON_ASSETS = [
    'assets/wagon_01.png',
    'assets/wagon_02.png',
    'assets/wagon_03.png',
    'assets/wagon_04.png',
    'assets/wagon_05.png',
    'assets/wagon_06.png'
  ];

  const ASSET_PATHS = {
    velosha: 'assets/velosha.png',
    veloshaHappy: 'assets/velosha_happy.png',
    veloshaThinking: 'assets/velosha_thinking.png',
    star: 'assets/star.png'
  };

  const PRAISE_WORDS = [
    'Жарайсың!',
    'Керемет!',
    'Өте жақсы!',
    'Тамаша!',
    'Сен тапқырсың!',
    'Дұрыс жауап!'
  ];

  const ENCOURAGE_WORDS = [
    'Тағы бір рет ойланып көр!',
    'Сенің қолыңнан келеді!',
    'Асықпай, қайта таңда!'
  ];

  const DEFAULT_MAIN_QUESTIONS = [
    {
      id: 'main_1',
      group: 'main',
      topic: 'ДЫБЫСТАР ӘЛЕМІ',
      question: 'Дыбыстар нешеге бөлінеді?',
      options: ['Екіге', 'Үшке', 'Төртке'],
      correctIndex: 0,
      feedback: 'Жарайсың! Дыбыстар дауысты және дауыссыз болып бөлінеді.',
      type: 'text'
    },
    {
      id: 'main_2',
      group: 'main',
      topic: 'ТҮСТЕР ҚҰПИЯСЫ',
      question: 'Дауысты дыбыстарды қандай түспен белгілейміз?',
      options: ['Көк', 'Қызыл', 'Жасыл'],
      correctIndex: 1,
      feedback: 'Дұрыс! Дауысты дыбыстар қызыл түспен белгіленеді.',
      type: 'color'
    },
    {
      id: 'main_3',
      group: 'main',
      topic: 'ДАУЫССЫЗ ДЫБЫСТАР',
      question: 'Дауыссыз дыбыстарды қандай түспен белгілейміз?',
      options: ['Жасыл', 'Сары', 'Көк'],
      correctIndex: 2,
      feedback: 'Керемет! Дауыссыз дыбыстар көк түспен белгіленеді.',
      type: 'color'
    },
    {
      id: 'main_4',
      group: 'main',
      topic: 'ӨТКЕН ӘРІП',
      question: 'Өткен сабақта қандай әріппен таныстық?',
      options: ['Чч', 'Щщ', 'Шш'],
      correctIndex: 1,
      feedback: 'Тамаша! Өткен сабақта Щщ әрпімен таныстық.',
      type: 'text'
    },
    {
      id: 'main_5',
      group: 'main',
      topic: 'БУЫНДАРДЫ САНА',
      question: '«Ащы» сөзінде неше буын бар?',
      options: ['1 буын', '2 буын', '3 буын'],
      correctIndex: 1,
      feedback: 'Жарайсың! «Ащы» сөзінде екі буын бар: а-щы.',
      type: 'syllable',
      showcaseWord: 'Ащы',
      syllableBreakdown: 'а-щы'
    },
    {
      id: 'main_6',
      group: 'main',
      topic: 'ӘРІП ПЕН ДЫБЫС',
      question: 'Дыбысты не істейміз?',
      options: ['Көреміз, жазамыз', 'Естиміз, айтамыз', 'Сызамыз, бояймыз'],
      correctIndex: 1,
      feedback: 'Өте жақсы! Дыбысты естиміз және айтамыз. Әріпті көреміз және жазамыз.',
      type: 'text'
    }
  ];

  const DEFAULT_EXTRA_QUESTIONS = [
    {
      id: 'extra_1',
      group: 'extra',
      topic: 'ҚОСЫМША 1',
      question: 'Щ қандай дыбыс?',
      options: ['Дауысты', 'Қатаң дауыссыз', 'Ұяң дауыссыз'],
      correctIndex: 1,
      feedback: 'Дұрыс! Щ — қатаң дауыссыз дыбыс.',
      type: 'text'
    },
    {
      id: 'extra_2',
      group: 'extra',
      topic: 'ҚОСЫМША 2',
      question: '«Тұщы» сөзінің бірінші дыбысы қандай?',
      options: ['Т', 'Щ', 'Ұ'],
      correctIndex: 0,
      feedback: 'Жарайсың! «Тұщы» сөзі Т дыбысынан басталады.',
      type: 'text'
    },
    {
      id: 'extra_3',
      group: 'extra',
      topic: 'ҚОСЫМША 3',
      question: 'Қай әріп дауысты дыбысты білдіреді?',
      options: ['А', 'М', 'Т'],
      correctIndex: 0,
      feedback: 'Керемет! А — дауысты дыбыс.',
      type: 'text'
    },
    {
      id: 'extra_4',
      group: 'extra',
      topic: 'ҚОСЫМША 4',
      question: 'Қай әріп дауыссыз дыбысты білдіреді?',
      options: ['О', 'С', 'Ұ'],
      correctIndex: 1,
      feedback: 'Өте жақсы! С — дауыссыз дыбыс.',
      type: 'text'
    },
    {
      id: 'extra_5',
      group: 'extra',
      topic: 'ҚОСЫМША 5',
      question: '«Алма» сөзінде неше буын бар?',
      options: ['3', '1', '2'],
      correctIndex: 2,
      feedback: 'Тамаша! «Алма» сөзінде екі буын бар: ал-ма.',
      type: 'syllable',
      showcaseWord: 'Алма',
      syllableBreakdown: 'ал-ма'
    },
    {
      id: 'extra_6',
      group: 'extra',
      topic: 'ҚОСЫМША 6',
      question: 'Қай сөзде Щ әрпі бар?',
      options: ['Ащы', 'Алма', 'Отан'],
      correctIndex: 0,
      feedback: 'Сен тапқырсың! «Ащы» сөзінде Щ әрпі бар.',
      type: 'text'
    }
  ];

  const DEFAULT_SETTINGS = {
    timerSeconds: 180,
    wagonCount: 6,
    questionMode: 'main', // 'main' | 'extra' | 'random'
    soundEnabled: true,
    animationsEnabled: true,
    showRevealHelper: false
  };

  /* -------------------- WEB AUDIO СИНТЕЗАТОР -------------------- */
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.enabled = true;
    }

    ensureContext() {
      if (!this.enabled) return null;
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
        }
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    tone(freq, startOffset, duration, type = 'sine', peakGain = 0.14) {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime + startOffset;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(peakGain, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.03);
    }

    click() {
      this.tone(540, 0, 0.07, 'triangle', 0.1);
      this.tone(720, 0.025, 0.06, 'sine', 0.07);
    }

    wagonSelect() {
      this.tone(440, 0, 0.11, 'sine', 0.12);
      this.tone(554.37, 0.06, 0.12, 'sine', 0.12);
      this.tone(659.25, 0.12, 0.18, 'triangle', 0.11);
    }

    clockChime() {
      this.tone(659.25, 0, 0.45, 'sine', 0.14);
      this.tone(523.25, 0.24, 0.55, 'sine', 0.14);
      this.tone(1046.5, 0.24, 0.35, 'triangle', 0.05);
    }

    whistle() {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const playPipe = (f1, f2, delay, dur) => {
        const now = ctx.currentTime + delay;
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gain = ctx.createGain();
        osc1.type = 'triangle';
        osc2.type = 'sine';
        osc1.frequency.setValueAtTime(f1, now);
        osc2.frequency.setValueAtTime(f2, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.11, now + 0.04);
        gain.gain.setValueAtTime(0.1, now + dur - 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(ctx.destination);
        osc1.start(now);
        osc2.start(now);
        osc1.stop(now + dur + 0.03);
        osc2.stop(now + dur + 0.03);
      };
      playPipe(587.33, 739.99, 0.0, 0.26);
      playPipe(587.33, 739.99, 0.32, 0.42);
    }

    correct() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => {
        this.tone(n, i * 0.08, 0.28, 'triangle', 0.13);
        this.tone(n * 2, i * 0.08 + 0.02, 0.18, 'sine', 0.04);
      });
    }

    wrong() {
      // Жұмсақ, балаларға қорқынышты емес дыбыс
      this.tone(392, 0, 0.16, 'sine', 0.09);
      this.tone(349.23, 0.13, 0.22, 'sine', 0.08);
    }

    couple() {
      this.tone(220, 0, 0.09, 'triangle', 0.14);
      this.tone(330, 0.06, 0.11, 'triangle', 0.11);
      this.tone(880, 0.12, 0.26, 'sine', 0.1);
    }

    trainMove() {
      const ctx = this.ensureContext();
      if (!ctx) return;
      for (let i = 0; i < 8; i++) {
        const delay = i * 0.34;
        this.tone(135, delay, 0.09, 'triangle', 0.08);
        this.tone(165, delay + 0.15, 0.08, 'triangle', 0.06);
      }
    }

    victory() {
      const melody = [
        [523.25, 0.0, 0.18],
        [659.25, 0.16, 0.18],
        [783.99, 0.32, 0.18],
        [1046.5, 0.48, 0.38],
        [783.99, 0.78, 0.16],
        [1046.5, 0.94, 0.65]
      ];
      melody.forEach(([f, t, d]) => {
        this.tone(f, t, d, 'triangle', 0.13);
        this.tone(f * 0.5, t, d, 'sine', 0.07);
      });
    }
  }

  /* -------------------- КОНФЕТТИ ҚОЗҒАЛТҚЫШЫ -------------------- */
  class ConfettiEngine {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.particles = [];
      this.rafId = null;
      this.resize();
      window.addEventListener('resize', () => this.resize());
    }

    resize() {
      this.canvas.width = window.innerWidth;
      this.canvas.height = window.innerHeight;
    }

    launch(count = 130) {
      this.stop();
      const colors = ['#FFCF5A', '#3284D6', '#72BF86', '#FF9B54', '#EC6FA1', '#8E5BC8'];
      this.particles = [];
      for (let i = 0; i < count; i++) {
        this.particles.push({
          x: Math.random() * this.canvas.width,
          y: -20 - Math.random() * this.canvas.height * 0.55,
          w: 9 + Math.random() * 8,
          h: 6 + Math.random() * 7,
          color: colors[i % colors.length],
          vx: (Math.random() - 0.5) * 3.4,
          vy: 2.2 + Math.random() * 4.2,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.18
        });
      }
      const tick = () => {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        let alive = 0;
        for (const p of this.particles) {
          p.x += p.vx;
          p.y += p.vy;
          p.rot += p.vrot;
          if (p.y < this.canvas.height + 40) {
            alive++;
            this.ctx.save();
            this.ctx.translate(p.x, p.y);
            this.ctx.rotate(p.rot);
            this.ctx.fillStyle = p.color;
            this.ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
            this.ctx.restore();
          }
        }
        if (alive > 0) {
          this.rafId = requestAnimationFrame(tick);
        } else {
          this.stop();
        }
      };
      this.rafId = requestAnimationFrame(tick);
    }

    stop() {
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
  }

  /* -------------------- ОЙЫН КҮЙІ -------------------- */
  const sound = new SoundEngine();
  let confetti = null;

  let settings = loadSettings();
  let questionBank = loadQuestionBank();

  const state = {
    currentScreen: 'start', // 'start' | 'game'
    wagons: [],             // { slotIndex, displayNumber, imageSrc, question, solved, wrongAttempts }
    coupledOrder: [],       // slotIndex ретімен тіркелген вагондар
    stars: 0,
    totalWrong: 0,
    resultsLog: [],         // { wagonNum, topic, status, attempts, timeStr }
    activeWagonIdx: null,   // Модалда ашылған вагон индексі
    shuffledOptions: [],    // { text, origIndex }
    taskSolvedInModal: false,
    isAnimating: false,
    isDeparting: false,
    autoCloseTimer: null,
    timerInterval: null,
    remainingSeconds: 0,
    timeExpiredNotified: false,
    toastTimer: null
  };

  /* -------------------- DOM ЭЛЕМЕНТТЕРІ -------------------- */
  const el = {
    app: document.getElementById('app'),
    ambientSparkles: document.getElementById('ambientSparkles'),
    confettiCanvas: document.getElementById('confettiCanvas'),
    fxLayer: document.getElementById('fxLayer'),
    startScreen: document.getElementById('startScreen'),
    gameScreen: document.getElementById('gameScreen'),
    startGameBtn: document.getElementById('startGameBtn'),
    startTeacherBtn: document.getElementById('startTeacherBtn'),
    startSoundBtn: document.getElementById('startSoundBtn'),
    startFullscreenBtn: document.getElementById('startFullscreenBtn'),
    hudHomeBtn: document.getElementById('hudHomeBtn'),
    wagonCounter: document.getElementById('wagonCounter'),
    starCounter: document.getElementById('starCounter'),
    timerPill: document.getElementById('timerPill'),
    timerDisplay: document.getElementById('timerDisplay'),
    gameTeacherBtn: document.getElementById('gameTeacherBtn'),
    gameSoundBtn: document.getElementById('gameSoundBtn'),
    gameFullscreenBtn: document.getElementById('gameFullscreenBtn'),
    timeUpBanner: document.getElementById('timeUpBanner'),
    dismissTimeUpBtn: document.getElementById('dismissTimeUpBtn'),
    gameToast: document.getElementById('gameToast'),
    wagonGrid: document.getElementById('wagonGrid'),
    trainAssembly: document.getElementById('trainAssembly'),
    coupledWagonsRow: document.getElementById('coupledWagonsRow'),
    trainLocoUnit: document.getElementById('trainLocoUnit'),
    taskModal: document.getElementById('taskModal'),
    taskWagonNum: document.getElementById('taskWagonNum'),
    taskWagonTopic: document.getElementById('taskWagonTopic'),
    teacherRevealBtn: document.getElementById('teacherRevealBtn'),
    closeTaskBtn: document.getElementById('closeTaskBtn'),
    veloshaFeedbackBubble: document.getElementById('veloshaFeedbackBubble'),
    veloshaFeedbackText: document.getElementById('veloshaFeedbackText'),
    taskVeloshaImg: document.getElementById('taskVeloshaImg'),
    taskQuestionText: document.getElementById('taskQuestionText'),
    taskWordShowcase: document.getElementById('taskWordShowcase'),
    taskWordMain: document.getElementById('taskWordMain'),
    taskSyllableReveal: document.getElementById('taskSyllableReveal'),
    taskOptionsContainer: document.getElementById('taskOptionsContainer'),
    taskContinueRow: document.getElementById('taskContinueRow'),
    taskContinueBtn: document.getElementById('taskContinueBtn'),
    victoryModal: document.getElementById('victoryModal'),
    victoryCountText: document.getElementById('victoryCountText'),
    readyNewLessonBtn: document.getElementById('readyNewLessonBtn'),
    playAgainBtn: document.getElementById('playAgainBtn'),
    victoryHomeBtn: document.getElementById('victoryHomeBtn'),
    nextLessonModal: document.getElementById('nextLessonModal'),
    nlReplayBtn: document.getElementById('nlReplayBtn'),
    nlHomeBtn: document.getElementById('nlHomeBtn'),
    teacherModal: document.getElementById('teacherModal'),
    closeTeacherBtn: document.getElementById('closeTeacherBtn'),
    timerModeGroup: document.getElementById('timerModeGroup'),
    wagonCountGroup: document.getElementById('wagonCountGroup'),
    questionModeGroup: document.getElementById('questionModeGroup'),
    toggleSound: document.getElementById('toggleSound'),
    toggleAnimations: document.getElementById('toggleAnimations'),
    toggleRevealHelper: document.getElementById('toggleRevealHelper'),
    applyRestartBtn: document.getElementById('applyRestartBtn'),
    resetDefaultsBtn: document.getElementById('resetDefaultsBtn'),
    questionSelect: document.getElementById('questionSelect'),
    editTopic: document.getElementById('editTopic'),
    editQuestion: document.getElementById('editQuestion'),
    editOpt0: document.getElementById('editOpt0'),
    editOpt1: document.getElementById('editOpt1'),
    editOpt2: document.getElementById('editOpt2'),
    editFeedback: document.getElementById('editFeedback'),
    saveQuestionBtn: document.getElementById('saveQuestionBtn'),
    resetQuestionsBtn: document.getElementById('resetQuestionsBtn'),
    editorSaveStatus: document.getElementById('editorSaveStatus'),
    resCollected: document.getElementById('resCollected'),
    resWrong: document.getElementById('resWrong'),
    resStars: document.getElementById('resStars'),
    resultsTableBody: document.getElementById('resultsTableBody'),
    exportCsvBtn: document.getElementById('exportCsvBtn'),
    clearResultsBtn: document.getElementById('clearResultsBtn')
  };

  /* -------------------- LOCALSTORAGE КӨМЕКШІЛЕРІ -------------------- */
  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadSettings() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_SETTINGS);
      if (raw) {
        return Object.assign({}, DEFAULT_SETTINGS, JSON.parse(raw));
      }
    } catch (e) {}
    return Object.assign({}, DEFAULT_SETTINGS);
  }

  function saveSettings() {
    try {
      localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(settings));
    } catch (e) {}
  }

  function loadQuestionBank() {
    const defaults = {
      main: deepClone(DEFAULT_MAIN_QUESTIONS),
      extra: deepClone(DEFAULT_EXTRA_QUESTIONS)
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY_QUESTIONS);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.main) && parsed.main.length === 6 &&
            Array.isArray(parsed.extra) && parsed.extra.length === 6) {
          return parsed;
        }
      }
    } catch (e) {}
    return defaults;
  }

  function saveQuestionBank() {
    try {
      localStorage.setItem(STORAGE_KEY_QUESTIONS, JSON.stringify(questionBank));
    } catch (e) {}
  }

  /* -------------------- КӨМЕКШІ ФУНКЦИЯЛАР -------------------- */
  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function randomItem(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  }

  function currentClockStr() {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}:${String(d.getSeconds()).padStart(2, '0')}`;
  }

  function showToast(msg, duration = 2200) {
    clearTimeout(state.toastTimer);
    el.gameToast.textContent = msg;
    el.gameToast.classList.remove('hidden');
    state.toastTimer = setTimeout(() => {
      el.gameToast.classList.add('hidden');
    }, duration);
  }

  function getColorSwatchClass(text) {
    const t = text.trim().toLowerCase();
    if (t.includes('қызыл')) return 'swatch-red';
    if (t.includes('көк')) return 'swatch-blue';
    if (t.includes('жасыл')) return 'swatch-green';
    if (t.includes('сары')) return 'swatch-yellow';
    return null;
  }

  /* -------------------- СИҚЫРЛЫ ЖАРҚЫРАУ ЖӘНЕ ЖҰЛДЫЗДАР -------------------- */
  function buildAmbientSparkles() {
    el.ambientSparkles.innerHTML = '';
    const positions = [
      [12, 16], [28, 12], [44, 18], [66, 14], [82, 20],
      [18, 34], [52, 28], [76, 32], [90, 26], [36, 40]
    ];
    positions.forEach(([left, top], i) => {
      const dot = document.createElement('span');
      dot.className = 'ambient-dot';
      dot.style.left = left + '%';
      dot.style.top = top + '%';
      dot.style.animationDelay = (i * 0.65) + 's';
      el.ambientSparkles.appendChild(dot);
    });
  }

  function spawnStarBurst(clientX, clientY, count = 10) {
    if (!settings.animationsEnabled) return;
    for (let i = 0; i < count; i++) {
      const img = document.createElement('img');
      img.src = ASSET_PATHS.star;
      img.className = 'burst-star';
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
      const dist = 60 + Math.random() * 110;
      img.style.left = (clientX - 17) + 'px';
      img.style.top = (clientY - 17) + 'px';
      img.style.setProperty('--dx', Math.cos(angle) * dist + 'px');
      img.style.setProperty('--dy', Math.sin(angle) * dist - 20 + 'px');
      el.fxLayer.appendChild(img);
      setTimeout(() => img.remove(), 1000);
    }
  }

  /* -------------------- ДЫБЫС, АНИМАЦИЯ ЖӘНЕ ТОЛЫҚ ЭКРАН -------------------- */
  function applyVisualAndAudioSettings() {
    sound.enabled = settings.soundEnabled;
    document.querySelectorAll('[data-sound-icon]').forEach((ic) => {
      ic.innerHTML = settings.soundEnabled ? '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a9.5 9.5 0 0 1 0 14"/></svg>' : '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>';
    });
    el.app.classList.toggle('no-anim', !settings.animationsEnabled);
    el.toggleSound.checked = settings.soundEnabled;
    el.toggleAnimations.checked = settings.animationsEnabled;
    el.toggleRevealHelper.checked = settings.showRevealHelper;
    el.teacherRevealBtn.classList.toggle('hidden', !settings.showRevealHelper);
  }

  function toggleSound() {
    settings.soundEnabled = !settings.soundEnabled;
    saveSettings();
    applyVisualAndAudioSettings();
    if (settings.soundEnabled) sound.click();
  }

  function toggleFullscreen() {
    sound.click();
    try {
      if (!document.fullscreenElement) {
        if (document.documentElement.requestFullscreen) {
          document.documentElement.requestFullscreen().catch(() => {});
        }
      } else if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    } catch (e) {}
  }

  /* -------------------- ТАЙМЕР -------------------- */
  function stopTimer() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
  }

  function startTimer() {
    stopTimer();
    el.timeUpBanner.classList.add('hidden');
    state.timeExpiredNotified = false;
    el.timerPill.classList.remove('timer-warning');

    if (!settings.timerSeconds || settings.timerSeconds <= 0) {
      el.timerPill.classList.add('hidden');
      return;
    }

    state.remainingSeconds = settings.timerSeconds;
    el.timerDisplay.textContent = formatTime(state.remainingSeconds);
    el.timerPill.classList.remove('hidden');

    state.timerInterval = setInterval(() => {
      if (state.currentScreen !== 'game' || state.isDeparting) return;
      if (state.remainingSeconds > 0) {
        state.remainingSeconds--;
        el.timerDisplay.textContent = formatTime(state.remainingSeconds);
        if (state.remainingSeconds <= 30 && state.remainingSeconds > 0) {
          el.timerPill.classList.add('timer-warning');
        }
        if (state.remainingSeconds === 0 && !state.timeExpiredNotified) {
          state.timeExpiredNotified = true;
          el.timerPill.classList.add('timer-warning');
          el.timeUpBanner.classList.remove('hidden');
          sound.clockChime();
        }
      }
    }, 1000);
  }

  /* -------------------- ОЙЫНДЫ ИНИЦИАЛИЗАЦИЯЛАУ -------------------- */
  function pickQuestionsForSession() {
    const count = Math.min(6, Math.max(3, Number(settings.wagonCount) || 6));
    let pool = [];
    if (settings.questionMode === 'main') {
      pool = deepClone(questionBank.main).slice(0, count);
    } else if (settings.questionMode === 'extra') {
      pool = deepClone(questionBank.extra).slice(0, count);
    } else {
      const combined = deepClone(questionBank.main).concat(deepClone(questionBank.extra));
      pool = shuffleArray(combined).slice(0, count);
    }
    return pool;
  }

  function resetGameSession() {
    clearTimeout(state.autoCloseTimer);
    stopTimer();
    if (confetti) confetti.stop();

    const chosenQuestions = pickQuestionsForSession();
    state.wagons = chosenQuestions.map((q, idx) => ({
      slotIndex: idx,
      displayNumber: idx + 1,
      imageSrc: WAGON_ASSETS[idx % WAGON_ASSETS.length],
      question: q,
      solved: false,
      wrongAttempts: 0
    }));

    state.coupledOrder = [];
    state.stars = 0;
    state.totalWrong = 0;
    state.resultsLog = [];
    state.activeWagonIdx = null;
    state.taskSolvedInModal = false;
    state.isAnimating = false;
    state.isDeparting = false;

    el.trainAssembly.classList.remove('departing');
    el.coupledWagonsRow.innerHTML = '';
    el.victoryModal.classList.add('hidden');
    el.nextLessonModal.classList.add('hidden');
    el.taskModal.classList.add('hidden');

    renderWagonGrid();
    updateHud();
    renderResultsTable();
  }

  function switchToStartScreen() {
    stopTimer();
    if (confetti) confetti.stop();
    el.victoryModal.classList.add('hidden');
    el.nextLessonModal.classList.add('hidden');
    el.taskModal.classList.add('hidden');
    state.currentScreen = 'start';
    el.gameScreen.classList.remove('active');
    el.startScreen.classList.add('active');
  }

  function startGame() {
    sound.clockChime();
    setTimeout(() => sound.whistle(), 260);
    resetGameSession();
    state.currentScreen = 'game';
    el.startScreen.classList.remove('active');
    el.gameScreen.classList.add('active');
    startTimer();
  }

  /* -------------------- HUD ЖӘНЕ ВАГОНДАР ТОРЫ -------------------- */
  function updateHud() {
    const total = state.wagons.length;
    const solvedCount = state.coupledOrder.length;
    el.wagonCounter.textContent = `${solvedCount}/${total}`;
    el.starCounter.textContent = String(state.stars);
  }

  function renderWagonGrid() {
    el.wagonGrid.innerHTML = '';
    el.wagonGrid.classList.toggle('count-4', state.wagons.length === 4);

    state.wagons.forEach((wagon, idx) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'wagon-card' + (wagon.solved ? ' solved' : '');
      card.dataset.wagonIdx = String(idx);
      card.setAttribute('aria-label', `${wagon.displayNumber}-вагон: ${wagon.question.topic}`);

      card.innerHTML = `
        <div class="wagon-card-top">
          <span class="wagon-num-badge">${wagon.displayNumber}</span>
          <span class="wagon-lock-badge">${wagon.solved ? '🔓 ✓' : '🔒'}</span>
        </div>
        <img src="${wagon.imageSrc}" alt="${wagon.displayNumber}-вагон" class="wagon-card-img" draggable="false">
        ${wagon.solved ? '<span class="wagon-solved-ribbon">Пойызға тіркелді ✓</span>' : ''}
      `;

      card.addEventListener('click', () => onWagonClick(idx));
      el.wagonGrid.appendChild(card);
    });
  }

  /* -------------------- ВАГОНДЫ ТАҢДАУ ЖӘНЕ ТАПСЫРМА ТЕРЕЗЕСІ -------------------- */
  function onWagonClick(idx) {
    if (state.isAnimating || state.isDeparting) return;
    const wagon = state.wagons[idx];
    if (!wagon) return;

    if (wagon.solved) {
      sound.click();
      showToast(`${wagon.displayNumber}-вагон орындалып, пойызға тіркелді! ✓`);
      return;
    }

    sound.wagonSelect();
    openTaskModal(idx);
  }

  function openTaskModal(idx) {
    const wagon = state.wagons[idx];
    state.activeWagonIdx = idx;
    state.taskSolvedInModal = false;

    el.taskWagonNum.textContent = `${wagon.displayNumber}-ВАГОН`;
    el.taskWagonTopic.textContent = wagon.question.topic;
    el.taskQuestionText.textContent = wagon.question.question;

    // Велоша бастапқы күйі
    el.taskVeloshaImg.src = ASSET_PATHS.velosha;
    el.taskVeloshaImg.classList.remove('bounce-happy');
    el.veloshaFeedbackBubble.className = 'velosha-feedback-bubble';
    el.veloshaFeedbackText.textContent = 'Зейін қойып оқы да, дұрыс жауапты таңда!';

    // Арнайы буын сөзі (5-вагон және қосымша 5)
    if (wagon.question.showcaseWord) {
      el.taskWordShowcase.classList.remove('hidden');
      el.taskWordMain.textContent = wagon.question.showcaseWord;
      el.taskSyllableReveal.textContent = wagon.question.syllableBreakdown || '';
      el.taskSyllableReveal.classList.add('hidden');
    } else {
      el.taskWordShowcase.classList.add('hidden');
      el.taskSyllableReveal.classList.add('hidden');
    }

    el.taskContinueRow.classList.add('hidden');
    el.teacherRevealBtn.classList.toggle('hidden', !settings.showRevealHelper);

    // Жауап нұсқаларын кездейсоқ араластыру
    const indexedOpts = wagon.question.options.map((text, origIndex) => ({ text, origIndex }));
    state.shuffledOptions = shuffleArray(indexedOpts);

    // Түсті дөңгелек режимін тексеру
    const isColorMode = state.shuffledOptions.every((o) => getColorSwatchClass(o.text) !== null);
    el.taskOptionsContainer.className = 'task-options' + (isColorMode ? ' color-circle-mode' : '');
    el.taskOptionsContainer.innerHTML = '';

    state.shuffledOptions.forEach((opt, visualIdx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn' + (isColorMode ? ' color-option-btn' : '');
      btn.dataset.visualIdx = String(visualIdx);

      if (isColorMode) {
        const swatchCls = getColorSwatchClass(opt.text);
        btn.innerHTML = `
          <span class="color-swatch-circle ${swatchCls}" aria-hidden="true"></span>
          <span>${escapeHtml(opt.text)}</span>
        `;
      } else {
        btn.innerHTML = `
          <span class="option-key-badge">${visualIdx + 1}</span>
          <span>${escapeHtml(opt.text)}</span>
        `;
      }

      btn.addEventListener('click', (ev) => onAnswerSelected(visualIdx, ev));
      el.taskOptionsContainer.appendChild(btn);
    });

    el.taskModal.classList.remove('hidden');
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function closeTaskModal() {
    if (state.isAnimating) return;
    if (state.taskSolvedInModal) {
      finishSolvedWagonFlow();
      return;
    }
    sound.click();
    el.taskModal.classList.add('hidden');
    state.activeWagonIdx = null;
  }

  function onAnswerSelected(visualIdx, ev) {
    if (state.isAnimating || state.taskSolvedInModal || state.activeWagonIdx === null) return;

    const wagon = state.wagons[state.activeWagonIdx];
    const chosen = state.shuffledOptions[visualIdx];
    const btn = el.taskOptionsContainer.querySelector(`[data-visual-idx="${visualIdx}"]`);
    if (!chosen || !btn) return;

    if (chosen.origIndex === wagon.question.correctIndex) {
      // ДҰРЫС ЖАУАП!
      state.taskSolvedInModal = true;
      btn.classList.add('is-correct');
      el.taskOptionsContainer.querySelectorAll('.option-btn').forEach((b) => {
        b.disabled = true;
      });

      sound.correct();

      // Жұлдыздар шашырауы
      const rect = btn.getBoundingClientRect();
      const cx = (ev && ev.clientX) ? ev.clientX : rect.left + rect.width / 2;
      const cy = (ev && ev.clientY) ? ev.clientY : rect.top + rect.height / 2;
      spawnStarBurst(cx, cy, 12);

      // Велоша қуанады
      el.taskVeloshaImg.src = ASSET_PATHS.veloshaHappy;
      el.taskVeloshaImg.classList.add('bounce-happy');
      el.veloshaFeedbackBubble.className = 'velosha-feedback-bubble is-correct';

      const praise = randomItem(PRAISE_WORDS);
      const fb = wagon.question.feedback || praise;
      el.veloshaFeedbackText.textContent = fb.startsWith(praise.slice(0, 4)) ? fb : `${praise} ${fb}`;

      // 5-вагон буынға бөлу үлгісі тек дұрыс жауаптан кейін ашылады
      if (wagon.question.syllableBreakdown) {
        el.taskSyllableReveal.classList.remove('hidden');
      }

      el.taskContinueRow.classList.remove('hidden');

      // Оқушы мадақтауды оқып үлгеруі үшін кідірістен кейін автоматты тіркеу
      clearTimeout(state.autoCloseTimer);
      state.autoCloseTimer = setTimeout(() => {
        if (state.taskSolvedInModal && state.activeWagonIdx !== null) {
          finishSolvedWagonFlow();
        }
      }, 2100);
    } else {
      // ҚАТЕ ЖАУАП — ұпай алынбайды, қайта таңдауға болады
      wagon.wrongAttempts++;
      state.totalWrong++;
      sound.wrong();

      btn.classList.remove('is-wrong');
      void btn.offsetWidth; // shake анимациясын қайта іске қосу
      btn.classList.add('is-wrong');

      el.taskVeloshaImg.src = ASSET_PATHS.veloshaThinking;
      el.taskVeloshaImg.classList.remove('bounce-happy');
      el.veloshaFeedbackBubble.className = 'velosha-feedback-bubble is-wrong';
      el.veloshaFeedbackText.textContent = randomItem(ENCOURAGE_WORDS);

      renderResultsTable();
    }
  }

  function finishSolvedWagonFlow() {
    clearTimeout(state.autoCloseTimer);
    if (state.isAnimating || state.activeWagonIdx === null) return;

    const idx = state.activeWagonIdx;
    const wagon = state.wagons[idx];
    if (!wagon || wagon.solved) {
      el.taskModal.classList.add('hidden');
      state.activeWagonIdx = null;
      return;
    }

    state.isAnimating = true;
    wagon.solved = true;
    state.stars += 1;
    state.resultsLog.push({
      wagonNum: wagon.displayNumber,
      topic: wagon.question.topic,
      status: 'Орындалды',
      attempts: wagon.wrongAttempts + 1,
      timeStr: currentClockStr()
    });

    el.taskModal.classList.add('hidden');
    state.activeWagonIdx = null;
    state.taskSolvedInModal = false;

    const card = el.wagonGrid.querySelector(`[data-wagon-idx="${idx}"]`);
    const cardImg = card ? card.querySelector('.wagon-card-img') : null;

    if (card) {
      card.classList.add('unlocking');
      const lockBadge = card.querySelector('.wagon-lock-badge');
      if (lockBadge) lockBadge.textContent = '🔓';
    }

    const startRect = cardImg ? cardImg.getBoundingClientRect() : {
      left: window.innerWidth * 0.4,
      top: window.innerHeight * 0.35,
      width: 240,
      height: 115
    };

    // Пойыздағы мақсатты орынды есептеу
    const targetPos = getNextCoupledTargetRect();

    if (settings.animationsEnabled) {
      const clone = document.createElement('img');
      clone.src = wagon.imageSrc;
      clone.className = 'flying-wagon-clone';
      clone.style.left = startRect.left + 'px';
      clone.style.top = startRect.top + 'px';
      clone.style.width = startRect.width + 'px';
      clone.style.height = startRect.height + 'px';
      el.fxLayer.appendChild(clone);

      spawnStarBurst(startRect.left + startRect.width / 2, startRect.top + startRect.height / 2, 10);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          clone.style.left = targetPos.left + 'px';
          clone.style.top = targetPos.top + 'px';
          clone.style.width = targetPos.width + 'px';
          clone.style.height = targetPos.height + 'px';
        });
      });

      setTimeout(() => {
        clone.remove();
        attachWagonToTrain(idx, targetPos);
      }, 840);
    } else {
      attachWagonToTrain(idx, targetPos);
    }
  }

  function getNextCoupledTargetRect() {
    const locoRect = el.trainLocoUnit.getBoundingClientRect();
    const wagonHeight = Math.max(68, Math.round(locoRect.height * 0.94));
    const wagonWidth = Math.round(wagonHeight * (720 / 343));
    const overlap = Math.round(window.innerWidth * 0.0055);
    const existingCount = state.coupledOrder.length;
    const targetLeft = locoRect.left - (existingCount + 1) * (wagonWidth - overlap);
    const targetTop = locoRect.bottom - wagonHeight;
    return {
      left: Math.max(8, targetLeft),
      top: targetTop,
      width: wagonWidth,
      height: wagonHeight
    };
  }

  function attachWagonToTrain(idx, targetPos) {
    // Бір вагон екі рет тіркелмеуін қатаң тексеру
    if (!state.coupledOrder.includes(idx)) {
      state.coupledOrder.push(idx);
      const wagon = state.wagons[idx];
      const unit = document.createElement('div');
      unit.className = 'train-wagon-unit glow-windows';
      unit.innerHTML = `
        <span class="train-wagon-mini-num">${wagon.displayNumber}</span>
        <img src="${wagon.imageSrc}" alt="${wagon.displayNumber}-вагон" class="train-wagon-img" draggable="false">
      `;
      el.coupledWagonsRow.appendChild(unit);
      sound.couple();
      spawnStarBurst(targetPos.left + targetPos.width / 2, targetPos.top + targetPos.height / 2, 10);
    }

    renderWagonGrid();
    updateHud();
    renderResultsTable();
    state.isAnimating = false;

    // Барлық вагон жиналды ма?
    if (state.coupledOrder.length >= state.wagons.length) {
      triggerFinalDeparture();
    }
  }

  /* -------------------- ФИНАЛДЫҚ АНИМАЦИЯ -------------------- */
  function triggerFinalDeparture() {
    state.isDeparting = true;
    stopTimer();
    el.timeUpBanner.classList.add('hidden');

    // 1. Вокзал сағатының дыбысы
    sound.clockChime();

    // 2. Бу, терезе жарығы, ысқырық және пойыздың оңға қарай қозғалуы
    setTimeout(() => {
      sound.whistle();
      if (settings.animationsEnabled) {
        el.trainAssembly.classList.add('departing');
        sound.trainMove();
      }
      if (confetti && settings.animationsEnabled) {
        confetti.launch(150);
      }
    }, 650);

    // 3. Финалдық кубок және Велоша терезесі
    const delayToModal = settings.animationsEnabled ? 3000 : 600;
    setTimeout(() => {
      sound.victory();
      if (confetti && settings.animationsEnabled) {
        confetti.launch(120);
      }
      el.victoryCountText.textContent = `${state.wagons.length} вагон жиналды!`;
      el.victoryModal.classList.remove('hidden');
    }, delayToModal);
  }

  /* -------------------- МҰҒАЛІМ ПАНЕЛІ -------------------- */
  function openTeacherPanel() {
    sound.click();
    syncTeacherPanelUI();
    el.teacherModal.classList.remove('hidden');
  }

  function closeTeacherPanel() {
    sound.click();
    el.teacherModal.classList.add('hidden');
  }

  function syncTeacherPanelUI() {
    el.timerModeGroup.querySelectorAll('.seg-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.timer) === Number(settings.timerSeconds));
    });
    el.wagonCountGroup.querySelectorAll('.seg-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.count) === Number(settings.wagonCount));
    });
    el.questionModeGroup.querySelectorAll('.seg-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.qmode === settings.questionMode);
    });

    applyVisualAndAudioSettings();
    populateQuestionSelect();
    renderResultsTable();
  }

  function populateQuestionSelect() {
    const prevVal = el.questionSelect.value;
    el.questionSelect.innerHTML = '';

    const all = [
      ...questionBank.main.map((q, i) => ({ key: `main:${i}`, label: `Негізгі ${i + 1}-вагон: ${q.topic}` })),
      ...questionBank.extra.map((q, i) => ({ key: `extra:${i}`, label: `Қосымша ${i + 1}: ${q.topic}` }))
    ];

    all.forEach((item) => {
      const opt = document.createElement('option');
      opt.value = item.key;
      opt.textContent = item.label;
      el.questionSelect.appendChild(opt);
    });

    el.questionSelect.value = prevVal && all.some((a) => a.key === prevVal) ? prevVal : 'main:0';
    loadSelectedQuestionIntoEditor();
  }

  function loadSelectedQuestionIntoEditor() {
    const [group, idxStr] = el.questionSelect.value.split(':');
    const idx = Number(idxStr);
    const q = questionBank[group] && questionBank[group][idx];
    if (!q) return;

    el.editTopic.value = q.topic || '';
    el.editQuestion.value = q.question || '';
    el.editOpt0.value = q.options[0] || '';
    el.editOpt1.value = q.options[1] || '';
    el.editOpt2.value = q.options[2] || '';
    el.editFeedback.value = q.feedback || '';
    const radio = document.querySelector(`input[name="correctOpt"][value="${q.correctIndex}"]`);
    if (radio) radio.checked = true;
    el.editorSaveStatus.textContent = '';
  }

  function saveEditedQuestion() {
    const [group, idxStr] = el.questionSelect.value.split(':');
    const idx = Number(idxStr);
    const q = questionBank[group] && questionBank[group][idx];
    if (!q) return;

    const checkedRadio = document.querySelector('input[name="correctOpt"]:checked');
    q.topic = el.editTopic.value.trim() || q.topic;
    q.question = el.editQuestion.value.trim() || q.question;
    q.options = [
      el.editOpt0.value.trim() || '1-нұсқа',
      el.editOpt1.value.trim() || '2-нұсқа',
      el.editOpt2.value.trim() || '3-нұсқа'
    ];
    q.correctIndex = checkedRadio ? Number(checkedRadio.value) : 0;
    q.feedback = el.editFeedback.value.trim() || 'Жарайсың!';

    saveQuestionBank();
    // Егер дәл осы сұрақ ағымдағы сессиядағы шешілмеген вагонда болса, бірден жаңарту
    state.wagons.forEach((w) => {
      if (!w.solved && w.question.id === q.id) {
        w.question = deepClone(q);
      }
    });

    populateQuestionSelect();
    sound.correct();
    el.editorSaveStatus.textContent = '✓ Сақталды!';
  }

  function renderResultsTable() {
    el.resCollected.textContent = `${state.coupledOrder.length}/${state.wagons.length || settings.wagonCount}`;
    el.resWrong.textContent = String(state.totalWrong);
    el.resStars.textContent = String(state.stars);

    if (state.resultsLog.length === 0) {
      el.resultsTableBody.innerHTML = '<tr><td colspan="5" class="empty-row">Әзірге нәтижелер жоқ</td></tr>';
      return;
    }

    el.resultsTableBody.innerHTML = state.resultsLog.map((row) => `
      <tr>
        <td>${row.wagonNum}-вагон</td>
        <td>${escapeHtml(row.topic)}</td>
        <td>${escapeHtml(row.status)}</td>
        <td>${row.attempts}</td>
        <td>${row.timeStr}</td>
      </tr>
    `).join('');
  }

  function exportResultsCSV() {
    sound.click();
    const header = ['Вагон', 'Тақырып', 'Мәртебе', 'Әрекет саны', 'Уақыты'];
    const rows = state.resultsLog.map((r) => [
      `${r.wagonNum}-вагон`,
      r.topic,
      r.status,
      String(r.attempts),
      r.timeStr
    ]);
    if (rows.length === 0) {
      rows.push(['-', 'Әзірге орындалған тапсырма жоқ', '-', '0', currentClockStr()]);
    }
    const csvLines = [header, ...rows].map((line) =>
      line.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(',')
    );
    const csvContent = '\uFEFF' + csvLines.join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Bilim_Vokzaly_Natizhe.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  /* -------------------- ОҚИҒАЛАРДЫ БАЙЛАУ -------------------- */
  function bindEvents() {
    el.startGameBtn.addEventListener('click', startGame);
    el.startTeacherBtn.addEventListener('click', openTeacherPanel);
    el.startSoundBtn.addEventListener('click', toggleSound);
    el.startFullscreenBtn.addEventListener('click', toggleFullscreen);

    el.hudHomeBtn.addEventListener('click', () => {
      sound.click();
      switchToStartScreen();
    });
    el.gameTeacherBtn.addEventListener('click', openTeacherPanel);
    el.gameSoundBtn.addEventListener('click', toggleSound);
    el.gameFullscreenBtn.addEventListener('click', toggleFullscreen);
    el.dismissTimeUpBtn.addEventListener('click', () => el.timeUpBanner.classList.add('hidden'));

    // Тапсырма терезесі
    el.closeTaskBtn.addEventListener('click', closeTaskModal);
    el.taskContinueBtn.addEventListener('click', () => finishSolvedWagonFlow());
    el.teacherRevealBtn.addEventListener('click', () => {
      if (state.activeWagonIdx === null || state.taskSolvedInModal) return;
      const wagon = state.wagons[state.activeWagonIdx];
      const correctVisualIdx = state.shuffledOptions.findIndex(
        (o) => o.origIndex === wagon.question.correctIndex
      );
      const btn = el.taskOptionsContainer.querySelector(`[data-visual-idx="${correctVisualIdx}"]`);
      if (btn) {
        sound.click();
        btn.classList.add('is-hinted');
      }
    });

    // Финал және жаңа сабақ терезелері
    el.readyNewLessonBtn.addEventListener('click', () => {
      sound.correct();
      el.victoryModal.classList.add('hidden');
      el.nextLessonModal.classList.remove('hidden');
    });
    el.playAgainBtn.addEventListener('click', () => {
      sound.click();
      startGame();
    });
    el.victoryHomeBtn.addEventListener('click', () => {
      sound.click();
      switchToStartScreen();
    });
    el.nlReplayBtn.addEventListener('click', () => {
      sound.click();
      startGame();
    });
    el.nlHomeBtn.addEventListener('click', () => {
      sound.click();
      switchToStartScreen();
    });

    // Мұғалім панелі
    el.closeTeacherBtn.addEventListener('click', closeTeacherPanel);
    document.querySelectorAll('.teacher-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        sound.click();
        document.querySelectorAll('.teacher-tab').forEach((t) => {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        document.querySelectorAll('.teacher-tab-pane').forEach((p) => p.classList.remove('active'));
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');
        const map = { settings: 'tabSettings', questions: 'tabQuestions', results: 'tabResults' };
        const pane = document.getElementById(map[tab.dataset.tab]);
        if (pane) pane.classList.add('active');
      });
    });

    el.timerModeGroup.addEventListener('click', (e) => {
      const btn = e.target.closest('.seg-btn');
      if (!btn) return;
      sound.click();
      settings.timerSeconds = Number(btn.dataset.timer);
      saveSettings();
      syncTeacherPanelUI();
      if (state.currentScreen === 'game') startTimer();
    });

    el.wagonCountGroup.addEventListener('click', (e) => {
      const btn = e.target.closest('.seg-btn');
      if (!btn) return;
      sound.click();
      settings.wagonCount = Number(btn.dataset.count);
      saveSettings();
      syncTeacherPanelUI();
    });

    el.questionModeGroup.addEventListener('click', (e) => {
      const btn = e.target.closest('.seg-btn');
      if (!btn) return;
      sound.click();
      settings.questionMode = btn.dataset.qmode;
      saveSettings();
      syncTeacherPanelUI();
    });

    el.toggleSound.addEventListener('change', () => {
      settings.soundEnabled = el.toggleSound.checked;
      saveSettings();
      applyVisualAndAudioSettings();
    });

    el.toggleAnimations.addEventListener('change', () => {
      settings.animationsEnabled = el.toggleAnimations.checked;
      saveSettings();
      applyVisualAndAudioSettings();
    });

    el.toggleRevealHelper.addEventListener('change', () => {
      settings.showRevealHelper = el.toggleRevealHelper.checked;
      saveSettings();
      applyVisualAndAudioSettings();
    });

    el.applyRestartBtn.addEventListener('click', () => {
      closeTeacherPanel();
      startGame();
    });

    el.resetDefaultsBtn.addEventListener('click', () => {
      sound.click();
      settings = Object.assign({}, DEFAULT_SETTINGS);
      saveSettings();
      syncTeacherPanelUI();
    });

    el.questionSelect.addEventListener('change', loadSelectedQuestionIntoEditor);
    el.saveQuestionBtn.addEventListener('click', saveEditedQuestion);
    el.resetQuestionsBtn.addEventListener('click', () => {
      sound.click();
      questionBank = {
        main: deepClone(DEFAULT_MAIN_QUESTIONS),
        extra: deepClone(DEFAULT_EXTRA_QUESTIONS)
      };
      saveQuestionBank();
      populateQuestionSelect();
      el.editorSaveStatus.textContent = '✓ Әдепкі сұрақтар қалпына келтірілді';
    });

    el.exportCsvBtn.addEventListener('click', exportResultsCSV);
    el.clearResultsBtn.addEventListener('click', () => {
      sound.click();
      state.resultsLog = [];
      state.totalWrong = 0;
      renderResultsTable();
    });

    // Пернетақта арқылы басқару: 1-6, 1-3, Enter, Esc, F
    document.addEventListener('keydown', (e) => {
      const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

      const key = e.key;
      if (key === 'f' || key === 'F' || key === 'а' || key === 'А') {
        if (key === 'f' || key === 'F') {
          e.preventDefault();
          toggleFullscreen();
          return;
        }
      }

      if (key === 'Escape') {
        if (!el.teacherModal.classList.contains('hidden')) {
          closeTeacherPanel();
        } else if (!el.taskModal.classList.contains('hidden')) {
          closeTaskModal();
        }
        return;
      }

      if (!el.teacherModal.classList.contains('hidden')) return;

      if (key === 'Enter') {
        if (state.currentScreen === 'start') {
          startGame();
        } else if (!el.taskModal.classList.contains('hidden') && state.taskSolvedInModal) {
          finishSolvedWagonFlow();
        }
        return;
      }

      if (state.currentScreen === 'game') {
        const taskOpen = !el.taskModal.classList.contains('hidden');
        if (taskOpen && ['1', '2', '3'].includes(key)) {
          const optIdx = Number(key) - 1;
          onAnswerSelected(optIdx, null);
        } else if (!taskOpen && ['1', '2', '3', '4', '5', '6'].includes(key)) {
          const wagonIdx = Number(key) - 1;
          if (wagonIdx < state.wagons.length) {
            onWagonClick(wagonIdx);
          }
        }
      }
    });
  }

  /* -------------------- ІСКЕ ҚОСУ -------------------- */
  function init() {
    confetti = new ConfettiEngine(el.confettiCanvas);
    buildAmbientSparkles();
    applyVisualAndAudioSettings();
    bindEvents();
    resetGameSession();
  }

  window.addEventListener('DOMContentLoaded', init);
})();
