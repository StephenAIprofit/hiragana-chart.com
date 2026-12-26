#!/usr/bin/env python3
"""N3 Kanji Practice Workbook: generator (cover, how to use, 367 kanji pages, keep learning).

Stroke order: KanjiVG (CC BY-SA 3.0), files in ./kvg/<5-digit hex>.svg
Fonts: Noto Sans JP, Klee One (SIL OFL 1.1), via @fontsource in ./fonts
Output: book.html (rendered to PDF by render.js)
"""
import html
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from data import DATA, PARTS, ORDER  # noqa: E402

HERE = os.path.dirname(os.path.abspath(__file__))
# Paper size: PAPER=letter python3 build.py makes the US Letter edition (book-letter.html).
PAPER = os.environ.get("PAPER", "a4").lower()
assert PAPER in ("a4", "letter"), PAPER
PAPER_NAME = "US Letter" if PAPER == "letter" else "A4"
E = html.escape

# 12 stroke colours, used in order and repeated after stroke 12
COLORS = ["#c0392b", "#2e6db4", "#2f8f5b", "#7d4cb1", "#d9822b", "#1a9c9c",
          "#c2417a", "#8a5a2b", "#3f5fa8", "#7a8a1f", "#a23ca8", "#4f6d7a"]

def strokes(ch):
    """Return [(d, (x, y) start point)] in stroke order from KanjiVG."""
    path = os.path.join(HERE, "kvg", "%05x.svg" % ord(ch))
    text = open(path, encoding="utf-8").read()
    found = re.findall(r'<path id="kvg:%05x-s(\d+)"[^>]*\sd="([^"]+)"' % ord(ch), text)
    out = []
    for n, d in sorted(found, key=lambda x: int(x[0])):
        m = re.match(r"\s*[Mm]\s*([-\d.]+)[ ,]*([-\d.]+)", d)
        out.append((d, (float(m.group(1)), float(m.group(2)))))
    return out


def color(i):
    return COLORS[i % len(COLORS)]


def diagram(ch, width=5.2):
    """Full character, every stroke in its own colour, dot at each start."""
    parts = ['<svg viewBox="0 0 109 109" class="diagram">']
    for i, (d, (x, y)) in enumerate(strokes(ch)):
        parts.append('<path d="%s" stroke="%s" stroke-width="%s"/>' % (d, color(i), width))
    for i, (d, (x, y)) in enumerate(strokes(ch)):
        parts.append('<circle cx="%.1f" cy="%.1f" r="3.1" fill="%s" stroke="#fff" stroke-width="1"/>' % (x, y, color(i)))
    parts.append("</svg>")
    return "".join(parts)


def step_strip(ch):
    """One small box per stroke: earlier strokes grey, the new stroke in colour."""
    items = strokes(ch)
    cells = []
    for i in range(len(items)):
        svg = ['<svg viewBox="0 0 109 109">']
        for j, (d, _) in enumerate(items[: i + 1]):
            col = color(j) if j == i else "#cfc7ba"
            svg.append('<path d="%s" stroke="%s" stroke-width="%s"/>' % (d, col, 6 if j == i else 5))
        x, y = items[i][1]
        svg.append('<circle cx="%.1f" cy="%.1f" r="4.2" fill="%s"/>' % (x, y, color(i)))
        svg.append("</svg>")
        cells.append('<div class="step">%s<span style="color:%s">%d</span></div>' % ("".join(svg), color(i), i + 1))
    return "".join(cells)


def boxes(n, ch=""):
    glyph = '<span class="ghost">%s</span>' % ch if ch else ""
    return "".join('<div class="box">%s</div>' % glyph for _ in range(n))


CSS = r"""
@page { size: A4; margin: 0; }
* { box-sizing: border-box; }
html, body { margin: 0; padding: 0; }
body { font-family: "Noto Sans JP", sans-serif; color: #1c1915; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.page { width: 210mm; height: 297mm; position: relative; overflow: hidden; page-break-after: always; background: #fff; }
.jp { font-family: "Noto Sans JP", sans-serif; }
.hand { font-family: "Klee One", "Noto Sans JP", serif; }
svg path { fill: none; stroke-linecap: round; stroke-linejoin: round; }

/* ---------- cover ---------- */
.cover { background: #f3eee5; text-align: center; }
.cover .bar { position: absolute; left: 0; right: 0; height: 13mm; background: #1d4d3f; }
.cover .bar.top { top: 0; } .cover .bar.bottom { bottom: 0; }
.cover .art { width: 92mm; height: 92mm; margin: 30mm auto 0; background: #faf6ef; border-radius: 4mm; position: relative; }
.cover .art svg { width: 100%; height: 100%; }
.cover .badge { position: absolute; right: -4mm; bottom: -4mm; width: 22mm; height: 22mm; border-radius: 50%; background: #b23a2e; color: #fff;
  font-weight: 700; font-size: 17pt; line-height: 22mm; letter-spacing: .02em; }
.cover .kicker { margin-top: 15mm; color: #a33a2e; font-weight: 700; font-size: 9.5pt; letter-spacing: .32em; }
.cover h1 { margin: 6mm 14mm 0; color: #1d4d3f; font-weight: 700; font-size: 40pt; line-height: 1.08; letter-spacing: -.01em; }
.cover h1 em { font-style: normal; color: #a33a2e; }
.cover .sub { margin: 9mm auto 0; width: 150mm; color: #a33a2e; font-weight: 700; font-size: 13.5pt; line-height: 1.45; }
.cover .jtitle { margin-top: 8mm; color: #1d4d3f; font-size: 22pt; font-weight: 700; letter-spacing: .12em; }
.cover .rule { width: 26mm; height: .9mm; background: #a33a2e; margin: 9mm auto 0; }
.cover .author { margin-top: 8mm; font-weight: 700; font-size: 12.5pt; letter-spacing: .25em; }
.cover .meta { margin-top: 3mm; color: #6b6257; font-size: 9.5pt; }

/* ---------- kanji page ---------- */
.kp { padding: 12mm 14mm 0; }
.kp header { display: flex; justify-content: space-between; align-items: baseline; border-bottom: .7mm solid #1c1915; padding-bottom: 2mm; }
.kp header .part { font-size: 8.5pt; font-weight: 700; letter-spacing: .06em; margin-right: 3mm; }
.kp header h2 { display: inline; font-size: 15pt; margin: 0; }
.kp header .right { font-size: 8.5pt; color: #6b6257; }
.top { display: grid; grid-template-columns: 58mm 1fr; gap: 8mm; margin-top: 5mm; }
.diagram-box { width: 58mm; height: 58mm; background: #faf6ef; border: .3mm solid #e2d8c8; border-radius: 2mm; padding: 3mm; }
.diagram { width: 100%; height: 100%; }
.title { display: flex; align-items: baseline; gap: 4mm; }
.title .big { font-size: 40pt; line-height: 1; }
.title .meaning { font-size: 15pt; font-weight: 700; color: #2e6db4; }
.facts { margin-top: 3mm; border-collapse: collapse; width: 100%; font-size: 10pt; }
.facts th { text-align: left; font-weight: 700; color: #6b6257; font-size: 8.5pt; letter-spacing: .04em; padding: 1.4mm 3mm 1.4mm 0; vertical-align: top; width: 27mm; }
.facts td { padding: 1.4mm 0; vertical-align: top; }
.facts .kana { font-size: 12pt; margin-right: 2mm; }
.facts .rom { font-weight: 700; }
.facts .gloss { color: #6b6257; }
.facts .rd { display: inline-block; white-space: nowrap; margin-right: 4mm; }
.words { margin-top: 3mm; border-top: .3mm solid #e2d8c8; padding-top: 2.5mm; font-size: 9.5pt; }
.words div { display: grid; grid-template-columns: 22mm 28mm 1fr; gap: 2mm; padding: .6mm 0; }
.words .w { font-size: 12pt; }
.tip { margin-top: 2.5mm; font-size: 9pt; color: #4a443c; background: #f6f1e7; border-radius: 1.5mm; padding: 2mm 3mm; }
.label { margin: 4.5mm 0 1.8mm; font-size: 8.5pt; font-weight: 700; letter-spacing: .06em; color: #4a443c; }
.label span { font-weight: 400; color: #8a8175; letter-spacing: 0; }
.strip { display: grid; grid-template-columns: repeat(10, 1fr); gap: 1.6mm; }
.step { text-align: center; }
.step svg { width: 100%; aspect-ratio: 1; background: #faf6ef; border: .3mm solid #ece4d6; border-radius: 1.5mm; }
.step span { display: block; font-size: 8pt; font-weight: 700; margin-top: .5mm; }
.grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 2.2mm; }
.box { aspect-ratio: 1; border: .35mm solid #9c9488; border-radius: 1mm; position: relative; display: flex; align-items: center; justify-content: center;
  background-image: linear-gradient(#e6ded2, #e6ded2), linear-gradient(#e6ded2, #e6ded2);
  background-size: 100% .25mm, .25mm 100%; background-position: center, center; background-repeat: no-repeat; }
.ghost { font-family: "Klee One", serif; font-weight: 600; font-size: 44pt; color: #d6d0c6; line-height: 1; }
.kp footer { position: absolute; left: 14mm; right: 14mm; bottom: 8mm; border-top: .3mm solid #e2d8c8; padding-top: 2mm;
  display: flex; justify-content: space-between; font-size: 7.5pt; color: #8a8175; }
"""


# US Letter is 215.9 x 279.4 mm: 18 mm shorter than A4. The content keeps the A4
# width (182 mm), so the practice boxes stay the same size; spacing gets tighter.
LETTER_CSS = r"""
@page { size: letter; margin: 0; }
.page { width: 215.9mm; height: 279.4mm; }
.kp { padding: 9mm 17mm 0; }
.kp footer { left: 17mm; right: 17mm; bottom: 6mm; }
.label { margin: 3.2mm 0 1.4mm; }
.grid { gap: 2mm; }
.cover .art { margin-top: 24mm; }
.cover .kicker { margin-top: 12mm; }
.strip.long { grid-template-columns: repeat(14, 1fr); gap: 1.2mm; }
.strip.long .step span { font-size: 7pt; }
.strip.xlong { grid-template-columns: repeat(18, 1fr); gap: .9mm; }
.strip.xlong .step span { font-size: 6.5pt; }
"""


EXTRA_CSS = r"""
.intro h3, .end h3 { font-size: 12pt; margin: 6mm 0 2mm; color: #1d4d3f; }
.intro p, .end p { font-size: 9.6pt; line-height: 1.55; margin: 0 0 2.5mm; }
.howto { margin: 5mm 0 0; padding-left: 5mm; font-size: 9.8pt; line-height: 1.55; }
.howto li { margin-bottom: 2mm; }
.contents { list-style: none; padding: 0; margin: 0; font-size: 9.6pt; }
.contents li { display: grid; grid-template-columns: 62mm 1fr 22mm; gap: 3mm; padding: 1.8mm 0; border-bottom: .3mm solid #ece4d6; }
.contents .jp { font-size: 12pt; letter-spacing: .05em; }
.contents em { font-style: normal; color: #8a8175; text-align: right; }
.contents li { padding: 1.1mm 0; font-size: 9pt; }
.contents .jp { font-size: 10.5pt; letter-spacing: .02em; }
.end .lead { font-size: 12pt; line-height: 1.5; margin-top: 7mm; }
.links { display: grid; grid-template-columns: 1fr 1fr; gap: 4mm; margin-top: 5mm; }
.link { border: .3mm solid #e2d8c8; background: #faf6ef; border-radius: 2mm; padding: 3.5mm 4mm; font-size: 9.2pt; line-height: 1.45; }
.link b { display: block; font-size: 10.5pt; color: #1d4d3f; }
.link a { display: block; color: #a33a2e; font-weight: 700; text-decoration: none; margin: .8mm 0; }
.credits { margin-top: 8mm; border-top: .3mm solid #e2d8c8; padding-top: 2mm; }
.credits p { font-size: 8.4pt; color: #5c5348; }
/* N3 pages hold more readings: slightly tighter spacing */
.label { margin: 3.8mm 0 1.6mm; }
.tip { margin-top: 2mm; padding: 1.6mm 3mm; }
.contents { margin-top: 4mm; }
.contents li { grid-template-columns: 58mm 1fr 20mm; padding: 1.1mm 0; font-size: 8.8pt; }
.contents em { white-space: nowrap; }
.contents .jp { font-size: 10pt; letter-spacing: .02em; }
"""


def cover():
    return """
<section class="page cover">
  <div class="bar top"></div>
  <div class="art">%s<div class="badge">N3</div></div>
  <div class="kicker">KANJI · READINGS · STROKE ORDER</div>
  <h1>N3 <em>KANJI</em> Practice Workbook</h1>
  <p class="sub">Stop guessing stroke order.<br>Write the 367 kanji of JLPT N3, stroke by stroke.</p>
  <div class="jtitle jp">漢字練習帳 N3</div>
  <div class="rule"></div>
  <div class="author">Stephen ZHAO</div>
  <div class="meta">367 kanji · readings · example words · Printable %s</div>
  <div class="bar bottom"></div>
</section>""" % (diagram("夢", width=5.4), PAPER_NAME)


def kanji_page(ch, index, total, part_no, part_title):
    k = dict(DATA[ch], part="Part %d" % part_no, part_title=part_title)
    n = len(strokes(ch))
    on = "".join('<span class="rd"><span class="kana jp">%s</span><span class="rom">%s</span></span>' % (E(a), E(b)) for a, b in k["on"]) or '<span class="gloss">none in common use</span>'
    kun = "".join('<span class="rd"><span class="kana jp">%s</span><span class="rom">%s</span> <span class="gloss">%s</span></span>' % (E(a), E(b), E(c))
                  for a, b, c in k["kun"])
    words = "".join('<div><span class="w jp">%s</span><span class="jp">%s<br><b>%s</b></span><span>%s</span></div>' % tuple(map(E, w))
                    for w in k["words"])
    return """
<section class="page kp">
  <header><div><span class="part">%s</span><h2>%s</h2></div><div class="right">Kanji %d of %d · %d strokes</div></header>
  <div class="top">
    <div class="diagram-box">%s</div>
    <div>
      <div class="title"><span class="big hand">%s</span><span class="meaning">%s</span></div>
      <table class="facts">
        <tr><th>ON reading</th><td>%s</td></tr>
        <tr><th>KUN reading</th><td>%s</td></tr>
        <tr><th>Strokes</th><td>%d</td></tr>
      </table>
      <div class="words">%s</div>
      %s
    </div>
  </div>
  <div class="label">STROKE BY STROKE <span>· follow the numbers, the new stroke is in colour</span></div>
  <div class="strip%s">%s</div>
  <div class="label">TRACE <span>· go over the pale kanji slowly, in the same order</span></div>
  <div class="grid">%s</div>
  <div class="label">WRITE IT YOURSELF <span>· use the cross lines to keep it centred; say the reading as you write</span></div>
  <div class="grid">%s</div>
  <footer><span>N3 Kanji Practice Workbook · Trace, then write. Say each reading out loud.</span><span>Stroke order: KanjiVG (CC BY-SA 3.0)</span></footer>
</section>""" % (E(k["part"]), E(k["part_title"]), index, total, n, diagram(ch), ch, E(k["meaning"]), on, kun, n,
                 words, ('<div class="tip">%s</div>' % E(k["tip"])) if k["tip"] else "", " xlong" if n > 14 else " long" if n > 10 else "", step_strip(ch), boxes(7, ch), boxes(14))


SITE = "hiragana-chart.com"


def intro_page():
    parts = "".join('<li><b>Part %d · %s</b><span class="jp">%s</span><em>p. %d–%d</em></li>'
                    % (i + 1, E(t), " ".join(ks), start + 4, start + len(ks) + 3)
                    for i, (t, ks), start in ((i, p, sum(len(q[1]) for q in PARTS[:i])) for i, p in enumerate(PARTS)))
    return """
<section class="page kp intro">
  <header><div><h2>How to use this book</h2></div><div class="right">%d kanji · %d parts</div></header>
  <ol class="howto">
    <li><b>Look at the coloured picture.</b> Each stroke has its own colour, in writing order: stroke 1 is red, stroke 2 blue, stroke 3 green, and so on. The dot marks where each stroke starts.</li>
    <li><b>Follow the stroke-by-stroke strip.</b> The kanji grows one stroke at a time. The new stroke is in colour; the strokes before it are grey.</li>
    <li><b>Trace.</b> Go over the pale kanji slowly, in the same order. Get the movement right before you make it neat.</li>
    <li><b>Write it yourself.</b> Fill the empty boxes, using the light cross lines to keep the kanji centred and balanced.</li>
    <li><b>Say it.</b> Read the example words out loud as you write. Writing and saying together is what makes a kanji stick.</li>
  </ol>
  <h3>ON and KUN readings</h3>
  <p>Most kanji have two kinds of reading. The <b>ON reading</b> (on'yomi) came from Chinese and is written here in katakana, for example ニチ in 毎日 (mainichi, every day). The <b>KUN reading</b> (kun'yomi) is the native Japanese word and is written in hiragana, for example ひ (hi, sun). A kanji on its own usually takes its KUN reading; in words of two or more kanji it usually takes its ON reading. The example words show both in use. Kana in brackets, as in た(べる), are the part of the word written in hiragana after the kanji.</p>
  <p>Romaji uses the Hepburn system, with long vowels written as ou, uu and ii: 東京 is toukyou, 九 is kyuu. Do you need to read hiragana and katakana first? Yes: every reading in this book is written in kana. Learn them at %s. This book follows the N5 and N4 Kanji Practice Workbooks: their 245 kanji are not repeated here, but they appear in the example words. Some example words also use kanji from beyond N3, because they are the words you will actually meet.</p>
  <footer><span>N3 Kanji Practice Workbook</span><span>%s</span></footer>
</section>
<section class="page kp intro">
  <header><div><h2>Contents</h2></div><div class="right">%d kanji · %d parts</div></header>
  <ul class="contents">%s</ul>
  <footer><span>N3 Kanji Practice Workbook</span><span>%s</span></footer>
</section>""" % (len(ORDER), len(PARTS), SITE, SITE, len(ORDER), len(PARTS), parts, SITE)


def end_page():
    links = [("Look up any kanji", "hiragana-chart.com/kanji-translator", "Type English, romaji or kana, or draw a kanji you cannot type, and see its reading and meaning."),
             ("Hear every kana", "hiragana-chart.com", "Hiragana and katakana charts with native audio and animated stroke order."),
             ("Test yourself", "hiragana-chart.com/quiz", "Hiragana and katakana quizzes, from the basic 46 to all 107."),
             ("Play", "hiragana-chart.com/games", "Listen and pop the right kana in the Hiragana Game."),
             ("Type Japanese", "hiragana-chart.com/japanese-keyboard", "Turn romaji into kana as you type, with nothing to install."),
             ("Review N5 and N4", "hiragana-chart.com/n4-kanji-workbook", "The N5 and N4 Kanji Practice Workbooks: the 245 kanji that come before this book, in the same layout.")]
    rows = "".join('<div class="link"><b>%s</b><a href="https://%s">%s</a><span>%s</span></div>' % (E(a), b, b, E(c)) for a, b, c in links)
    return """
<section class="page kp end">
  <header><div><h2>Keep learning</h2></div><div class="right">お疲れさまでした · Well done</div></header>
  <p class="lead">You have written all 367 kanji. Keep going for free at <b>%s</b>: hear the words, test yourself, and look up the next kanji you meet.</p>
  <div class="links">%s</div>
  <div class="credits">
    <h3>Credits and licences</h3>
    <p>Stroke order diagrams are drawn from KanjiVG data by Ulrich Apel and contributors (kanjivg.tagaini.net), used under the Creative Commons Attribution-ShareAlike 3.0 licence (creativecommons.org/licenses/by-sa/3.0). The diagrams in this book are adapted from that data and are shared under the same licence.</p>
    <p>Fonts: Noto Sans JP and Klee One, used under the SIL Open Font License 1.1.</p>
    <p>This book is for learners preparing for the Japanese-Language Proficiency Test (JLPT) N3. It is not affiliated with or endorsed by the JLPT, the Japan Foundation, or Japan Educational Exchanges and Services. Its 367 kanji follow the kanji found in common N3 study lists; the JLPT has not published an official kanji list since 2010. Readings were checked against the KANJIDIC files, and example words against the JMdict files, of the Electronic Dictionary Research and Development Group.</p>
    <p>Text, readings, example words and layout © 2026 Stephen Zhao. For personal study; please do not resell or share the file.</p>
  </div>
</section>""" % (SITE, rows)


def main():
    fonts = "".join('<link rel="stylesheet" href="node_modules/@fontsource/%s">' % f for f in
                    ["noto-sans-jp/400.css", "noto-sans-jp/700.css", "klee-one/600.css"])
    pages, n = [], 0
    for pi, (title, ks) in enumerate(PARTS):
        for ch in ks:
            n += 1
            pages.append(kanji_page(ch, n, len(ORDER), pi + 1, title))
    doc = """<!doctype html><html lang="en"><head><meta charset="utf-8"><title>N3 Kanji Practice Workbook</title>
%s<style>%s</style></head><body>%s%s<script>
document.querySelectorAll("svg.diagram, .step svg").forEach(function (svg) {
  var paths = svg.querySelectorAll("path"), dots = svg.querySelectorAll("circle"), placed = [];
  dots.forEach(function (c, i) {
    var p = paths.length === dots.length ? paths[i] : paths[paths.length - 1];
    var x = +c.getAttribute("cx"), y = +c.getAttribute("cy");
    if (placed.some(function (q) { return Math.hypot(q[0] - x, q[1] - y) < 6; })) {
      var pt = p.getPointAtLength(Math.min(10, p.getTotalLength() * 0.4));
      x = pt.x; y = pt.y; c.setAttribute("cx", x.toFixed(1)); c.setAttribute("cy", y.toFixed(1));
    }
    placed.push([x, y]);
  });
});
</script></body></html>""" % (fonts, CSS + EXTRA_CSS + (LETTER_CSS if PAPER == "letter" else ""), cover() + intro_page(), "".join(pages) + end_page())
    open(os.path.join(HERE, "book-letter.html" if PAPER == "letter" else "book.html"), "w", encoding="utf-8").write(doc)
    print("wrote", "book-letter.html" if PAPER == "letter" else "book.html", ":", 3 + len(pages) + 1, "pages")


if __name__ == "__main__":
    main()
