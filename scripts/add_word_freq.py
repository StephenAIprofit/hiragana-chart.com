"""Add a word frequency score ("f") to kanji-translator/dict.json.

f = round(10 * Zipf frequency) from wordfreq (Robyn Speer, data CC BY-SA 4.0),
0 when the word is not in wordfreq's list. The translator uses it to put common
words first (かみ -> 紙 before 加味) and to pick the kanji in sentence mode.

Run once after changing dict.json:  pip install wordfreq && python3 scripts/add_word_freq.py
"""
import json
import math
import os

from wordfreq import get_frequency_dict

PATH = os.path.join(os.path.dirname(__file__), "..", "kanji-translator", "dict.json")

with open(PATH, encoding="utf-8") as f:
    rows = json.load(f)
# Direct lookup in the word list: no MeCab needed, and a multi-word entry simply gets 0.
FREQ = get_frequency_dict("ja", "best")
for row in rows:
    p = FREQ.get(row["k"], 0)
    row["f"] = max(0, round(10 * (math.log10(p) + 9))) if p else 0
with open(PATH, "w", encoding="utf-8") as f:
    json.dump(rows, f, ensure_ascii=False, separators=(",", ":"))
print("Scored %d words; %d not in wordfreq" % (len(rows), sum(1 for r in rows if not r["f"])))
