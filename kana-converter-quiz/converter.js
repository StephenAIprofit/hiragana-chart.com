/* Hiragana <-> katakana quiz: see a kana, pick the same kana in the other script.
   Wrong options are look-alikes in the target script where possible.
   L1 basic 46, L2 + dakuten (71), L3 + yoon (107), L4 whole words. */
(() => {
  // hiragana,katakana,audio[,slug]: the same list as the games
  const DATA = "あ,ア,a い,イ,i う,ウ,u え,エ,e お,オ,o か,カ,ka き,キ,ki く,ク,ku け,ケ,ke こ,コ,ko さ,サ,sa し,シ,shi す,ス,su せ,セ,se そ,ソ,so た,タ,ta ち,チ,chi つ,ツ,tsu て,テ,te と,ト,to な,ナ,na に,ニ,ni ぬ,ヌ,nu ね,ネ,ne の,ノ,no は,ハ,ha ひ,ヒ,hi ふ,フ,fu へ,ヘ,he ほ,ホ,ho ま,マ,ma み,ミ,mi む,ム,mu め,メ,me も,モ,mo や,ヤ,ya ゆ,ユ,yu よ,ヨ,yo ら,ラ,ra り,リ,ri る,ル,ru れ,レ,re ろ,ロ,ro わ,ワ,wa を,ヲ,wo ん,ン,n が,ガ,ga ぎ,ギ,gi ぐ,グ,gu げ,ゲ,ge ご,ゴ,go ざ,ザ,za じ,ジ,ji ず,ズ,zu ぜ,ゼ,ze ぞ,ゾ,zo だ,ダ,da ぢ,ヂ,ji,di づ,ヅ,zu,du で,デ,de ど,ド,do ば,バ,ba び,ビ,bi ぶ,ブ,bu べ,ベ,be ぼ,ボ,bo ぱ,パ,pa ぴ,ピ,pi ぷ,プ,pu ぺ,ペ,pe ぽ,ポ,po きゃ,キャ,kya きゅ,キュ,kyu きょ,キョ,kyo しゃ,シャ,sha しゅ,シュ,shu しょ,ショ,sho ちゃ,チャ,cha ちゅ,チュ,chu ちょ,チョ,cho にゃ,ニャ,nya にゅ,ニュ,nyu にょ,ニョ,nyo ひゃ,ヒャ,hya ひゅ,ヒュ,hyu ひょ,ヒョ,hyo みゃ,ミャ,mya みゅ,ミュ,myu みょ,ミョ,myo りゃ,リャ,rya りゅ,リュ,ryu りょ,リョ,ryo ぎゃ,ギャ,gya ぎゅ,ギュ,gyu ぎょ,ギョ,gyo じゃ,ジャ,ja じゅ,ジュ,ju じょ,ジョ,jo ぢゃ,ヂャ,ja,dya ぢゅ,ヂュ,ju,dyu ぢょ,ヂョ,jo,dyo びゃ,ビャ,bya びゅ,ビュ,byu びょ,ビョ,byo ぴゃ,ピャ,pya ぴゅ,ピュ,pyu ぴょ,ピョ,pyo";
  const ALL = DATA.split(" ").map((t, i) => {
    const [h, k, audio, slug] = t.split(",");
    return { h, k, audio, slug: slug || audio, n: i };
  });
  const LEVELS = { basic: ALL.slice(0, 46), dakuten: ALL.slice(0, 71), yoon: ALL };
  // Native words (asked hiragana -> katakana) and loanwords (katakana -> hiragana), all in JMdict.
  const WORDS = [["りんご", "リンゴ", "ringo", "apple"], ["さかな", "サカナ", "sakana", "fish"], ["すし", "スシ", "sushi", "sushi"],
    ["さくら", "サクラ", "sakura", "cherry blossom"], ["ともだち", "トモダチ", "tomodachi", "friend"], ["きもの", "キモノ", "kimono", "kimono"],
    ["しゃしん", "シャシン", "shashin", "photo"], ["きって", "キッテ", "kitte", "stamp"], ["ねこ", "ネコ", "neko", "cat"], ["ひこうき", "ヒコウキ", "hikouki", "plane"],
    ["かめら", "カメラ", "kamera", "camera"], ["てれび", "テレビ", "terebi", "TV"], ["ばなな", "バナナ", "banana", "banana"], ["ぱん", "パン", "pan", "bread"],
    ["ぴあの", "ピアノ", "piano", "piano"], ["とまと", "トマト", "tomato", "tomato"], ["ぴざ", "ピザ", "piza", "pizza"], ["めろん", "メロン", "meron", "melon"],
    ["ぺんぎん", "ペンギン", "pengin", "penguin"], ["ろぼっと", "ロボット", "robotto", "robot"]].map((w, i) => ({ h: w[0], k: w[1], audio: w[2], mean: w[3], word: true, toK: i < 10 }));
  const LOOK = ["ぬめ", "ねれわ", "はほま", "さちき", "るろ", "いりこ", "あおめ", "くへ", "けは", "たな", "しつ", "うら", "そろ", "まも",
    "シツ", "ソンリ", "ノメ", "クタケ", "ワウフ", "チテ", "ユコヨ", "ヌスフ", "マム", "ラフヲ", "ナメ", "ロコ", "エニ", "キモ", "ルレ", "ハヘ", "セヤ", "ヲテ"];
  const NAMES = { basic: "L1 basic 46", dakuten: "L2 + dakuten", yoon: "L3 + yoon", words: "L4 words" };
  const $ = (id) => document.getElementById(id);
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } },
  };
  const shuffle = (list) => { const a = list.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const state = { level: "basic", dir: "hk", deck: [], index: 0, correct: 0, answered: 0, combo: 0, best: 0, wrongs: [], locked: false, review: false };

  function play(item) {
    if (item.word) return;
    try { new Audio("/audio/" + item.audio + ".mp3").play().catch(() => {}); } catch (e) { /* no audio */ }
  }
  // which way this question goes: true = show hiragana, answer katakana
  function toKata(item) {
    if (item.word) return state.dir === "hk" ? true : state.dir === "kh" ? false : item.toK;
    return state.dir === "hk" ? true : state.dir === "kh" ? false : item.mix;
  }
  function lookalikes(ch, pool) {
    const out = [];
    LOOK.forEach((g) => { if (g.includes(ch)) for (const o of g) if (o !== ch && pool.includes(o) && !out.includes(o)) out.push(o); });
    return shuffle(out);
  }
  function optionsFor(item, kata) {
    const ans = kata ? item.k : item.h;
    const field = kata ? "k" : "h";
    if (item.word) {
      const pool = ALL.slice(0, 71).map((e) => e[field]);
      const chars = [...ans], seen = new Set([ans]), out = [];
      let guard = 0;
      while (out.length < 3 && guard++ < 200) {
        const i = Math.floor(Math.random() * chars.length);
        const alt = lookalikes(chars[i], pool);
        const swap = alt.length && Math.random() < 0.8 ? alt[0] : pool[Math.floor(Math.random() * pool.length)];
        const c = chars.slice(); c[i] = swap;
        const w = c.join("");
        if (!seen.has(w)) { seen.add(w); out.push(w); }
      }
      return shuffle([ans].concat(out));
    }
    const levelPool = LEVELS[state.level].map((e) => e[field]);
    const same = levelPool.filter((c) => c.length === ans.length && c !== ans);
    let picks = ans.length === 1 ? lookalikes(ans, levelPool).slice(0, 2) : same.filter((c) => c[0] === ans[0] || c[1] === ans[1]);
    picks = shuffle(picks).slice(0, 2);
    shuffle(same).forEach((c) => { if (picks.length < 3 && !picks.includes(c)) picks.push(c); });
    return shuffle([ans].concat(picks));
  }

  function renderStats() {
    const total = state.deck.length || 1;
    $("score").textContent = state.correct;
    $("combo").textContent = state.combo;
    $("accuracy").textContent = (state.answered ? Math.round((state.correct / state.answered) * 100) : 0) + "%";
    $("count").textContent = Math.min(state.index + 1, total) + " / " + total;
    document.querySelector(".progress i").style.width = Math.round((Math.min(state.index, total) / total) * 100) + "%";
  }
  function start(review) {
    state.review = review;
    const base = state.level === "words" ? WORDS : LEVELS[state.level];
    state.deck = review ? state.wrongs.slice() : shuffle(base.map((e) => Object.assign({}, e, { mix: Math.random() < 0.5 })));
    state.wrongs = [];
    state.index = 0;
    if (!review) { state.correct = 0; state.answered = 0; state.combo = 0; state.best = 0; }
    $("result").classList.add("hidden");
    $("play").classList.remove("hidden");
    if (!review) track("kana_convert_start", { level: state.level, direction: state.dir });
    ask();
  }
  function ask() {
    if (state.index >= state.deck.length) return finish();
    state.locked = false;
    const item = state.deck[state.index], kata = toKata(item);
    $("ask").textContent = (item.word ? "How is this word written in " : "Which is the same kana in ") + (kata ? "katakana?" : "hiragana?");
    $("prompt").textContent = kata ? item.h : item.k;
    $("prompt").classList.toggle("word", !!item.word);
    const box = $("options");
    box.innerHTML = "";
    optionsFor(item, kata).forEach((txt) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "opt kana" + (item.word ? " word" : "");
      b.lang = "ja";
      b.textContent = txt;
      b.addEventListener("click", () => answer(item, kata, txt, b));
      box.appendChild(b);
    });
    $("feedback").innerHTML = "";
    renderStats();
  }
  function answer(item, kata, txt, btn) {
    if (state.locked) return;
    state.locked = true;
    state.answered++;
    const ans = kata ? item.k : item.h, ok = txt === ans;
    document.querySelectorAll("#options .opt").forEach((el) => { if (el.textContent === ans) el.classList.add("correct"); });
    if (ok) { state.correct++; state.combo++; state.best = Math.max(state.best, state.combo); }
    else { btn.classList.add("wrong"); state.combo = 0; state.wrongs.push(item); }
    play(item);
    const from = kata ? item.h : item.k;
    $("feedback").innerHTML = "<p>" + (ok ? "Correct." : "Not this one.") + ' <span lang="ja">' + from + "</span> in " + (kata ? "katakana" : "hiragana") +
      ' is <b lang="ja">' + ans + "</b> (" + item.audio + (item.word ? ", " + item.mean : "") + ").</p>" +
      '<p><button class="next" id="next" type="button">Next</button></p>';
    $("next").addEventListener("click", () => { state.index++; ask(); });
    $("next").focus({ preventScroll: true });
    renderStats();
  }
  function finish() {
    $("play").classList.add("hidden");
    const box = $("result");
    box.classList.remove("hidden");
    const total = state.deck.length, wrong = state.wrongs.length, right = total - wrong;
    const pct = Math.round((right / total) * 100);
    const key = "kc-best-" + state.level + "-" + state.dir, old = parseInt(store.get(key) || "-1", 10);
    if (!state.review && pct > old) store.set(key, String(pct));
    if (!state.review) track("kana_convert_end", { level: state.level, direction: state.dir, correct: right, total });
    let html = "<h2>Round done</h2><p>" + right + " of " + total + " correct (" + pct + "%). Best combo: " + state.best + "." +
      (!state.review ? (pct > old ? (old >= 0 ? " New best for " + NAMES[state.level] + "!" : "") : " Your best here: " + old + "%.") : "") + "</p>";
    if (wrong) {
      html += "<p>To review (tap one to see how to write it):</p><p class=\"misses\">" + state.wrongs.map((w) => w.word
        ? '<span class="miss" lang="ja">' + w.h + " · " + w.k + "</span>"
        : '<a class="miss" lang="ja" href="/katakana/' + w.slug + '">' + w.h + " · " + w.k + " <small>" + w.audio + "</small></a>").join("") + "</p>";
      html += '<p><button class="next" id="review" type="button">Review wrong answers</button></p>';
    }
    html += '<p><button class="ghost" id="again" type="button">Start again</button></p>' +
      '<p class="after">Next: match hiragana with katakana in <a href="/games/kana-memory">Kana Memory</a> level 2, or compare look-alikes on <a href="/confusable-kana">confusable kana</a>.</p>';
    box.innerHTML = html;
    const r = $("review");
    if (r) r.addEventListener("click", () => start(true));
    $("again").addEventListener("click", () => start(false));
    $("again").focus({ preventScroll: true });
    renderStats();
  }
  function track(name, params) {
    try { if (typeof window.gtag === "function") window.gtag("event", name, params); } catch (e) { /* ignore */ }
    try { if (typeof window.clarity === "function") window.clarity("event", name); } catch (e) { /* ignore */ }
  }
  function press(sel, attr, val) { document.querySelectorAll(sel).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset[attr] === val))); }
  document.querySelectorAll(".level").forEach((b) => b.addEventListener("click", () => {
    state.level = b.dataset.level; press(".level", "level", state.level);
    history.replaceState(null, "", "#" + state.level); start(false);
  }));
  document.querySelectorAll(".dir").forEach((b) => b.addEventListener("click", () => { state.dir = b.dataset.dir; press(".dir", "dir", state.dir); start(false); }));
  const h = location.hash.slice(1);
  if (NAMES[h]) { state.level = h; press(".level", "level", h); }
  start(false);
})();
