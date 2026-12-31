# Swedish manuals (docs/sv)

Started 2026-11-27 for Teletec (Sweden). Status per page: `progress.md`.

## How it works

- **Translators:** Claude Sonnet subagents, one page each, following `TRANSLATION-BRIEF.md`,
  `glossary-sv.md` and `style-guide-sv.md`.
- **Supervisor:** the Opus session runs the checks, reads each page, keeps the glossary
  consistent and decides term questions.
- **Checks:** `scripts/check_structure.py` (EN vs SV structure, images, links, numbers),
  `scripts/check_anchors.py` (section links after build), then `mkdocs build --strict`.
- **Native review:** Erik Haversten at Teletec settles the "Open questions" in the style
  guide and proofreads the pilot pages before the language goes public.

## What worked (2026-11-27/28, all 69 pages in two days)

- **Families, model page first.** Translate one page of a family (GET, G16, E16, SP3, FireCom,
  GATOR, the DSC quick setup), check it, then have the siblings reuse its Swedish for identical
  English. GT+ took ~75 % from GET; CG17 ~45 % from SP3. Siblings read the same and cost less.
- **Up to ~8 Sonnet translators in parallel** in one worktree, each owning its own files; the
  supervisor alone edits shared files (glossary, mkdocs.yml, brief) and commits.
- **Translation finds English errors.** Translators compare text with screenshots and section
  numbers; they fix the Swedish to match the screen and report. Real errors were fixed in English
  in the same PR; the rest are in `source-issues.md`.
- **After each batch:** `build_sv_nav.py --write`, build, `switch_en_links.py <site> --write`,
  rebuild, `check_anchors.py`, `check_structure.py --all`, banned-term grep (kommunikator, zon,
  larma på, kontonummer).
- **When Erik answers:** change the glossary row first, then replace across `docs/sv` with a script,
  then rerun the checks.

## Where the terminology comes from

Five Swedish installation and programming manuals Erik sent on 2026-11-12 (DSC
PowerSeries Neo guide by Teletec, PC1616/1864, Power 864/PC5020). They are third-party
copyrighted documents, so they stay in the private Workspace:
`Workspace/Accounts/Teletec — Nordics/Swedish manual samples/` (PDFs and extracted text).
Only the term list and style rules derived from them live here.

## Launched 2026-12-04

Erik answered the open terminology questions on 2026-12-04 (all our choices kept except
*grind* for the GATOR gate). Svenska is in the language menu and `/sv/` is open to search
engines. Erik said he would also read the pages; apply his comments as they come, glossary first.

## Images

Screenshots and diagrams are copied from English by `scripts/prepare_page.sh`. The
TrikdisConfig and Protegus interfaces have no Swedish, so English screenshots are what a
Swedish installer sees. Diagrams with English captions may get Swedish versions later.
