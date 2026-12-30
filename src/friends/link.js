/* The line to the relay that joins phones on one Wi-Fi (server/). Only to the address this page came from, or in the Android app to the one game relay. */
(function () {
  'use strict';

  // a page opened from a file, or inside somebody else's page, has no relay beside it
  function possible() {
    return typeof location === 'object' && /^https?:$/.test(location.protocol) && !!window.WebSocket;
  }

  // the Android app (Capacitor) loads the page from the phone itself, so it names the game relay
  var APP_RELAY = 'rowdy-bricks.petroliaschristopher.workers.dev';
  function inApp() {
    return !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  }

  // where somebody else finds the game: on the web (the site this page came from) and in the store (the app's own id)
  function homes() {
    return {
      app: inApp(),
      site: inApp() ? 'https://' + APP_RELAY + '/' : location.origin + location.pathname,
      store: 'https://play.google.com/store/apps/details?id=' + window.RowdyAppId
    };
  }

  // on(message) hears everything; lost() is told once, when the line breaks by itself
  function open(on, lost) {
    var url = (location.protocol === 'https:' ? 'wss:' : 'ws:') + '//' + location.host + '/together';
    if (inApp()) url = 'wss://' + APP_RELAY + '/together';
    var socket, waiting = [], done = false, beat = null;
    function end() {
      if (done) return;
      done = true;
      clearInterval(beat);
      lost();
    }
    try { socket = new window.WebSocket(url); } catch (e) { setTimeout(end, 0); return { send: function () {}, close: function () {} }; }
    socket.onopen = function () {
      waiting.splice(0).forEach(function (t) { socket.send(t); });
      beat = setInterval(function () { socket.send('{}'); }, 30000); // a quiet line gets cut
    };
    socket.onmessage = function (e) {
      var m;
      try { m = JSON.parse(e.data); } catch (err) { return; }
      if (!done && m) on(m);
    };
    socket.onclose = end;
    socket.onerror = end;
    return {
      send: function (m) {
        var text = JSON.stringify(m);
        if (socket.readyState === 1) socket.send(text);
        else if (socket.readyState === 0) waiting.push(text);
      },
      close: function () { done = true; clearInterval(beat); socket.close(); }
    };
  }

  window.RowdyLink = { open: open, possible: possible, homes: homes };
})();
