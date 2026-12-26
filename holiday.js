// Holiday and phrase pages: listen buttons (the browser's Japanese voice) and sheet printing.
(function () {
  var synth = window.speechSynthesis;
  var hasTts = !!(synth && window.SpeechSynthesisUtterance);
  var current = null;
  function jaVoice() {
    var vs = synth.getVoices();
    for (var i = 0; i < vs.length; i++) if (/^ja/i.test(vs[i].lang)) return vs[i];
    return null;
  }
  function speak(b) {
    if (!hasTts) { b.classList.remove("on"); return; }
    synth.cancel();
    var u = new SpeechSynthesisUtterance(b.dataset.say);
    u.lang = "ja-JP"; u.rate = 0.85;
    var v = jaVoice(); if (v) u.voice = v;
    u.onend = u.onerror = function () { b.classList.remove("on"); };
    synth.speak(u);
  }
  document.querySelectorAll("button.say").forEach(function (b) {
    // Recorded audio first; the browser voice only when there is no recording.
    if (!b.dataset.audio && !hasTts) { b.hidden = true; return; }
    b.addEventListener("click", function () {
      if (current) { current.pause(); current.currentTime = 0; }
      if (hasTts) synth.cancel();
      document.querySelectorAll("button.say.on").forEach(function (x) { x.classList.remove("on"); });
      b.classList.add("on");
      if (b.dataset.audio) {
        var a = new Audio(b.dataset.audio);
        current = a;
        a.onended = function () { b.classList.remove("on"); };
        a.onerror = function () { speak(b); };
        a.play().catch(function () { speak(b); });
      } else {
        speak(b);
      }
      try { if (window.gtag) gtag("event", "phrase_listen", { phrase: b.dataset.say }); } catch (e) {}
    });
  });
  document.querySelectorAll("button[data-sheet]").forEach(function (b) {
    b.addEventListener("click", function () {
      document.body.classList.add("print-sheet");
      try { if (window.gtag) gtag("event", "sheet_print", { sheet: b.dataset.sheet }); } catch (e) {}
      window.print();
    });
  });
  // No afterprint cleanup: Android fires it before the page is captured. Printing a page
  // with a sheet always prints just the sheet (holiday.css), so nothing needs undoing.
})();
