/* Rowdy music: a small band that plays the tune a theme brings. The notes are in the theme files, never here.
   A tune: { bpm, key, scale, lead, chords, melody, bass, comp, drums } and, if needed, beats (3 = waltz), swing, arp, seventh, loud.
   One step is an eighth note. In `melody` a number is a step of the scale, ' = an octave up, , = an octave down, # and b = half a step,
   - = hold, . = silence, 5/6 = two quick notes in one step. One string is one bar; `chords` has one number for each bar.
   bass: r root, t third, f fifth, o root above. comp: x = the chord. drums: k kick, s snap, h hat, j bells, w wood, t tom.
   Nothing in here may ever throw, and a page without sound must not notice. */
(function () {
  'use strict';

  var LEVEL = 0.3, AHEAD = 0.3;
  var SCALES = { major: [0, 2, 4, 5, 7, 9, 11], minor: [0, 2, 3, 5, 7, 8, 10], spooky: [0, 2, 3, 5, 7, 8, 11],
    dorian: [0, 2, 3, 5, 7, 9, 10], lydian: [0, 2, 4, 6, 7, 9, 11], mixolydian: [0, 2, 4, 5, 7, 9, 10] };
  var LEADS = { // wave, extra partial [times, loudness], how long it rings in steps (0 = as long as the note), lowpass, wobble
    pluck: ['triangle', [2, 0.25], 1.6, 0, 0], bell: ['sine', [3, 0.3], 2.6, 0, 0], marimba: ['sine', [4, 0.22], 1.2, 0, 0],
    organ: ['square', [2, 0.4], 0, 1500, 5], flute: ['triangle', [2, 0.1], 0, 2600, 5], reed: ['sawtooth', [2, 0.2], 0, 1300, 0],
    brass: ['sawtooth', [1.005, 0.7], 0, 1700, 0], glow: ['sine', [2, 0.18], 0, 0, 4]
  };
  var on = true, held = false, rate = 1, timer = null, song = null, noise = null;

  function band() { return globalThis.RowdySound && globalThis.RowdySound.context ? globalThis.RowdySound.context() : null; }
  function split(s) { return s.trim().split(/\s+/); }

  // '5' -> semitones above the key
  function pitch(tune, token) {
    var m = /^([#b]?)([1-9])([',]*)$/.exec(token);
    if (!m) return null;
    var d = Number(m[2]) - 1, sc = SCALES[tune.scale] || SCALES.major, up = Math.floor(d / 7);
    var s = sc[d % 7] + 12 * up + (m[1] === '#' ? 1 : m[1] === 'b' ? -1 : 0);
    for (var i = 0; i < m[3].length; i++) s += m[3][i] === "'" ? 12 : -12;
    return s;
  }
  function chord(tune, degree) {
    return [0, 2, 4].concat(tune.seventh ? [6] : []).map(function (k) { return pitch(tune, String((degree - 1 + k) % 7 + 1)) + (degree - 1 + k > 6 ? 12 : 0); });
  }

  // the whole tune as plain numbers: used by the player and by the tests
  function read(tune) {
    var steps = (tune.beats || 4) * 2, chords = split(tune.chords).map(Number), bars = tune.melody.map(split), out = [], last = null;
    bars.forEach(function (bar, b) {
      if (bar.length !== steps) throw new Error('bar ' + (b + 1) + ' has ' + bar.length + ' steps, not ' + steps);
      var c = chord(tune, chords[b % chords.length]);
      bar.forEach(function (token, i) {
        var step = { notes: [], chord: c, bass: null, comp: false, drums: '' };
        if (token === '-') { if (last) last.len++; }
        else if (token !== '.') {
          var parts = token.split('/');
          parts.forEach(function (one, k) {
            var p = pitch(tune, one);
            if (p === null) throw new Error('bar ' + (b + 1) + ': what is "' + token + '"?');
            step.notes.push(last = { p: p, at: k / parts.length, len: 1 / parts.length });
          });
        } else last = null;
        var bass = split(tune.bass)[i];
        if (bass !== '.') step.bass = { r: c[0] - 24, t: c[1] - 24, f: c[2] - 24, o: c[0] - 12 }[bass];
        step.comp = tune.comp ? split(tune.comp)[i] === 'x' : false;
        step.drums = tune.drums ? split(tune.drums)[i].replace('.', '') : '';
        out.push(step);
      });
    });
    return out;
  }

  function hz(key, semis) { return 440 * Math.pow(2, (key + semis - 69) / 12); }

  function voice(ctx, wave, f, t, dur, loud, low, wobble) {
    var o = ctx.createOscillator(), g = ctx.createGain(), end = t + dur;
    o.type = wave;
    o.frequency.setValueAtTime(f, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(loud, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, end);
    if (low) {
      var lp = ctx.createBiquadFilter();
      lp.type = 'lowpass'; lp.frequency.setValueAtTime(low, t);
      o.connect(lp); lp.connect(g);
    } else o.connect(g);
    if (wobble && dur > 0.35) {
      var v = ctx.createOscillator(), vg = ctx.createGain();
      v.frequency.value = wobble; vg.gain.value = f * 0.006;
      v.connect(vg); vg.connect(o.frequency); v.start(t); v.stop(end);
    }
    g.connect(song.bus);
    o.start(t); o.stop(end + 0.02);
    return o;
  }

  function lead(ctx, name, f, t, len, loud) {
    var d = LEADS[name] || LEADS.pluck, dur = Math.max(d[2] ? d[2] * song.step : 0, len * song.step * (d[2] ? 1 : 1.05));
    voice(ctx, d[0], f, t, dur, loud * (d[0] === 'square' || d[0] === 'sawtooth' ? 0.5 : 1), d[3], d[4]);
    voice(ctx, d[0] === 'square' ? 'square' : d[0] === 'sawtooth' ? 'sawtooth' : 'sine', f * d[1][0], t, dur * 0.7, loud * d[1][1] * (d[3] ? 0.5 : 1), d[3], 0);
  }

  function hiss(ctx, t, dur, loud, type, f) {
    if (!noise) {
      noise = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.3), ctx.sampleRate);
      var data = noise.getChannelData(0);
      for (var i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    }
    var s = ctx.createBufferSource(), flt = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noise; flt.type = type; flt.frequency.value = f;
    g.gain.setValueAtTime(loud, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(flt); flt.connect(g); g.connect(song.bus);
    s.start(t); s.stop(t + dur + 0.02);
  }

  function drum(ctx, k, t) {
    if (k === 'k') { var o = voice(ctx, 'sine', 120, t, 0.16, 0.8); o.frequency.exponentialRampToValueAtTime(46, t + 0.1); }
    else if (k === 't') { var q = voice(ctx, 'sine', 190, t, 0.16, 0.5); q.frequency.exponentialRampToValueAtTime(110, t + 0.12); }
    else if (k === 's') hiss(ctx, t, 0.09, 0.3, 'bandpass', 1900);
    else if (k === 'h') hiss(ctx, t, 0.035, 0.13, 'highpass', 7000);
    else if (k === 'j') hiss(ctx, t, 0.08, 0.14, 'highpass', 9000);
    else if (k === 'w') voice(ctx, 'sine', 820, t, 0.05, 0.4);
  }

  function playStep(ctx, i, t) {
    var tune = song.tune, s = song.steps[i % song.steps.length], pass = Math.floor(i / song.steps.length) % 4, key = tune.key;
    var loud = tune.loud || 1;
    // four times round: the tune, the tune with an echo above, a breather without the tune, the tune with a second voice
    if (pass !== 2) s.notes.forEach(function (x) {
      var at = t + x.at * song.step;
      lead(ctx, tune.lead, hz(key, x.p), at, x.len, 0.5 * loud);
      if (pass === 1) lead(ctx, 'bell', hz(key, x.p + 12), at + song.step, 1, 0.09 * loud);
      if (pass === 3) { var low = s.chord.filter(function (c) { return c < x.p; }).pop(); if (low !== undefined) lead(ctx, tune.lead, hz(key, low), at, x.len, 0.16 * loud); }
    });
    if (s.bass !== null) voice(ctx, 'triangle', hz(key, s.bass), t, song.step * 1.7, 0.62);
    if (tune.arp) lead(ctx, 'bell', hz(key, s.chord[[0, 1, 2, 1][i % 4]] + (pass === 2 && i % 8 > 3 ? 12 : 0)), t, 1, pass === 2 ? 0.2 : 0.11);
    if (s.comp) s.chord.forEach(function (c) { voice(ctx, 'triangle', hz(key, c), t, song.step * 0.8, pass === 2 ? 0.17 : 0.12); });
    for (var d = 0; d < s.drums.length; d++) drum(ctx, s.drums[d], t);
  }

  function pump() {
    try {
      var ctx = band();
      if (!song || !ctx || held || ctx.state !== 'running') return;
      if (song.next < ctx.currentTime) song.next = ctx.currentTime + 0.05;
      while (song.next < ctx.currentTime + AHEAD) {
        song.step = 30 / (song.tune.bpm * rate);
        var late = song.i % 2 ? (song.tune.swing || 0) * song.step : 0;
        playStep(ctx, song.i, song.next + late);
        song.next += song.step;
        song.i++;
        if (song.last && song.i >= song.last) { stop(1.2); return; }
      }
    } catch (e) { stop(); }
  }

  // times: how often to go round before it fades (0 = for ever)
  function play(id, tune, times) {
    try {
      if (!on || !tune) { stop(); return; }
      if (song && song.id === id) { song.last = times ? song.i + song.steps.length * times : 0; return; }
      stop();
      var ctx = band();
      if (!ctx) return;
      var bus = ctx.createGain(), steps = read(tune);
      bus.gain.value = LEVEL;
      bus.connect(globalThis.RowdySound.out());
      song = { id: id, tune: tune, steps: steps, bus: bus, i: 0, next: 0, step: 0.25, last: times ? steps.length * times : 0 };
      if (!timer) timer = setInterval(pump, 70);
      pump();
    } catch (e) { song = null; }
  }

  function stop(fade) {
    var old = song;
    song = null;
    if (timer) { clearInterval(timer); timer = null; }
    if (!old) return;
    try {
      var ctx = band(), t = ctx.currentTime, f = fade || 0.25;
      old.bus.gain.setValueAtTime(old.bus.gain.value, t);
      old.bus.gain.linearRampToValueAtTime(0, t + f);
      setTimeout(function () { try { old.bus.disconnect(); } catch (e) { /* gone */ } }, f * 1000 + 400);
    } catch (e2) { /* fine */ }
  }

  // while the game is paused the band waits, and carries on where it was
  function hold(yes) {
    held = !!yes;
    try {
      var ctx = band();
      if (song && ctx) { song.bus.gain.cancelScheduledValues(ctx.currentTime); song.bus.gain.setTargetAtTime(held ? 0 : LEVEL, ctx.currentTime, 0.05); }
    } catch (e) { /* fine */ }
  }

  var RowdyMusic = {
    play: play, stop: stop, hold: hold, read: read, LEADS: Object.keys(LEADS), SCALES: Object.keys(SCALES),
    setOn: function (yes) { on = !!yes; if (!on) stop(); },
    speed: function (r) { rate = Math.max(0.5, Math.min(1.6, r || 1)); },
    now: function () { return song ? { id: song.id, step: song.i, held: held, rate: rate } : null; }
  };
  if (typeof globalThis !== 'undefined') globalThis.RowdyMusic = RowdyMusic;
  if (typeof module !== 'undefined' && module.exports) module.exports = RowdyMusic;
})();
