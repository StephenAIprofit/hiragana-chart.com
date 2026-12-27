const SVG_BASE = "https://raw.githubusercontent.com/parsimonhi/animCJK/master/svgsJa/";
let dict = [];
let ready = false;
let currentChar = "";

const form = document.getElementById("form");
const input = document.getElementById("q");
const results = document.getElementById("results");
const stage = document.getElementById("stage");
const stageTitle = document.getElementById("stage-title");
const stageMeta = document.getElementById("stage-meta");
const strokeBox = document.getElementById("stroke");
const strokeCount = document.getElementById("stroke-count");

// The dictionary is large (about 1.7 MB). Searches made before it arrives are
// queued and run as soon as it loads, with a visible "loading" message.
let pending = null;
fetch("/kanji-translator/dict.json")
  .then((res) => { if (!res.ok) throw new Error(res.status); return res.json(); })
  .then((data) => {
    dict = data;
    ready = true;
    if (pending) { const p = pending; pending = null; runSearch(p.query, p.onNone); }
  })
  .catch(() => {
    pending = null;
    results.innerHTML = '<p class="empty">The dictionary could not be loaded. Please check your connection and reload the page.</p>';
  });

function runSearch(query, onNone) {
  if (!query) return;
  if (!ready) {
    pending = { query: query, onNone: onNone };
    clearStage();
    hideSentence();
    results.innerHTML = '<p class="empty loading">Loading the dictionary… your search will appear in a moment.</p>';
    return;
  }
  const text = query.trim();
  // Romaji that is not an English word: work with it as kana (ikimasu -> いきます).
  let kanaText = text;
  const isExact = (t) => searchScored(t).some((x) => x.score >= 80);
  if (/^[a-zA-Z' -]+$/.test(text) && window.wanakana && !phraseRows(text).length && !isExact(text) &&
      !text.toLowerCase().split(/\s+/).some((w) => w.length > 1 && !STOP.has(w) && isEnglishWord(w))) {
    // the particle "wa" after a word is written は (watashi wa -> わたしは)
    const h = wanakana.toHiragana(text.toLowerCase().split(/\s+/).map((w, i) => (i > 0 && w === "wa" ? "ha" : w)).join(""));
    if (/^[\u3041-\u3096\u30fc]+$/.test(h)) kanaText = h;
  }
  if (/わ$/.test(kanaText) && isExact(kanaText.slice(0, -1) + "は")) kanaText = kanaText.slice(0, -1) + "は";  // こんにちわ
  const exact = phraseRows(text).length > 0 || searchScored(text).some((x) => x.score >= 80) || (kanaText !== text && searchScored(kanaText).some((x) => x.score >= 80));
  // A conjugated word (行きます, 食べた, のみたい): find its dictionary form.
  if (!exact) {
    const hits = conjugationHits(kanaText);
    if (hits.length) { renderConjugation(kanaText, hits, text); return; }
  }
  // A run of kana that is more than one dictionary word: convert it as a sentence.
  const segs = sentenceSegments(kanaText);
  if (segs) {
    renderSentence(segs);
    renderResults(segs.filter((x) => x.cands).map((x) => x.cands[x.pick]), query);
    return;
  }
  hideSentence();
  let found = search(kanaText !== text ? kanaText : text);
  let note = "";
  const ph = phraseRows(text);
  if (ph.length) found = ph.concat(found.filter((row) => !ph.some((x) => x.k === row.k))).slice(0, 20);
  if (!found.length) {
    const fb = fallbackSearch(text);
    found = fb.rows; note = fb.note;
  }
  renderResults(found, query, note);
  if (!found.length && onNone) onNone();
}

// ---------------------------------------------------------------------------
// Conjugation: the dictionary lists 行く, not 行きます / 行った / 行きたい.
// deinflect() undoes common endings (polite, past, te-form, negative, want to,
// let's, if, -ing, adjectives, です) step by step, and keeps a candidate only if
// it is a real dictionary word with matching kana ending (行く, not a noun).
// ---------------------------------------------------------------------------
const I_U = { "い": "う", "き": "く", "ぎ": "ぐ", "し": "す", "ち": "つ", "に": "ぬ", "び": "ぶ", "み": "む", "り": "る" };
const A_U = { "わ": "う", "か": "く", "が": "ぐ", "さ": "す", "た": "つ", "な": "ぬ", "ば": "ぶ", "ま": "む", "ら": "る" };
const O_U = { "お": "う", "こ": "く", "ご": "ぐ", "そ": "す", "と": "つ", "の": "ぬ", "ぼ": "ぶ", "も": "む", "ろ": "る" };
const E_U = { "え": "う", "け": "く", "げ": "ぐ", "せ": "す", "て": "つ", "ね": "ぬ", "べ": "ぶ", "め": "む", "れ": "る" };
// [ending, what it becomes, what it means, kind of stem left]
const DEINFLECT = [
  ["ませんでした", "", "polite past negative", "stem"], ["ました", "", "polite past", "stem"], ["ません", "", "polite negative", "stem"],
  ["ましょう", "", "let's", "stem"], ["ます", "", "polite", "stem"], ["たかった", "", "wanted to", "stem"], ["たくない", "", "don't want to", "stem"],
  ["たい", "", "want to", "stem"], ["ながら", "", "while", "stem"], ["なさい", "", "command", "stem"],
  ["ていました", "て", "was doing", ""], ["ています", "て", "is doing", ""], ["ている", "て", "is doing", ""], ["ていた", "て", "was doing", ""],
  ["ていない", "て", "is not doing", ""], ["てる", "て", "is doing", ""], ["てください", "て", "please", ""], ["てしまった", "て", "ended up", ""],
  ["でいました", "で", "was doing", ""], ["でいます", "で", "is doing", ""], ["でいる", "で", "is doing", ""], ["でいた", "で", "was doing", ""],
  ["でください", "で", "please", ""], ["でる", "で", "is doing", ""],
  ["たら", "た", "if / when", ""], ["だら", "だ", "if / when", ""], ["たり", "た", "things like", ""],
  ["て", "", "te-form", "te"], ["た", "", "past", "te"], ["で", "", "te-form", "de"], ["だ", "", "past", "de"],
  ["なかった", "ない", "past", ""], ["なくて", "ない", "and not", ""], ["なければ", "ない", "if not", ""], ["ないで", "ない", "without", ""],
  ["ない", "", "negative", "neg"], ["よう", "", "let's", "ichidan"], ["う", "", "let's", "vol"], ["ば", "", "if", "cond"],
  ["くなかった", "い", "past negative", ""], ["かった", "い", "past", ""], ["くない", "い", "negative", ""], ["くて", "い", "and", ""],
  ["ければ", "い", "if", ""], ["く", "い", "adverb", ""],
  ["じゃありません", "", "is not", "noun"], ["ではありません", "", "is not", "noun"], ["じゃない", "", "is not", "noun"], ["ではない", "", "is not", "noun"],
  ["でしょう", "", "probably", "noun"], ["でした", "", "was", "noun"], ["です", "", "is", "noun"], ["だった", "", "was", "noun"],
  ["な", "", "", "noun"], ["か", "", "question", "noun"], ["よ", "", "", "noun"], ["ね", "", "", "noun"],
];
function deinflectStep(w, outer) {
  const out = [];
  const add = (base, why, noun) => { if (base) out.push({ w: base, why: why, noun: !!noun }); };
  DEINFLECT.forEach(([end, to, why, kind]) => {
    if (!w.endsWith(end) || w.length <= end.length) return;
    // です, か and the adverb く come off the end of what was typed, never off a verb already undone (いく -> いい)
    if ((kind === "noun" || end === "く") && !outer) return;
    const rest = w.slice(0, -end.length);
    const last = rest.slice(-1), head = rest.slice(0, -1);
    if (!kind) return add(rest + to, why);
    if (kind === "noun") return add(rest + to, why, true);
    if (kind === "stem") {  // 行き(ます) -> 行く; 食べ(ます) -> 食べる; し -> する; き -> くる
      add(rest + "る", why);
      if (I_U[last]) add(head + I_U[last], why);
      if (rest === "し") add("する", why);
      if (rest.endsWith("し")) add(head + "する", why);
      if (rest === "き") add("くる", why);
    } else if (kind === "te") {  // 書い(て) -> 書く; 待っ(て) -> 待つ / 買う / 取る; 食べ(て) -> 食べる
      if (last === "っ") { ["う", "つ", "る"].forEach((u) => add(head + u, why)); if (/^(行|い)$/.test(head.slice(-1))) add(head + "く", why); }
      else if (last === "い") { add(head + "く", why); add(rest + "る", why); }
      else if (last === "し") { add(head + "す", why); add(head + "する", why); }
      else { add(rest + "る", why); if (rest === "き") add("くる", why); }
    } else if (kind === "de") {  // 泳い(で) -> 泳ぐ; 読ん(で) -> 読む / 死ぬ / 遊ぶ
      if (last === "い") add(head + "ぐ", why);
      if (last === "ん") ["む", "ぬ", "ぶ"].forEach((u) => add(head + u, why));
    } else if (kind === "neg") {  // 書か(ない) -> 書く; 食べ(ない) -> 食べる; し -> する; こ -> くる
      if (A_U[last]) add(head + A_U[last], why);
      add(rest + "る", why);
      if (rest.endsWith("し")) add(head + "する", why);
      if (rest === "こ") add("くる", why);
    } else if (kind === "ichidan") add(rest + "る", why);
    else if (kind === "vol" && O_U[last]) add(head + O_U[last], why);
    else if (kind === "cond" && E_U[last]) { add(head + E_U[last], why); if (last === "れ") add(head + "る", why); }
  });
  return out;
}
function deinflect(word) {
  const seen = new Map([[word, { w: word, why: [], noun: false, outer: true }]]);
  let layer = [seen.get(word)];
  for (let depth = 0; depth < 4 && layer.length; depth++) {
    const next = [];
    layer.forEach((c) => deinflectStep(c.w, c.outer).forEach((d) => {
      if (seen.has(d.w)) return;
      const item = { w: d.w, why: d.why ? [d.why].concat(c.why) : c.why, noun: d.noun, outer: c.outer && d.noun };
      seen.set(d.w, item); next.push(item);
    }));
    layer = next;
  }
  seen.delete(word);
  return Array.from(seen.values());
}
let byKanji = null, byHira = null;
function lookupBase(base, noun) {
  if (!byKanji) {
    byKanji = new Map(); byHira = new Map();
    dict.forEach((row) => {
      if (!byKanji.has(row.k)) byKanji.set(row.k, []);
      byKanji.get(row.k).push(row);
      const h = toHira(row.r);
      if (!byHira.has(h)) byHira.set(h, []);
      byHira.get(h).push(row);
    });
  }
  const rows = (byKanji.get(base) || []).slice();
  (byHira.get(base) || []).forEach((row) => {
    // A verb or adjective has to end in the same kana as the base (行く for いく), so a noun read いく is not taken.
    if (rows.indexOf(row) === -1 && (noun || row.k.slice(-1) === base.slice(-1))) rows.push(row);
  });
  return rows;
}
function conjugationHits(text) {
  if (!dict.length || text.length < 2 || /[a-zA-Z0-9]/.test(text)) return [];
  const hits = [], seen = new Set();
  const take = (row, c, prefix) => {
    const key = row.k + "|" + row.r;
    if (seen.has(key)) return;
    seen.add(key); hits.push({ row: row, why: c.why, steps: c.why.length, prefix: prefix });
  };
  deinflect(text).forEach((c) => {
    let rows = lookupBase(c.w, c.noun);
    // 勉強する -> 勉強
    if (!rows.length && c.w.endsWith("する") && c.w.length > 2) rows = lookupBase(c.w.slice(0, -2), true);
    rows.forEach((row) => take(row, c, ""));
    // お元気(ですか) -> 元気
    if (!rows.length && /^[おご御]/.test(c.w) && c.noun) lookupBase(c.w.slice(1), true).forEach((row) => take(row, c, c.w[0]));
  });
  // する (to do) before 擦る / 刷る, which share its reading
  const rank = (h) => (h.row.k === "為る" ? 1000 : 0) + (h.row.f || 0);
  hits.sort((a, b) => rank(b) - rank(a) || a.steps - b.steps);
  return hits.slice(0, 8);
}
// The conjugated kana written with the dictionary word's kanji: のみたい + 飲む -> 飲みたい
function rebuild(text, hit) {
  if (hit.prefix) {
    const inner = rebuild(text.slice(hit.prefix.length), Object.assign({}, hit, { prefix: "" }));
    return inner && hit.prefix + inner;
  }
  const k = hit.row.k, r = toHira(hit.row.r);
  if (r === "する") return text;
  if (!HAS_KANJI.test(k)) return null;
  let ok = 0;
  while (ok < k.length && ok < r.length && k[k.length - 1 - ok] === r[r.length - 1 - ok]) ok++;
  const kj = k.slice(0, k.length - ok), rd = r.slice(0, r.length - ok);
  if (text.startsWith(rd)) return kj + text.slice(rd.length);
  if (kj === "来" && rd === "く" && /^[きこ]/.test(text)) return "来" + text.slice(1);  // 来ます, 来ない
  return null;
}
const QUIET = new Set(["", "is", "question", "was"]);
function formNote(original, hit) {
  let why = hit.why.filter((w) => !QUIET.has(w));
  if (why.length > 1) why = why.filter((w) => w !== "te-form");
  const romaji = window.wanakana ? " (" + wanakana.toRomaji(hit.row.r) + ")" : "";
  return '<p class="form-note"><span class="jp">' + escapeHtml(original) + "</span> comes from the dictionary word <span class=\"jp\">" + escapeHtml(hit.row.k) + "</span>" + escapeHtml(romaji) +
    ": " + escapeHtml(hit.row.e.split(/,\s*/).slice(0, 3).join(", ")) + "." + (why.length ? " Form: <strong>" + escapeHtml(why.reverse().join(" + ")) + "</strong>." : "") + "</p>";
}

let englishWords = null;
function isEnglishWord(w) {
  if (!englishWords) { englishWords = new Set(); dict.forEach((row) => englishHeads(row.e).forEach((h) => englishWords.add(h))); }
  return englishWords.has(w);
}

// Everyday phrases that are not single dictionary entries. Checked by hand.
const PHRASES = {
  "i love you": [["愛してる", "あいしてる", "I love you (strong, romantic)"], ["大好き", "だいすき", "I love you, I really like you (warm, casual)"], ["好きです", "すきです", "I like you (a confession)"]],
  "i miss you": [["会いたい", "あいたい", "I miss you (literally: I want to see you)"], ["寂しい", "さびしい", "I'm lonely, I miss you"]],
  "how are you": [["お元気ですか", "おげんきですか", "How are you? (polite)"], ["元気？", "げんき？", "How are you? (casual)"]],
  "best friend": [["親友", "しんゆう", "best friend, close friend"]],
  "never give up": [["諦めないで", "あきらめないで", "don't give up"], ["頑張って", "がんばって", "hang in there, do your best"]],
  "dont give up": [["諦めないで", "あきらめないで", "don't give up"], ["頑張って", "がんばって", "hang in there, do your best"]],
  "merry christmas": [["メリークリスマス", "メリークリスマス", "Merry Christmas (written in katakana)"]],
  "my name is": [["私の名前は", "わたしのなまえは", "my name is … (end with です: 私の名前はエマです)"]],
  "see you later": [["また後で", "またあとで", "see you later"], ["またね", "またね", "see you (casual)"]],
  "see you": [["またね", "またね", "see you (casual)"], ["また後で", "またあとで", "see you later"]],
  "welcome back": [["お帰りなさい", "おかえりなさい", "welcome back, welcome home"]],
  "im home": [["ただいま", "ただいま", "I'm home"]],
};
function phraseRows(text) {
  const key = text.toLowerCase().replace(/[’']/g, "").replace(/[?!.,]/g, "").replace(/\s+/g, " ").trim();
  return (PHRASES[key] || []).map(([k, r, e]) => ({ k: k, r: r, e: e, f: 99 }));
}
function renderConjugation(text, hits, original) {
  const isKana = !HAS_KANJI.test(text);
  if (isKana) {
    // Show the whole input written in kanji, with the other possible words to switch to.
    const cands = [];
    hits.forEach((h) => {
      const k = rebuild(text, h);
      if (k && !cands.some((c) => c.k === k)) cands.push({ k: k, e: h.row.e, f: h.row.f || 0 });
    });
    if (cands.length) renderSentence([{ text: text, cands: cands, pick: 0 }]);
    else hideSentence();
  } else hideSentence();
  renderResults(hits.map((h) => h.row), original, formNote(original, hits[0]));
}

// Nothing matched: words inside a kanji sentence (私は学生です), the content words
// of an English phrase (best friend), or each kanji on its own.
const STOP = new Set("i you he she it we they me my your a an the to of is are am be in on at for and or with this that do not".split(" "));
function fallbackSearch(text) {
  if (HAS_KANJI.test(text)) {
    const rows = [], words = [];
    for (let i = 0; i < text.length;) {
      let hit = null;
      for (let len = Math.min(10, text.length - i); len >= 1 && !hit; len--) {
        const part = text.substr(i, len);
        if (!HAS_KANJI.test(part)) continue;
        // the kanji word, or a conjugated form of it (食べました -> 食べる)
        const direct = byKanjiRows(part);
        if (direct.length) hit = { rows: direct, len: len };
        else if (len > 1) { const h = conjugationHits(part); if (h.length) hit = { rows: [h[0].row], len: len }; }
      }
      if (hit) { hit.rows.slice(0, 2).forEach((row) => { if (rows.indexOf(row) === -1) rows.push(row); }); words.push(text.substr(i, hit.len)); i += hit.len; }
      else i++;
    }
    if (rows.length) return { rows: rows.slice(0, 20), note: '<p class="form-note">No entry for the whole text, so here are the words in it: <span class="jp">' + escapeHtml(words.join("・")) + "</span>.</p>" };
  }
  if (/^[a-zA-Z' -]+$/.test(text) && /\s/.test(text.trim())) {
    const q = text.toLowerCase().trim();
    // the phrase inside a longer meaning ("close friend, best friend")
    const inside = dict.filter((row) => (" " + row.e.toLowerCase() + " ").replace(/[,()]/g, " ").includes(" " + q + " "))
      .sort((a, b) => (b.f || 0) - (a.f || 0)).slice(0, 12);
    if (inside.length) return { rows: inside, note: "" };
    const words = q.split(/\s+/).filter((w) => w.length > 1 && !STOP.has(w));
    const rows = [], used = [];
    words.forEach((w) => { const f = search(w).slice(0, 6); if (f.length) used.push(w); f.forEach((row) => { if (rows.indexOf(row) === -1) rows.push(row); }); });
    if (rows.length) return { rows: rows, note: '<p class="form-note">No entry for the whole phrase "' + escapeHtml(text) + '", so here are its words: <strong>' + escapeHtml(used.join(", ")) + "</strong>. Phrases often need a full sentence in Japanese.</p>" };
  }
  return { rows: [], note: "" };
}
function byKanjiRows(part) {
  if (!byKanji) lookupBase("", false);
  return (byKanji.get(part) || []).slice().sort((a, b) => (b.f || 0) - (a.f || 0));
}

// ---------------------------------------------------------------------------
// Sentence mode: hiragana sentence -> kanji, word by word.
// Finds dictionary words by reading (longest, most common first) and leaves
// particles and endings in kana. Each converted word can be switched to
// another kanji with the same reading.
// ---------------------------------------------------------------------------
const sentenceBox = document.getElementById("sentence");
const sentenceOut = document.getElementById("sentence-out");
const sentenceAlt = document.getElementById("sentence-alt");
const sentenceCopy = document.getElementById("sentence-copy");
const HAS_KANJI = /[\u3400-\u9fff\u3005]/;
const ONLY_KANA = /^[\u3041-\u3096\u30a1-\u30fa\u30fc\s、。！？!?,.]+$/;
// Grammar words and endings that are normally written in kana.
const KANA_WORDS = new Set(("です でした ます ました ません ませ まし から まで より して した しま します しない ない なかっ " +
  "いる います いた ある あります あった あり この その あの どの これ それ あれ どれ ここ そこ あそこ どこ という " +
  "けど でも ので のに だけ など ても では には とは へは よう そう こう どう もう まだ また とても ちょっと てい でい " +
  "てる でる なる なり なっ くださ ください さん ちゃん くん みんな いい よく たち ため こと もの とき ところ " +
  "ましょう でしょう だろう だっ だった なら たら れる られ せる させ たい たく たかっ").split(" "));
const I_ROW = { "う": "い", "く": "き", "ぐ": "ぎ", "す": "し", "つ": "ち", "ぬ": "に", "ぶ": "び", "む": "み", "る": "り" };
// Endings that stay in hiragana and that no word may swallow (して|います, not 指定|ます).
const ENDINGS = /ていました|ています|ていた|ている|でいます|でいる|ませんでした|ません|ました|ましょう|ます|でした|です/g;
const PARTICLES = "はがをにでとのもへやかよね";
const NO_ONE_KANA = new Set(["い", "し", "あ", "な", "き"]);
let byReading = null, byStem = null;
let sentenceState = null;

function toHira(text) {
  return text.replace(/[\u30a1-\u30f6]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
}
function buildReadingIndex() {
  byReading = new Map();
  byStem = new Map();
  const add = (map, key, row, kanji, reading) => {
    if (!map.has(key)) map.set(key, []);
    map.get(key).push({ k: kanji, r: reading, e: row.e, f: row.f || 0, form: kanji === row.k ? null : row.k });
  };
  dict.forEach((row) => {
    if (!HAS_KANJI.test(row.k)) return;
    const r = toHira(row.r);
    add(byReading, r, row, row.k, r);
    // 食べる -> stem 食べ (たべ), so たべます and たべたい convert too
    const last = row.k.slice(-1);
    if (row.k.length > 1 && /[\u3041-\u3096]/.test(last) && r.slice(-1) === last) {
      const stem = row.k.slice(0, -1);
      if (HAS_KANJI.test(stem)) {
        if (r.length > 2 || (r.length === 2 && last === "る")) add(byStem, r.slice(0, -1), row, stem, r.slice(0, -1));
        // 飲む -> 飲み (のみ), 会う -> 会い (あい): the form before ます
        const i = I_ROW[last];
        if (i) add(byStem, r.slice(0, -1) + i, row, stem + i, r.slice(0, -1) + i);
      }
    }
  });
  const byFreq = (a, b) => b.f - a.f;
  byReading.forEach((list) => list.sort(byFreq));
  byStem.forEach((list) => list.sort(byFreq));
}
function candidatesAt(text, i, len, locked) {
  const sub = text.substr(i, len);
  if (KANA_WORDS.has(sub) || !/^[\u3041-\u3096]+$/.test(sub)) return null;
  for (let j = i; j < i + len; j++) if (locked[j]) return null;
  if (sub[0] === "を" || (sub[0] === "へ" && i > 0)) return null;  // particles, not the start of a word
  const next = text[i + len] || "";
  const beforeMasu = next === "ま" && locked[i + len];
  const stems = /[\u3041-\u3096]/.test(next) ? (byStem.get(sub) || []) : [];
  if (len === 1) {
    // 見ます, 出ます: a one-kana verb stem, only right before ます
    if (!beforeMasu || NO_ONE_KANA.has(sub)) return null;
    const list = stems.filter((x) => x.f >= 50);
    return list.length ? list : null;
  }
  const full = byReading.get(sub) || [];
  const extra = stems.filter((s) => !full.some((x) => x.k === s.k));
  // Before ます the verb form is the likely one: 会い(ました) rather than 愛
  let list = beforeMasu ? extra.concat(full) : full.concat(extra);
  // Two-kana words are easy to find by accident (しは, もの): keep only common ones.
  if (len === 2) list = list.filter((x) => x.f >= 40);
  return list.length ? list : null;
}
function sentenceSegments(raw) {
  const text = raw.trim();  // katakana stays as typed; only hiragana runs are converted
  if (!dict.length || text.length < 4 || !ONLY_KANA.test(text) || HAS_KANJI.test(text)) return null;
  if (!/[\u3041-\u3096]/.test(text)) return null;
  if (!byReading) buildReadingIndex();
  if (byReading.has(toHira(text)) && !/\s/.test(text)) return null;  // one word: the normal results are better
  const n = text.length, locked = new Array(n).fill(false);
  let m;
  ENDINGS.lastIndex = 0;
  while ((m = ENDINGS.exec(text))) for (let j = m.index; j < m.index + m[0].length; j++) locked[j] = true;
  // best[i]: best score for text[i:], favouring long, common words
  const best = new Array(n + 1).fill(0), step = new Array(n + 1).fill(null);
  for (let i = n - 1; i >= 0; i--) {
    // Leaving a kana unconverted is fine for particles and endings, a small loss otherwise (ね|焦がす|き vs ねこ|が|すき).
    best[i] = best[i + 1] + (locked[i] || PARTICLES.includes(text[i]) || !/[\u3041-\u3096]/.test(text[i]) ? 0 : -2);
    step[i] = null;
    for (let len = Math.min(12, n - i); len >= 1; len--) {
      const c = candidatesAt(text, i, len, locked);
      if (!c) continue;
      // に|あい, not 似合い: a word that starts with a particle right after other kana counts for less
      const afterKana = i > 0 && /[\u3041-\u3096]/.test(text[i - 1]) && !PARTICLES.includes(text[i - 1]) && !locked[i - 1] && "にでとも".includes(text[i]);
      const score = (afterKana ? (len - 1) * (len - 1) - 0.5 : len * len) + c[0].f / 100 + best[i + len];
      if (score > best[i]) { best[i] = score; step[i] = { len: len, cands: c }; }
    }
  }
  const segs = [];
  let kana = "";
  for (let i = 0; i < n;) {
    if (step[i]) {
      if (kana) { segs.push({ text: kana }); kana = ""; }
      segs.push({ text: text.substr(i, step[i].len), cands: step[i].cands, pick: 0 });
      i += step[i].len;
    } else { kana += text[i]; i++; }
  }
  if (kana) segs.push({ text: kana });
  const words = segs.filter((x) => x.cands).length;
  return words >= 2 || (words === 1 && segs.length > 1) ? segs : null;
}
function sentenceText() {
  return sentenceState.map((x) => (x.cands && x.pick >= 0 ? x.cands[x.pick].k : x.text)).join("");
}
function renderSentence(segs) {
  if (!sentenceBox) return;
  sentenceState = segs;
  sentenceBox.hidden = false;
  sentenceAlt.innerHTML = "";
  sentenceOut.innerHTML = "";
  segs.forEach((seg, idx) => {
    if (!seg.cands) { sentenceOut.appendChild(document.createTextNode(seg.text)); return; }
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "sw";
    btn.textContent = seg.pick >= 0 ? seg.cands[seg.pick].k : seg.text;
    btn.title = seg.text;
    btn.addEventListener("click", () => showAlternatives(idx));
    sentenceOut.appendChild(btn);
  });
  if (sentenceCopy) sentenceCopy.textContent = "Copy";
}
function showAlternatives(idx) {
  const seg = sentenceState[idx];
  sentenceAlt.innerHTML = '<p class="alt-title">Other ways to write <span class="jp">' + escapeHtml(seg.text) + "</span>:</p>";
  const pick = (p) => () => { seg.pick = p; renderSentence(sentenceState); };
  seg.cands.slice(0, 8).forEach((c, p) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "alt" + (p === seg.pick ? " on" : "");
    b.innerHTML = '<span class="jp">' + escapeHtml(c.k) + "</span> " + escapeHtml(c.e.split(/,\s*/).slice(0, 2).join(", "));
    b.addEventListener("click", pick(p));
    sentenceAlt.appendChild(b);
  });
  const keep = document.createElement("button");
  keep.type = "button";
  keep.className = "alt" + (seg.pick === -1 ? " on" : "");
  keep.textContent = "Keep in hiragana";
  keep.addEventListener("click", pick(-1));
  sentenceAlt.appendChild(keep);
}
function hideSentence() {
  if (sentenceBox) sentenceBox.hidden = true;
  sentenceState = null;
}
if (sentenceCopy) sentenceCopy.addEventListener("click", () => {
  if (sentenceState && navigator.clipboard) navigator.clipboard.writeText(sentenceText()).then(() => { sentenceCopy.textContent = "Copied"; }, () => {});
});
document.querySelectorAll("[data-try]").forEach((btn) => {
  btn.addEventListener("click", () => { input.value = btn.dataset.try; runSearch(btn.dataset.try); });
});

function hasKanji(text) {
  return /[\u4e00-\u9fff]/.test(text);
}
// Ranked search. Best matches first:
// exact kanji > exact reading > exact English sense > reading prefix >
// kanji contains > English prefix (4+ letters only, so "ma" does not match "mark").
// English senses without notes: "cat (esp. the domestic cat, Felis catus), feline"
// -> ["cat", "feline"]; "to see" -> "see". Notes can contain commas and nested brackets.
function englishHeads(e) {
  let t = e.toLowerCase(), prev;
  do { prev = t; t = t.replace(/\([^()]*\)/g, ""); } while (t !== prev);
  return t.split(/,\s*/).map((p) => p.replace(/\s+/g, " ").trim().replace(/^to /, "")).filter(Boolean);
}

function search(raw) {
  return searchScored(raw).slice(0, 20).map((x) => x.row);
}
function searchScored(raw) {
  const text = raw.trim();
  const q = text.toLowerCase();
  if (!q || !dict.length) return [];
  const kana = window.wanakana ? wanakana.toHiragana(q) : q;
  const katakana = window.wanakana ? wanakana.toKatakana(q) : q;
  const englishPrefix = q.length >= 4;
  const scored = [];
  dict.forEach((row, i) => {
    const parts = row.e.toLowerCase().split(/,\s*/);
    const heads = englishHeads(row.e);
    let score = 0;
    if (row.k === text) score = 100;
    else if (row.r === kana || row.r === katakana) score = 90;
    else if (heads.indexOf(q) !== -1 || parts.indexOf(q) !== -1) score = 80;
    else if (row.r.startsWith(kana) || row.r.startsWith(katakana)) score = 50;
    else if (row.k.includes(text)) score = 40;
    else if (englishPrefix && heads.some((h) => h.startsWith(q))) score = 20;
    if (score) scored.push({ row: row, score: score, i: i });
  });
  // Same match type: common words first (f = word frequency, see scripts/add_word_freq.py).
  scored.sort((a, b) => b.score - a.score || (b.row.f || 0) - (a.row.f || 0) || a.row.r.length - b.row.r.length || a.row.k.length - b.row.k.length || a.i - b.i);
  return scored;
}
function clearStage() {
  if (!stage) return;
  stage.hidden = true;
  if (stageTitle) stageTitle.textContent = "";
  if (stageMeta) stageMeta.textContent = "";
  if (strokeBox) strokeBox.innerHTML = "";
  if (strokeCount) strokeCount.textContent = "";
  currentChar = "";
}
function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

function renderResults(rows, query, note) {
  clearStage();
  results.innerHTML = note || "";
  if (!rows.length) {
    const safe = escapeHtml(query);
    let help = "Check the spelling, or try a single English word instead.";
    if (/^[A-Za-z]+$/.test(query.trim())) {
      help = "If it is a name: names from other languages are written in <strong>katakana</strong> by their sound, not in kanji (Emma → エマ, John → ジョン). " +
        "Type the sounds on the <a href=\"/japanese-keyboard\">Japanese keyboard</a>, or see the <a href=\"/katakana-chart\">katakana chart</a>. Otherwise, check the spelling or try another English word.";
    }
    const kataRaw = window.wanakana ? wanakana.toKatakana(query) : "";
    if (window.wanakana && wanakana.isKana(kataRaw)) {
      const kata = escapeHtml(kataRaw);
      const roma = escapeHtml(wanakana.toRomaji(query));
      help = "In katakana it is written <strong>" + kata + "</strong> (" + roma + "). Foreign names and loanwords are usually written in katakana, not kanji. " +
        "Check the spelling, try the English word instead, or type it on the <a href=\"/japanese-keyboard\">Japanese keyboard</a>.";
    }
    results.innerHTML = '<p class="empty">No dictionary entry for "' + safe + '". ' + help + '</p>';
    if (window.dataLayer) window.dataLayer.push({ event: "translator_no_result" });
    return;
  }
  rows.forEach((row) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = '<button class="copy-kj" type="button" aria-label="Copy ' + escapeHtml(row.k) + '">Copy</button><div class="kj">' + row.k + '</div><div class="reading">' + row.r + '</div>' + (window.wanakana ? '<div class="romaji">' + wanakana.toRomaji(row.r) + '</div>' : '') + '<div class="meta">' + row.e + '</div>';
    /* result cards do not open a stroke panel */
    card.querySelector(".copy-kj").addEventListener("click", (ev) => {
      const b = ev.currentTarget;
      if (navigator.clipboard) navigator.clipboard.writeText(row.k).then(() => { b.textContent = "Copied"; }, () => {});
    });
    results.appendChild(card);
  });
  /* no stroke panel on search results */
}
function strokeNo(id) {
  const match = /d(\d+)/.exec(id || "");
  return match ? Number(match[1]) : 0;
}
function firstPoint(d) {
  const match = /M\s*(-?\d+(?:\.\d+)?)\s*,?\s*(-?\d+(?:\.\d+)?)/.exec(d || "");
  if (!match) return null;
  return [Number(match[1]), Number(match[2])];
}
async function showStroke(char, title, meta, meaning) {
  currentChar = char;
  stage.hidden = false;
  stageTitle.textContent = title;
  stageMeta.textContent = [meta, meaning].filter(Boolean).join(" — ");
  strokeBox.innerHTML = "";
  const code = char.codePointAt(0);
  try {
    const text = await fetch(SVG_BASE + code + ".svg").then((res) => {
      if (!res.ok) throw new Error(String(res.status));
      return res.text();
    });
    drawStrokeSvg(text, char);
  } catch (err) {
    strokeBox.textContent = char;
    strokeCount.textContent = "";
  }
}
function drawStrokeSvg(text, char) {
  const doc = new DOMParser().parseFromString(text, "image/svg+xml");
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 1024 1024");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", char + " stroke order");
  const shapes = [...doc.querySelectorAll("path[id]")].filter((path) => strokeNo(path.id));
  const lines = [...doc.querySelectorAll("path[clip-path]")];
  const starts = new Map();
  lines.forEach((path) => {
    const no = strokeNo(path.getAttribute("clip-path"));
    const point = firstPoint(path.getAttribute("d"));
    if (!no || !point || point[0] < 0 || starts.has(no)) return;
    starts.set(no, point);
  });
  const numbers = [...new Set(shapes.map((path) => strokeNo(path.id)))].sort((a, b) => a - b);
  strokeCount.textContent = numbers.length + (numbers.length === 1 ? " stroke" : " strokes");
  numbers.forEach((no, index) => {
    shapes.filter((path) => strokeNo(path.id) === no).forEach((path) => {
      const drawn = document.createElementNS("http://www.w3.org/2000/svg", "path");
      drawn.setAttribute("d", path.getAttribute("d"));
      drawn.setAttribute("class", "glyph-stroke");
      drawn.style.animationDelay = (index * 0.7) + "s";
      svg.appendChild(drawn);
    });
    const point = starts.get(no);
    if (!point) return;
    const badge = document.createElementNS("http://www.w3.org/2000/svg", "g");
    badge.setAttribute("class", "stroke-badge");
    badge.style.animationDelay = (index * 0.7) + "s";
    badge.innerHTML = '<circle cx="' + point[0] + '" cy="' + point[1] + '" r="36"/><text x="' + point[0] + '" y="' + (point[1] + 12) + '" text-anchor="middle">' + no + '</text>';
    svg.appendChild(badge);
  });
  strokeBox.innerHTML = "";
  strokeBox.appendChild(svg);
}
const replayBtn = document.getElementById("replay");
if (replayBtn) replayBtn.addEventListener("click", () => {
  if (currentChar && stageTitle) showStroke(currentChar, stageTitle.textContent, (stageMeta && stageMeta.textContent.split(" — ")[0]) || "", (stageMeta && stageMeta.textContent.split(" — ")[1]) || "");
});
form.addEventListener("submit", (event) => {
  event.preventDefault();
  runSearch(input.value.trim());
});

const canvas = document.getElementById("pad");
const ctx = canvas.getContext("2d");
const strokes = [];
let current = null;
function point(event) {
  const rect = canvas.getBoundingClientRect();
  const src = event.touches ? event.touches[0] : event;
  return [
    ((src.clientX - rect.left) / rect.width) * canvas.width,
    ((src.clientY - rect.top) / rect.height) * canvas.height
  ];
}
function redraw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.strokeStyle = "#1c1915";
  strokes.concat(current ? [current] : []).forEach((stroke) => {
    if (!stroke.length) return;
    ctx.beginPath();
    ctx.moveTo(stroke[0][0], stroke[0][1]);
    stroke.slice(1).forEach((pt) => ctx.lineTo(pt[0], pt[1]));
    ctx.stroke();
  });
}
function start(event) {
  event.preventDefault();
  current = [point(event)];
  redraw();
}
function move(event) {
  if (!current) return;
  event.preventDefault();
  current.push(point(event));
  redraw();
}
function end() {
  if (current && current.length) strokes.push(current);
  current = null;
  redraw();
}
canvas.addEventListener("pointerdown", start);
canvas.addEventListener("pointermove", move);
canvas.addEventListener("pointerup", end);
canvas.addEventListener("pointerleave", end);
document.getElementById("undo").addEventListener("click", () => { strokes.pop(); redraw(); });
document.getElementById("clear").addEventListener("click", () => { strokes.length = 0; redraw(); document.getElementById("matches").innerHTML = ""; });

let lookupReady = false;
if (window.HanziLookup) {
  HanziLookup.init("mmah", "https://cdn.jsdelivr.net/gh/gugray/HanziLookupJS@master/dist/mmah.json", (ok) => { lookupReady = ok; });
}
document.getElementById("recognize").addEventListener("click", () => {
  const box = document.getElementById("matches");
  if (!lookupReady || !strokes.length) {
    box.textContent = "Draw a character, then recognize.";
    return;
  }
  const analyzed = new HanziLookup.AnalyzedCharacter(strokes);
  const matcher = new HanziLookup.Matcher("mmah");
  matcher.match(analyzed, 8, (matches) => {
    box.innerHTML = "";
    matches.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = item.character;
      btn.addEventListener("click", () => {
        input.value = item.character;
        runSearch(item.character, () => showStroke(item.character, item.character, "", ""));
      });
      box.appendChild(btn);
    });
  });
});

document.querySelectorAll("[data-mode]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const mode = btn.dataset.mode;
    document.querySelectorAll("[data-mode]").forEach((el) => {
      el.setAttribute("aria-selected", el === btn ? "true" : "false");
    });
    const draw = document.getElementById("draw-panel");
    const type = document.getElementById("type-panel");
    if (draw) draw.hidden = mode !== "draw";
    if (type) type.hidden = mode !== "type";
    if (mode === "type") {
      const q = document.getElementById("q");
      if (q) q.focus();
    }
  });
});
