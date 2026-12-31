#!/usr/bin/env python3
"""TrikdisConfig's direct download link in the manuals: still the one trikdis.com offers, and working?

Every "download TrikdisConfig" step in the manuals carries a direct link next to the site name,
labelled per language (``LABELS``). The file is wherever trikdis.com's own TrikdisConfig
"Download" button points (Google Drive on 2026-12-09). Joy, the docs-site support chat, can only
give links the manuals contain, so this is also how she gets the link (2026-12-09, Vytautas: she
"couldn't give the TrikdisConfig link").

  (no flag)  online: read the Download button's link from trikdis.com, check that it still serves
             the TrikdisConfig installer, and that every direct link in the manuals is that link.
  --offline  no network: the manuals' direct links all agree, and no download step lacks one
             (part of the site build).
  --fix      online: rewrite the manuals' (and the quick-setup generators') links to the site's.
  --add URL  give every download step that has no direct link yet one, pointing to URL
             (for a manual converted after 2026-12-09; it skips steps that already have one).

Exit: 0 fine, 1 something to fix, 2 could not check (network), which is not a failure.
"""

from __future__ import annotations

import argparse
import html
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE_PAGE = "https://trikdis.com/en/"
LABELS = {
    "en": "direct download",
    "lt": "tiesioginė nuoroda",
    "es": "descarga directa",
    "ru": "прямая ссылка",
    "sv": "direktlänk",
    "fr": "lien direct",
}
LINK_RE = re.compile(r"\[(?:%s)\]\((https?://[^)\s]+)\)" % "|".join(map(re.escape, LABELS.values())))
# The quick-setup pages are written by these scripts, so they carry the link too.
GENERATORS = ("Scripts/sync_ethernet_quick_setup_config.py", "Scripts/sync_ethernet_quick_setup_locales.py")

# --add: which lines are a TrikdisConfig download step, per language.
VERBS = {
    "en": r"\bDownload\b",
    "lt": r"Parsisiųskite|įdiekite",
    "es": r"\bDescarg",
    "ru": r"Загрузите|Скачайте",
    "sv": r"Ladda ned",
    "fr": r"Téléchargez",
}
_SEARCH_HINT = re.compile(r"\s*\((?=[^()]*(?:search|paiešk|búsqueda|поиск|sökfält|recherche))[^()]*\)", re.IGNORECASE)
_SITE_REF = re.compile(
    r"\[www\.trikdis\.[^\]]*\]\([^)]*\)/?"  # [www.trikdis.com](http://www.trikdis.com), maybe a stray "/"
    r"|<u>www\.trikdis\.[^<]*</u>"  # <u>www.trikdis.lt</u>
    r"|www\.trikdis\.(?:com|lt)[^\s)]*"  # bare www.trikdis.com/
)
USER_AGENT = "trikdis-docs-link-check/1.0"


def read(path):
    """The file's text exactly as stored: many manuals have Windows line endings, keep them."""
    return path.read_bytes().decode("utf-8")


def write(path, text):
    path.write_bytes(text.encode("utf-8"))


def text_files():
    for path in sorted((ROOT / "docs").rglob("*.md")):
        yield path
    for rel in GENERATORS:
        if (ROOT / rel).is_file():
            yield ROOT / rel


def manual_links():
    """{url: [(file, line number), ...]} for every labelled direct link in a TrikdisConfig line
    (the labels are generic words: a firmware link labelled "direct download" is not this one)."""
    found = {}
    for path in text_files():
        for n, line in enumerate(read(path).splitlines(), 1):
            if "TrikdisConfig" not in line:
                continue
            for url in LINK_RE.findall(line):
                found.setdefault(url, []).append((path.relative_to(ROOT).as_posix(), n))
    return found


def fetch(url, limit=262144, tries=3):
    """(final url, headers, first `limit` bytes). Raises OSError after `tries` failures."""
    last = None
    for attempt in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
            with urllib.request.urlopen(req, timeout=30) as resp:
                return resp.geturl(), resp.headers, resp.read(limit)
        except urllib.error.HTTPError:
            raise
        except (urllib.error.URLError, OSError) as exc:  # DNS, timeout, refused
            last = exc
            if attempt + 1 < tries:
                time.sleep(5 * (attempt + 1))
    raise OSError(f"could not reach {url}: {last}")


def site_links(page_html):
    """The hrefs of links on a trikdis.com page whose text names TrikdisConfig and Download."""
    out = []
    for href, inner in re.findall(r'<a\b[^>]*\bhref="([^"]+)"[^>]*>(.*?)</a>', page_html, re.S | re.I):
        text = re.sub(r"<[^>]+>", " ", inner).lower()
        if "trikdisconfig" in text and "download" in text:
            href = html.unescape(href)
            if href not in out:
                out.append(href)
    return out


# The first bytes of the installer: a ZIP (what trikdis.com hands out) or a Windows program.
_MAGIC = {b"PK\x03\x04": "ZIP", b"MZ": "Windows program"}


def _installer(headers, body):
    """'trikdisconfig….zip, a ZIP' when the response is the installer itself, else None."""
    disposition = headers.get("Content-Disposition") or ""
    name = re.search(r'filename\*?=(?:UTF-8\'\')?"?([^";]+)', disposition, re.I)
    kind = next((k for magic, k in _MAGIC.items() if body.startswith(magic)), None)
    if name and "trikdisconfig" in name.group(1).lower() and kind:
        return f"{name.group(1)}, a {kind}"
    return None


def _drive_form(page_html):
    """The URL behind Google Drive's "Download anyway" button (its download-form), or None."""
    form = re.search(r'<form\b[^>]*\bid="download-form"[^>]*>(.*?)</form>', page_html, re.S | re.I)
    action = form and re.search(r'\baction="([^"]+)"', form.group(0), re.I)
    if not action:
        return None
    target = html.unescape(action.group(1))
    host = urllib.parse.urlsplit(target).hostname or ""
    if not target.startswith("https://") or not (host == "google.com" or host.endswith(".google.com")):
        return None
    fields = re.findall(r'<input\b[^>]*\btype="hidden"[^>]*\bname="([^"]+)"[^>]*\bvalue="([^"]*)"', form.group(1), re.I)
    return target + "?" + urllib.parse.urlencode([(k, html.unescape(v)) for k, v in fields])


def serves_trikdisconfig(url):
    """(True, what) when `url` really starts handing out the TrikdisConfig installer: a file named
    TrikdisConfig… whose first bytes are a ZIP or a program, directly or behind Google Drive's
    "too large to scan for viruses" page (whose Download anyway form is followed, as a person would)."""
    final, headers, body = fetch(url, limit=65536)
    found = _installer(headers, body)
    if found:
        return True, found
    page = body.decode("utf-8", "replace")
    drive = re.search(r"([\w.\-]*trikdisconfig[\w.\-]*\.(?:zip|exe|msi))\s*\(([\d.,]+\s*[KMG]B?)\)",
                      re.sub(r"<[^>]+>", " ", page), re.I)
    target = drive and _drive_form(page)
    if not target:
        return False, f"no TrikdisConfig file there (ended at {final}, {headers.get('Content-Type')})"
    final2, headers2, body2 = fetch(target, limit=65536)
    found = _installer(headers2, body2)
    if found:
        return True, f"{found} ({drive.group(2)}), via Google Drive's Download anyway"
    return False, (f"Google Drive names {drive.group(1)}, but Download anyway gives no installer "
                   f"(ended at {final2}, {headers2.get('Content-Type')})")


def add_links(url, dry_run=False):
    """Insert the labelled direct link into each download step that has none. Returns the changed
    files; with ``dry_run``, writes nothing and returns "file:line" of each step without a link."""
    changed = []
    for path in text_files():
        rel = path.relative_to(ROOT).as_posix()
        lang = rel.split("/")[1] if rel.startswith("docs/") else None
        lines = read(path).split("\n")
        touched = False
        for i, line in enumerate(lines):
            if "TrikdisConfig" not in line or LINK_RE.search(line) or "<img" in line:
                continue
            line_lang = lang
            if line_lang is None:  # a generator: tell the language by the verb
                line_lang = next((code for code, verb in VERBS.items() if re.search(verb, line)), None)
            if line_lang not in LABELS or not re.search(VERBS[line_lang], line):
                continue
            ref = _SITE_REF.search(line)
            if not ref:
                continue
            link = f" ([{LABELS[line_lang]}]({url}))"
            if _SEARCH_HINT.search(line):
                new = _SEARCH_HINT.sub(link, line, count=1)
            else:
                new = line[: ref.end()] + link + line[ref.end():]
                new = re.sub(r"\) \.(\r?)$", r").\1", new)
            if new != line:
                if dry_run:
                    changed.append(f"{rel}:{i + 1}")
                    continue
                lines[i], touched = new, True
        if touched:
            write(path, "\n".join(lines))
            changed.append(rel)
    return changed


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__.split("\n", 1)[0])
    mode = ap.add_mutually_exclusive_group()
    mode.add_argument("--offline", action="store_true")
    mode.add_argument("--fix", action="store_true")
    mode.add_argument("--add", metavar="URL")
    args = ap.parse_args(argv)

    if args.add:
        changed = add_links(args.add)
        print(f"added the direct link in {len(changed)} files")
        for rel in changed:
            print(f"  {rel}")
        return 0

    links = manual_links()
    count = sum(len(where) for where in links.values())
    problems = []
    if not links:
        problems.append("no TrikdisConfig direct link in the manuals")
    if len(links) > 1:
        problems.append("the manuals give different TrikdisConfig links:\n" + "\n".join(
            f"  {url}  ({len(where)}x, e.g. {where[0][0]}:{where[0][1]})" for url, where in links.items()))
    missing = add_links("https://example.invalid/", dry_run=True)
    if missing:
        problems.append("download steps without the direct link (python3 Scripts/check_trikdisconfig_link.py "
                        "--add <link>):\n" + "\n".join(f"  {where}" for where in missing))
    if problems and not args.fix:
        for problem in problems:
            print(f"PROBLEM: {problem}")
        return 1
    if args.offline:
        (manual_url, _), = links.items()
        print(f"ok: {count} TrikdisConfig direct links, all {manual_url}")
        return 0

    try:
        _, _, body = fetch(SITE_PAGE, limit=4_000_000)
        candidates = site_links(body.decode("utf-8", "replace"))
        if len(candidates) != 1:
            print(f"PROBLEM: expected one TrikdisConfig Download link on {SITE_PAGE}, found {candidates or 'none'}"
                  " (the page changed: look at it and update this check)")
            return 1
        site_url = candidates[0]
        works, what = serves_trikdisconfig(site_url)
    except urllib.error.HTTPError as exc:
        if exc.code >= 500:  # the server's trouble, usually passing
            print(f"could not check: {exc.url} answers {exc.code}")
            return 2
        print(f"PROBLEM: {exc.url} answers {exc.code}")
        return 1
    except OSError as exc:
        print(f"could not check: {exc}")
        return 2
    if not works:
        print(f"PROBLEM: trikdis.com's TrikdisConfig Download link {site_url} gives {what}")
        return 1
    if args.fix:
        for path in text_files():
            text = read(path)
            new = "\n".join(LINK_RE.sub(lambda m: m.group(0).replace(m.group(1), site_url), line)
                            if "TrikdisConfig" in line else line for line in text.split("\n"))
            if new != text:
                write(path, new)
        added = add_links(site_url) if missing else []
        print(f"fixed: {count} links now {site_url}" + (f", added in {len(added)} files" if added else ""))
        return 0
    (manual_url, _), = links.items()
    if site_url != manual_url:
        print(f"PROBLEM: trikdis.com now offers TrikdisConfig at {site_url}, the manuals still give "
              f"{manual_url} ({count}x). Run: python3 Scripts/check_trikdisconfig_link.py --fix")
        return 1
    print(f"ok: trikdis.com's Download link is the manuals' link ({count}x), and it serves {what}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
