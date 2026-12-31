# Protegus app manual and FAQ: facts to confirm

Not published. Each Protegus app fact in the FAQ (`docs/en/faq/index.md`, `## Protegus app`) and
later the manual is listed here with its source, until the right person confirms it.
Igoris confirms app facts; Vytautas Petrovas confirms product and commercial facts
(`NOTES/agent-lessons/who-confirms-product-facts.md`). Questions go to them only through Andrius.

Answer from the source first and ask only what it can't settle: Igoris reviews the finished
entries, and gets a question only where the code and the API docs are silent or disagree.

Sources used (2026-10-29):
- Engineers' replies to customers in the Joy email eval (local only, cases named by id, no customer data here).
- Front-end source `Protegus_v3`, branch `master_eu_beta` at 3455abf0 (2026-10-27); the parts used were
  checked to be on `master_eu` (the released line) too.
- English app labels from the public translations endpoint, pack version 2610261621.
- API docs `protegus_internal_api` (describe the server's behaviour; the server source itself is not reachable).

## Status by FAQ entry

| Anchor | Claim | Source | Status |
|---|---|---|---|
| `protegus-installer-restrictions` | Advanced settings first tries the default administrator code 123456; if the device accepts it, access is full and the installer limits don't apply; they apply only with the installer code | Front-end: configurator read flow (default code, then the "Configuration access code" prompt). **Differs from the brief's wording** ("the owner gets full access whatever the installer restrictions", Vytautas e-06): it is the access code, not ownership, that gives full access | **Confirmed** by Igoris 2026-10-30 |
| `protegus-incorrect-keypad-code` | The panel rejected the code; a remembered code belongs to one account and one area; **Forget PIN** clears it; the next arm asks for the code | Vytautas (e-03); front-end area view and area service; API docs: arm/disarm (error text "Incorrect keypad code. Please try again.", `badPin`), forget-PIN | **Confirmed** by Igoris 2026-10-30 |
| `protegus-company-support-email` | **Help → Support ticket** about a company's system goes to that company's **Support e-mail** | Andrius (e-08); front-end: the ticket sends the account and the open system; API docs: help endpoint routes by the system's owning company | **Confirmed** by Igoris 2026-10-30 |
| ~~`protegus-white-screen`~~ | Removed 2026-10-30 | Igoris: the white-screen problem no longer happens; Aleksejus fixed it. The entry described a bug, so it isn't published | Closed |
| `protegus-company-tags` | Tag the systems and the installer; the installer's role needs View on **All systems** | Andrius (e-08). Server-side, and **the API docs disagree with each other**: tag list says a tagged user sees *only* systems sharing a tag; system-tag says a tag adds systems *on top of* what the user sees; system list says **All systems** shows every company system and an installer sees only tagged systems they installed. The app's own label for **All systems** also says "every system belonging to the company". Igoris answered (2026-10-30): "Montuotojas mato sistemas pagal žymes" (the installer sees systems by their tags), and approved the entry. The entry now adds "The installer then sees the systems that carry the tag." | **Confirmed** by Igoris 2026-10-30 |
| ~~`protegus-apporteq-end-of-life`~~ | Removed 2026-10-29: Andrius decided the Protegus manual and FAQ don't mention ApporteQ | | Closed |

## Questions (Lithuanian)

Drafted 2026-10-29 as a Gmail draft from joy@trikdis.lt, for Andrius to send: to Igoris
"Protegus programėlės DUK: klausimas ir įrašų patikra" (question 1 plus the five app entries
to review). The question on how the phone app loads was dropped: Andrius answered it. The draft to Vytautas (question 3) was dropped with the ApporteQ entry.
Record the answers here and move each entry's status to confirmed.

Sent 2026-10-29 19:23; Igoris replied 2026-10-30 08:53 (thread 1a18894f47b759a9): entries 2–5 OK, the white-screen problem fixed by Aleksejus, tags answered. The FAQ entries are done; the manual page sections still need his review.

Igoris (plus: peržiūrėti penkis DUK įrašus):

1. Žymės: montuotojas ir penkios sistemos turi tą pačią žymę. Ar jis mato tas sistemas, jei pats jų nesumontavo? Ir jei jo rolė turi „Visos sistemos“ peržiūrą, ar mato tik tas penkias, ar visas įmonės sistemas?


## Manual page `docs/en/protegus/index.md` (drafted 2026-10-29)

Sections 1 "Getting a system into the app" and 2 "Arming and disarming". Sources: front-end at
163fd1f2 (2026-10-29; on that day `origin/master_eu` and `origin/master_eu_beta` were the same
commit), the English label pack, and the API docs (set-area-status, area-pin, bypass-*,
cancel-alarm, user, transfer, activate, get-system-info-new, online, create-system). Screen labels
and messages are quoted from the labels or the API docs' "typical error text".

Not read from source, so Igoris must confirm (they are advice or wording, not code):

- Section 1: "If an installer set up your system, you don't add it again; ask to be invited or handed over."
- Expired invitation link: "Ask the owner to add you again."
- "System already exists": "Ask its owner to hand it over or invite you." Device of another company: "Contact that company."
- "Some data could not be read … PC Download code": "check the PC download code in the device settings."
- Step 4 is simplified to "Some communicators (GET, GT, GT+) offer Select the monitoring station". In code it is shown to a General user adding a G-family device, or to anyone with the device-setup-template right.
- The failure table's "What to do" column: "Try again; if it repeats, contact your installer" (panel refused) and "Try again, or disarm at the keypad" (disarm didn't take).
- "A bypassed zone does not cause an alarm."
- "Finish without transferring": the code shows it only when the system carries an installer access grant that hasn't been transferred yet. The page says only "in some cases". Igoris: when does an installer see it?

New questions (Lithuanian, for the next message to Igoris):

2. ~~„Device could not process request, it may have been malformed“ (centralė atmetė komandą) gauna daug naudotojų. Kodėl taip būna dažniausiai ir ką naudotojui daryti?~~

Moved to Aleksejus on 2026-11-30 (Andrius: Igoris can't answer it). Drafted from joy@ for Andrius to send, with the manual's current advice ("try again; if it repeats, contact your installer") to confirm. In the API docs it is set-area-status code 3: the panel rejected the command.

Withdrawn 2026-12-01. "Many users" was wrong: it came from the app's analytics category for failed arming, which covers almost every failure (device not answering, a wrong code at the second try, status not changed, the panel refusing) and doesn't record the message text. Aleksejus found no real case of this message. The manual keeps the row (the message exists in the API docs) with the general advice; Igoris checks the 3.6 "What to do" column anyway.

## Manual page: "Controlling outputs" (drafted 2026-11-28)

Sources: released front-end `origin/master_eu` at 634717bf (2026-11-17; the output screens are the same
in beta 5e0b73e5), the label pack of 2026-11-18, and the API docs (toggle-pgm, pgm). Not read from
source, so Igoris must confirm:

- "The icon shows the output's state as the device reports it, not whether the gate or door really
  moved." The device reports the output's state (toggle-pgm); the sentence about the gate is our inference.
- The failure table's "What to do" column: "Try again in a moment" (no answer) and "Ask the owner or
  installer to check your user in the device" (device refused).
- The GATOR safety confirmation is shortened to one sentence. In code it appears for output 5 with
  Advanced Gator Monitoring on and an input bypassed.

Bugs seen: listed in the private Workspace note `Products/Protegus-app-manual-private.md` (this repo is public).

## Manual page: "Getting started" (drafted 2026-11-28)

Sources: released front-end `origin/master_eu` 634717bf (login, register, reset, two-factor, biometric
screens; beta differs only in an offline programming mode and region-from-link), the label pack of
2026-11-18, and the API docs (auth/login, register, activate, password-reset-*, 2fa-*, biometric-login).
Not read from source, so Igoris must confirm:

- Settled 2026-11-28 from the live EU log-in page (web.protegus.app): it shows the Google button and
  the **Your region** choice on the email step.
- The advice column of the log-in table ("check the email and the region", "wait, then try again").

One log-in behaviour is deliberately left out of the public page, and the bugs seen are listed: both in
the private Workspace note `Products/Protegus-app-manual-private.md` (this repo is public).

## Bugs found while reading the code

Listed in the private Workspace note `Products/Protegus-app-manual-private.md` (this repo is public), for the developers. Not in this repo.

## Manual page: "Advanced settings" and the short setup guides (drafted 2026-11-30)

Sources: released front-end `origin/master_eu` 634717bf (advanced-settings component, system settings list,
configuration page, communication service read flow, device registry, side menu), the label pack of 2026-11-18,
and the GET, SP3 and VideoHub manuals' own Advanced settings steps (wording kept consistent with them).
Andrius asked for it after reading the draft: how to get to the configuration.

Read from source:
- Path: menu → Settings → Advanced settings (phone); the system's left menu (desktop). Shown when the device
  is supported, the user's permission in that system has Advanced settings View, and a company user's company
  is active.
- Proceed with Caution; Do not show this again is kept per user and system in that browser or phone.
- Related systems: "Main" / "Related (IMEI)" choice. Service Access code prompt (6 digits) when the cloud access
  code doesn't match.
- Read with the device's default administrator code (123456; VideoHub 12345678); on rejection the
  "Configuration access code" prompt. Write; Leave configuration? with Write and leave / Leave without saving.
- Device configuration in the phone menu: by Unique ID, Read; USB in a browser that supports it.

Not read from source, so Igoris must confirm:
- "If you don't see it, ask the system's owner or your installer." Who can give a user the Advanced settings
  permission is decided on the server (default roles are not in the front-end).
- The "What to do" column of the Advanced settings messages table.

Short setup guides: section 2.3 now links the existing quick-setup pages (GT, GT+, GET by panel; E16, E16T;
SP3 recommended order of installation; GATOR quick set up; GATOR LTE/WiFi with iO4R). Andrius asked whether
we point to them (2026-11-30). No quick-setup page exists for GATOR WiFi, G16, G16T, FireCom or G17F.

Screenshots added 2026-11-30 with `tools/app-screenshots` (`--flow protegus`, walks login, register, outputs; the
log-in walks run as the Android app so the web page's store buttons are hidden): log-in, register, choose
account, home with outputs, side menu, system settings list, output settings. Advanced settings reuses the GET
manual's two images. Not captured yet: the Configuration access code prompt (needs a sample answer that
rejects the default code), a user's "Allow to control outputs" switches, and the long-press Edit/Resize menu.

## Manual page: "Users and permissions" (drafted 2026-12-01)

Sources: released front-end `origin/master_eu` 634717bf (user list, edit user, owner privacy, delete system, the
system's capability checks), the label pack of 2026-11-18, and the API docs (`systems/user.md`: create, update and
delete a device user, who may change which switch; `systems/systems-delete.md`: owner deletes, others leave).
Screenshots: the new `users` walk in `tools/app-screenshots` (user list; edit user with one output so the page ends
above the Cancel/Save bar, using the new `footer` shot option).

Read from source:
- Menu → Users and Settings → Users open the same list: Owner, the device's users with their numbers, and on some
  devices Device administrators or (FLEXi) Supervisors. **+** adds a user; **Add user** saves.
- The four rights switches are disabled without a valid email. Nobody changes their own switches, the owner included;
  you can give only rights, areas and outputs you hold yourself (API: owners count as holding every area and output).
- With **Program panel code**, the app asks for the panel's **Master code**, and saving needs the system disarmed.
- **Delete** on a user deletes at once, without a confirmation.
- Owner privacy: tap your own name under Owner → Privacy settings (hide email, name, phone, for administrators and
  for users).
- A non-owner's **Delete system** asks "Are you sure you want to be removed from this system?" and removes only them.

Not read from source, so Igoris must confirm:
- "The owner has them all" for the four rights switches (the owner's default rights are set on the server).
- "Is device administrator / Is supervisor makes the user an administrator of the device itself; see the device's
  manual" (our wording).
- The "What to do" column of the messages table (6.7).

New question (Lithuanian, for the next message to Igoris):

3. Kai savininkas ištrina naudotoją iš sąrašo (**Delete**), ar tas žmogus nebemato sistemos savo programėlėje? Instrukcija kol kas to nesako.

Added 2026-12-02 to the review draft to Igoris (joy@, not sent yet), with the 6.3 and 6.7 checks above; Andrius asked to include section 6 in this review.

## Settled from source before sending the review (2026-12-02)

Andrius found the review email unclear and asked whether we could answer the questions ourselves. All but one
were settled, so the email now asks Igoris to read the page and asks one question.

- **Finish without transferring** (2.x): API docs `create-system` (an installer or company administrator who adds a
  system gets an installer-access record, `transferred: 0`; the app shows the button only then) and `transfer`
  (`transfer_to_nobody` leaves the system with its company and no owner). The page now says so.
- **The owner has all four rights** (6.3): the built-in "System owner" permission rule, read from the live server
  (`GET /permission-rule?id=5`): users view/create/edit/delete, events view, zone bypass, Advanced settings view and
  edit. The built-in "System User" rule (id 6) has none of the four except events view.
- **Who can switch on Advanced settings** (5.3): follows from the two rules above; the page now says to ask the
  owner and links 6.3.
- **Is device administrator** (6.3): API docs `user.md` (an administrator position on the device: GV numbers below 10,
  CG 1–8, FLEXi/SP5 a supervisor number). Reworded; what an administrator does on the device stays in each manual.
- **Two corrections found while checking:** the owner *can* change their own areas, outputs and device administrator
  setting (API `user.md`, app `user.component.ts`); only the four rights are locked for everyone. And on panels where
  the app writes codes (**Program panel code**), Delete removes the user from the panel only with that switch on and
  the Master code; otherwise the user stays in the panel (API `user.md`, delete notes).
- **4.1 icon**: the app knows only the output state the device reports; no check needed.
- **"What to do" columns** (1.2, 2.3.2, 3.6, 4.4, 5.4, 6.7): each follows from what the message means. Not asked
  one by one; Igoris reads the page as a whole.

The review draft to Igoris was replaced with the short version on 2026-12-02 (Andrius's yes; joy@, not sent yet).

Question 3 (does a deleted user lose the system in their app): answered by Andrius on 2026-12-02, "logiška": yes, they
no longer see it. Neither the front-end nor the API docs say it outright. Page 6.4 now says so, and the question was taken
out of the review email, which now only asks Igoris to read the page.

## Manual page: "Events and notifications" (drafted 2026-12-02)

Sources: released front-end `origin/master_eu` 634717bf (event list, home and area event blocks, Hide/Show events,
event view for video alarms, system notifications page and its event-type sliders, push and browser notifications,
the "Can see events" switch), the label pack of 2026-11-18, the API docs (`events/events.md`: about a month back,
newest first, area-limited users see only their areas' events; `systems/event-configuration.md`: Hide/Show events is
the caller's own display choice; `systems/notification-toggle*.md`: per user and per system, not per phone), and the
built-in permission rules read from the live server (owner and system user both have Notifications view and edit,
and Events view). Andrius asked for this section next (2026-12-02) and to send the review only when every section is
written. Screenshots: the new `events` walk in `tools/app-screenshots` (event list; Notifications).

Read from source:
- Events: home block (View more), menu → Events; grouped Today / Yesterday / date; times in the phone's time zone;
  scroll for older, pull to refresh, live updates; snapshot instead of icon; pin opens the map.
- Tapping: a video alarm opens Event view (Cropped, Snapshot, Preview, Video tabs as available); an alarm in a zone
  with a camera opens its live view; other events open nothing.
- Hide/Show events (⋮, General user accounts only): groups Alarms, Faults, Power, Status, Other; changes lists only,
  not notifications. Edit home screen → Events: Events to show 1–20, kept in that browser or phone.
- Notifications: Settings → Notifications; Allow notifications, Notifications with sound, Play alerts in DND mode, each
  needing the one above; per event type Notification disabled / Standard notification / Alerting notification; saved
  at once. Android warns when the phone blocks the app's notifications; App settings opens the phone's settings.
  In a browser, notifications come only while the page is open. A tapped notification opens the system.

Not claimed on the page (could not be settled from source): whether a user without "Can see events" still gets
push notifications, and how each phone treats "Play alerts in DND mode" beyond what the label says.

Bugs seen: added to the private Workspace note `Products/Protegus-app-manual-private.md` (this repo is public).

## Manual pages: home screen, system settings, codes, account and help, troubleshooting (drafted 2026-12-02)

Andrius asked to write every remaining section before the review goes out (2026-12-02, "Galim juk viską aprašyti ir
tada jiems siųsti"). Sources: released front-end `origin/master_eu` 634717bf (home and its blocks, the side menu,
Edit home screen, the Settings page and each item on it, profile, Help, the support ticket, installer assistance,
every code prompt), the label pack of 2026-11-18, the API docs (`systems/edit-home-configuration.md`,
`config/reread-start.md`, `systems/systems-delete.md`, `systems/installer-assistance.md`, `core/help.md`,
`auth/login.md`, `auth/login-2fa-verify.md`, `auth/activate.md`, `config/read.md`), and the built-in General user
and System owner rules read from the live server. Screenshots: the `general-user` walk (an ordinary account that owns
the sample system, rights = the built-in System owner rule; a second system for the side menu's list). The Edit home
screen image has its empty middle cut out by hand (see the walk's note).

Read from source and written:
- Home: an ordinary user lands in the last used system; Online/Offline opens Connection; Trouble line; blocks shown
  by capability and permission; pull to refresh ("Release to refresh."); systems switched in the side menu, a
  one-area system armed from its icon there.
- Edit home screen (⋮, ordinary accounts only): show/hide and order are saved with the account per system; Events to
  show and Compact view (VideoHub systems) only on that phone or browser; no reset; Confirm.
- Settings: what each item holds and who sees it (owner and installer edit; other users read-only, no sync, no fire
  reset); System information fields; areas (rename, linked areas, Control with Protegus2; direct-control panels can't
  add or delete); zones (areas, one camera, bypass button, delete without asking, hidden native zones come back via +);
  cameras (manual fields, paste a link, VideoHub detection); fire reset without confirmation; System out of sync?
  (re-read, 3-minute message); Delete system (owner: everyone, permanently; subscription question; others: leave).
- Codes: password, email verification (3 digits), two-factor (6 digits or a recovery code), keypad code, Master code,
  Service Access code (6 digits, 123456 by default), configuration access code, with each error text.
- Account: Account settings fields, Language, Request account data, Log out (this device only), App settings opens
  the phone's settings. Help: Support ticket, Setup & Installation Resources, Version and Build. A ticket goes to the
  support address of the system's company, else the default one; the app adds no version, so the page says what to
  include. Installer assistance: access period, the installer gets the owner's rights for it, Revoke access.

For Igoris to check (from source but not seen in a running app): the one-line **Dashboard** description; that the
Edit home screen layout follows the account to another phone; **Devices** named only; the temperature limits on SP3
and FC; that an offline system can't be armed or its outputs switched.

For Vytautas (commercial, outline open decision 3): installer assistance and **Change installer** are described
because their icon is on every owner's home screen; is the assistance charged anywhere? Subscriptions appear only in
the Delete system question.

Not claimed: whether the language follows the account to another phone; the text of a wrong Master code (the table
shows a dash).

## Topics from the December support chats (drafted 2026-12-31)

A review of 114 December chats found app questions the draft didn't answer. Added: the older Protegus and Europe v1
(1.2, 2.3.3), arming at a set time (4.6), the SOS button (4.8), more phone numbers and user limits (8.3), where the
schedules and holidays are (7.5), the app doesn't load (12.1).

Sources: released front-end `origin/master_eu` 71a867e9 (2026-12-02: SOS button and its pop-up, who sees it, the
add-system and home-screen region checks, the GATOR and SP3 configurator menus), the label packs of 2026-12-08, the
public region list, and the API docs (`systems/send-sos.md`, `company/panic-button-settings.md`,
`systems/get-system-info-new.md`, `systems/transfer-device.md`, `systems/user.md`).

Read from source:
- SOS: shown for a company's system when the company has switched the panic button on and the account has the right to
  use it; not on the GATOR family. One area: 4-second countdown with Cancel. Several areas: sent on tapping the area,
  no countdown. The server records a panic event and, if the company set it up, forwards it to its monitoring station.
- Regions: the messages and the Transfer device page; the owner check compares email addresses.
- A panel user record has one phone number, and any one of name, phone, email or code is enough to save it.

Not read from source, so Igoris must confirm:
- "Protegus2 calls it Europe v1": that Europe v1 is the older Protegus. Inferred from the region version numbers and the
  two customer chats.
- "The button doesn't call the emergency number, and it doesn't switch on the siren": the API docs list only the event
  and the monitoring station.
- "To let a second number open a gate by a call, add another user with that number": follows from the user record.
- The five steps under "The app doesn't load" are general advice, not from code.

New questions (Lithuanian, for the next message to Igoris; not sent):

4. Kurie įrenginiai ir programinės įrangos versijos dar veikia su senąja „Protegus“ programėle, ir ar naujas įrenginys joje dar gali būti užregistruotas? (Klientas klausė apie E16T.)
5. Ar įvykių sąraše matyti, kuris naudotojas atidarė vartus ar įjungė išėjimą? (Klausė montuotojas.)

Independent check (2026-12-31): two rounds by a different model against the released source, 21 and 13 notes. Applied, except
that the region names stay: they come from the live public region list. "Europe v1 is the older Protegus" still waits for Igoris.
