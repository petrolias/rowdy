/* Hidden worlds and hidden mascots: what a finished game gives, what is open and how it is kept. No page, no game: only a storage and a "world" handed in. */
(function (root) {
  'use strict';
  var KEY = 'rowdy.rewards';

  function stored(storage, key) {
    try { return JSON.parse(storage.getItem(key)); } catch (e) { return null; }
  }
  function list(x) { return Array.isArray(x) ? x.slice() : []; }
  function unique(x) { return x.filter(function (v, i) { return x.indexOf(v) === i; }); }

  // what a device played before this existed stays open, and counts for the mascots
  function earlier(storage, set) {
    var album = stored(storage, set.kept.album) || {}, have = album.have || {}, games = album.games || {};
    var chosen = (stored(storage, set.kept.settings) || {}).theme;
    var open = unique(list(have.countries).concat(list(have.pets), list(stored(storage, set.kept.passport)), chosen ? [chosen] : []));
    var friends = unique(list(have.friends).concat(list((stored(storage, set.kept.settings) || {}).cast)));
    var plays = {};
    [games.countries, games.pets].forEach(function (g) { Object.keys(g || {}).forEach(function (id) { plays[id] = g[id]; }); });
    return { stars: 0, open: open, friends: friends, plays: plays };
  }

  function read(storage, set) {
    var raw = stored(storage, KEY);
    if (!raw) return earlier(storage, set);
    return { stars: raw.stars > 0 ? Math.floor(raw.stars) : 0, open: list(raw.open), friends: list(raw.friends), plays: raw.plays || {} };
  }
  function write(storage, state) {
    try { storage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage is not available here */ }
  }

  // hidden at the start: the listed worlds, and every country not listed as open (or not the one of the language)
  function hidden(set, place, lang) {
    if (!place) return false;
    if (!place.country) return set.hiddenWorlds.indexOf(place.id) >= 0;
    return set.openCountries.indexOf(place.id) < 0 && set.byLanguage[lang] !== place.id;
  }
  function isOpen(set, state, place, lang) { return !hidden(set, place, lang) || state.open.indexOf(place.id) >= 0; }
  function price(set, place) { return set.price[place.country ? 'country' : 'world']; }

  // a character is open when its group starts open (openFriends), or it was bought or played
  function friendOpen(set, state, friend) { return set.openFriends.indexOf(friend.group) >= 0 || state.friends.indexOf(friend.id) >= 0; }

  function mascotOpen(set, state, placeId) { return (state.plays[placeId] || 0) >= set.mascotGames; }

  // a finished game in a place: the count, and the stars when it was played long enough. Says what came of it
  function finish(storage, set, placeId, seconds) {
    var state = read(storage, set), before = state.stars;
    if (!placeId) return { stars: before, gained: 0, mascot: false, state: state };
    var had = mascotOpen(set, state, placeId);
    var gained = seconds >= set.starSeconds ? set.starsPerGame : 0;
    state.stars += gained;
    state.plays[placeId] = (state.plays[placeId] || 0) + 1;
    write(storage, state);
    return { stars: state.stars, gained: gained, mascot: !had && mascotOpen(set, state, placeId), state: state };
  }

  // pay a price and add the id to a list; false when there are not stars enough, or it is there already
  function buy(storage, set, listName, id, cost) {
    var state = read(storage, set);
    if (state[listName].indexOf(id) >= 0 || state.stars < cost) return false;
    state.stars -= cost;
    state[listName].push(id);
    write(storage, state);
    return true;
  }
  function unlock(storage, set, place) { return buy(storage, set, 'open', place.id, price(set, place)); }
  function unlockFriend(storage, set, friend) { return buy(storage, set, 'friends', friend.id, set.price.friend); }

  root.RowdyRewards = { KEY: KEY, read: read, write: write, hidden: hidden, isOpen: isOpen, price: price, mascotOpen: mascotOpen, friendOpen: friendOpen,
    finish: finish, unlock: unlock, unlockFriend: unlockFriend };
})(globalThis);
