/* Secret codes: which flags a code of four faces switches on, and how that is kept. No page, no game. */
(function (root) {
  'use strict';
  var KEY = 'rowdy.codes', LENGTH = 4;

  // faces: the three ids that were tapped. The code, or nothing
  function find(set, faces) {
    return set.codes.filter(function (c) { return c.faces.join() === faces.join(); })[0] || null;
  }
  // a code adds its flags to those already on; a code with no flags switches all off
  function use(on, code) {
    if (!code.flags.length) return [];
    return on.concat(code.flags.filter(function (f) { return on.indexOf(f) < 0; }));
  }
  function read(storage) {
    try { var kept = JSON.parse(storage.getItem(KEY)); return Array.isArray(kept) ? kept : []; } catch (e) { return []; }
  }
  function write(storage, on) {
    try { storage.setItem(KEY, JSON.stringify(on)); } catch (e) { /* storage is not available here */ }
  }

  root.RowdyCodes = { KEY: KEY, LENGTH: LENGTH, find: find, use: use, read: read, write: write };
})(globalThis);
