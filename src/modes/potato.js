/* Hot potato: one potato, one fuse. Clear a row to throw it on. No rows fly. Bricks: to the next player, only bombs. Rowdy: to anyone, all skills. */
RowdyModes.add('potato', 3, function (K) {
  'use strict';
  var easy = K.common.easy, mechanics = K.gameTypes.potato.mechanics, blast = mechanics.blast, H = K.H, W = K.W, randomInt = K.randomInt, sec = K.sec;

  var rivalFuseSecondsCut = mechanics.rowClear.hotPotato.rivalFuseSecondsCut;
  var GAP = sec(mechanics.potatoGapSeconds), FUSE = sec(mechanics.potatoFuseSeconds), MIN_FUSE = sec(mechanics.potatoMinFuseSeconds);
  // bomb.nextTick: when the next potato comes. The first one waits for a cleared row.
  var NOT_YET = -1, AT_ONCE = 0;

  function stackHeight(player) { return H - K.topRow(player); }

  function chooseBombHolder(match) {
    var living = match.players.filter(function (p) { return p.alive; });
    if (match.bomb.nextTick !== AT_ONCE) { // every later bomb goes to the lowest stack
      var low = Math.min.apply(null, living.map(stackHeight));
      living = living.filter(function (p) { return stackHeight(p) === low; });
    }
    return living[randomInt(match, 'rngMode', living.length)].id;
  }

  function removeBomb(match) {
    var bomb = match.bomb;
    bomb.live = false;
    bomb.holder = null;
    bomb.fuse = 0;
    bomb.nextTick = match.tick + GAP;
  }

  function explode(match, events) {
    var bomb = match.bomb, player = match.players[bomb.holder];
    var rows = Math.min(blast.maxRowsPerBlast, blast.firstBlastRows + blast.extraRowsPerBlast * bomb.booms);
    var accepted = player.easy ? Math.ceil(rows * easy.attacks) : rows;
    player.stats.created += rows;
    player.stats.voided += rows - accepted;
    bomb.booms++;
    K.queueJunk(player, accepted, null, match.tick);
    events.push({ type: 'boom', p: player.id, rows: accepted });
    removeBomb(match);
  }

  // Bricks: to the next living rival. Rowdy: to any living rival.
  // A boomerang throws it straight back.
  function passBomb(match, holder, events) {
    var bomb = match.bomb, n = match.players.length, rivals = [];
    bomb.fuse = Math.max(bomb.fuse, MIN_FUSE);
    for (var k = 1; k < n; k++) if (match.players[(holder + k) % n].alive) rivals.push((holder + k) % n);
    if (!rivals.length) return;
    var j = rivals[match.blocks === 'plain' ? 0 : randomInt(match, 'rngMode', rivals.length)];
    match.players[holder].stats.sent++;
    events.push({ type: 'attack', p: holder, to: j, kind: 'potato', amount: bomb.fuse });
    if (!K.boomerang(match, match.players[j], holder, 'potato', events)) bomb.holder = j;
  }

  return {
    name: 'Hot potato',
    init: function (match) {
      match.bomb = { live: false, holder: null, fuse: 0, booms: 0, nextTick: NOT_YET };
    },
    onClears: function (match, clears, events) {
      var bomb = match.bomb;
      if (!bomb.live) {
        if (bomb.nextTick === NOT_YET) bomb.nextTick = AT_ONCE;
        return;
      }
      var holder = bomb.holder;
      // first the holder's pass, then everyone else's cuts
      if (clears.some(function (c) { return c.p === holder; })) passBomb(match, holder, events);
      clears.forEach(function (clear) {
        if (clear.p === holder) return;
        var cut = Math.min(sec(rivalFuseSecondsCut[match.players.length - 1][clear.n]), Math.max(0, bomb.fuse - MIN_FUSE));
        if (cut <= 0) return;
        bomb.fuse -= cut;
        events.push({ type: 'fuseCut', p: bomb.holder, amount: cut });
      });
    },
    onTick: function (match, events) {
      var bomb = match.bomb;
      if (bomb.live) {
        bomb.fuse--;
        if (bomb.fuse <= 0) explode(match, events);
      } else if (bomb.nextTick !== NOT_YET && match.tick >= bomb.nextTick) {
        bomb.holder = chooseBombHolder(match);
        bomb.live = true;
        bomb.fuse = FUSE;
        events.push({ type: 'bombNew', p: bomb.holder });
      }
    },
    onOut: function (match, player) {
      if (match.bomb.live && match.bomb.holder === player.id) removeBomb(match);
    }
  };
});
