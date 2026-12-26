#!/usr/bin/env python3
"""Tell IndexNow (Bing, Yandex, Seznam, Naver...) about pages whose content changed.

Run after a deploy:  python3 scripts/indexnow.py
The key file /92df07167f3a1127f9208ef0e9ebefe3.txt must be live on the site first.

Bing asks for changed URLs only: sending every URL on every deploy wastes its crawl
budget and can lower trust. So this script compares two commits (by default the
latest commit on main against the one before it, which for a merged pull request
is the whole pull request) and sends a page only if its own content changed: the
<title>, the meta description, or anything inside <main>. A change to the shared
menu or footer alone, which touches every page, is not sent.

Options:
  --since REF   compare REF with HEAD instead of HEAD~1 with HEAD
  --url PATH    send these paths as well, e.g. --url /n3-kanji-workbook (repeatable)
  --dry-run     print the URLs and send nothing
"""
import argparse
import json
import os
import re
import subprocess
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HOST = "hiragana-chart.com"
KEY = "92df07167f3a1127f9208ef0e9ebefe3"
SITE = "https://" + HOST


def git(*args):
    return subprocess.run(["git", "-C", ROOT] + list(args), capture_output=True, text=True).stdout


def show(ref, path):
    """File content at a commit, or "" if it did not exist there."""
    return git("show", "%s:%s" % (ref, path))


def content(html):
    """The parts of a page that are its own: title, description and <main>."""
    parts = [re.search(r"<title>.*?</title>", html, re.S), re.search(r'<meta name="description"[^>]*>', html),
             re.search(r"<main\b.*?</main>", html, re.S)]
    return "\n".join(m.group(0) for m in parts if m)


def url_of(path):
    """docs path -> site URL: index.html -> /, foo/index.html -> /foo, bar.html -> /bar."""
    if path == "index.html":
        return SITE + "/"
    path = re.sub(r"/index\.html$", "", path)
    return SITE + "/" + re.sub(r"\.html$", "", path)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--since", default="HEAD~1")
    ap.add_argument("--url", action="append", default=[])
    ap.add_argument("--dry-run", action="store_true")
    a = ap.parse_args()

    with open(os.path.join(ROOT, "sitemap.xml"), encoding="utf-8") as f:
        listed = set(re.findall(r"<loc>([^<]+)</loc>", f.read()))

    changed = [p for p in git("diff", "--name-only", a.since, "HEAD", "--", "*.html").split()
               if not p.startswith(("products/", "docs/", "scripts/", "vendor/"))]
    urls = [url_of(p) for p in changed
            if url_of(p) in listed and content(show(a.since, p)) != content(show("HEAD", p))]
    print("%d changed HTML files, %d with new content of their own (the rest: menu or footer only, or not in the sitemap)"
          % (len(changed), len(urls)))
    for path in a.url:
        u = SITE + "/" + path.lstrip("/")
        if u not in urls:
            urls.append(u)
    for u in urls:
        print("  " + u)
    if not urls:
        print("Nothing to send.")
        return
    if a.dry_run:
        print("Dry run: nothing sent.")
        return

    body = json.dumps({"host": HOST, "key": KEY, "keyLocation": "%s/%s.txt" % (SITE, KEY), "urlList": urls}).encode("utf-8")
    req = urllib.request.Request("https://api.indexnow.org/indexnow", data=body,
                                 headers={"Content-Type": "application/json; charset=utf-8"})
    with urllib.request.urlopen(req, timeout=30) as res:
        print("IndexNow:", res.status, "for", len(urls), "URLs")  # 200 or 202 means accepted


if __name__ == "__main__":
    main()
