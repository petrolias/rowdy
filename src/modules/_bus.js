/* Modules: parts beside the game that only listen to it. A module registers itself; the page hands each one an "app"
 * (ui/page/29-modules.js) and tells them what happens. The game names no module. See README.md in this folder. */
(function () {
  'use strict';
  var made = [], on = {};

  globalThis.RowdyModules = {
    // start(app) is called once, when the page starts
    add: function (name, start) { made.push({ name: name, start: start }); },
    start: function (appFor) {
      made.forEach(function (m) {
        var app = appFor(m.name);
        app.config = (globalThis.RowdyConfig || {})[m.name];
        app.on = function (event, fn) { (on[event] = on[event] || []).push(fn); };
        m.start(app);
      });
    },
    // a module that fails must not stop the game; its error still shows
    tell: function (event, now) {
      (on[event] || []).forEach(function (fn) {
        try { fn(now()); } catch (e) { setTimeout(function () { throw e; }); }
      });
    },
    listening: function (event) { return !!on[event]; }
  };
})();
