/* Small stand-in for RowdyCast, only used when src/cast.js is missing. */
(function (root) {
  if (root.RowdyCast) return;
  var cols = { moon: '#1D4FB8', bolt: '#FFC928', clover: '#7FE0C0', fish: '#D93A2B' };
  root.RowdyCast = {
    get: function (id) { return { id: id, color: cols[id] || '#8FA3AD', ink: id === 'moon' || id === 'fish' ? '#FFFFFF' : '#0E3B32' }; },
    symbol: function () { return { d: 'M12 2L22 22H2Z' }; },
    figure: function (id) { return '<rect x="26" y="36" width="68" height="74" rx="6" fill="' + (cols[id] || '#8FA3AD') + '" stroke="#0E3B32" stroke-width="4"/>'; },
    paintPattern: function () { return ''; }
  };
})(window);
