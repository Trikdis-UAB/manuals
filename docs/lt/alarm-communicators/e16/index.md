# Ethernet komunikatorius E16

<div style="text-align: center;">
  <img src="./image1.webp" alt="TRIKDIS E16 Ethernet komunikatoriaus priekis. Indikatoriai: NETWORK, DATA, POWER ir TROUBLE. Gnybtai: +DC, -DC, CLK, DATA, I/O 1, I/O 2, I/O 3, COM, A RS485 ir B RS485. Maitinimo žyma: 10-18 VDC, 0.25A Max." width="400">
</div>

## Aprašymas

„Ethernet“ komunikatorius E16 gali būti tiesiogiai prijungtas prie DSC, Paradox, UTC Interlogix (CADDX), Innerrange, Texecom, Honeywell,Crow ir Pyronix apsaugos centralių.

Komunikatorius gali perduoti pilną įvykių informaciją į saugos tarnybos stebėjimo pulto imtuvą.

Komunikatorius veikia su Protegus2 programėle. Su Protegus2 vartotojai gali valdyti savo signalizaciją nuotoliniu būdu ir gauti pranešimus apie įvykius. Protegus2 programėlė veikia su visomis kitų gamintojų apsaugos sistemomis, kurias palaiko komunikatorius E16. Komunikatorius gali siųsti pranešimus į saugos tarnybos pultą ir veikti su Protegus2 vienu metu.

Kitų gamintojų centralėms naudokite komunikatorių E16T.

**Savybės**

Prijungiamas prie centralės duomenų arba klaviatūros magistralės.

Siunčia įvykius į stebėjimo pulto imtuvą:

- Siunčia įvykius į TRIKDIS programinius arba aparatūrinius imtuvus, kurie dirba su bet kuria stebėjimo programa.

- Gali siųsti įvykius į SIA DC-09 imtuvus.

- Gali siųsti įvykius į SUR-GARD imtuvus. Priede yra kodų (Contact ID į SIA) keitimo lentelė.

- Ryšio stebėjimas siunčiant PING užklausą į IP imtuvą kas 30 sekundžių (arba kitu nustatytu periodu).

- Atsarginis kanalas, kuris bus naudojamas nutrūkus ryšiui pirminiu kanalu.

- Įgalinus lygiagrečius ryšio kanalus, įvykiai bus siunčiami į du imtuvus vienu metu.

- Kai įjungta *Protegus* paslauga, įvykiai visų pirma siunčiami į CSP ir tik po to - programėlės naudotojams.

Veikia su Protegus2 programėle:

- “*Push*” ir specialūs garso įspėjimai apie įvykius.


- Nuotolinis sistemos įjungimas/išjungimas.

- Nuotolinis prijungtų įrenginių valdymas (šviesų, vartų, kondicionieriaus, šildymo, pievutės laistymo ir kt.).

- Temperatūros stebėsena (su išplėtėju iO arba iO-WL).

- Skirtingos vartotojų teisės administratoriui ir instaliuotojui.

**Informuoja vartotojus:**

- Vartotojus galima informuoti apie įvykius su Protegus2 programėle.

**Valdomi išėjimai ir įėjimai:**

- 3 universalūs I/O gnybtai, kuriuos galima nustatyti kaip įėjimo (IN) arba išėjimo (OUT) gnybtus.

- Išėjimai valdomi su Protegus2 programėle.
- Pridėkite papildomų įėjimų ir valdomų išėjimų su laidiniais ir bevieliais iO plėtikliais.

**Greitai sukonfigūruojamas:**

- Nustatymai gali būti išsaugoti į failą ir greitai įrašyti į kitus komunikatorius.

- Du prieigos prie nustatymų lygiai: instaliuotojui ir CSP administratoriui.

- Nuotolinis konfigūravimas ir programinės įrangos atnaujinimas.

### Suderinamų centralių sąrašas

| Gamintojas | Modelis |
|------------|---------|
| DSC® | <u>PC585</u>, PC1404, <u>PC1565</u>, <u>PC1616</u>, <u>PC1832</u>, <u>PC1864</u>, PC5020 |
| PARADOX® | <u>SPECTRA SP4000</u>, <u>SP5500</u>, <u>SP6000</u>, <u>SP7000</u>, <u>SP65</u>, <u>SP5500+</u>, <u>SP6000+</u>, <u>SP7000+</u> |
| PARADOX® | <u>MAGELLAN MG5000</u>, <u>MG5050</u>, MG5050E, <u>MG5050+</u> |
| PARADOX® | <u>DIGIPLEX EVO192</u>, <u>EVOHD</u>, NE96, EVO48, EVO96 |
| PARADOX® | SPECTRA 1727, 1728, 1738 |
| PARADOX® | ESPRIT E55, 728ULT, 738ULT |
| UTC Interlogix® | <u>NetworX (Caddx) NX-4v2</u>, <u>NX-6v2</u>, <u>NX-8v2</u>, <u>NX-8E</u> |
| Texecom® | Premier 412, 816, 832, 832+ /​ <u>Premier 24</u>, <u>48</u>, <u>88</u>, <u>168</u> /​ <u>Premier Elite 12</u>, <u>24</u>, <u>48</u>, <u>64</u>, <u>88</u>, <u>168</u> |
| Pyronix® | MATRIX 424, MATRIX 832, MATRIX 832+, MATRIX 6, MATRIX 816 |
| Innerrange® | Inception, Integriti |
| Honeywell® | <u>Ademco Vista-15</u>, <u>Ademco Vista-20</u>, <u>Ademco Vista-48</u> |
| Crow® | Runner 4/​8, Runner 8/​16 |

\***<u>Pabraukta</u>** – centralės, tiesiogiai valdomos su E16. Tiesiogiai valdomų PARADOX centralių veikimo programos versija turi būti ne žemesnė nei V.4.

\*Kitų gamintojų centrales prijunkite su komunikatoriu E16T.

### Techniniai parametrai

| Parametras | Aprašymas |
|----|:---|
| Universalus įėjimas/​išėjimas [I/​O] | 3 vnt., nustatomas kaip įėjimas IN, kurio tipas: NC;​ NO;​ NC/​EOL;​ NO/​EOL;​ NC/​DEOL;​ NO/​DEOL. (2,2 kΩ);​ arba išėjimas OUT: atviro kolektoriaus (OC) tipas, iki 0,15 A, 30 V DC maks. /​ Galima praplėsti su iO serijos plėtikliais. |
| Maitinimo įtampa | 10-18 V nuolatinės srovės |
| Naudojama srovė | 100 mA (budėjimo režime) /​ Iki 250 mA (duomenų siuntimo metu) |
| „Ethernet“ ryšys | IEEE802.3, 10 Base-T, RJ45 lizdas |
| Perdavimo protokolai | TRK, DC-09_2007, DC-09_2012, TL150 |
| Pranešimo šifravimas | AES 128 |
| Atmintis | Iki 60 pranešimų |
| Veikimo konfigūravimas | Su kompiuterine programa TrikdisConfig nuotoliniu būdu arba lokaliai per USB Mini-B. |
| Darbo aplinkos sąlygos | Temperatūra nuo -10 °C iki +50 °C, santykinė drėgmė – iki 80%, prie +20 °C. |
| Komunikatoriaus matmenys | 88 x 62 x 25 mm |
| Svoris | 80 g |

### Komunikatoriaus elementai

1.  Šviesos indikatoriai.

2.  Priekinio dangtelio atidarymo plyšys.

3.  Gnybtai laidų prijungimui.

4.  USB Mini-B jungtis komunikatoriui programuoti.

5.  RJ45 lizdas LAN kabeliui prijungti.

<img alt="E16 komunikatorius: kairėje vaizdas iš priekio, dešinėje – atidaryto korpuso vaizdas. Kairėje: 1 – šviesos indikatoriai; 2 – priekinio dangtelio atidarymo plyšys. Dešinėje: 3 – išorinių laidų prijungimo gnybtai; 4 – USB Mini-B jungtis komunikatoriui programuoti; 5 – RJ45 lizdas LAN kabeliui prijungti." src="./image4.webp" style="width:4.750009842519685in;height:2.853338801399825in" />

### Išorinių kontaktų paskirtis

| Gnybtas | Aprašymas |
|---------|-----------|
| +DC | maitinimo gnybtas (10-18 V nuolatinės srovės teigiamas gnybtas) |
| -DC | maitinimo gnybtas (0 V nuolatinės srovės neigiamas gnybtas) |
| CLK | Serijinio prievado gnybtai tiesioginiam prijungimui prie centralės |
| I/​O 1 | 1as įėjimo/​išėjimo gnybtas |
| I/​O 2 | 2as įėjimo/​išėjimo gnybtas |
| I/​O 3 | 3as įėjimo/​išėjimo gnybtas |
| COM | Bendras (neigiamas) |
| A RS485 | RS485 magistralės A gnybtas iO įėjimų ir išėjimų plėtikliui arba kitiems priedams prijungti |
| B RS485 | RS485 magistralės B gnybtas iO įėjimų ir išėjimų plėtikliui arba kitiems priedams prijungti |

### Šviesinė veikimo indikacija

| Indikatorius | Būklė | Aprašymas |
|--------------|-------|-----------|
| NETWORK | Nešviečia | Neprijungtas prie kompiuterinio tinklo |
| NETWORK | Šviečia žaliai | Komunikatorius prisijungė prie kompiuterinio tinklo. |
| DATA | Nešviečia | Nėra neišsiųstų įvykių pranešimų. |
| DATA | Šviečia žaliai | Yra neišsiųstų pranešimų. |
| DATA | Mirksi žaliai | (konfigūravimo režimas) duomenys perkeliami į komunikatorių arba iš jo. |
| POWER | Nešviečia | Nėra maitinimo. |
| POWER | Šviečia žaliai | Maitinimo įtampa yra pakankama. |
| POWER | Šviečia geltonai | Maitinimo įtampa yra nepakankama (≤11.5 V). |
| POWER | Šviečia žalia ir mirksi geltona | (konfigūravimo režimas) komunikatorius parengtas konfigūravimui. |
| POWER | Šviečia geltona | (konfigūravimo režimas) nėra ryšio su kompiuteriu. |
| TROUBLE | Nešviečia | Komunikatorius veikia gerai, be nesklandumų. |
| TROUBLE | 1 raudonas mirksnis | Prisijungimo klaida „fiziniame“ lygmenyje (PHY Link status error), patikrinti LAN kabelį |
| TROUBLE | 2 raudoni mirksniai | DHCP klaida |
| TROUBLE | 3 raudoni mirksniai | DNS klaida |
| TROUBLE | 6 raudoni mirksniai | Nėra ryšio su imtuvu |
| TROUBLE | 7 raudoni mirksniai | Dingo ryšys su centrale. |
| TROUBLE | Mirksi raudonai | (konfigūravimo režimas) atminties klaida. |
| TROUBLE | Šviečia raudonai | (konfigūravimo režimas) programinės įrangos klaida. |

### „Ethernet“ komunikatoriaus E16 panaudojimo struktūrinė schema

<img alt="Struktūrinė schema: apsaugos centralė → Ethernet komunikatorius E16 → maršrutizatorius → internetas. Iš interneto viena šaka veda į Protegus serverį ir telefoną su Protegus programėle; kita – į imtuvą ir stebėjimo programinę įrangą saugos tarnybos stebėjimo pulte." src="./image5.webp" style="width:7.0875in;height:2.9138888888888888in" />

!!! note "Pastaba"
    Prieš pradėdami įrengimą, įsitikinkite, kad turite:
    
    1.  USB Mini-B tipo kabelį, reikalingą konfigūravimui.
    
    2.  Mažiausiai 4 gyslų kabelį komunikatoriaus prijungimui prie apsaugos
        centralės.
    
    3.  CRP2.4 kabelį Paradox centralių prijungimui prie nuosekliojo prievado.
    
    4.  Plokščią 2,5 mm atsuktuvą.
    
    5.  Apsaugos centralės, prie kurios bus jungiamas
        komunikatorius, instrukciją.
    
    Reikalingas medžiagas galite užsisakyti iš vietinio platintojo.
## Greitas konfigūravimas su programa *TrikdisConfig*

1.  Parsisiųskite konfigūravimo programą TrikdisConfig iš [www.trikdis.lt](http://www.trikdis.lt) ([tiesioginė nuoroda](https://drive.google.com/uc?export=download&id=1yXhcBs9oGJ6_qNTElp77_pmi1miGmpQV)), ir ją įdiegite*.*

2.  Plokščiu atsuktuvu nuimkite E16 dangtelį kaip parodyta žemiau:

    <img alt="Du E16 priekinio dangtelio nuėmimo piešiniai: plokščio atsuktuvo galas įkištas į viršutinę korpuso angą. Viename piešinyje rodyklė nukreipta į kairę, kitame – žemyn. Dešinėje atskirai parodyta USB Mini-B jungtis." src="./image6.webp" style="width:6.876680883639545in;height:1.850003280839895in" />

3.  Su USB Mini-B kabeliu sujunkite E16 su kompiuteriu.

4.  Paleiskite TrikdisConfig. Programa automatiškai atpažins prijungtą gaminį ir atidarys E16 konfigūravimo langą.

5.  Spustelkite programos mygtuką **Skaityti [F4]**, kad ji pateiktų esamas E16 veikimo parametrų reikšmes. Jei atsivers administratoriaus arba instaliatoriaus kodo įvedimo reikalavimo langelis, įveskite 6 skaitmenų kodą.

Žemiau aprašome nustatymus, kuriuos reikia pakeisti, kad komunikatorius pradėtų siųsti pranešimus į Stebėjimo pultą ir kad apsaugos centralę būtų galima valdyti su Protegus2 programėle.

### Nustatymai ryšiui su Protegus2 programėle

**Lange „Sistemos parinktys“:**

<img alt="TrikdisConfig E16 langas Sistemos parinktys. Skiltyje Pagrindinės pažymėti Centralės modelis, Nuotolinis centralės valdymas su varnele ir Centralės PC download slaptažodis laukai." src="./image7.webp" style="width:7.082677165354331in;height:1.779527559055118in" />

1.  Pasirinkite **Centralės modelį**, kurį jungsite prie komunikatoriaus.

2.  Pažymėkite varnele **Nuotolinis centralės valdymas**, jei norite, kad vartotojai galėtų valdyti centralę Protegus2 programėlėje su savo klaviatūros kodu. Šis nustatymas rodomas tiesiogiai valdomoms centralėms.

3.  Paradox ir Texecom centralių tiesioginiam valdymui įveskite **Centralės PC download/UDL slaptažodį**. Jis turi sutapti su slaptažodžiu, kuris įvestas centralėje.

!!! note "Pastaba"
    Kad veiktų tiesioginis centralės valdymas, reikės pakeisti centralės
    nustatymus. Kaip tai padaryti aprašyta skyriuje **4 „Apsaugos**
    centralių programavimas**"**. Šiame skyriuje aprašyta ir kaip pakeisti
    centralės PC download/UDL slaptažodį.
**Lango „Pranešimai vartotojui“ kortelėje „PROTEGUS servisas“:**

<img alt="TrikdisConfig E16 lango Pranešimai vartotojui skirtukas PROTEGUS servisas. Pažymėtas Leisti prisijungti langelis ir PROTEGUS Cloud prieigos kodas 123456." src="./image8.webp" style="width:7.082677165354331in;height:1.779527559055118in" />

4. Pažymėkite varnele **Leisti prisijungti** prie Protegus serviso.

2.  Pakeiskite prisijungimo prie **PROTEGUS Cloud prieigos kodą**, jeigu norite, kad vartotojų prašytų jį suvesti pridedant sistemą Protegus2 programėlėje (gamyklinis – 123456).

Baigę konfigūravimą paspauskite mygtuką **Įrašyti [F5]** ir atjunkite USB kabelį.

!!! note "Pastaba"
    Plačiau apie kitus E16 nustatymus TrikdisConfig žr. **6
    „TrikdisConfig langų aprašymas".**
### Nustatymai ryšiui su Stebėjimo pultu

**Lange „Sistemos parinktys“:**

<img alt="TrikdisConfig E16 langas Sistemos parinktys. Skiltyje Pagrindinės pažymėti Objekto numeris ir Centralės modelis laukai." src="./image9.webp" style="width:7.082677165354331in;height:1.779527559055118in" />

1.  Įrašykite CSP suteiktą **Objekto numerį** (4 simboliai, 0-9, A-F. **Nenaudokite FFFE, FFFF objekto numerių**).

2.  Pasirinkite **Centralės modelį**, kurį jungsite prie komunikatoriaus.

Lange „Pranešimai į CSP“, parinkčių grupėje „Pirminis ryšio kanalas“:

<img alt="TrikdisConfig langas „Pranešimai į CSP“. „Pirminis ryšio kanalas“: „Ryšio būdas“ – IP, „Protokolas“ – TRK, „TRK šifravimo raktas“ – paslėptas, „Domenas arba IP“ – 155.14.178.152, „Prievadas“ – 55448, „TCP ar UDP“ – UDP. „Atsarginio kanalo režimas“: IP, TRK, paslėptas raktas, „Domenas arba IP“ – 160.12.15.180, „Prievadas“ – 44558, „TCP ar UDP“ – TCP. „Lygiagretusis ryšio kanalas“: „Ryšio būdas“ – Išjungtas." src="./image10.webp" style="width:7.082677165354331in;height:3.559055118110236in" />

3. **Ryšio būdas** – pasirinkite **IP** ryšio būdą .

2.  **Protokolas** – pasirinkite, kuria koduote turėtų būti siunčiami pranešimai: **TRK** (į TRIKDIS imtuvus); **DC-09_2007** arba **DC-09_2012** (į universalius imtuvus); **TL150** (į SUR-GARD imtuvus).

3.  **TRK šifravimo raktas** – įrašykite šifravimo raktą, kuris yra nustatytas imtuve.

4.  **Domenas arba IP** – įrašykite imtuvo domeno arba IP adresą.

5.  **Prievadas** – įrašykite imtuvo prievado (*angl. port*) numerį tinkle.

6.  **TCP arba UDP** – pasirinkite, kuriuo protokolu (TCP arba UDP) turėtų būti siunčiami pranešimai.

!!! note "Pastaba"
    Jei pasirinkote **DC-09** pranešimų perdavimo koduotę, papildomai
    lange **„Pranešimai į CSP“**, skirtuke **Parametrai**, įveskite
    objekto, linijos ir imtuvo numerius.
9. (Rekomenduojama) Sukonfigūruokite **Atsarginio kanalo režimo** nustatymus.

10.  (Rekomenduojama) Sukonfigūruokite **Lygiagretaus kanalo** ir jo **Lygiagretaus atsarginio ryšio** kanalų nustatymus.

Baigę konfigūravimą paspauskite mygtuką **Įrašyti [F5]** ir atjunkite USB kabelį.

!!! note "Pastaba"
    Plačiau apie kitus E16 nustatymus TrikdisConfig žr. skyrių
    **6 „TrikdisConfig langų aprašymas"**.
## Sujungimų schemos, įrengimas ir paleidimas veikti

### Apsaugos centralių prijungimo schemos su komunikatoriumi

Sujunkite komunikatorių su centrale pagal vieną iš žemiau pateiktų prijungimo schemų.

#### DSC

<img class="wiring-diagram" alt="Prijungimo schema: DSC centralės klaviatūros magistralė jungiama prie E16. RED (+12V) jungiamas prie +DC, BLK – prie -DC, YEL – prie CLK, GRN – prie DATA." src="./wiring-dsc.webp" width="545" height="479" />

!!! note "Pastaba"
    Per klaviatūros magistralę komunikatorius gauna iš centralės bendras zonų būsenas ir negali atskirti zonos tipo (gaisro, įsilaužimo, vandens nuotėkio ir kt.). Visi aliarmai perduodami kaip bendras aliarmas, Contact ID E130, o kai kurie stebėjimo pultai tokius įvykius apdoroja kitaip nei iš tikrųjų suveikusios zonos tipo įvykius. E16 neturi TIP/RING gnybtų. Kad įvykiai būtų perduodami su pačios centralės Contact ID kodais (pvz., E110 gaisro aliarmui), naudokite komunikatorių, kuris jungiamas kartu prie klaviatūros magistralės ir centralės TIP/RING gnybtų: GT, GT+ arba GET.

#### PARADOX

<img class="wiring-diagram" alt="Prijungimo schema: PARADOX centralės nuoseklioji jungtis jungiama prie E16 atskirai užsakomu kabeliu EX-CRP2.4. R (raudona, +12V) jungiamas prie +DC, B (juoda) – prie -DC, Y (geltona) – prie CLK, G (žalia) – prie DATA." src="./wiring-paradox.webp" width="646" height="464" />

#### CADDX

<img class="wiring-diagram" alt="Prijungimo schema: CADDX centralės klaviatūros magistralė jungiama prie E16. POS (+12V) jungiamas prie +DC, COM – prie -DC, DATA – prie DATA; CLK nenaudojamas." src="./wiring-caddx.webp" width="545" height="480" />

#### TEXECOM

<img class="wiring-diagram" alt="Prijungimo schema: TEXECOM centralės nuoseklioji jungtis jungiama prie E16 atskirai užsakomu kabeliu EX-CRP4. R (raudona, +12V) jungiamas prie +DC, B (juoda) – prie -DC, BL (mėlyna) – prie CLK, W (balta) – prie DATA." src="./wiring-texecom.webp" width="647" height="480" />

#### INNERRANGE INCEPTION

<img class="wiring-diagram" alt="Prijungimo schema: Inner Range Inception jungiama prie E16. VOUT + (+12V) jungiamas prie +DC; VOUT 0V – prie -DC ir sujungiamas su USB kabelio 993030USB juodu laidu; žalias kabelio laidas jungiamas prie CLK, baltas – prie DATA." src="./wiring-innerrange-inception.webp" width="625" height="465" />

#### INNERRANGE INTEGRITI

<img class="wiring-diagram" alt="Prijungimo schema: Inner Range Integriti jungiama prie E16 kabeliu INTG-996795. +DET (+13V) jungiamas prie +DC, Port 0 GND 5 – prie -DC, Rx 3 – prie CLK, Tx 2 – prie DATA." src="./wiring-innerrange-integriti.webp" width="553" height="452" />

#### Crow Runner 4/8, Runner 8/16

<img class="wiring-diagram" alt="Prijungimo schema: Crow Runner 4/8 arba Runner 8/16 centralės klaviatūros magistralė jungiama prie E16. POS (+12V) jungiamas prie +DC, NEG – prie -DC, CLK – prie CLK, DATA – prie DATA." src="./wiring-crow-runner.webp" width="547" height="502" />

#### Pyronix

<img class="wiring-diagram" alt="Prijungimo schema: Pyronix centralės klaviatūros magistralė jungiama prie E16. +AUX (+12V) jungiamas prie +DC, -AUX – prie -DC, KD – prie DATA; CLK nenaudojamas." src="./wiring-pyronix.webp" width="595" height="502" />

#### Honeywell Vista-20, Vista-48

<img class="wiring-diagram" alt="Prijungimo schema: Honeywell Vista-20 arba Vista-48 centralės klaviatūros magistralė prijungta prie E16. Centralės 5 gnybtas (+12V) jungiamas prie +DC, 4 – prie -DC, 7 – prie CLK, 6 – prie DATA." src="./wiring-honeywell-vista.webp" width="574" height="480" />

### E16 prijungimo prie centralės jungiklio (angl. keyswitch) zonos schema

Vadovaukitės šia schema, jei apsaugos centralė bus valdoma su E16 PGM išėjimu įjungiant/išjungiant centralės jungiklio (angl. keyswitch) zoną.

!!! note "Pastaba"
    E16 komunikatorius turi 3 universalius įėjimo/išėjimo gnybtus,
    kuriems galima nustatyti išėjimo OUT (PGM) veikimo režimą. Išėjimai gali
    valdyti tris apsaugos sistemos sritis. Valdant šiuo būdu,
    TrikdisConfig lange Langas „Sistemos parinktys" turi būti nuimta
    varnelė prie **Nuotolinis centralės valdymas**. Programėlėje
    Protegus2 reikia padaryti nustatymus, kurie aprašyti
    p. 5.2 „Papildomi nustatymai sistemos įjungimui/išjungimui su jungiklio
    zoną".
<img alt="Prijungimo schema: centralė prie E16. Klaviatūros magistralė: RED (+12V) prie + DC, BLK prie - DC, YEL prie CLK, GRN prie DATA. Jungiklio zonos: 1-a Sritis prie I/O 1, 2-a Sritis prie I/O 2, 3-ia Sritis prie I/O 3. COM, A RS485 ir B RS485 neprijungti." src="./image16.webp" style="width:3.22250656167979in;height:2.5975054680664917in" />

### Įėjimo prijungimo schemos

Komunikatorius turi 3 universalius įėjimo/išėjimo gnybtus, kuriems galima nustatyti įėjimo IN veikimo režimą. Prie įėjimo gnybto galima prijungti NC, NO, NO/EOL, NC/EOL, NO/DEOL, NC/DEOL tipo grandines. Gamyklinis įėjimo nustatymas – stebėti NO tipo grandinę. Kitą įėjimo tipą galima nustatyti TrikdisConfig lange „**IN/OUT**“ **-> Tipas**.

NC, NO, NO/EOL, NC/EOL, NO/DEOL, NC/DEOL tipo grandinių laidinių sujungimų schemos:

#### Normaliai atvira (NO)

<img class="wiring-diagram" alt="Prijungimo schema: normaliai atviras (NO) kontaktas tarp COM ir INx. Trumpasis jungimas – aliarmas, atvira grandinė – būsenos atkūrimas." src="./wiring-input-no.webp" width="305" height="268" />

#### Normaliai uždara (NC)

<img class="wiring-diagram" alt="Prijungimo schema: normaliai uždaras (NC) kontaktas tarp COM ir INx. Trumpasis jungimas – būsenos atkūrimas, atvira grandinė – aliarmas." src="./wiring-input-nc.webp" width="315" height="268" />

#### Normaliai uždara grandinė su 2,2k rezistoriumi linijos gale (NC/EOL 2,2k)

<img class="wiring-diagram" alt="Prijungimo schema: tarp COM ir INx nuosekliai sujungti NC kontaktas ir 2,2k rezistorius linijos gale (EOL 2,2k). Trumpasis jungimas – aliarmas, atvira grandinė – aliarmas, 2,2k – būsenos atkūrimas." src="./wiring-input-nc-eol.webp" width="353" height="374" />

#### Normaliai atvira grandinė su 2,2k rezistoriumi linijos gale (NO/EOL 2,2k)

<img class="wiring-diagram" alt="Prijungimo schema: tarp COM ir INx lygiagrečiai sujungti NO kontaktas ir 2,2k rezistorius linijos gale (EOL 2,2k). Trumpasis jungimas – aliarmas, atvira grandinė – aliarmas, 2,2k – būsenos atkūrimas." src="./wiring-input-no-eol.webp" width="308" height="452" />

#### Normaliai atvira grandinė su 2,2k varža linijos gale ir tamperio atpažinimu (NO/DEOL)

<img class="wiring-diagram" alt="Prijungimo schema su tamperio atpažinimu (DEOL): tarp COM ir INx nuosekliai sujungti tamperio jungiklis ir 2,2k rezistorius, po jų – NO kontaktas, su kuriuo lygiagrečiai sujungtas antras 2,2k rezistorius. Trumpasis jungimas – tamperis, atvira grandinė – tamperis, 2,2k – aliarmas, 3,3k-5,5k – būsenos atkūrimas." src="./wiring-input-no-deol.webp" width="410" height="464" />

#### Normaliai uždara grandinė su 2,2k varža linijos gale ir tamperio atpažinimu (NC/DEOL)

<img class="wiring-diagram" alt="Prijungimo schema: tarp COM ir INx nuosekliai sujungti „Tamper“ jungiklis ir 2,2k varža; toliau – NC kontaktas, lygiagrečiai su juo prijungta antra 2,2k varža. „Short - Tamper; Open - Tamper; 2,2k - Restore; 3,3k-5,5k - Alarm.“" src="./wiring-input-nc-deol.webp" width="417" height="464" />

!!! note "Pastaba"
    Jei reikia, kad komunikatorius turėtų daugiau įėjimų IN arba išėjimų
    OUT, arba turėtų magistralę temperatūros jutikliui, prijunkite laidinį
    arba bevielį TRIKDIS iO serijos įėjimų ir išėjimų plėtiklį.
### LAN kabelio prijungimas

<img alt="Prijungimo schema: LAN kabelio kištukas nukreiptas į E16 komunikatorių." src="./image19.webp" style="width:2.8250054680664918in;height:2.282504374453193in" />

### Relės prijungimo schema

Nuotoliniu būdu su relės kontaktais galima valdyti (įjungti/išjungti) įvairius elektrinius prietaisus. Komunikatoriaus universaliam įėjimo/išėjimo gnybtui turi būti nustatytas išėjimo OUT veikimo režimas.

<img alt="Prijungimo schema: E16 prijungtas prie relės. +DC jungiamas prie vieno relės ritės gnybto, I/O x – prie kito. Relės kontaktų gnybtai pažymėti NC, C ir NO." src="./image20.webp" style="width:2.552505468066492in;height:0.9575021872265966in" />

### iO serijos plėtimo modulių prijungimo schemos

Jei reikia, kad komunikatorius turėtų daugiau įėjimų IN arba išėjimų OUT, arba turėtų magistralę temperatūros jutikliui, prijunkite laidinį arba bevielį TRIKDIS iO serijos įėjimų ir išėjimų plėtiklį. E16 konfigūravimas su plėtimo moduliais aprašytas p. 6.7. „Langas „RS485 moduliai“.

<img alt="Prijungimo schema: centralė prie E16, iO, iO-MOD ir iO-8. Maitinimas (+12 V): centralės +AUX prie E16 + DC; -AUX prie E16 - DC. E16, iO, iO-MOD ir iO-8 atitinkami + DC, - DC, A RS485 ir B RS485 gnybtai sujungti ties taškais. iO-MOD su iO-WL sieja bevielis ryšys iki 300 m. Atskiras nuolatinės srovės šaltinis 12-28 V, 0,5 A jungiamas prie iO-WL + DC ir - DC. iO-WL +5 V, 1-Wire ir COM jungiami atitinkamai prie temperatūros jutiklio DS18B20 arba DS18S20 Vdd+, DQ ir COM." src="./image21.webp" style="width:7.0875in;height:3.4375in" />

### Komunikatoriaus paleidimas veikti

Norint paleisti veikti komunikatorių, reikia įjungti apsaugos centralės maitinimo šaltinį. Turi užsidegti ši E16 komunikatoriaus šviesinė indikacija:

- Diodas „POWER“ turi šviesti žaliai (pakankama maitinimo įtampa);

- Diodas „NETWORK“ turi šviesti žaliai , kai komunikatorius prisijungęs prie tinklo.

!!! note "Pastaba"
    Jei šviesinė indikacija kitokia, kad nustatytumėte, kas nutikę žiūrėkite
    skyrių **1.5 „Šviesinė veikimo indikacija".** / Jei E16 indikacija
    visai nešviečia, patikrinkite maitinimo šaltinį ir sujungimus.
## Apsaugos centralių programavimas

Žemiau aprašome, kaip reikia programuoti apsaugos centrales, kad komunikatorius E16 galėtų nuskaityti centralės pranešimus ir ją tiesiogiai valdyti nuotoliniu būdu.

Jei norite įgalinti nuotolinį centralės valdymą, įsitikinkite, kad yra uždėta varnelė prie **Nuotolinis centralės valdymas** TrikdisConfig lange Langas „Sistemos parinktys“.

### DSC

DSC centralių programuoti nereikia.

### PARADOX

Paradox centrales reikia programuoti tik tiesioginiam valdymui su Protegus. Pranešimų nuskaitymui Paradox centralių programuoti nereikia.

Nuotoliniam Paradox centralių valdymui reikia nustatyti PC prisijungimo slaptažodį (angl. „*PC download password*“). Šis slaptažodis turi sutapti su slaptažodžiu, kurį nustatėte TrikdisConfig lange **Langas „Sistemos** parinktys“ uždėjus varnelę **Nuotolinis centralės valdymas** atsiradusiame lauke.

Norėdami nustatyti šį slaptažodį, su prie apsaugos centralės prijungta klaviatūra:

- MAGELLAN, SPECTRA serijose: eikite į ląstelę 911 ir įveskite 4 skaičių PC prisijungimo slaptažodį.

- DIGIPLEX EVO serijai: eikite į ląstelę 3012 ir įveskite 4 skaičių PC prisijungimo slaptažodį.

### TEXECOM

Texecom centrales reikia programuoti tiek pranešimų nuskaitymui, tiek ir nuotoliniam valdymui.

Reikia nustatyti Texecom centralės **UDL** **passcode**. Šis slaptažodis turi sutapti su slaptažodžiu, kurį nustatėte TrikdisConfig lange **Langas** „Sistemos parinktys“ uždėjus varnelę **Nuotolinis centralės valdymas** atsiradusiame lauke.

Centralę galite programuoti su Texecom programine įranga Wintex. Įveskite **UDL passcode** (4 skaitmenų kodas) lange **Communication Options**, skirtuke **Options**.

Taip pat galite programuoti ir su prie apsaugos centralės prijungta klaviatūra:

1.  Įveskite 4 skaitmenų instaliuotojo kodą ir paspauskite [Menu] mygtuką, kad įeitumėte į programavimo meniu.

2.  Iškart po to paspauskite mygtuką [9].

3.  Paspauskite [7][6], ir tada [2]. Įveskite 4 skaitmenų **UDL** **passcode** (**UDL passcode** turi sutapti su E16 komunikatoriaus **PC prisijungimo slaptažodžiu**).

4.  Paspauskite [Yes] ir išeikite iš programavimo režimo paspaudę [Menu].

### UTC INTERLOGIX(CADDX)

Centralės programinės įrangos versija turi būti **V2** arba aukštesnė**.** Prie centralės prijungtoje klaviatūroje:

1.  Paspauskite [\*][8] ir įveskite instaliuotojo kodą (gamyklinis 9713).

2.  Įveskite įrenginio numerį, kuris priskirtas prijungtam komunikatoriui (gamyklinis – 0).

3.  Nustatykite žemiau kiekvienoje eilutėje nurodytus nustatymus. Iš eilės paspauskite vietos, segmento skaičius ir įveskite reikiamą nustatymą. Paspaudus [\*] (žvaigždutę) jus sugrąžins į vietos įvedimo lauką.

| Vieta | Segmentas | Nustatymas |
|-------|-----------|------------|
| 23 | 3 | 12345678 |
| 37 (nebūtina) | 3 | 12345678 |
| 37 (nebūtina) | 4 | 1234567* |
| 90 | 3 | 12345678 |
| 93 | 3 | 12345678 |
| 96 | 3 | 12345678 |
| 99 | 3 | 12345678 |
| 102 | 3 | 12345678 |
| 105 | 3 | 12345678 |
| 108 | 3 | 12345678 |

Suprogramavę visus nurodytus laukus, paspauskite [Exit] du kartus, kad išeitumėte iš programavimo režimo.

### INNERRANGE

**Innerrange Inception** centralės programinės įrangos versija turi būti **2.3.0.3507-r0** arba aukštesnė.

Centralė turi būti prijungta prie interneto. Prisijunkite prie **Innerrange Inception** centralės surinkę: <https://skytunnel.com.au/inception/SERIALNUMBER>, kur SERIALNUMBER – įvedamas valdiklio serijinis numeris, kuris nurodytas ant centralės korpuso.

Atidarykite langus **Configuration>General>Alarm Reporting**. Parinkčių grupėje **3rd Party Device Configuration** reikia nustatyti:

<img alt="Inception programos langas Alarm Reporting, skiltis 3rd Party Device Configuration. Pažymėta: 1 – įjungtas Enable 3rd Party Device Reporting; 2 – 3rd Party Device Type nustatyta Trikdis; 3 – Serial Port nustatyta Serial Port 1 (Plugged In, In Use By 3rd Party Device)." src="./image22.webp" style="width:6.625984251968504in;height:3.2125984251968505in" />

1.  **Enable 3rd Party Device Reporting** – pažymėti šį lauką.

2.  **3rd Party Device Type** – nustatyti „Trikdis“.

3.  **Serial port** – nustatyti „Serial Port 1 (Plugged In, In Use By 3rd Party Device)“.

4.  Išsaugoti nustatymus ir išeiti iš programos.

**Innerrange Integriti**. Centralės programinės įrangos versija turi būti **19.1.0.36608** arba aukštesnė, profesionalios programinės įrangos versija **19.1.0.15396** arba aukštesnė.

Centralės konfigūravimo programoje nurodykite Trikdis ryšio protokolą. Duomenų formatas Contact ID. Centralės prievadui TTL Port-0, prie kurio prijungtas komunikatorius E16, numatytieji parametrai 19200, 8, N, 1. Išsaugokite nustatymus ir išeikite iš programos.

### Honeywell Ademco Vista

Programavimas skirtas centralėms **Honeywell Ademco Vista-20** ir **Honeywell Ademco Vista-48**. **Centralės veikimo programos versija turi būti ne žemesnė nei V5.3**. Prie centralės prijungtoje klaviatūroje:

1.  Įeiti į programavimo režimą. Įveskite instaliuotojo kodą [4] [1] [1] [2] ir po to [8] [0] [0] . Arba įjunkite centralės maitinimą. 50 sek. bėgyje, po maitinimo įjungimo, nuspauskite kartu mygtukus [\*] ir [#] (šis metodas taikomas, kai buvo išeita iš programavimo režimo nuspaudžiant klaviatūroje [\*][9][8] ).

2.  Įjunkite CID siuntimą per LRR. Klaviatūroje nuspauskite [\*][2][9][1][#].

3.  Naudojant „**Nuotolinis centralės valdymas**“ funkcija, leiskite naudoti 2-ą AUI adresą. Klaviatūroje nuspauskite [\*][1][8][9][1][1][#] .

4.  Išeikite iš programavimo režimo. Klaviatūroje nuspauskite [\*][9][9].

### Crow

Crow Runner 4/8 ir Runner 8/16 centralių programuoti nereikia.

## Nuotolinis valdymas

### Apsaugos sistemos pridėjimas Protegus2 programėlėje

Su Protegus2 vartotojai galės valdyti savo apsaugos sistemą nuotoliniu būdu. Jie taip pat matys sistemos būseną ir gaus pranešimus apie sistemos įvykius.

1.  Parsisiųskite ir paleiskite Protegus2 programėlę arba naudokite versiją naršyklėje [www.protegus.app](https://www.protegus.app):

    <div style="margin: 20px 0; text-align: center;">
      <a href="https://play.google.com/store/apps/details?id=lt.apps.protegus2" target="_blank" style="display: inline-block; margin-right: 10px;">
        <img src="./protegus-android.webp" alt="Get it on Google Play" style="height:50px;">
      </a>
      <a href="https://www.protegus.app" target="_blank" style="display: inline-block; margin-right: 10px;">
        <img src="./protegus-web.webp" alt="Open Web App" style="height:50px;">
      </a>
      <a href="https://apps.apple.com/us/app/protegus-2/id1555450252" target="_blank" style="display: inline-block;">
        <img src="./protegus-ios.webp" alt="Download on the App Store" style="height:50px;">
      </a>
    </div>

2.  Registruokitės ir susikurkite naują paskyrą arba prisijunkite savo vartotojo vardu ir slaptažodžiu.

!!! warning "Svarbu"
    Pridėjimo prie Protegus2 metu E16 turi būti:
    
    1.  Įjungta Protegus servisas paslauga. Žr. **6.4 Langas
        „Pranešimai vartotojui"**;
    
    2.  Įjungtas maitinimas („POWER" LED šviečia žaliai);
    
    3.  Prisiregistravęs prie tinklo („NETWORK" LED šviečia žaliai ).
3. Paspauskite **Pridėti sistemą** ir įveskite E16 MAC adresą. MAC adresą rasite ant gaminio ir pakuotės lipduko. Įvedę, paspauskite „**Toliau**“.

![Protegus2 programėlės langas „Nuskaityti QR kodą“ sistemai pridėti: tuščias laukas „Unikalus ID“, „ARBA“, mygtukas „Nuskaityti QR kodą“, užrašas „Nuskaitykite QR kodą arba užpildykite teksto lauką.“ ir gaminio lipduko piešinys su pažymėtu QR kodu. Mygtukai „Atšaukti“ ir „Toliau“.](./protegus-app/e16-add-system-qr-phone.webp){ .trik-mob-img }

4.  Įveskite sistemos „Pavadinimą“. Spustelėkite „Toliau“.

![Protegus2 langas „Pridėti sistemą“: pavadinimas E16, fono spalvos apskritimas „Fonas“ ir laiko juosta Europe/Vilnius. Mygtukai „Atšaukti“ ir „Toliau“.](./protegus-app/e16-add-system-details-phone.webp){ .trik-mob-img }

### Papildomi nustatymai sistemos įjungimui/išjungimui su jungiklio zoną

!!! warning "Svarbu"
    Centralės zonai, prie kurios prijungtas E16 išėjimas OUT, turi
    būti nustatytas zonos tipas - jungiklis (angl. keyswitch).
Sekite nurodymus žemiau, jei apsaugos centralė bus valdoma su E16 PGM išėjimu įjungiant/išjungiant centralės jungiklio (angl. keyswitch) zoną.

1.  Paspauskite „**Tęsti**“.

![Protegus2 langas „Sistema nėra valdoma nuotoliniu būdu“: komunikatoriaus piešinys šalia susimąsčiusio žmogaus, „Ką reikia žinoti!“ ir paaiškinimas, kad išėjimą reikia prijungti prie apsaugos sistemos įvesties ir sukonfigūruoti Protegus2, kad būtų galima įjungti arba išjungti apsaugą. Mygtukas „Tęsti“.](./protegus-app/e16-add-system-indirect-phone.webp){ .trik-mob-img }

2. Įveskite „**Srities pavadinimas**“. Įgalinkite PGM išėjimo valdymą naudodami Protegus2 programą.

3.  Pasirinkite "**Impulsas**" arba "**Lygis**", priklausomai nuo to, kaip sukonfigūruotas centralės jungiklio zonos tipas. Jei reikia, galite pakeisti „**Impulso**“ intervalą.
4. Paspauskite „**Išsaugoti**“.

![Protegus2 langas „Pridėti naują sritį“: srities numeris 1, srities pavadinimas „Namai“, automatinio apsaugos įjungimo eilutė (reikšmė nukirpta: „Nena…“), automatinis išjungimas išjungtas, „Valdyti naudojant Protegus2“ įjungta, priskirtas išėjimas PGM1, pasirinktas „Impulsas“ su 3 s trukme, „Lygis“ nepasirinktas. Mygtukai „Atšaukti“ ir „Išsaugoti“.](./protegus-app/e16-add-system-area-phone.webp){ .trik-mob-img }

5. Jei apsaugos sistemoje yra kita sritis, tuomet reikia spustelėti „**Spustelėkite, kad pridėtumėte sritį**“. PGM išvesties nustatymas yra panašus į aprašytą aukščiau.

6.  Atlikę nustatymus, spustelėkite mygtuką „**Praleisti**“.

![Protegus2 langas „Sritys“: sritis „Namai“, „Valdoma su: PGM1“, su pašalinimo mygtuku; žemiau pliuso mygtukas ir „Spustelėkite, kad pridėtumėte sritį“. Mygtukai „Praleisti“ ir „Toliau“.](./protegus-app/e16-add-system-area-list-phone.webp){ .trik-mob-img }

### Sistemos įjungimas/išjungimas su *Protegus2*

1.  Pagrindiniame lange spustelėkite būsenos piktogramą „Išjungti“.
2.  *Protegus2* gaus pranešimą apie pasikeitusią apsaugos sistemos būseną ir būsenos piktograma pakeis jos būseną.

![Protegus2 pagrindinis E16 sistemos langas: „Prijungta“, sritis „Namai“ su būsena „Nežinoma“ ir mygtukais „Įjungti“ ir „Išjungti“, PGM2 išėjimo mygtukas.](./protegus-app/e16-add-system-dashboard-phone.webp){ .trik-mob-img }

## TrikdisConfig langų aprašymas

### *TrikdisConfig* būsenos juostos aprašymas

Prijungus E16 ir paspaudus **Skaityti [F4]**, TrikdisConfig būsenų juostoje pateiks informaciją apie prijungtą gaminį.

<img alt="TrikdisConfig būsenos juostoje matomas laukas „MAC/Unikalus Nr.“, būsena „skaitymas baigtas“, įrenginys E16_1000, BL: 1.00, FW: 1.10 ir HW: 0.01. Taip pat matomi laukai „SN“, „Būsena“, „HID“ ir „Administrator“." src="./image34.webp" style="width:7.070866141732283in;height:0.6062992125984252in" />

| Pavadinimas | Aprašymas |
|----|----|
| MAC/​Unikalus Nr. | Gaminio MAC numeris |
| Būsena | Darbinė būsena |
| Įrenginys | Gaminio tipas (turi rodyti E16) |
| SN | Gaminio serijinis numeris |
| BL | Paleidyklės versija |
| FW | Gaminio programinės įrangos versija |
| HW | Gaminio aparatinės įrangos versija |
| Būsena | Sujungimo su programa būdas (per USB arba nuotolinis) |
| Rolė | Prieigos lygis (rodomas po to, kai patvirtintas prieigos kodas) |

Paspaudus mygtuką **Skaityti [F4]**, programa nuskaitys ir parodys nustatymus, kurie yra įrašyti E16. Su TrikdisConfig, nustatykite reikiamus nustatymus pagal žemiau pateiktus programos langų aprašymus.

### Langas „Sistemos parinktys“

<img alt="TrikdisConfig lange „Sistemos parinktys“, grupėje „Pagrindinės“, „Objekto numeris“ yra 1122, o „Centralės modelis“ laukelyje matyti „2. DSC PC1616, PC183“. „Nuotolinis centralės valdymas“ pažymėtas, „Laiko nustatymas“ – „Mobilioji aplikacija“. Grupėje „Prisijungimas“ matomi administratoriaus ir instaliatoriaus kodų laukai, pažymėta „Atkurti“ gali tik administratorius ir pažymėtos visos penkios „Instaliuotojui leisti keisti“ parinktys." src="./image35.webp" style="width:7.082677165354331in;height:3.090551181102362in" />

Parinkčių grupė „Pagrindinės“

- **Objekto numeris** – jei pranešimai bus siunčiami į CSP (centralizuoto stebėjimo pultą), įrašykite CSP suteiktą objekto numerį (4 simbolių šešioliktainis numeris, 0-9, A-F. **Nenaudoti FFFE, FFFF objekto numerių**.).

- Pasirinkite **Centralės modelį**, kurį jungsite prie komunikatoriaus.

- **Nuotolinis centralės valdymas** – kai langelį pažymėsite varnele, E16 centralę valdys tiesiogiai nuotoliniu būdu. Šis nustatymas rodomas tiesiogiai valdomoms centralėms. Tiesioginiam centralės valdymui reikia pakeisti apsaugos centralės nustatymus, tai aprašyta skyriuje **4 „Apsaugos centralių programavimas*“***.

  - **Centralės PC prisijungimo slaptažodis** – Paradox ir Texecom centralių tiesioginiam valdymui reikia suvesti PC/UDL slaptažodį. Jis turi sutapti su slaptažodžiu, kuris įvestas centralėje. Kaip pakeisti šį slaptažodį centralėje aprašyta skyriuje **4* „*Apsaugos centralių programavimas*“****.*

- **Laiko nustatymas** - pasirinkite, kurį serverį naudoti laiko sinchronizacijai.

Parinkčių grupė „Prisijungimas“

- **Administratoriaus kodas** – leidžia prieiti prie visų konfigūravimo funkcijų (gamyklinis kodas – 123456).

- **Instaliuotojo kodas** – leidžia ribotai keisti komunikatoriaus konfigūraciją (gamyklinis kodas – 654321).

- **„Atkurti” gali tik administratorius** – uždėjus varnelę, gaminiui atkurti gamyklinius parametrus bus leidžiama tik įvedus administratoriaus kodą.

**Pastaba**: jei laukelis **„Atkurti“ gali tik administratorius** pažymėtas, o administratoriaus kodo nežinote, gamyklinius parametrus galės atkurti tik gamintojas – UAB „Trikdis“. Paslauga mokama.

- **Instaliuotojui leisti keisti** – administratorius gali nustatyti, kuriuos parametrus galės keisti instaliuotojas.

### Langas “Pranešimai į CSP”

**Skirtukas „CSP parametrai“**

<img alt="TrikdisConfig E16_1000 langas Pranešimai į CSP, skirtukas CSP nustatymai. Pirminis ryšio kanalas: Ryšio būdas IP, Protokolas TRK, TCP ar UDP – UDP. Lygiagretusis ryšio kanalas: IP, DC-09_2012, TCP. Atsarginio kanalo režimas – Išjungtas; lygiagretaus kanalo rezervas – IP, TRK, TCP." src="./image36.webp" style="width:7.082677165354331in;height:4.047244094488189in" />

Komunikatorius siunčia pranešimus į stebėjimo pultą per laidinį internetą (IP).

Pranešimai gali būti siunčiami keliais ryšio kanalais. Pirmas ir antras (lygiagretusis) ryšio kanalai gali veikti lygiagrečiai, taip komunikatorius gali siųsti įvykius tuo pačiu metu į du imtuvus. Tiek pirmam, tiek ir antram kanalui galima priskirti atsarginį ryšio kanalą, kuris bus naudojamas nutrūkus ryšiui pirmuoju arba lygiagrečiuoju kanalu.

Pranešimai į stebėjimo pultą perduodami užkoduoti ir apsaugoti slaptažodžiu. Pranešimams priimti ir perduoti į stebėjimo programą reikalingas TRIKDIS imtuvas:

- IP pranešimams – priėmimo programa IPcom Windows/Linux, aparatinis IP/SMS imtuvas RL14 arba daugiakanalis imtuvas RM14.

Parinkčių grupė „Pirmas ryšio kanalas”

- **Ryšio būdas** – pasirinkite ryšio su stebėjimo pulto imtuvu būdą (IP).

- **Protokolas** – **TRK** protokolu perduodamus įvykių pranešimus priims Trikdžio IP imtuvai; o **DC-09_2007** ir **DC-09_2012** protokolais – IP imtuvai, gebantys priimti SIA DC-09 protokolais perduodamus įvykių pranešimus; **TL150** protokolu perduodamus įvykių pranešimus priims SUR-GARD IP imtuvai.

- **TRK šifravimo raktas** – 6 skaitmenų pranešimų šifravimo raktas. Į komunikatorių įrašytas šifravimo raktas turi būti toks, koks įrašytas į imtuvą, t.y. turi sutapti, būti vienodas.

- **Domenas arba IP** – įrašykite imtuvo domeno arba IP adresą.

- **Prievadas** – įrašykite imtuvo prievado (*angl. port*) numerį tinkle.

- **TCP arba UDP** – pasirinkite įvykių perdavimo protokolą (TCP arba UDP).

Parinkčių grupė „Lygiagretusis ryšio kanalas”

Šiuo kanalu pranešimai perduodami lygiagrečiai su pirmu kanalu. Įgalinus antrą kanalą pranešimai gali būti siunčiami vienu metu į du imtuvus (pvz., į lokalų ir į centralizuotą stebėjimo pultus). Lygiagretaus ryšio kanalo nustatymo laukai tokie patys kaip aprašyta aukščiau.

Parinkčių grupės „Atsarginio kanalo režimas”

Įgalinkite atsarginio kanalo režimą, kad, nutrūkus ryšiui, įvykiai būtų siunčiami atsarginiu kanalu. Sukonfigūruokite atsarginį kanalą, nustatymo laukai tokie patys kaip aprašyta aukščiau.

**Skirtukas „Parametrai“**

<img alt="TrikdisConfig E16_1000 langas Pranešimai į CSP, skirtukas Parametrai. Testo periodas įjungtas: 24 val. 0 min.; IP ping periodas įjungtas: 0 min. 30 s; Imtuvo ir linijos numeris: 00 RR ir 0 L; Pereiti į atsarginį po 2 bandymų; Grįžti iš atsarginio po 1 min. 30 s. Dešinėje pateikti DC-09 objekto, linijos ir imtuvo numerių laukai." src="./image37.webp" style="width:7.078740157480315in;height:2.3818897637795278in" />

Parinkčių grupė „Parametrai“

- **Testo periodas** – ryšio tikrinimo TEST pranešimų periodas. Jie siunčiami kaip Contact ID pranešimai ir perduodami į stebėjimo programą.

- **IP ping periodas** – vidinių PING ryšio tikrinimo signalų siuntimo periodas. Šie pranešimai siunčiami tik IP kanalu.  
  Jų imtuvas neperduoda į stebėjimo programą, taip jos neapkraudamas. Į stebėjimo programą perduodama tik tada, kai imtuvas negauna PING pranešimo iš įrenginio per nustatytą laiką.

  Numatytai imtuvas perduos „*Connection lost*” prarasto ryšio pranešimą į stebėjimo programą praėjus trigubai ilgesniam laikui nei nustatytas komunikatoriaus PING pranešimo periodas. Pvz., jei nustatytas 3 minučių PING, imtuvas perduos prarasto ryšio pranešimą negavęs PING per 9 minutes.

  Kartu PING pranešimai palaiko aktyvią ryšio sesiją tarp įrenginio ir imtuvo. Aktyvi sesija reikalinga, kad komunikatorių būtų galima konfigūruoti ir valdyti nuotoliniu būdu. Rekomenduojame nustatyti ne ilgesnį nei 5 minučių PING periodą.

- **Pereiti į atsarginį po** - nurodomas nesėkmingų bandymų perduoti pranešimą Pagrindiniu kanalu skaičius. Nepavykus perduoti nustatytą skaičių kartų, įrenginys jungsis perduoti pranešimus Atsarginiu kanalu.

- **Grįžti iš atsarginio po** - laikas, kuriam pasibaigus, E16 bandys atstatyti ryšį ir perduoti pranešimus Pagrindiniu kanalu.

Parinkčių grupė „DC-09 parametrai“

Nustatymai rodomi, kai ryšio kanalo **Protokolas** lauke pasirinkta **DC-09_2007** arba **DC-09_2012** koduotė pranešimų siuntimui.

- **DC-09** **obj. Nr.** – <u>įveskite objekto numerį. Pasirinkus DC-09 koduotę, bus naudojamas šiame lauke įrašytas objekto numeris</u>. Galite įvesti 3-16 simbolių šešioliktainį numerį**,** kurį suteikia stebėjimo pultas.

- **DC-09 linijos Nr**. – įveskite linijos numerį imtuve.

- **DC-09 imtuvo Nr.** – įveskite imtuvo numerį.

### Langas „Pranešimai vartotojui”

**Skirtukas “Protegus servisas”**

<img alt="TrikdisConfig lange „Pranešimai vartotojui“, skirtuke „PROTEGUS servisas“, pažymėta „Leisti prisijungti“, o laukas „PROTEGUS Cloud prieigos kodas“ užpildytas." src="./image38.webp" style="width:7.082677165354331in;height:1.779527559055118in" />

Protegus paslauga leidžia vartotojams nuotoliniu būdu stebėti ir valdyti komunikatorių. Daugiau informacijos apie Protegus paslaugą rasite [www.protegus.app](https://www.protegus.app).

**Parinkčių grupė „Protegus servisas“**

- **Leisti prisijungti** – Protegus serviso įjungimas, E16 galės keistis duomenimis su Protegus2 programėle ir bus galima su TrikdisConfig atlikti konfigūravimą nuotoliniu būdu.

- **PROTEGUS Cloud prieigos kodas** - prisijungimo su Protegus2 6 skaitmenų kodas (gamyklinis kodas - 123456).

### Langas “Ethernet parinktys”

<img alt="TrikdisConfig lange „Ethernet parinktys“ pažymėta „Naudoti DHCP“. „Statinis IP“ yra 0.0.0.0, „Potinklio kaukė“ – 255.255.255.0, „Numatytasis šliuzas“ – 0.0.0.0, „DNS 1“ – 8.8.8.8, „DNS 2“ – 8.8.4.4." src="./image39.webp" style="width:7.082677165354331in;height:2.2401574803149606in" />

**Parinkčių grupė „Ethernet parinktys“**

- **Naudoti DHCP** - pažymėkite laukelį, kad komunikatorius automatiškai prisiregistruotų prie tinklo. Jei automatiniu būdu prisiregistruoti nepavyko, reikia rankiniu būdu įvesti:

  - **Statinis IP** – komunikatoriaus IP adresas.

  - **Potinklio kaukė** – potinklio kaukė.

  - **Numatytasis šliuzas** – prisijungimui prie interneto.
- **DNS1 ir DNS2** – (angl. Domain Name System) nurodomas serveris, kuris nurodo domeno IP adresą. Naudojamas, kai ryšio kanalo **Domenas arba IP** lauke nurodytas ne IP adresas, o domenas. Gamyklos nustatyti Google DNS serverių adresai.

### Langas „IN/OUT“

<img alt="TrikdisConfig E16_1000 langas IN/OUT. Išvadų lentelėje 1 nustatytas Išjungta, 2 – IN, tipas NO, o 3 išskleidžiamajame sąraše pasirinktas OUT. Apačioje IN2_ALARM ir IN2_TAMPER įvykiams bei atsistatymams įgalinti Contact ID kodai 130 ir 144." src="./image40.webp" style="width:7.086614173228346in;height:2.47244094488189in" />

Komunikatorius turi 3 universalius (įėjimo/išėjimo) gnybtus. Lentelėje galima nustatyti gnybtui veikimo režimą (Išjungta, IN, OUT). Įėjimui reikia nurodyti prijungiamos grandinės tipą NC, NO, NO/EOL, NC/EOL, NO/DEOL, NC/DEOL.

Prie komunikatoriaus įėjimų galima prijungti papildomus jutiklius. Suveikus jutikliui komunikatorius išsius pranešimą apie įvykį. Įėjimui priskiriamas Contact ID kodas, kuris bus išsiųstas į CSP ir Protegus2.

- **Įgalinti** – pažymėkite įvykių laukus, kurių pranešimai bus siunčiami į CSP ir Protegus2.

- **Į/A** – nurodykite komunikatoriaus vidinio įvykio siuntimo sąlygą (Įvykis arba Atsistatymas).

- **CID** – įvykio kodas. Įveskite arba palikite numatytąją reikšmę. Įvykio kodas bus išsiųstas į CSP ir Protegus2.

- **Srit.** – įrašykite srities numerį, kuris bus siunčiamas įvykus vidiniam įvykiui ir atsistačius sistemai.

- **Zona** - įrašykite zonos numerį, kuris bus siunčiamas įvykus vidiniam įvykiui ir atsistačius sistemai.

### Langas „RS485 moduliai“

Prie komunikatoriaus galima prijungti iO serijos plėtiklius, kuriais pridėsite papildomus įėjimus, valdomus išėjimus ir magistralę temperatūros jutikliams. Prijungti plėtikliai turi būti įtraukti į **Modulių sąrašo** lentelę.

<img alt="TrikdisConfig lange „RS485 moduliai“, skirtuke „Modulių sąrašas“, lentelės stulpeliai yra „Nr“, „Modulio tipas“ ir „Serijos numeris“. Pirmoje eilutėje matyti „Plėtiklis iO-8“, o atvertame „Modulio tipas“ sąraše paryškinta „Nenaudojamas“." src="./image41.webp" style="width:7.078740157480315in;height:2.141732283464567in" />

Parinkčių grupė „Modulių sąrašas“

- **Nr** – modulio eilės numeris.

- **Modulio tipas** – iš sąrašo išrinkite prie komunikatoriaus RS485 magistralės prijungtą modulį.

- **Serijos numeris** – įveskite prijungto modulio serijinį numerį (6 skaitmenys). Numerį rasite ant lipduko, užklijuoto ant prijungto modulio arba jo įpakavimo dėžutės.

Pereikite prie **RS485 moduliai → Modulis.**

**Skirtukai „Modulis“**

Prie komunikatoriaus pridėjus plėtiklį kaip aprašyta aukščiau, **RS485 moduliai** lange atsiras naujas skirtukas su šio modulio nustatymais. Skirtukui suteikiamas eilės numeris. Žemiau aprašome nustatymų laukus iO-8 ir iO serijos plėtikliams.

**iO-8 plėtiklio nustatymų langas**

<img alt="TrikdisConfig E16_1000 langas „RS485 moduliai“, skirtukas „Modulis 1“, plėtiklis iO-8. Įrašytas serijos numeris, įėjimų skaičius 3; „Rodyti Objekto numerį“ nepažymėta. Lentelėje BUS_FAULT įvykio ir atsistatymo Contact ID kodas 333, INPUT1–INPUT3 – 130. Nurodyta sritis 91; BUS_FAULT ir INPUT1 zona 001, INPUT2 zona 002, INPUT3 zona 003. INPUT1–INPUT3 įėjimų tipas NO." src="./image42.webp" style="width:7.082677165354331in;height:2.543307086614173in" />

Plėtiklis iO-8 turi 8 universalius (įėjimo/išėjimo) gnybtus. Galima prijungti keturis iO-8 plėtiklius.

- **Įėjimų** **skaičius** - pasirinkite, kiek gnybtų priskirti įėjimo (IN) režimui. Likę kontaktai taps valdomais išėjimais (OUT).

Valdomų išėjimų nustatymai (priskirti išėjimą apsaugos sistemos įjungimui/išjungimui arba naudoti nuotoliniam įrenginių valdymui) atliekami tiesiogiai Protegus2 programėlėje.

Lentelėje įėjimams (INPUT) galima priskirti Contact ID įvykių ir atsistatymo kodus. Suveiksminus įėjimą, komunikatorius išsiųs pranešimą su nurodytu įvykio kodu į stebėjimo pulto imtuvą, Protegus2 programėlę.

**Contact ID įvykio kodas**:

- **Įgalinti** – leisti pranešimo siuntimą, kai suveiksminamas įėjimas.

- **Į/A** – galima pasirinkti, kokio tipo pranešimas bus siunčiamas suveiksminus įėjimą – **Įvykis** arba **Atsistatymas**.

- **CID** – įėjimui priskiriamas suveikimo Contact ID kodas.

- **Srit.** – nurodoma sritis, kuriai priskirtas įėjimas. Nusistato automatiškai: jei modulis Nr. 1, tai sritis 91; jei modulis Nr. 4, tai sritis 94.

- **Zona** – įėjimui priskiriamas zonos numeris, kuris bus įrašytas pranešime.

**Contact ID atsistatymo kodas**:

- **Įgalinti** - leisti pranešimo siuntimą, kai įvyksta atsistatymas.

- **Į/A** - galima pasirinkti, kokio tipo pranešimas bus siunčiamas įėjimui atsistačius – **Atsistatymas** arba **Įvykis**.

- **CID** - įėjimui priskiriamas atsistatymo Contact ID kodas.

- **Srit.** - nurodoma sritis, kuriai priskirti įėjimai. Nusistato automatiškai, jei modulis Nr. 1, tai sritis 91. Jei modulis Nr. 4, tai sritis 94.

- **Zona** - įėjimui priskiriamas zonos numeris, kuris bus įrašytas pranešime.

- **Įėjimo tipas** – nurodomas įėjimo tipas (NO arba NC).

**iO plėtiklio nustatymų langas**

<img alt="TrikdisConfig E16_1000 langas RS485 moduliai, skirtukas Modulis 1, plėtiklis iO. Įėjimo IN1 tipas – NO; Max °C(T1) – 30, Min °C(T2) – 15. Relės valdymas: Jei TT1 IR Nėra, tai Išėjimą išjung, po 0 val. 0 min. 0 s. Apačioje pateikti INPUT, HIGH_TEMPERATURE, LOW_TEMPERATURE ir BUS_FAULT Contact ID kodai." src="./image43.webp" style="width:7.082677165354331in;height:3.2401574803149606in" />

Plėtiklis iO turi: 1 įėjimo, 1 išėjimo (relės kontaktai) gnybtus ir 1-Wire magistralę temperatūros jutiklio prijungimui.

Relės išėjimo valdymas galimas pagal loginių (IR, ARBA, XOR) sąlygų išpildymą.

- **Įėjimo IN1 tipas** – nurodomas įėjimo tipas (NO arba NC).

- **Max <sup>◦</sup>C(T1)** – didžiausia ribinė temperatūros daviklio reikšmė, kurią viršijus bus formuojamas pranešimas apie įvykį. Kad būtų formuojamas pranešimas, jis turi būti įgalintas lentelėje.

- **Min <sup>◦</sup>C(T2)** – mažiausia ribinė temperatūros daviklio reikšmė, žemiau kurios nukritus, bus formuojamas pranešimas apie įvykį. Kad būtų formuojamas pranešimas, jis turi būti įgalintas lentelėje.

- **Rėlės valdymas** – galite nustatyti logines (IR, ARBA, XOR) sąlygas, kurioms įvykus bus suvaldomas relinis išėjimas.

Lentelėje įvykiams galima priskirti Contact ID, SIA, 4+2 įvykių ir atsistatymo kodus. Suveiksminus įėjimą, komunikatorius pranešimą su nurodytu įėjimo kodu išsiųs į stebėjimo pulto imtuvą ir Protegus2 programėlę. Nustatykite kaip aprašyta ankstesniame puslapyje apie **iO-8 plėtiklio nustatymų langą**.

### Langas „Įvykių aprašas”

Šiame lange galima įjungti, išjungti ir pakeisti įrenginio siunčiamus vidinius pranešimus. Išjungus vidinį pranešimą šiame lange, jis nebus siunčiamas nepriklausomai nuo kitų nustatymų.

<img alt="TrikdisConfig E16_1000 langas Įvykių aprašas. Lentelėje pateikti COMMUNICATION, POWER, REMOTE_FINISHED, REMOTE_STARTED, START ir TEST pranešimai su Contact ID įvykio kodais 350, 302, 412, 411, 700 ir 602. COMMUNICATION siuntimas neįgalintas; kitų išvardytų įvykių siuntimas įgalintas." src="./image44.webp" style="width:7.090551181102362in;height:2.15748031496063in" />

- **COMMUNICATION** – pranešimas apie ryšio sutrikimą tarp centralės ir E16.

- **POWER** – pranešimas apie žemą maitinimo įtampą.

- **REMOTE_STARTED** – pranešimas apie nuotolinį prisijungimą konfigūruoti E16 su TrikdisConfig.

- **REMOTE_FINISHED** – pranešimas apie atsijungimą nuo nuotolinio konfigūravimo su TrikdisConfig.

- **START** – pranešimas apie E16 prijungimą prie tinklo.

- **TEST** – periodinis testo pranešimas.

!!! note "Pastaba"
    Norėdami įjungti periodinius TEST pranešimus ir nustatyti laikotarpį,
    eikite į langą **„Pranešimai į CSP“ → Parametrai
    → Testo periodas**.
- **Įgalinti** – pažymėjus varnele, įgalinamas pranešimo siuntimas.

Galite pakeisti kiekvieno įvykio Contact ID kodą, taip pat su pranešimu nurodomą zonos ir srities numerį.

### Gamyklinių nustatymų atstatymas

Norint atkurti komunikatoriaus gamyklinius nustatymus, reikia nuspausti programos TrikdisConfig mygtuką **Atkurti.**

<img alt="TrikdisConfig skiltyje „Gamintojo parametrai“ raudonai apibrėžtas mygtukas „Atkurti“. Po juo rodomas įrenginio MAC/unikalus numeris, apačioje – įrenginio būsenos juosta." src="./image45.webp" style="width:7.082677165354331in;height:1.0275590551181102in" />

## Nuotolinis veikimo parametrų nustatymas

!!! warning "Svarbu"
    Nuotolinis konfigūravimas veiks tik tuomet, kai E16:
    
    1.  Įjungta Protegus servisas paslauga. Žr. **6.4 Langas
        „Pranešimai vartotojui".**
    
    2.  Įjungtas maitinimas („POWER" LED šviečia žaliai).
    
    3.  Prisiregistravęs prie tinklo („NETWORK" LED šviečia žaliai).
1. Kompiuteryje paleiskite konfigūravimo programą TrikdisConfig.

2.  Lauke **Nuotolinė prieiga** įveskite komunikatoriaus *MAC adresą*. Šį adresą rasite ant įrenginio pakuotės ir nugarėlės lipdukų.

<img alt="TrikdisConfig nuotolinės prieigos langas. Pažymėtas tuščias Unikalus ID laukas ir mygtukas Konfigūravimas; šalia yra Sistemos pavadinimas laukas ir mygtukas Valdymas." src="./image46.webp" style="width:6.5984251968503935in;height:1.015748031496063in" />

3. (Nebūtina) Langelyje **Sistemos pavadinimas** įveskite norimą komunikatoriaus pavadinimą.

2.  Paspauskite **Konfigūravimas**.

3.  Atsidariusiame lange paspauskite **Skaityti [F4]**. Programai paprašius, įveskite administratoriaus arba instaliuotojo kodą. Jei norite išsaugoti slaptažodį, pažymėkite **Įsiminti slaptažodį**.

4.  Nustatykite norimus nustatymus ir pabaigę nuspauskite **Įrašyti [F5]**.

## „Ethernet“ komunikatoriaus *E16* testavimas

Kai konfigūravimas ir instaliavimas baigtas, atlikite sistemos patikrą:

1.  Patikrinkite, ar maitinimas yra įjungtas.

2.  Patikrinkite tinklo ryšį (NETWORK indikatorius šviečia žaliai).

3.  Sugeneruokite įvykį:

- įjungdami/išjungdami saugojimo režimą su apsaugos centralės klaviatūra;

- suveiksmindami centralės zoną esant įjungtam saugojimo režimui.

1.  Patikrinkite, ar įvykiai buvo gauti Centriniame stebėjimo pulte ir/arba Protegus2 programėlėje.

2.  Norėdami išbandyti komunikatoriaus įėjimą, suveiksminkite jį ir patikrinkite, ar gavėjai gauna teisingus pranešimus.

3.  Norėdami išbandyti komunikatoriaus išėjimus, juos įjunkite nuotoliniu būdu ir patikrinkite jų veikimą.

4.  Jei bus naudojamas nuotolinis centralės valdymas, įjunkite bei išjunkite centralės saugojimo režimą nuotoliniu būdu su Protegus2 programėle.

## Programinės įrangos atnaujinimas

!!! note "Pastaba"
    Prijungus komunikatorių E16 prie TrikdisConfig, programa
    automatiškai pasiūlys atnaujinti įrenginio veikimo programą, jeigu yra
    atnaujinimų. Šiam veikimui reikalingas interneto ryšys. Antivirusinė
    programa, ugniasienė arba griežti prieigos prie tinklo nustatymai gali
    blokuoti automatinių atnaujinimų funkciją. Šiuo atveju turėsite
    perkonfigūruoti savo antivirusinę programą.
Komunikatoriaus veikimo programą galima atnaujinti ar pakeisti ir rankiniu būdu. Po atnaujinimo išlieka visi ankstesni **E16** komunikatoriaus nustatymai. Veikimo programą įrašant rankiniu būdu, ją galima pakeisti į naujesnę arba senesnę versiją. Atlikite šiuos žingsnius:

1.  Paleiskite ***TrikdisConfig**.*

2.  Prijunkite komunikatorių per USB Mini-B kabelį prie kompiuterio arba prisijunkite prie komunikatoriaus nuotoliniu būdu.

    - Jei yra naujesnė gamyklinė programinė įranga, programa pasiūlys atsisiųsti naujesnės gamyklinės programinės įrangos versijos bylą.

3.  Parinkite programos TrikdisConfig meniu **Programos naujinimas**.

<img alt="TrikdisConfig E16_1000 langas „Programos atnaujinimas“. Kairiajame meniu pasirinkta „Programos atnaujinimas“; failo kelio laukas tuščias, mygtukas „Atverti failą“ aktyvus, „Naujinti (F12)“ neaktyvus, eiga – 0 %." src="./image47.webp" style="width:7.086614173228346in;height:3.177165354330709in" />

4. Paspauskite mygtuką **Atverti failą** ir parinkite reikiamą programinės įrangos bylą. Jei neturite bylos, visi tinklapio [www.trikdis.lt](http://www.trikdis.lt) registruoti vartotojai gali nemokamai parsisiųsti naujausias gaminių programinės įrangos bylas.

2.  Paspauskite atnaujinimo mygtuką **Naujinti [F12]**.

3.  Palaukite, kol bus atlikti atnaujinimai.

## Turinys

## Saugos reikalavimai

Komunikatorių turi įrengti ir prižiūrėti kvalifikuoti specialistai.

Prieš instaliavimą prašome atidžiai perskaityti šią instrukciją, kad išvengtumėte klaidų, dėl kurių galimi įrangos darbo sutrikimai ar net rimti gedimai.

Prieš jungdami bet kokius elektros kontaktus atjunkite elektros tiekimą.

Dėl bet kokių pakeitimų, modernizavimo ar remonto, kurie atlikti be gamintojo sutikimo, bus nutraukiamas teisės į garantiją galiojimas.

<img alt="Perbrauktos ratukinės atliekų dėžės simbolis (WEEE), nurodantis, kad prietaisą reikia šalinti atskirai nuo buitinių atliekų." src="./image2.webp" style="width:0.3937007874015748in;height:0.4448818897637795in" />Įrenginys pasibaigus eksploatacijai turi būti utilizuojamas pagal vietinius galiojančius teisės aktus ir jo bei jį sudarančių komponentų negalima išmesti kaip buitinių atliekų.

## Priedas

Komunikatorius gali dirbti su SUR-GARD imtuvu. Komunikatorius, gautus iš signalizacijos centralės, Contact ID kodus konvertuoja į SIA kodus.

**Contact ID į SIA kodus konvertavimo lentelė**

| **Sistemos įvykis** | **CID kodas** | **SIA kodas** |
|----|:--:|:--:|
| Medicininis pavojus | E100 | "MA" |
| Asmeninis pavojus | E101 | "QA" |
| Gaisro aliarmas zonoje: <z> | E110 | "FA" |
| Nuspaustas gaisro pavojaus mygtukas zonoje <z> | E115 | "FA" |
| Vandens srautas zonoje <z> | E113 | "SA" |
| Užpuolimas zonoje: <z> | E120 | "PA" |
| Užpuolimo signalą siunčia vartotojas <v> | E121 | "HA" |
| Užpuolimas zonoje: <z> | E122 | "PA" |
| Užpuolimas zonoje: <z> | E123 | "PA" |
| Užpuolimas zonoje: <z> | E124 | "HA" |
| Užpuolimas zonoje: <z> | E125 | "HA" |
| Aliarmas zonoje: <z> | E130 | "BA" |
| Aliarmas zonoje: <z> | E131 | "BA" |
| Aliarmas zonoje: <z> | E132 | "BA" |
| Aliarmas zonoje: <z> | E133 | "BA" |
| Aliarmas zonoje: <z> | E134 | "BA" |
| Aliarmas zonoje: <z> | E135 | "BA" |
| Sabotažo aliarmas zonoje: <z> | E137 | "TA" |
| Įsibrovimo į zoną <z> patvirtinimas | E139 | "BV" |
| Aliarmas zonoje: <z> | E140 | "UA" |
| Sistemos gedimas (143) | E143 | "ET" |
| Sabotažo aliarmas zonoje: <z> | E144 | "TA" |
| Sabotažo aliarmas zonoje: <z> | E145 | "TA" |
| Aliarmas zonoje: <z> | E146 | "BA" |
| Aliarmas zonoje: <z> | E150 | "UA" |
| Zonoje <z> aptiktas dujų nuotėkis | E151 | "GA" |
| Zonoje <z> aptiktas vandens nuotėkis | E154 | "WA" |
| Folijos trūkis zonoje: <z> | E155 | "BA" |
| Per aukšta sensoriaus <n> temperatūra | E158 | "KA" |
| Per žema sensoriaus <n> temperatūra | E159 | "ZA" |
| Zonoje <z> viršyta CO dujų norma | E162 | "GA" |
| Priešgaisrinės zonos <z> gedimas | E200 | "FS" |
| Aliarmo stebėjimas | E220 | "BA" |
| Sistemos gedimas (300) | E300 | "YP" |
| Sutriko maitinimas kintama įtampa | E301 | "AT" |
| Išsikrovė akumuliatorius | E302 | "YT" |
| Sistemos gedimas (304) | E304 | "YF" |
| Sistema pasileido veikti iš naujo | E305 | "RR" |
| Pasikeitė sistemos programavimas | E306 | "YG" |
| Sistema nustojo funkcionuoti | E308 | "RR" |
| Akumuliatoriaus gedimas (309) | E309 | "YT" |
| Įžeminimo gedimas | E310 | "US" |
| Akumuliatorius nebeveikia | E311 | "YM" |
| Per didelė maitinimo šaltinio srovė (312) | E312 | "YP" |
| Vartotojas <v> perkrovė sistemą (313) | E313 | "RR" |
| Sirenos arba relės gedimas | E320 | "RC" |
| Sistemos gedimas (321) | E321 | "YA" |
| Sistemos gedimas (330) | E330 | "ET" |
| Sistemos gedimas (332) | E332 | "ET" |
| Sistemos gedimas (333) | E333 | "ET" |
| Sistemos gedimas (336) | E336 | "VT" |
| Sistemos gedimas (338) | E338 | "ET" |
| Sistemos gedimas (341) | E341 | "ET" |
| Sistemos gedimas (342) | E342 | "ET" |
| Sistemos gedimas (343) | E343 | "ET" |
| Sistemos gedimas (344) | E344 | "XQ" |
| Sistemos ryšio klaida (350) | E350 | "YC" |
| Sistemos ryšio klaida (351) | E351 | "LT" |
| Sistemos ryšio klaida (352) | E352 | "LT" |
| Sistemos gedimas (353) | E353 | "YC" |
| Sistemos ryšio klaida (354) | E354 | "YC" |
| Sistemos gedimas (355) | E355 | "UT" |
| Priešgaisrinės zonos <z> gedimas | E373 | "FT" |
| Gedimas zonoje: <z> | E374 | "EE" |
| Gedimas zonoje: <z> | E378 | "BG" |
| Gedimas zonoje: <z> | E380 | "UT" |
| Nėra ryšio su bevieliu zonos <z> jutikliu | E381 | "US" |
| Bevielio modulio gedimas (382) | E382 | "UY" |
| Sabotažo aliarmas zonoje: <z> | E383 | "TA" |
| Išsikrovė baterija bevielėje zonoje: <z> | E384 | "XT" |
| Gedimas zonoje: <z> (389) | E389 | "ET" |
| Gedimas zonoje: <z> (391) | E391 | "NA" |
| Gedimas zonoje: <z> (393) | E393 | "NC" |
| Vartotojas <v> išjungė sistemą | E400 | "OP" |
| Vartotojas <v> išjungė sistemą | E401 | "OP" |
| Automatinis išjungimas | E403 | "OA" |
| Atidėtas išjungimas. Vartotojas <v> | E405 | "OR" |
| Vartotojas <v> atšaukė aliarmą | E406 | "BC" |
| Nuotolinis išjungimas <v> kodu | E407 | "OP" |
| Greitas išjungimas | E408 | "OP" |
| Nuotoliniu būdu įjungta Nesaugoma | E409 | "OS" |
| Užklausa, kurią pateikė CSP | E411 | "RB" |
| Įvykdytas duomenų atsisiuntimas | E412 | "RS" |
| Vartotojui <v> įėjimas uždraustas | E421 | "JA" |
| Vartotojas <v> įėjo | E422 | "DG" |
| Priverstinė prieiga zonoje <z> | E423 | "DF" |
| Vartotojui <v> išėjimas uždraustas | E424 | "DD" |
| Vartotojas <v> išėjo | E425 | "DR" |
| Ankstyvas išjungimas <v> kodu | E451 | "OK" |
| Vėlyvas įjungimas <v> kodu | E452 | "OJ" |
| Vartotojui <v> nepavyko išjungti sistemos | E453 | "CT" |
| Vartotojui <v> nepavyko įjungti sistemos | E454 | "CI" |
| Automatinis įjungimas nepavyko | E455 | "CI" |
| Dalinis įjungimas kodu: <v> | E456 | "CG" |
| Išėjimo pažeidimas. Vartotojas <v> | E457 | "EE" |
| Išjungimas po aliarmo, vartotojas: <v> | E458 | "OR" |
| Vartotojas <v> neseniai įjungė sistemą | E459 | "CR" |
| Klaviatūra surinktas negaliojantis signalizacijos valdymo kodas | E461 | "JA" |
| Vartotojas <v> prailgino automatinio įjungimo laiką | E464 | "CE" |
| Įrenginys išjungtas (501) | E501 | "RL" |
| Įrenginys išjungtas (520) | E520 | "RO" |
| Bevielis jutiklis zonoje: <z> išjungtas (552) | E552 | "YS" |
| Zonos <z> stebėjimas laikinai išjungtas | E570 | "UB" |
| Zonos <z> stebėjimas laikinai išjungtas | E571 | "FB" |
| Zonos <z> stebėjimas laikinai išjungtas | E572 | "MB" |
| Zonos <z> stebėjimas laikinai išjungtas | E573 | "BB" |
| Vartotojas <v> laikinai išjungė zonų grupės stebėjimą | E574 | "CG" |
| Zonos <z> stebėjimas laikinai išjungtas | E576 | "UB" |
| Zonos <z> stebėjimas po išjungimo vėl įjungtas | E577 | "UB" |
| Vent zonos stebėjimas laikinai išjungtas | E579 | "UB" |
| Rankinis testavimo pranešimas | E601 | "RX" |
| Periodinis testavimo pranešimas | E602 | "RP" |
| Sisteminis įvykis (605) | E605 | "JL" |
| Sisteminis įvykis (606) | E606 | "LF" |
| Vartotojas <v> aktyvavo jutiklių patikrą | E607 | "TS" |
| Periodinis testavimo pranešimas su gedimu | E608 | "RY" |
| Sisteminis įvykis (622) | E622 | "JL" |
| Sisteminis įvykis (623) | E623 | "JL" |
| Vartotojas <v> nustatė naują sistemos laiką | E625 | "JT" |
| Netikslus Laikas/Data | E626 | "JT" |
| Pradėtas sistemos programavimas | E627 | "LB" |
| Sistemos programavimas baigtas | E628 | "LS" |
| Sisteminis įvykis (631) | E631 | "JS" |
| Sisteminis įvykis (632) | E632 | "JS" |
| Sistema neaktyvi (654) | E654 | "CD" |
| Medicininis pavojus atsistatė | R100 | "MH" |
| Asmeninis pavojus atsistatė | R101 | "QH" |
| Nebėra gaisro aliarmo zonoje: <z> | R110 | "FH" |
| Zonos <z> vandens srauto jutiklis po pavojaus atsistatė | R113 | "SH" |
| Užpuolimas zonoje: <z> atsistatė | R120 | "PH" |
| Užpuolimo signalą atšaukė vartotojas <v> | R121 | "HH" |
| Užpuolimas zonoje: <z> atsistatė | R122 | "PH" |
| Užpuolimas zonoje: <z> atsistatė | R123 | "PH" |
| Užpuolimas zonoje: <z> atsistatė | R124 | "HH" |
| Užpuolimas zonoje: <z> atsistatė | R125 | "HH" |
| Zonos <z> jutiklis po pavojaus atsistatė | R130 | "BH" |
| Zonos <z> jutiklis po pavojaus atsistatė | R131 | "BH" |
| Zonos <z> jutiklis po pavojaus atsistatė | R132 | "BH" |
| Zonos <z> jutiklis po pavojaus atsistatė | R133 | "BH" |
| Zonos <z> jutiklis po pavojaus atsistatė | R134 | "BH" |
| Zonos <z> jutiklis po pavojaus atsistatė | R135 | "BH" |
| Zonos <z> jutiklis po sabotažo pavojaus atsistatė | R137 | "TA" |
| Zonos <z> jutiklis po pavojaus atsistatė | R140 | "UH" |
| Nebėra sistemos gedimo (143) | R143 | "UR" |
| Zonos <z> jutiklis po sabotažo pavojaus atsistatė | R144 | "TR" |
| Zonos <z> jutiklis po sabotažo pavojaus atsistatė | R145 | "TR" |
| Zonos <z> jutiklis po pavojaus atsistatė | R146 | "BH" |
| Zonos <z> jutiklis po pavojaus atsistatė | R150 | "UH" |
| Zonos <z> dujų jutiklis po pavojaus atsistatė | R151 | "GH" |
| Zonos <z> vandens nuotėkio jutiklis po pavojaus atsistatė | R154 | "WH" |
| Atsistatymas: Folijos trūkis zonoje: <z> | R155 | "BH" |
| Sensoriaus <n> temperatūra normalizavosi | R158 | "KH" |
| Sensoriaus <n> temperatūra normalizavosi | R159 | "ZH" |
| Zonos <z> CO dujų jutiklis po pavojaus atsistatė | R162 | "GH" |
| Nebėra priešgaisrinės zonos <z> gedimo | R200 | "FV" |
| Aliarmo atkūrimo stebėjimas | R220 | "BH" |
| Nebėra sistemos gedimo (300) | R300 | "YA" |
| Maitinimas kintama įtampa atsikūrė | R301 | "AR" |
| Akumuliatorius įkrautas | R302 | "YR" |
| Nebėra sistemos gedimo (304) | R304 | "YG" |
| Sistemos atstatymas atkurtas zonoje: <z> | R305 | "RR" |
| Akumuliatoriaus gedimas atsistatė (309) | R309 | "YR" |
| Nebėra įžeminimo gedimo | R310 | "UR" |
| Akumuliatorius po gedimo vėl veikia | R311 | "YR" |
| Maitinimo šaltinio srovė vėl normali (312) | R312 | "YQ" |
| Nebėra sirenos arba relės gedimo (320) | R320 | "RO" |
| Nebėra sistemos gedimo (321) | R321 | "YH" |
| Nebėra sistemos gedimo (330) | R330 | "ER" |
| Nebėra sistemos gedimo (332) | R332 | "ER" |
| Nebėra sistemos gedimo (333) | R333 | "ER" |
| Nebėra sistemos gedimo (336) | R336 | "VR" |
| Nebėra sistemos gedimo (338) | R338 | "ER" |
| Nebėra sistemos gedimo (341) | R341 | "ER" |
| Nebėra sistemos gedimo (342) | R342 | "ER" |
| Nebėra sistemos ryšio klaidos (350) | R350 | "YK" |
| Nebėra sistemos gedimo (344) | R344 | "XH" |
| Nebėra sistemos ryšio klaidos (351) | R351 | "LR" |
| Nebėra sistemos ryšio klaidos (352) | R352 | "LR" |
| Nebėra sistemos gedimo (353) | R353 | "YK" |
| Nebėra sistemos ryšio klaidos (354) | R354 | "YK" |
| Nebėra sistemos gedimo (355) | R355 | "UJ" |
| Nebėra priešgaisrinės zonos <z> gedimo | R373 | "FJ" |
| Nebėra gedimo zonoje: <z> | R374 | "EA" |
| Nebėra gedimo zonoje: <z> | R380 | "UJ" |
| Atkurtas ryšys su bevieliu zonos <z> jutikliu | R381 | "UR" |
| Nebėra bevielio modulio gedimo (382) | R382 | "BR" |
| Zonos <z> jutiklis po sabotažo pavojaus atsistatė | R383 | "TR" |
| Atsistatė baterija bevielėje zonoje: <z> | R384 | "XR" |
| Nebėra gedimo zonoje: <z> (391) | R391 | "NS" |
| Nebėra gedimo zonoje: <z> (393) | R393 | "NS" |
| Vartotojas <v> įjungė sistemą | R400 | "CL" |
| Vartotojas <v> įjungė sistemą | R401 | "CL" |
| Automatinis įjungimas | R403 | "CA" |
| Nuotolinis įjungimas <v> kodu | R407 | "CL" |
| Greitas įjungimas | R408 | "CL" |
| Nuotoliniu būdu įjungta Saugoma | R409 | “CS” |
| Vartotojas <v> įjungė STAY režimą | R441 | "CG" |
| Ankstyvas įjungimas <v> kodu | R451 | “CK” |
| Vėlyvas išjungimas <v> kodu | R452 | “CJ” |
| Vartotojui <v> nepavyko išjungti sistemos | R454 | “CI” |
| Dalinis įjungimas kodu: <v> | R456 | "CG" |
| Įrenginys įjungtas (501) | R501 | "RG" |
| Įrenginys įjungtas (520) | R520 | "RC" |
| Vartotojas <v> neseniai išjungė sistemą | R459 | “CR” |
| Bevielis jutiklis zonoje: <z> įjungtas (552) | R552 | "YK" |
| Zonos <z> stebėjimas po išjungimo vėl įjungtas | R570 | "UU" |
| Zonos <z> stebėjimas po išjungimo vėl įjungtas | R571 | "FU" |
| Zonos <z> stebėjimas po išjungimo vėl įjungtas | R572 | "MU" |
| Zonos <z> stebėjimas po išjungimo vėl įjungtas | R573 | "BU" |
| Vartotojas <v> vėl įjungė zonų grupės stebėjimą | R574 | "CF" |
| Zonos <z> stebėjimas po išjungimo vėl įjungtas | R576 | "UU" |
| Zonos <z> stebėjimas po išjungimo vėl įjungtas | R577 | "UU" |
| Vent zonos stebėjimas po išjungimo vėl įjungtas | R579 | "UU" |
| Vartotojas <v> išjungė jutiklių patikrą | R607 | "TE" |
| Vartotojas <v> nustatė naują sistemos laiką | R625 | "JT" |
| Sistema aktyvi (654) | R654 | "CD" |
