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
  // A run of kana that is more than one dictionary word: convert it as a sentence.
  const segs = sentenceSegments(query);
  if (segs) {
    renderSentence(segs);
    renderResults(segs.filter((x) => x.cands).map((x) => x.cands[x.pick]), query);
    return;
  }
  hideSentence();
  const found = search(query);
  renderResults(found, query);
  if (!found.length && onNone) onNone();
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
  const text = raw.trim();
  const q = text.toLowerCase();
  if (!q) return [];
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
  return scored.slice(0, 20).map((x) => x.row);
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

function renderResults(rows, query) {
  clearStage();
  results.innerHTML = "";
  if (!rows.length) {
    const safe = escapeHtml(query);
    let help = "Check the spelling, or try a single English word instead.";
    const kataRaw = window.wanakana ? wanakana.toKatakana(query) : "";
    if (window.wanakana && wanakana.isKana(kataRaw)) {
      const kata = escapeHtml(kataRaw);
      const roma = escapeHtml(wanakana.toRomaji(query));
      help = "In katakana it is written <strong>" + kata + "</strong> (" + roma + "). Foreign names and loanwords are usually written in katakana, not kanji. " +
        "Check the spelling, try the English word instead, or type it on the <a href=\"/japanese-keyboard\">Japanese keyboard</a>.";
    }
    results.innerHTML = '<p class="empty">No dictionary entry for "' + safe + '". ' + help + '</p>';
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
