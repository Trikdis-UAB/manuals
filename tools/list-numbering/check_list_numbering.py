#!/usr/bin/env python3
"""Find numbered steps that render out of order on the site.

The DOCX conversion often left an image (or a bold sub-heading) between two
numbered steps. That splits one procedure into several Markdown lists, and
because the site uses `sane_lists`, every list keeps the number its first item
has in the source (`<ol start="N">`). Wrong source numbers then show on the
page: GT+ section 2.1 rendered 1, 1, 2, 3-9, 11-14 instead of 1-14.

This script simulates how Python-Markdown splits and numbers the lists, takes
the lists of each section in order, and reports sections whose rendered
numbers repeat, go backwards or skip ahead. Between two lists it shows what
split them: I image, B bold sub-heading, T other text, N note or content tab.
STRICT means a fault across images and bold sub-headings only (one procedure,
certainly split); "loose" means only across text or a note (marked *), where a
restart at 1 is taken as a new procedure and not reported.

    python3 tools/list-numbering/check_list_numbering.py            # report all pages
    python3 tools/list-numbering/check_list_numbering.py docs/en    # one tree or file
    python3 tools/list-numbering/check_list_numbering.py --fix FILE:LINE [...]

`--fix FILE:LINE` takes a line the report prints and renumbers every list in
that section that repeats or goes back, so it counts on from the list before
it. Forward skips are left alone: some are real (GET: one step covers two
screenshot callouts, so 8-10 is followed by 12). `--fix FILE:LINE=FROM` sets
the first number of the list whose first item is on LINE.

Review the report before fixing. A restart can be real (a new procedure), and
the screenshots carry numbered callouts that the steps must match: read the
alt text or open the image. A heading that the conversion turned into a list
item ("1. **Remote configuration**") is not a numbering fault; make it a
heading as the other languages have it.

Exit status is 0 always for the report (it is a review aid, not a gate).
"""
from __future__ import annotations

import argparse
import re
import sys
from dataclasses import dataclass, field
from pathlib import Path

OL_ITEM = re.compile(r"^( {0,3})(\d+)\.(\s+)(.*)$")
UL_ITEM = re.compile(r"^ {0,3}[-*+]\s+")
HEADING = re.compile(r"^(#{1,6})\s+(.*?)\s*#*\s*$")
FENCE = re.compile(r"^\s*(```|~~~)")
CONTAINER = re.compile(r"^(===|!!!|\?\?\?\+?)\s")
IMG_LINE = re.compile(r"^\s*(<img\b[^>]*/?>|!\[[^\]]*\]\([^)]*\)(\{[^}]*\})?|<p[^>]*>\s*<img\b.*)\s*$")
BOLD_LINE = re.compile(r"^\s*\*\*[^*].*\*\*\s*[:：]?\s*$")


@dataclass
class Item:
    line: int  # 1-based line in the file
    number: int


@dataclass
class Block:
    """One Markdown ordered list as Python-Markdown will build it."""
    items: list[Item] = field(default_factory=list)

    @property
    def start(self) -> int:
        return self.items[0].number

    @property
    def end(self) -> int:  # last rendered number
        return self.start + len(self.items) - 1


@dataclass
class Run:
    """All the ordered lists of one section, at one nesting level."""
    section: str
    blocks: list[Block]
    seps: list[tuple[str, bool]]  # (separator code, strict) between blocks
    indent: int  # indentation of the container the run lives in

    def rendered(self) -> str:
        out = []
        for k, b in enumerate(self.blocks):
            if k:
                out.append(f" [{self.seps[k - 1][0]}] ")
            out.append(str(b.start) if len(b.items) == 1 else f"{b.start}-{b.end}")
        return "".join(out)

    def problems(self) -> list[tuple[str, bool]]:
        out = []
        for k, (prev, cur) in enumerate(zip(self.blocks, self.blocks[1:])):
            strict = self.seps[k][1]
            if cur.start <= prev.end and not (cur.start == 1 and not strict):
                kind = "repeat" if cur.start == prev.end else "back"
            elif cur.start > prev.end + 1:
                kind = "skip"
            else:
                continue
            out.append((f"L{cur.items[0].line} {prev.end}->{cur.start} {kind}", strict))
        return out


def classify_separator(lines: list[str]) -> tuple[str, bool]:
    """Describe the lines between two lists: I image, B bold sub-heading,
    T other text, N note/tab container. Strict means only I and B (and blank
    lines) are there, the case where one procedure was certainly split."""
    kinds = []
    for ln in lines:
        if not ln.strip() or ln.startswith("    "):
            continue
        if IMG_LINE.match(ln):
            k = "I"
        elif BOLD_LINE.match(ln):
            k = "B"
        elif CONTAINER.match(ln):
            k = "N"
        else:
            k = "T"
        if not kinds or kinds[-1] != k:
            kinds.append(k)
    code = "".join(kinds) or "-"
    return code, not set(code) - {"I", "B", "-"}


def scan(lines: list[str], offset: int, indent: int, section: str, runs: list[Run]) -> None:
    """Scan dedented `lines` (file line = offset + index + 1)."""
    i, n = 0, len(lines)
    blocks: list[tuple[Block, int, int]] = []  # block, first idx, last idx (of its content)
    in_fence = False

    def flush_runs():
        nonlocal blocks
        if blocks:
            seps = [classify_separator(lines[pe + 1 : s]) for (_, _, pe), (_, s, _) in zip(blocks, blocks[1:])]
            runs.append(Run(section, [b for b, _, _ in blocks], seps, indent))
        blocks = []

    while i < n:
        ln = lines[i]
        if in_fence:
            if FENCE.match(ln):
                in_fence = False
            i += 1
            continue
        if FENCE.match(ln) and not ln.startswith("    "):
            in_fence = True
            i += 1
            continue
        h = HEADING.match(ln)
        if h:
            flush_runs()
            section = f"{h.group(1)} {h.group(2)}"
            i += 1
            continue
        c = CONTAINER.match(ln)
        if c:
            # Admonition / content tab: body is the following 4-space-indented lines.
            j = i + 1
            body = []
            while j < n and (not lines[j].strip() or lines[j].startswith("    ")):
                body.append(lines[j][4:] if lines[j].startswith("    ") else "")
                j += 1
            while body and not body[-1].strip():
                body.pop()
                j -= 1
            scan(body, offset + i + 1, indent + 4, section, runs)
            i = j
            continue
        m = OL_ITEM.match(ln)
        if m:
            block = Block([Item(offset + i + 1, int(m.group(2)))])
            first = i
            last = i
            j = i + 1
            while j < n:
                lj = lines[j]
                if not lj.strip():
                    j += 1
                    continue
                mj = OL_ITEM.match(lj)
                if mj:
                    block.items.append(Item(offset + j + 1, int(mj.group(2))))
                    last = j
                    j += 1
                    continue
                if lj.startswith("    ") or lj.startswith("\t"):
                    last = j  # nested content of the item
                    j += 1
                    continue
                if lines[j - 1].strip() and not UL_ITEM.match(lj) and not HEADING.match(lj) \
                        and not IMG_LINE.match(lj) and not CONTAINER.match(lj) and not lj.startswith("<"):
                    last = j  # lazy paragraph continuation
                    j += 1
                    continue
                break
            blocks.append((block, first, last))
            i = last + 1
            continue
        i += 1
    flush_runs()


def swallowed_items(path: Path) -> list[tuple[int, str]]:
    """Numbered steps that do not render as steps because no blank line
    separates them from the block above. Checked against Python-Markdown with
    the site's extensions: a step line directly under an image line, a bold
    line, plain text, a bullet, an HTML block or a later paragraph of the step
    before it is kept as text of that block ("swallowed": CG17 "2. Log in" ran
    into step 1 after the app-store badges). Directly under a nested numbered
    list it becomes an item of that nested list ("nested"). Directly under an
    item's own first paragraph, a heading or a note it is fine."""
    lines = path.read_text(encoding="utf-8").split("\n")
    out = []
    in_fence = False
    for i, ln in enumerate(lines):
        if FENCE.match(ln):
            in_fence = not in_fence
        if in_fence or i == 0 or not OL_ITEM.match(ln) or not lines[i - 1].strip():
            continue
        if HEADING.match(lines[i - 1]) or lines[i - 1].lstrip().startswith("|"):
            continue
        s = i - 1  # first line of the paragraph directly above
        while s > 0 and lines[s - 1].strip():
            s -= 1
        opener = lines[s]
        if OL_ITEM.match(opener) or HEADING.match(opener) or CONTAINER.match(opener):
            continue  # the item's own paragraph (tight list), or a heading / note
        if opener.startswith("    "):
            # Indented: belongs to whatever unindented block is above.
            k = s - 1
            while k >= 0 and (not lines[k].strip() or lines[k].startswith("    ")):
                k -= 1
            if k >= 0 and CONTAINER.match(lines[k]):
                continue  # last paragraph of a note or tab ends at the step: fine
            if OL_ITEM.match(opener[4:]) and not opener[4:].startswith(" "):
                out.append((i + 1, "nested"))
                continue
        out.append((i + 1, "swallowed"))
    return out


def check_file(path: Path) -> list[Run]:
    lines = path.read_text(encoding="utf-8").split("\n")
    runs: list[Run] = []
    scan(lines, 0, 0, "(top)", runs)
    return runs


def iter_pages(targets: list[str]) -> list[Path]:
    out = []
    for t in targets:
        p = Path(t)
        if p.is_file():
            out.append(p)
        else:
            out.extend(sorted(p.rglob("*.md")))
    return out


def renumber(lines: list[str], blk: Block, indent: int, start: int) -> None:
    pad = " " * indent
    for num, it in enumerate(blk.items, start):
        m = OL_ITEM.match(lines[it.line - 1][indent:])
        lines[it.line - 1] = f"{pad}{m.group(1)}{num}.{m.group(3)}{m.group(4)}"


def fix(path: Path, line: int, start: int | None) -> str:
    """FILE:LINE with LINE = the first item of a section's run (as the report
    prints it): every list that repeats or goes back is renumbered to count on
    from the list before it. Forward skips are left alone: they are often real
    (one step covering two screenshot callouts). FILE:LINE=FROM with LINE = the
    first item of any list sets that list's first number explicitly."""
    runs = check_file(path)
    lines = path.read_text(encoding="utf-8").split("\n")
    for run in runs:
        firsts = [b.items[0].line for b in run.blocks]
        if line not in firsts:
            continue
        before = run.rendered()
        if start is not None:
            renumber(lines, run.blocks[firsts.index(line)], run.indent, start)
        elif line == firsts[0]:
            prev_end = run.blocks[0].end
            for blk in run.blocks[1:]:
                if blk.start <= prev_end:
                    renumber(lines, blk, run.indent, prev_end + 1)
                    prev_end += len(blk.items)
                else:
                    prev_end = blk.end
        else:
            raise SystemExit(f"{path}:{line}: not the first list of its section; give =FROM")
        path.write_text("\n".join(lines), encoding="utf-8")
        after = next(r for r in check_file(path) if r.blocks[0].items[0].line == firsts[0])
        return f"{path}:{line}  {before}  ->  {after.rendered()}"
    raise SystemExit(f"{path}:{line}: no numbered list starts on this line")


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("targets", nargs="*", default=["docs"])
    ap.add_argument("--fix", nargs="+", metavar="FILE:LINE[=FROM]")
    ap.add_argument("--strict-only", action="store_true",
                    help="only sections where a list split by images/bold headings is out of order")
    args = ap.parse_args()

    if args.fix:
        specs = []
        for spec in args.fix:
            loc, _, frm = spec.partition("=")
            f, _, ln = loc.rpartition(":")
            specs.append((f, int(ln), int(frm) if frm else None))
        for f, ln, frm in sorted(specs):
            print(fix(Path(f), ln, frm))
        return 0

    total = 0
    for page in iter_pages(args.targets):
        for run in check_file(page):
            probs = run.problems()
            strict = any(st for _, st in probs)
            if not probs or (args.strict_only and not strict):
                continue
            total += 1
            first = run.blocks[0].items[0].line
            flag = "STRICT" if strict else "loose"
            detail = "; ".join(p + ("" if st else "*") for p, st in probs)
            print(f"{page}:{first}\t{flag}\t{run.section[:50]}\t{run.rendered()}\t{detail}")
    for page in iter_pages(args.targets):
        for ln, kind in swallowed_items(page):
            total += 1
            print(f"{page}:{ln}\t{kind.upper()}\tno blank line above this step; add one")
    print(f"# {total} section(s) with out-of-order numbers "
          "(I image, B bold heading, T text, N note/tab; * = across text or a note)", file=sys.stderr)
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
