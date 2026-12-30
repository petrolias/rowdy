/* presses on stage buttons */

  /* ================= stage buttons: touch, mouse and keyboard, never twice ================= */

  function onPress(b, fn) {
    var id = null;
    b.addEventListener('pointerdown', function (e) {
      if (e.button > 0) return;
      id = e.pointerId;
      b.classList.add('down');
      Sound.unlock();
    });
    b.addEventListener('pointerup', function (e) {
      if (id !== e.pointerId) return;
      id = null;
      b.classList.remove('down');
      // a mouse click leaves the focus behind, and Enter or Space are slam keys
      b.blur();
      var r = b.getBoundingClientRect();
      if (e.clientX >= r.left - 8 && e.clientX <= r.right + 8 && e.clientY >= r.top - 8 && e.clientY <= r.bottom + 8) fn();
    });
    b.addEventListener('pointercancel', function () { id = null; b.classList.remove('down'); });
    // a click with no pointer behind it came from Enter or Space
    b.addEventListener('click', function (e) { if (e.detail === 0) { Sound.unlock(); fn(); } });
  }

  function blurFocus() {
    var a = document.activeElement;
    if (a && a !== document.body && a.blur) a.blur();
  }
