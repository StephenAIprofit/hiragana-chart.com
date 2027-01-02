#!/usr/bin/env python3
"""Keep sitemap.xml <lastmod> dates true to when each page's content last changed.

A page counts as changed when its <title>, meta description or <main> text changes.
Navigation, footer, banner and script changes do not count, so a site-wide menu
edit does not make every date jump.

  python3 scripts/update_lastmod.py            # pages changed in the working tree -> today
  python3 scripts/update_lastmod.py --history  # recompute every date from git history

Run the first form after build_site.py, before committing.
"""
import datetime
import html
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITEMAP = ROOT / "sitemap.xml"
SITE = "https://hiragana-chart.com/"


def content(page):
    """The part of a page that matters for lastmod, as normalised text."""
    if not page:
        return ""
    parts = re.findall(r"<title>.*?</title>|<meta name=\"description\"[^>]*>", page, re.S)
    main = re.search(r"<main.*?</main>", page, re.S)
    if main:
        parts.append(main.group(0))
    text = " ".join(parts)
    text = re.sub(r"<script.*?</script>|<style.*?</style>", " ", text, flags=re.S)
    text = re.sub(r"<(?!meta)[^>]+>", " ", text)
    return re.sub(r"\s+", " ", html.unescape(text)).strip()


def git(*args):
    return subprocess.run(["git", *args], cwd=ROOT, capture_output=True, text=True).stdout


def at(rev, path):
    return git("show", f"{rev}:{path}")


def file_for(url):
    rel = url[len(SITE):].strip("/")
    return f"{rel}/index.html" if rel else "index.html"


def from_history(path):
    """Date of the newest commit that changed this page's content."""
    commits = git("log", "--format=%H %ad", "--date=short", "--", path).split("\n")
    commits = [c.split() for c in commits if c]
    for sha, date in commits:
        if content(at(sha, path)) != content(at(sha + "^", path)):
            return date
    return None


def main():
    history = "--history" in sys.argv
    today = datetime.date.today().isoformat()
    sm = SITEMAP.read_text(encoding="utf-8")
    changed = []

    def fix(m):
        url, old = m.group(1), m.group(2)
        path = file_for(url)
        if history:
            new = from_history(path) or old
        else:
            disk = ROOT / path
            now = disk.read_text(encoding="utf-8") if disk.exists() else ""
            new = today if content(now) != content(at("HEAD", path)) else old
        if new != old:
            changed.append((url, old, new))
        return m.group(0).replace(f"<lastmod>{old}<", f"<lastmod>{new}<")

    sm = re.sub(r"<loc>([^<]+)</loc>\s*<lastmod>([^<]+)</lastmod>", fix, sm)
    SITEMAP.write_text(sm, encoding="utf-8")
    for url, old, new in changed:
        print(f"{old} -> {new}  {url}")
    print(f"{len(changed)} dates changed")


if __name__ == "__main__":
    main()
