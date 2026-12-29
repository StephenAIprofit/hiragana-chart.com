/* Word Builder: see a picture, build its word from kana tiles in the right order.
   Level 1: two-kana hiragana words, level 2: longer hiragana words,
   level 3: katakana loanwords. Each tile says its sound when it lands. */
(() => {
  const DATA = "あ,ア,a い,イ,i う,ウ,u え,エ,e お,オ,o か,カ,ka き,キ,ki く,ク,ku け,ケ,ke こ,コ,ko さ,サ,sa し,シ,shi す,ス,su せ,セ,se そ,ソ,so た,タ,ta ち,チ,chi つ,ツ,tsu て,テ,te と,ト,to な,ナ,na に,ニ,ni ぬ,ヌ,nu ね,ネ,ne の,ノ,no は,ハ,ha ひ,ヒ,hi ふ,フ,fu へ,ヘ,he ほ,ホ,ho ま,マ,ma み,ミ,mi む,ム,mu め,メ,me も,モ,mo や,ヤ,ya ゆ,ユ,yu よ,ヨ,yo ら,ラ,ra り,リ,ri る,ル,ru れ,レ,re ろ,ロ,ro わ,ワ,wa を,ヲ,wo ん,ン,n が,ガ,ga ぎ,ギ,gi ぐ,グ,gu げ,ゲ,ge ご,ゴ,go ざ,ザ,za じ,ジ,ji ず,ズ,zu ぜ,ゼ,ze ぞ,ゾ,zo だ,ダ,da ぢ,ヂ,ji,di づ,ヅ,zu,du で,デ,de ど,ド,do ば,バ,ba び,ビ,bi ぶ,ブ,bu べ,ベ,be ぼ,ボ,bo ぱ,パ,pa ぴ,ピ,pi ぷ,プ,pu ぺ,ペ,pe ぽ,ポ,po きゃ,キャ,kya きゅ,キュ,kyu きょ,キョ,kyo しゃ,シャ,sha しゅ,シュ,shu しょ,ショ,sho ちゃ,チャ,cha ちゅ,チュ,chu ちょ,チョ,cho にゃ,ニャ,nya にゅ,ニュ,nyu にょ,ニョ,nyo ひゃ,ヒャ,hya ひゅ,ヒュ,hyu ひょ,ヒョ,hyo みゃ,ミャ,mya みゅ,ミュ,myu みょ,ミョ,myo りゃ,リャ,rya りゅ,リュ,ryu りょ,リョ,ryo ぎゃ,ギャ,gya ぎゅ,ギュ,gyu ぎょ,ギョ,gyo じゃ,ジャ,ja じゅ,ジュ,ju じょ,ジョ,jo ぢゃ,ヂャ,ja,dya ぢゅ,ヂュ,ju,dyu ぢょ,ヂョ,jo,dyo びゃ,ビャ,bya びゅ,ビュ,byu びょ,ビョ,byo ぴゃ,ピャ,pya ぴゅ,ピュ,pyu ぴょ,ピョ,pyo";
  const SOUND = {};
  DATA.split(" ").forEach((t) => { const [h, k, audio] = t.split(","); if (h.length === 1) { SOUND[h] = audio; SOUND[k] = audio; } });
  const HIRA = Object.keys(SOUND).filter((c) => c >= "\u3041" && c <= "\u309f" && c !== "ぢ" && c !== "づ" && c !== "を");
  const KATA = Object.keys(SOUND).filter((c) => c >= "\u30a0" && c <= "\u30ff" && c !== "ヂ" && c !== "ヅ" && c !== "ヲ");
  // [level, word, romaji, meaning, picture]; every word is in JMdict
  const WORDS = [[1, "いぬ", "inu", "dog", "🐕"], [1, "ねこ", "neko", "cat", "🐈"], [1, "はな", "hana", "flower", "🌸"], [1, "くつ", "kutsu", "shoes", "👟"], [1, "かさ", "kasa", "umbrella", "☂️"], [1, "ほし", "hoshi", "star", "⭐"], [1, "つき", "tsuki", "moon", "🌙"], [1, "くも", "kumo", "cloud", "☁️"], [1, "うし", "ushi", "cow", "🐄"], [1, "かに", "kani", "crab", "🦀"], [1, "いえ", "ie", "house", "🏠"], [1, "やま", "yama", "mountain", "⛰️"], [1, "とり", "tori", "bird", "🐦"], [1, "さる", "saru", "monkey", "🐒"], [1, "くま", "kuma", "bear", "🐻"], [1, "たこ", "tako", "octopus", "🐙"], [1, "かぎ", "kagi", "key", "🔑"], [1, "ゆき", "yuki", "snow", "❄️"], [1, "みみ", "mimi", "ear", "👂"], [1, "あめ", "ame", "rain", "🌧️"], [1, "うみ", "umi", "sea", "🌊"], [1, "ふね", "fune", "ship", "🚢"], [2, "りんご", "ringo", "apple", "🍎"], [2, "さかな", "sakana", "fish", "🐟"], [2, "うさぎ", "usagi", "rabbit", "🐇"], [2, "たまご", "tamago", "egg", "🥚"], [2, "くるま", "kuruma", "car", "🚗"], [2, "めがね", "megane", "glasses", "👓"], [2, "とけい", "tokei", "clock", "⏰"], [2, "みかん", "mikan", "mandarin", "🍊"], [2, "すいか", "suika", "watermelon", "🍉"], [2, "ぶどう", "budou", "grapes", "🍇"], [2, "いちご", "ichigo", "strawberry", "🍓"], [2, "かばん", "kaban", "bag", "👜"], [2, "てがみ", "tegami", "letter", "✉️"], [2, "でんわ", "denwa", "phone", "📞"], [2, "きのこ", "kinoko", "mushroom", "🍄"], [2, "ひつじ", "hitsuji", "sheep", "🐑"], [2, "かえる", "kaeru", "frog", "🐸"], [2, "くじら", "kujira", "whale", "🐋"], [2, "ねずみ", "nezumi", "mouse", "🐭"], [2, "おにぎり", "onigiri", "rice ball", "🍙"], [2, "ひこうき", "hikouki", "plane", "✈️"], [3, "パン", "pan", "bread", "🍞"], [3, "バナナ", "banana", "banana", "🍌"], [3, "トマト", "tomato", "tomato", "🍅"], [3, "ピザ", "piza", "pizza", "🍕"], [3, "ケーキ", "keeki", "cake", "🍰"], [3, "カメラ", "kamera", "camera", "📷"], [3, "テレビ", "terebi", "TV", "📺"], [3, "ペン", "pen", "pen", "🖊️"], [3, "ギター", "gitaa", "guitar", "🎸"], [3, "ロボット", "robotto", "robot", "🤖"], [3, "バス", "basu", "bus", "🚌"], [3, "タクシー", "takushii", "taxi", "🚕"], [3, "ドア", "doa", "door", "🚪"], [3, "ボール", "booru", "ball", "⚽"], [3, "ライオン", "raion", "lion", "🦁"], [3, "ペンギン", "pengin", "penguin", "🐧"], [3, "コアラ", "koara", "koala", "🐨"], [3, "メロン", "meron", "melon", "🍈"], [3, "ピアノ", "piano", "piano", "🎹"], [3, "アイス", "aisu", "ice cream", "🍦"]];
  const LOOK = ["ぬめ", "ねれわ", "はほま", "さちき", "るろ", "いりこ", "あおめ", "くへ", "けは", "たな", "しつ", "うら", "かが", "きぎさ",
    "シツ", "ソンリ", "ノメ", "クタケ", "ワウフ", "チテ", "ユコヨ", "ヌスフ", "マム", "ラフヲ", "ナメ", "ロコ", "エニ", "キモ", "ルレ", "ハヘ", "バパ", "ピビ", "ペベ"];
  const LEVELS = [
    { words: 6, extra: 3, script: HIRA, what: "two-kana hiragana words" },
    { words: 6, extra: 3, script: HIRA, what: "longer hiragana words" },
    { words: 6, extra: 4, script: KATA, what: "katakana loanwords" },
  ];
  const ROUNDS = 6;
  const COLORS = ["--lil", "--mint", "--pink", "--butter", "--peach", "--sky"];
  const TILT = ["-1.5deg", "1deg", "-.5deg", "1.5deg", "-1deg", ".5deg"];
  const $ = (id) => document.getElementById(id);
  const side = $("w-side"), startLayer = $("w-start"), startCard = startLayer.querySelector(".start-card"),
    pic = $("w-pic"), mean = $("w-mean"), slotsEl = $("w-slots"), tilesEl = $("w-tiles"), hintBtn = $("w-hint");

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } },
  };
  const clips = {};
  function say(ch) {
    const name = SOUND[ch];
    if (!name) return;
    try {
      const a = clips[name] || (clips[name] = new Audio("/audio/" + name + ".mp3"));
      a.currentTime = 0;
      a.play().catch(() => {});
    } catch (e) { /* no audio */ }
  }
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  let level = 0, pending = 0, running = false, queue = [], round = 0, word = null, pos = 0;
  let wordSlips = 0, hinted = false, perfect = 0, slips = 0, hints = 0, done = [];

  function begin(lv) {
    level = lv;
    queue = shuffle(WORDS.filter((w) => w[0] === lv + 1)).slice(0, ROUNDS);
    round = 0; perfect = 0; slips = 0; hints = 0; done = [];
    startLayer.hidden = true;
    running = true;
    side.innerHTML = '<h2 class="side-title">level ' + (lv + 1) + ": build the word</h2>" +
      "<p>" + LEVELS[lv].what[0].toUpperCase() + LEVELS[lv].what.slice(1) + ". Look at the picture, then tap the kana in order. Stuck? The hint lights up the next tile.</p>" +
      '<ol class="wlist" id="w-list"></ol>';
    track("word_builder_start", { level: lv + 1 });
    next();
  }

  function distractors(w, n) {
    const inWord = new Set(w), out = [];
    for (const ch of w) {
      const g = LOOK.find((s) => s.includes(ch));
      if (g) for (const o of g) if (!inWord.has(o) && !out.includes(o) && SOUND[o]) out.push(o);
    }
    shuffle(out);
    const pool = shuffle(LEVELS[level].script.filter((c) => !inWord.has(c) && !out.includes(c)));
    return out.slice(0, Math.min(2, n)).concat(pool).slice(0, n);
  }

  function next() {
    word = queue[round];
    pos = 0; wordSlips = 0; hinted = false;
    const w = [...word[1]];
    pic.textContent = word[4];
    pic.classList.remove("win");
    mean.innerHTML = '<span class="hl" style="--hl:var(' + COLORS[round % 6] + ')">' + word[3] + "</span>";
    slotsEl.innerHTML = w.map(() => '<span class="wslot"></span>').join("");
    const tiles = shuffle(w.concat(distractors(w, LEVELS[level].extra)));
    tilesEl.innerHTML = "";
    tiles.forEach((ch, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "wtile";
      b.lang = "ja";
      b.textContent = ch;
      b.style.setProperty("--r", TILT[i % 6]);
      b.style.setProperty("--c", "var(" + COLORS[i % 6] + ")");
      b.addEventListener("click", () => tap(b));
      tilesEl.appendChild(b);
    });
    hintBtn.disabled = false;
    hud();
  }

  function hud() {
    $("w-level").textContent = level + 1;
    $("w-round").textContent = Math.min(round + 1, ROUNDS) + "/" + ROUNDS;
    $("w-perfect").textContent = perfect;
  }

  function tap(b) {
    if (!running || b.disabled) return;
    const w = [...word[1]];
    if (b.textContent === w[pos]) {
      say(b.textContent);
      b.disabled = true;
      b.classList.add("used");
      b.classList.remove("hint");
      const slot = slotsEl.children[pos];
      slot.textContent = b.textContent;
      slot.classList.add("full");
      pos++;
      if (pos === w.length) solved();
    } else {
      wordSlips++; slips++;
      b.classList.remove("bad");
      void b.offsetWidth;
      b.classList.add("bad");
    }
  }

  function hint() {
    if (!running || !word) return;
    const w = [...word[1]];
    const t = [...tilesEl.children].find((b) => !b.disabled && b.textContent === w[pos]);
    if (!t) return;
    if (!hinted) hints++;
    hinted = true;
    t.classList.add("hint");
    t.focus({ preventScroll: true });
  }

  function solved() {
    const clean = !wordSlips && !hinted;
    if (clean) perfect++;
    done.push({ w: word, clean });
    pic.classList.add("win");
    mean.innerHTML += ' <span class="rom">' + word[2] + "</span>";
    hintBtn.disabled = true;
    [...tilesEl.children].forEach((b) => { b.disabled = true; });
    const li = document.createElement("li");
    li.innerHTML = word[4] + ' <span lang="ja">' + word[1] + "</span> <small>" + word[2] + "</small>" + (clean ? " ✓" : "");
    const list = $("w-list");
    if (list) list.appendChild(li);
    round++;
    hud();
    setTimeout(() => (round < ROUNDS ? next() : finish()), 1300);
  }

  function finish() {
    running = false;
    const lv = level, last = lv === LEVELS.length - 1;
    const key = "wb-best-" + (lv + 1), old = parseInt(store.get(key) || "-1", 10), newBest = perfect > old;
    if (newBest) store.set(key, String(perfect));
    track("word_builder_end", { level: lv + 1, perfect, slips, hints });
    const chips = done.map((d, i) =>
      '<span class="chip" lang="ja" style="background:var(' + COLORS[i % 6] + ");--r:" + TILT[i % 6] + '">' + d.w[4] + " " + d.w[1] + "<small>" + d.w[2] + "</small></span>").join("");
    side.innerHTML =
      '<h2 class="side-title">' + (last ? "all 3 levels done!" : "level " + (lv + 1) + " done!") + "</h2>" +
      '<p class="big"><span class="hl" style="--hl:var(--butter)">' + perfect + "/" + ROUNDS + "</span> perfect</p>" +
      '<div class="stats"><span>wrong taps <b>' + slips + "</b></span><span>hints <b>" + hints + "</b></span>" +
      "<span>" + (newBest ? "<b>new best!</b>" : "your best <b>" + old + "/" + ROUNDS + "</b>") + "</span></div>" +
      '<p class="miss">Words you built:</p><div class="chips">' + chips + "</div>" +
      '<div class="acts"><a href="/kanji-translator">see these words in kanji →</a><a href="/games/kana-memory">play Kana Memory →</a></div>';
    pending = last ? lv : lv + 1;
    startCard.innerHTML = '<p class="start-big">' + (last ? "All 3 levels done!" : "Level " + (lv + 1) + " done: " + perfect + " of " + ROUNDS + " perfect!") + "</p>" +
      '<p class="start-small">' + (last ? "Play level 3 again with new words, or start over from level 1." : "Next: level " + (lv + 2) + " of 3, " + LEVELS[lv + 1].what + ".") + "</p>" +
      '<button class="hbtn" type="button" id="w-go">' + (last ? "play level 3 again" : "next level →") + "</button>" +
      (last ? ' <button class="hbtn alt" type="button" id="w-restart">level 1</button>' : "");
    startLayer.hidden = false;
    $("w-go").addEventListener("click", () => begin(pending));
    if (last) $("w-restart").addEventListener("click", () => begin(0));
    $("w-go").focus({ preventScroll: true });
  }

  function track(name, params) {
    try { if (typeof window.gtag === "function") window.gtag("event", name, params); } catch (e) { /* ignore */ }
    try { if (typeof window.clarity === "function") window.clarity("event", name); } catch (e) { /* ignore */ }
  }

  $("w-go").addEventListener("click", () => begin(0));
  hintBtn.addEventListener("click", hint);
  document.addEventListener("keydown", (e) => {
    if (e.target.closest && e.target.closest("input, textarea, select, a, button, summary")) {
      if (!(e.key === "h" || e.key === "H")) return;
    }
    if ((e.code === "Space" || e.key === " ") && !running && !startLayer.hidden) { e.preventDefault(); begin(pending); }
    else if ((e.key === "h" || e.key === "H") && running) hint();
  });
  const b = parseInt(store.get("wb-best-1") || "-1", 10);
  if (b >= 0) { $("w-best-line").hidden = false; $("w-best").textContent = b + "/" + ROUNDS; }
})();
