/* ==========================================================================
   Birthday surprise
   No frameworks, no dependencies, no build step.
   Everything you'd want to reword lives in CONFIG below.
   ========================================================================== */

'use strict';

/* --------------------------------------------------------------------------
   REUSING THIS FOR SOMEONE ELSE

   Everything she ever reads is in this one object. Nothing below CONFIG
   contains wording, and index.html has no copy in it at all, so a new
   recipient means editing here and nowhere else:

     defaultName / from ... who it is for, and who it is from
     questions[] ......... the four questions, both button labels, the
                           taunts and the reply to a Yes
     everything else ..... gate, thanks, note, greeting, intro, congrats,
                           wish, finale: the wording of each screen

   The one exception lives in index.html: the og:/twitter: meta tags that
   make the WhatsApp preview. Those cannot be set from here, because the
   crawler that reads them never runs JavaScript.
   -------------------------------------------------------------------------- */

const CONFIG = {
  /* A ?to=Name on the link overrides this, so you can reuse the same
     deploy for someone else without touching the code. */
  defaultName: 'Rajvi',
  from: 'Rahul',

  gate: {
    /* Two voices on the first screen, and they must not blur into one: the page
       greets her by name, then the puppy asks for something. {name} is filled
       from ?to= at boot, so her name still never lives in the repo. */
    hello: 'Hey {name}!',
    welcome: 'welcome back \u2014 this one has missed you all day and he will not settle. pat his head, or scratch him a little, so he can be happy again.',
    bubble: 'please pat me',
    /* The welcome above already asks for the pat, so this only carries the part
       it does not: that a plain tap works too. */
    hint: 'or just tap anywhere',
  },

  thanks: {
    bubble: 'hey! it\u2019s you \u2014 this is all for you!!',
    /* Fades in under the bubble so the pause before the note is spent
       reading something, instead of watching nothing happen. */
    line: 'too much rain a few days back, so we never got to meet \u2014 so here is a small something instead',
    /* When the line appears, and when the note takes over. A tap on the
       puppy skips both, so she is never stuck waiting on a timer. */
    lineDelay: 1300,
    hold: 9000,
  },

  note: {
    kicker: 'read this bit slowly',
    paragraphs: [
      'Some people are just easy. Easy to talk to, easy to laugh with, impossible not to miss when they go quiet for a few days. You are one of those people, and I do not think anyone tells you that often enough.',
      'So today is not really about the cake or the candles or the number. It is about the fact that the world got noticeably warmer the year you turned up in it.',
      'So consider this your official warning. I am about to make a bit of a fuss over you today, and you are not allowed to argue about it.',
    ],
    sign: 'and yes, the dog agrees',
    next: 'okay, keep going',
  },

  greeting: {
    kicker: 'it is finally here',
    line: 'Happy Birthday,',
    sub: 'Another year of you being the most impossible, most wonderful person I know. I hope today is loud, sweet and completely yours.',
    next: 'wait, there is more',
  },

  /* The game-show announcement that sits between the greeting and the
     questions. {name} is swapped for the recipient. */
  intro: {
    kicker: 'aaj ki hot seat',
    title: 'Kaun Banega {name} Ke Smile Ka Reason?',
    sub: 'Chaar sawaal. No lifelines, no audience poll, no phone-a-friend. Bas dil se uttar dijiyega, madam.',
    start: 'Deploy \uD83D\uDE80',
  },

  /* Shown once all four are answered, then it steps aside on its own. */
  congrats: {
    kicker: 'aur woh jeet gayi',
    title: 'Aap jeetti hain\u2026 dher saari khushiyaan!!!!!',
    sub: 'Chaaron sawaal sahi. Ek bhi lifeline use nahi hui.',
    hold: 4500,
  },

  /* The last one, and the only one she gets to answer in her own words. */
  wish: {
    kicker: 'aakhri sawaal',
    title: 'Kya kijiyega itni dher saari khushiyon ka?',
    placeholder: 'jo mann mein aaye, likh dijiye\u2026',
    send: 'Send it to Universe!',
  },

  /* One taunt per attempt up to maxNoAttempts, so nothing ever repeats.
     None of them name the other option: the lines tease the button that is
     running away, they never announce which answer is the "correct" one. */
  questions: [
    {
      kicker: 'question one',
      text: 'Rahul has a better sense of humour than you!',
      yes: 'No doubt!',
      no: 'No chance',
      /* tease  = No wobbles and sulks but stays put
         flee   = No bolts away when the cursor comes near
         chaos  = flee, with a wider personal space and a spin */
      mode: 'chaos',
      taunts: [
        'Arre. It moved on its own. Nothing to do with me.',
        'chal chal have hu nai aagad vadhu',
        'It ran off. Even it knows that was a lie.',
        'Still chasing it? Determined, I will give you that.',
        'Har baar bhaagega. Soch lijiye.',
        'It is hopping now. That is entirely your fault.',
        'Okay, it is getting tired of defending you\u2026',
        'Fine. It gives up. Aap jaaniye.',
      ],
      reaction: 'Finally, some honesty.',
    },
    {
      kicker: 'question two',
      text: 'Am I your favourite person?',
      yes: 'Maybe',
      no: 'Chal chal have!',
      mode: 'flee',
      taunts: [
        'That is a dodge, not an answer.',
        'It moved. Weird.',
        'You will have to be quicker than that.',
        'This button has strong opinions about you.',
        'Bhaag raha hai. Kuch to baat hai.',
        'Pakad ke dikhaiye, phir baat karte hain.',
        'Okay, it is getting tired\u2026',
        'Fine. It surrenders. Your move.',
      ],
      reaction: 'I will take Maybe. For now.',
    },
    {
      kicker: 'question three',
      text: 'Vadhare chodi thais?',
      yes: 'Thodu to chale',
      no: 'No thavai',
      mode: 'flee',
      taunts: [
        'No thavai bolne walo ko yeh button bhaav nahi deta.',
        'It ran away. Not even a little sorry.',
        'Arre madam, itna bhi kya bhaagna.',
        'This button will not let you say that.',
        'Still running. Still not happening.',
        'Haath to lagaiye pehle.',
        'Okay, it is getting tired\u2026',
        'Fine. It gives up. Ab aap decide kijiye.',
      ],
      reaction: 'Thodu to chale. Noted.',
    },
    {
      kicker: 'last one',
      text: 'No matter what, will you always keep smiling and shining?',
      yes: 'Try karis',
      no: 'Mood na isabe',
      mode: 'chaos',
      taunts: [
        'Mood na isabe is not allowed today.',
        'It is hopping now. That is your fault.',
        'You are really committed to this, huh.',
        'I made this one impossible on purpose.',
        'Aaj ke din to bilkul nahi.',
        'Bhaagta rahega. Poora din nikal jayega.',
        'Okay, it is getting tired\u2026',
        'Fine. It gives up. Aap jaaniye.',
      ],
      reaction: 'That is all I wanted to hear.',
    },
  ],

  /* Hard stop so the joke always resolves and she can never get stuck. */
  maxNoAttempts: 8,

  /* Fallback for the moment the button gives up, used only when a question
     supplies fewer taunts than maxNoAttempts. Every question above supplies
     a full set, each ending on its own surrender line, so this never shows
     today; it is here so a shorter set cannot surface wording that was
     never written for it. */
  noSurrender: 'It ran out of stamina. Only one button left.',

  finale: {
    title: 'Happy Birthday once again',
    body: 'Some people make ordinary days feel lighter, and you happen to be one of them. I hope this year is as kind to you as you are to everyone else \u2014 and I hope I get to be around for a good part of it.',
    sign: 'always rooting for you',
    replay: 'Watch it again',
  },

  music: {
    enabled: true,
    volume: 0.16,
  },
};

/* --------------------------------------------------------------------------
   Helpers
   -------------------------------------------------------------------------- */

const $ = (id) => document.getElementById(id);
const rand = (min, max) => min + Math.random() * (max - min);
const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const SCENE_FADE = reduceMotion ? 0 : 380;

function recipientName() {
  const raw = new URLSearchParams(location.search).get('to') || '';
  const clean = raw.replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 24);
  return clean || CONFIG.defaultName;
}

/* --------------------------------------------------------------------------
   FX — one canvas, one rAF loop, three particle families
   -------------------------------------------------------------------------- */

const FX = (() => {
  const canvas = $('fx');
  const ctx = canvas.getContext('2d');

  const PETAL_COLORS = ['#ffb3d1', '#ff8fbe', '#ffd7e6', '#ffc4a3', '#e8b4ff'];
  const CONFETTI_COLORS = ['#ffd88a', '#ff5f9e', '#c9a4ff', '#fff7f0', '#8ce0d0', '#ffb3d1'];

  let w = 0, h = 0;
  let petals = [], sparks = [], confetti = [];
  let petalTarget = 0, sparkTarget = 0;
  let running = false, raf = 0, last = 0;
  let active = false;

  function resize() {
    /* Capped at 2x: a 3x phone canvas costs a lot of fill rate for no
       visible gain on particles this soft. */
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const density = (w * h) / 26000;
    petalTarget = Math.round(clamp(density, 12, 44));
    sparkTarget = Math.round(clamp(density * 0.8, 10, 34));
    if (reduceMotion) {
      petalTarget = Math.round(petalTarget / 3);
      sparkTarget = Math.round(sparkTarget / 3);
    }
    if (!active) { petalTarget = 0; sparkTarget = 0; }

    /* A resize can shrink the budget, so trim rather than leave orphans. */
    petals.length = Math.min(petals.length, petalTarget);
    sparks.length = Math.min(sparks.length, sparkTarget);
  }

  function makePetal(fromTop) {
    const size = rand(5, 12);
    return {
      x: rand(-20, w + 20),
      y: fromTop ? rand(-h * 0.4, -10) : rand(-10, h),
      vy: rand(18, 46) * (size / 9),
      sway: rand(12, 42),
      phase: rand(0, Math.PI * 2),
      swaySpeed: rand(0.5, 1.3),
      rot: rand(0, Math.PI * 2),
      vrot: rand(-1.1, 1.1),
      flip: rand(0, Math.PI * 2),
      vflip: rand(0.5, 1.6),
      size,
      alpha: rand(0.45, 0.9),
      color: PETAL_COLORS[(Math.random() * PETAL_COLORS.length) | 0],
    };
  }

  function makeSpark() {
    const max = rand(0.9, 2.4);
    return {
      x: rand(0, w),
      y: rand(0, h),
      life: rand(0, max),
      max,
      size: rand(4, 13),
      rot: rand(0, Math.PI),
      warm: Math.random() < 0.6,
    };
  }

  function drawPetal(p) {
    const s = p.size;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    /* Horizontal squash driven by a rolling angle reads as a petal
       tumbling edge-on through the air. */
    ctx.scale(Math.cos(p.flip) * 0.85 + 0.15, 1);
    ctx.globalAlpha = p.alpha;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.bezierCurveTo(s * 1.05, -s * 0.55, s * 0.7, s * 0.75, 0, s);
    ctx.bezierCurveTo(-s * 0.7, s * 0.75, -s * 1.05, -s * 0.55, 0, -s);
    ctx.fill();
    ctx.restore();
  }

  function drawSpark(sp) {
    const t = sp.life / sp.max;
    const a = Math.sin(t * Math.PI);
    if (a <= 0.01) return;
    const r = sp.size * (0.55 + 0.45 * a);
    ctx.save();
    ctx.translate(sp.x, sp.y);
    ctx.rotate(sp.rot);
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = a * 0.85;
    ctx.fillStyle = sp.warm ? '#ffe6a8' : '#ffd6ec';
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.quadraticCurveTo(r * 0.14, -r * 0.14, r, 0);
    ctx.quadraticCurveTo(r * 0.14, r * 0.14, 0, r);
    ctx.quadraticCurveTo(-r * 0.14, r * 0.14, -r, 0);
    ctx.quadraticCurveTo(-r * 0.14, -r * 0.14, 0, -r);
    ctx.fill();
    ctx.restore();
  }

  function drawConfetto(c) {
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.rotate(c.rot);
    ctx.globalAlpha = clamp(c.life / 0.7, 0, 1);
    ctx.fillStyle = c.color;
    ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h * Math.abs(Math.cos(c.flip)));
    ctx.restore();
  }

  function update(dt) {
    while (petals.length < petalTarget) petals.push(makePetal(petals.length > 0));
    while (sparks.length < sparkTarget) sparks.push(makeSpark());

    for (const p of petals) {
      p.phase += p.swaySpeed * dt;
      p.y += p.vy * dt;
      p.x += Math.sin(p.phase) * p.sway * dt;
      p.rot += p.vrot * dt;
      p.flip += p.vflip * dt;
      if (p.y - p.size > h) {
        Object.assign(p, makePetal(true));
        p.y = rand(-60, -10);
      }
    }

    for (const sp of sparks) {
      sp.life += dt;
      if (sp.life > sp.max) Object.assign(sp, makeSpark(), { life: 0 });
    }

    for (let i = confetti.length - 1; i >= 0; i--) {
      const c = confetti[i];
      c.vy += 620 * dt;              // gravity
      c.vx *= 1 - 0.9 * dt;          // air drag
      c.x += c.vx * dt;
      c.y += c.vy * dt;
      c.rot += c.vrot * dt;
      c.flip += c.vflip * dt;
      c.life -= dt;
      if (c.life <= 0 || c.y - 30 > h) confetti.splice(i, 1);
    }
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (const p of petals) drawPetal(p);
    for (const sp of sparks) drawSpark(sp);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    for (const c of confetti) drawConfetto(c);
    ctx.globalAlpha = 1;
  }

  function frame(ts) {
    if (!running) return;
    /* Clamped so a backgrounded tab returning to life doesn't teleport
       every particle off screen in one enormous step. */
    const dt = Math.min((ts - last) / 1000, 0.05);
    last = ts;
    update(dt);
    draw();
    raf = requestAnimationFrame(frame);
  }

  function start() {
    if (running) return;
    running = true;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }

  function stop() {
    running = false;
    cancelAnimationFrame(raf);
  }

  return {
    init() {
      resize();
      window.addEventListener('resize', resize, { passive: true });
      window.addEventListener('orientationchange', () => setTimeout(resize, 180));
      /* Nothing should be burning battery behind a locked screen or a
         switched tab. */
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) stop();
        else if (active) start();
      });
    },

    ambient(on) {
      active = on;
      resize();
      if (on) start();
      else { petals = []; sparks = []; ctx.clearRect(0, 0, w, h); }
    },

    burst(x, y, count) {
      if (reduceMotion) count = Math.round(count / 3);
      for (let i = 0; i < count; i++) {
        const angle = rand(-Math.PI, 0) + rand(-0.35, 0.35);
        const speed = rand(260, 720);
        confetti.push({
          x, y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          w: rand(6, 12),
          h: rand(9, 18),
          rot: rand(0, Math.PI * 2),
          vrot: rand(-9, 9),
          flip: rand(0, Math.PI * 2),
          vflip: rand(4, 11),
          life: rand(1.9, 3.4),
          color: CONFETTI_COLORS[(Math.random() * CONFETTI_COLORS.length) | 0],
        });
      }
      start();
    },

    /* Two cannons angled in from the bottom corners. */
    cannons(count) {
      this.burst(w * 0.12, h * 0.94, count);
      this.burst(w * 0.88, h * 0.94, count);
    },
  };
})();

/* --------------------------------------------------------------------------
   Music — Happy Birthday synthesised in the browser, so there is no audio
   file to host, no download for her, and nothing to 404.
   -------------------------------------------------------------------------- */

const Music = (() => {
  const N = {
    F3: 174.61, G3: 196.00, A3: 220.00, B3: 246.94,
    C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23,
    G4: 392.00, A4: 440.00, B4: 493.88,
    C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99,
    E3: 164.81,
  };

  /* attack is in seconds; hold is the fraction of the note's length at which
     it has decayed back to silence. */
  const VOICES = {
    box:   { wave: 'triangle', octave: 0.22, attack: 0.015, hold: 0.92, level: 0.60 },
    pulse: { wave: 'triangle', octave: 0,    attack: 0.008, hold: 0.44, level: 0.80 },
    pad:   { wave: 'sine',     octave: 0,    attack: 0.35,  hold: 0.98, level: 0.45 },
  };

  const TUNES = {
    birthday: {
      beat: 0.42,
      tail: 1.4,
      tracks: [{
        voice: 'box', gain: 1, notes: [
          [N.G4, 0.75], [N.G4, 0.25], [N.A4, 1], [N.G4, 1], [N.C5, 1], [N.B4, 2],
          [N.G4, 0.75], [N.G4, 0.25], [N.A4, 1], [N.G4, 1], [N.D5, 1], [N.C5, 2],
          [N.G4, 0.75], [N.G4, 0.25], [N.G5, 1], [N.E5, 1], [N.C5, 1], [N.B4, 1], [N.A4, 2],
          [N.F5, 0.75], [N.F5, 0.25], [N.E5, 1], [N.C5, 1], [N.D5, 1], [N.C5, 2],
        ],
      }],
    },

    /* Quiz-show suspense for the announcement. Deliberately NOT the Kaun
       Banega Crorepati theme, which is owned by Celador/Sony and cannot be
       hosted here. It is built from the same source its composer used: the
       relentless pulse of Holst's "Mars", which is public domain.

       Pitched at A3 and above on purpose. The first draft sat on A2-E2 and
       measured fine overall, but phone and laptop speakers roll off below
       roughly 250Hz, so almost none of it would have actually reached her. */
    quiz: {
      beat: 0.25,
      tail: 0,
      tracks: [
        {
          /* Gains keep every tune peaking at a similar level; the suspense
             loop must not be a jump scare after the birthday one. */
          voice: 'pulse', gain: 0.72, notes: [
            [N.A3, 1], [N.A3, 1], [N.A3, 1], [N.A3, 1], [N.A3, 1], [N.A3, 1], [N.A3, 1], [N.A3, 1],
            [N.G3, 1], [N.G3, 1], [N.G3, 1], [N.G3, 1], [N.G3, 1], [N.G3, 1], [N.G3, 1], [N.G3, 1],
            [N.F3, 1], [N.F3, 1], [N.F3, 1], [N.F3, 1], [N.F3, 1], [N.F3, 1], [N.F3, 1], [N.F3, 1],
            [N.E3, 1], [N.E3, 1], [N.E3, 1], [N.E3, 1], [N.E3, 1], [N.E3, 1], [N.E3, 1], [N.E3, 1],
          ],
        },
        {
          /* Climbing while the pulse walks down. A widening gap is what
             tension actually is. */
          voice: 'pad', gain: 0.42, notes: [
            [N.E4, 8], [N.F4, 8], [N.G4, 8], [N.A4, 8],
          ],
        },
      ],
    },

    /* Sweet and unhurried, for the questions themselves. A music-box
       arpeggio over a slow four-chord walk, so the suspense drops away the
       moment the announcement is over. */
    calm: {
      beat: 0.34,
      tail: 0.5,
      tracks: [
        {
          voice: 'box', gain: 0.7, notes: [
            [N.C4, 1], [N.E4, 1], [N.G4, 1], [N.E4, 1],
            [N.A3, 1], [N.C4, 1], [N.E4, 1], [N.C4, 1],
            [N.F3, 1], [N.A3, 1], [N.C4, 1], [N.A3, 1],
            [N.G3, 1], [N.B3, 1], [N.D4, 1], [N.B3, 1],
          ],
        },
        {
          voice: 'pad', gain: 0.34, notes: [
            [N.E5, 4], [N.C5, 4], [N.D5, 4], [N.B4, 4],
          ],
        },
      ],
    },
  };

  let ctxA = null, master = null, loopTimer = 0, on = false;
  let current = 'birthday';

  /* Every oscillator we have queued into the audio clock. The whole tune is
     scheduled in advance, so stopping means explicitly killing these — just
     suspending the context freezes the clock and the notes carry on from
     the middle the moment it resumes. */
  let voices = [];

  function tone(ctx, out, v, freq, at, dur, trackGain, collect) {
    const g = ctx.createGain();
    g.connect(out);
    const peak = Math.max(v.level * trackGain, 0.001);
    const atk = Math.min(v.attack, dur * 0.5);
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(peak, at + atk);
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur * v.hold);

    const a = ctx.createOscillator();
    a.type = v.wave;
    a.frequency.value = freq;
    a.connect(g);
    a.start(at); a.stop(at + dur);
    if (collect) collect.push(a);

    /* A quiet octave above turns a flat triangle into something closer to a
       music box. The suspense voices leave it off and stay austere. */
    if (v.octave) {
      const b = ctx.createOscillator();
      b.type = 'sine';
      b.frequency.value = freq * 2;
      const bg = ctx.createGain();
      bg.gain.value = v.octave;
      b.connect(bg).connect(g);
      b.start(at); b.stop(at + dur);
      if (collect) collect.push(b);
    }
  }

  /* Lays one pass of a tune onto any context, live or offline, and reports
     when it ends. Shared so what the tests measure is what she hears. */
  function build(ctx, out, name, startAt, collect) {
    const tune = TUNES[name];
    let end = startAt;
    for (const track of tune.tracks) {
      const v = VOICES[track.voice];
      let t = startAt;
      for (const [freq, beats] of track.notes) {
        const dur = beats * tune.beat;
        if (freq > 0) tone(ctx, out, v, freq, t, dur, track.gain, collect);
        t += dur;
      }
      if (t > end) end = t;
    }
    return end;
  }

  function silence() {
    clearTimeout(loopTimer);
    loopTimer = 0;
    for (const v of voices) {
      try { v.stop(); } catch (_) { /* already finished */ }
      try { v.disconnect(); } catch (_) { /* already detached */ }
    }
    voices = [];
  }

  function schedule() {
    /* Safe to drop the old list: this is only ever reached straight after
       silence(), or from the loop timer once the previous pass has fully
       played out. Without this the array grows forever on a long listen. */
    voices = [];
    const end = build(ctxA, master, current, ctxA.currentTime + 0.12, voices);
    const total = (end - ctxA.currentTime + TUNES[current].tail) * 1000;
    loopTimer = window.setTimeout(() => { if (on) schedule(); }, total);
  }

  return {
    available: !!(window.AudioContext || window.webkitAudioContext),

    /* Set only by the toggle. If she deliberately silenced it, moving on to
       another scene must not sneak the music back on. */
    muted: false,

    get playing() { return on; },
    get current() { return current; },
    get tunes() { return Object.keys(TUNES); },

    /* Call from inside a real user gesture. Creates the audio context but
       stays silent, so the tune can land later on exactly the beat we want
       rather than whenever she happens to tap. */
    unlock() {
      if (!CONFIG.music.enabled || !this.available) return;
      if (!ctxA) {
        ctxA = new (window.AudioContext || window.webkitAudioContext)();
        master = ctxA.createGain();
        master.gain.value = CONFIG.music.volume;
        master.connect(ctxA.destination);
      }
      if (ctxA.state === 'suspended') ctxA.resume();
    },

    /* Always from the first note of the named tune, never from wherever the
       previous one left off. */
    play(name) {
      if (!CONFIG.music.enabled || !this.available) return;
      if (!TUNES[name]) return;
      this.unlock();
      silence();
      current = name;
      on = true;
      schedule();
    },

    stop() {
      on = false;
      silence();
    },

    /* Renders one pass offline and reports how loud it actually came out, so
       a tune that is silent or clipping fails a test instead of failing her. */
    probe(name) {
      if (!TUNES[name]) return Promise.resolve(null);
      const rate = 22050;
      const seconds = 12;
      const OC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
      const ctx = new OC(1, rate * seconds, rate);
      const out = ctx.createGain();
      out.gain.value = 1;
      out.connect(ctx.destination);
      const end = build(ctx, out, name, 0, null);
      return ctx.startRendering().then((buf) => {
        const d = buf.getChannelData(0);
        let sum = 0, peak = 0;

        /* Phone and laptop speakers reproduce almost nothing below ~250Hz, so
           overall loudness lies to us. Run a one-pole high-pass at 250Hz and
           measure that too: rmsHigh is what she will actually hear. */
        const fc = 250;
        const a = 1 / (1 + (2 * Math.PI * fc) / rate);
        let prevIn = 0, prevOut = 0, sumHigh = 0;

        for (let i = 0; i < d.length; i++) {
          const x = d[i];
          const m = Math.abs(x);
          sum += x * x;
          if (m > peak) peak = m;

          const y = a * (prevOut + x - prevIn);
          prevIn = x;
          prevOut = y;
          sumHigh += y * y;
        }

        return {
          rms: Math.sqrt(sum / d.length),
          rmsHigh: Math.sqrt(sumHigh / d.length),
          peak,
          seconds: end,
        };
      });
    },
  };
})();

/* --------------------------------------------------------------------------
   Scenes
   -------------------------------------------------------------------------- */

let activeScene = document.querySelector('.scene.is-active');

function showScene(id) {
  const next = $('scene-' + id);
  if (!next || next === activeScene) return;
  const prev = activeScene;
  activeScene = next;

  if (prev) {
    prev.classList.remove('is-active');
    prev.classList.add('is-leaving');
    setTimeout(() => prev.classList.remove('is-leaving'), SCENE_FADE);
  }
  next.classList.add('is-active');
  next.scrollTop = 0;
}

/* --------------------------------------------------------------------------
   The shy button
   -------------------------------------------------------------------------- */

const Shy = (() => {
  const el = $('btn-no');
  const yes = $('btn-yes');
  const row = $('btn-row');
  const taunt = $('q-taunt');

  let mode = 'tease';
  let taunts = [];
  let attempts = 0;
  let fleeing = false;
  let spin = 0;
  let scale = 1;
  let chaseQueued = false;
  let lastApproach = -Infinity;
  let homeParent = null;

  /* Deploy and Yes sit roughly where the No button appears a moment later,
     so the button keeps being laid out underneath a cursor that has not
     moved. A stationary cursor still receives pointerenter when that
     happens, which is indistinguishable from a real approach.

     The rule that actually holds: never run from a cursor that was already
     resting on you, only from one that comes at you. So the button stays put
     until the cursor has been seen somewhere off it, at which point an
     approach is unambiguous. No timers and no distance guessing. */
  let pointerX = -1;
  let pointerY = -1;
  let clearOfButton = false;
  let armX = -1;
  let armY = -1;

  const EDGE_PAD = 10;
  /* Backstop for a flick fast enough that every sampled position lands on
     the button. Well above the drift of a hand resting on a mouse. */
  const REAL_MOVE = 24;
  let homeNext = null;

  const MUSIC_PAD_TOP = 74;   // keeps clear of the music toggle
  const PAD = 20;

  function say(text) {
    taunt.textContent = text;
    taunt.classList.remove('is-pop');
    void taunt.offsetWidth;
    taunt.classList.add('is-pop');
  }

  /* left/top place the button's un-rotated layout box, but what you
     actually see is the rotated bounding box, which is bigger and grows
     outward from the centre. Feed the travel limits from that instead,
     or a corner pokes off the edge of the screen. */
  function bounds() {
    const w = el.offsetWidth;
    const h = el.offsetHeight;
    const rad = Math.abs((spin * Math.PI) / 180);
    const c = Math.abs(Math.cos(rad));
    const s = Math.abs(Math.sin(rad));
    const aabbW = w * c + h * s;
    const aabbH = w * s + h * c;

    const minX = PAD - w / 2 + aabbW / 2;
    const minY = MUSIC_PAD_TOP - h / 2 + aabbH / 2;
    return {
      w, h,
      minX,
      minY,
      maxX: Math.max(minX, window.innerWidth - PAD - w / 2 - aabbW / 2),
      maxY: Math.max(minY, window.innerHeight - PAD - h / 2 - aabbH / 2),
    };
  }

  function relocate() {
    const r = el.getBoundingClientRect();

    /* Spin first: the new angle changes how much room the button needs. */
    spin += rand(-260, 260);
    const { w, h, minX, minY, maxX, maxY } = bounds();

    const yesR = yes.getBoundingClientRect();
    const yesCx = yesR.left + yesR.width / 2;
    const yesCy = yesR.top + yesR.height / 2;
    const curCx = r.left + r.width / 2;
    const curCy = r.top + r.height / 2;

    let pick = null;
    let bestScore = -Infinity;

    /* Sample a handful of spots and take the first that is both far from
       the Yes button and a visible distance from where it already is.
       Otherwise fall back to the best of the batch, so this always
       terminates instead of spinning on a small screen. */
    for (let i = 0; i < 16; i++) {
      const x = rand(minX, maxX);
      const y = rand(minY, maxY);
      const cx = x + w / 2;
      const cy = y + h / 2;
      const fromYes = Math.hypot(cx - yesCx, cy - yesCy);
      const fromNow = Math.hypot(cx - curCx, cy - curCy);

      if (fromYes > 150 && fromNow > 130) { pick = { x, y }; break; }
      const score = Math.min(fromYes, 300) + Math.min(fromNow, 260) * 0.7;
      if (score > bestScore) { bestScore = score; pick = { x, y }; }
    }

    el.style.left = clamp(pick.x, minX, maxX) + 'px';
    el.style.top = clamp(pick.y, minY, maxY) + 'px';
    applyTransform();
  }

  function applyTransform() {
    /* Rotation only. Shrinking is handled by --no-scale on the font and
       padding, so scaling here as well would compound it. Inline beats
       the .btn hover and active rules, so the spin survives a hover. */
    el.style.transform = 'rotate(' + spin.toFixed(1) + 'deg)';
  }

  function detach() {
    if (fleeing) return;
    const r = el.getBoundingClientRect();

    /* The card uses backdrop-filter, which makes it the containing block
       for position:fixed descendants. Left inside it, left/top would be
       measured from the card rather than the viewport and the button
       would happily wander off the bottom of the screen. Moving it to
       body puts it back on real viewport coordinates. */
    if (!homeParent) { homeParent = el.parentNode; homeNext = el.nextSibling; }
    document.body.appendChild(el);

    el.classList.add('is-fleeing');
    el.style.left = r.left + 'px';
    el.style.top = r.top + 'px';
    void el.offsetWidth;   // commit the start position before transitioning
    fleeing = true;
  }

  function stow() {
    if (homeParent && el.parentNode !== homeParent) homeParent.insertBefore(el, homeNext);
    el.classList.remove('is-fleeing');
    el.style.left = '';
    el.style.top = '';
    el.style.transform = '';
    fleeing = false;
  }

  function escalate() {
    const y = Math.min(1 + attempts * 0.085, 1.7);
    row.style.setProperty('--yes-scale', y.toFixed(3));
    scale = Math.max(1 - attempts * 0.07, 0.55);
    row.style.setProperty('--no-scale', scale.toFixed(3));
    row.style.setProperty('--no-opacity', Math.max(1 - attempts * 0.06, 0.4).toFixed(2));
    if (fleeing) applyTransform();
  }

  function exhaust() {
    /* Drop the inline rotation, otherwise it outranks the class rule and
       the collapse animation never plays. */
    el.style.transform = '';
    el.classList.add('is-exhausted');
    el.setAttribute('aria-hidden', 'true');
    el.tabIndex = -1;
    row.style.setProperty('--yes-scale', '1.7');
    /* attempt() has just shown the last line in the list. When a question
       supplies one line per attempt, that line is already its own surrender
       note, so saying anything here would throw that writing away. */
    if (taunts.length < CONFIG.maxNoAttempts) {
      say(CONFIG.noSurrender);
    }
  }

  function attempt(e) {
    /* pointerdown, not click. On a phone there is no cursor to dodge, so
       the only moment we can escape a tap is before it resolves. */
    if (e) { e.preventDefault(); e.stopPropagation(); }
    if (el.classList.contains('is-exhausted')) return;

    /* One approach must cost exactly one line. With a mouse the cursor first
       raises pointerenter, and the click that follows lands a few
       milliseconds later while the button is still sliding out from under
       it, raising pointerdown too. Counting both burned two taunts per
       gesture, so the opening line of every question was never seen. Touch
       has no hover, so it is left alone and every tap still counts. */
    const now = performance.now();
    if (e && e.pointerType === 'mouse' && now - lastApproach < 450) {
      relocate();
      return;
    }
    lastApproach = now;
    /* A press is unambiguous even if the cursor never moved to get here. */
    clearOfButton = true;

    attempts++;
    say(taunts[(attempts - 1) % taunts.length]);
    escalate();

    if (mode === 'tease') {
      el.animate(
        [{ transform: 'translateX(0)' }, { transform: 'translateX(-9px) rotate(-5deg)' },
         { transform: 'translateX(9px) rotate(5deg)' }, { transform: 'translateX(0)' }],
        { duration: 380, easing: 'ease-in-out' }
      );
    } else {
      detach();
      relocate();
    }

    if (attempts >= CONFIG.maxNoAttempts) exhaust();
  }

  /* Is the cursor currently somewhere other than on top of the button? */
  function cursorIsClear() {
    if (pointerX < 0) return false;   // no mouse has been seen at all yet
    const r = el.getBoundingClientRect();
    return pointerX < r.left - EDGE_PAD || pointerX > r.right + EDGE_PAD ||
           pointerY < r.top - EDGE_PAD || pointerY > r.bottom + EDGE_PAD;
  }

  /* She has genuinely driven the cursor somewhere since this question
     opened, as opposed to a hand resting on the mouse. */
  function movedSinceArm() {
    if (pointerX < 0 || armX < 0) return false;
    return Math.hypot(pointerX - armX, pointerY - armY) > REAL_MOVE;
  }

  function approachIsReal() {
    return clearOfButton || movedSinceArm();
  }

  function onEnter(e) {
    /* Mouse only. Touch has no hover, and pointerdown already covers it. */
    if (e.pointerType !== 'mouse') return;
    pointerX = e.clientX;
    pointerY = e.clientY;
    if (mode === 'tease' || el.classList.contains('is-exhausted')) return;
    /* The cursor has not been anywhere else since this question opened, so
       it did not approach: the button was placed under it. Sit still. */
    if (!approachIsReal()) return;
    if (fleeing) relocate();
    else attempt(null);
  }

  /* The button never moves on its own. It only bolts when the cursor gets
     close, so she can sit and look at it all day if she wants to. Chaos
     mode just gets a wider personal space than flee mode. */
  function onMove(e) {
    if (e.pointerType === 'touch') return;
    pointerX = e.clientX;
    pointerY = e.clientY;
    /* Once she has been seen off the button, any later approach is real. */
    if (!clearOfButton && cursorIsClear()) clearOfButton = true;
    if (!approachIsReal()) return;
    if (!fleeing || chaseQueued) return;
    if (el.classList.contains('is-exhausted')) return;
    chaseQueued = true;
    requestAnimationFrame(() => {
      chaseQueued = false;
      const r = el.getBoundingClientRect();
      const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
      if (d < (mode === 'chaos' ? 145 : 100)) relocate();
    });
  }

  function onResize() {
    if (!fleeing) return;
    const b = bounds();
    el.style.left = clamp(parseFloat(el.style.left) || 0, b.minX, b.maxX) + 'px';
    el.style.top = clamp(parseFloat(el.style.top) || 0, b.minY, b.maxY) + 'px';
  }

  el.addEventListener('pointerdown', attempt, { passive: false });
  el.addEventListener('pointerenter', onEnter);
  el.addEventListener('click', (e) => e.preventDefault());
  window.addEventListener('pointermove', onMove, { passive: true });
  window.addEventListener('resize', onResize, { passive: true });

  return {
    arm(question) {
      mode = question.mode;
      taunts = question.taunts;
      attempts = 0;
      lastApproach = -Infinity;
      spin = 0;
      scale = 1;

      /* Re-armed per question: whatever she did on the last one, this
         button will not bolt until the cursor has been seen off it. */
      clearOfButton = false;
      armX = pointerX;
      armY = pointerY;
      stow();
      fleeing = false;

      el.classList.remove('is-exhausted');
      el.removeAttribute('aria-hidden');
      el.tabIndex = 0;
      row.style.setProperty('--yes-scale', '1');
      row.style.setProperty('--no-scale', '1');
      row.style.setProperty('--no-opacity', '1');
      el.textContent = question.no;
    },

    /* Called the moment she picks Yes. Fades the button out first, then
       pulls it back into the card once it is invisible — otherwise a
       body-level fixed button would hang around on top of the finale. */
    disarm() {
      el.style.transform = '';
      el.classList.add('is-exhausted');
      setTimeout(stow, 450);
    },
  };
})();

/* --------------------------------------------------------------------------
   Question flow
   -------------------------------------------------------------------------- */

const Quiz = (() => {
  const card = document.querySelector('.q-card');
  const dots = $('q-dots');
  const kicker = $('q-kicker');
  const text = $('q-text');
  const taunt = $('q-taunt');
  const yes = $('btn-yes');

  let index = 0;
  let locked = false;

  function paintDots() {
    dots.innerHTML = '';
    CONFIG.questions.forEach((_, i) => {
      const dot = document.createElement('i');
      if (i <= index) dot.classList.add('is-on');
      dots.appendChild(dot);
    });
  }

  function render() {
    const q = CONFIG.questions[index];
    locked = false;
    kicker.textContent = q.kicker;
    text.textContent = q.text;
    taunt.textContent = '';
    yes.textContent = q.yes;
    paintDots();
    Shy.arm(q);
    card.classList.remove('is-answered');
  }

  function onYes() {
    if (locked) return;
    locked = true;
    Shy.disarm();

    const q = CONFIG.questions[index];
    taunt.textContent = q.reaction;
    taunt.classList.remove('is-pop');
    void taunt.offsetWidth;
    taunt.classList.add('is-pop');
    card.classList.add('is-answered');

    const r = yes.getBoundingClientRect();
    FX.burst(r.left + r.width / 2, r.top + r.height / 2, 42);

    setTimeout(() => {
      index++;
      if (index >= CONFIG.questions.length) Won.show();
      else render();
    }, 1150);
  }

  yes.addEventListener('click', onYes);

  return {
    start() { index = 0; render(); showScene('question'); },
    reset() { index = 0; locked = false; },
  };
})();

/* --------------------------------------------------------------------------
   She won, then the one question she answers in her own words
   -------------------------------------------------------------------------- */

const Won = (() => {
  let timer = 0;

  function toWish() {
    clearTimeout(timer);
    timer = 0;
    showScene('wish');
  }

  return {
    show() {
      showScene('congrats');
      setTimeout(() => FX.cannons(52), 240);
      setTimeout(() => FX.cannons(34), 950);
      clearTimeout(timer);
      timer = setTimeout(toWish, reduceMotion ? 1800 : CONFIG.congrats.hold);
    },
    reset() { clearTimeout(timer); timer = 0; },
  };
})();

const Wish = (() => {
  const card = () => document.querySelector('.wish');
  let sending = false;

  return {
    /* Whatever she writes stays on her device and is never shown again. It is
       hers; the send is the whole point, not the reading back. */
    send() {
      if (sending) return;
      sending = true;

      card().classList.add('is-sending');
      FX.burst(window.innerWidth / 2, window.innerHeight * 0.42, 46);

      setTimeout(() => {
        card().classList.remove('is-sending');
        $('wish-input').value = '';
        sending = false;
        Finale.show();
      }, reduceMotion ? 120 : 680);
    },

    reset() {
      sending = false;
      $('wish-input').value = '';
      card().classList.remove('is-sending');
    },
  };
})();

/* --------------------------------------------------------------------------
   Finale
   -------------------------------------------------------------------------- */

const Finale = (() => {
  const replay = $('finale-replay');

  return {
    show() {
      showScene('finale');
      /* Back to the birthday tune — the quiz is over and this is the
         celebration again. */
      if (!Music.muted) Music.play('birthday');
      /* Staggered so it reads as a celebration rather than one dump. */
      setTimeout(() => FX.cannons(56), 260);
      setTimeout(() => FX.cannons(40), 900);
      setTimeout(() => FX.burst(window.innerWidth / 2, window.innerHeight * 0.32, 60), 1500);
    },
    init() {
      replay.textContent = CONFIG.finale.replay;
      $('finale-title').textContent = CONFIG.finale.title;
      $('finale-body').textContent = CONFIG.finale.body;
      $('finale-sign-label').textContent = CONFIG.finale.sign;
      $('finale-sign-name').textContent = CONFIG.from;

      replay.addEventListener('click', () => {
        Quiz.reset();
        Won.reset();
        Wish.reset();
        FX.ambient(false);
        clearTimeout(thanksTimer);
        /* Kill the queued notes outright, so the second run starts the tune
           from the beginning instead of carrying on mid-phrase. */
        Music.stop();
        $('music-toggle').setAttribute('aria-pressed', 'false');
        $('greet-name').classList.remove('is-done');
        $('greet-name').textContent = '';
        resetHero();
        showScene('gate');
      });
    },
  };
})();

/* --------------------------------------------------------------------------
   Greeting
   -------------------------------------------------------------------------- */

function runGreeting(name) {
  showScene('greeting');
  FX.ambient(true);

  /* The tune belongs to this moment, so it starts here rather than at the
     puppy, and it starts from the first note every single time. */
  if (!Music.muted) {
    Music.play('birthday');
    const btn = $('music-toggle');
    btn.hidden = false;
    btn.setAttribute('aria-pressed', 'true');
  }

  const target = $('greet-name');
  target.textContent = '';
  target.classList.remove('is-done');

  setTimeout(() => FX.cannons(48), 320);

  if (reduceMotion) {
    target.textContent = name;
    target.classList.add('is-done');
    return;
  }

  let i = 0;
  const tick = () => {
    target.textContent = name.slice(0, ++i);
    if (i < name.length) setTimeout(tick, 105);
    else {
      target.classList.add('is-done');
      setTimeout(() => FX.burst(window.innerWidth / 2, window.innerHeight * 0.42, 40), 160);
    }
  };
  setTimeout(tick, 620);
}

/* --------------------------------------------------------------------------
   The puppy's thank you, then the note
   -------------------------------------------------------------------------- */

let thanksTimer = 0;
let lineTimer = 0;

/* Each shot is two elements — the fitted front copy and the blurred backdrop
   that fills the leftover strip — so they have to be raised and lowered
   together or the wash will belong to the wrong photo mid-fade. */
function swapShot(which) {
  const other = which === 'happy' ? 'ask' : 'happy';
  $(`hero-${other}`).classList.remove('is-on');
  $(`hero-${other}-back`).classList.remove('is-on');
  $(`hero-${which}`).classList.add('is-on');
  $(`hero-${which}-back`).classList.add('is-on');
}

/* Moves on to the note. Safe to call twice: the timers are cleared, so an
   impatient tap and the timer firing cannot both push the scene. */
function leaveThanks() {
  clearTimeout(thanksTimer);
  clearTimeout(lineTimer);
  thanksTimer = 0;
  lineTimer = 0;
  showScene('note');
}

function runThanks() {
  const hero = $('gate-btn');

  /* Cross-fade inside the same scene rather than cutting to a second one,
     so he reads as lifting his head where he stands. */
  swapShot('happy');
  hero.classList.add('is-happy');
  $('hero-bubble').textContent = CONFIG.thanks.bubble;

  setTimeout(() => FX.cannons(34), 300);

  clearTimeout(lineTimer);
  lineTimer = setTimeout(() => $('hero-line').classList.add('is-on'),
                         reduceMotion ? 0 : CONFIG.thanks.lineDelay);

  clearTimeout(thanksTimer);
  thanksTimer = setTimeout(leaveThanks, reduceMotion ? 1600 : CONFIG.thanks.hold);
}

function resetHero() {
  clearTimeout(thanksTimer);
  clearTimeout(lineTimer);
  thanksTimer = 0;
  lineTimer = 0;

  const hero = $('gate-btn');
  hero.classList.remove('is-happy');
  swapShot('ask');
  $('hero-bubble').textContent = CONFIG.gate.bubble;
  $('hero-line').classList.remove('is-on');
}

/* --------------------------------------------------------------------------
   Boot
   -------------------------------------------------------------------------- */

(function boot() {
  const name = recipientName();

  $('hero-hello').textContent = CONFIG.gate.hello.replace('{name}', name);
  $('hero-invite').textContent = CONFIG.gate.welcome;
  $('hero-bubble').textContent = CONFIG.gate.bubble;
  $('hero-hint').textContent = CONFIG.gate.hint;
  $('hero-line').textContent = CONFIG.thanks.line;

  $('note-kicker').textContent = CONFIG.note.kicker;
  const noteBody = $('note-body');
  noteBody.textContent = '';
  for (const para of CONFIG.note.paragraphs) {
    const p = document.createElement('p');
    p.textContent = para;
    noteBody.appendChild(p);
  }
  $('note-sign').textContent = CONFIG.note.sign;
  $('note-next').textContent = CONFIG.note.next;
  $('note-next').addEventListener('click', () => runGreeting(name));

  $('greet-kicker').textContent = CONFIG.greeting.kicker;
  $('greet-hb').textContent = CONFIG.greeting.line;
  $('greet-sub').textContent = CONFIG.greeting.sub;
  $('greet-next').textContent = CONFIG.greeting.next;

  $('intro-kicker').textContent = CONFIG.intro.kicker;
  $('intro-title').textContent = CONFIG.intro.title.replace('{name}', name);
  $('intro-sub').textContent = CONFIG.intro.sub;
  $('intro-start').textContent = CONFIG.intro.start;

  FX.init();
  Finale.init();

  const musicBtn = $('music-toggle');
  if (CONFIG.music.enabled && Music.available) {
    musicBtn.addEventListener('click', () => {
      if (Music.playing) {
        Music.stop();
        Music.muted = true;
        musicBtn.setAttribute('aria-pressed', 'false');
      } else {
        Music.muted = false;
        /* Resume whichever tune this scene belongs to, not always the
           birthday one. */
        Music.play(Music.current);
        musicBtn.setAttribute('aria-pressed', 'true');
      }
    });
  }

  const hero = $('gate-btn');

  /* Everything the opening gesture sets off, kept out of the click handler so
     that a pat can start the reveal by exactly the same route. The flag means
     a stroke that ends in a tap cannot fire it twice. */
  let opened = false;
  function openGate() {
    if (opened) return;
    opened = true;
    /* This gesture is what the browser wants before it will let any audio play
       at all. It only opens the audio context; the tune itself waits for the
       greeting. */
    Music.unlock();
    FX.ambient(true);
    runThanks();
  }

  hero.addEventListener('click', () => {
    /* A tap once he is already grinning means she has read it and wants to
       get on with it, so skip the rest of the hold rather than making her
       watch a timer she cannot influence. Only allowed once the rain line is
       up, otherwise an accidental double-tap would skip the whole reveal. */
    if (hero.classList.contains('is-happy')) {
      if (thanksTimer && $('hero-line').classList.contains('is-on')) leaveThanks();
      return;
    }

    openGate();
  });

  /* The natural thing to do with a puppy on a phone is stroke his head, and a
     swipe never turns into a click, so movement across him has to open the
     gate as well. The travel has to add up first: a finger passing over him on
     its way somewhere else should not spring the whole thing. */
  const PAT_TRAVEL = 140;
  let travelled = 0;
  let lastPoint = null;

  function pat(x, y) {
    if (opened) return;
    if (lastPoint) travelled += Math.hypot(x - lastPoint.x, y - lastPoint.y);
    lastPoint = { x, y };
    if (travelled >= PAT_TRAVEL) openGate();
  }

  /* Each new contact starts measuring afresh, so the gap between two separate
     strokes is never counted as travel of its own. */
  hero.addEventListener('pointerdown', () => { lastPoint = null; });

  hero.addEventListener('touchmove', (event) => {
    const touch = event.touches[0];
    if (touch) pat(touch.clientX, touch.clientY);
  }, { passive: true });

  /* A mouse only counts while it is held down. Sweeping the cursor over him on
     the way to the music button is not a pat. */
  hero.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'mouse' && event.buttons > 0) pat(event.clientX, event.clientY);
  });

  /* touchmove is not one of the gestures browsers accept as permission to
     start audio, so take the lift of her finger as well. By then the gate is
     already open and the tune is still waiting on the greeting, so this only
     buys back the permission a stroke could not give. */
  hero.addEventListener('touchend', () => Music.unlock(), { passive: true });

  /* The greeting hands over to the announcement, and the suspense loop takes
     over from the birthday tune the moment the hot seat appears. */
  $('greet-next').addEventListener('click', () => {
    showScene('intro');
    if (!Music.muted) Music.play('quiz');
  });

  /* Deploy drops the suspense and puts something gentle behind the
     questions themselves. */
  $('intro-start').addEventListener('click', () => {
    Quiz.start();
    if (!Music.muted) Music.play('calm');
  });

  $('congrats-kicker').textContent = CONFIG.congrats.kicker;
  $('congrats-title').textContent = CONFIG.congrats.title;
  $('congrats-sub').textContent = CONFIG.congrats.sub;

  $('wish-kicker').textContent = CONFIG.wish.kicker;
  $('wish-title').textContent = CONFIG.wish.title;
  $('wish-label').textContent = CONFIG.wish.title;
  $('wish-input').placeholder = CONFIG.wish.placeholder;
  $('wish-send').textContent = CONFIG.wish.send;
  $('wish-send').addEventListener('click', () => Wish.send());
})();
