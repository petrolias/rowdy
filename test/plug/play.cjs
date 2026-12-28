// Run inside a copy of the game (test/plug.test.mjs): every game type with every block set is played by the computer.
// Prints what was seen, as JSON.
const path = require('node:path'), from = f => require(path.join(process.cwd(), 'src', f));
const E = from('core/engine.js'), Bot = from('computer/bot.js');
const seen = {};
for (const mode of E.MODES) {
  for (const set of E.BLOCK_SETS) {
    const match = E.createMatch({ mode, players: E.GAMES.find(g => g.id === mode).players[0], seed: 7, blocks: set.id });
    const brains = match.players.map(() => ({ level: 'expert' })), events = new Set(), blocks = new Set();
    while (!match.over && match.tick < 60 * 240) {
      for (const e of E.step(match, brains.map((b, p) => Bot.think(match, p, b)))) events.add(e.type);
      for (const p of match.players) if (p.piece) blocks.add(E.PIECES.find(x => x.id === p.piece.type).name);
    }
    seen[mode + '/' + set.id] = { ticks: match.tick, events: [...events], blocks: [...blocks] };
  }
}
process.stdout.write(JSON.stringify({ modes: E.MODES, skills: E.SKILLS.map(s => s.id), seen }));
