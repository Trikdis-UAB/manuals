# Style-guide-FR.md: how TRIKDIS manuals are written in French

**Status:** draft for native review, written 2026-11-29. Companion file: `glossary-fr.md`.
Rules come from France-market installer manuals (Vanderbilt SPC, Honeywell Galaxy, Risco, Ajax,
Daitem; codes in the glossary) and standard French typography (Imprimerie nationale). The
DSC and Paradox French manuals are Canadian French and are not a model.

## 1. Register

- **Vouvoiement, imperative in steps:** *Raccordez l'alimentation. Cliquez sur **Write [F5]**.*
  (all France samples). Never *tu*; never the infinitive for a step (*Raccorder ...*).
- **Headings are nouns or infinitives, sentence case:** *Raccordement du transmetteur*,
  *Configurer la transmission des événements*. Only the first word and proper nouns get a capital.
- **Describe the product impersonally:** *Le transmetteur envoie ...*, *Il est possible de ...*.
- Plain and factual: no marketing adjectives, no exclamation marks.
- **Rewrite, don't mirror.** *The communicator must be connected to the panel's keypad bus* →
  *Raccordez le transmetteur au bus clavier de la centrale*. Cut noun chains: *effectuer la
  configuration de* → *configurer*; *procéder au raccordement* → *raccorder*.

## 2. Instruction verbs

| Action | French |
|---|---|
| Click in software | **Cliquez sur** |
| Press a physical button or key | **Appuyez sur** |
| Choose from a list | **Sélectionnez** |
| Type a value | **Saisissez** (*Entrez* is also common) |
| Tick / untick | **Cochez** / **Décochez** (la case) |
| Turn a feature on / off | **Activez** / **Désactivez** |
| Switch a device on / off | **Mettez sous tension** / **Mettez hors tension** |
| Connect wires | **Raccordez** (*Branchez* for a plug or cable) |
| Check | **Vérifiez que** |
| Wait | **Patientez** / **Attendez** |

## 3. Notes and admonitions

Keep the `> [!NOTE]`, `> [!IMPORTANT]`, `> [!WARNING]`, `> [!CAUTION]` markers; the site shows
the label. Inside, write a full sentence. Bold lead-ins in the English (**Note:**) become
**Remarque :**, **Important :**, **Attention :**.

## 4. Numbers, units, typography

- Decimal comma: *5,6 kΩ*, *0,5 A*, *12,5 V*. Thousands with a no-break space: *10 000*.
- No-break space (U+00A0) between number and unit: *12 V*, *100 mA*, *30 s*, *85 %*.
- No-break space before `:` and inside « guillemets ». Before `;` `!` `?` too (U+00A0 is fine on
  the web; a narrow U+202F is optional).
- Quotes in prose: « ... » with no-break spaces. UI labels are **bold**, not quoted.
- Dates: *29 novembre 2026*; time *14 h 30* in prose, *14:30* on screens.
- IP addresses, versions, codes and key sequences keep their dots and digits exactly.
- Ordinals: *1er*, *2e* (not *2ème*, *2nd*). Use them rarely; *entrée 1* reads better than
  *1re entrée*.
- Abbreviations: *p. ex.*, *c.-à-d.* are allowed but write the words out when space allows.

## 5. Software labels

- **TrikdisConfig** has no French: labels stay English and bold, as on screen.
- **Protegus app** has French: write the French label in bold, with the English label in plain
  parentheses the first time in a section, because the screenshots are English:
  **Ajouter un système** (Add new system). Labels come from `protegus-strings/*.tsv`.
- Menu paths: **Paramètres** → **Paramètres avancés**.

## 6. Keypad sequences

Keep entries exactly (`*8 [code installateur] *`, `[*][8][5555]`). Translate only the words
around them.

## 7. Checklist before a page goes to review

1. `check_structure.py` shows no FAIL; WARNs explained.
2. Terms from the glossary only; no *panneau de contrôle*, *communicateur*, *terminaux*,
   *centrale de télésurveillance*, *sabotage* (alone), *délai d'entrée*.
3. No-break spaces before `:` `;` `!` `?`, before units and inside « ».
4. Steps in the imperative with *vous*; headings in sentence case.
5. Protegus labels in French with English in parentheses on first use; TrikdisConfig labels in English.

## Open questions for a native reviewer

1. **Arm / disarm:** *armer / désarmer* (app, Ajax, Risco) or *mise en service / mise hors
   service* (Vanderbilt, Galaxy)?
2. **Bypass:** *exclusion* (app, Risco) or *inhibition* (Vanderbilt, Galaxy)?
3. **Firmware:** *firmware* (app, Ajax) or *micrologiciel*?
4. **Monitoring station:** *centre de télésurveillance* in prose while the app says *TLS* /
   *Station de suivi*. Should the app change to match?
5. **Area:** *partition* (app) against *secteur* / *groupe* in French panels.
6. **Account number:** *numéro de compte* or *numéro d'abonné* / *code client*?
7. **Master code:** *code maître* or *code responsable*?
8. **Gate controller (GATOR):** *contrôleur de portail*?
