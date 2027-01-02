/* Sill walker: what may move along the sill to the next level in place of the pet: the player's character to a door,
 * a snail, a parcel, or a flower that grows. The drawings are here; the level bar puts them on the sill. */
(function () {
  'use strict';
  var I = ' stroke="#0E3B32" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';

  function svg(body) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 104">' + body + '</svg>'; }

  var SNAIL = svg('<path d="M10 92h74q22 0 22-26l-2-14q-2-9-11-9t-9 12v17H28Z" fill="#9FD88B"' + I + '/>' +
    '<circle cx="48" cy="58" r="33" fill="#FF9D86"' + I + '/><path d="M48 58q10-2 9 8t-15 9q-16-4-12-20t23-16q20 3 20 21" fill="none"' + I + '/>' +
    '<path d="M88 45l-5-22M100 45l8-20" fill="none"' + I + '/><circle cx="83" cy="20" r="7" fill="#FFFFFF"' + I + '/><circle cx="109" cy="22" r="7" fill="#FFFFFF"' + I + '/>');
  var PARCEL = svg('<rect x="22" y="22" width="76" height="72" rx="8" fill="#E8B878"' + I + '/><path d="M60 22v72M22 56h76" fill="none" stroke="#F2607D" stroke-width="11"/>' +
    '<path d="M60 22q-28-26-22-4t22 4q28-26 22-4t-22 4Z" fill="#F2607D"' + I + '/>');
  var POT = svg('<g class="grow"><path d="M60 66V26" fill="none"' + I + '/><path d="M60 52q-22 0-24-14 20-4 24 14Zm0-8q20 0 24-14-20-4-24 14Z" fill="#7EC96B"' + I + '/>' +
    '<g fill="#F78FC4"' + I + '><circle cx="60" cy="10" r="10"/><circle cx="46" cy="22" r="10"/><circle cx="74" cy="22" r="10"/><circle cx="60" cy="33" r="10"/></g>' +
    '<circle cx="60" cy="22" r="8" fill="#FFD93D"' + I + '/></g><path d="M36 66h48l-7 34H43Z" fill="#D9713C"' + I + '/><rect x="31" y="60" width="58" height="12" rx="4" fill="#E8864F"' + I + '/>');

  function door(number) {
    return svg('<path d="M30 100V26q0-20 30-20t30 20v74Z" fill="#FFD93D"' + I + '/><text x="60" y="66" text-anchor="middle" font-size="40" font-weight="700" fill="#0E3B32">' + number + '</text>');
  }

  globalThis.RowdyFx.add('sillWalker', {
    KINDS: ['friend', 'snail', 'parcel', 'flower'],
    // the drawing that moves; friend: the whole body of the player's character
    picture: function (kind, friend) { return { friend: friend, snail: SNAIL, parcel: PARCEL, flower: POT }[kind]; },
    door: door,
    // where it stands, 0 to 1, when the level is `part` done: the snail sprints at the end, the flower stays put
    place: function (kind, part) {
      if (kind === 'flower') return 0.94;
      if (kind === 'snail') return part < 0.8 ? part * 0.7 : 0.56 + (part - 0.8) * 2.2;
      return part;
    }
  });
})();
