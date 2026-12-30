/* no focus left behind on a button, so Enter and Space stay game keys */

  function blurFocus() {
    var a = document.activeElement;
    if (a && a !== document.body && a.blur) a.blur();
  }
