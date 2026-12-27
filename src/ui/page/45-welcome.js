/* the theme says hello: its pet crosses the screen when you choose it, a short welcome before the match, and company in the window while you get ready */

  var HELLO = 2700, HELLO_TEST = window.__ROWDY_TEST__ && !window.__ROWDY_HELLO__; // the tests skip the welcome unless they ask for it

  function picName(id) {
    var found = PLACES.filter(function (s) { return s.id === id; })[0];
    return found ? found.name : '';
  }

  function crossing(box, id) {
    var pet = el('div', 'pet mv-' + Scenes.petMove(id), box);
    pet.innerHTML = Scenes.pet(id);
  }

  /* ---------- a theme was chosen ---------- */

  var paradeEnd = 0;
  function parade(id) {
    if (!Scenes || id === 'tour') id = Scenes && PLACES.length ? PLACES[Math.floor(Math.random() * PLACES.length)].id : null;
    if (!id) return;
    var picked = document.querySelector('.place input:checked + .place-card');
    var box = $('parade');
    clearTimeout(paradeEnd);
    box.textContent = '';
    if (calm()) return;
    if (picked) { picked.classList.remove('yay'); void picked.offsetWidth; picked.classList.add('yay'); }
    crossing(box, id);
    show(box, true);
    paradeEnd = setTimeout(function () { show(box, false); box.textContent = ''; if (picked) picked.classList.remove('yay'); }, 2600);
  }

  /* ---------- the welcome ---------- */

  // everything drawn as one group stands on its feet and dances; what hangs in the air bobs
  function dance(svgEl) {
    var i = 0;
    Array.prototype.slice.call(svgEl.children).forEach(function (g) {
      if (g.tagName.toLowerCase() !== 'g') return;
      var b = g.getBoundingClientRect(), all = svgEl.getBoundingClientRect();
      if (b.width < 14 || b.width > all.width * 0.6 || b.bottom < 0 || i > 40) return;
      var w = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      w.setAttribute('class', (b.bottom - all.top) / all.height > 0.6 ? 'lv-dance' : 'lv-bob');
      w.style.setProperty('--i', i++);
      svgEl.insertBefore(w, g);
      w.appendChild(g);
    });
  }

  function beatOf(id) {
    var tune = Scenes.tune(id);
    return (60 / (tune ? tune.bpm : 100) * (tune && tune.beats === 3 ? 3 : 2)).toFixed(3) + 's';
  }

  // something big happened: the pet on that window jumps, and another one runs past behind the windows
  var cheerEnd = 0;
  function cheer(p) {
    if (!Scenes || !session || calm()) return;
    var mod = screenOf(p);
    if (mod && mod.sillPet) { mod.sillPet.classList.remove('jump'); void mod.sillPet.offsetWidth; mod.sillPet.classList.add('jump'); }
    var box = session.cheer;
    if (box.firstChild) return;
    crossing(box, session.place);
    clearTimeout(cheerEnd);
    cheerEnd = setTimeout(function () { box.textContent = ''; }, 2600);
  }

  function sayHello() {
    if (HELLO_TEST || !Scenes || !Cast) return;
    var box = $('hello'), id = session.place;
    box.className = '';
    box.style.setProperty('--beat', beatOf(id));
    box.innerHTML = '<div class="hello-back">' + Scenes.backdrop(id) + '</div>';
    crossing(box, id);
    el('b', 'hello-name', box, picName(id));
    var crew = el('div', 'hello-crew', box);
    session.settings.cast.slice(0, session.settings.players).forEach(function (c, i) {
      var one = el('div', 'face perform', crew);
      one.setAttribute('data-move', c);
      one.style.setProperty('--i', i);
      one.innerHTML = '<svg viewBox="-6 -6 132 132">' + Cast.figure(c, 'happy') + '</svg>';
    });
    show(box, true);
    if (!calm()) dance(box.querySelector('svg'));
    ui.hello = ui.wall + (calm() ? 1300 : HELLO);
    say(picName(id), true);
  }

  // over by itself, or as soon as anybody touches anything
  function endHello(now) {
    if (!ui.hello) return;
    ui.hello = 0;
    var box = $('hello');
    if (session) session.input.flush();
    if (now || calm()) { show(box, false); box.textContent = ''; return; }
    box.classList.add('leave');
    setTimeout(function () { if (!ui.hello) { show(box, false); box.textContent = ''; } }, 460);
  }

  /* ---------- company in the window until the match starts ---------- */

  function buildWaiting(mod) {
    if (!Scenes || !Cast) return;
    var w = mod.wait = el('div', 'company live' + (mod.p % 2 ? ' other' : ''), mod.win);
    w.setAttribute('aria-hidden', 'true');
    w.style.setProperty('--i', mod.p * 2);
    el('div', 'w-porch', w).innerHTML = Scenes.porch(session.place);
    mod.waitWho = el('div', 'w-who face', w);
    mod.waitWho.innerHTML = '<svg viewBox="-6 -6 132 132">' + Cast.figure(session.settings.cast[mod.p], 'idle') + '</svg>';
    el('div', 'w-pet' + (/fly|swim|float/.test(Scenes.petMove(session.place)) ? ' up' : ''), w).innerHTML = Scenes.pet(session.place);
  }

  function renderWaiting() {
    var on = ui.screen === 'ready';
    session.mods.forEach(function (mod) {
      if (!mod.wait) return;
      setClass(mod.wait, 'gone', !on);
      if (!on) return;
      var room = mod.win.clientHeight - mod.shutter.offsetHeight;
      mod.wait.style.height = Math.max(0, room) + 'px';
      mod.wait.style.setProperty('--h', Math.max(0, room) + 'px');
      setClass(mod.wait, 'tight', room < 54);
      if (session.ready[mod.p] && !mod.waitHappy) { // ready: it does its own move, and the pet jumps
        mod.waitHappy = true;
        var c = session.settings.cast[mod.p];
        mod.waitWho.innerHTML = '<svg viewBox="-6 -6 132 132">' + Cast.figure(c, 'happy') + '</svg>';
        mod.waitWho.setAttribute('data-move', c);
        setClass(mod.wait, 'yay', true);
        if (!calm()) mod.waitWho.classList.add('perform');
      }
    });
  }
