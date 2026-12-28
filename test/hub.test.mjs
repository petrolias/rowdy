// The relay for phones on one Wi-Fi: who sees which game, who gets a seat, and what is passed on.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHub, netKey } from '../server/hub.mjs';

function device(hub, ip = '1.2.3.4', who = 'moon') {
  const got = [];
  const line = hub.connect(ip, t => got.push(JSON.parse(t)));
  return {
    got, close: line.close,
    say: (t, more) => line.message(JSON.stringify({ t, v: '1', who, ...more })),
    last: kind => got.filter(m => m.t === kind).at(-1)
  };
}

test('one network: the whole IPv4 address, the first half of an IPv6 one', () => {
  assert.equal(netKey('1.2.3.4'), '1.2.3.4');
  assert.equal(netKey('2a02:587:1:2:aaaa::1'), netKey('2a02:0587:0001:0002:bbbb:cccc:dddd:eeee'));
  assert.notEqual(netKey('2a02:587:1:2::1'), netKey('2a02:587:1:3::1'));
  assert.equal(netKey('::ffff:1.2.3.4'), '1.2.3.4');
});

test('a game shows up only on the same Wi-Fi, and its three pictures join it from anywhere', () => {
  const hub = createHub();
  const near = device(hub), far = device(hub, '9.9.9.9');
  near.say('look'); far.say('look');
  const host = device(hub);
  host.say('host');
  const code = host.last('room').code;
  assert.match(code, /^[0-7]{3}$/);
  assert.deepEqual(near.last('rooms').list, [{ code, n: 1 }]);
  assert.deepEqual(far.last('rooms').list, []);
  far.say('join', { code });
  assert.equal(far.last('room').seat, 1);
});

test('four seats, and no joining once the game runs or with another version', () => {
  const hub = createHub();
  const host = device(hub);
  host.say('host');
  const code = host.last('room').code;
  const guests = [1, 2, 3, 4].map(() => device(hub));
  guests.forEach(g => g.say('join', { code }));
  assert.deepEqual(guests.map(g => g.last('room')?.seat), [1, 2, 3, undefined]);
  assert.equal(guests[3].last('no').why, 'full');
  guests[0].close();
  host.say('open', { open: false });
  guests[3].say('join', { code });
  assert.equal(guests[3].last('no').why, 'none');
  host.say('open', { open: true });
  const old = device(hub);
  old.say('join', { code, v: '0' });
  assert.equal(old.last('no').why, 'old');
});

test('words go from the starter to all and from a guest to the starter; the starter leaving ends it', () => {
  const hub = createHub();
  const host = device(hub), a = device(hub), b = device(hub);
  host.say('host');
  const code = host.last('room').code;
  a.say('join', { code }); b.say('join', { code });
  host.say('all', { d: 'x' });
  assert.equal(a.last('all').d, 'x'); assert.equal(b.last('all').d, 'x');
  a.say('up', { d: 'y' });
  assert.deepEqual(host.last('up'), { t: 'up', seat: 1, d: 'y' });
  a.say('all', { d: 'cheat' });
  assert.equal(b.last('all').d, 'x');
  host.close();
  assert.equal(a.last('gone').t, 'gone');
  assert.equal(hub.size(), 0);
});

test('nonsense is ignored', () => {
  const hub = createHub();
  const line = hub.connect('1.1.1.1', () => { throw new Error('closed'); });
  for (const bad of ['', '{', 'null', '7', '{"t":"all"}', 'x'.repeat(30000)]) line.message(bad);
  line.message('{"t":"host"}');
  line.close();
  assert.equal(hub.size(), 0);
});
