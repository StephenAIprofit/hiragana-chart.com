// Holiday and phrase pages: listen buttons (the browser's Japanese voice) and sheet printing.
(function () {
  var synth = window.speechSynthesis;
  if (!synth || !window.SpeechSynthesisUtterance) { document.body.classList.add("no-speech"); }
  function jaVoice() {
    var vs = synth.getVoices();
    for (var i = 0; i < vs.length; i++) if (/^ja/i.test(vs[i].lang)) return vs[i];
    return null;
  }
  document.querySelectorAll("button.say").forEach(function (b) {
    b.addEventListener("click", function () {
      if (!synth) return;
      synth.cancel();
      var u = new SpeechSynthesisUtterance(b.dataset.say);
      u.lang = "ja-JP"; u.rate = 0.85;
      var v = jaVoice(); if (v) u.voice = v;
      b.classList.add("on");
      u.onend = u.onerror = function () { b.classList.remove("on"); };
      synth.speak(u);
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
  window.addEventListener("afterprint", function () { document.body.classList.remove("print-sheet"); });
})();
