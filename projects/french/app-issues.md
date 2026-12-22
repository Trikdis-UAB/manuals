# Protegus app French strings: problems found while translating

The manuals quote the app's French labels as the app shows them, so these are worth fixing in
the app's translations (then the manuals follow). Found 2026-11-29.

| App string (key area) | Shown | Should be | Why |
|---|---|---|---|
| Transfer | Transferer | Transférer | missing accent |
| Write | Ecrire | Écrire | missing accent on capital |
| Deny connection when roaming is detected | ... la connection ... | ... la connexion ... | English spelling |
| Only administrator can restore | Seul administrateur peut restaurer | Seul l’administrateur peut restaurer | missing article |
| Panel settings / Security panel model | Paramètres du panneau / Modèle de panneau de sécurité | Paramètres de la centrale / Modèle de centrale | *panneau* is a calque; French installers say *centrale* |
| Monitoring station | Station de suivi | Centre de télésurveillance | *station de suivi* is not industry French |
| Skip | Sauter | Passer | *Passer* is the usual French button word |

## Event names changed in Weblate, 2026-12-09 (Charles Berno, IXO)

Component `eventnames`, both copies of each code, 26 units, state Translated. Live in the app after its next release.

| Code | Before | After |
|---|---|---|
| E-115 / R-115 | Dispositif d'alerte (rétabli) dans la zone | Alarme incendie manuelle (rétablie) dans la zone |
| E-121, R-121, E/R-124, E/R-125 (SIA HA/HH) | Alerte / Alarme panique ... | Alarme agression ... |
| E-155 / R-155 | Rupture de feuillard (2 units still in English) | Bris d'opercule détecté / rétabli |
| E-162 / R-162 | CO | monoxyde de carbone |
| --PH- | Alarme panique lemindva <z> Zone | Alarme panique rétablie dans la zone <z> |

Still rough and not yet reviewed by a French speaker: the other SIA-code names (`--BA-` « Cambrioleur <z> Zone », `--HH-` « voleur disparu », `--HA-` « Duress », `--GA-`).
