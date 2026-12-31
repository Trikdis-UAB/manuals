#!/usr/bin/env python3
"""Do the site's links to trikdis.com open the page they name, in the reader's language?

On 2026-12-31 the home pages' support and distributor links gave "Page not found" in most
languages, RU download steps pointed to a Russian site that no longer exists, and EN, FR and SV
steps opened the Lithuanian one. trikdis.com renames its pages without telling the manuals, and it
sends some wrong addresses to a page it guesses (/en/contact/ opened the Spanish contacts page), so
an answer of 200 is not enough: the link must end up where it points. This runs weekly
(.github/workflows/trikdisconfig-link.yml).

Exit: 0 fine, 1 a link to fix, 2 could not check (network, or the server's own trouble).
"""

import http.client
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LINK = re.compile(r"https?://(?:www\.)?trikdis\.(?:com|lt)(?:/[^\s\"'<>)\]\\]*)?")
SITE_LANGUAGES = {"lt", "es"}  # readers of every other language get the English site
GIVE_UP_AFTER = 3  # links in a row that don't answer: the site is down, don't wait for the rest


def links():
    """{url: ["file:line", ...]} for every link to trikdis.com or trikdis.lt in the site."""
    found = {}
    for path in [*sorted(ROOT.glob("docs/**/*.md")), ROOT / "mkdocs.yml", ROOT / "generate_homepage.py"]:
        for number, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
            for url in LINK.findall(line):
                found.setdefault(url.rstrip(".,;"), []).append(f"{path.relative_to(ROOT)}:{number}")
    return found


def reader_language(place):
    """The trikdis.com language for a reader of this file; None where one file serves them all."""
    match = re.match(r"docs/([a-z]{2})/", place)
    if not match:
        return None
    return match.group(1) if match.group(1) in SITE_LANGUAGES else "en"


def open_link(url):
    """(status, address it ended up at)"""
    request = urllib.request.Request(
        urllib.parse.quote(url, safe=":/?#&=%+,;@~"), headers={"User-Agent": "Mozilla/5.0 (manuals link check)"}
    )
    try:
        with urllib.request.urlopen(request, timeout=15) as response:
            return response.status, response.geturl()
    except urllib.error.HTTPError as exc:
        return exc.code, exc.geturl() or url


def page(url):
    return urllib.parse.unquote(urllib.parse.urlsplit(url).path).strip("/")


def some(places):
    return ", ".join(places[:5]) + (" …" if len(places) > 5 else "")


def check(url, places, code, final):
    """What is wrong with a link that was opened: a list of problems, empty when it is fine."""
    if code in (404, 410):
        return [f"{url} answers {code}: {some(places)}"]
    problems = []
    if page(url) and page(final) != page(url):
        problems.append(f"{url} opens another page, {final}: {some(places)}")
    opened = page(final).split("/")[0]
    wrong = [place for place in places if reader_language(place) not in (None, opened)]
    if wrong and not problems:
        problems.append(f"{url} opens {final}, not the reader's language: {some(wrong)}")
    return problems


def main():
    found = links()
    if not found:
        print("PROBLEM: no links to trikdis.com found (did the pattern or the folders change?)")
        return 1
    problems, unknown, silent = [], [], 0
    for url, places in sorted(found.items()):
        if silent == GIVE_UP_AFTER:
            unknown.append(f"{url}: not tried, trikdis.com does not answer")
            continue
        try:
            code, final = open_link(url)
        except (OSError, http.client.HTTPException) as exc:
            unknown.append(f"{url}: {exc!r}")
            silent += 1
            continue
        silent = 0
        if code in (200, 404, 410):
            problems += check(url, places, code, final)
        else:
            unknown.append(f"{url} answers {code}")
    for line in problems:
        print(f"PROBLEM: {line}")
    for line in unknown:
        print(f"could not check: {line}")
    if problems:
        return 1
    if unknown:
        return 2
    print(f"ok: {len(found)} different links to trikdis.com ({sum(map(len, found.values()))}x) open the right page")
    return 0


if __name__ == "__main__":
    sys.exit(main())
