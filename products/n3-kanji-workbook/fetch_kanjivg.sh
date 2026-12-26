#!/usr/bin/env bash
# Download the KanjiVG stroke files (CC BY-SA 3.0) for the 367 kanji into ./kvg
set -e
cd "$(dirname "$0")" && mkdir -p kvg
for k in $(python3 -c "import data; print(' '.join(data.ORDER))"); do
  cp=$(python3 -c "print(format(ord('$k'),'05x'))")
  [ -f "kvg/$cp.svg" ] || curl -sSf -o "kvg/$cp.svg" "https://raw.githubusercontent.com/KanjiVG/kanjivg/master/kanji/$cp.svg"
done
curl -sSf -o kvg/COPYING https://raw.githubusercontent.com/KanjiVG/kanjivg/master/COPYING
echo "kvg files: $(ls kvg/*.svg | wc -l)"
