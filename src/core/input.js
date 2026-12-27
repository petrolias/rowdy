/* Rowdy input: who is holding what. Keyboard and touch both end up here; the engine reads it once a tick. */
(function () {
  'use strict';

  var ACTION = { LEFT: 1, RIGHT: 2, SOFT: 4, SLAM: 8, TURN: 16, USE: 32, TURNL: 64 };
  var BITS = [1, 2, 4, 8, 16, 32, 64];
  var MAX_QUEUED = 4;

  var KEYSETS = {
    A: { LEFT: 'KeyA', RIGHT: 'KeyD', SOFT: 'KeyS', SLAM: 'KeyE', TURN: 'KeyW', USE: 'KeyQ', TURNL: 'KeyX' },
    B: { LEFT: 'KeyF', RIGHT: 'KeyH', SOFT: 'KeyG', SLAM: 'KeyY', TURN: 'KeyT', USE: 'KeyR', TURNL: 'KeyV' },
    C: { LEFT: 'KeyJ', RIGHT: 'KeyL', SOFT: 'KeyK', SLAM: 'KeyO', TURN: 'KeyI', USE: 'KeyU', TURNL: 'KeyM' },
    D: { LEFT: 'ArrowLeft', RIGHT: 'ArrowRight', SOFT: 'ArrowDown', SLAM: 'Enter', TURN: 'ArrowUp', USE: 'Slash', TURNL: 'Period' }
  };
  var SETS = ['A', 'B', 'C', 'D'];
  var ACTIONS = ['LEFT', 'RIGHT', 'SOFT', 'SLAM', 'TURN', 'USE', 'TURNL'];

  // the number pad does the same as the arrow set, unless somebody has taken one of its keys
  var NUMPAD = { Numpad4: 'LEFT', Numpad5: 'SOFT', Numpad6: 'RIGHT', Numpad8: 'TURN', Numpad9: 'SLAM', NumpadEnter: 'SLAM', Numpad7: 'USE', Numpad1: 'TURNL' };

  // Escape and P pause, Tab moves focus, the rest belong to the browser or the system
  function refused(code) {
    return typeof code !== 'string' || !/^[A-Za-z0-9]{1,24}$/.test(code) || code === 'Unidentified' ||
      /^(Escape|Tab|KeyP|CapsLock|ContextMenu|F\d{1,2}|(Meta|Control|Alt|OS)(Left|Right)?)$/.test(code);
  }

  function copySets(sets) {
    var out = {};
    SETS.forEach(function (n) { out[n] = Object.assign({}, (sets && sets[n]) || KEYSETS[n]); });
    return out;
  }

  // letters tried, easy ones first, when the default left-turn key is already somebody's saved key
  var SPARE = 'XVMZCBNQERTYUIOADFGHJKLWS'.split('').map(function (c) { return 'Key' + c; });

  // saved keys are only used when every one is allowed and no key appears twice.
  // Sets saved before there was a left turn get one that nobody else has, after all saved keys are in.
  function cleanSets(sets) {
    var out = copySets(), seen = {}, missing = [];
    if (!sets || typeof sets !== 'object') return out;
    for (var i = 0; i < SETS.length; i++) {
      var from = sets[SETS[i]] || {};
      for (var j = 0; j < ACTIONS.length; j++) {
        var name = ACTIONS[j], code = from[name];
        if (code === undefined) {
          if (name === 'TURNL') { missing.push(SETS[i]); continue; }
          code = KEYSETS[SETS[i]][name];
        }
        if (refused(code) || seen[code]) return copySets();
        seen[code] = true;
        out[SETS[i]][name] = code;
      }
    }
    // every free default first, so that one clash does not push the other sets off theirs
    var clashed = missing.filter(function (n) {
      var code = KEYSETS[n].TURNL;
      if (seen[code]) return true;
      seen[code] = true;
      out[n].TURNL = code;
      return false;
    });
    clashed.forEach(function (n) {
      var code = SPARE.filter(function (c) { return !seen[c]; })[0];
      seen[code] = true;
      out[n].TURNL = code;
    });
    return out;
  }

  // give set/action a new key; whoever had it gets the old one. Returns the other {set, action} or null.
  function assign(sets, set, action, code) {
    if (refused(code)) return null;
    var old = sets[set][action], other = null;
    SETS.forEach(function (n) {
      ACTIONS.forEach(function (a) {
        if (sets[n][a] === code && !(n === set && a === action)) { sets[n][a] = old; other = { set: n, action: a }; }
      });
    });
    sets[set][action] = code;
    return other;
  }

  // keys that would scroll or act on the page while a game is on screen
  var BLOCKED = ['Space', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Enter', 'NumpadEnter',
    'Slash', 'Period', 'Numpad1', 'Quote', 'Backspace', 'PageUp', 'PageDown', 'Home', 'End'];

  function setNames(count) {
    if (count >= 4) return ['A', 'B', 'C', 'D'];
    if (count === 3) return ['A', 'C', 'D'];
    return ['A', 'D'];
  }

  function keysFor(count, custom) {
    var sets = copySets(custom);
    return setNames(count).map(function (name) { return sets[name]; });
  }

  // event.code -> {p, action}. The extras go in first, so a chosen key always wins over them.
  function keyMap(count, custom) {
    var map = Object.create(null);
    var sets = keysFor(count, custom);
    var last = sets.length - 1;
    Object.keys(NUMPAD).forEach(function (code) { map[code] = { p: last, action: ACTION[NUMPAD[code]] }; });
    if (sets.length === 2) map.Space = { p: 0, action: ACTION.SLAM };
    sets.forEach(function (set, p) {
      Object.keys(set).forEach(function (name) { map[set[name]] = { p: p, action: ACTION[name] }; });
    });
    if (count === 1) Object.keys(map).forEach(function (code) { map[code].p = 0; }); // alone, both key sets are yours
    return map;
  }

  /* game controllers, in the browser's standard layout. The left stick always moves too. */
  var PAD_DEFAULT = { LEFT: 14, RIGHT: 15, SOFT: 13, SLAM: 2, TURN: 0, USE: 3, TURNL: 1 };
  var PAD_NAMES = ['Bottom', 'Right', 'Left', 'Top', 'L1', 'R1', 'L2', 'R2', 'Select', 'Start', 'L3', 'R3', 'Pad up', 'Pad down', 'Pad left', 'Pad right', 'Home'];
  var PAD_START = 9;

  // saved controller buttons for four players: whole numbers, never Start, none twice
  function cleanPadMaps(list) {
    return [0, 1, 2, 3].map(function (p) {
      var from = Array.isArray(list) && list[p], seen = {};
      var fine = from && typeof from === 'object' && ACTIONS.every(function (a) {
        var b = from[a], good = typeof b === 'number' && b >= 0 && b < 32 && Math.floor(b) === b && b !== PAD_START && !seen[b];
        seen[b] = true;
        return good;
      });
      var out = {};
      ACTIONS.forEach(function (a) { out[a] = (fine ? from : PAD_DEFAULT)[a]; });
      return out;
    });
  }

  // which controller each player holds: a mix of 0 to 3
  function cleanPadSeats(list) {
    return Array.isArray(list) && list.slice().sort().join() === '0,1,2,3' ? list.slice() : [0, 1, 2, 3];
  }

  function padButtons(gp) {
    return Array.prototype.map.call(gp.buttons || [], function (b) { return !!b && (b.pressed || b.value > 0.5); });
  }

  // the actions a controller is asking for right now
  function padMask(gp, map) {
    var down = padButtons(gp), ax = gp.axes || [], mask = 0;
    ACTIONS.forEach(function (a) { if (down[map[a]]) mask |= ACTION[a]; });
    if (ax[0] < -0.55) mask |= ACTION.LEFT;
    if (ax[0] > 0.55) mask |= ACTION.RIGHT;
    if (ax[1] > 0.65) mask |= ACTION.SOFT;
    return mask;
  }

  function create(opts) {
    var count = (opts && opts.players) || 2;
    var map = keyMap(count, opts && opts.keys);
    var players = [];
    for (var i = 0; i < count; i++) {
      var held = {}, queued = {};
      BITS.forEach(function (b) { held[b] = new Set(); queued[b] = 0; });
      players.push({ held: held, queued: queued });
    }
    var detachers = [];

    function press(p, action, source) {
      var pl = players[p];
      if (!pl || !pl.held[action] || pl.held[action].has(source)) return;
      pl.held[action].add(source);
      if (pl.queued[action] < MAX_QUEUED) pl.queued[action]++;
    }

    function release(source) {
      players.forEach(function (pl) {
        BITS.forEach(function (b) { pl.held[b].delete(source); });
      });
    }

    function releaseAll() {
      players.forEach(function (pl) {
        BITS.forEach(function (b) { pl.held[b].clear(); pl.queued[b] = 0; });
      });
    }

    // forget presses that have not been read yet, keep what is being held
    function flush() {
      players.forEach(function (pl) { BITS.forEach(function (b) { pl.queued[b] = 0; }); });
    }

    function heldMask(p) {
      var pl = players[p], mask = 0;
      if (!pl) return 0;
      BITS.forEach(function (b) { if (pl.held[b].size) mask |= b; });
      return mask;
    }

    function take(p) {
      var pl = players[p], pressed = 0;
      if (!pl) return { held: 0, pressed: 0 };
      BITS.forEach(function (b) {
        if (pl.queued[b] > 0) { pl.queued[b]--; pressed |= b; }
      });
      return { held: heldMask(p), pressed: pressed };
    }

    // onKey(event, isDown, bound) may answer 'eaten' (handled, stop) or 'pass' (leave the key to the page)
    function attachKeys(target, hooks) {
      var onKey = hooks && hooks.onKey;

      function down(e) {
        var code = e.code;
        if (e.key === 'Meta' || code === 'MetaLeft' || code === 'MetaRight') { releaseAll(); return; }
        if (e.ctrlKey || e.altKey || e.metaKey) return;
        var bound = map[code] || null;
        var verdict = onKey ? onKey(e, true, bound) : undefined;
        if (verdict === 'pass') return;
        if (verdict === 'eaten') { e.preventDefault(); return; }
        if (bound || BLOCKED.indexOf(code) >= 0) e.preventDefault();
        if (e.repeat || !bound) return;
        press(bound.p, bound.action, 'key:' + code);
      }

      function up(e) {
        var bound = map[e.code] || null;
        release('key:' + e.code);                    // always, even with a modifier down
        var verdict = onKey ? onKey(e, false, bound) : undefined;
        if (verdict !== 'pass' && (bound || e.code === 'Space')) e.preventDefault();
      }

      target.addEventListener('keydown', down, true);
      target.addEventListener('keyup', up, true);
      detachers.push(function () {
        target.removeEventListener('keydown', down, true);
        target.removeEventListener('keyup', up, true);
      });
    }

    function detach() {
      detachers.splice(0).forEach(function (f) { f(); });
      releaseAll();
    }

    return {
      take: take, press: press, release: release, releaseAll: releaseAll, flush: flush, heldMask: heldMask,
      attachKeys: attachKeys, detach: detach
    };
  }

  var RowdyInput = {
    PAD_NAMES: PAD_NAMES, PAD_START: PAD_START, cleanPadMaps: cleanPadMaps, cleanPadSeats: cleanPadSeats, padButtons: padButtons, padMask: padMask,
    ACTION: ACTION, create: create, KEYSETS: KEYSETS, SETS: SETS, ACTIONS: ACTIONS,
    keysFor: keysFor, setNames: setNames, keyMap: keyMap, copySets: copySets, cleanSets: cleanSets, assign: assign, refused: refused
  };
  if (typeof window !== 'undefined') window.RowdyInput = RowdyInput;
  if (typeof module !== 'undefined' && module.exports) module.exports = RowdyInput;
})();
