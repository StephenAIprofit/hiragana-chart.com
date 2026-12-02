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
    results.innerHTML = '<p class="empty loading">Loading the dictionary… your search will appear in a moment.</p>';
    return;
  }
  const found = search(query);
  renderResults(found, query);
  if (!found.length && onNone) onNone();
}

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
  scored.sort((a, b) => b.score - a.score || a.row.r.length - b.row.r.length || a.row.k.length - b.row.k.length || a.i - b.i);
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
    card.innerHTML = '<div class="kj">' + row.k + '</div><div class="reading">' + row.r + '</div>' + (window.wanakana ? '<div class="romaji">' + wanakana.toRomaji(row.r) + '</div>' : '') + '<div class="meta">' + row.e + '</div>';
    /* result cards do not open a stroke panel */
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
