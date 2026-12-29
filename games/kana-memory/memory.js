/* Kana Memory: flip two cards and find the pairs.
   Level 1 matches hiragana with romaji, level 2 hiragana with katakana,
   level 3 hiragana with katakana for dakuten and yoon. Each kana card plays its sound. */
(() => {
  // hiragana,katakana,audio[,slug]: the same list as the Hiragana Game
  const DATA = "あ,ア,a い,イ,i う,ウ,u え,エ,e お,オ,o か,カ,ka き,キ,ki く,ク,ku け,ケ,ke こ,コ,ko さ,サ,sa し,シ,shi す,ス,su せ,セ,se そ,ソ,so た,タ,ta ち,チ,chi つ,ツ,tsu て,テ,te と,ト,to な,ナ,na に,ニ,ni ぬ,ヌ,nu ね,ネ,ne の,ノ,no は,ハ,ha ひ,ヒ,hi ふ,フ,fu へ,ヘ,he ほ,ホ,ho ま,マ,ma み,ミ,mi む,ム,mu め,メ,me も,モ,mo や,ヤ,ya ゆ,ユ,yu よ,ヨ,yo ら,ラ,ra り,リ,ri る,ル,ru れ,レ,re ろ,ロ,ro わ,ワ,wa を,ヲ,wo ん,ン,n が,ガ,ga ぎ,ギ,gi ぐ,グ,gu げ,ゲ,ge ご,ゴ,go ざ,ザ,za じ,ジ,ji ず,ズ,zu ぜ,ゼ,ze ぞ,ゾ,zo だ,ダ,da ぢ,ヂ,ji,di づ,ヅ,zu,du で,デ,de ど,ド,do ば,バ,ba び,ビ,bi ぶ,ブ,bu べ,ベ,be ぼ,ボ,bo ぱ,パ,pa ぴ,ピ,pi ぷ,プ,pu ぺ,ペ,pe ぽ,ポ,po きゃ,キャ,kya きゅ,キュ,kyu きょ,キョ,kyo しゃ,シャ,sha しゅ,シュ,shu しょ,ショ,sho ちゃ,チャ,cha ちゅ,チュ,chu ちょ,チョ,cho にゃ,ニャ,nya にゅ,ニュ,nyu にょ,ニョ,nyo ひゃ,ヒャ,hya ひゅ,ヒュ,hyu ひょ,ヒョ,hyo みゃ,ミャ,mya みゅ,ミュ,myu みょ,ミョ,myo りゃ,リャ,rya りゅ,リュ,ryu りょ,リョ,ryo ぎゃ,ギャ,gya ぎゅ,ギュ,gyu ぎょ,ギョ,gyo じゃ,ジャ,ja じゅ,ジュ,ju じょ,ジョ,jo ぢゃ,ヂャ,ja,dya ぢゅ,ヂュ,ju,dyu ぢょ,ヂョ,jo,dyo びゃ,ビャ,bya びゅ,ビュ,byu びょ,ビョ,byo ぴゃ,ピャ,pya ぴゅ,ピュ,pyu ぴょ,ピョ,pyo";
  const ALL = DATA.split(" ").map((t, i) => {
    const [h, k, audio, slug] = t.split(",");
    return { h, k, audio, slug: slug || audio, grp: i < 46 ? "basic" : "more" };
  });
  const BASIC = ALL.filter((e) => e.grp === "basic");
  const MORE = ALL.filter((e) => e.grp === "more" && !/^d[iuy]/.test(e.slug));
  const LEVELS = [
    { pairs: 6, pool: BASIC, b: "r", what: "hiragana and romaji" },
    { pairs: 8, pool: BASIC, b: "k", what: "hiragana and katakana" },
    { pairs: 8, pool: MORE, b: "k", what: "hiragana and katakana with dakuten and yoon" },
  ];
  const COLORS = ["--lil", "--mint", "--pink", "--butter", "--peach", "--sky"];
  const TILT = ["-1.5deg", "1deg", "-.5deg", "1.5deg", "-1deg", ".5deg"];
  const $ = (id) => document.getElementById(id);
  const board = $("m-board"), grid = $("m-grid"), side = $("m-side"), startLayer = $("m-start"),
    startCard = startLayer.querySelector(".start-card");

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } },
  };

  // ---- audio -------------------------------------------------------------------
  const clips = {};
  function say(name) {
    try {
      const a = clips[name] || (clips[name] = new Audio("/audio/" + name + ".mp3"));
      a.currentTime = 0;
      a.play().catch(() => {});
    } catch (e) { /* no audio */ }
  }

  // ---- game state --------------------------------------------------------------
  let level = 0, pending = 0, running = false, lock = false, first = -1;
  let cards = [], moves = 0, found = 0, t0 = 0, tick = 0, slips = new Map();

  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const clock = (s) => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  const faceText = (c) => (c.side === "h" ? c.e.h : c.side === "k" ? c.e.k : c.e.audio);

  function begin(lv) {
    level = lv;
    const L = LEVELS[lv];
    const picks = shuffle(L.pool.slice()).slice(0, L.pairs);
    cards = shuffle(picks.flatMap((e) => [{ e, side: "h" }, { e, side: L.b }]));
    moves = 0; found = 0; first = -1; lock = false; slips = new Map();
    grid.innerHTML = "";
    grid.style.setProperty("--rows", Math.ceil(cards.length / 4));
    cards.forEach((c, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "mcard";
      b.style.setProperty("--r", TILT[i % 6]);
      const txt = faceText(c);
      b.innerHTML = '<span class="mback" aria-hidden="true"></span><span class="mface ' + (c.side === "r" ? "rom" : "kana") +
        (txt.length > 1 && c.side !== "r" ? " two" : "") + '"' + (c.side === "r" ? "" : ' lang="ja"') + ">" + txt + "</span>";
      b.setAttribute("aria-label", "card " + (i + 1) + ", face down");
      b.addEventListener("click", () => flip(i));
      c.el = b;
      grid.appendChild(b);
    });
    startLayer.hidden = true;
    running = true;
    t0 = Date.now();
    clearInterval(tick);
    tick = setInterval(hud, 500);
    hud();
    side.innerHTML = '<h2 class="side-title">level ' + (lv + 1) + ": find the pairs</h2>" +
      "<p>Match " + L.what + ". Flip two cards at a time; a pair stays up. Every kana card says its sound.</p>" +
      bestLine(lv);
    track("kana_memory_start", { level: lv + 1 });
    cards[0].el.focus({ preventScroll: true });
  }

  function hud() {
    $("m-level").textContent = level + 1;
    $("m-moves").textContent = moves;
    $("m-pairs").textContent = found + "/" + LEVELS[level].pairs;
    $("m-time").textContent = clock(running ? Math.floor((Date.now() - t0) / 1000) : 0);
  }

  function flip(i) {
    if (!running || lock) return;
    const c = cards[i];
    if (c.up || c.done) return;
    c.up = true;
    c.el.classList.add("up");
    c.el.setAttribute("aria-label", "card " + (i + 1) + ": " + faceText(c));
    if (c.side !== "r") say(c.e.audio);
    if (first < 0) { first = i; return; }
    const a = cards[first];
    first = -1;
    moves++;
    if (a.e === c.e) {
      a.done = c.done = true;
      const col = COLORS[found % 6];
      [a, c].forEach((x) => { x.el.classList.add("done"); x.el.style.setProperty("--done", "var(" + col + ")"); x.el.setAttribute("aria-disabled", "true"); });
      found++;
      hud();
      if (found === LEVELS[level].pairs) setTimeout(finish, 500);
    } else {
      [a, c].forEach((x) => slips.set(x.e, (slips.get(x.e) || 0) + 1));
      lock = true;
      hud();
      setTimeout(() => {
        [a, c].forEach((x) => { x.up = false; x.el.classList.remove("up"); x.el.setAttribute("aria-label", "card " + (cards.indexOf(x) + 1) + ", face down"); });
        lock = false;
      }, 950);
    }
  }

  function stars(lv) {
    const p = LEVELS[lv].pairs;
    return moves <= p + 3 ? 3 : moves <= p * 2 ? 2 : 1;
  }
  function bestLine(lv) {
    const b = parseInt(store.get("km-best-" + (lv + 1)) || "0", 10);
    return b ? '<p class="side-best">your best on level ' + (lv + 1) + ': <span class="hl" style="--hl:var(--butter)">' + b + " moves</span></p>" : "";
  }

  function finish() {
    running = false;
    clearInterval(tick);
    const secs = Math.round((Date.now() - t0) / 1000), lv = level, last = lv === LEVELS.length - 1;
    const key = "km-best-" + (lv + 1), old = parseInt(store.get(key) || "0", 10), newBest = !old || moves < old;
    if (newBest) store.set(key, String(moves));
    track("kana_memory_end", { level: lv + 1, moves, seconds: secs });
    const s = stars(lv);
    const pairs = [];
    const seen = new Set();
    cards.forEach((c) => { if (!seen.has(c.e)) { seen.add(c.e); pairs.push(c.e); } });
    pairs.sort((x, y) => (slips.get(y) || 0) - (slips.get(x) || 0));
    const chips = pairs.map((e, i) =>
      '<a class="chip" lang="ja" href="/hiragana/' + e.slug + '" style="background:var(' + COLORS[i % 6] + ");--r:" + TILT[i % 6] + '">' +
      e.h + " " + e.k + "<small>" + e.audio + "</small></a>").join("");
    side.innerHTML =
      '<h2 class="side-title">' + (last ? "all 3 levels done!" : "level " + (lv + 1) + " done!") + "</h2>" +
      '<p class="big" aria-label="' + s + ' of 3 stars">' + "★".repeat(s) + '<span class="dim">' + "★".repeat(3 - s) + "</span></p>" +
      '<div class="stats"><span>moves <b>' + moves + "</b></span><span>time <b>" + clock(secs) + "</b></span>" +
      "<span>" + (newBest ? "<b>new best!</b>" : "your best <b>" + old + " moves</b>") + "</span></div>" +
      '<p class="miss">The pairs in this game' + (slips.size ? ", the trickiest first" : "") + " (tap one to see its stroke order):</p>" +
      '<div class="chips">' + chips + "</div>" +
      '<div class="acts"><a href="/games/word-builder">next: build words →</a></div>';
    pending = last ? lv : lv + 1;
    startCardHtml(
      last ? "All 3 levels done!" : "Level " + (lv + 1) + " done in " + moves + " moves!",
      last ? "Play level 3 again with new cards, or start over from level 1." : "Next: level " + (lv + 2) + " of 3, " + LEVELS[lv + 1].what + ", " + LEVELS[lv + 1].pairs + " pairs.",
      last ? "play level 3 again" : "next level →",
      last
    );
  }

  function startCardHtml(big, small, btn, again) {
    startCard.innerHTML = '<p class="start-big">' + big + '</p><p class="start-small">' + small + "</p>" +
      '<button class="hbtn" type="button" id="m-go">' + btn + "</button>" +
      (again ? ' <button class="hbtn alt" type="button" id="m-restart">level 1</button>' : "");
    startLayer.hidden = false;
    $("m-go").addEventListener("click", () => begin(pending));
    if (again) $("m-restart").addEventListener("click", () => begin(0));
    $("m-go").focus({ preventScroll: true });
  }

  function track(name, params) {
    try { if (typeof window.gtag === "function") window.gtag("event", name, params); } catch (e) { /* ignore */ }
    try { if (typeof window.clarity === "function") window.clarity("event", name); } catch (e) { /* ignore */ }
  }

  $("m-go").addEventListener("click", () => begin(0));
  document.addEventListener("keydown", (e) => {
    if (e.target.closest && e.target.closest("input, textarea, select, a, button, summary")) return;
    if ((e.code === "Space" || e.key === " ") && !running && !startLayer.hidden) { e.preventDefault(); begin(pending); }
  });
  const b = parseInt(store.get("km-best-1") || "0", 10);
  if (b) { $("m-best-line").hidden = false; $("m-best").textContent = b; }
})();
