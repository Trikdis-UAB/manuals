# TRIKDIS Documentation

This repository hosts the TRIKDIS product documentation and manuals, built with MkDocs Material and published to Netlify at https://docs.trikdis.com.

## Critical Configuration
- Keep GitHub-style alerts enabled: `markdown_callouts` in `mkdocs.yml` and `markdown-callouts>=0.3.0` in `requirements.txt` (see `GITHUB_ALERTS_CONFIG.md`).
- Heading numbering uses `mkdocs-add-number-plugin` with `order: 2`.
- Conversion filters normalize lists, tables, and callouts—avoid manual tweaks that fight the pipeline.

## Quick Start (Local)
```bash
cd manuals
python3 -m pip install -r requirements.txt
python3 -m mkdocs serve
```
For the shared preview port we often reuse `mkdocs serve -a 127.0.0.1:8892` (see below for a restart helper).

To verify the production-style search index locally:
```bash
.venv/bin/mkdocs build --strict
node Scripts/check_pagefind_smoke.mjs --site site
node Scripts/check_query_expansion.mjs --site site
python3 Scripts/check_search_scopes.py --site site
```
`mkdocs_hooks.py` now auto-runs Pagefind at the end of each build/serve cycle and writes it to the active `site_dir` (including MkDocs temp dirs used by `mkdocs serve`). If you need to disable that behavior temporarily, use `MKDOCS_PAGEFIND_AUTOINDEX=0`.

For CI parity or manual reindexing, you can still run:
```bash
npx -y pagefind --site site
```

For a production-equivalent local build, including generated manual PDFs:
```bash
TRIKDOCS_INSTALL_DEPS=1 CONTEXT=production Scripts/build_docs.sh
```
After the first dependency install, faster reruns can use:
```bash
CONTEXT=production Scripts/build_docs.sh
```
To exercise the support chat locally with another Chatwoot inbox:
```bash
TRIKDOCS_CHATWOOT_WEBSITE_TOKEN=<inbox website token> npm run build:docs
```

For browser-level modal behavior checks (manual scope + immediate language fallback UI and no Lunr runtime request), run:
```bash
npm install
PAGEFIND_BASE_URL=http://127.0.0.1:8000 npm run test:search-ui
```
This expects a running docs server. For a one-shot serve + UI verification flow:
```bash
npm install
Scripts/check_pagefind_serve.sh 8011
```
For the support chat preview gate, click-to-load and launcher checks (set `PLAYWRIGHT_CHANNEL=chrome` to use the installed Chrome instead of Playwright's own browser):
```bash
npm run build:docs
Scripts/check_support_chat_site.sh 8013
```
For the real chat window before a merge (the local build served as docs.trikdis.com to a test browser; it opens the chat in each language and from each kind of button, never sends):
```bash
node Scripts/check_support_chat_real.cjs
```

### SP3 S8/S9 guide localizations

The English S8/S9 wireless-sensor guide is the structural source for its Lithuanian, Spanish, and Russian copies. After changing the guide or its screenshots, synchronize and verify the localized copies before building the site:

```bash
python3 Scripts/sync_sp3_s8_assets.py
python3 Scripts/check_sp3_s8_translations.py
python3 Scripts/compare_manuals.py \
  --base docs/en/control-panels/sp3/add-s8-sensors.md \
  --targets docs/lt/control-panels/sp3/add-s8-sensors.md \
            docs/es/control-panels/sp3/add-s8-sensors.md \
            docs/ru/control-panels/sp3/add-s8-sensors.md
```

## Repository Layout
```
mkdocs.yml                 # MkDocs configuration (theme, navigation, build settings)
docs/
  index.md                 # Landing page content
  manual/                  # Generated manuals live here (one folder per manual)
    index.md               # Manual content in Markdown (images in the same folder)
    image*.webp            # Referenced illustrations (relative links e.g. ./image1.webp)
  stylesheets/base.user.css# Shared styling used by MkDocs and Typora
```
All Markdown files live under `docs/`. MkDocs treats that directory as the site root when building.

## Conversion Pipeline
Manuals originate from DOCX files and are converted with the companion project `knowledgebase-conversion-pipeline`. The conversion scripts handle:
- extracting text/images into `docs/manuals/<manual-name>/`
- normalising headings and callouts
- ensuring image links use safe relative paths such as `./image1.webp`

Typical flow for a new or updated manual:
1. From the pipeline project run `./convert-single.sh "docx manuals/<file>.docx"`.
2. Copy the generated folder to this repo: `cp -r <pipeline>/docs/<manual-name> docs/`
3. Run `python3 update_navigation.py && python3 generate_homepage.py` (or let GitHub Actions do it)
4. Commit and push

## Preview Locally
Run MkDocs in dev mode to inspect changes before pushing:
```bash
cd projects/trikdis-docs/manuals
pipx run --spec mkdocs-material mkdocs serve --dev-addr 127.0.0.1:8000
```
The command installs MkDocs Material (via `pipx`) if necessary and serves the site at `http://127.0.0.1:8000`. Stop with `Ctrl+C`.

### Quick restart on the shared preview port (127.0.0.1:8892)
We often reuse `mkdocs serve -a 127.0.0.1:8892` during multi-manual QA. The process sometimes leaves a background child bound to the port after you stop the parent, so a fresh `mkdocs serve` fails with `OSError: [Errno 48] Address already in use`.
```bash
# Kill any stale preview instances first (fast, idempotent)
pkill -f 'mkdocs serve -a 127.0.0.1:8892' || true

# Relaunch in the background so the shell is free immediately
cd /Users/local/projects/trikdis-docs/manuals
nohup mkdocs serve -a 127.0.0.1:8892 >/tmp/mkdocs-serve.log 2>&1 &

# Confirm the listener (optional)
lsof -nP -i tcp:8892
```
With this sequence the old process is removed instantly and the new server starts within a second or two. Logs stream to `/tmp/mkdocs-serve.log` for inspection.

## Publishing Pipeline
Production publishing is handled by Netlify:
1. Push or merge into the production branch connected to Netlify.
2. Netlify runs `Scripts/build_docs.sh` with production context.
3. The build script generates `site/`, runs Pagefind once, generates sibling PDF files with descriptive slugs for eligible Markdown manuals, validates the outputs, and publishes the static site.

`netlify.toml` is the source of truth for deploy context defaults:
- production builds enable `TRIKDOCS_PDF_DOWNLOADS=1`
- preview/dev builds keep `TRIKDOCS_PDF_DOWNLOADS=0`
- all Netlify builds disable MkDocs' automatic Pagefind hook and run Pagefind explicitly once inside `Scripts/build_docs.sh`
- production responses explicitly use `Cache-Control: public,max-age=0,must-revalidate` via `netlify.toml`

The legacy GitHub Actions workflow at `.github/workflows/deploy.yml` remains manual-only and is not part of the normal production publish path.

## Automatic Navigation & Homepage
Both the navigation (`mkdocs.yml`) and homepage (`docs/index.md`) are automatically generated from the `docs/` directory structure.

### How It Works
1. **Scan docs/**: `update_navigation.py` finds all folders with `index.md` files
2. **Update nav**: Updates `mkdocs.yml` with discovered manuals
3. **Generate homepage**: `generate_homepage.py` creates homepage from nav structure

### Manual Updates
After adding a new manual to `docs/`:
```bash
python3 update_navigation.py    # Scan docs/ and update mkdocs.yml
python3 generate_homepage.py    # Generate homepage from nav
```
### Automatic Updates
During deployment builds:
1. Navigation is auto-updated from `docs/` structure
2. Homepage is auto-generated from navigation
3. Site is built and deployed

**You don't need to manually edit `mkdocs.yml` or `docs/index.md`!**

### Category Detection
Manuals are categorized by folder name:
- `alarm-communicators/` → Alarm Communicators
- `control-panels/` → Control Panels
- `controllers/` → Controllers
- etc.

If no category keyword is found in the folder name, it defaults to "Alarm Communicators".

## Updating Styling
- Adjust shared styling in `docs/stylesheets/base.user.css`. Typora is symlinked to the same file, so changes affect both the local Markdown editor and the published site.

## Search Behavior
- Search modal UI stays Material-based, but search execution is handled by Pagefind in `docs/javascripts/pagefind-modal-search.js`.
- Pagefind indexing is triggered automatically in `mkdocs_hooks.py` (`on_post_build`) for both `mkdocs build` and `mkdocs serve`.
- Every page declares its own language in `<html lang>` (`mkdocs_hooks.py`; pages outside the language folders keep `en`). Pagefind builds one index per language from it, with that language's word endings, and opens the index of the page's language. Instant navigation changes neither, so `language-ui.js` updates `<html lang>` and `pagefind-modal-search.js` restarts Pagefind when the language changes.
- Synonym/query expansion dictionary is maintained in `docs/javascripts/search-synonyms.json`.
- Runtime scopes are injected into each language page by `mkdocs_hooks.py`:
  - `lang`
  - `manual`
  - `subcategory`
- Synonym expansion is enabled by default in `mkdocs.yml` (`extra.search_synonyms_enabled: true`).
- Optional runtime override for QA/debug: append `?search_synonyms=0` to disable for the current page.
- Search fallback flow:
  1. Current manual scope
  2. If empty, immediately show whole-language results in the same modal section (with divider + title)
- Each result card includes an origin breadcrumb (for example `Communicators > Cellular > GT`) derived from scoped path metadata/URL.
- Balanced expansion flow (when enabled):
  1. Exact query first
  2. Phrase synonym variants always run within the same scope
  3. Token synonym variants run only when exact coverage is low (fewer than 3 unique result pages)
  4. Expansion hint is shown only when synonym variants contributed to displayed results
- The MkDocs `search` plugin remains enabled temporarily for theme compatibility; runtime search results are sourced from Pagefind.

Production builds disable the hook-based auto-indexer with `MKDOCS_PAGEFIND_AUTOINDEX=0` and run `pagefind` explicitly once in `Scripts/build_docs.sh`, after `mkdocs build` and before PDF generation.

## Support Chat (Chatwoot, with Joy)
- The chat is our own Chatwoot at `https://chat.trikdis.com`, where Joy (TRIKDIS's AI assistant) answers from the published manuals and hands chats to engineers. It replaced respond.io's Website Chat in October 2026 (respond.io lapsed on 2026-10-05). How Joy is connected: `joy-support/docs/CHATWOOT.md`. The config is injected at build time from `mkdocs_hooks.py` into each page and read by `docs/javascripts/support-chat.js`.
- **Nothing from the chat provider loads until a visitor clicks a chat button.** The widget stores a visitor id as soon as it loads, so loading it on every page view would need cookie consent. After a visitor has opened the chat once, later page loads restore the widget so the conversation stays reachable.
- The ways in (2026-11-29), all in the page's language and each saying before the click that Joy is an AI assistant: the corner button (Joy's face and what to ask about); on the en/lt/es/ru home pages, an invitation with three real example questions (an empty slot from `generate_homepage.py`, filled by the script only where the chat is on); on the FLEXi SP3, G16 and G17F pages, a button under the wiring chapter and the LED section (`ASK_PRODUCTS` in the script), which also tells Joy the section; and the teaser. The chat's first screen gets localized texts from the script (`chatwootSettings` welcome and availability), not from the inbox settings.
- A click shows "Opening the chat…" at once on the button that was clicked. If the widget doesn't announce itself ready within 12 s (or its script fails), the visitor gets the corner button back and a line with support@trikdis.lt, under the button they clicked (or by the corner button). A widget that comes later still takes over, and a second click doesn't restart one still loading. The cookieless analytics count each step (`NOTES/browser-storage.md`).
- Default rollout behavior:
  - only boot on the hosts in `TRIKDOCS_CHAT_HOSTS` (default: the `site_url` host, `docs.trikdis.com`)
  - preview-only gate enabled by default, except in production: `netlify.toml` sets `TRIKDOCS_CHAT_PREVIEW_ONLY = "0"` there, so every docs.trikdis.com visitor sees the chat
  - session gate query parameter: `?chat_preview=1`
  - clear the session gate with `?chat_preview=0`
- Build/deploy env vars:
  - `TRIKDOCS_CHATWOOT_BASE_URL` defaults to `https://chat.trikdis.com`; `TRIKDOCS_CHATWOOT_WEBSITE_TOKEN` to the docs-site inbox (public: every visitor's browser sends it)
  - `TRIKDOCS_CHAT_ENABLED` defaults to `1`
  - `TRIKDOCS_CHAT_PREVIEW_ONLY` defaults to `1`; set it to `0` to show the chat to every visitor
  - `TRIKDOCS_CHAT_PREVIEW_QUERY` defaults to `chat_preview`
  - `TRIKDOCS_CHAT_HOSTS` is a comma-separated host list
- The widget's look, greeting and allowed domains are set in Chatwoot (Settings → Inboxes → Docs site). Chatwoot only lets `docs.trikdis.com` frame the widget, so a local build or a Netlify preview (which adds its own address to the host list; open it with `?chat_preview=1`) shows our buttons and loads the SDK, but the chat window itself only opens on docs.trikdis.com (elsewhere the "didn't load" line appears after 12 s). `Scripts/check_support_chat_real.cjs` shows the real window before a merge.

## AI Readiness
- `docs/robots.txt` is published at the site root and points crawlers to `https://docs.trikdis.com/sitemap.xml`.
- `docs/llms.txt` is expected to publish at `https://docs.trikdis.com/llms.txt`.
- `Scripts/check_ai_readiness.mjs` runs inside `Scripts/build_docs.sh` and fails the build if either asset is missing or rendered incorrectly.

## Manual PDF Downloads
- Production builds emit `site/pdf-manifest.json` with `src_path`, `url`, and site-relative `output` for each eligible Markdown manual page.
- Eligible pages get a language-aware “Download PDF” button injected immediately after the article `h1`. The button links to a sibling PDF file with a descriptive slug and downloads it using a human-readable `TRIKDIS ... .pdf` filename.
- Quick-setup manuals also get a shared WebP product-image block injected immediately after the PDF button: single-product images for `E16` / `E16T`, and a compact `GT` / `GT+` / `GET` family strip for cellular quick-setup pages.
- PDF generation is handled by `Scripts/export_manual_pdfs.mjs`, which uses Playwright for the single-pass content export and `Scripts/stamp_manual_pdf.py` (`pikepdf`) to add the branded footer on all pages plus the running header from page 2 onward without reflowing the document.
- The stamped header/footer uses vendored `Noto Sans` font files under `Scripts/fonts/` so the running title renders correctly for `en`, `lt`, `es`, and `ru`.
- Any rendered `*/receivers/ipcom/**` route is excluded from v1 PDF generation.

## Reusable TRIKDIS Letterhead Template
- A reusable company-branded PDF stamper lives under [tools/trikdis-letterhead-template](/Users/andriaus/Projects/TRIKDIS/manuals/tools/trikdis-letterhead-template).
- Use it when another project already has a generated PDF and only needs the TRIKDIS header/footer letterhead treatment.
- The package includes its own README, fonts, and image assets, so it can be copied or referenced independently from the manuals pipeline.

## Troubleshooting
- **Images missing**: ensure links look like `![](./image3.webp)`; the conversion pipeline adds this automatically. MkDocs copies the files from `docs/manual/` into the published `manual/` folder.
- **New manual not visible**: verify it is referenced in `mkdocs.yml` and that the Netlify deploy succeeded.
- **Local build errors**: run `pipx run --spec mkdocs-material mkdocs build` to get strict error messages before pushing.
- **Manual PDF missing**: run `CONTEXT=production Scripts/build_docs.sh` and inspect `site/pdf-manifest.json`, `Scripts/check_manual_pdfs.py`, and `Scripts/check_manual_pdf_ui.spec.cjs` failures.

With this setup, any future manual update is simply a conversion + commit + push cycle. Netlify handles the production build and deploy automatically, while the legacy GitHub Pages workflow remains manual-only for exceptional fallback use.
