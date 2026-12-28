/* Rowdy engine: pure, deterministic rules. No DOM, no clock, no Math.random.
 * Everything inside a match is plain JSON, so it can be saved and resumed mid-game.
 * One call to step() is one tick (60 per second). All durations are in ticks.
 * The parts: pieces.js, board.js, junk.js, pocket.js, falling.js here; src/skills/, src/modes/, src/balance/. */
(function () {
  'use strict';

  if (typeof require === 'function' && typeof module !== 'undefined') { // in tests and tools
    require('./pieces.js');
    require('./board.js');
    require('./junk.js');
    require('./pocket.js');
    require('./falling.js');
  }
  var Core = globalThis.RowdyCore;
  var BALANCE = globalThis.RowdyBalance || require('../balance/read.js').load();
  var SKILL_FILES = globalThis.RowdySkills || require('../skills/_list.js');
  var MODE_FILES = globalThis.RowdyModes || require('../modes/_list.js');

  // B: the numbers of src/balance/balance.json, or another set shaped like it
  function build(game, B) {
    B = B || BALANCE;
    function sec(s) { return Math.round(s * 60); } // seconds to ticks

    var ACTION = { LEFT: 1, RIGHT: 2, SOFT: 4, SLAM: 8, TURN: 16, USE: 32, TURNL: 64 };
    // board codes: 1.. are the pieces, in the order of src/blocks/blocks.json
    var CELL = { SOLID: 20, JUNK: 21, POTATO: 25 };

    var common = B.common, gameTypes = {};
    B.gameTypes.forEach(function (gameType) { gameTypes[gameType.name] = gameType; });

    var K = {
      game: game, common: common, gameTypes: gameTypes, sec: sec, ACTION: ACTION, W: game.w, H: game.h, HIDDEN: 4, TICK_HZ: 60,
      SOLID: CELL.SOLID, JUNK_BASE: CELL.JUNK, POTATO_JUNK: CELL.POTATO,
      WAIT_TICKS: 6, CLEAR_TICKS: 18
    };
    K.addScore = function (match, player, points) {
      if (match.shared) match.score += points;
      else player.score += points;
    };
    Core.pieces(K);
    Core.board(K);
    Core.junk(K);
    Core.pocket(K);
    Core.falling(K);

    K.SKILL_LIST = SKILL_FILES.list.map(function (file) { return file.make(K); });
    K.SKILLS = {};
    K.SKILL_LIST.forEach(function (skill) { K.SKILLS[skill.id] = skill; });
    var RULES = K.RULES = {};
    var modeList = MODE_FILES.list.map(function (file) { return file.make(K); });
    modeList.forEach(function (mode) {
      mode.players = gameTypes[mode.id].players;
      mode.floorRises = gameTypes[mode.id].floorRises;
      RULES[mode.id] = mode;
    });
    var MODES = modeList.map(function (mode) { return mode.id; });

    var H = K.H, W = K.W, HIDDEN = K.HIDDEN, LEVEL_TICKS = sec(common.fall.secondsPerLevel);

    // ---------- match ----------

    function fail(message) { throw new RangeError('createMatch: ' + message); }

    function isWhole(v, max) { return typeof v === 'number' && Math.floor(v) === v && v >= 0 && v <= max; }

    function readHandling(handling) {
      var das = 10, arr = 2;
      if (handling !== undefined && handling !== null) {
        if (typeof handling !== 'object') fail('bad handling');
        if (handling.das !== undefined) das = handling.das;
        if (handling.arr !== undefined) arr = handling.arr;
      }
      if (!isWhole(das, 600) || !isWhole(arr, 600)) fail('das and arr must be whole numbers of ticks');
      return { das: das, arr: arr };
    }

    function emptyField(cols) {
      var board = [], links = [], goods = [];
      for (var i = 0; i < cols * H; i++) { board.push(0); links.push(0); goods.push(0); }
      return { board: board, links: links, goods: goods, boardRev: 0, pocket: [] };
    }

    function newPlayer(match, id, count, easy) {
      var seed = match.seed;
      var player = {
        id: id, alive: true, place: null, easy: easy,
        score: 0, nextGoods: [],
        effects: { rush: null, cloud: null, press: null },
        piece: null, next: [], state: 'wait', timer: 0,
        clearRows: [], streak: 0, target: match.shared ? null : (id + 1) % count,
        queue: [], clock: null, solidOwed: 0,
        motion: {
          fall: 0, lock: 0, resets: common.fall.lockResetMoves, lowest: 0, spawnTick: 0, lockTick: 0,
          softArmed: false, down: 0, dir: 0, charge: 0, buffer: 0, slot: null,
          doomed: false,
          plain: match.blocks === 'plain', drawn: 0, rngGood: (seed ^ 0x2545F491) >>> 0
        },
        bag: [], rngPiece: seed >>> 0, rngHole: (seed ^ 0x9E3779B9) >>> 0,
        stats: {
          pieces: 0, lines: 0, sent: 0, blocked: 0, landed: 0, voided: 0, created: 0,
          bestStreak: 0, cellsLocked: 0, cellsAdded: 0, cellsRemoved: 0
        }
      };
      // Own bricks for everybody, unless the balance says this game gives all the same.
      if (!gameTypes[match.mode].sameBricksForAll) player.rngPiece = (seed + id * 0x6C8E9CF5) >>> 0;
      if (!match.shared) { // in Together the board is the shared one
        var field = emptyField(W);
        Object.keys(field).forEach(function (k) { player[k] = field[k]; });
      }
      player.bag = K.firstBag(player);
      K.fillNext(match, player);
      return player;
    }

    function createMatch(config) {
      if (!config || typeof config !== 'object') fail('missing config');
      if (MODES.indexOf(config.mode) < 0) fail('unknown mode');
      var rules = RULES[config.mode], list = config.players;
      if (typeof list === 'number') list = Array.apply(null, Array(list)).map(function () { return {}; });
      if (!Array.isArray(list) || list.length < rules.players[0] || list.length > rules.players[1]) fail(rules.players.join(' to ') + ' players');
      if (!isWhole(config.seed, 4294967295)) fail('seed must be a uint32');
      var match = {
        v: 2, mode: config.mode, seed: config.seed, tick: 0, level: 0, over: false, winner: null,
        squeeze: false, nextSqueezeTick: rules.floorRises ? sec(rules.floorRises.floorRiseAfterSeconds) : -1,
        handling: readHandling(config.handling), skills: config.skills !== false,
        blocks: config.blocks === 'plain' ? 'plain' : 'all',
        rngMode: (config.seed ^ 0x5851F42D) >>> 0,
        bomb: null, shared: null, score: 0, rows: 0, players: []
      };
      if (rules.together) {
        var widths = gameTypes[config.mode].mechanics.coopColumns;
        var coopColumns = Array.isArray(widths) ? widths[list.length - 1] : widths;
        match.shared = emptyField(coopColumns);
        match.shared.cols = coopColumns;
        match.shared.clearRows = [];
        match.shared.timer = 0;
        match.shared.clearBy = 0;
        match.shared.hooked = 0;
      }
      for (var i = 0; i < list.length; i++) {
        var seat = list[i];
        if (!seat || typeof seat !== 'object') fail('bad player');
        match.players.push(newPlayer(match, i, list.length, !!(seat.easy || (config.easy && config.easy[i]))));
      }
      rules.init(match);
      match.players.forEach(function (player) { K.spawn(match, player, []); });
      return match;
    }

    // ---------- step ----------

    function advanceTime(match, events) {
      match.tick++;
      if (match.shared) return; // there the level comes from the rows
      var level = Math.floor(match.tick / LEVEL_TICKS);
      if (level !== match.level) {
        match.level = level;
        events.push({ type: 'levelUp', p: null, level: level });
      }
    }

    function readInput(input) {
      var use = input ? input.use : null;
      return {
        held: input ? input.held | 0 : 0,
        pressed: input ? input.pressed | 0 : 0,
        use: isWhole(use, common.skillsPocket.slots - 1) ? use : null
      };
    }

    function playPieces(match, inputs, events) {
      var locks = { clears: [], plain: [], uses: [] };
      match.players.forEach(function (player, i) {
        if (!player.alive) return;
        var input = readInput(inputs && inputs[i]);
        if (player.piece) K.fallingInput(match, player, input, events, locks);
        else K.idleInput(match, player, input);
      });
      return locks;
    }

    // Solid rows rise and junk falls only for players who just locked without clearing, so never into a falling piece.
    function settleRows(match, plain, events) {
      plain.forEach(function (lock) {
        var player = match.players[lock.p];
        var risen = player.solidOwed;
        addSolidRows(player, events);
        if (lock.lowest - risen < HIDDEN) K.overflow(player); // the whole piece ended up above the window
        if (!player.motion.doomed) K.dropJunk(match, player, events);
      });
    }

    function addSolidRows(player, events) {
      while (player.solidOwed > 0) {
        player.solidOwed--;
        var row = [];
        for (var x = 0; x < W; x++) row.push(K.SOLID);
        if (K.insertRow(player, H, row, player.stats)) K.overflow(player);
        events.push({ type: 'squeezeRow', p: player.id });
      }
    }

    function squeezeTimer(match, events) {
      var rules = RULES[match.mode];
      if (!rules.floorRises || match.tick < match.nextSqueezeTick) return;
      if (!match.squeeze) {
        match.squeeze = true;
        events.push({ type: 'squeezeStart', p: null });
      }
      match.players.forEach(function (p) { if (p.alive) p.solidOwed++; });
      match.nextSqueezeTick += sec(common.floorRiseSeconds);
    }

    function finishTimers(match, events) {
      match.players.forEach(function (player) {
        var m = player.motion;
        if (!player.alive || m.doomed || player.piece || m.lockTick === match.tick) return;
        player.timer--;
        if (player.timer > 0) return;
        if (player.state === 'clearing') {
          K.collectSkills(match, player, player.clearRows, events);
          K.removeRows(player, player.clearRows, player.stats);
          player.clearRows = [];
          player.state = 'wait';
          addSolidRows(player, events);
          if (m.doomed) return;
        }
        K.spawn(match, player, events);
      });
    }

    function step(match, inputs) {
      if (match.over) return [];
      var events = [], rules = RULES[match.mode];
      advanceTime(match, events);
      var locks = playPieces(match, inputs, events);
      if (locks.clears.length) rules.onClears(match, locks.clears, events);
      K.sendSkills(match, locks.uses, events);
      settleRows(match, locks.plain, events);
      K.tickEffects(match, events);
      rules.onTick(match, events);
      squeezeTimer(match, events);
      finishTimers(match, events);
      rules.judge(match, events); // who is out, is it over
      return events;
    }

    function hash(match) {
      var text = JSON.stringify(match);
      var a = 0x811c9dc5, b = 0x01000193;
      for (var i = 0; i < text.length; i++) {
        var c = text.charCodeAt(i);
        a = Math.imul(a ^ c, 0x01000193);
        b = Math.imul(b ^ c, 0x85ebca6b);
      }
      return ('0000000' + (a >>> 0).toString(16)).slice(-8) + ('0000000' + (b >>> 0).toString(16)).slice(-8);
    }

    return {
      TICK_HZ: K.TICK_HZ, W: W, H: H, HIDDEN: HIDDEN,
      ACTION: ACTION, CELL: CELL,
      MODES: MODES,
      PIECES: game.pieces,
      SKILLS: K.SKILL_LIST.map(function (s) { return { id: s.id, name: s.name, target: s.target, games: s.games.slice() }; }),
      createMatch: createMatch,
      step: step,
      cellsOf: K.cellsOf,
      eyeCell: function (type) { return K.FACE_CELL[type - 1]; },
      ghostY: K.ghostY,
      collides: K.collides,
      hash: hash
    };
  }

  var RowdyEngine = build(Core.GAME);
  RowdyEngine.build = build;

  if (typeof window !== 'undefined') window.RowdyEngine = RowdyEngine;
  else globalThis.RowdyEngine = RowdyEngine;
  if (typeof module !== 'undefined' && module.exports) module.exports = RowdyEngine;
})();
