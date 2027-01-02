/* The Android app holds its own copy of the page. At each start this fetches the site's page, if its version differs, for the next start.
   A script of its own, before the game: a page whose game is broken still gets the fix. */
(function () {
  'use strict';
  var SITE = 'https://rowdy-bricks.petroliaschristopher.workers.dev/';
  var cap = window.Capacitor, tag = document.currentScript;
  if (!tag || !cap || !cap.isNativePlatform || !cap.isNativePlatform()) return;
  var P = cap.Plugins, http = P.CapacitorHttp, files = P.Filesystem, prefs = P.Preferences, view = P.WebView;
  if (!http || !files || !prefs || !view) return;
  var mine = tag.getAttribute('data-version');

  // asked outside the WebView, so the site needs no cross-origin headers
  function get(file) {
    return http.get({ url: SITE + file, responseType: 'text', connectTimeout: 10000, readTimeout: 30000 }).then(function (r) {
      if (r.status !== 200 || typeof r.data !== 'string') throw new Error('no ' + file);
      return r.data;
    });
  }

  // a whole page that can update itself again, or nothing
  function versionOf(page) {
    var at = page.match(/<script id="rowdy-update" data-version="(\d+\.\d+\.\d+)">/);
    return at && /<\/html>\s*$/.test(page) ? at[1] : null;
  }

  // older copies go; the one now on the screen and the new one stay
  function tidy(keep) {
    return view.getServerBasePath().then(function (now) {
      return files.readdir({ path: 'site', directory: 'DATA' }).then(function (list) {
        return Promise.all(list.files.map(function (f) {
          if (f.name === keep || String(now.path).split('/').pop() === f.name) return null;
          return files.rmdir({ path: 'site/' + f.name, directory: 'DATA', recursive: true });
        }));
      });
    });
  }

  function update() {
    return get('version.txt').then(function (text) {
      if (text.trim() === mine) return null;
      return get('').then(function (page) {
        var next = versionOf(page);
        if (!next || next === mine) return null;
        var folder = 'site/' + next;
        return files.writeFile({ path: folder + '/index.html', directory: 'DATA', data: page, encoding: 'utf8', recursive: true })
          .then(function () { return files.getUri({ path: folder, directory: 'DATA' }); })
          .then(function (at) {
            // where Capacitor itself looks at the next start; a new APK empties it, and its own page is used again
            return prefs.configure({ group: 'CapWebViewSettings' })
              .then(function () { return prefs.set({ key: 'serverBasePath', value: decodeURIComponent(at.uri.replace(/^file:\/\//, '')) }); });
          })
          .then(function () { return tidy(next); });
      });
    });
  }

  update().catch(function () { /* no network, or no room: the page on the phone stays */ });
})();
