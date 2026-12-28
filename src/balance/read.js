// Reads balance.json, which has comments, so plain JSON.parse cannot read it.
'use strict';
// strings are kept as they are; everything from // to the end of a line goes
function parse(text) { return JSON.parse(text.replace(/("(?:\\.|[^"\\])*")|\/\/.*/g, function (all, string) { return string || ''; })); }
module.exports = {
  parse: parse,
  // read only when asked, so that guard can report a broken file itself
  load: function () { return parse(require('fs').readFileSync(__dirname + '/balance.json', 'utf8')); }
};
