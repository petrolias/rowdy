/* Rowdy lang: the words of the page in other languages. English is written in the code itself and is the key.
 * A pack is one file in src/lang/: RowdyLang.add('es', 'Español', { 'Play': 'Jugar', '{0} wins the round': '{0} gana la ronda' }).
 * The words of a skill, mode or mechanic are next to it, in its words.json: { "es": { "Play": "Jugar" } }.
 * Whatever a pack does not have stays in English, so a missing line never breaks anything. */
(function () {
  'use strict';
  var packs = { en: { name: 'English', words: {} } }, order = ['en'];
  var now = 'en', known = Object.create(null), shapes = [];

  function add(code, name, words) { packs[code] = { name: name, words: words }; order.push(code); }
  // the words of one skill, mode or mechanic, from its words.json, on top of the pack of that language
  function more(code, words) { if (packs[code]) Object.assign(packs[code].words, words); }

  function set(code) {
    now = packs[code] ? code : 'en';
    known = Object.create(null);
    var words = packs[now].words;
    // lines with a gap, the ones with the most fixed letters first
    shapes = Object.keys(words).filter(function (k) { return /\{\d\}/.test(k); }).map(function (k) {
      return { to: words[k], fixed: k.replace(/\{\d\}/g, '').length,
        re: new RegExp('^' + k.replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace(/\{\d\}/g, '(.+?)') + '$'),
        gaps: k.match(/\{\d\}/g).map(function (g) { return +g[1]; }) };
    }).sort(function (a, b) { return b.fixed - a.fixed; });
    return now;
  }

  function find(text) {
    var words = packs[now].words, lead = /^\s*/.exec(text)[0], tail = /\s*$/.exec(text)[0], core = text.trim();
    if (!/[A-Za-z]/.test(core)) return text;
    if (words[core] !== undefined) return lead + words[core] + tail;
    for (var i = 0; i < shapes.length; i++) {
      var m = shapes[i].re.exec(core);
      if (!m) continue;
      var parts = {};
      shapes[i].gaps.forEach(function (g, k) { parts[g] = tr(m[k + 1]); });
      return lead + shapes[i].to.replace(/\{(\d)\}/g, function (_, g) { return parts[g]; }) + tail;
    }
    return text;
  }

  function tr(text) {
    if (now === 'en' || typeof text !== 'string' || !text) return text;
    var got = known[text];
    if (got === undefined) got = known[text] = find(text);
    return got;
  }

  // the browser's own language when there is a pack for it
  function guess(list) {
    for (var i = 0; i < (list || []).length; i++) {
      var tag = String(list[i]).toLowerCase(), short = tag.split('-')[0];
      if (short === 'zh') return packs[/tw|hk|mo|hant/.test(tag) ? 'zh-Hant' : 'zh'] ? (/tw|hk|mo|hant/.test(tag) ? 'zh-Hant' : 'zh') : 'en';
      if (short === 'nb' || short === 'nn') short = 'no';
      if (packs[short]) return short;
    }
    return 'en';
  }

  var RowdyLang = {
    add: add, more: more, set: set, tr: tr, guess: guess,
    current: function () { return now; },
    list: function () { return order.map(function (c) { return { code: c, name: packs[c].name }; }); }
  };
  if (typeof globalThis !== 'undefined') globalThis.RowdyLang = RowdyLang;
  if (typeof module !== 'undefined' && module.exports) module.exports = RowdyLang;
})();
