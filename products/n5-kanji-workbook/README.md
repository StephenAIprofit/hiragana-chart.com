# N5 Kanji Practice Workbook: generator

This folder builds the paid PDF sold on Gumroad. It is not part of the website: `.vercelignore` keeps `products/` and `docs/` out of the deployment.

**Never commit the PDF.** The repository is public. `.gitignore` here blocks `*.pdf`, `book.html`, previews, `kvg/` and `node_modules/`.

## Build

```bash
cd products/n5-kanji-workbook
./fetch_kanjivg.sh      # downloads the 80 KanjiVG stroke files into kvg/
npm install             # fonts: Noto Sans JP and Klee One (@fontsource, SIL OFL 1.1)
python3 build.py        # writes book.html (83 pages)
node render.js          # writes N5-Kanji-Practice-Workbook.pdf and preview-*.png, and checks layout
PAPER=letter python3 build.py && PAPER=letter node render.js   # US Letter edition: N5-Kanji-Practice-Workbook-US-Letter.pdf
python3 thumbnail.py && node render_thumbnail.js   # square Gumroad thumbnail (thumbnail.png)
node site_images.js && python3 site_images.py      # website images in /n5-kanji-workbook/
```

`render.js` needs Playwright with Chromium. It prints a layout check; good output is
"pages under 3mm: none" and "end page fits: true".

## Files

- `data.py`: the 80 kanji in 8 parts. Each line holds the meaning, ON and KUN readings with romaji, 3 example words, and an optional tip. Edit content here.
- `build.py`: page layout (cover, how to use, 80 kanji pages, keep learning and credits).
- `render.js`: HTML to A4 PDF, plus previews of pages 1, 2, 3, 31 and the last page.

## Licences

- Stroke data: KanjiVG, CC BY-SA 3.0 (credited in the book; adapted diagrams are shared under the same licence).
- Fonts: SIL OFL 1.1.
- Do not use the animCJK kanji files for this book: they are under the Arphic Public License.
- JLPT has no official kanji list; the book says it is not affiliated with JLPT.

## Free sample sheet

Page 17 is a free one-page PDF on /kanji-practice-sheets and on this workbook's page (data in `SHEETS` in scripts/build_site.py). To remake it after a change: build and render both editions, copy page 17 of each PDF with pypdf into `kanji-practice-sheets/n5-kanji-practice-sheet-a4.pdf` and `-letter.pdf`, and refresh `n5-kanji-practice-sheet.webp` (760 px wide). Only this one page is public; the full PDFs stay out of the repository.
