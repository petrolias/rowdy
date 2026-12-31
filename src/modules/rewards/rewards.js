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
    var plays = {};
    [games.countries, games.pets].forEach(function (g) { Object.keys(g || {}).forEach(function (id) { plays[id] = g[id]; }); });
    return { stars: 0, open: open, plays: plays };
  }

  function read(storage, set) {
    var raw = stored(storage, KEY);
    if (!raw) return earlier(storage, set);
    return { stars: raw.stars > 0 ? Math.floor(raw.stars) : 0, open: list(raw.open), plays: raw.plays || {} };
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

  function mascotOpen(set, state, placeId) { return (state.plays[placeId] || 0) >= set.mascotGames; }

  // a finished game in a place: the stars and the count. Says what came of it
  function finish(storage, set, placeId) {
    var state = read(storage, set), before = state.stars;
    if (!placeId) return { stars: before, gained: 0, mascot: false, state: state };
    var had = mascotOpen(set, state, placeId);
    state.stars += set.starsPerGame;
    state.plays[placeId] = (state.plays[placeId] || 0) + 1;
    write(storage, state);
    return { stars: state.stars, gained: set.starsPerGame, mascot: !had && mascotOpen(set, state, placeId), state: state };
  }

  // open a hidden place for its price; false when there are not stars enough
  function unlock(storage, set, place) {
    var state = read(storage, set), cost = price(set, place);
    if (state.open.indexOf(place.id) >= 0 || state.stars < cost) return false;
    state.stars -= cost;
    state.open.push(place.id);
    write(storage, state);
    return true;
  }

  root.RowdyRewards = { KEY: KEY, read: read, write: write, hidden: hidden, isOpen: isOpen, price: price, mascotOpen: mascotOpen, finish: finish, unlock: unlock };
})(globalThis);
