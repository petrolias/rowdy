/* where the screens stand: which one is up, paused or not, and the question that is asked.
   Only this file writes screen, paused, pauseReason, confirm and backToPlay (the guard checks it); the others read them. */

  /* ================= the state of the screens ================= */

  var ui = {
    screen: 'setup',
    paused: false,
    pauseReason: null,         // 'user' | 'focus' | 'hidden' | 'moved' | 'small'
    confirm: null,             // 'restart' | 'quit'
    clock: 0,                  // game-screen milliseconds, stops while paused
    wall: 0,                   // milliseconds that never stop (match-end guard)
    acc: 0,
    phaseT: 0,
    countStep: 0,
    matchEndAt: 0,
    manual: false
  };
  function uiScreen(name) {
    ui.screen = name;
    ui.acc = 0;
    ui.phaseT = 0;
  }
  // a pause starts without a question
  function uiPause(reason) {
    ui.paused = true;
    ui.pauseReason = reason;
    ui.confirm = null;
  }
  function uiCarryOn() {
    ui.paused = false;
    ui.confirm = null;
  }
  // 'restart' or 'quit'; backToPlay: "Keep playing" goes back to the game, not to the pause
  function uiAsk(question, backToPlay, reason) {
    ui.confirm = question;
    ui.backToPlay = backToPlay;
    if (reason) ui.pauseReason = reason;
  }
  // the question goes away; true when the game was running before it
  function uiAnswered() {
    var play = ui.backToPlay;
    ui.confirm = null;
    ui.backToPlay = false;
    return play;
  }
  // no stage any more
  function uiClosed() {
    uiCarryOn();
    ui.pauseReason = null;
    ui.screen = 'setup';
  }
