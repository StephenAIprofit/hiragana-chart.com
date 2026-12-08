/* Kana Vacuum: press and drag the vacuum over the floor to suck up every card that
   matches the task. Wrong cards make the vacuum cough them back out.
   Level 1 hiragana, level 2 katakana (with look-alikes), level 3 N5 kanji by meaning.
   Kids mode shows the target and has no clock; grown-up mode is sound or meaning only,
   against the clock, and a wrong card costs 3 seconds. */
(() => {
  // ---- data ------------------------------------------------------------------
  // hiragana,katakana,audio (the basic 46)
  const KANA = "あ,ア,a い,イ,i う,ウ,u え,エ,e お,オ,o か,カ,ka き,キ,ki く,ク,ku け,ケ,ke こ,コ,ko さ,サ,sa し,シ,shi す,ス,su せ,セ,se そ,ソ,so た,タ,ta ち,チ,chi つ,ツ,tsu て,テ,te と,ト,to な,ナ,na に,ニ,ni ぬ,ヌ,nu ね,ネ,ne の,ノ,no は,ハ,ha ひ,ヒ,hi ふ,フ,fu へ,ヘ,he ほ,ホ,ho ま,マ,ma み,ミ,mi む,ム,mu め,メ,me も,モ,mo や,ヤ,ya ゆ,ユ,yu よ,ヨ,yo ら,ラ,ra り,リ,ri る,ル,ru れ,レ,re ろ,ロ,ro わ,ワ,wa を,ヲ,wo ん,ン,n";
  const HIRA = [], KATA = [];
  KANA.split(" ").forEach((t) => {
    const [h, k, audio] = t.split(",");
    const key = audio === "wo" ? "o" : audio; // を sounds like お
    HIRA.push({ ch: h, audio, key, label: audio, href: "/hiragana/" + audio });
    KATA.push({ ch: k, audio, key, label: audio, href: "/katakana/" + audio });
  });
  // The 80 kanji of the N5 Kanji Workbook, with their first English meaning.
  const KANJI_DATA = "一:one 二:two 三:three 四:four 五:five 六:six 七:seven 八:eight 九:nine 十:ten 百:hundred 千:thousand 万:ten thousand 円:yen 日:sun 月:moon 火:fire 水:water 木:tree 金:gold 土:soil 年:year 時:time 間:between 今:now 午:noon 前:before 後:after 半:half 毎:every 人:person 子:child 女:woman 男:man 父:father 母:mother 友:friend 名:name 先:ahead 生:life 山:mountain 川:river 天:sky 気:spirit 雨:rain 上:up 下:down 中:middle 外:outside 右:right 左:left 東:east 西:west 南:south 北:north 国:country 校:school 行:go 来:come 見:see 聞:hear 食:eat 読:read 書:write 話:talk 出:go out 入:enter 休:rest 大:big 小:small 高:high 長:long 白:white 少:few 学:study 語:language 本:book 電:electricity 車:car 何:what";
  const KANJI = KANJI_DATA.split(/ (?=\S:)/).map((t) => {
    const [ch, meaning] = t.split(":");
    return { ch, key: ch, meaning, label: meaning, href: "/n5-kanji-workbook#kanji-list" };
  });
  // Look-alikes: when one of these is the target, the others come first as decoys.
  const LOOK = ["ぬめ", "ねれわ", "はほま", "さちき", "るろ", "いりこ", "あおめ", "くへ", "けは", "たな", "しつ", "うら",
    "シツ", "ソンリ", "ノメ", "クタケ", "ワウフ", "チテ", "ユコヨ", "ヌスフ", "マム", "ラフヲ", "ナメ", "ロコ", "エニ", "キモ", "ルレ", "ハヘ",
    "人入八", "日白百目", "木本休", "大天", "右左", "土上", "千十", "午年", "生先", "東車", "話語読", "間聞", "西四", "何休", "長高", "子学", "出山", "小少", "今会"];
  const JUNK = [["🧦", "a sock"], ["🍪", "a cookie"], ["🧸", "a teddy"], ["🔑", "the keys"], ["🧩", "a puzzle piece"], ["🪀", "a yo-yo"], ["🎈", "a balloon"], ["🥨", "a pretzel"]];

  const LEVELS = [
    { name: "hiragana", items: HIRA, ms: 60000 },
    { name: "katakana", items: KATA, ms: 55000 },
    { name: "kanji", items: KANJI, ms: 60000 },
  ];
  const ROUNDS = 5, TARGETS = 3, PENALTY_MS = 3000;
  const MODES = {
    kids: { cards: 8, speed: 10, clock: false, show: true },
    grown: { cards: 11, speed: 20, clock: true, show: false },
  };
  const COLORS = ["--lil", "--mint", "--pink", "--butter", "--peach", "--sky"];

  const $ = (id) => document.getElementById(id);
  const board = $("v-board"), floor = $("v-floor"), vac = $("v-vac"), task = $("v-task"), side = $("v-side"),
    listenBtn = $("v-listen"), startLayer = $("v-start"), startCard = startLayer.querySelector(".start-card");

  // ---- storage (may be blocked) -------------------------------------------
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } },
  };
  let best = parseInt(store.get("kv-best") || "0", 10) || 0;
  let mode = store.get("kv-mode") === "kids" ? "kids" : "grown";
  const showBest = () => {
    const line = $("v-best-line");
    if (line && best > 0) { line.hidden = false; $("v-best").textContent = best; }
  };
  showBest();

  // ---- audio ---------------------------------------------------------------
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
    if (!name) return;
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
  // Little sound effects made from noise: a whoosh for a catch, a cough for a wrong card.
  let noise = null;
  function sfx(kind) {
    if (!ac) return;
    try {
      if (!noise) {
        noise = ac.createBuffer(1, ac.sampleRate * 0.5, ac.sampleRate);
        const d = noise.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      }
      const t = ac.currentTime;
      const burst = (at, dur, f0, f1, vol) => {
        const src = ac.createBufferSource(), bp = ac.createBiquadFilter(), g = ac.createGain();
        src.buffer = noise; bp.type = "bandpass"; bp.Q.value = 1.2;
        bp.frequency.setValueAtTime(f0, at); bp.frequency.exponentialRampToValueAtTime(f1, at + dur);
        g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(vol, at + dur * 0.25);
        g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
        src.connect(bp); bp.connect(g); g.connect(ac.destination);
        src.start(at); src.stop(at + dur + 0.02);
      };
      if (kind === "whoosh") burst(t, 0.22, 500, 2600, 0.25);
      else { burst(t, 0.12, 380, 220, 0.45); burst(t + 0.16, 0.14, 340, 200, 0.4); }
    } catch (e) { /* ignore */ }
  }

  const clock = (ms) => { const sec = Math.ceil(ms / 1000); return Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0"); };

  // ---- state ---------------------------------------------------------------
  let W = 0, H = 0, S = 56; // board size, card size
  let cards = [], level = 0, pending = 0, running = false, t0 = 0, last = 0;
  let target = null, left = 0, round = 0, used = [];
  let caught = 0, wrong = 0, streak = 0;
  let runCaught = 0, runWrong = 0, runBestStreak = 0, missed = [], snap = { c: 0, w: 0 }, lastCleared = true;
  const noz = { x: 0, y: 0, on: false, shake: 0 };

  // ---- layout and vacuum drawing ---------------------------------------------
  function layout() {
    W = board.clientWidth;
    H = W < 520 ? 420 : 430;
    board.style.height = H + "px";
    S = Math.round(Math.max(44, Math.min(58, W / 8.5)));
    board.style.setProperty("--s", S + "px");
    if (!noz.x) { noz.x = W * 0.55; noz.y = H * 0.6; }
    noz.x = Math.min(noz.x, W - 10);
    cards.forEach(keepInside);
    drawVac();
  }

  const can = () => ({ x: 8, y: H - 96, w: 66, h: 88 }); // canister box, bottom left
  function drawVac() {
    const c = can(), grip = { x: noz.x + 24, y: noz.y + 34 };
    const port = { x: c.x + c.w - 14, y: c.y + 14 };
    const fill = target ? Math.min(1, (round * TARGETS + (round >= ROUNDS ? 0 : TARGETS - left)) / (ROUNDS * TARGETS)) : 0;
    const bagH = 40, bagY = c.y + 30 + bagH * (1 - fill);
    const sx = noz.shake ? (Math.random() - 0.5) * 6 : 0;
    const hose = "M" + port.x + " " + port.y + " C" + (port.x + 10) + " " + (port.y - 70) + " " + (grip.x + 30) + " " + (grip.y + 70) + " " + grip.x + " " + grip.y;
    vac.innerHTML =
      // canister with a window that fills as the level goes on
      '<g><rect x="' + c.x + '" y="' + c.y + '" width="' + c.w + '" height="' + (c.h - 10) + '" rx="16" fill="var(--sky)" stroke="#2b2b2b" stroke-width="2.4"/>' +
      '<rect x="' + (c.x + 14) + '" y="' + (c.y + 30) + '" width="' + (c.w - 28) + '" height="' + bagH + '" rx="6" fill="#f7f6f3" stroke="#2b2b2b" stroke-width="1.8"/>' +
      '<rect x="' + (c.x + 15) + '" y="' + bagY.toFixed(1) + '" width="' + (c.w - 30) + '" height="' + Math.max(0, c.y + 30 + bagH - bagY - 1).toFixed(1) + '" rx="5" fill="var(--butter)"/>' +
      '<circle cx="' + (c.x + 16) + '" cy="' + (c.y + c.h - 8) + '" r="7" fill="#f7f6f3" stroke="#2b2b2b" stroke-width="2.2"/>' +
      '<circle cx="' + (c.x + c.w - 16) + '" cy="' + (c.y + c.h - 8) + '" r="7" fill="#f7f6f3" stroke="#2b2b2b" stroke-width="2.2"/>' +
      '<path d="M' + (c.x + 18) + " " + (c.y + 14) + " h20" + '" stroke="#2b2b2b" stroke-width="2.4" stroke-linecap="round"/></g>' +
      // hose
      '<path d="' + hose + '" fill="none" stroke="#2b2b2b" stroke-width="9" stroke-linecap="round"/>' +
      '<path d="' + hose + '" fill="none" stroke="var(--lil)" stroke-width="5" stroke-linecap="round" stroke-dasharray="3 5"/>' +
      // wand and head
      '<g transform="translate(' + sx.toFixed(1) + ' 0)">' +
      '<path d="M' + grip.x + " " + grip.y + " L" + (noz.x + 6) + " " + (noz.y + 6) + '" stroke="#2b2b2b" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M' + grip.x + " " + grip.y + " L" + (noz.x + 6) + " " + (noz.y + 6) + '" stroke="var(--peach)" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M' + (noz.x - 32) + " " + (noz.y - 10) + " L" + (noz.x + 32) + " " + (noz.y - 10) + " L" + (noz.x + 26) + " " + (noz.y + 11) +
      " L" + (noz.x - 26) + " " + (noz.y + 11) + 'Z" fill="var(--mint)" stroke="#2b2b2b" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<path d="M' + (noz.x - 22) + " " + (noz.y + 6) + " H" + (noz.x + 22) + '" stroke="#2b2b2b" stroke-width="1.6" stroke-dasharray="2 4" opacity=".6"/>' +
      (noz.on ? '<g class="wind" stroke="#2b2b2b" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".55">' +
        '<path d="M' + (noz.x - 34) + " " + (noz.y - 22) + " q10 6 14 14" + '"/><path d="M' + (noz.x + 34) + " " + (noz.y - 22) + " q-10 6 -14 14" + '"/>' +
        '<path d="M' + noz.x + " " + (noz.y - 34) + " v12" + '"/></g>' : "") +
      "</g>";
  }

  // ---- cards -----------------------------------------------------------------
  function keepInside(c) {
    const m = S / 2 + 4;
    c.x = Math.max(m, Math.min(W - m, c.x));
    c.y = Math.max(m, Math.min(H - m, c.y));
  }
  function freeSpot() {
    const c = can(), m = S / 2 + 6;
    for (let tries = 0; tries < 60; tries++) {
      const x = m + Math.random() * (W - 2 * m), y = m + Math.random() * (H - 2 * m);
      if (x < c.x + c.w + m && y > c.y - m) continue; // keep clear of the canister
      if (cards.some((o) => o.state !== "gone" && Math.hypot(o.x - x, o.y - y) < S * 1.15)) continue;
      return [x, y];
    }
    return [m + Math.random() * (W - 2 * m), m + Math.random() * (H * 0.6)];
  }
  function addCard(kind, item, i) {
    const [x, y] = freeSpot();
    const sp = MODES[mode].speed * (0.6 + Math.random() * 0.8), a = Math.random() * Math.PI * 2;
    const el = document.createElement(kind === "junk" ? "span" : "button");
    const r = (Math.random() * 16 - 8).toFixed(1);
    if (kind === "junk") {
      el.className = "vcard junk in";
      el.textContent = item[0];
      el.setAttribute("aria-hidden", "true");
    } else {
      el.type = "button";
      el.className = "vcard in" + (item.ch.length > 1 ? " two" : "");
      el.style.setProperty("--c", "var(" + COLORS[(i + round) % 6] + ")");
      el.innerHTML = '<span lang="ja">' + item.ch + "</span>";
      el.setAttribute("aria-label", item.ch);
    }
    el.style.setProperty("--r", r + "deg");
    floor.appendChild(el);
    const c = { el, kind, item, x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, state: "free", cool: 0 };
    if (kind !== "junk") {
      el.addEventListener("click", (e) => { // keyboard (Enter/Space): move the vacuum there and suck
        if (e.detail !== 0 || !running || c.state !== "free") return;
        noz.x = c.x; noz.y = c.y; suck(c, performance.now());
      });
    }
    cards.push(c);
    return c;
  }
  function placeCard(c) {
    c.el.style.transform = "translate(" + (c.x - S / 2).toFixed(1) + "px," + (c.y - S / 2).toFixed(1) + "px) rotate(var(--r))" +
      (c.state === "sucking" ? " scale(" + c.k.toFixed(2) + ")" : "");
  }

  function pickTarget() {
    const items = LEVELS[level].items;
    let options = items.filter((p) => !used.includes(p.key));
    if (!options.length) { used = []; options = items; }
    const t = options[Math.floor(Math.random() * options.length)];
    used.push(t.key);
    return t;
  }
  function decoys(t, n) {
    const items = LEVELS[level].items, out = [], seen = new Set([t.key]);
    const group = LOOK.find((g) => g.includes(t.ch));
    if (group) {
      [...group].forEach((ch) => {
        const it = items.find((p) => p.ch === ch);
        if (it && !seen.has(it.key)) { out.push(it); seen.add(it.key); }
      });
    }
    const rest = items.filter((p) => !seen.has(p.key)).sort(() => Math.random() - 0.5);
    while (out.length < n && rest.length) { const it = rest.pop(); out.push(it); seen.add(it.key); }
    return out.slice(0, n);
  }

  function newRound() {
    cards.forEach((c) => c.el.remove());
    cards = [];
    target = pickTarget();
    left = TARGETS;
    const n = MODES[mode].cards;
    const list = [];
    for (let i = 0; i < TARGETS; i++) list.push(["hit", target]);
    decoys(target, n - TARGETS).forEach((d) => list.push(["miss", d]));
    list.sort(() => Math.random() - 0.5);
    list.forEach(([kind, item], i) => addCard(kind, item, i));
    const junk = [...JUNK].sort(() => Math.random() - 0.5).slice(0, 2);
    junk.forEach((j) => addCard("junk", j, 0));
    cards.forEach(placeCard);
    renderTask();
    if (target.audio) { load(target.audio); setTimeout(() => { if (running) say(target.audio); }, 250); }
    listenBtn.disabled = !target.audio;
  }

  function renderTask() {
    if (!target) { task.innerHTML = ""; return; }
    const show = MODES[mode].show, isKanji = !target.audio;
    let what;
    if (isKanji) {
      what = show ? 'every <span class="tk" lang="ja">' + target.ch + '</span> <span class="tm">' + target.meaning + "</span>"
        : 'the kanji for <span class="hl" style="--hl:var(--butter)">' + target.meaning + "</span>";
    } else {
      what = show ? 'every <span class="tk" lang="ja">' + target.ch + "</span>"
        : 'every <span class="hl" style="--hl:var(--sky)">sound you hear</span>';
    }
    const dots = Array.from({ length: TARGETS }, (_, i) => '<i class="dot' + (i < TARGETS - left ? " got" : "") + '"></i>').join("");
    task.innerHTML = '<span class="tw">suck up ' + what + '</span><span class="tl"><span class="dots" aria-label="' +
      (TARGETS - left) + " of " + TARGETS + ' found">' + dots + "</span> round " + Math.min(round + 1, ROUNDS) + "/" + ROUNDS + "</span>";
  }

  // ---- suction ---------------------------------------------------------------
  function suck(c, now) {
    c.state = "sucking"; c.t = now; c.sx = c.x; c.sy = c.y; c.k = 1;
    sfx("whoosh");
  }
  function resolve(c) {
    if (c.kind === "hit") {
      c.state = "gone"; c.el.remove();
      caught++; runCaught++; streak++; left--;
      runBestStreak = Math.max(runBestStreak, streak);
      burst(noz.x, noz.y);
      floatText(streak >= 3 ? "+1  ×" + streak : "+1", noz.x, noz.y - 40, false);
      if (left <= 0) {
        round++;
        renderTask(); hud(); drawVac();
        if (round >= ROUNDS) { setTimeout(() => finish(true), 350); return; }
        floatText("room clean! next round", W / 2, H / 2, false);
        setTimeout(() => { if (running) newRound(); }, 700);
      }
    } else if (c.kind === "junk") {
      c.state = "gone"; c.el.remove();
      floatText(c.item[1] + "! +0", noz.x, noz.y - 40, false);
    } else {
      // Wrong card: cough it back out
      wrong++; runWrong++; streak = 0;
      if (!missed.includes(target)) missed.push(target);
      sfx("cough");
      noz.shake = performance.now() + 450;
      c.state = "free"; c.k = 1; c.cool = performance.now() + 900;
      const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.2, sp = 260;
      c.x = noz.x; c.y = noz.y - S * 0.6; c.vx = Math.cos(a) * sp; c.vy = Math.sin(a) * sp;
      c.el.classList.remove("bad"); void c.el.offsetWidth; c.el.classList.add("bad");
      const name = c.item.audio ? c.item.ch + " (" + c.item.audio + ")" : c.item.ch + " (" + c.item.meaning + ")";
      const pen = MODES[mode].clock;
      if (pen) t0 -= PENALTY_MS;
      floatText("cough! that's " + name + (pen ? "  −3 s" : ""), noz.x, noz.y + 44, true);
      if (target.audio) setTimeout(() => { if (running) say(target.audio); }, 450);
    }
    renderTask(); hud();
  }

  // ---- main loop -------------------------------------------------------------
  function tick(now) {
    if (!running) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const R = S * 0.55 + 8;
    const still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    cards.forEach((c) => {
      if (c.state === "gone") return;
      if (c.state === "sucking") {
        const p = Math.min(1, (now - c.t) / 220);
        c.x = c.sx + (noz.x - c.sx) * p; c.y = c.sy + (noz.y - c.sy) * p; c.k = 1 - 0.8 * p;
        placeCard(c);
        if (p >= 1) resolve(c);
        return;
      }
      if (!still || Math.hypot(c.vx, c.vy) > 40) { c.x += c.vx * dt; c.y += c.vy * dt; }
      const base = MODES[mode].speed;
      const v = Math.hypot(c.vx, c.vy);
      if (v > base * 1.5) { c.vx *= 0.94; c.vy *= 0.94; } // ejected cards slow down
      const m = S / 2 + 4;
      if (c.x < m || c.x > W - m) { c.vx = -c.vx; }
      if (c.y < m || c.y > H - m) { c.vy = -c.vy; }
      keepInside(c);
      if (noz.on && now > c.cool && Math.hypot(c.x - noz.x, c.y - noz.y) < R) suck(c, now);
      placeCard(c);
    });
    if (noz.shake && now > noz.shake) noz.shake = 0;
    drawVac();
    if (MODES[mode].clock) {
      const ms = LEVELS[level].ms, t = now - t0, rest = Math.max(0, ms - t);
      $("v-time").textContent = clock(rest);
      $("v-ring").setAttribute("stroke-dashoffset", (94.25 * (1 - rest / ms)).toFixed(2));
      if (t >= ms) { finish(false); return; }
    }
    requestAnimationFrame(tick);
  }

  // ---- game flow -------------------------------------------------------------
  function modeButtons() {
    return '<div class="modes" role="radiogroup" aria-label="Mode">' +
      '<button type="button" role="radio" data-mode="kids" aria-checked="' + (mode === "kids") + '">kids<small>see the kana · no clock</small></button>' +
      '<button type="button" role="radio" data-mode="grown" aria-checked="' + (mode === "grown") + '">grown-ups<small>sound only · beat the clock</small></button></div>';
  }
  function levelText(i) {
    const what = ["hiragana: suck up the kana you hear", "katakana: watch out for look-alikes", "kanji: suck up the kanji that means…"][i];
    return "Level " + (i + 1) + " of 3, " + what + ". " + ROUNDS + " rooms to clean" +
      (MODES[mode].clock ? " in " + LEVELS[i].ms / 1000 + " seconds." : ", no clock.");
  }
  function startCardHtml(title, text, button, withModes) {
    startCard.innerHTML = '<p class="start-big">' + title + '</p><p class="start-small">' + text + "</p>" +
      (withModes ? modeButtons() : "") + '<button class="hbtn" type="button" id="v-go">' + button + "</button>";
    wireStart();
    startLayer.hidden = false;
  }
  function wireStart() {
    $("v-go").addEventListener("click", () => begin(pending));
    startCard.querySelectorAll("[data-mode]").forEach((b) => b.addEventListener("click", () => {
      mode = b.dataset.mode; store.set("kv-mode", mode);
      startCard.querySelectorAll("[data-mode]").forEach((o) => o.setAttribute("aria-checked", String(o === b)));
      const small = startCard.querySelector(".start-small");
      if (small && pending === 0) small.textContent = levelText(0) + " Press and drag over the floor to vacuum. Leave the wrong cards alone!";
      hudMode();
    }));
  }

  function begin(lv) {
    unlockAudio();
    if (lv === 0) { runCaught = runWrong = runBestStreak = 0; missed = []; }
    else if (!lastCleared) { runCaught = snap.c; runWrong = snap.w; } // a retry replaces the failed attempt
    snap = { c: runCaught, w: runWrong };
    level = lv; round = 0; caught = wrong = streak = 0; used = [];
    layout();
    running = true;
    board.classList.add("live");
    startLayer.hidden = true;
    newRound();
    side.innerHTML = '<h2 class="side-title">level ' + (level + 1) + ": " + LEVELS[level].name + "</h2>" +
      "<p>" + (level === 2
        ? "Read the meaning, then vacuum up the three kanji that match it."
        : MODES[mode].show ? "Vacuum up the three cards that show the kana. Say it out loud as you catch it."
          : "Listen, then vacuum up the three cards with that sound. Press “hear it again” if you need it.") +
      " Wrong cards get coughed back out" + (MODES[mode].clock ? " and cost 3 seconds" : "") + ".</p>";
    hud(); hudMode();
    t0 = last = performance.now();
    requestAnimationFrame(tick);
    track("kana_vacuum_start", { level: level + 1, mode });
  }

  function finish(cleared) {
    if (!running) return;
    running = false; lastCleared = cleared; noz.on = false;
    board.classList.remove("live");
    listenBtn.disabled = true;
    const lastLv = level === LEVELS.length - 1, runOver = !cleared || lastLv;
    let newBest = false;
    if (runOver && runCaught > best) { best = runCaught; newBest = true; store.set("kv-best", String(best)); }
    if (cleared && !lastLv) {
      pending = level + 1;
      startCardHtml("Level " + (level + 1) + " clean!", "You caught " + caught + ". Next: " + levelText(level + 1), "next level →", false);
    } else if (cleared) {
      pending = 0;
      startCardHtml("All 3 levels clean!", "You caught " + runCaught + " cards in all. Try the other mode?", "play again", true);
    } else {
      pending = level;
      startCardHtml("Time's up!", "The room is still messy. " + levelText(level), "try again", false);
    }
    renderResult(cleared, lastLv, newBest);
    drawVac();
    track("kana_vacuum_end", { level: level + 1, cleared, score: runCaught, mode });
  }

  function hud() {
    $("v-level").textContent = level + 1;
    $("v-score").textContent = runCaught;
    $("v-streak").textContent = "×" + streak;
  }
  function hudMode() {
    $("v-clock").hidden = !MODES[mode].clock;
    if (!running) {
      $("v-time").textContent = clock(LEVELS[pending].ms);
      $("v-ring").setAttribute("stroke-dashoffset", "0");
    }
  }

  function renderResult(cleared, lastLv, newBest) {
    const total = runCaught + runWrong;
    const acc = total ? Math.round((runCaught / total) * 100) + "%" : "–";
    const tilt = ["-1.5deg", "1deg", "-.5deg", "1.5deg", "-1deg", ".5deg"];
    const chips = missed.slice(0, 8).map((m, i) =>
      '<a class="chip" lang="ja" href="' + m.href + '" style="background:var(' + COLORS[i % 6] + ");--r:" + tilt[i % 6] + '">' +
      m.ch + "<small>" + m.label + "</small></a>").join("");
    const title = cleared ? (lastLv ? "all 3 levels clean!" : "level " + (level + 1) + " clean!") : "time's up!";
    side.innerHTML =
      '<h2 class="side-title">' + title + "</h2>" +
      '<p class="big"><span class="hl" style="--hl:var(--butter)">' + runCaught + "</span> caught</p>" +
      '<div class="stats"><span>level <b>' + (level + 1) + " of 3</b></span><span>accuracy <b>" + acc + "</b></span>" +
      "<span>best streak <b>×" + runBestStreak + "</b></span>" +
      "<span>" + (newBest ? "<b>new best!</b>" : "your best <b>" + best + "</b>") + "</span></div>" +
      (missed.length
        ? '<p class="miss">These tripped you up (tap one to ' + (missed.some((m) => m.audio) ? "see its stroke order" : "learn it") + "):</p><div class=\"chips\">" + chips + "</div>"
        : '<p class="miss">No coughs so far. Spotless!</p>') +
      '<div class="acts"><a href="/games/hiragana-game">play the Hiragana Game →</a><a href="/">practise on the chart →</a></div>';
  }

  function burst(x, y) {
    const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    s.setAttribute("class", "burst");
    s.setAttribute("viewBox", "0 0 100 100");
    const D = 70;
    Object.assign(s.style, { left: x - D / 2 + "px", top: y - D / 2 + "px", width: D + "px", height: D + "px" });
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
    const half = Math.min(150, W / 2 - 4);
    p.style.left = Math.max(half, Math.min(W - half, x)) + "px";
    p.style.top = Math.max(10, Math.min(H - 30, y)) + "px";
    board.appendChild(p);
    setTimeout(() => p.remove(), 950);
  }
  function track(name, params) {
    try { if (typeof window.gtag === "function") window.gtag("event", name, params); } catch (e) { /* ignore */ }
    try { if (typeof window.clarity === "function") window.clarity("event", name); } catch (e) { /* ignore */ }
  }

  // ---- input -------------------------------------------------------------------
  function point(e) {
    const r = board.getBoundingClientRect();
    noz.x = Math.max(0, Math.min(W, e.clientX - r.left));
    noz.y = Math.max(0, Math.min(H, e.clientY - r.top));
  }
  board.addEventListener("pointerdown", (e) => {
    if (!running || e.target.closest(".start")) return;
    unlockAudio();
    point(e); noz.on = true;
    try { board.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    if (e.pointerType !== "mouse") e.preventDefault();
  });
  board.addEventListener("pointermove", (e) => { if (running) point(e); });
  const stop = () => { noz.on = false; };
  board.addEventListener("pointerup", stop);
  board.addEventListener("pointercancel", stop);
  board.addEventListener("lostpointercapture", stop);

  wireStart();
  listenBtn.addEventListener("click", () => { if (running && target && target.audio) say(target.audio); });
  document.addEventListener("keydown", (e) => {
    if (e.target.closest && e.target.closest("input, textarea, select")) return;
    if ((e.code === "Space" || e.key === " ") && !running && !startLayer.hidden && !e.target.closest("a, button, summary")) {
      e.preventDefault(); begin(pending);
    } else if ((e.key === "r" || e.key === "R") && running && target && target.audio) {
      say(target.audio);
    }
  });
  const ro = new ResizeObserver(() => layout());
  ro.observe(board);
  layout();
  hudMode();
  startCard.querySelectorAll("[data-mode]").forEach((o) => o.setAttribute("aria-checked", String(o.dataset.mode === mode)));
})();
