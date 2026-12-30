/* the numbers a game lets the players pick, on its card: a tap or a sideways slide along a bar */

  // one bar for each choice; the choices marked as a track share one, and stand on it as flags
  function choiceBars(card, choices, redraw) {
    var track = choices.filter(function (c) { return c.track; });
    choices.filter(function (c) { return !c.track; }).forEach(function (c) { choiceBar(card, [c], redraw); });
    if (track.length) choiceBar(card, track, redraw);
  }

  // what is marked is used when nothing is touched
  function chosenValue(c) { return c.pick.indexOf(settings.choices[c.key]) >= 0 ? settings.choices[c.key] : c.first; }

  function choiceBar(card, choices, redraw) {
    var flagged = choices[0].track, slide = el('div', flagged ? 'slide track' : 'slide', card);
    if (!flagged) el('span', 'sign', slide).innerHTML = choices[0].sign;
    var row = el('div', 'stops', slide), rail = flagged ? el('span', 'rail', row) : null, fill = rail && el('i', '', rail);
    var values = [], stops = [];
    choices.forEach(function (c) { c.pick.forEach(function (v) { if (values.indexOf(v) < 0) values.push(v); }); });
    values.sort(function (a, b) { return a - b; });
    var flags = flagged ? choices.map(function (c) { var f = el('span', 'flag', row); f.innerHTML = c.sign; return f; }) : [];
    values.forEach(function (value) {
      var c = choices.filter(function (o) { return o.pick.indexOf(value) >= 0; })[0];
      var b = button('stop', row, value + c.unit);
      b.setAttribute('data-choice', c.key);
      b.setAttribute('data-at', c.key + value);
      b.setAttribute('aria-label', Lang.tr(c.label) + ' ' + value);
      hoverText(b, c.label);
      b.addEventListener('click', function () { Sound.unlock(); set(c, value); keep(); });
      stops.push({ b: b, c: c, value: value });
    });

    // where a value stands on the bar, in percent of its width; the rail starts 8% in
    function at(value) { return (values.indexOf(value) + .5) / values.length * 100; }
    function paint() {
      stops.forEach(function (s) { s.b.setAttribute('aria-pressed', String(chosenValue(s.c) === s.value)); });
      flags.forEach(function (f, i) { f.style.left = at(chosenValue(choices[i])) + '%'; });
      if (!fill) return;
      var from = (at(chosenValue(choices[0])) - 8) / .84, to = (at(chosenValue(choices[choices.length - 1])) - 8) / .84;
      fill.style.left = from + '%';
      fill.style.width = (to - from) + '%';
    }
    function set(c, value) {
      if (chosenValue(c) === value) return;
      Sound.play('tick');
      settings.choices[c.key] = value;
      paint();
    }
    function keep() { saveSettings(); redraw(); }

    // the card is not drawn again while the finger slides, only when it lifts
    var held = null;
    function middle(s) { var r = s.b.getBoundingClientRect(); return r.left + r.width / 2; }
    function nearest(list, x) { return list.reduce(function (a, b) { return Math.abs(middle(b) - x) < Math.abs(middle(a) - x) ? b : a; }); }
    slide.addEventListener('pointerdown', function (e) { e.stopPropagation(); held = { x: e.clientX, c: null }; }); // or the carousel turns
    slide.addEventListener('pointermove', function (e) {
      if (!held || !e.buttons) { held = null; return; }
      if (!held.c) {
        if (Math.abs(e.clientX - held.x) < 8) return;
        // the slide takes the flag that stood nearest to where it began
        held.c = nearest(stops.filter(function (s) { return chosenValue(s.c) === s.value; }), held.x).c;
        slide.setPointerCapture(e.pointerId);
        Sound.unlock();
      }
      set(held.c, nearest(stops.filter(function (s) { return s.c === held.c; }), e.clientX).value);
    });
    function lift() { var slid = held && held.c; held = null; if (slid) keep(); }
    slide.addEventListener('pointerup', lift);
    slide.addEventListener('pointercancel', lift);
    paint();
  }
