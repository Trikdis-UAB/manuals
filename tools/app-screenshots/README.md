# Protegus app screenshots

Takes screenshots of the Protegus app's device-configurator screens for the manuals' "Protegus app"
tabs, without a live device or a real account.

How to add a product, the traps and the hand-off are in `skill/SKILL.md`, which is also the
`protegus-app-screenshots` skill for Claude Code. On the TRIKDIS documentation Mac,
`~/.claude/skills/protegus-app-screenshots` links to that folder in the main checkout; on any other
computer, see "Running it on your own computer" below.

It opens the **released** web app (`https://web.protegus.app`, the EU production front-end customers
use) in headless Chrome and answers every API call itself with sample data: a signed-in installer,
one system and that system's configuration. So the screenshots show exactly the version customers
have, filled with invented values.

With `--app beta` it opens the beta front-end (`https://beta2.protegus.app`) instead, under the same
guard. Beta images go to `out/beta/` with their own manifest, which says on every record that they come
from the beta front-end. Used for SP5, whose manual follows the beta (Andrius, 2026-10-19).

## Running it on your own computer

Anyone can run it: Windows, macOS or Linux. You need **Node.js 18 or newer** (the current LTS is
fine), **Google Chrome** installed as usual (the tool drives it; nothing else is downloaded), and
**git**. No Protegus account, device or password is needed or used.

```bash
git clone https://github.com/Trikdis-UAB/manuals.git
cd manuals/tools/app-screenshots
npm ci                                  # installs Playwright, the library that drives Chrome
node guard-selftest.mjs                 # must end with "all guard checks passed"
node fetch-public.mjs en                # the app's public labels and reference lists (also fetched on first capture)
node capture.mjs --model GET --lang en --layout phone --screen panel-tlf   # one screen, to try it
node capture.mjs --model GET --flow protegus --lang en --layout phone      # the Protegus app manual's user screens
```

The same commands work in PowerShell on Windows. Images go to `out/en/` and each one has a record in
`out/manifest.json`. The options are in the next section. `out/` and the fetched data stay on your
computer, because git ignores them.

- **Existing screens** need nothing more: every screen in `screens/*.json` can be captured as is, in any
  language the app has (`--lang en,lt,es,ru`).
- **Keep the computer awake** during a long run. If it sleeps, every screen after that fails with a
  network error. Rerun just the failed ones with `--screen`, and the manifest merges them. On a Mac,
  `caffeinate -i node capture.mjs …` stops idle sleep, but not a closed lid on battery.
- **Pictures for one manual page come from one computer.** Text can be drawn a pixel differently on
  another operating system, so recapture a page's whole set rather than mixing.
- **With Claude Code:** open the clone and ask Claude to read this README and `skill/SKILL.md` first.
  To have the skill load by itself, copy the `skill` folder to `~/.claude/skills/protegus-app-screenshots`
  (on Windows `%USERPROFILE%\.claude\skills\protegus-app-screenshots`), and copy it again after a
  `git pull`. On macOS or Linux, a link (`ln -s`) avoids the re-copy. The skill's TRIKDIS-Mac steps
  (worktree script, internal paths, Joy's email) are marked as such: skip them.
- **New screens or products** need to know when the app shows each field. The front-end source and the
  API reference are TRIKDIS-internal. Without them, use the released app's own JavaScript, which is
  public (`web.protegus.app`: `main-*.js`, the `chunk-*.js` files it names and the ones those name;
  download and search them). The steps are in `skill/SKILL.md`, "Adding a product or a screen".
- **Improvements come back as a pull request** to `Trikdis-UAB/manuals`, from a branch of your own.
  Run `node guard-selftest.mjs` after any change to the guard. The repo is public, so sample data stays
  invented: no real names, systems, addresses or customer text in fixtures, screens or commit messages.
  Never log in with real credentials or point the tool at real data (see Safety).

## Run

```bash
cd tools/app-screenshots
npm ci                      # Playwright only; it drives the installed Google Chrome, no browser download
node capture.mjs --model GET --lang en --layout phone,desktop     # all screens in screens/g16.json
node capture.mjs --model GET --lang en --layout phone --screen panel-tlf,events
node capture.mjs --model SP5 --lang en --layout phone,desktop     # all screens in screens/sp5.json
```

Besides configurator screens, the tool walks the **add-new-system wizard** (systems list → "+" →
Unique ID → Add new system → "The system is not controlled remotely" → Add new area → Areas →
dashboard) for a GET-family communicator, plus the phone apps' "Scan QR code" first page:

```bash
node capture.mjs --model GET --flow new-system --lang en,lt,es,ru --layout phone
```

The **Protegus app manual** flow uses the app as a user does: the home screen with two areas, an area,
the keypad, the "Bypass failed zones" dialog, Forget PIN, the zone status list, log-in and register, outputs,
Settings, and Settings → Users with one user's permissions (walk `users`; a `protegus_users` entry's `grants`
become its own permissions: a list of areas with every action, or `{ area: [actions] }` for exact rights). A shot
with `"footer": "app-footer"` makes the window taller until the page ends above the fixed Cancel/Save bar, which
otherwise covers the last rows. The walk `general-user` shows the home screen, Edit home screen, the side menu,
the event list, Hide/Show events and Notifications as an ordinary user who owns the system: `"account":
"general-user"` signs in with the server's built-in General user rule (`generalUserRule` in `lib/sample.mjs`)
instead of the sample installer, and the user's `protegus_users` entry carries the built-in System owner rule as
`grants`. A General user's systems come from `GET /systems`; `otherSystems` adds more to it (patches on the plain
sample system), so the side menu shows its system list. Its events are written short, with `at: [daysAgo, "hh:mm"]`, and get the full
shape and a time relative to today (`fullEvent` in `lib/sample.mjs`). `"cacheReactions": true` starts with the
event-type icons saved, as a returning user's app has them; without it, events that load before the app fetches
the list are drawn with no icon. The sample is a GET
that controls a Paradox SP panel directly (`sampleAreaSystem` in `lib/sample.mjs`). The screens do not
depend on the device, so the files are named `protegus-<screen>-phone.png`:

```bash
node capture.mjs --model GET --flow protegus --lang en --layout phone
```

For another language, `sampleTexts` in `screens/protegus.json` gives the sample's names (areas, zones, outputs,
people, event titles) in that language; without an entry they stay in English. Lithuanian is filled in. The
server writes the event titles in the user's language, and our wording has not been compared with a real account.

Four configurators are covered, each with its own screen list and sample configuration:

| Configurator | Models | Screens | Sample configuration |
|---|---|---|---|
| g16 (the older one) | GET, GT, GT+, G16, G16T, E16, E16T | `screens/g16.json` | `fixtures/config/g16-family.json` |
| the newer configurator | SP5 | `screens/sp5.json` | `fixtures/config/sp5.json`, generated by `node fixtures/config/sp5.build.mjs` (edit the `.mjs`) |
| sp3 (FLEXi SP3, its own) | SP3 | `screens/sp3.json` | `fixtures/config/sp3.json`, generated by `node fixtures/config/sp3.build.mjs`. Built from the configurator's code, not a real panel's read; values follow the manual's TrikdisConfig screenshots (SP3_1E74, firmware 1.23) |
| the newer configurator | VH (VideoHub) | `screens/vh.json`; user screens `screens/vh-user.json` | `fixtures/config/vh.json`; camera pictures `fixtures/media/` |

VideoHub has a second screen list for the screens an installer and an operator use outside Advanced
settings: the system's home screen with camera buttons, the camera list and camera page, the Video
events page and an event's Details, Snapshot and Preview tabs:

```bash
node capture.mjs --model VH --lang en --layout phone,desktop                  # configurator: vh-<screen>-<layout>.png
node capture.mjs --model VH --flow vh-user --lang en --layout phone,desktop   # user screens: vh-<shot>-<layout>.png
```

The camera pictures are **real frames from TRIKDIS's own demo cameras** ("Backyard" and "Street" at the
office), with licence plates blurred; publishing them was approved by Andrius on 2026-11-27.
`dev/vh-media.sh` made them from the original frames, which are not in the repo; never commit an
unblurred original. Preview and Video tabs show stills of those frames, not real clips. If
`fixtures/media/` is empty, the guard answers every camera picture with a plain grey placeholder.

Output goes to `out/<lang>/` and `out/manifest.json` (one record per image: screen, app path, file,
model, language, layout, viewport, the front-end build it came from). Re-running replaces the matching
records and leaves the rest.

| Option | Default | Meaning |
|---|---|---|
| `--model` | `GET` | `GET`, `GT`, `GT+`, `G16`, `G16T`, `E16`, `E16T` (g16 configurator), `SP5` (newer configurator) or `SP3` |
| `--lang` | `en` | comma-separated; any language the app has (`en,lt,es,ru`) |
| `--layout` | `desktop,phone` | desktop is 1440×900 @2x, phone is 390×844 @3x |
| `--screen` | all in the model's screen list | comma-separated screen ids |
| `--fw`, `--revision` | per model in `lib/sample.mjs` | firmware and hardware revision the sample device reports. They change which fields the app shows. GET defaults to 1.35 / `x1x1` (both confirmed), SP5 to 1.00 (firmware confirmed, revision not); the other models are placeholders, and the run says so. The manifest records `firmwareConfirmed` and `revisionConfirmed` |
| `--out` | `out` (`out/beta` with `--app beta`) | output folder |
| `--theme` | `released` with `--app beta` | the beta build in the released app's colours (blue, pink), or `own` for the beta's skin (indigo, orange). Only the theme's colour values change (`lib/frontends.mjs`); pages with the same text in both front-ends came out pixel-identical to the released app. The β logo in the desktop top bar stays: use the `-desktop-content` images |
| `--text` | off | also save each page's visible text and field values as `<image>.txt` (top bar and menu left out, passwords never read). For comparing front-ends or releases screen by screen, where the images differ in theme alone, and for writing alt text |
| `--app` | `released` | `beta` photographs beta2.protegus.app, with its label packs and, where one exists, a sample configuration shaped as the beta reads it (`fixtures/config/<name>-beta.json`) |

Each g16 desktop capture gives two files: the whole window (`…-desktop.png`) and just the configurator
column (`…-desktop-panel.png`). The newer configurator fills the window, so it gives the window and the
same page cut below the app's top bar (`…-desktop-content.png`, no logo, region or account name). The phone layout is what the native apps show, since they wrap the same
web app; phone images are cut 24 px below the last card, so short pages don't carry empty grey. If a
page is longer than one phone screen, the phone screen is made taller so the whole page renders, and
the manifest says `tallerThanPhoneScreen`. Desktop pages of the newer configurator grow the same way
(`tallerThanWindow`); g16 desktop masters keep the plain window.

A screen whose fields depend on the hardware revision (`revisions` in the screen list) is captured once
per revision, with the revision in the file name: `get-systemoptions-general-x1x1-phone.png` and
`…-x1x0-phone.png`. File names are `<model>-<screen>[-<revision>]-<layout>.png`.

The label packs are fetched from the public translations endpoint on first use and cached in
`fixtures/translations/` (not committed). Run `node fetch-public.mjs en lt es ru` before a batch to pick
up label changes. The beta's packs go to `fixtures/translations-beta/` (`node fetch-public.mjs en --app
beta`). Since November 2026 the beta front-end talks to the EU server, so its packs are the EU server's.
Until then it had its own server (`api.beta2.protegus.app`, the P2B North America region, gone by
2026-11-25), and the packs were the EU pack plus only the keys that server had and the EU one lacked,
because its own wording named its region ("Via Protegus2 North America cloud", "Protegus 2B
reporting"). `fetch-public.mjs` still merges that way if `labelsApi` ever points elsewhere again, and
the pack records what was added (`_merged`).

Each capture starts a fresh browser and walks the app from the start, about 12 seconds per screen and
layout. Two runs give pixel-identical images.

## Safety

The guard in `lib/guard.mjs` is the only thing between this tool and production. It:

- answers **every** `/v3/api/*` request locally, whatever the method and whatever host it is addressed
  to. Nothing under `/v3/api` reaches any server, so the fake token can never cause a server-side effect
  and no real account data can come back. That includes the translations call: it is served from the
  saved public copy. The beta sends its calls through a region router
  (`region-router.trikdis.workers.dev`) and some straight to the region's host; both are answered
  locally, and so is the CORS preflight a cross-origin call needs.
- fetches the front-end itself (HTML, JS, CSS, images, fonts) live, **GET only**, from its own host
  (`lib/frontends.mjs`; the beta also loads icons from web.protegus.app).
- answers the operator list the SP5 SIM card reads from `mcc-mnc.com` locally, with one sample entry.
- answers camera pictures (snapshots, previews, clips) on the made-up host `media.example.com` from
  `fixtures/media/`, GET only; a missing file gets a placeholder. No real media host is ever contacted.
- refuses everything else: analytics (`/ingest/`), error reporting (GlitchTip), the realtime socket,
  every other host and every non-GET request. Google Sign-In gets a local no-op script, because the app
  waits for it to load before it opens a system.

`node guard-selftest.mjs` is the positive control, run once per front-end: from inside a guarded page it
tries an API `DELETE`, configuration writes to the app host, the region router, the beta server and a
host that cannot resolve (an answer from there proves neither the call nor its preflight left the
machine), a POST to the app host, an analytics call, another host and a WebSocket, and fails if any
gets through or anything but the front-end's own files was fetched live. Run it after changing the guard. Each capture also prints
what was answered locally, fetched live and refused. Never log in with real
credentials and never point the mocks at real data. `fetch-public.mjs` calls only auth-free read
endpoints (translations, regions, languages, timezones, output icons, event types) and sends no token.

All sample values are in `lib/sample.mjs`, `lib/mocks-configurators.mjs` and `fixtures/config/`. They
are invented and recognisable: IMEI `123456789012345`, "Sample system", "Sample Installer",
`@example.com` addresses, and phone numbers from `+44 7700 900xxx`, the UK range reserved for fiction.

## What the app asks for, and what answers it

| Call | Answer |
|---|---|
| `POST /translations` (app pack and the g16 pack) | saved public copy |
| `GET /regions`, `/languages`, `/timezones`, `POST /get-pgm-icon-paths`, `POST /get-reactions` | saved public copy |
| `GET /me` | sample installer (role 3, no company) |
| `GET /systems-with-devices` | one row: the sample system |
| `POST /get-system` | the sample system |
| `GET /dashboard/widget-data` | empty |
| `GET /config/info` | sample device info: model, firmware, serial |
| `POST /config/read` | the model's sample configuration |
| `POST /error` | not sent; the message is reported as a run problem (`app error …`), since it usually means the sample is shaped differently from the server's answer |
| Wizard: `GET /online`, `POST /get-system-info-new`, `POST /get-system-status-new`, `POST /create-system`, `POST /area` | device online and not directly controlled; the created system and its area are kept for the session (`lib/mocks-configurators.mjs`) |
| Protegus flow: `GET /area-zones`, `POST /set-area-status` | the area's zones with the walk's `zoneStatus`; arming is not sent, and with the walk's `openZones` the made-up answer is the panel's refusal naming those zones (the manifest note says so) |
| VideoHub only: `POST /get-system-status-new`, `GET /camera/snapshot-for-configuration`, `GET /camera/snapshot`, `GET /visual-events`, `GET /event-visual-data`, `GET /request-visual-data`, `GET /firmware` | area status, a stored camera frame (`requesting_fresh: false`, so the app does not wait for the realtime channel), three detections of the capture day, the firmware list (`lib/mocks-configurators.mjs`, `lib/sample.mjs`) |
| SP5 only: `GET /system-lite`, `GET /config/get-connection-status`, `GET /config/get-device-status`, `POST /get-system-status-new`, `GET /config/users/read`, `POST /config/time/read` | sample system details, connection state, device and zone status, the user list and the panel clock (`lib/mocks-configurators.mjs`) |
| SP5 on the beta (from 2026-11): `GET /firmware`, `GET /mobile-networks` | only the firmware the sample runs, so the app says it is up to date; one sample mobile operator |

Anything else is answered with `success: false` and reported as `UNMOCKED` with a warning.

## How a capture walks the app

Boot at `/` as a returning user whose label pack is already cached, click "Sample system", open its
Advanced settings, press **Read**, then click the screen's menu labels (looked up in the label pack, so
it works in every language) and screenshot. The Advanced-settings warning page and the "Data we
collect" notice are skipped by setting the same local flags the app sets when you dismiss them.

The newer configurator (SP5) differs: on desktop it reads by itself and opens the Dashboard, with the
menu as a left sidebar; on a phone (the app switches below 1150 px) the menu page has the Read button.
The sample device is recorded as configured over the cloud, as the desktop flow records it, because
otherwise the pages take the USB path and never ask for live status.

The cached labels matter: on a browser's very first visit some configurator pages (SP5 Zones) build
their option lists before the labels arrive and show raw keys. A real first-time user sees the same.

## Adding a screen

Add an entry to `screens/g16.json` (its `_fields` line explains each field): an `id`, the translation
keys of the menu items to click (`menu`), the route it lands on (`route`; `""` for the root and for
submenu levels, which have no route of their own), `onlyModels` if the menu item is model-specific,
`revisions` if fields depend on the hardware revision, and `config` to patch the sample data for that
screen only. Fill in the matching branch of `fixtures/config/g16-family.json` if the page reads data
that is not there yet. The field shapes follow the app's USB parser
(`configurators/wired/g16-communication.service.ts` in the front-end source), which builds the same
object from the device's own memory.
Debug a new path with `node dev/step.mjs desktop '[{"text":"Sample system"}, …]'` (a screenshot after
each step) and `node dev/catch.mjs` (reports every exception, including ones the app swallows).

### Pop-ups and single cards

A screen with `steps` goes on after its page opens: click a row's link (`{"row": "Front door", "text":
"Edit"}`; rows are `div.table-row`), a tab or section (`"within": "section.overlay"`), a dropdown (its
`input`, then `{"css": "section.overlay .item", "hasText": "SP5 6 I/O"}`) or type into a field
(`{"fill": "<css>", "value": "…"}`); `capture.mjs` `runSteps` lists every form. `crop` cuts one element out
(a pop-up is `section.overlay > div.content`); the window is made taller first if the element scrolls,
and `isolate` paints only that element on a transparent background, so the pop-up's rounded corners do
not carry the dimmed page. `onlyApps` limits a screen to a front-end. The SP5 pop-ups (`popup-*` in
`screens/sp5.json`) click English texts, so they are captured in English only. A state that needs data
the sample lacks is set with `config`; an object with index keys patches single array items
(`{"automation": {"schedules": {"0": {"validity": true}}}}`), and `"_users": [{"queueNo": 2, …}]` changes
single users of the panel user list. `keepFocus` leaves the last field focused, for an open dropdown.
"Scan for new devices" finds one invented HEYI door/window sensor (`lib/mocks-configurators.mjs`).

## Known limits

- **Beta labels the label server does not have yet.** The beta front-end takes its labels from the EU
  server, and new screens can use keys that are not there yet; the app then prints the key itself
  ("configurators.settings.sections.scenes.disarmNote"). Each image is checked for this: the run warns
  (`label key(s) shown instead of text`) and the manifest records `rawLabelKeys`. Such an image is not
  for a manual until the labels are published.
- **SP3 sample not checked against a real panel.** `sp3.build.mjs` follows the app's SP3 configurator
  code (which lists it reads and how long they must be) and the manual's TrikdisConfig screenshots. Not
  confirmed: how many schedules and holidays a panel holds (16 each in the sample) and the users list
  (40, from the manual's "40 control codes"). One configuration read from a TRIKDIS test SP3 would settle
  them. Long lists (64 zones, 16 schedules) are cut after their first rows with a screen's `maxHeight`
  (CSS px); the manifest records `cutAfterCss`.
- **Protegus app manual screens (`--flow protegus`):** the panel's refusal to arm is made up in the
  browser, and the zone titles in the "Bypass failed zones" dialog are the sample's zone names (the
  server's exact title format is not known). That image is the bottom sheet and a strip above it
  (`sheet`): behind the dialog the Arm button shows moving dots while arming, and a capture with
  animations stopped draws it blank. A disarmed area that is ready to arm (status 7) lights no button
  on the area screen, as the app draws it. Garage's two events are at fixed times of the capture day,
  so the day title always reads "Today". The offline "Check device" page imitates the Android app
  (Wi-Fi setup options); a phone browser shows only Retry.
- **Device-stored option texts are partly inferred.** On GET/GT/GT+ the panel lists ("2. AUTO",
  "Dual Tone", "6. PARADOX SP+/MG+") and the CMS protocol names are strings stored on the device, not
  app labels, so they stay in English in every language, as on a real device. The device strings
  include their own "N. " numbering: the app strips up to ". " in its setup flow and tests for ". DSC".
  The samples use the texts TrikdisConfig shows for GET. The serial panel value codes, the wording of
  entries not shown in the manual, and the protocol queue numbers after TRK8 = 0 and DC-09 = 1/2 are
  inferred; none of them appears in a screenshot except the selected entry.
- **The device-info header shows "GET_x1x1".** The app shows the version string without its firmware
  part unless the device also sends a separate name (`dr`). Whether a real GET sends one is not known
  from the code; the sample sends none.
- **SP5 values from a real panel, and the rest:** firmware 1.00, revision 1E7LWB.0, bootloader 1.00 and
  the panel-event Contact ID codes come from a real SP5 test panel on the beta server (2026-10-19), so
  the sidebar title reads "SP5_1E7LWB.0" as on a real panel. Testers may have changed single event codes,
  and the System events record says so. Still inferred: keypad serial-number prefixes (52 = LCD, 51 = LED).
  The wireless devices are HEYI ones on the RF-S8 receiver, because SP5 does not support Maximum
  Security devices (firmware team, 2026-10-23); HEYI devices measure no temperature, so the sample has
  no wireless temperature sensor. SP5's Cameras page is VideoHub-only and is not captured.
- **VideoHub (VH):** firmware 1.04 is what every VideoHub on the beta server reported (2026-11-27); the
  released app has no High resolution recording retention field (firmware 1.05, beta only). How the
  device names itself in `config/info` is not known: the sample reports `VideoHub_0104`, which the app
  shows as "VideoHub", firmware 1.04, without a revision. Invented: the four area slots (a real hub's
  count is not known), the sample's network, CMS and camera settings, the 16-camera limit shown under
  the camera list ("2 of 16"; the server sends the account's limit), and the monitoring company the
  user screens' system belongs to (Sample Security). The company matters: the app blurs camera
  pictures and refuses live view to an installer whose system belongs to no company
  (`home-cameras.component.ts`, `visual-events.component.html`). The home screen's Sleep/Arm/Disarm/Stay
  buttons follow the capability list the real VideoHubs report. Opening Areas (Partitions) shows
  "Settings have been changed press Write" in the real app too: the page stores the area status inside
  the configuration it compares against. Event times are fixed to the frames' own times (07:51, 07:58,
  07:59 of the capture day), so the "… ago" next to them depends on when the capture runs. Live view
  (WebRTC) is not captured: it needs a real stream, and the guard has no answer for `POST /camera/live`
  and refuses every realtime connection.
- **SP5 Automation (beta only):** `sp5-beta.json` has three schedules, three holidays and five scenes,
  and the Cleaning staff group uses the Cleaning schedule (built in `sp5.build.mjs`, `automation()`). The
  menu shows Automation only when the configuration has an `automation` block, so every beta desktop
  image has it in the sidebar. Unused slots keep the factory defaults exactly, or the lists count them as
  in use. Scenes act only on outputs defined as Remote control: the panel cannot drive a siren or a
  thermostat output from a scene (firmware team, 2026-10-28). The sample has no overnight schedule.
  A scene with ANY runs on any one condition, momentary ones included ("Gate by tag or SMS"); never give
  a sample scene ALL with two momentary conditions (an RFID tag and an SMS, say), which will most likely
  never run (Alvaras, 2026-10-28). An output action's mode is 1 for Turn ON and 0 for Turn OFF; the app
  had them the other way round until Protegus_v3 9e09e794 (2026-11-05), so images taken before that
  build with the old sample would read Turn OFF.
- **SP5 SIM source (eSIM / uSIM)** is offered only when the panel reports eSIM support. The sample does
  not, because no real panel's report has been seen, so the Connection page has no SIM source choice.
- **The beta server returns a newer SP5 shape** (`io9To2wire`/`io10To2wire`, `wirelessSupervisionTime`,
  `needCodeInKeypad` per output, `enableEncryption`/`isHexMode` per CMS channel, no output zone control or
  thermostat hysteresis, live status inside the configuration). `sp5.json` keeps the released shape for
  `--app released`; `sp5-beta.json`, built by the same script, has the beta shape for `--app beta`.
  Both were checked key by key against a real SP5 read from the beta server (2026-10-19). Fields added
  since then come from the beta source: `timeUpdatePeriod` (Periodic time update, 2026-10-26).
- **The wizard's "Scan QR code" page is the phone apps' view.** The QR button exists only in the native
  apps, which wrap this web app; the tool imitates the Android app's bridge to show it. It was not
  photographed on a real phone, and the manifest says so.
- **App texts not translated in the released packs:** the Russian app is in English, and Spanish lacks
  "Assigned Output". The screenshots show what users of those languages see.
- **Live-only screens are not captured:** the read and write progress ("Reading… n%", "Writing… n%",
  progress bar) and the write result, which the app drives from its realtime channel. The manifest lists
  them under `liveOnly`.
- The front-end source used to learn the data shapes and routes is the beta line. The screenshots
  themselves come from the build named in the manifest (`appBuild`, `frontend`).
