// Kanji to hiragana: splits the text into dictionary words (longest match first)
// and shows each word's reading. Uses the same dictionary as /kanji-translator.
(function () {
  "use strict";
  const form = document.getElementById("k2h-form");
  const input = document.getElementById("k2h-in");
  const out = document.getElementById("k2h-out");
  const status = document.getElementById("k2h-status");
  const furi = document.getElementById("k2h-furi");
  const hira = document.getElementById("k2h-hira");
  const roma = document.getElementById("k2h-roma");
  const rows = document.getElementById("k2h-rows");
  const copy = document.getElementById("k2h-copy");

  const KANJI = /[㐀-䶿一-鿿々〆豈-﫿]/;
  const KANA_END = /[ぁ-ゖァ-ヺー]$/;
  const MAX_INPUT = 600;
  const HIRA = /[\u3041-\u3096]/;
  const PARTICLE = /[はがをにでとのもへやかよねな]/;
  const ENDS = /[\s。、！？!?.,「」]/;
  let full = null;   // "日本語" -> [entries]
  let stems = null;  // "食べ" -> [entries for 食べる], for verb and adjective forms
  let maxLen = 1;
  let pending = null;
  let copyTimer = null;

  fetch("/kanji-translator/dict.json")
    .then((res) => { if (!res.ok) throw new Error(res.status); return res.json(); })
    .then((dict) => {
      full = new Map();
      stems = new Map();
      dict.forEach((row) => {
        if (!KANJI.test(row.k)) return;
        if (!full.has(row.k)) full.set(row.k, []);
        full.get(row.k).push(row);
        maxLen = Math.max(maxLen, row.k.length);
        const last = row.k.slice(-1);
        if (row.k.length > 1 && KANA_END.test(row.k) && row.r.slice(-1) === last) {
          const stem = row.k.slice(0, -1);
          if (KANJI.test(stem)) {
            if (!stems.has(stem)) stems.set(stem, []);
            stems.get(stem).push(row);
          }
        }
      });
      maxLen = Math.min(maxLen, 12);
      if (pending !== null) { const p = pending; pending = null; convert(p); }
    })
    .catch(() => {
      pending = null;
      status.textContent = "The dictionary could not be loaded. Please check your connection and reload the page.";
    });

  function toHiragana(text) {
    return text.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
  }
  function romaji(text) {
    return window.wanakana ? wanakana.toRomaji(text) : "";
  }
  function esc(text) {
    return String(text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  }
  function unique(list) {
    return list.filter((x, i) => list.indexOf(x) === i);
  }

  // Split text into word / kana / unknown segments.
  function segment(text) {
    const segs = [];
    let i = 0;
    let run = "";
    const flush = () => { if (run) { segs.push({ type: "kana", text: run }); run = ""; } };
    while (i < text.length) {
      if (!KANJI.test(text[i])) { run += text[i]; i++; continue; }
      flush();
      let seg = null;
      for (let len = Math.min(maxLen, text.length - i); len >= 1 && !seg; len--) {
        const cand = text.substr(i, len);
        const next = text[i + len] || "";
        // 今日は is both "today + wa" and the greeting こんにちは: only read it as the greeting at the end.
        if (full.has(cand) && len > 1 && cand.slice(-1) === "は" && next && !ENDS.test(next)) continue;
        // 行きます: before a verb ending, read 行 as the verb 行く (い), not the noun ぎょう.
        const preferStem = stems.has(cand) && HIRA.test(next) && !PARTICLE.test(next);
        if (full.has(cand) && !preferStem) {
          const entries = full.get(cand);
          seg = { type: "word", text: cand, reading: toHiragana(entries[0].r), entries: entries, form: null };
        } else if (stems.has(cand)) {
          const entries = stems.get(cand);
          seg = { type: "word", text: cand, reading: toHiragana(entries[0].r.slice(0, -1)), entries: entries, form: entries[0].k };
        }
      }
      if (!seg) seg = { type: "unknown", text: text[i] };
      segs.push(seg);
      i += seg.text.length;
    }
    flush();
    return segs;
  }

  // <ruby> over the kanji part only: 食べる / たべる -> 食<rt>た</rt>べる
  function ruby(word, reading) {
    let w = word, r = reading, pre = "", post = "";
    while (w.length > 1 && r.length > 1 && !KANJI.test(w.slice(-1)) && toHiragana(w.slice(-1)) === r.slice(-1)) {
      post = w.slice(-1) + post; w = w.slice(0, -1); r = r.slice(0, -1);
    }
    while (w.length > 1 && r.length > 1 && !KANJI.test(w[0]) && toHiragana(w[0]) === r[0]) {
      pre += w[0]; w = w.slice(1); r = r.slice(1);
    }
    return esc(pre) + "<ruby>" + esc(w) + "<rp>(</rp><rt>" + esc(r) + "</rt><rp>)</rp></ruby>" + esc(post);
  }

  const PARTICLES = { "は": "wa", "へ": "e", "を": "o", "が": "ga", "に": "ni", "で": "de", "と": "to", "の": "no", "も": "mo",
    "や": "ya", "から": "kara", "まで": "made", "より": "yori", "には": "ni wa", "では": "de wa", "とは": "to wa", "へは": "e wa" };
  const TAIL = { "は": "wa", "へ": "e", "を": "o" };
  // Romaji for a run of kana between kanji words. After a verb or adjective stem the run is its ending
  // (飲 + みます), so it joins the word; after a noun a leading particle is split off and は/へ/を read wa/e/o.
  function kanaRomaji(run, afterStem, parts) {
    let t = run;
    if (afterStem && parts.length) {
      const m = /^[\u3041-\u3096\u30fc]+/.exec(t);
      if (m) { parts[parts.length - 1] += romaji(m[0]); t = t.slice(m[0].length); }
    }
    t.split(/(\s+|[。、！？!?.,「」])/).forEach((piece) => {
      if (!piece || !piece.trim()) return;
      if (/^[。、！？!?.,「」]$/.test(piece)) { parts.push(romaji(piece)); return; }
      if (PARTICLES[piece]) { parts.push(PARTICLES[piece]); return; }
      let head = "", tail = "";
      if (TAIL[piece[0]] && piece.length > 1 && !afterStem) { head = TAIL[piece[0]]; piece = piece.slice(1); }
      if (TAIL[piece.slice(-1)] && piece.length > 1) { tail = TAIL[piece.slice(-1)]; piece = piece.slice(0, -1); }
      if (head) parts.push(head);
      parts.push(romaji(piece));
      if (tail) parts.push(tail);
    });
  }
  function wordRomaji(s) {
    // こんにちは, こんばんは: the final は of a greeting is read wa
    if (s.text.slice(-1) === "は" && s.reading.slice(-1) === "は") return romaji(s.reading.slice(0, -1)) + "wa";
    return romaji(s.reading);
  }

  function convert(raw) {
    const text = raw.slice(0, MAX_INPUT).trim();
    if (!text) return;
    if (!full) {
      pending = text;
      if (demo) return;
      out.hidden = false;
      status.textContent = "Loading the dictionary… your reading will appear in a moment.";
      return;
    }
    const segs = segment(text);
    let furiHtml = "", hiraText = "", romaParts = [], rowHtml = "";
    const seen = {};
    segs.forEach((s, idx) => {
      if (s.type === "kana") {
        furiHtml += esc(s.text);
        hiraText += s.text;
        const prev = segs[idx - 1];
        // 行き + ます, 分かり + ました: a word that already ends in kana followed by a verb ending
        const okurigana = prev && prev.type === "word" && (prev.form || (/[\u3041-\u3096]$/.test(prev.text) && /^(ま[すしせ]|た|て|な[いかく])/.test(s.text)));
        kanaRomaji(s.text, !!okurigana, romaParts);
        return;
      }
      if (s.type === "unknown") {
        furiHtml += '<span class="k2h-unknown">' + esc(s.text) + "</span>";
        hiraText += s.text;
        romaParts.push("?");
        if (!seen[s.text]) {
          seen[s.text] = 1;
          rowHtml += '<tr><td class="jp">' + esc(s.text) + '</td><td colspan="3">Not in the dictionary as a word. Try the <a href="/kanji-translator">kanji translator</a>, or check the text for a typo.</td></tr>';
        }
        return;
      }
      furiHtml += ruby(s.text, s.reading);
      hiraText += s.reading;
      romaParts.push(wordRomaji(s));
      const key = s.text + "|" + s.reading;
      if (seen[key]) return;
      seen[key] = 1;
      const others = unique(s.entries.map((e) => toHiragana(s.form ? e.r.slice(0, -1) : e.r))).filter((r) => r !== s.reading).slice(0, 3);
      let meaning = esc(s.entries[0].e.length > 90 ? s.entries[0].e.slice(0, 88) + "…" : s.entries[0].e);
      if (s.form) meaning += ' <span class="k2h-form">(from <span class="jp">' + esc(s.form) + "</span>)</span>";
      if (others.length) meaning += '<br><span class="k2h-alt">Also read: <span class="jp">' + others.map(esc).join("、") + "</span></span>";
      rowHtml += '<tr><td class="jp">' + esc(s.text) + '</td><td class="jp">' + esc(s.reading) + "</td><td>" + esc(romaji(s.reading)) + "</td><td>" + meaning + "</td></tr>";
    });
    out.hidden = false;
    if (demo) { status.textContent = "Example. Paste your own Japanese text above and the reading appears here."; }
    else status.textContent = segs.some((s) => s.type !== "kana") ? "" : "There is no kanji in this text, so it is already readable in kana. The hiragana chart can help you read it.";
    furi.innerHTML = furiHtml;
    hira.textContent = hiraText;
    roma.textContent = romaParts.filter(Boolean).join(" ").replace(/\s+([.,!?])/g, "$1");
    rows.innerHTML = rowHtml || '<tr><td colspan="4">No kanji words found.</td></tr>';
    if (copy) {
      clearTimeout(copyTimer);
      copy.textContent = "Copy hiragana";
      copy.disabled = !hiraText.trim();
    }
  }

  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    convert(input.value);
    try { history.replaceState(null, "", "?q=" + encodeURIComponent(input.value.slice(0, MAX_INPUT).trim())); } catch (e) {}
  });
  document.querySelectorAll("[data-k2h]").forEach((btn) => {
    btn.addEventListener("click", () => {
      input.value = btn.getAttribute("data-k2h");
      form.requestSubmit ? form.requestSubmit() : convert(input.value);
    });
  });
  if (copy) {
    copy.addEventListener("click", () => {
      const text = hira.textContent;
      if (!text.trim()) return;
      const done = () => {
        copy.textContent = "Copied";
        clearTimeout(copyTimer);
        copyTimer = setTimeout(() => { copy.textContent = "Copy hiragana"; }, 2000);
      };
      const fallback = () => {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try { if (document.execCommand("copy")) done(); } catch (e) {}
        ta.remove();
      };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback);
      else fallback();
    });
  }
  // Convert as the visitor types or pastes, so the reading appears without a click.
  let typeTimer = null;
  input.addEventListener("input", () => {
    demo = false;
    clearTimeout(typeTimer);
    typeTimer = setTimeout(() => { if (input.value.trim()) convert(input.value); }, 350);
  });

  // With no ?q=, show a worked example right away. The first click or tap in the
  // box selects the example, so pasting replaces it.
  let demo = false;
  const q = new URLSearchParams(location.search).get("q");
  if (q) { input.value = q.slice(0, MAX_INPUT); convert(q); }
  else {
    const ex = input.getAttribute("placeholder") || "日本語を勉強しています";
    input.value = ex;
    demo = true;
    convert(ex);
    input.addEventListener("focus", () => { if (demo) input.select(); });
  }
})();
