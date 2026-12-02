# French manuals (docs/fr)

Started 2026-11-29, the same way as Swedish (`../swedish/README.md`, "What worked"). Status per
page: `progress.md`.

## How it works

- **Translators:** Claude Sonnet subagents, one page each, following `TRANSLATION-BRIEF.md`,
  `glossary-fr.md` and `style-guide-fr.md`. Families with a model page first; siblings reuse it.
- **Supervisor:** the Opus session runs the checks, reads each page, keeps the glossary
  consistent, decides term questions and alone edits shared files and commits.
- **Checks:** `scripts/check_structure.py`, `scripts/check_anchors.py <site> fr`, then
  `mkdocs build --strict`. After each batch: `build_fr_nav.py --write`, build,
  `switch_en_links.py <site> --write`, rebuild, checks, and a grep for banned terms
  (panneau de contrôle, communicateur, terminaux, centrale de télésurveillance, délai d'entrée).
- **Native review:** a French-speaking installer or partner settles the open questions in the
  style guide before the language goes public. Not chosen yet.

## Where the terminology comes from

- **Protegus app French** (`protegus-strings/`): every EN–FR string pair the app uses, pulled
  from the public translation API (`/v3/api/translations?language=fr&config=<type>`). Refresh with
  the same call when the app changes. The app is what a French installer sees, so its words win
  for app features.
- **Our 2023 French GET manual** (`Workspace/Products/Manual-language-references/fr/`, with text).
- **France-market installer manuals** read online (Vanderbilt SPC, Honeywell Galaxy, Risco, Ajax,
  Daitem). Only the derived terms are here; DSC and Paradox French is Canadian and only shows what
  to avoid.

## French is hidden until reviewed

Reachable by URL (`/fr/...`), but hidden from the language menu (rule at the end of
`docs/stylesheets/base.user.v2.css`) and disallowed in `docs/robots.txt`. **Launch** = remove both
and check the language switch from an English page with no French twin.
