/* The line to the relay that joins phones on one Wi-Fi (server/). Only to the address this page came from. */
(function () {
  'use strict';

  // a page opened from a file, or inside somebody else's page, has no relay beside it
  function possible() {
    return typeof location === 'object' && /^https?:$/.test(location.protocol) && !!window.WebSocket;
  }

  // on(message) hears everything; lost() is told once, when the line breaks by itself
  function open(on, lost) {
    var url = (location.protocol === 'https:' ? 'wss:' : 'ws:') + '//' + location.host + '/together';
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

  window.RowdyLink = { open: open, possible: possible };
})();
