// The relay for phones on one Wi-Fi: who has a game open, who joined it, and passing their messages on. It keeps nothing.
export const PICTURES = 8, CODE_LENGTH = 3, SEATS = 4, MAX_MESSAGE = 20000, MAX_ROOMS = 400;

// Devices behind one router share their public address: an IPv4 whole, an IPv6 by its first four groups.
export function netKey(ip) {
  const s = String(ip || '');
  if (!s.includes(':') || s.includes('.')) return s.replace(/^.*:/, '');
  const [head, tail] = s.split('::');
  const groups = head ? head.split(':') : [];
  if (tail !== undefined) {
    const rest = tail ? tail.split(':') : [];
    while (groups.length + rest.length < 8) groups.push('0');
    groups.push(...rest);
  }
  return groups.slice(0, 4).map(g => (parseInt(g, 16) || 0).toString(16)).join(':');
}

export function createHub(random = Math.random) {
  const rooms = new Map();        // code -> {code, net, v, open, seats: [client|null]}
  const lookers = new Set();      // clients on the Join screen

  const tell = (c, m) => { try { c.send(JSON.stringify(m)); } catch { /* it is leaving */ } };
  const who = room => room.seats.map(c => c && { who: c.who });
  const sendPeers = room => room.seats.forEach(c => c && tell(c, { t: 'peers', seats: who(room) }));

  const near = c => [...rooms.values()].filter(r => r.open && r.net === c.net && r.v === c.v && r.seats.includes(null))
    .map(r => ({ code: r.code, n: r.seats.filter(Boolean).length }));
  const showLookers = () => lookers.forEach(c => tell(c, { t: 'rooms', list: near(c) }));

  function newCode() {
    for (let tries = 0; tries < 2000; tries++) {
      const code = Array.from({ length: CODE_LENGTH }, () => Math.floor(random() * PICTURES)).join('');
      if (!rooms.has(code)) return code;
    }
    return null;
  }

  function leave(c) {
    lookers.delete(c);
    const room = c.room;
    if (!room) return;
    c.room = null;
    if (c.seat === 0) {            // no game without the one who runs it
      rooms.delete(room.code);
      room.seats.forEach(g => { if (g && g !== c) { g.room = null; tell(g, { t: 'gone' }); } });
    } else {
      room.seats[c.seat] = null;
      sendPeers(room);
    }
    showLookers();
  }

  function enter(c, room, seat) {
    c.room = room; c.seat = seat;
    room.seats[seat] = c;
    lookers.delete(c);
  }

  function receive(c, text) {
    if (typeof text !== 'string' || text.length > MAX_MESSAGE) return;
    let m;
    try { m = JSON.parse(text); } catch { return; }
    if (!m || typeof m !== 'object') return;
    if (typeof m.v === 'string') c.v = m.v.slice(0, 40);
    if (typeof m.who === 'string') c.who = m.who.slice(0, 20);
    const room = c.room;
    if (m.t === 'look') {
      leave(c); lookers.add(c); tell(c, { t: 'rooms', list: near(c) });
    } else if (m.t === 'host') {
      leave(c);
      const code = rooms.size < MAX_ROOMS && newCode();
      if (!code) return tell(c, { t: 'no', why: 'busy' });
      const made = { code, net: c.net, v: c.v, open: true, seats: Array(SEATS).fill(null) };
      rooms.set(code, made);
      enter(c, made, 0);
      tell(c, { t: 'room', code, seat: 0 });
      sendPeers(made); showLookers();
    } else if (m.t === 'join') {
      const found = rooms.get(String(m.code));
      const seat = found ? found.seats.indexOf(null) : -1;
      if (!found || !found.open) return tell(c, { t: 'no', why: 'none' });
      if (found.v !== c.v) return tell(c, { t: 'no', why: 'old' });
      if (seat < 0) return tell(c, { t: 'no', why: 'full' });
      leave(c);
      enter(c, found, seat);
      tell(c, { t: 'room', code: found.code, seat });
      sendPeers(found); showLookers();
    } else if (!room) {
      return;
    } else if (m.t === 'open' && c.seat === 0) {
      room.open = !!m.open; showLookers();
    } else if (m.t === 'all' && c.seat === 0) {          // the starter's word to everybody else
      room.seats.forEach(g => g && g !== c && tell(g, { t: 'all', d: m.d }));
    } else if (m.t === 'up' && c.seat !== 0) {           // anybody else's word to the starter
      if (room.seats[0]) tell(room.seats[0], { t: 'up', seat: c.seat, d: m.d });
    } else if (m.t === 'leave') {
      leave(c);
    }
  }

  return {
    connect(ip, send) {
      const c = { net: netKey(ip), send, v: '', who: '', room: null, seat: 0 };
      return { message: text => receive(c, text), close: () => leave(c) };
    },
    size: () => rooms.size
  };
}
