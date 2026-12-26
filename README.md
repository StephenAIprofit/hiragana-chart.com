# Hiragana Chart

Live site: https://hiragana-chart.com/

A static Japanese learning site: hiragana and katakana charts, a stroke order page for every kana, quizzes, a Japanese keyboard, a kanji translator, and learning guides.

## Pages

| Page | URL | What it does |
| --- | --- | --- |
| Hiragana chart | https://hiragana-chart.com/ | Basic 46, dakuten, yoon, sokuon, stroke order, audio, printable table (generated) |
| Katakana chart | https://hiragana-chart.com/katakana-chart | The same chart in katakana (generated) |
| Yoon chart | https://hiragana-chart.com/yoon-chart | All 36 combinations (きゃ…ぴょ), hiragana and katakana side by side, printable (generated) |
| Kana workbook | https://hiragana-chart.com/kana-workbook | Product page for the 122-page A4 PDF workbook (214 characters, $9.90): preview pages, coverage, FAQ, Product markup; buy buttons go to Gumroad with UTM tags and send a `workbook_buy_click` event to GA4 and Clarity (generated) |
| Stroke order pages | https://hiragana-chart.com/hiragana, /katakana | Index (basic 46 grouped by gojuon row, then dakuten and yoon) plus one page per character, e.g. /hiragana/ka, /katakana/shi (generated) |
| Hiragana quiz | https://hiragana-chart.com/quiz | Characters and Words modes, L1–L3. "Get the Workbook · $9.90" button links to https://stephenzy2.gumroad.com/l/kanabook |
| Katakana quiz | https://hiragana-chart.com/katakana-quiz | The quiz opened in katakana (generated from quiz/index.html) |
| Hiragana Game | https://hiragana-chart.com/games/hiragana-game | Listen and pop: hear a kana sound, tap the matching bubble. Hiragana, katakana, dakuten and yoon in 3 levels (5 bubbles/30 s, 4/25 s, 4/20 s); the ceiling drops a step every 5 seconds and on every wrong tap, 10 steps fails the level, surviving the timer opens the next. The board never shows two bubbles with the same sound. Best score in localStorage (`hg-best`). Hand-written: `games/hiragana-game/` (index.html, game.css, game.js) |
| Games | https://hiragana-chart.com/games | List of games. Each new game gets its own folder under `/games/<name>/` |
| Japanese keyboard | https://hiragana-chart.com/japanese-keyboard | Romaji to kana as you type, on-screen kana keys, paste-and-convert (generated) |
| Kanji translator | https://hiragana-chart.com/kanji-translator | Draw a kanji, or type English, romaji, or kana, to get kanji, reading, and meaning |
| Kanji to hiragana | https://hiragana-chart.com/kanji-to-hiragana | Paste Japanese text: each kanji word gets its hiragana reading as furigana, plus romaji, meaning and other readings. Longest-match word split over the translator's dict.json, run in the browser (`kanji-to-hiragana/k2h.js`, page generated) |
| Hiragana Quiz guide | https://hiragana-chart.com/hiragana-quiz-guide | How the quiz works: levels, modes, wrong-answer review |
| Confusable kana | https://hiragana-chart.com/confusable-kana | Pairs that look alike, plus the two confusable tables |
| Dakuten and Yoon | https://hiragana-chart.com/dakuten-yoon-guide | Rules for dakuten, handakuten, and yoon |
| Christmas in Japanese | https://hiragana-chart.com/christmas-in-japanese | Merry Christmas letter by letter, 26 Christmas and New Year words, how Japan celebrates, two printable A4 tracing sheets (one prints at a time), and a gift pitch for the workbook (generated) |
| 2027 study goals | https://hiragana-chart.com/japanese-study-goals-2027 | Two 5×5 study goal bingo cards (kana beginners, JLPT N5) with links that open each card filled in on bingocardgo.com (the owner's other site; the card is encoded in the URL hash, see `bingo_url()`), plus links to the site's tools. Also linked from the New Year section of /christmas-in-japanese, the N5 workbook page and Kana Vacuum (generated) |
| About | https://hiragana-chart.com/about | Why the site exists, contact form |
| Privacy | https://hiragana-chart.com/privacy | No login, quiz data stays in the browser, ads and cookies (AdSense) |

## Navigation

Desktop: Home | Chart ▾ | Quiz ▾ | Game ▾ | Tools ▾ | Guides ▾. On phones the same links sit behind the ☰ menu, which starts closed.

- Chart: two labelled groups. Charts: Hiragana chart (home), Katakana chart, Yoon chart, Dakuten & Handakuten, Sokuon & Long Vowels. Stroke order, every kana: All hiragana, row by row (/hiragana), All katakana, row by row (/katakana).
- Quiz: Hiragana quiz, Katakana quiz.
- Game: All games (/games), Hiragana game: listen & pop (/games/hiragana-game).
- Tools: Japanese keyboard, Kanji translator.
- Guides: Hiragana Quiz guide, Confusable kana, Dakuten and Yoon, Christmas in Japanese.

The nav is defined once in `scripts/build_site.py` (`NAV`) and copied into the hand-written pages on every build.

## Footer

Tool and quiz links; Hiragana chart, Katakana chart, both stroke order indexes, and Yoon chart; the three guides; About and Privacy. No email address in the footer.

## Chart pages (/ and /katakana-chart)

- The Hiragana / Katakana buttons link between the two pages (old `/#katakana` links redirect to `/katakana-chart`).
- All grids and the printable table are static HTML, so search engines can read them without running JavaScript. `app.js` only adds audio, stroke animation, and printing.
- The detail panel is sticky. On load it replays the stroke order of the first character with no sound; clicking a character plays its audio, shows its numbered strokes, and links to its own page.
- "After the chart" section links in the body text to the yoon chart, the quiz, the Japanese keyboard, the kanji translator, and confusable kana.
- Sokuon examples (with audio) are in the FAQ, which opens at `/#special`.

## Character pages (/hiragana/<slug>, /katakana/<slug>)

- 107 hiragana and 107 katakana. Slugs are Hepburn romaji; ぢ, づ, and ぢゃ/ぢゅ/ぢょ use di, du, dya/dyu/dyo so they do not clash with じ and ず.
- Each page: animated and step-by-step numbered stroke diagrams, audio, pronunciation note, example word, look-alikes, same-row links, a "Get the Workbook · $9.90" box, and breadcrumbs.
- Pages with no example word (28 rare kana such as ヂ, ヲ, and some yoon) are `noindex, follow` and left out of the sitemap.
- Example words and pronunciation notes live in `scripts/kana_data.py`.

## Workbook entry points

- Every link to the workbook goes to `/kana-workbook` first, never straight to Gumroad: Tools menu, footer, the quiz button, the box on every character page, and a promo card (`workbook_promo()`) after the printable table on both charts, after the yoon table, on both stroke order indexes, and at the end of the three guides (inserted by `apply_ads()` between `<!-- promo:workbook -->` markers).
- Only `/kana-workbook` and `/n5-kanji-workbook` link to checkout (`WORKBOOK_URL` and `N5_URL` in `build_site.py`).

## Seasonal banner and gift

- `SEASON` in `scripts/build_site.py` is a banner at the top of the charts, quizzes, stroke order indexes, yoon chart, keyboard, and kanji translator, linking to `/christmas-in-japanese` and `/kana-workbook#gift`. It is inserted by `apply_ads()` between `<!-- promo:season -->` markers.
- A short script picks the version by the visitor's date, every year with no rebuild: Christmas (Dec 1–25), よいおとしを (Dec 26–31), あけましておめでとう (Jan 1–7, linking to the New Year section and the workbook). On any other day it removes the banner. To take it out of the HTML, set `SEASON = None` and rebuild.
- The workbook gift card switches to New Year wording: よいおとしを (Dec 26–31), then あけましておめでとう (Jan 1–31).
- `/kana-workbook#gift` explains how to give the PDF and has a printable gift card ("Print the gift card" prints only the card). The gift buy button sends `workbook_buy_click` with placement `gift`; printing sends `gift_card_print`, and printing a tracing sheet sends `sheet_print`.
- The Christmas page stays up all year so it keeps its search ranking for next December.
- The Christmas page has its own stylesheet, `christmas.css` (pine green, red, and gold for Christmas; red, white, and gold with a wave pattern for New Year), loaded only on that page. Snow and twinkling lights stop when the visitor's system asks for reduced motion. The banner and gift card styles are in `styles.css`.

## Quiz pages

- Script tabs: Hiragana and Katakana, plus the workbook button, which opens in a new tab.
- Characters mode and Words mode. L1 (46), L2 (71), L3 (107). The old L4 button (same set as L3) was removed; `#all` links open L3.
- Wrong answers return in the same session. Nothing is stored on a server.
- `/katakana-quiz` is generated from `quiz/index.html`; `/quiz?script=katakana` redirects there (vercel.json).

## Japanese keyboard

- Romaji becomes kana as you type, with the same rules as a system Japanese keyboard: `nn` → ん, doubled consonant → っ, `-` → ー, `[ ]` → 「」, capitals → katakana.
- Hiragana / Katakana output, Copy, Clear. The text is kept in localStorage only.
- On-screen kana keys with ゛ ゜, small kana, ー, punctuation, space, and backspace.
- Paste-and-convert to hiragana, katakana, or romaji. It cannot convert kana to kanji.
- Logic in `japanese-keyboard/keyboard.js`; the page itself is generated.

## Kanji translator

- Type (default) or Draw. Results show kanji, reading, romaji, and English meaning (JMdict-based `dict.json`, about 1.9 MB). Each entry has a word frequency score `f` (wordfreq, CC BY-SA 4.0, added by `scripts/add_word_freq.py`; rerun it if dict.json changes), used to rank results.
- Sentence mode: a hiragana sentence (2+ words) is converted word by word in `translator.js` (`sentenceSegments`): longest/commonest reading match, verb stems (食べ, 飲み), endings such as ます/ています kept in kana; tap a word to pick another kanji.
- Searches made before the dictionary has loaded show a "Loading the dictionary…" message and run automatically when it arrives; a failed load shows a reload message.
- "How to translate Japanese characters" section under the tool.
- The page is hand-written; only its nav and ad block are rewritten by the build.

## Third-party code

- wanakana 5.3.1 (MIT, `vendor/wanakana.min.js`, license in `vendor/wanakana.LICENSE`): romaji/kana conversion for the keyboard and the kanji translator.
- animCJK stroke data (LGPL, `strokes/`): stroke order diagrams.

## Ads

- The site has no ad code. Adsterra was removed in December 2026.
- `ads.txt` lists the Google AdSense publisher ID.
- `apply_ads()` in `scripts/build_site.py` now inserts only the seasonal banner, workbook cards and analytics. It still deletes any leftover `<!-- ad:* -->` block when the site is rebuilt.
- `ads.txt` holds the Google AdSense publisher line.

## Analytics

- Google Analytics 4 via the Google tag (container `GTM-W5CMHQBH`), pasted exactly as Google's setup page generates it ("Manual install"), right after `<head>` on every page. Set `GOOGLE_TAG_ID` to `None` and rebuild to remove it. After deploy, use the test button on that Google setup page to confirm it is detected.
- Microsoft Clarity (project `zm2odeuif2`) on every page: time on page, scroll depth, heatmaps, session recordings. Dashboard: https://clarity.microsoft.com
- Inserted before `</head>` by `apply_ads()` between `<!-- analytics:clarity -->` markers; set `CLARITY_ID` to `None` and rebuild to remove it.
- pvuv.ai (site `sfHmqEJY`) on every page: page views and visitors. Set `PVUV_SITE = None` in `scripts/build_site.py` and rebuild to remove it.
- Typing areas are masked with `data-clarity-mask="True"` (Japanese keyboard and converter, kanji translator search, contact form), so typed text is not recorded.
- The Privacy page describes Clarity.
- Search Console has no time-on-page data; use Clarity for that.

## Contact form

The About page form posts to Formspree (form ID mqppqrwq).

## Build (generated pages)

```bash
python3 scripts/build_site.py
```

This generates the hiragana and katakana charts, the yoon chart, the Japanese keyboard page, the katakana quiz, the stroke order indexes and all character pages, and `sitemap.xml`. It also rewrites the nav in the hand-written pages and refreshes the ad blocks on every page.

Every generated page starts with a `<!-- Generated by scripts/build_site.py ... -->` comment. A hand edit to one of them is lost on the next build: the homepage title, descriptions, and the Yandex verification tag were overwritten this way once and now live in `scripts/build_site.py` (`chart_page`, `YANDEX_VERIFICATION`).

Do not edit `index.html`, `katakana-chart/`, `yoon-chart/`, `japanese-keyboard/index.html`, `katakana-quiz/`, `hiragana/`, `katakana/`, or `sitemap.xml` by hand: change `scripts/build_site.py` or `scripts/kana_data.py` and rebuild. Edits to `quiz/index.html` flow into `katakana-quiz/` on the next build.

## IndexNow (Bing)

The key file is at the site root (`92df07167f3a1127f9208ef0e9ebefe3.txt`). After a pull request is merged and deployed, on an up-to-date main:

```bash
python3 scripts/indexnow.py --dry-run   # list what would be sent
python3 scripts/indexnow.py             # send it
```

It sends only pages whose own content changed in the last commit (title, description or `<main>`), not pages where only the shared menu or footer changed: Bing asks for changed URLs only. Use `--since <commit>` to cover several merges at once, and `--url /path` to add a page by hand.

## Deploy

Static site on Vercel. Domain hiragana-chart.com on Namecheap. `vercel.json` sets clean URLs without trailing slashes, the katakana quiz redirect, and long caching for `/audio` and `/strokes`.
