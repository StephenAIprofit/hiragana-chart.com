/* Hiragana Game: hear a sound, pop the matching kana bubble.
   Three levels mix hiragana, katakana, dakuten and yoon. The board never holds two
   bubbles with the same sound, so every sound has exactly one right answer.
   Survive a level (the ceiling must not reach the danger line) to unlock the next. */
(() => {
  // hiragana,katakana,audio[,slug]  (slug defaults to the audio name)
  const DATA = "あ,ア,a い,イ,i う,ウ,u え,エ,e お,オ,o か,カ,ka き,キ,ki く,ク,ku け,ケ,ke こ,コ,ko さ,サ,sa し,シ,shi す,ス,su せ,セ,se そ,ソ,so た,タ,ta ち,チ,chi つ,ツ,tsu て,テ,te と,ト,to な,ナ,na に,ニ,ni ぬ,ヌ,nu ね,ネ,ne の,ノ,no は,ハ,ha ひ,ヒ,hi ふ,フ,fu へ,ヘ,he ほ,ホ,ho ま,マ,ma み,ミ,mi む,ム,mu め,メ,me も,モ,mo や,ヤ,ya ゆ,ユ,yu よ,ヨ,yo ら,ラ,ra り,リ,ri る,ル,ru れ,レ,re ろ,ロ,ro わ,ワ,wa を,ヲ,wo ん,ン,n が,ガ,ga ぎ,ギ,gi ぐ,グ,gu げ,ゲ,ge ご,ゴ,go ざ,ザ,za じ,ジ,ji ず,ズ,zu ぜ,ゼ,ze ぞ,ゾ,zo だ,ダ,da ぢ,ヂ,ji,di づ,ヅ,zu,du で,デ,de ど,ド,do ば,バ,ba び,ビ,bi ぶ,ブ,bu べ,ベ,be ぼ,ボ,bo ぱ,パ,pa ぴ,ピ,pi ぷ,プ,pu ぺ,ペ,pe ぽ,ポ,po きゃ,キャ,kya きゅ,キュ,kyu きょ,キョ,kyo しゃ,シャ,sha しゅ,シュ,shu しょ,ショ,sho ちゃ,チャ,cha ちゅ,チュ,chu ちょ,チョ,cho にゃ,ニャ,nya にゅ,ニュ,nyu にょ,ニョ,nyo ひゃ,ヒャ,hya ひゅ,ヒュ,hyu ひょ,ヒョ,hyo みゃ,ミャ,mya みゅ,ミュ,myu みょ,ミョ,myo りゃ,リャ,rya りゅ,リュ,ryu りょ,リョ,ryo ぎゃ,ギャ,gya ぎゅ,ギュ,gyu ぎょ,ギョ,gyo じゃ,ジャ,ja じゅ,ジュ,ju じょ,ジョ,jo ぢゃ,ヂャ,ja,dya ぢゅ,ヂュ,ju,dyu ぢょ,ヂョ,jo,dyo びゃ,ビャ,bya びゅ,ビュ,byu びょ,ビョ,byo ぴゃ,ピャ,pya ぴゅ,ピュ,pyu ぴょ,ピョ,pyo";
  const POOL = [];
  DATA.split(" ").forEach((t) => {
    const [h, k, audio, slug] = t.split(",");
    const key = audio === "wo" ? "o" : audio; // を sounds like お
    POOL.push({ ch: h, audio, key, href: "/hiragana/" + (slug || audio) });
    POOL.push({ ch: k, audio, key, href: "/katakana/" + (slug || audio) });
  });

  // One row of bubbles per level; later levels are shorter.
  const LEVELS = [{ n: 5, ms: 30000 }, { n: 4, ms: 25000 }, { n: 4, ms: 20000 }];
  const DROP_MS = 5000, MAX_DROPS = 10;
  const COLORS = ["--lil", "--mint", "--pink", "--butter", "--peach", "--sky"];
  const $ = (id) => document.getElementById(id);
  const board = $("g-board"), stack = $("g-stack"), ceil = $("g-ceil"), danger = $("g-danger"),
    next = $("g-next"), side = $("g-side"), listenBtn = $("g-listen"), startLayer = $("g-start"),
    startCard = startLayer.querySelector(".start-card");

  let geo = null, slots = [], recent = [], level = 0;
  let running = false, t0 = 0, drops = 0, autoDrops = 0, target = -1, lastTarget = -1;
  let popped = 0, wrong = 0, streak = 0, bestStreak = 0;
  let runPopped = 0, runWrong = 0, runBestStreak = 0, missed = [], snap = { p: 0, w: 0 }, lastCleared = true;
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // ---- storage (may be blocked) -------------------------------------------
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } },
  };
  let best = parseInt(store.get("hg-best") || "0", 10) || 0;
  const showBest = () => {
    const line = $("g-best-line");
    if (line && best > 0) { line.hidden = false; $("g-best").textContent = best; }
  };
  showBest();

  // ---- audio: Web Audio so sounds play after the first tap on iOS too --------
  let ac = null;
  const buffers = {}, loading = {};
  function unlockAudio() {
    if (ac) { if (ac.state === "suspended") ac.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext;
    if (C) { try { ac = new C(); } catch (e) { ac = null; } }
  }
  function load(name) {
    if (!ac || buffers[name] || loading[name]) return loading[name];
    loading[name] = fetch("/audio/" + name + ".mp3")
      .then((r) => r.arrayBuffer())
      .then((b) => new Promise((ok, no) => ac.decodeAudioData(b, ok, no)))
      .then((buf) => { buffers[name] = buf; return buf; })
      .catch(() => null);
    return loading[name];
  }
  function say(name) {
    if (ac && buffers[name]) {
      const src = ac.createBufferSource();
      src.buffer = buffers[name];
      src.connect(ac.destination);
      src.start();
      return;
    }
    if (ac) { load(name).then((buf) => { if (buf) say(name); }); return; }
    try { new Audio("/audio/" + name + ".mp3").play().catch(() => {}); } catch (e) { /* no audio */ }
  }

  // ---- drawing ---------------------------------------------------------------
  function blob() {
    const n = 9, pts = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2, k = 46 * (1 + (rnd() - 0.5) * 0.07);
      pts.push([50 + Math.cos(a) * k, 50 + Math.sin(a) * k]);
    }
    const mid = (p, q) => ((p[0] + q[0]) / 2).toFixed(1) + " " + ((p[1] + q[1]) / 2).toFixed(1);
    let d = "M" + mid(pts[0], pts[1]);
    for (let i = 1; i <= n; i++) {
      const p = pts[i % n], q = pts[(i + 1) % n];
      d += " Q" + p[0].toFixed(1) + " " + p[1].toFixed(1) + " " + mid(p, q);
    }
    return d + "Z";
  }
  function bubbleSvg(color) {
    return '<svg viewBox="0 0 100 100" aria-hidden="true">' +
      '<path d="' + blob() + '" fill="var(' + color + ')" stroke="#2b2b2b" stroke-width="2.6"/>' +
      '<path d="' + blob() + '" fill="none" stroke="#2b2b2b" stroke-width="1" opacity=".4" transform="translate(1.5 -1)"/>' +
      '<path d="M22 42 Q24 26 40 22" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>' +
      '<path class="x" d="M18 18 L82 82 M82 18 L18 82" stroke="#d9472b" stroke-width="5" stroke-linecap="round" opacity=".85"/>' +
      "</svg>";
  }

  function layout() {
    const W = board.clientWidth, n = LEVELS[level].n;
    const D = Math.min(66, (W - 24) / (n * 1.25));
    const gap = Math.min(D * 0.4, 28), step = Math.max(18, Math.round(D * 0.4));
    const top = 30, stackTop = top + 8, lineY = stackTop + D + MAX_DROPS * step + 6;
    board.style.height = Math.round(lineY + 40) + "px";
    stack.style.top = stackTop + "px";
    stack.style.height = D + "px";
    danger.style.top = lineY + "px";
    next.style.top = lineY - 30 + "px";
    const rowW = n * D + (n - 1) * gap, x0 = (W - rowW) / 2 + D / 2;
    const pos = [];
    for (let c = 0; c < n; c++) pos.push([x0 + c * (D + gap), D / 2]);
    geo = { W, D, step, pos };
    board.style.setProperty("--d", D + "px");
    place();
  }

  function place() {
    if (!geo) return;
    if (slots.length !== geo.pos.length) buildSlots();
    slots.forEach((s, i) => {
      const [x, y] = geo.pos[i];
      s.x = x; s.y = y;
      Object.assign(s.el.style, { left: x - geo.D / 2 + "px", top: y - geo.D / 2 + "px", width: geo.D + "px", height: geo.D + "px" });
    });
    const off = drops * geo.step;
    stack.style.transform = "translateY(" + off + "px)";
    ceil.style.transform = "translateY(" + off + "px)";
  }

  function buildSlots() {
    stack.innerHTML = "";
    slots = geo.pos.map((_, i) => {
      const el = document.createElement("button");
      el.type = "button";
      el.className = "bub";
      el.addEventListener("click", () => tap(i));
      stack.appendChild(el);
      return { el, item: null };
    });
    slots.forEach((_, i) => fill(i, false));
  }

  function fill(i, animate) {
    const onBoard = new Set(slots.map((s, j) => (j !== i && s.item ? s.item.key : null)));
    let options = POOL.filter((p) => !onBoard.has(p.key) && !recent.includes(p.key));
    if (!options.length) options = POOL.filter((p) => !onBoard.has(p.key));
    const item = options[Math.floor(Math.random() * options.length)];
    recent.push(item.key);
    if (recent.length > 14) recent.shift();
    const s = slots[i];
    s.item = item;
    const color = COLORS[(i + Math.floor(Math.random() * 6)) % 6];
    s.el.className = "bub" + (animate ? " in" : "");
    s.el.innerHTML = bubbleSvg(color) + '<span class="k' + (item.ch.length > 1 ? " two" : "") + '" lang="ja">' + item.ch + "</span>";
    s.el.setAttribute("aria-label", item.ch);
    s.el.dataset.sound = item.key;
    load(item.audio);
  }

  // ---- game flow -------------------------------------------------------------
  function startCardHtml(title, text, button) {
    startCard.innerHTML = '<p class="start-big">' + title + '</p><p class="start-small">' + text + "</p>" +
      '<button class="hbtn" type="button" id="g-go">' + button + "</button>";
    $("g-go").addEventListener("click", () => begin(pending));
    startLayer.hidden = false;
  }
  let pending = 0; // the level the start button launches

  function levelText(i) {
    return LEVELS[i].n + " bubbles · " + LEVELS[i].ms / 1000 + " seconds";
  }

  function begin(lv) {
    unlockAudio();
    if (lv === 0) { runPopped = runWrong = runBestStreak = 0; missed = []; }
    else if (!lastCleared) { runPopped = snap.p; runWrong = snap.w; } // a retry replaces the failed attempt
    snap = { p: runPopped, w: runWrong };
    level = lv;
    running = false;
    drops = autoDrops = popped = wrong = streak = bestStreak = 0;
    target = lastTarget = -1; recent = [];
    slots = [];
    layout();
    slots.forEach((_, i) => fill(i, true));
    running = true;
    startLayer.hidden = true;
    listenBtn.disabled = false;
    side.innerHTML = '<h2 class="side-title">level ' + (level + 1) + ": listen&hellip;</h2>" +
      "<p>Pop the bubble that matches the sound. Last " + LEVELS[level].ms / 1000 +
      " seconds without the ceiling reaching the danger line. Wrong taps and every 5 seconds push it down a level.</p>";
    hud();
    t0 = performance.now();
    setTimeout(pickTarget, 250);
    requestAnimationFrame(tick);
    track("hiragana_game_start", { level: level + 1 });
  }

  function pickTarget() {
    if (!running) return;
    let i;
    do { i = Math.floor(Math.random() * slots.length); } while (slots.length > 1 && i === lastTarget);
    target = lastTarget = i;
    say(slots[i].item.audio);
  }

  function boardY(s) { return (parseFloat(stack.style.top) || 0) + drops * geo.step + s.y; }

  function tap(i) {
    const s = slots[i];
    if (!running) { unlockAudio(); say(s.item.audio); return; }
    if (target < 0) return;
    if (i === target) {
      popped++; runPopped++; streak++;
      bestStreak = Math.max(bestStreak, streak); runBestStreak = Math.max(runBestStreak, streak);
      target = -1;
      burst(s.x, boardY(s));
      floatText(streak >= 3 ? "+1  ×" + streak : "+1", s.x, boardY(s) - geo.D / 2, false);
      s.el.classList.add("pop");
      setTimeout(() => { fill(i, true); }, 200);
      setTimeout(pickTarget, 260);
    } else {
      wrong++; runWrong++; streak = 0;
      const want = slots[target].item;
      if (!missed.includes(want)) missed.push(want);
      s.el.classList.remove("bad"); void s.el.offsetWidth; s.el.classList.add("bad");
      setTimeout(() => s.el.classList.remove("bad"), 450);
      floatText("wrong one: ceiling drops", s.x, boardY(s) + geo.D / 2 + 26, true);
      drop();
      if (running) setTimeout(() => { if (running && target >= 0) say(slots[target].item.audio); }, 350);
    }
    hud();
  }

  function drop() {
    drops++;
    place();
    if (drops >= MAX_DROPS) finish(false);
  }

  function tick(now) {
    if (!running) return;
    const ms = LEVELS[level].ms, t = now - t0, left = Math.max(0, ms - t);
    $("g-time").textContent = "0:" + String(Math.ceil(left / 1000)).padStart(2, "0");
    $("g-ring").setAttribute("stroke-dashoffset", (94.25 * (1 - left / ms)).toFixed(2));
    if (t >= ms) { finish(true); return; }
    const due = Math.floor(t / DROP_MS);
    if (due > autoDrops) { autoDrops = due; drop(); if (!running) return; }
    next.textContent = "↓ next drop in " + Math.ceil((DROP_MS - (t % DROP_MS)) / 1000) + "s";
    requestAnimationFrame(tick);
  }

  function finish(cleared) {
    if (!running) return;
    running = false; target = -1; lastCleared = cleared;
    listenBtn.disabled = true;
    next.textContent = "";
    const last = level === LEVELS.length - 1;
    const runOver = !cleared || last;
    let newBest = false;
    if (runOver && runPopped > best) { best = runPopped; newBest = true; store.set("hg-best", String(best)); }
    if (cleared && !last) {
      pending = level + 1;
      startCardHtml("Level " + (level + 1) + " cleared!",
        "You popped " + popped + ". Next: level " + (level + 2) + " of 3, " + levelText(level + 1) + ".",
        "next level →");
    } else if (cleared) {
      pending = 0;
      startCardHtml("All 3 levels cleared!", "You popped " + runPopped + " kana in all.", "play again");
    } else {
      pending = level;
      startCardHtml("The ceiling hit the line", "Level " + (level + 1) + " again: " + levelText(level) + ".", "try again");
    }
    renderResult(cleared, last, newBest);
    track("hiragana_game_end", { level: level + 1, cleared, score: runPopped });
  }

  function hud() {
    $("g-level").textContent = level + 1;
    $("g-score").textContent = runPopped;
    $("g-streak").textContent = "×" + streak;
  }

  function renderResult(cleared, last, newBest) {
    const total = runPopped + runWrong;
    const acc = total ? Math.round((runPopped / total) * 100) + "%" : "–";
    const tilt = ["-1.5deg", "1deg", "-.5deg", "1.5deg", "-1deg", ".5deg"];
    const chips = missed.slice(0, 8).map((m, i) =>
      '<a class="chip" lang="ja" href="' + m.href + '" style="background:var(' + COLORS[i % 6] + ");--r:" + tilt[i % 6] + '">' +
      m.ch + "<small>" + m.audio + "</small></a>").join("");
    const title = cleared ? (last ? "all 3 levels cleared!" : "level " + (level + 1) + " cleared!") : "the ceiling hit the line!";
    side.innerHTML =
      '<h2 class="side-title">' + title + "</h2>" +
      '<p class="big"><span class="hl" style="--hl:var(--butter)">' + runPopped + "</span> kana</p>" +
      '<div class="stats"><span>level <b>' + (level + 1) + " of 3</b></span><span>accuracy <b>" + acc + "</b></span>" +
      "<span>best streak <b>×" + runBestStreak + "</b></span>" +
      "<span>" + (newBest ? "<b>new best!</b>" : "your best <b>" + best + "</b>") + "</span></div>" +
      (missed.length
        ? '<p class="miss">These tripped you up (tap one to see its stroke order):</p><div class="chips">' + chips + "</div>"
        : '<p class="miss">No misses so far. Clean!</p>') +
      '<div class="acts"><a href="/">practise on the chart →</a></div>';
  }

  function burst(x, y) {
    const D = geo.D, s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    s.setAttribute("class", "burst");
    s.setAttribute("viewBox", "0 0 100 100");
    Object.assign(s.style, { left: x - D * 0.7 + "px", top: y - D * 0.7 + "px", width: D * 1.4 + "px", height: D * 1.4 + "px" });
    let o = "";
    for (let k = 0; k < 10; k++) {
      const a = (k / 10) * Math.PI * 2 + 0.2, r1 = 22, r2 = 38 + (k % 2) * 7;
      o += '<path d="M' + (50 + Math.cos(a) * r1).toFixed(1) + " " + (50 + Math.sin(a) * r1).toFixed(1) + " L" +
        (50 + Math.cos(a) * r2).toFixed(1) + " " + (50 + Math.sin(a) * r2).toFixed(1) + '" stroke="#2b2b2b" stroke-width="2.4" stroke-linecap="round"/>';
    }
    s.innerHTML = o;
    board.appendChild(s);
    setTimeout(() => s.remove(), 650);
  }

  function floatText(text, x, y, warn) {
    const p = document.createElement("span");
    p.className = "float" + (warn ? " warn" : "");
    p.textContent = text;
    const half = Math.min(150, geo.W / 2 - 4);
    p.style.left = Math.max(half, Math.min(geo.W - half, x)) + "px";
    p.style.top = y + "px";
    board.appendChild(p);
    setTimeout(() => p.remove(), 950);
  }

  function track(name, params) {
    try { if (typeof window.gtag === "function") window.gtag("event", name, params); } catch (e) { /* ignore */ }
    try { if (typeof window.clarity === "function") window.clarity("event", name); } catch (e) { /* ignore */ }
  }

  // ---- input -------------------------------------------------------------------
  $("g-go").addEventListener("click", () => begin(0));
  listenBtn.addEventListener("click", () => { if (running && target >= 0) say(slots[target].item.audio); });
  document.addEventListener("keydown", (e) => {
    if (e.target.closest && e.target.closest("input, textarea, select")) return;
    if ((e.code === "Space" || e.key === " ") && !running && !startLayer.hidden && !e.target.closest("a, button, summary")) {
      e.preventDefault(); begin(pending);
    } else if ((e.key === "r" || e.key === "R") && running && target >= 0) {
      say(slots[target].item.audio);
    }
  });
  const ro = new ResizeObserver(() => layout());
  ro.observe(board);
  layout();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
})();
