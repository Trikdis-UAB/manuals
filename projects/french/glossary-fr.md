# Glossary-FR.md: French terminology for TRIKDIS manuals

**Status:** draft for native review, written 2026-11-29. Not yet checked by a French speaker.
Companion file: `style-guide-fr.md`. Target is **France French**; Belgian, overseas and New
Caledonian installers read the same.

**Method.** Terms follow how the French security industry writes, not a word-for-word
translation. Where the Protegus app already has a French string, prose uses the same word so the
manual and the app agree, unless the app word is wrong for France (then the row says so).

**Evidence codes**

| Code | Source |
|---|---|
| APP | Protegus app French strings (`protegus-strings/*.tsv`, 10,500 EN–FR pairs pulled 2026-11-29 from the public translation API) |
| GET23 | Our own French GET manual, December 2023 (`Workspace/Products/Manual-language-references/fr/`). Useful, but a translation with English calques (*panneau de contrôle*, *terminaux*) |
| SPC | Vanderbilt SPC, *Manuel d'installation et de configuration* (France/EU) |
| GAL | Honeywell Galaxy Flex V3, *Manuel d'installation* (Honeywell Security France) |
| RIS | Risco LightSYS, *Manuel d'installation et de programmation* |
| AJX | Ajax Hub 2, *Manuel d'utilisation* (ajax.systems/fr) |
| DAI | Daitem DP8000, *Notice d'installation* (Hager, France) |
| CA | DSC and Paradox French manuals: **Canadian French**. Listed only as what *not* to copy |

Gaps with no France evidence yet are marked **⚠**. They are open questions for the reviewer.

---

## Read this first: the dangerous pairs

### 1. *centrale* is the panel, never the monitoring station

| Meaning | French | Never |
|---|---|---|
| The **control panel** on site, with zones and keypad | **centrale d'alarme**, short **centrale** | *panneau de contrôle* (CA, GET23), *panneau d'alarme*, *tableau de commande* |
| The **monitoring station** (ARC, CMS) that receives the reports | **centre de télésurveillance**; the company is the **télésurveilleur** | *centrale de télésurveillance* (it exists in French, but next to *centrale* = panel it confuses), *station de surveillance* (CA) |

The app writes **TLS** for CMS and **Station de suivi** / **Société de télésurveillance** for the
station. Those are labels: quote them as the app shows them, but write *centre de
télésurveillance* in prose.

### 2. *transmetteur* is our device

Our GT, GET, G16, E16, FireCom etc. are **transmetteurs** (SPC, RIS, DAI; *transmetteur
téléphonique* is the classic French product). GET23 wrote *émetteur*; the industry word is
*transmetteur*, and *émetteur* is the radio-transmitter sense. *Communicateur* is Canadian.

### 3. Protegus app words win for app features

Where the app has a French word for a feature (*Armement partiel*, *Exclusion*, *Partition*), prose
uses it too, so the installer finds in the app what the manual says.

---

## 1. Equipment

| EN | FR — use | Do not use | Evidence / note |
|---|---|---|---|
| control panel / alarm panel / security panel | **centrale d'alarme**, **centrale** | panneau de contrôle, panneau d'alarme | SPC · GAL · RIS · AJX · DAI. GET23 *panneau de contrôle* 57 times: a calque |
| communicator / alarm communicator | **transmetteur** | communicateur, émetteur, composeur | SPC · RIS · DAI. Masculine: *le transmetteur* |
| cellular communicator | **transmetteur cellulaire** (4G/LTE) | transmetteur GSM (unless 2G only) | GET23 *Émetteur cellulaire/Ethernet GET* → *Transmetteur cellulaire/Ethernet GET* |
| IP / Ethernet communicator | **transmetteur IP** / **transmetteur Ethernet** | | SPC *Module IP* |
| fire panel communicator (FireCom) | **transmetteur pour centrales incendie** | | ⚠ *centrale incendie* / *ECS* (équipement de contrôle et de signalisation) is the French standard name for the fire panel; use *centrale incendie* |
| control panel (fire) | **centrale incendie** | panneau incendie | ⚠ standard term |
| receiver (at the monitoring station) | **récepteur** | | SPC *récepteur (RCT)* · APP *Récepteur* · GET23 37 |
| keypad | **clavier** | | all sources · APP |
| siren | **sirène** (*sirène extérieure / intérieure*) | | all |
| detector | **détecteur** (*filaire*, *sans fil*, *radio*) | | SPC · GAL · AJX |
| sensor (temperature, humidity, fuel) | **capteur** | | APP *Capteur* |
| expander / expansion module | **module d'extension** | extenseur (CA) | GAL · RIS · AJX |
| transceiver (RF-LoRa, RF-S8) | **émetteur-récepteur** | transceiver | ⚠ standard term |
| gate controller (GATOR) | **contrôleur de portail** | | ⚠ no sample. *Automatisme de portail* is the motor; GATOR controls it |
| remote control / key fob | **télécommande** | | SPC · RIS · AJX · DAI |
| relay | **relais** (pl. *relais*) | relai | RIS *sortie relais*. GET23 *relai*: old spelling, avoid |
| power supply | **alimentation** | | all |
| backup battery | **batterie de secours** | | RIS |
| antenna | **antenne** | | |
| enclosure / case | **boîtier** | | |
| terminal (screw terminal) | **borne**; terminal block **bornier** | terminal, terminaux | GAL · RIS · APP *Borne*. GET23 *terminaux*: calque |
| LED | **voyant** (prose), **LED** for the label | | SPC · GAL · DAI *voyant*. *LED* stays for labels and in tables headed LED |
| jumper | **cavalier** | jumper | standard |
| DIP switch | **commutateur DIP** | | standard |
| USB cable | **câble USB** | | |
| SIM card | **carte SIM** | | all · APP |

## 2. Zones, partitions and arming

| EN | FR — use | Do not use | Evidence / note |
|---|---|---|---|
| zone | **zone** | | all |
| area / partition | **partition** | secteur, groupe | APP *Partition* · RIS. SPC *secteur*, GAL/DAI *groupe*: no common term, so follow the app |
| arm / disarm (verb) | **armer** / **désarmer** | activer/désactiver (for the system) | APP · AJX · RIS. ⚠ SPC/GAL installers also write *mise en service / mise hors service* (MES/MHS): open question |
| arming / disarming (noun) | **armement** / **désarmement** | | APP · RIS · AJX |
| away arm | **armement total** | | APP · DAI *marche totale* |
| stay arm / partial arm | **armement partiel** | mode à domicile (CA) | APP *Armement partiel* · RIS · AJX. APP button label *Présence* stays as label |
| night arm / sleep | **armement nuit** (label **Nuit**) | | APP *Nuit* · AJX *mode nuit* |
| bypass (verb / noun) | **exclure** / **exclusion**; *zone exclue* | contourner (CA) | APP *Exclusion*, *Exclue* · RIS. SPC/GAL *inhibition*: note for the reviewer |
| tamper | **autoprotection** | sabotage (alone, CA) | GAL · RIS · AJX. GET23 *sabotage*: replace |
| entry / exit delay | **temporisation d'entrée** / **de sortie** | délai d'entrée (CA) | APP · SPC · GAL · RIS · DAI |
| end-of-line resistor (EOL) | **résistance de fin de ligne** | extrémité de ligne (CA) | SPC · GAL · RIS |
| keyswitch zone | **zone clé** (plural *zones clés*) | ~~zone à clé~~ | Robin Bonneau (Francofa) 2026-12-02 |
| alarm | **alarme** | | |
| panic | **panique** | | APP |
| panic / holdup alarm, SIA HA/HH (CID 121, 124, 125) | **alarme agression** | ~~alarme panique~~ | Annex tables. Charles Berno (IXO), 2026-12-08. SIA PA/PH rows keep « alarme panique » |
| duress | **contrainte** | | APP |
| fire alarm | **alarme incendie** | | |
| trouble / fault | **défaut** | défectuosité, problème (CA) | APP · SPC · GAL · RIS |
| restore (of an event) | **rétablissement** | restauration | APP *Rétablissement*. *Restaurer* = restore settings |
| event | **événement** | évènement (also valid; pick one) | APP |
| event log | **journal des événements** | mémoire tampon (CA) | APP *Journal d'événements* · SPC · RIS |
| AC loss | **coupure secteur** | panne de c.a. (CA) | SPC *secteur* · AJX. ⚠ |
| low battery | **batterie faible** | | APP · SPC · RIS |
| user / installer / administrator | **utilisateur** / **installateur** / **administrateur** | installeur | APP |
| installer code | **code installateur** | code d'installateur | APP · SPC · GAL |
| master code | **code maître** | | APP. ⚠ France sources say *code responsable* / *manager* |
| user code | **code utilisateur** | | SPC · GAL · RIS. APP writes *Code d'utilisateur* (keep as label) |
| programming section (DSC, Paradox) | **section** (*section de programmation*) | | CA only; it is the panel's own word, acceptable. ⚠ |

## 3. Inputs, outputs and wiring

| EN | FR — use | Do not use | Evidence / note |
|---|---|---|---|
| input | **entrée** | | APP |
| output | **sortie** | | APP |
| PGM output | **sortie PGM** | | APP *Sorties PGM* · RIS *sortie programmable* |
| relay output | **sortie relais** | | RIS |
| open collector | **collecteur ouvert** | | standard |
| NC / NO | **NF** / **NO** (*normalement fermé / ouvert*) | NC | standard French; keep *NC/NO* only where the device prints it |
| wiring diagram | **schéma de raccordement** | diagramme de câblage | SPC *plan câble*. ⚠ *schéma de câblage* also fine |
| connect (wires) | **raccorder**, **brancher** | connecter (wires) | |
| keypad bus (DSC) / serial bus | **Keybus** (untranslated name) / **bus série** | ~~bus clavier~~ for DSC | Robin Bonneau (Francofa) 2026-12-02. Keep *bus clavier* only for other brands (Honeywell Vista, CADDX, Crow, Pyronix, RISCO, Paradox). *Bus série* = the TrikdisConfig/Protegus "Serial Bus" (CLK/DATA), not DSC Corbus |
| telephone line (TIP/RING) | **ligne téléphonique** (bornes TIP/RING) | | GET23 |
| dialer capture | **capture du transmetteur téléphonique** | | ⚠ explain on first use |
| ground | **masse** | terre (unless earth) | standard |

## 4. Communication and reporting

| EN | FR — use | Do not use | Evidence / note |
|---|---|---|---|
| monitoring station / ARC / CMS | **centre de télésurveillance** | centrale de télésurveillance, station de surveillance | SPC · RIS · AJX *CTS*. APP labels *TLS*, *Station de suivi* |
| security company | **société de télésurveillance** | | APP |
| report (verb) | **transmettre** (*transmettre les événements*) | rapporter | |
| reporting | **transmission des événements** | rapportage | APP label *Rapports* |
| account number / Object ID | **numéro de compte**; TrikdisConfig label **Object ID** stays | numéro d'objet | APP *Numéro de compte* · RIS *compte*. ⚠ |
| Contact ID, SIA DC-09, SIA IP | unchanged | | GAL |
| periodic test | **test cyclique** | rapport d'essai (CA) | GAL · RIS. APP label *Test périodique* |
| primary / backup channel | **canal principal** / **canal de secours** | | APP · GET23 |
| encryption key | **clé de chiffrement** | clé de cryptage | standard |
| (communication is) encrypted | **chiffrée** (messages **chiffrés**) | ~~codée, codés~~ | Charles Berno (IXO), 2026-12-08. « codage » stays for event-message encoding (protocol) and radio coding |
| push notification | **notification push** | | AJX |
| cloud service | **service cloud** | nuage | |
| remote configuration | **configuration à distance** | | GET23 |
| remote control (of the system) | **commande à distance** | | |
| signal level | **niveau du signal** | | |
| level (output / keyswitch mode, vs pulse) | **bistable** (app: *Bistable*) | ~~niveau~~ | Robin Bonneau (Francofa) 2026-12-02; app changed in Weblate the same day |
| DSC NEO HS2016/2032/2064/2128 | **DSC NEO HS2xxx** | | Robin Bonneau (Francofa) 2026-12-02 |
| APN, IMEI, DNS, DHCP, IP address | **APN**, **IMEI**, **DNS**, **DHCP**, **adresse IP** | | |
| mobile network | **réseau mobile** | réseau cellulaire (ok in product names) | |

## 5. Software, firmware, setup

| EN | FR — use | Do not use | Evidence / note |
|---|---|---|---|
| firmware | **firmware** | micrologiciel (fine, but the app says firmware) | APP *Version du firmware* · AJX. SPC *micrologiciel*. ⚠ reviewer to choose |
| firmware update | **mise à jour du firmware** | | AJX |
| factory settings / defaults | **paramètres d'usine** | | GET23 · RIS *configuration usine* |
| restore factory settings | **rétablir les paramètres d'usine** | | |
| settings | **paramètres** | réglages (fine in prose, but APP says paramètres) | APP |
| window (in TrikdisConfig) | **fenêtre** | | GET23 |
| click / select / enter / tick | **cliquez sur** / **sélectionnez** / **saisissez** / **cochez** | | style guide §2 |
| quick setup | **configuration rapide** | | GET23 |
| installation | **installation** | | |
| specifications | **caractéristiques techniques** | spécifications | |
| compatible control panels | **centrales compatibles** | | |
| user manual / installation manual | **manuel d'utilisation** / **manuel d'installation** | | |

## 6. Added from translated pages

| EN | FR — use | Do not use | Evidence / note |
|---|---|---|---|
| momentary keyswitch zone | **zone clé, impulsionnelle** | | DSC quick setup |
| PSTN | **RTC** (réseau téléphonique commuté) | PSTN | standard French |
| walk test | **test de marche** | | GET annex |
| pull station (fire) | **déclencheur manuel** | | Standard French fire term. In the annex event « Pull station alarm » is **Alarme incendie manuelle** (Charles Berno, IXO, 2026-12-08) |
| foil break | **bris d’opercule** | ~~rupture de feuillard~~ | Annex E155/R155. Charles Berno (IXO), 2026-12-08 |
| CO (gas) | **monoxyde de carbone** | ~~CO~~ | Annex E162/R162: write it out. Charles Berno (IXO), 2026-12-08 |
| kiss-off (tone) | **signal d’acquittement « kiss-off »** | ~~signal « kiss-off »~~ | Charles Berno (IXO), 2026-12-08 |
| EOL / DEOL | **RFL** / **DRFL** (résistance de fin de ligne / double) | | GET. ⚠ DRFL coined by the translator; write in full where space allows |
| handshake tone | **tonalité de prise de contact** (handshake) | | GET. App label *Premier ton* |
| hardware version | **version matérielle** | | GET |
| Caution / Tip / Note titles | **Attention** / **Conseil** / **Remarque** | | quick setups |
| violated / open zone | **zone ouverte** | zone violée | keypads. *Violée* is a calque |
| Warning / Important titles | **Avertissement** / **Important** | | quick setups |
| direct control (of the panel from Protegus) | **commande directe** | | E16 quick setups |
| fire alarm (event) | **alarme feu** | | FireCom; *alarme incendie* for the category |
| fault on a fire panel (trouble signal) | **dérangement** | | FireCom (EN 54-21 French title). The communicator's own faults stay *défaut* |
