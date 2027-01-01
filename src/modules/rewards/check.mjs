// What tools/guard.mjs checks of the settings: places that exist, whole numbers above nothing.
export default function check({ read, no, S }) {
  const at = 'src/modules/rewards/rewards.json', set = JSON.parse(read(at));
  const countries = S.GROUPS.filter(g => g.abc).map(g => g.id);
  const places = new Map(S.LIST.map(s => [s.id, countries.includes(s.group)]));
  for (const n of [set.starsPerGame, set.starSeconds, set.price.country, set.price.world, set.price.friend, set.mascotGames, set.demoStars]) if (!Number.isInteger(n) || n < 1) no(at, 'numbers are whole, 1 or more: ' + n);
  for (const id of set.hiddenWorlds) if (places.get(id) !== false) no(at, 'hiddenWorlds: there is no world "' + id + '"');
  for (const id of [...set.openCountries, ...Object.values(set.byLanguage)]) if (places.get(id) !== true) no(at, 'there is no country "' + id + '"');
}
