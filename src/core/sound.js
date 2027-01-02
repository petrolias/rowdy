/* Rowdy - sound. Synthesised with WebAudio, but for the few voices of voices.js. Nothing in here may ever throw. */
(function () {
  'use strict';

  var MASTER = 0.4, ATTACK = 0.005, MAX_VOICES = 8;
  var ctx = null, master = null, noiseBuf = null, muted = false, unlockedAt = 0;
  var voices = [];

  function clock() { return Date.now(); }

  function unlock() {
    try {
      var g = typeof globalThis !== 'undefined' ? globalThis : {};
      var AC = g.AudioContext || g.webkitAudioContext;
      if (!AC) return;
      if (!ctx || ctx.state === 'closed') {
        ctx = new AC();
        master = ctx.createGain();
        master.gain.value = muted ? 0 : MASTER;
        master.connect(ctx.destination);
        noiseBuf = null;
        voices = [];
        unlockedAt = clock();
      }
      if (ctx.state !== 'running') {
        unlockedAt = clock();
        var p = ctx.resume();
        if (p && p.catch) p.catch(function () {});
      }
    } catch (e) { ctx = null; master = null; }
  }

  function drop(v) {
    try { v.src.stop(); } catch (e) { /* already stopped */ }
    try { v.gain.disconnect(); } catch (e2) { /* already gone */ }
  }

  function register(src, gain) {
    var v = { src: src, gain: gain };
    voices.push(v);
    src.onended = function () {
      var i = voices.indexOf(v);
      if (i >= 0) voices.splice(i, 1);
      try { gain.disconnect(); } catch (e) { /* fine */ }
    };
    while (voices.length > MAX_VOICES) drop(voices.shift());
  }

  // 5 ms attack, exponential decay to silence at the end
  function envelope(t, dur, peak) {
    var g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + ATTACK);
    g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(dur, ATTACK + 0.01));
    return g;
  }

  function filter(type, freq, t) {
    var f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.setValueAtTime(freq, t);
    return f;
  }

  // o: {type, f, to, at, dur, gain, lowpass}
  function tone(o) {
    var t = ctx.currentTime + (o.at || 0);
    var osc = ctx.createOscillator();
    osc.type = o.type;
    osc.frequency.setValueAtTime(o.f, t);
    if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, t + o.dur);
    var g = envelope(t, o.dur, o.gain);
    if (o.lowpass) {
      var lp = filter('lowpass', o.lowpass, t);
      osc.connect(lp);
      lp.connect(g);
    } else {
      osc.connect(g);
    }
    g.connect(master);
    osc.start(t);
    osc.stop(t + o.dur + 0.02);
    register(osc, g);
  }

  // o: {filter, f, to, at, dur, gain}
  function noise(o) {
    var t = ctx.currentTime + (o.at || 0);
    if (!noiseBuf) {
      var len = Math.floor(ctx.sampleRate * 0.6);
      noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
      var data = noiseBuf.getChannelData(0);
      for (var i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    }
    var src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    var flt = filter(o.filter, o.f, t);
    if (o.to) flt.frequency.exponentialRampToValueAtTime(o.to, t + o.dur);
    var g = envelope(t, o.dur, o.gain);
    src.connect(flt);
    flt.connect(g);
    g.connect(master);
    src.start(t);
    src.stop(t + o.dur + 0.02);
    register(src, g);
  }

  function notes(type, list, each, gain, lowpass) {
    for (var i = 0; i < list.length; i++) tone({ type: type, f: list[i], at: i * each, dur: each * 1.15, gain: gain, lowpass: lowpass });
  }

  var SOUNDS = {
    move: function () { tone({ type: 'square', f: 180, dur: 0.025, gain: 0.15 }); },
    turn: function () { tone({ type: 'triangle', f: 320, to: 420, dur: 0.05, gain: 0.35 }); },
    lock: function () { tone({ type: 'sine', f: 140, to: 70, dur: 0.08, gain: 0.7 }); },
    slam: function () {
      tone({ type: 'sine', f: 110, to: 45, dur: 0.14, gain: 0.9 });
      noise({ filter: 'lowpass', f: 1800, dur: 0.03, gain: 0.35 });
    },
    clear: function (n) {
      var count = Math.max(1, Math.min(4, n | 0 || 1));
      notes('triangle', [392, 494, 587, 784].slice(0, count), 0.06, 0.55);
    },
    'throw': function () { noise({ filter: 'bandpass', f: 400, to: 1600, dur: 0.25, gain: 0.7 }); },
    land: function () { tone({ type: 'square', f: 95, dur: 0.09, gain: 0.55, lowpass: 500 }); },
    drop: function () { for (var i = 0; i < 3; i++) tone({ type: 'sine', f: 80, at: i * 0.06, dur: 0.055, gain: 0.8 }); },
    out: function () { tone({ type: 'sawtooth', f: 300, to: 70, dur: 0.5, gain: 0.4, lowpass: 900 }); },
    tick: function () { tone({ type: 'triangle', f: 440, dur: 0.09, gain: 0.45 }); },
    go: function () { tone({ type: 'triangle', f: 880, dur: 0.25, gain: 0.55 }); },
    win: function () { notes('triangle', [392, 523, 659, 784], 0.11, 0.55); },
    ready: function () { tone({ type: 'triangle', f: 587, dur: 0.08, gain: 0.45 }); },
    item: function () { notes('triangle', [523, 659, 880], 0.07, 0.45); },
    use: function () {
      tone({ type: 'square', f: 440, to: 880, dur: 0.12, gain: 0.25, lowpass: 1600 });
      noise({ filter: 'bandpass', f: 900, to: 2200, dur: 0.12, gain: 0.35 });
    },
    levelUp: function () { notes('square', [523, 659, 784, 1047], 0.08, 0.2, 2400); },
    blocked: function () {
      tone({ type: 'sine', f: 660, to: 990, dur: 0.22, gain: 0.45 });
      tone({ type: 'sine', f: 990, to: 1320, at: 0.08, dur: 0.22, gain: 0.25 });
    }
  };

  function play(name, n) {
    try {
      // a skill or a mechanic brings its own, in its look
      var own = !Object.prototype.hasOwnProperty.call(SOUNDS, name) && globalThis.RowdyLooks ? globalThis.RowdyLooks.sound(name) : null;
      if (!ctx || !master || muted || !(own || Object.prototype.hasOwnProperty.call(SOUNDS, name))) return;
      if (ctx.state !== 'running') {
        // just unlocked: the context is still waking up, so schedule anyway. Otherwise stay quiet and try to wake it.
        if (ctx.state === 'closed') return;
        if (clock() - unlockedAt > 250) {
          var p = ctx.resume();
          if (p && p.catch) p.catch(function () {});
          return;
        }
      }
      if (own) own({ tone: tone, noise: noise, notes: notes }, n);
      else SOUNDS[name](n);
    } catch (e) { /* sound is never worth a crash */ }
  }

  // the recorded voices: each is opened once, the first time it is wanted
  var opened = {}, lastYoohoo = -Infinity, turnOf = 0;

  function say(buffer) {
    if (!ctx || !master || muted) return;
    var src = ctx.createBufferSource(), g = ctx.createGain();
    src.buffer = buffer;
    g.gain.value = 1.6;
    src.connect(g);
    g.connect(master);
    src.start();
    register(src, g);
  }

  function voice(name) {
    try {
      var data = (globalThis.RowdyVoices || {})[name];
      if (!ctx || !master || muted || !data) return;
      if (opened[name]) { say(opened[name]); return; }
      var raw = atob(data), bytes = new Uint8Array(raw.length);
      for (var i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
      ctx.decodeAudioData(bytes.buffer, function (b) { opened[name] = b; try { say(b); } catch (e) { /* quiet */ } }, function () {});
    } catch (e) { /* sound is never worth a crash */ }
  }

  // the two yoohoos take turns; from how many rows and how often: balance.json
  function yoohoo(rows) {
    var set = ((globalThis.RowdyBalance || {}).common || {}).yoohoo;
    if (!set || rows < set.fromRows || clock() - lastYoohoo < set.secondsApart * 1000) return;
    lastYoohoo = clock();
    voice(turnOf++ % 2 ? 'yoohoo2' : 'yoohoo1');
  }

  function setMuted(v) {
    muted = !!v;
    try {
      if (master) master.gain.value = muted ? 0 : MASTER;
      if (muted) while (voices.length) drop(voices.shift());
    } catch (e) { /* ignore */ }
  }

  var RowdySound = {
    unlock: unlock,
    play: play,
    voice: voice,
    yoohoo: yoohoo,
    setMuted: setMuted,
    isMuted: function () { return muted; },
    context: function () { return ctx; }, // the band in music.js plays through the same loudspeaker
    out: function () { return master; }
  };

  if (typeof globalThis !== 'undefined') globalThis.RowdySound = RowdySound;
  if (typeof module !== 'undefined' && module.exports) module.exports = RowdySound;
})();
