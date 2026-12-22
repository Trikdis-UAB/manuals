#!/usr/bin/env python3
"""French typography for docs/fr pages: no-break space before : ; ! ? » and after «,
between a number and its unit, and ’ for the apostrophe in prose. Skips code blocks, inline code, URLs, HTML tags and
Markdown link targets.

Usage: fix_typography.py <page.md>... [--write]     (or --all for every docs/fr page)
Prints how many fixes per file; --write applies them.
"""
from __future__ import annotations
import re, sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[3]
NB = " "
PROTECT = re.compile(r"(```.*?```|`[^`\n]+`|<[^>\n]+>|\]\([^)\n]*\)|https?://\S+|\{[^}\n]*\})", re.S)
RULES = [
    (re.compile(r"(?<=\S) ([:;!?»])"), NB + r"\1"),           # space before : ; ! ? »
    (re.compile(r"(?<=\w)'(?=\w)"), "\u2019"),                 # typographic apostrophe
    (re.compile(r"« "), "«" + NB),
    (re.compile(r"«(?=\S)(?! )"), "«" + NB),
    (re.compile(r"(\d) (V|mA|A|W|kΩ|Ω|s|ms|min|h|Hz|MHz|GHz|mm|cm|m|°C|%|dB|dBm|mW|Mo|Go|ko)(?=[\s.,;:)|]|$)"), r"\1" + NB + r"\2"),
]

def fix_text(text: str) -> tuple[str, int]:
    out, n, pos = [], 0, 0
    for m in PROTECT.finditer(text):
        seg = text[pos:m.start()]
        for rx, rep in RULES:
            seg, k = rx.subn(rep, seg); n += k
        out += [seg, m.group(0)]; pos = m.end()
    seg = text[pos:]
    for rx, rep in RULES:
        seg, k = rx.subn(rep, seg); n += k
    out.append(seg)
    return "".join(out), n

def main(argv):
    write = "--write" in argv
    files = sorted((REPO / "docs" / "fr").rglob("*.md")) if "--all" in argv else [Path(a) for a in argv[1:] if not a.startswith("--")]
    for f in files:
        lines, total, skip = [], 0, False
        src = f.read_text(encoding="utf-8").split("\n")
        fm_end = src.index("---", 1) if src and src[0] == "---" and "---" in src[1:] else -1
        for i, line in enumerate(src):
            # front matter, <style>/<script> blocks, admonition/tab syntax and table rules stay as they are
            if i <= fm_end or re.match(r"\s*<(style|script)\b", line):
                skip = i > fm_end
                lines.append(line); continue
            if skip:
                skip = not re.search(r"</(style|script)>", line)
                lines.append(line); continue
            if re.match(r"\s*(!!!|\?\?\?|===|\|\s*-)", line):
                lines.append(line); continue
            new, k = fix_text(line); total += k; lines.append(new)
        if total:
            print(f"{total:4d}  {f}")
            if write:
                f.write_text("\n".join(lines), encoding="utf-8")
    return 0

if __name__ == "__main__":
    sys.exit(main(sys.argv))
