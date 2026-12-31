#!/usr/bin/env python3
"""Do the site's links to trikdis.com open a page, in the reader's language?

On 2026-12-31 the home pages' support and distributor links gave "Page not found" in most
languages, RU download steps pointed to a Russian site that no longer exists, and EN, FR and SV
steps opened the Lithuanian one. trikdis.com renames its pages without telling the manuals, so
this runs weekly (.github/workflows/trikdisconfig-link.yml).

Exit: 0 fine, 1 a link to fix, 2 could not check (network, or the server's own trouble).
"""

import re
import sys
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LINK = re.compile(r"https?://(?:www\.)?trikdis\.com(?:/[^\s\"'<>)\]\\]*)?")


def links():
    """{url: ["file:line", ...]} for every link to trikdis.com that readers can click."""
    found = {}
    for path in [*sorted(ROOT.glob("docs/**/*.md")), ROOT / "mkdocs.yml", ROOT / "generate_homepage.py"]:
        for number, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
            for url in LINK.findall(line):
                found.setdefault(url.rstrip(".,;"), []).append(f"{path.relative_to(ROOT)}:{number}")
    return found


def status(url):
    request = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (manuals link check)"})
    try:
        with urllib.request.urlopen(request, timeout=30) as response:
            return response.status
    except urllib.error.HTTPError as exc:
        return exc.code


def main():
    found = links()
    if not found:
        print("PROBLEM: no links to trikdis.com found (did the pattern or the folders change?)")
        return 1
    problems, unknown = [], []
    for url, where in sorted(found.items()):
        if re.search(r"trikdis\.com/lt(/|$)", url):
            foreign = [w for w in where if re.match(r"docs/(?!lt/)[a-z]{2}/", w)]
            if foreign:
                problems.append(f"{url} opens the Lithuanian site from {', '.join(foreign[:5])}")
        try:
            code = status(url)
        except OSError as exc:
            unknown.append(f"{url}: {exc}")
            continue
        if code in (404, 410):
            problems.append(f"{url} answers {code}: {', '.join(where[:5])}{' …' if len(where) > 5 else ''}")
        elif code != 200:
            unknown.append(f"{url} answers {code}")
    for line in problems:
        print(f"PROBLEM: {line}")
    for line in unknown:
        print(f"could not check: {line}")
    if problems:
        return 1
    if unknown:
        return 2
    print(f"ok: {len(found)} different links to trikdis.com ({sum(map(len, found.values()))}x) open")
    return 0


if __name__ == "__main__":
    sys.exit(main())
