# GSM/Ethernet komunikatorius GET

<div style="text-align: center;">
  <img src="./image1.webp" alt="GET komunikatoriaus priekinės dalies nuotrauka: TRIKDIS logotipas, viršuje antenos jungtis, indikatorių žymos NETWORK LTE, NETWORK LAN, DATA, POWER, TROUBLE ir INTERFACE, gnybtų žymos +12 VDC, -12 VDC, CLK, DATA, 1 I/O, 2 I/O, COM, A 485, B 485, taip pat atskiros LAN ir TIP, RING gnybtų kaladėlės." width="400">
</div>

## Aprašymas

Komunikatorius GET skirtas perduoti įvykių pranešimus iš centralės į CSP ir Protegus2 programėlę.

GET komunikatorių galima tiesiogiai prijungti prie centralės klaviatūros magistralės arba nuosekliosios magistralės (DSC, Paradox, UTC Interlogix (CADDX), Texecom, Innerrange, Honeywell) arba prie centralės telefono komunikatoriaus (kuris palaiko DTMF tonais perduodamą Contact ID arba SIA FSK).

Komunikatorius perduoda visą informaciją apie įvykius į saugos tarnybos stebėjimo pulto (CSP) imtuvą.

Komunikatorius GET taip pat veikia su Protegus2 programėle. Su Protegus2 vartotojai gali nuotoliniu būdu valdyti signalizaciją ir gauti pranešimus apie apsaugos sistemos įvykius. Programėlė Protegus2 suderinama su visomis įvairių gamintojų centralėmis, kuriuos palaiko GET komunikatorius. Komunikatorius gali perduoti pranešimus apie įvykius į saugos tarnybos centrini stebėjimo pultą (CSP) ir vienu metu veikti su Protegus2.

**Savybės**

Prijungiamas prie centralės nuosekliosios arba klaviatūros sąsajos arba telefoninės linijos (TIP/RING).

DSC centrales galima prijungti kartu prie klaviatūros magistralės ir prie centralės TIP/RING gnybtų. Klaviatūros magistralė naudojama centralei valdyti ir jos būsenai stebėti, o įvykiai siunčiami su pačios centralės Contact ID arba SIA kodais.

Siunčia įvykius į stebėjimo pulto imtuvą:

- Siunčia įvykius į TRIKDIS programinius arba aparatūrinius imtuvus, kurie dirba su bet kuria stebėjimo programa.

- Gali siųsti įvykius į SIA DC-09 imtuvus.

- Gali siųsti įvykius į SUR-GARD imtuvus. Priede yra kodų (Contact ID į SIA) keitimo lentelė.

- Ryšio stebėjimas siunčiant PING užklausą į IP imtuvą kas 30 sekundžių (arba kitu nustatytu periodu).

- Atsarginis kanalas, kuris bus naudojamas nutrūkus ryšiui pirminiu kanalu.

- Įgalinus lygiagrečius ryšio kanalus, įvykiai bus siunčiami į du imtuvus vienu metu.

- Kai įjungta *Protegus* paslauga, įvykiai visų pirma siunčiami į CSP ir tik po to programėlės naudotojams.

Veikia su Protegus2 programėle:

- “*Push*” ir specialūs garso įspėjimai apie įvykius.

- Nuotolinis sistemos įjungimas/išjungimas.


- Nuotolinis prijungtų įrenginių valdymas (šviesų, vartų, kondicionieriaus, šildymo, pievutės laistymo ir kt.).

- Skirtingos vartotojų teisės administratoriui, instaliuotojui ir vartotojui.

**Informuoja vartotojus:**

- Vartotojus galima informuoti apie įvykius su Protegus2 programėle.

**Valdomi išėjimai ir įėjimai:**

- 2 universalūs I/O gnybtai, kuriuos galima nustatyti kaip įėjimo (IN) arba išėjimo (OUT) gnybtus.

- Išėjimai valdomi su Protegus2 programėle.

**Greitai sukonfigūruojamas:**

- Nustatymai gali būti išsaugoti į failą ir greitai įrašyti į kitus komunikatorius.

- Du prieigos prie nustatymų lygiai: instaliuotojui ir CSP administratoriui.

- Nuotolinis konfigūravimas ir programinės įrangos atnaujinimas.

### Suderinamų centralių sąrašas

| Gamintojas | Modelis |
|------------|---------|
| DSC® | <u>PC585</u>, <u>PC1404</u>, <u>PC1565</u>, <u>PC1616</u>, <u>PC1832</u>, <u>PC1864</u>, <u>PC5020</u> |
| PARADOX® | <u>SPECTRA SP4000</u>, <u>SP5500</u>, <u>SP6000</u>, <u>SP7000</u>, <u>SP65</u>, <u>SP5500+</u>, <u>SP6000+</u>, <u>SP7000+</u> |
| PARADOX® | <u>MAGELLAN MG5000</u>, <u>MG5050</u>, <u>MG5050E</u>, <u>MG5050+</u>, <u>MG5075</u> |
| PARADOX® | <u>DIGIPLEX EVO48</u>, <u>EVO192</u>, <u>EVOHD</u>, <u>EVOHD+</u> |
| PARADOX® | SPECTRA 1727, 1728, 1738 |
| PARADOX® | ESPRIT E55 |
| UTC Interlogix® | <u>NetworX (Caddx) NX-4v2</u>, <u>NX-6v2</u>, <u>NX-8v2</u>, <u>NX-8e</u> |
| Texecom® | <u>Premier 24</u>, <u>48</u>, <u>88</u>, <u>168</u>, <u>640</u> /​ <u>Premier Elite 12</u>, <u>24</u>, <u>48</u>, <u>64</u>, <u>88</u>, <u>168</u>, <u>640</u> |
| Innerrange® | Inception, Integriti |
| Honeywell® | <u>Ademco Vista-15</u>, <u>Ademco Vista-20</u>, <u>Ademco Vista-48</u> |

\***<u>Pabraukta</u>** – centralės, kurios tiesiogiai valdomos komunikatoriaus. Tiesiogiai valdomų PARADOX centralių veikimo programos versija turi būti ne žemesnė nei V.4.

DSC centrales galima prijungti tik prie klaviatūros magistralės arba kartu prie klaviatūros magistralės ir TIP/RING gnybtų (žr. p. 3.2.1).

\*Kitų gamintojų centrales prijunkite su komunikatoriumi GET naudojant centralės gnybtus TIP RING.

### Komunikatoriaus modelio tipas

Ši instrukcija skirta LTE komunikatoriaus modeliams.

### Techniniai parametrai

| Parametras | Aprašymas |
|------------|-----------|
| Prisijungimas prie tinklo | LTE /​ Ethernet |
| Prisijungimas prie centralės | Nuoseklioji magistralė arba klaviatūros magistralė arba fiksuotojo ryšio komunikatoriaus (TIP RING gnybtai) |
| Universalus įėjimas/​išėjimas [I/​O] | 2 vnt., nustatomas kaip įėjimas IN, kurio tipas: NC;​ NO;​ NC/​EOL;​ NO/​EOL;​ NC/​DEOL;​ NO/​DEOL. (2,2 kΩ);​ arba išėjimas OUT: atviro kolektoriaus (OC) tipas, iki 0,15 A, 30 V DC maks. |
| Modemas EG915U-EU /​ (Europe) | LTE FDD: B1/​B3/​B5/​B7/​B8/​B20/​B28 |
| Modemas EG915U-EU /​ (Europe) | GSM: B2/​B3/​B5/​B8 |
| Modemas EG915U-LA /​ (Latin America) | LTE FDD: B2/​B3/​B4/​B5/​B7/​B8/​B28/​B66 |
| Modemas EG915U-LA /​ (Latin America) | GSM: B2/​B3/​B5/​B8 |
| Modemas BG95-M5 (Cat M1) | LTE-FDD: B1/​B2/​B3/​B4/​B5/​B8/​B12/​B13/​B18/​B19/​B20/​B25/​B26/​B27/​B28/​B66/​B85 |
| Modemas BG95-M5 (Cat M1) | EGPRS: 850/​900/​1800/​1900 MHz |
| Maitinimo įtampa | 10-18 V nuolatinės srovės |
| Naudojama srovė | Iki 100 mA (budėjimo režime) /​ Iki 300 mA (duomenų siuntimo metu) |
| Perdavimo protokolai | TRK8, DC-09_2007, DC-09_2012, TL150 |
| Pranešimo šifravimas | AES 128 |
| Atmintis | Iki 60 pranešimų |
| Veikimo konfigūravimas | Su kompiuterine programa TrikdisConfig nuotoliniu būdu arba lokaliai per USB-C |
| Darbo aplinkos sąlygos | Temperatūra nuo -10 °C iki +50 °C, santykinė drėgmė – iki 80%, prie +20 °C |
| Komunikatoriaus matmenys | 113 x 70 x 25 mm |
| Svoris | 110 g |

### Komunikatoriaus elementai

1.  GSM antenos SMA jungtis.

2.  Šviesos indikatoriai.

3.  Priekinio dangtelio atidarymo anga.

4.  Gnybtai laidų prijungimui.

5.  Mygtukas „RESET“.

6.  SIM2 kortelės laikiklis.

7.  SIM1 kortelės laikiklis.

8.  USB-C jungtis komunikatoriui programuoti.

9.  Lizdas RJ45 LAN kabelio prijungimui.

<img alt="GET komunikatoriaus elementai su numeruotomis rodyklėmis. Kairėje, uždarame korpuse: 1 – GSM antenos SMA jungtis, 2 – šviesos indikatoriai, 3 – priekinio dangtelio atidarymo anga. Dešinėje, atvirame korpuse su plokšte: 4 – gnybtai laidų prijungimui, 5 – mygtukas „RESET“, 6 – SIM2 kortelės laikiklis, 7 – SIM1 kortelės laikiklis, 8 – USB-C jungtis programavimui, 9 – RJ45 LAN kabelio lizdas." src="./image4.webp" style="width:4.926676509186351in;height:3.24000656167979in" />

### Išorinių kontaktų paskirtis

| Gnybtas | Aprašymas |
|---------|-----------|
| +12 VDC | maitinimo gnybtas (10-18 V nuolatinės srovės teigiamas gnybtas) |
| -12 VDC | maitinimo gnybtas (10-18 V nuolatinės srovės neigiamas gnybtas) |
| CLK | Nuosekliojo prievado gnybtai tiesioginiam prijungimui prie centralės |
| I/​O 1 | 1as įėjimo/​išėjimo gnybtas (gamyklinis nustatymas - OUT) |
| I/​O 2 | 2as įėjimo/​išėjimo gnybtas (gamyklinis nustatymas – OUT) |
| COM | Bendras (neigiamas) |
| A 485 | Nenaudojamas |
| LAN | Lizdas RJ45 LAN kabelio prijungimui |
| TIP | Gnybtas sujungiamas su apsaugos centralės TIP gnybtu |
| RING | Gnybtas sujungiamas su apsaugos centralės RING gnybtu |

### Šviesinė veikimo indikacija

| Indikatorius | Būklė | Aprašymas |
|--------------|-------|-----------|
| NETWORK LTE | Nešviečia | Nėra ryšio su GSM tinklu. |
| NETWORK LTE | Geltonas mirksi | Jungiasi prie GSM tinklo. |
| NETWORK LTE | Šviečia žalia ir mirksi geltona | Komunikatorius prisijungė prie GSM tinklo. Pakankamas GSM signalo stiprumas 4G ryšiui yra3 lygis (trys geltoni sumirksėjimai). |
| NETWORK LAN | Nešviečia | Neprijungtas prie kompiuterinio tinklo |
| NETWORK LAN | Šviečia žaliai | Komunikatorius prisijungė prie kompiuterinio tinklo. |
| DATA | Nešviečia | Nėra neišsiųstų įvykių pranešimų. |
| DATA | Šviečia žaliai | Yra neišsiųstų pranešimų. |
| DATA | Mirksi žaliai | (Konfigūravimo režimas) duomenys perkeliami į komunikatorių arba iš jo. |
| POWER | Nešviečia | Nėra maitinimo. |
| POWER | Šviečia žalia | Maitinimo įtampa yra pakankama. |
| POWER | Šviečia geltona | Maitinimo įtampa yra nepakankama (≤11.5 V). |
| POWER | Šviečia žalia ir mirksi geltona | (Konfigūravimo režimas) komunikatorius parengtas konfigūravimui. |
| POWER | Šviečia geltona | (Konfigūravimo režimas) nėra ryšio su kompiuteriu. |
| TROUBLE | Nešviečia | Komunikatorius veikia gerai, be nesklandumų. |
| TROUBLE | 1 oranžinis arba raudonas mirksnis | Prisijungimo klaida „fiziniame“ lygmenyje (PHY Link status error), patikrinti LAN kabelį |
| TROUBLE | 2 oranžiniai arba raudoni mirksniai | SIM1 kortelės klaida |
| TROUBLE | 3 oranžiniai arba raudoni mirksniai | SIM2 kortelės klaida |
| TROUBLE | 7 oranžiniai arba raudoni mirksniai | Nėra ryšio su centrale (tik serial šynai) |
| INTERFACE | - | Nenaudojama |

!!! note "Pastaba"
    Ankstesnės gamybos GET komunikatoriuose indikatorius TROUBLE yra oranžinis, o naujesnės gamybos komunikatoriuose raudonas. Mirksnių skaičius abiem atvejais reiškia tą patį.

### Komunikatoriaus GET panaudojimo struktūrinė schema

<img alt="GET panaudojimo struktūrinė schema: apsaugos centralė sujungta su LTE komunikatoriumi GET. Komunikatorius pasiekia internetą per LTE arba per maršrutizatorių. Iš interneto ryšys eina į Protegus serverį, o iš jo – į telefoną su Protegus programėle. Dvikryptis ryšys jungia internetą su apsaugos tarnybos stebėjimo pulto imtuvu; imtuvas perduoda duomenis į Monas MS stebėjimo programinę įrangą." src="./image5.webp" style="width:7.0875in;height:2.9in" />

!!! note "Pastaba"
    Prieš pradėdami įrengimą, įsitikinkite, kad turite:
    
    1.  USB-C tipo kabelį, kuris reikalingas konfigūravimui.
    
    2.  Mažiausiai 4 gyslų kabelį komunikatoriaus prijungimui prie apsaugos
        centralės.
    
    3.  CRP2.4 kabelį Paradox centralių prijungimui prie nuosekliojo prievado.
    
    4.  Plokščią 2,5 mm atsuktuvą.
    
    5.  Pakankamo stiprinimo GSM anteną, jeigu vietoje silpnas ryšys.
    
    6.  Aktyvuotą SIM kortelę (PIN kodo reikalavimas gali būti išjungtas).
    
    7.  Apsaugos centralės, prie kurios bus jungiamas komunikatorius,
        instrukciją.
    
    Reikalingas medžiagas galite užsisakyti iš vietinio platintojo.
## Greitas konfigūravimas su programa *TrikdisConfig*

Žemiau aprašome nustatymus, kuriuos reikia pakeisti, kad komunikatorius pradėtų siųsti pranešimus į Stebėjimo pultą ir kad apsaugos centralę būtų galima valdyti su Protegus2 programėle.

Šiuos nustatymus galite atlikti programėlėje Protegus arba programoje TrikdisConfig; kiekviename skyrelyje pateikti abiejų būdų žingsniai.

=== "Protegus app"

    Komunikatorius turi būti prisijungęs prie interneto ir pridėtas prie jūsų Protegus paskyros (žr. [Apsaugos sistemos pridėjimas Protegus2 programėlėje](#51-apsaugos-sistemos-pridejimas-protegus2-programeleje)). Jei jis dar negali prisijungti, pavyzdžiui, SIM kortelei reikia PIN kodo arba kito APN, pirmiausia atlikite šiuos nustatymus su TrikdisConfig.

    1.  Programėlėje Protegus atidarykite sistemą ir eikite į **Nustatymai → Išplėstiniai nustatymai**.

    2.  Pirmą kartą programėlė parodo įspėjimą **Tęskite atsargiai**. Paspauskite **Prisiimti riziką ir tęsti**. Jei pažymėsite **Daugiau nerodyti.**, kitą kartą įspėjimo nebus.

        ![Programėlė Protegus, „Išplėstiniai nustatymai“: įspėjimas „Tęskite atsargiai“, kad šie nustatymai skirti tik profesionalams, žymimasis langelis „Daugiau nerodyti.“ ir mygtukas „Prisiimti riziką ir tęsti“.](./protegus-app/get-advanced-intro-phone.webp){ .trik-mob-img }

    3.  Programėlė nuskaito komunikatoriaus nustatymus. Jei atsiranda laukelis **Prieigos kodas**, įveskite komunikatoriaus Protegus Cloud prieigos kodą (gamyklinis – 123456).

    4.  Pakeiskite toliau aprašytus nustatymus ir paspauskite **Įrašyti**, kad jie būtų įrašyti į komunikatorių.

    !!! note "Pastaba"
        Programėlė Protegus palaiko GET, kurio programinės įrangos versija yra 1.08 arba naujesnė.

=== "TrikdisConfig"

    1.  Parsisiųskite konfigūravimo programą TrikdisConfig iš [www.trikdis.lt](http://www.trikdis.lt) ([tiesioginė nuoroda](https://drive.google.com/uc?export=download&id=1yXhcBs9oGJ6_qNTElp77_pmi1miGmpQV)), ir ją įdiekite*.*

    2.  Plokščiu atsuktuvu nuimkite komunikatoriui dangtelį kaip parodyta žemiau:

        <img alt="Brėžinys, rodantis, kaip plokščiu atsuktuvu atidaryti komunikatoriaus korpusą: įkišti jį į viršutinį tarpą prie antenos ir atlenkti į išorę, tada įkišti į apatinį tarpą ir atlenkti žemyn. Atskirame vaizde parodyta USB-C jungties vieta plokštės krašte." src="./image6.webp" style="width:6.543346456692913in;height:1.7866699475065617in" />

    3.  Su USB-C kabeliu sujunkite komunikatorių GET su kompiuteriu.

    4.  Paleiskite TrikdisConfig. Programa automatiškai atpažins prijungtą gaminį ir atidarys komunikatoriaus konfigūravimo langą.

    5.  Spustelkite programos mygtuką **Skaityti [F4]**, kad ji pateiktų esamas komunikatoriaus veikimo parametrų reikšmes. Jei atsivers administratoriaus arba instaliatoriaus kodo įvedimo reikalavimo langelis, įveskite 6 skaitmenų kodą.

### Nustatymai ryšiui su Protegus2 programėle

=== "Protegus app"

    Programėlėje Protegus atidarykite **Nustatymai → Išplėstiniai nustatymai** ir nustatykite:

    1.  **Centralės nustatymai → TLF** (komunikatorius prijungtas prie centralės TIP/RING gnybtų): parametrui **Apsaugos centralės modelis** pasirinkite **AUTO**.

    2.  **Centralės nustatymai → Serijinė magistralė** (komunikatorius prijungtas prie klaviatūros magistralės arba nuosekliosios magistralės): parametrui **Apsaugos centralės modelis** pasirinkite savo centralės modelį.

    3.  Tame pačiame lange įjunkite **Nuotolinis įjungimas/išjungimas**, jei norite, kad vartotojai galėtų valdyti centralę programėlėje Protegus su savo klaviatūros kodu. Šis nustatymas rodomas tik tiesiogiai valdomoms centralėms.

    4.  Paradox centralių tiesioginiam valdymui užpildykite laukelį **PC atsisiuntimo slaptažodis**, o Texecom centralių – **Apsaugos centralės UDL slaptažodis**. Slaptažodis turi sutapti su slaptažodžiu, kuris įvestas centralėje.

    5.  **Vartotojų pranešimai → Debesija**: įjunkite jungiklį **Įjungta** ir pakeiskite kodą laukelyje **Debesijos prieigos kodas**, jei norite, kad vartotojų prašytų jį įvesti pridedant sistemą programėlėje Protegus (gamyklinis – 123456).

    6.  **Tinklo nustatymai → LAN** (komunikatorius prijungtas prie LAN tinklo): įjunkite **Naudoti DHCP**.

    7.  **Tinklo nustatymai → SIM** ir **SIM2** (kiekvienai įdėtai SIM kortelei): įveskite **SIM kortelės PIN** ir **APN**. Patikrinkite, ar **DNS1** ir **DNS2** atitinka tuos, kuriuos palaiko jūsų interneto tiekėjas.

    8.  **Perdavimas į CSP → CSP nustatymai → Raportavimo rėžimas**: nustatykite **Pagrindinis tipas**, **Backup type** ir **Backup type 2**, t. y. kokia eilės tvarka komunikatorius naudoja **LAN**, **SIM** (SIM1) ir **SIM2**.

    9.  Paspauskite **Įrašyti**.

    Kai DSC centralė prijungta ir prie klaviatūros magistralės, ir prie TIP/RING gnybtų, lange **Centralės nustatymai → TLF** parametrui **Apsaugos centralės modelis** pasirinkite **AUTO**, o DSC centralės modelį pasirinkite lange **Centralės nustatymai → Serijinė magistralė**. Įjunkite **Nuotolinis įjungimas/išjungimas**, kad centralę būtų galima valdyti programėlėje Protegus. Žr. p. 3.2.1.2.

    !!! note "Pastaba"
        Kad veiktų tiesioginis centralės valdymas, reikės pakeisti centralės nustatymus. Kaip tai padaryti, aprašyta skyriuje 4.1 „Centralės programavimas kai komunikatorius yra prijungtas prie centralės nuosekliosios magistralės arba prie klaviatūros magistralės“.

=== "TrikdisConfig"

    Programoje TrikdisConfig nustatykite:

    **Lange „Centralės sąsaja“:**

    <img alt="TrikdisConfig langas „Centralės sąsaja“: 1 numeriu pažymėtoje „Tip/Ring sąsaja“ grupėje laukas „Komunikacijos protokolas“ nustatytas į „2. AUTO“." src="./image7.webp" style="width:7.086614173228346in;height:1.6181102362204725in" />

    1.  Jei komunikatorius prijungtas prie centralės TIP/RING gnybtų, tuomet reikia nustatyti „**AUTO**“.

    <img alt="TrikdisConfig langas „Centralės sąsaja“: „Komunikacijos protokolas“ nustatytas į „1. DISABLED“. „Data/CLK sąsaja“ grupėje 2 numeriu pažymėtas „Centralės modelis“ – „6. PARADOX SP+/MG+“; 3 numeriu – pažymėta „Nuotolinis centralės valdymas“; 4 numeriu – „Centralės PC download slaptažodis“ laukas." src="./image8.webp" style="width:7.086614173228346in;height:2.0236220472440944in" />

    Kai komunikatorius yra prijungtas prie centralės klaviatūros magistralės arba nuosekliosios magistralės.

    2. Pasirinkite „**Centralės modelį“**, kurį jungsite prie komunikatoriaus.

    2.  Pažymėkite varnele „**Nuotolinis centralės valdymas“**, jei norite, kad vartotojai galėtų valdyti centralę Protegus2 programėlėje su savo klaviatūros kodu. Šis nustatymas rodomas tiesiogiai valdomoms centralėms.

    3.  Paradox ir Texecom centralių tiesioginiam valdymui įveskite „**Centralės PC download slaptažodį“**. Jis turi sutapti su slaptažodžiu, kuris įvestas centralėje.

    Kai DSC centralė prijungta ir prie klaviatūros magistralės, ir prie TIP/RING gnybtų, lauke „**Komunikacijos protokolas**“ nustatykite „**AUTO**“, o lauke „**Centralės modelis**“ pasirinkite DSC centralės modelį. Pažymėkite „**Nuotolinis centralės valdymas**“, kad centralę būtų galima valdyti su Protegus2. Žr. p. 3.2.1.2.

    !!! note "Pastaba"
        Kad veiktų tiesioginis centralės valdymas, reikės pakeisti centralės
        nustatymus. Kaip tai padaryti aprašyta skyriuje 4.1 „Centralės
        programavimas kai komunikatorius yra prijungtas prie centralės
        nuosekliosios magistralės arba prie klaviatūros magistralės". Šiame
        skyriuje aprašyta ir kaip pakeisti „**Centralės PC download/UDL
        slaptažodį**".
    **Lango „Pranešimai vartotojui“ kortelėje „PROTEGUS servisas“:**

    <img alt="TrikdisConfig programos langas „Pranešimai vartotojui“, kortelė „PROTEGUS servisas“: pažymėtas langelis „Leisti prisijungti“ (5); laukas „PROTEGUS Cloud prieigos kodas“ (6) užpildytas." src="./image9.webp" style="width:7.086614173228346in;height:1.9763779527559056in" />

    5. Pažymėkite varnele „**Leisti prisijungti“** prie Protegus serviso.

    6.  Pakeiskite prisijungimo prie „**PROTEGUS Cloud prieigos kodą“**, jeigu norite, kad vartotojų prašytų jį suvesti pridedant sistemą Protegus2 programėlėje (gamyklinis – 123456).

    **Lange „Tinklo nustatymai“:**

    <img alt="TrikdisConfig programos langas „Tinklo nustatymai“, kortelė „LAN“, grupė „Ethernet parinktys“: langelis „Naudoti DHCP“ (7) pažymėtas." src="./image10.webp" style="width:7.086614173228346in;height:1.7834645669291338in" />

    Šiuos nustatymus reikia atlikti, jei komunikatorius prijungtas prie LAN tinklo.

    7. Pažymėkite varnele **„Naudoti DHCP“** režimą, kad komunikatorius automatiškai nuskaitytų kompiuterinio tinklo nustatymus (potinklio kaukę, šliuzą) ir jam būtų priskirtas IP adresas.

    <img alt="TrikdisConfig programos langas „Tinklo nustatymai“, kortelė „SIM1“: laukas „SIM kortelės PIN kodas“ (8) užpildytas, „APN“ (9) įrašyta „internet“, laukai „DNS 1“ (10) ir „DNS 2“ (11) tušti." src="./image11.webp" style="width:7.086614173228346in;height:2.877952755905512in" />

    Jei komunikatoriuje įdėta SIM kortelė (arba dvi SIM kortelės), reikia atlikti šiuos nustatymus.

    8. Įveskite „**SIM kortelės PIN kodą“**.

    9.  Pakeiskite „**APN“** vardą. „**APN“** rasite SIM operatoriaus interneto puslapyje. „**Internet**” yra universalus ir veikia daugelio operatorių tinkluose.

    10.  Gamykliškai nustatytas Google DNS serverio adresas. Nepriklausomai nuo IP nustatymų, įsitikinkite, kad DNS adresai atitinka tuos, kuriuos palaiko jūsų interneto tiekėjas.

    11.  Gamykliškai nustatytas Google DNS serverio adresas. Nepriklausomai nuo IP nustatymų, įsitikinkite, kad DNS adresai atitinka tuos, kuriuos palaiko jūsų interneto tiekėjas.

    **Lange „Pranešimai į CSP“:**

    <img alt="TrikdisConfig langas „Pranešimai į CSP“, skirtukas „Parametrai“: 12 numeriu pažymėtoje grupėje „Siuntimo tvarka“ nustatyta „Pagrindinis“ – LAN, „Atsarginis“ – SIM1, „Atsarginis 2“ – Išjungtas." src="./image12.webp" style="width:7.086614173228346in;height:1.968503937007874in" />

    12. Parinkčių grupėje „**Siuntimo tvarka**“ nustatomi parametrai, kaip komunikatorius siųs pranešimus į CSP ir į Protegus2. Eilės tvarka nustatomi ryšio tipai. Nepavykus jungtis pirminiu ryšio tipu, pereinama į sekantį ir t.t. Jei atsarginiu ryšio tipu pavyko perduoti pranešimą į CSP, tai grįžimą į pagrindinį ryšio tipą bus bandoma atlikti po nustatyto laiko tarpo.

    Baigę konfigūravimą paspauskite mygtuką **Įrašyti [F5]** ir atjunkite USB kabelį.


!!! note "Pastaba"
    Plačiau apie kitus komunikatoriaus GET nustatymus
    TrikdisConfig žr. 6 „TrikdisConfig langų aprašymas".
### Nustatymai ryšiui su Stebėjimo pultu

=== "Protegus app"

    Programėlėje Protegus atidarykite **Nustatymai → Išplėstiniai nustatymai** ir nustatykite:

    1.  **Sistemos nustatymai → Bendri sistemos nustatymai**: įveskite stebėjimo pulto suteiktą **Objekto ID nr.** (0-9, A-F; **nenaudokite FFFE, FFFF**). Jei aparatinės įrangos versija yra x1x1, o programinės įrangos versija 1.31 arba naujesnė, objekto numeris nustatomas kiekvienam kanalui atskirai: **Perdavimas į CSP → CSP nustatymai → Pagrindinis kanalas → Pagrindinės paskyros Nr.** Tai matyti iš lango: jei **Bendri sistemos nustatymai** rodo tik **Laiko nustatymas**, numerį įveskite kanalo nustatymuose.

    2.  **Centralės nustatymai → TLF** (prijungta prie TIP/RING gnybtų): parametrui **Apsaugos centralės modelis** pasirinkite **AUTO**. Arba **Centralės nustatymai → Serijinė magistralė** (prijungta prie klaviatūros magistralės arba nuosekliosios magistralės): parametrui **Apsaugos centralės modelis** pasirinkite savo centralės modelį.

    3.  **Perdavimas į CSP → CSP nustatymai → Pagrindinis kanalas**: įjunkite jungiklį **Įjungta** ir nustatykite:
        - **Komunikacijos tipas**: **IP**.
        - Imtuvo **Domenas ar IP adresas** ir **Prievadas (port)**.
        - **TCP ar UDP**.
        - **Protokolas**: **TRK8** (į TRIKDIS imtuvus), **DC-09_2007** arba **DC-09_2012** (į universalius imtuvus), **TL150** (į imtuvus SUR-GARD).
        - Imtuve nustatytas šifravimo raktas: TRK protokolams – **TRK šifravimo raktas**; DC-09 protokolams įjunkite jungiklį **Įgalinti šifravimo raktą** ir užpildykite laukelį **DC-09 šifravimo raktas**.

    4.  (Rekomenduojama) Tokiu pačiu būdu nustatykite atsarginį kanalą (**Atsarginis kanalas**).

    5.  **Perdavimas į CSP → CSP nustatymai → Raportavimo rėžimas**: nustatykite **Pagrindinis tipas**, **Backup type** ir **Backup type 2**.

    6.  **Tinklo nustatymai → LAN** (prijungta prie LAN tinklo): įjunkite **Naudoti DHCP**. **Tinklo nustatymai → SIM** ir **SIM2** (kiekvienai SIM kortelei): įveskite **SIM kortelės PIN** ir **APN**, patikrinkite **DNS1** ir **DNS2**.

    7.  Paspauskite **Įrašyti**.

=== "TrikdisConfig"

    Programoje TrikdisConfig nustatykite:

    **Lange „Sistemos parinktys“:**

    <img alt="TrikdisConfig langas „Sistemos parinktys“. Skiltyje „Pagrindinės“ paryškintas laukas „Objekto numeris“ su reikšme 561234." src="./image13.webp" style="width:7.086614173228346in;height:1.4251968503937007in" />

    1.  Įrašykite CSP suteiktą „**Objekto numerį**“ (simboliai 0-9, A-F. **Nenaudokite FFFE, FFFF objekto numerių**).

    **Lange „Centralės sąsaja“:**

    <img alt="TrikdisConfig programos langas „Centralės sąsaja“, grupė „Tip/Ring sąsaja“: išskleidžiamajame lauke „Komunikacijos protokolas“ (2) pasirinkta „2. AUTO“." src="./image14.webp" style="width:7.086614173228346in;height:1.6023622047244095in" />

    2. Jei komunikatorius prijungtas prie centralės TIP/RING gnybtų, tuomet reikia nustatyti „**AUTO**“.

    <img alt="TrikdisConfig langas „Centralės sąsaja“. Lauke „Komunikacijos protokolas“ rodoma „1. DISABLED“, o paryškintame lauke „Centralės modelis“ – „6. PARADOX SP+/MG+“." src="./image15.webp" style="width:7.086614173228346in;height:1.9606299212598426in" />

    3. Jei komunikatorius yra prijungtas prie centralės klaviatūros magistralės arba nuosekliosios magistralės. Pasirinkite „**Centralės modelį**“, kuris bus prijungtas prie komunikatoriaus.

    Lange „Pranešimai į CSP“, parinkčių grupėje „Pirminis ryšio kanalas“:

    <img alt="TrikdisConfig langas „Pranešimai į CSP“, skirtukas „CSP nustatymai“. Paryškinti „Pirminis ryšio kanalas“ laukai: „Ryšio būdas“ – „Išjungtas“, „Protokolas“, „Šifravimo raktas“, „Domenas arba IP“, „Prievadas“, „TCP ar UDP“ – „TCP“. Taip pat paryškinti atitinkami „Atsarginio kanalo režimas“ laukai." src="./image16.webp" style="width:7.086614173228346in;height:3.354330708661417in" />

    4. **Ryšio būdas** – pasirinkite **IP** ryšio būdą.

    2.  **Protokolas** – pasirinkite, kuria koduote turėtų būti siunčiami pranešimai: **TRK8** (į TRIKDIS imtuvus), **DC-09_2007** arba **DC-09_2012** (į universalius imtuvus), **TL150** (į imtuvus SUR-GARD).

    3.  **Šifravimo raktas** – įrašykite šifravimo raktą, kuris yra nustatytas imtuve.

    4.  **Domenas arba IP** – įrašykite imtuvo domeno arba IP adresą.

    5.  **Prievadas** – įrašykite imtuvo prievado (*angl. port*) numerį tinkle.

    6.  **TCP arba UDP** – pasirinkite, kuriuo protokolu (TCP arba UDP) bus siunčiami pranešimai.

    7.  (Rekomenduojama) Sukonfigūruokite „**Atsarginio kanalo režimo“** nustatymus.

        <img alt="TrikdisConfig langas „Pranešimai į CSP“, skirtukas „Parametrai“. Skiltyje „Siuntimo tvarka“ paryškinti pasirinkimai: „Pagrindinis“ – LAN, „Atsarginis“ – SIM1, „Atsarginis 2“ – „Išjungtas“." src="./image17.webp" style="width:7.086614173228346in;height:1.9763779527559056in" />

    8.  Parinkčių grupėje „**Siuntimo tvarka**“ nustatomi parametrai, kaip komunikatorius siųs pranešimus į CSP ir į Protegus2. Eilės tvarka nustatomi ryšio tipai. Nepavykus jungtis pirminiu ryšio tipu, pereinama į sekantį ir t.t. Jei atsarginiu ryšio tipu pavyko perduoti pranešimą į CSP, tai grįžimą į pagrindinį ryšio tipą bus bandoma atlikti po nustatyto laiko tarpo.

    **Lange „Tinklo nustatymai“:**

    <img alt="TrikdisConfig programos langas „Tinklo nustatymai“, kortelė „LAN“, grupė „Ethernet parinktys“: langelis „Naudoti DHCP“ (12) pažymėtas." src="./image18.webp" style="width:7.086614173228346in;height:1.7874015748031495in" />

    Šiuos nustatymus reikia atlikti, jei komunikatorius prijungtas prie LAN tinklo.

    12. Pažymėkite varnele **„Naudoti DHCP“** režimą, kad komunikatorius automatiškai nuskaitytų kompiuterinio tinklo nustatymus (potinklio kaukę, šliuzą) ir jam būtų priskirtas IP adresas.

    <img alt="TrikdisConfig programos langas „Tinklo nustatymai“, kortelė „SIM1“: laukas „SIM kortelės PIN kodas“ (13) užpildytas, „APN“ (14) įrašyta „internet“, laukai „DNS 1“ (15) ir „DNS 2“ (16) tušti." src="./image19.webp" style="width:7.086614173228346in;height:2.87007874015748in" />

    Jei komunikatoriuje įdėta SIM kortelė (arba dvi SIM kortelės), reikia atlikti šiuos nustatymus.

    13. Įveskite „**SIM kortelės PIN kodą“**.

    14. Pakeiskite „**APN“** vardą. „**APN“** rasite SIM operatoriaus interneto puslapyje. „**Internet**” yra universalus ir veikia daugelio operatorių tinkluose.

    15. Gamykliškai nustatytas Google DNS serverio adresas. Nepriklausomai nuo IP nustatymų, įsitikinkite, kad DNS adresai atitinka tuos, kuriuos palaiko jūsų interneto tiekėjas.

    16. Gamykliškai nustatytas Google DNS serverio adresas. Nepriklausomai nuo IP nustatymų, įsitikinkite, kad DNS adresai atitinka tuos, kuriuos palaiko jūsų interneto tiekėjas.

    Baigę konfigūravimą paspauskite mygtuką **Įrašyti [F5]** ir atjunkite USB kabelį.


!!! note "Pastaba"
    Plačiau apie kitus komunikatoriaus GET nustatymus
    TrikdisConfig žr. skyrių 6 „TrikdisConfig langų aprašymas".
## Sujungimų schemos, įrengimas ir paleidimas veikti

### Tvirtinimas

1.  Nuimkite viršutinį dangtelį, ištraukite kontaktinių kaladėlių kištukinę dalį.

2.  Įstatykite nano-SIM kortelę.

3.  Išimkite plokštę iš korpuso pagrindo.

4.  Korpuso pagrindą savisriegiais pritvirtinkite pageidaujamoje vietoje.

5.  Įstatykite plokštę į korpuso pagrindą ir įstatykite kontaktines kaladėles.

6.  Prisukite GSM anteną.

7.  Uždarykite viršutinį dangtį.

8.  Jei LAN tinklas bus naudojamas įvykiams perduoti į CSP, tai turi būti prijungtas LAN kabelis prie komunikatoriaus.

<img alt="Brėžinys: kairėje plokštė korpuse; apskritimu pažymėtas fiksatorius apatiniame kairiajame plokštės krašte, o rodyklė nukreipta į kairę. Dešinėje korpuso pagrindas su dviem apskritimais pažymėtomis tvirtinimo angomis." src="./image20.webp" style="width:3.937007874015748in;height:2.015748031496063in" />

<img alt="GET komunikatoriaus plokštės vaizdas iš viršaus: SIM1 lizdas yra netoli centro, SIM2 lizdas – kairiajame krašte. Rodyklės žymi kortelių įdėjimo kryptis." src="./image21.webp" style="width:2.5366721347331582in;height:1.4066699475065616in" />

!!! note "Pastaba"
    Į komunikatorių galima įstatyti vieną arba dvi SIM
    korteles. / Įsitikinkite, kad SIM kortelė yra aktyvuota. / Įsitikinkite,
    kad įjungta mobilaus interneto paslauga, jei bus naudojama
    Protegus2 programėlė arba ryšys su pultu IP kanalu. / Jei norite
    išvengti PIN kodo įvedimo TrikdisConfig, įdėkite SIM kortelę į
    telefoną ir išjunkite PIN kodo užklausos funkciją.

**Montavimas apsaugos centralės korpuse**

Komunikatorius GET turi būti montuojamas apsaugos centralės korpuse, kurio dangtelis apsaugotas nuo atidarymo (angl. *tamper*). Jis tvirtinamas prie vidinės galinės korpuso sienelės pridedama pramonine dvipuse akriline putų juosta. Paviršius turi būti švarus ir sausas, o juostą reikia tvirtai prispausti.

Jei centralės korpuse taip patikimai pritvirtinti negalima, komunikatorių galima montuoti atskirame nuo atidarymo apsaugotame korpuse.

### Komunikatoriaus prie centralės nuosekliosios arba klaviatūros sąsajos prijungimo schemos

Sujunkite komunikatorių su centrale pagal vieną iš žemiau pateiktų prijungimo schemų.

<!-- terminal-label-note -->

!!! note "Pastaba"
    Žemiau pateiktose schemose **+DC** ir **−DC** yra komunikatoriaus gnybtai, pažymėti **+12 VDC** ir **−12 VDC**, o **A RS485** / **B RS485** yra gnybtai, pažymėti **A 485** / **B 485**.

#### DSC

##### Klaviatūros magistralė

<img class="wiring-diagram" alt="Prijungimo schema: DSC centralės klaviatūros sąsaja prie GET. RED jungiamas prie +DC (+12V), BLK – prie -DC, YEL – prie CLK, GRN – prie DATA." src="./wiring-dsc.webp" width="503" height="516" />

!!! note "Pastaba"
    Kai prijungta tik klaviatūros magistralė, komunikatorius gauna iš centralės bendras zonų būsenas ir negali atskirti zonos tipo (gaisro, įsilaužimo, vandens nuotėkio ir kt.). Visi aliarmai perduodami kaip bendras aliarmas, Contact ID E130, o kai kurie stebėjimo pultai tokius įvykius apdoroja kitaip nei iš tikrųjų suveikusios zonos tipo įvykius. Kad įvykiai būtų perduodami su pačios centralės Contact ID arba SIA kodais (pvz., E110 gaisro aliarmui), prijunkite ir TIP/RING gnybtus, žr. p. 3.2.1.2.

##### Klaviatūros magistralė ir TIP/RING

<img class="wiring-diagram" alt="Prijungimo schema: DSC centralė prie GET. Klaviatūros sąsaja: RED jungiamas prie +DC (+12V), BLK – prie -DC, YEL – prie CLK, GRN – prie DATA. Telefoninio komunikatoriaus gnybtai: centralės TIP jungiamas prie GET TIP, centralės RING – prie GET RING." src="./wiring-dsc-tip-ring.webp" width="650" height="547" />

Klaviatūros magistralė naudojama centralei valdyti ir jos būsenai stebėti: per ją nuotoliniu būdu įjungiama ir išjungiama apsauga, gaunamos sričių ir zonų būsenos. Įvykiai perduodami per centralės telefoninį komunikatorių, prijungtą prie TIP/RING gnybtų, todėl jie siunčiami su pačios centralės Contact ID arba SIA kodais. Kol naudojami TIP/RING gnybtai, įvykiai iš klaviatūros magistralės antrą kartą nesiunčiami.

Kai komunikatorius prijungtas prie centralės klaviatūros magistralės ir TIP/RING gnybtų, tuomet lange „**Centralės sąsaja**“ GET reikia nustatyti:

1.  Lauke „**Komunikacijos protokolas**“ nustatykite „**AUTO**“.

2.  Lauke „**Centralės modelis**“ pasirinkite DSC centralės modelį.

3.  Pažymėkite „**Nuotolinis centralės valdymas**“, jei norite, kad vartotojai galėtų valdyti centralę su programėle Protegus2.

DSC centralės telefoninis komunikatorius turi būti užprogramuotas siųsti įvykius, kaip aprašyta p. 4.1.1 „DSC“.

#### PARADOX

##### Nuoseklioji sąsaja

<img class="wiring-diagram" alt="Prijungimo schema: PARADOX centralės nuoseklioji sąsaja prie GET per atskirai užsakomą kabelį EX-CRP2.4. R (raudonas, +12V) jungiamas prie +DC, B (juodas) – prie -DC, Y (geltonas) – prie CLK, G (žalias) – prie DATA." src="./wiring-paradox.webp" width="655" height="516" />

##### Klaviatūros magistralė ir TIP/RING (SP/SP+/MG/MG+)

<img class="wiring-diagram" alt="Prijungimo schema: PARADOX SP, SP+, MG arba MG+ centralė prie GET. Klaviatūros sąsaja: +AUX (+12V) jungiamas prie +DC, -AUX – prie -DC, GRN – prie DATA, YEL – prie CLK. Telefoninis komunikatorius: centralės TIP jungiamas prie GET TIP, centralės RING – prie GET RING." src="./image26.webp" width="650" height="582" />

Šiuo būdu jungiamasi prie centralės klaviatūros magistralės, o ne prie nuosekliosios sąsajos, todėl mokamas Paradox nuosekliosios sąsajos atrakinimas nereikalingas.

!!! note "Pastaba"
    Šiam prijungimui komunikatoriaus programinės įrangos versija turi būti ne žemesnė nei 1.21.

Kai komunikatorius prijungtas prie centralės klaviatūros magistralės ir TIP/RING gnybtų, tuomet GET reikia nustatyti:

1.  Pasirinkite „**AUTO**“.

2.  Pasirinkite „**7. Paradox SP+/MG+ series KeyBus**“ apsaugos centralės modelį.

3.  Pasirinkite „**Nuotolinis centralės valdymas**“, jei norite, kad vartotojai galėtų valdyti centralę su programėle Protegus2 naudodami savo klaviatūros kodą.

4.  Norėdami tiesiogiai valdyti centralę, įveskite „**Centralės PC download slaptažodį**“. Jis turi sutapti su slaptažodžiu, įvestu centralėje.

<img alt="TrikdisConfig langas „Centralės sąsaja“. Paryškinta „Komunikacijos protokolas“ – „2. AUTO“, „Centralės modelis“ – „7. PARADOX SP+/MG+“, pažymėtas „Nuotolinis centralės valdymas“ ir laukas „Centralės PC download slaptažodis“." src="./image27.webp" style="width:7.086614173228346in;height:1.984251968503937in" />

Centralė Paradox turi būti užprogramuota perduoti pranešimus stebėjimo pultui ir nuotoliniam valdymui iš Protegus2, kaip aprašyta p. 4.1.2 „PARADOX“.

#### CADDX

<img class="wiring-diagram" alt="Prijungimo schema: CADDX centralės klaviatūros sąsaja prie GET. POS jungiamas prie +DC (+12V), COM – prie -DC, DATA – prie DATA; CLK nenaudojamas." src="./wiring-caddx.webp" width="492" height="511" />

#### TEXECOM

<img class="wiring-diagram" alt="Prijungimo schema: TEXECOM centralės nuoseklioji sąsaja prie GET jungiama atskirai užsakomu EX-CRP4 kabeliu. R (raudona, +12V) jungiamas prie +DC, B (juoda) – prie -DC, BL (mėlyna) – prie CLK, W (balta) – prie DATA." src="./wiring-texecom.webp" width="668" height="521" />

#### INNERRANGE INCEPTION

<img class="wiring-diagram" alt="Prijungimo schema: INNERRANGE INCEPTION centralė prie GET. VOUT + (+12V) jungiamas prie +DC, VOUT 0V – prie -DC; iš centralės USB jungties per USB kabelį juodas laidas jungiamas prie 0V/-DC linijos, žalias – prie CLK, baltas – prie DATA." src="./wiring-innerrange-inception.webp" width="617" height="489" />

Prijungimui naudokite „Inner Range“ kabelį 993030USB.

#### INNERRANGE INTEGRITI

<img class="wiring-diagram" alt="Prijungimo schema: INNERRANGE INTEGRITI Port 0 prie GET jungiamas Inner Range kabeliu INTG-996795. +DET (+13V) jungiamas prie +DC, GND 5 – prie -DC, Rx 3 – prie CLK, Tx 2 – prie DATA." src="./wiring-innerrange-integriti.webp" width="545" height="488" />

#### Honeywell Vista-15, Vista-20, Vista-48

<img class="wiring-diagram" alt="Prijungimo schema: Honeywell Vista-15, Vista-20 arba Vista-48 centralės klaviatūros sąsaja prie GET. 4 gnybtas jungiamas prie -DC, 5 gnybtas – prie +DC (+12V), 6 gnybtas – prie DATA, 7 gnybtas – prie CLK." src="./wiring-honeywell-vista.webp" width="563" height="520" />

#### Centralė (telefoninis komunikatorius, TIP/RING)

<img class="wiring-diagram" alt="Prijungimo schema: centralė prie GET jungiama per telefoninio komunikatoriaus gnybtus. +AUX jungiamas prie +DC (+12 V), -AUX – prie -DC; centralės TIP jungiamas prie GET TIP, centralės RING – prie GET RING." src="./wiring-control-panel-tip-ring.webp" width="597" height="553" />

### Kominikatoriaus prie centralės jungiklio (angl. keyswitch) zonos prijungimo schema

Vadovaukitės šia schema, jei apsaugos centralė bus valdoma su komunikatoriaus PGM išėjimu įjungiant/išjungiant centralės jungiklio (angl. keyswitch) zoną.

!!! note "Pastaba"
    Komunikatorius GET turi 2 universalius įėjimo/išėjimo gnybtus,
    kuriems galima nustatyti išėjimo OUT (PGM) veikimo režimą. Išėjimai gali
    valdyti dvi apsaugos sistemos sritis. Valdant šiuo būdu,
    TrikdisConfig lange „**Centralės sąsaja**" turi būti nuimta varnelė
    prie „**Nuotolinis centralės valdymas"**. Programėlėje Protegus2
    reikia padaryti nustatymus, kurie aprašyti p. 5.2 „Papildomi nustatymai
    sistemos įjungimui/išjungimui su jungiklio zoną".
Komunikatorius prijungtas prie centralės klaviatūros magistralės arba nuosekliosios magistralės. / Apsaugos įjungimas/išjungimas per jungiklio zoną

<img alt="Prijungimo schema: centralė prie GET. Klaviatūros arba nuoseklioji sąsaja: RED prie + DC (+12V), BLK prie - DC, YEL prie CLK, GRN prie DATA. Jungiklio zonos: 1-a Sritis prie I/O 1, 2-a Sritis prie I/O 2." src="./image28.webp" style="width:3.16000656167979in;height:2.773338801399825in" />

Komunikatorius yra prijungtas prie centralės telefono komunikatoriaus (TIP/RING gnybtų). / Apsaugos įjungimas / išjungimas per jungiklio zoną.

<img alt="Prijungimo schema: centralė prie GET. Maitinimas: +AUX prie + DC (+12 V), -AUX prie - DC. Telefono komunikatorius: centralės TIP prie GET TIP, RING prie RING; susikertantys laidai nesujungti. Jungiklio zonos: 1-a Sritis prie I/O 1, 2-a Sritis prie I/O 2." src="./image29.webp" style="width:3.48000656167979in;height:2.653338801399825in" />

### Įėjimo prijungimo schemos

Komunikatorius turi 2 universalius įėjimo/išėjimo gnybtus, kuriems galima nustatyti įėjimo IN veikimo režimą. Prie įėjimo gnybto galima prijungti NC, NO, NO/EOL, NC/EOL, NO/DEOL, NC/DEOL tipo grandines. Įėjimo tipą galima nustatyti TrikdisConfig lange „**IN/OUT**“ **-> Tipas** arba programėlėje Protegus: **Išplėstiniai nustatymai → IN/OUT**, gnybtas **1** arba **2**, **Tipas**.

NC, NO, NO/EOL, NC/EOL, NO/DEOL, NC/DEOL tipo grandinių laidinių sujungimų schemos:

<img alt="Trys įėjimo grandinės tarp COM ir INx. Normaliai atvira (NO): NO kontaktas; Short – Alarm, Open – Restore. Normaliai uždara (NC): NC kontaktas; Short – Restore, Open – Alarm. NC/EOL 2,2k: NC kontaktas ir nuoseklus 2,2k rezistorius linijos gale; Short – Alarm, Open – Alarm, 2,2k – Restore." src="./image30.webp" style="width:4.921259842519685in;height:1.5590551181102361in" />

<img alt="Trys įėjimo grandinės tarp COM ir INx. NO/EOL 2,2k: rezistorius lygiagrečiai NO kontaktui; Short – Alarm, Open – Alarm, 2,2k – Restore. NO/DEOL: Tamper kontaktas ir nuoseklus 2,2k rezistorius, o kitas 2,2k rezistorius lygiagrečiai NO kontaktui; Short – Tamper, Open – Tamper, 2,2k – Alarm, 3,3k–5,5k – Restore. NC/DEOL: tokia pati rezistorių jungtis su NC kontaktu; Short – Tamper, Open – Tamper, 2,2k – Restore, 3,3k–5,5k – Alarm." src="./image31.webp" style="width:4.921259842519685in;height:1.905511811023622in" />

### Relės prijungimo schema

Nuotoliniu būdu su relės kontaktais galima valdyti (įjungti/išjungti) įvairius elektrinius prietaisus. Komunikatoriaus universaliam įėjimo/išėjimo gnybtui turi būti nustatytas išėjimo OUT veikimo režimas.

<img alt="Prijungimo schema: GET prie relės. Relės ritė: +DC jungiamas prie vieno ritės gnybto, I/O x – prie kito. Relės kontaktai prijungiamam prietaisui: NC, C, NO." src="./image32.webp" style="width:2.1133377077865267in;height:0.92333552055993in" />

### Komunikatoriaus paleidimas veikti

Norint paleisti veikti komunikatorių, reikia įjungti apsaugos centralės maitinimo šaltinį. Turi užsidegti ši GET komunikatoriaus šviesinė indikacija:

- Diodas „POWER“ turi šviesti žaliai (pakankama maitinimo įtampa);

- Diodas „NETWORK LTE“ turi šviesti žaliai ir mirksi geltonai, kai prisiregistravęs prie tinklo.

!!! note "Pastaba"
    Pakankamas LTE signalo lygis - 3 (trys „NETWORK LTE" indikatoriaus
    geltoni mirksniai). / Jeigu suskaičiuojate mažiau geltonų „NETWORK LTE"
    diodo mirksnių, tai GSM signalo lygis nepakankamas. Rekomenduojame arba
    pasirinkti kitą komunikatoriaus įrengimo vietą, arba naudoti jautresnę
    GSM anteną. / Jei šviesinė indikacija kitokia, kad nustatytumėte, kas
    nutikę žiūrėkite skyrių 1.6 „Šviesinė veikimo indikacija". / Jei
    GET indikacija visai nešviečia, patikrinkite maitinimo šaltinį ir
    sujungimus.
## Centralės programavimas

### Centralės programavimas kai komunikatorius yra prijungtas prie centralės nuosekliosios magistralės arba prie klaviatūros magistralės

Žemiau aprašome, kaip reikia programuoti apsaugos centrales, kad komunikatorius GET galėtų nuskaityti centralės pranešimus ir ją tiesiogiai valdyti nuotoliniu būdu.

Jei norite įgalinti nuotolinį centralės valdymą, įsitikinkite, kad yra uždėta varnelė prie „**Nuotolinis centralės valdymas“** TrikdisConfig lange „**Centralės sąsaja**“.

#### DSC

**Klaviatūros magistralė.** DSC centralių programuoti nereikia.

**Klaviatūros magistralė ir TIP/RING.** Užprogramuokite centralės telefoninį komunikatorių, kad jis siųstų įvykius. Lentelė skirta **DSC PowerSeries PC1616** (**PC1832, PC1864**) centralėms. Prie centralės prijungtoje klaviatūroje įeikite į programavimo režimą: [\*][8][montuotojo kodas], tada įveskite skyriaus numerį.

| Skyrius | Reikšmė |
|---------|---------|
| [301] Pirmasis telefono numeris | Bet koks ilgesnis nei keturių skaitmenų numeris be D pradžioje (pvz., 5555555). Su D centralė laukia numerio rinkimo signalo; be D numeris surenkamas greičiau. Komunikatorius atsiliepia į kiekvieną skambutį |
| [310] Sistemos objekto numeris | Keturių skaitmenų objekto numeris ir FF (pvz., 1234FF). Vietoj kiekvieno skaitmens 0 naudokite HEX A |
| [311] 1 srities objekto numeris | Keturių skaitmenų objekto numeris. Vietoj kiekvieno skaitmens 0 naudokite HEX A |
| [350] Komunikatoriaus formatas | 03 (Contact ID) 1-ajam telefono numeriui |
| [351]–[376] Komunikatoriaus skambučių kryptys | Įjunkite reikiamas įvykių grupes 1-ajam telefono numeriui: Alarm/Restore, Opening/Closing, Tamper Alarm/Restore, System Maintenance, Test Transmissions. Ypač patikrinkite Opening/Closing: kai kuriose DSC centralėse ši grupė pagal nutylėjimą išjungta |
| [380] Pirmoji komunikatoriaus parinktis | 1 parinktis ON (komunikatorius įjungtas). 3 parinktis OFF (DTMF rinkimas) |
| [381] Antroji komunikatoriaus parinktis | 7 parinktis OFF (Contact ID pranešimų kodai generuojami automatiškai) |
| [320]–[349] Pranešimų kodai | Bet kokia reikšmė, išskyrus 00, tiems įvykiams, apie kuriuos turi būti pranešama |
| [015] Trečioji sistemos parinktis | 7 parinktis OFF (telefono linijos stebėjimas, TLM, išjungtas) |

!!! note "Pastaba"
    Išjunkite telefono linijos stebėjimą. Jei TLM liks įjungtas, centralė gali rodyti telefono linijos gedimą. TLM gedimo delsa nustatoma skyriuje [377].

!!! note "Pastaba"
    Aukščiau nurodyti skyrių numeriai tinka PC1616, PC1832 ir PC1864 centralėms (įrengimo instrukcija v4.x). Kitų DSC modelių skyrių numeriai gali skirtis; žr. centralės programavimo instrukciją.

#### PARADOX

Paradox centrales reikia programuoti tik tiesioginiam valdymui su Protegus2. Pranešimų nuskaitymui Paradox centralių programuoti nereikia.

Nuotoliniam Paradox centralių valdymui reikia nustatyti PC prisijungimo slaptažodį (angl. „*PC download password*“). Šis slaptažodis turi sutapti su slaptažodžiu, kurį nustatėte TrikdisConfig lange „**Centralės sąsaja**“ uždėjus varnelę „**Nuotolinis centralės valdymas“** atsiradusiame lauke.

Norėdami nustatyti šį slaptažodį, su prie apsaugos centralės prijungta klaviatūrą:

- MAGELLAN, SPECTRA serijose: eikite į ląstelę 911 ir įveskite 4 skaičių PC prisijungimo slaptažodį.

- DIGIPLEX EVO serijai: eikite į ląstelę 3012 ir įveskite 4 skaičių PC prisijungimo slaptažodį.

**Klaviatūros magistralė ir TIP/RING (SP/SP+/MG/MG+).** Centralė taip pat turi būti užprogramuota perduoti pranešimus stebėjimo pultui ir nuotoliniam valdymui iš Protegus2:

| **Ląstelė** |   **Duomenys**   | **Ląstelė** | **Duomenys** |
|:-----------:|:----------------:|:-----------:|:------------:|
|     801     | \*\*\*\*\*\*\*\* |     815     |    123456    |
|     811     |       1111       |     911     |     1234     |
|     812     |       2222       |             |              |

#### TEXECOM

Texecom centrales reikia programuoti tiek pranešimų nuskaitymui, tiek ir nuotoliniam valdymui.

Reikia nustatyti Texecom centralės „**UDL** **passcode“**. Šis slaptažodis turi sutapti su slaptažodžiu, kurį nustatėte TrikdisConfig lange „**Centralės sąsaja**“ uždėjus varnelę „**Nuotolinis centralės valdymas“** atsiradusiame lauke.

Centralę galite programuoti su Texecom programine įranga Wintex. Įveskite „**UDL passcode“** (4 skaičių kodas) lange „**Communication Options“**, skirtuke „**Options“**.

Taip pat galite programuoti ir su prie apsaugos centralės prijungta klaviatūra:

1.  Įveskite 4 skaitmenų instaliuotojo kodą ir paspauskite [**Menu**] mygtuką, kad įeitumėte į programavimo meniu.

2.  Iškart po to paspauskite mygtuką [9].

3.  Paspauskite [7][6], ir tada [2]. Įveskite 4 skaitmenų „**UDL** **passcode“** („**UDL passcode“** turi sutapti su GET komunikatoriaus „**PC prisijungimo slaptažodžiu“**).

4.  Paspauskite [**Yes**] ir išeikite iš programavimo režimo paspaudę [**Menu**].

#### UTC INTERLOGIX(CADDX)

Prie centralės prijungtoje klaviatūroje:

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

Suprogramavę visus nurodytus laukus, paspauskite [**Exit**] du kartus, kad išeitumėte iš programavimo režimo.

#### INNERRANGE

**Innerrange Inception** centralės programinės įrangos versija turi būti **2.3.0.3507-r0** arba aukštesnė.

Centralę turi būti prijungta prie interneto. Prisijunkite prie **Innerrange Inception** centralės surinkę: <https://skytunnel.com.au/inception/SERIALNUMBER>, kur SERIALNUMBER – įvedamas valdiklio serijinis numeris, kuris nurodytas ant centralės korpuso.

Atidarykite langus **Configuration>General>Alarm Reporting**. Parinkčių grupėje **3rd Party Device Configuration** reikia nustatyti:

<img alt="Inception programos langas Alarm Reporting, skiltis 3rd Party Device Configuration. Pažymėta: 1 – įjungtas Enable 3rd Party Device Reporting; 2 – 3rd Party Device Type nustatyta Trikdis; 3 – Serial Port nustatyta Serial Port 1 (Plugged In, In Use By 3rd Party Device)." src="./image33.webp" style="width:6.625984251968504in;height:3.2125984251968505in" />

1.  **Enable 3rd Party Device Reporting** – pažymėti šį lauką.

2.  **3rd Party Device Type** – nustatyti „Trikdis“.

3.  **Serial port** – nustatyti „Serial Port 1 (Plugged In, In Use By 3rd Party Device)“.

4.  Išsaugoti nustatymus ir išeiti iš programos.

#### HONEYWELL ADEMCO VISTA

Programavimas skirtas centralėms **Honeywell Ademco Vista-20** ir **Honeywell Ademco Vista-48**. **Centralės veikimo programos versija turi būti ne žemesnė nei V5.3**. Prie centralės prijungtoje klaviatūroje:

1.  Įeiti į programavimo režimą. Įveskite instaliuotojo kodą [4] [1] [1] [2] ir po to [8] [0] [0] . Arba įjunkite centralės maitinimą. 50 sek. bėgyje, po maitinimo įjungimo, nuspauskite kartu mygtukus [\*] ir [#] (šis metodas taikomas, kai buvo išeita iš programavimo režimo nuspaudžiant klaviatūroje [\*][9][8] ).

2.  Įjunkite CID siuntimą per LRR. Klaviatūroje nuspauskite [\*][2][9][1][#] .

3.  Naudojant „**Nuotolinis centralės valdymas**“ funkcija, leiskite naudoti 2-ą AUI adresą. Klaviatūroje nuspauskite [\*][1][8][9][1][1][#] .

4.  Išeikite iš programavimo režimo. Klaviatūroje nuspauskite [\*][9][9] .

### Centralės programavimas kai komunikatorius prijungtas prie centralės TIP/RING gnybtų

Kad apsaugos centralė siųstų įvykius per telefoninį komunikatorių, jis turi būti įjungtas ir tinkamai sukonfigūruotas. Vadovaudamiesi tam tikros apsaugos centralės programavimo instrukcija, nustatykite centralės telefoninį komunikatorių:

1.  Įjunkite centralės PSTN telefoninį komunikatorių.

2.  Įveskite pulto imtuvo telefono numerį (galite naudoti bet kokį ne trumpesnį nei 4 skaitmenų skaičių. Komunikatorius GET atsilieps centralei skambinant bet kuriuo numeriu).

3.  Pasirinkite DTMF režimą.

4.  Pasirinkite Contact ID ryšio formatą.

5.  Įveskite centralės 4 skaitmenų objekto numerį.

Nustatykite centralės zonos, prie kurios prijungtas GET išėjimas OUT, tipą į jungiklio (angl. keyswitch) zoną apsaugos centralei įjungti/išjungti nuotoliniu būdu.

!!! note "Pastaba"
    Jungiklio zonos tipas gali būti impulsas arba lygis. Komunikatoriaus
    GET valdomas išėjimas OUT numatytai veiks 3 sekundžių impulsiniu
    režimu. Galite pakeisti impulso trukmę arba pakeisti išėjimo režimą į
    lygis Protegus2 nustatymuose. Žr. skyrių 5.2 „Papildomi nustatymai
    sistemos įjungimui/išjungimui su jungiklio zoną".
#### HONEYWELL VISTA CENTRALĖS TELEFONINIO KOMUNIKATORIAUS PROGRAMAVIMAS

Naudodami centralės klaviatūrą, eikite į nurodytas sekcijas ir nustatykite jas taip, kaip nurodyta:

- \*41 - įveskite pulto imtuvo telefono numerį;

- \*43 - įveskite centralės objekto numerį;

- \*47 - nustatykite Toninį rinkimą į [1] ir įveskite numerio rinkimo bandymų kartų skaičių;

- \*48 – Contact ID. Naudojamas numatytasis nustatymas, \*48 turi būti nustatyta 7;

- \*49 - Split / Dual pranešimas. \*49, turi būti nustatyta 5;

- \*50 – Pranešimo apie įsilaužimą siuntimo delsa (neprivaloma). Numatytoji reikšmė yra [2,0], dėl kurios 30 sekundžių bus uždelstas pranešimo apie įvykį siuntimas. Jei norite, kad pranešimas apie įvykį būtų išsiųstas nedelsiant, nustatykite [0,0].

**Išeiti iš programavimo režimo**.

Kai visi reikalingi nustatymai padaryti būtina išeiti iš programavimo režimo. Klaviatūroje surinkite \*99.

#### "HONEYWELL VISTA 48" CENTRALĖS SPECIALIEJI NUSTATYMAI

Jei norite naudoti GET su "**Honeywell Vista 48**" centrale, atlikite toliau nurodytus nustatymus, kaip nurodyta lentelėje:

| Skyrius | Duomenys                         | Skyrius | Duomenys | Skyrius | Duomenys |
|:-------:|----------------------------------|:-------:|:--------:|:-------:|:--------:|
|  \*41   | 1111 (imtuvo telefono numeris)   |  \*60   |    1     |  \*69   |    1     |
|  \*42   | 1111                             |  \*61   |    1     |  \*70   |    1     |
|  \*43   | 1234 (centralės objekto numeris) |  \*62   |    1     |  \*71   |    1     |
|  \*44   | 1234                             |  \*63   |    1     |  \*72   |    1     |
|  \*45   | 1111                             |  \*64   |    1     |  \*73   |    1     |
|  \*47   | 1                                |  \*65   |    1     |  \*74   |    1     |
|  \*48   | 7                                |  \*66   |    1     |  \*75   |    1     |
|  \*50   | 1                                |  \*67   |    1     |  \*76   |    1     |
|  \*59   | 0                                |  \*68   |    1     |         |          |

Kai visi reikalingi nustatymai padaryti, būtina išeiti iš programavimo režimo. Klaviatūroje surinkite \*99.

#### UTC INTERLOGIX(CADDX)

**Interlogix NX-4V2** (**NX-6V2, NX-8V2**) centralės programavimas, kai komunikatorius prijungtas prie centralės TIP/RING gnybtų.

|  | Programavimas iš klaviatūros | Aprašymas |
|--|------------------------------|-----------|
|  | *89713 | Įeikite į programavimo režimą |
|  | 0# |  |
| Location 0 | 0# |  |
| Location 0 | 1*2*3*4*# |  |
| Location 1 | 1# |  |
| Location 1 | 1*2*3*4*# |  |
| Location 2 | 2# |  |
| Location 2 | 1*# |  |
| Location 4 | 4# | Visų zonų LED indikatoriai dega (segment 1) |
| Location 4 | 12345678* | Visų zonų LED indikatoriai dega (segment 2) |
| Location 4 | 12345678*# |  |
| Location 23 | 23# | Visų zonų LED indikatoriai dega (segment 3) |
| Location 23 | ** | Visų zonų LED indikatoriai dega (segment 3) |
| Location 23 | 12345678*# | Visų zonų LED indikatoriai dega (segment 3) |
| Location 37 | 37# | Visų zonų LED indikatoriai dega (segment 3) |
| Location 37 | ** | Visų zonų LED indikatoriai dega (segment 4) |
| Location 37 | 12345678* |  |
| Location 37 | 12345678*# |  |
|  | EXIT EXIT | Išeikite iš programavimo režimo |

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
    Pridedant GET prie Protegus2 patikrinkite, ar:

    1.  Įstatyta aktyvuota SIM kortelė ir įvestas arba išjungtas PIN kodas;
    2.  Arba prijungtas LAN kabelis;
    3.  Įjungta Protegus serviso paslauga. Žr. [Langas „Pranešimai vartotojui“](#65-langas-pranesimai-vartotojui);
    4.  Įjungtas maitinimas („POWER“ LED šviečia žaliai);
    5.  Prisiregistruota prie tinklo („NETWORK LTE“ LED šviečia žaliai ir mirksi geltonai).

3. Paspauskite „**Pridėti sistemą**“ ir įveskite GET „**IMEI/Unikalus ID**“ numerį. Jį rasite ant gaminio ir pakuotės lipduko. Įvedę paspauskite „**Toliau**“.

![Protegus2 programėlės langas „Nuskaityti QR kodą“ sistemai pridėti: tuščias laukas „Unikalus ID“, „ARBA“, mygtukas „Nuskaityti QR kodą“, užrašas „Nuskaitykite QR kodą arba užpildykite teksto lauką.“ ir gaminio lipduko piešinys su pažymėtu QR kodu. Mygtukai „Atšaukti“ ir „Toliau“.](./protegus-app/get-add-system-qr-phone.webp){ .trik-mob-img }

4. Įveskite sistemos „**Pavadinimą**“. Spustelėkite „**Toliau**“.

![Protegus2 langas „Pridėti sistemą“: pavadinimas GET, fono spalvos apskritimas „Fonas“ ir laiko juosta Europe/Vilnius. Mygtukai „Atšaukti“ ir „Toliau“.](./protegus-app/get-add-system-details-phone.webp){ .trik-mob-img }

### Papildomi nustatymai sistemos įjungimui/išjungimui su jungiklio zoną

!!! warning "Svarbu"
    Centralės zonai, prie kurios prijungtas GET išėjimas OUT, turi
    būti nustatytas zonos tipas - jungiklis (angl. keyswitch).
Sekite nurodymus žemiau, jei apsaugos centralė bus valdoma su GET PGM išėjimu įjungiant/išjungiant centralės jungiklio (angl. keyswitch) zoną.

1.  Paspauskite „**Tęsti**“.

![Protegus2 langas „Sistema nėra valdoma nuotoliniu būdu“: komunikatoriaus piešinys šalia susimąsčiusio žmogaus, „Ką reikia žinoti!“ ir paaiškinimas, kad išėjimą reikia prijungti prie apsaugos sistemos įvesties ir sukonfigūruoti Protegus2, kad būtų galima įjungti arba išjungti apsaugą. Mygtukas „Tęsti“.](./protegus-app/get-add-system-indirect-phone.webp){ .trik-mob-img }

2. Įveskite „**Srities pavadinimas**“. Įgalinkite PGM išėjimo valdymą naudodami Protegus2 programėlę.

3.  Pasirinkite "**Impulsas**" arba "**Lygis**", priklausomai nuo to, kaip sukonfigūruotas centralės jungiklio zonos tipas. Jei reikia, galite pakeisti „**Impulso**“ intervalą.
4. Paspauskite „**Išsaugoti**“.

![Protegus2 langas „Pridėti naują sritį“: srities numeris 1, srities pavadinimas „Namai“, automatinio apsaugos įjungimo eilutė (reikšmė nukirpta: „Nena…“), automatinis išjungimas išjungtas, „Valdyti naudojant Protegus2“ įjungta, priskirtas išėjimas PGM1, pasirinktas „Impulsas“ su 3 s trukme, „Lygis“ nepasirinktas. Mygtukai „Atšaukti“ ir „Išsaugoti“.](./protegus-app/get-add-system-area-phone.webp){ .trik-mob-img }

5. Jei apsaugos sistemoje yra kita sritis, tuomet reikia spustelėti „**Spustelėkite, kad pridėtumėte sritį**“. PGM išvesties nustatymas yra panašus į aprašytą aukščiau.

6.  Atlikę nustatymus, spustelėkite mygtuką „**Praleisti**“.

![Protegus2 langas „Sritys“: sritis „Namai“, „Valdoma su: PGM1“, su pašalinimo mygtuku; žemiau pliuso mygtukas ir „Spustelėkite, kad pridėtumėte sritį“. Mygtukai „Praleisti“ ir „Toliau“.](./protegus-app/get-add-system-area-list-phone.webp){ .trik-mob-img }

### Sistemos įjungimas/išjungimas su *Protegus2*

1.  Pagrindiniame lange spustelėkite būsenos piktogramą „Išjungti“.
2.  *Protegus2* gaus pranešimą apie pasikeitusią apsaugos sistemos būseną ir būsenos piktograma pakeis jos būseną.

![Protegus2 pagrindinis GET sistemos langas: „Prijungta“, sritis „Namai“ su būsena „Nežinoma“ ir mygtukais „Įjungti“ ir „Išjungti“, PGM2 išėjimo mygtukas.](./protegus-app/get-add-system-dashboard-phone.webp){ .trik-mob-img }

## TrikdisConfig langų aprašymas

Daugumą toliau aprašytų GET nustatymų galima keisti programėlėje Protegus arba programoje TrikdisConfig; jei nustatymą ar veiksmą turi tik vienas įrankis, tai nurodyta. Ką nustatymas daro, aprašyta vieną kartą, o kiekviename skyrelyje parodyta, kur jį rasti kiekviename įrankyje. Skliaustuose nurodyti programėlės Protegus pavadinimai, kai jie skiriasi nuo TrikdisConfig pavadinimų.

### *TrikdisConfig* būsenos juostos aprašymas

=== "Protegus app"

    Programėlėje Protegus atidarykite sistemą ir eikite į **Nustatymai → Išplėstiniai nustatymai** (žr. [Greitas konfigūravimas](#2-greitas-konfiguravimas-su-programa-trikdisconfig)). Kiekvieno lango viršuje rodomas prijungtas įrenginys: **Unikalus ID** (IMEI), **Serijos nr**, **Firmware** (programinės įrangos versija) ir **Boot** (paleidyklės versija).

    Nustatymai meniu sugrupuoti į **Sistemos nustatymai**, **Centralės nustatymai**, **Perdavimas į CSP**, **Vartotojų pranešimai**, **Tinklo nustatymai**, **IN/OUT** ir **Sistemos įvykiai**. Pakeitę nustatymus paspauskite **Įrašyti**, kad jie būtų įrašyti į komunikatorių. Paspaudus **Nuskaityti**, programėlė iš naujo nuskaito esamus komunikatoriaus nustatymus.

    ![Programėlė Protegus, „Išplėstiniai nustatymai“, GET: įrenginio kortelė su unikaliu ID, serijos numeriu, Boot 1.03 ir Firmware 1.35; mygtukai „Nuskaityti“ ir „Įrašyti“; meniu punktai „Sistemos nustatymai“, „Centralės nustatymai“, „Perdavimas į CSP“, „Vartotojų pranešimai“, „Tinklo nustatymai“, „IN/OUT“ ir „Sistemos įvykiai“.](./protegus-app/get-menu-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    Prijungus GET TrikdisConfig būsenų juostoje pateiks informaciją apie prijungtą gaminį.

    <img alt="TrikdisConfig būsenos juosta nuskaitytam įrenginiui: rodomas IMEI/Unikalus ID, „Būsena: skaitymas baigtas“, „Įrenginys: GET_S170“, serijos numeris, BL 1.00, FW 1.15, HW 0.00, „Būsena: HID“ ir prieigos lygis „Administrator“. Laukai paaiškinti toliau esančioje lentelėje." src="./image46.webp" style="width:7.086614173228346in;height:0.6062992125984252in" />

    | Pavadinimas | Aprašymas |
    |----|----|
    | IMEI/​Unikalus ID | Gaminio IMEI numeris |
    | Būsena | Darbinė būsena |
    | Įrenginys | Gaminio tipas (turi rodyti GET) |
    | SN | Gaminio serijinis numeris |
    | BL | Paleidyklės versija |
    | FW | Gaminio programinės įrangos versija |
    | HW | Gaminio aparatinės įrangos versija |
    | Būsena | Sujungimo su programa būdas (per USB arba nuotolinis) |
    | Administratorius | Prieigos lygis (rodomas po to, kai patvirtintas prieigos kodas) |

    Paspaudus mygtuką **Skaityti [F4]**, programa nuskaitys ir parodys nustatymus, kurie yra įrašyti GET. Su TrikdisConfig, nustatykite reikiamus nustatymus pagal žemiau pateiktus programos langų aprašymus.

### Langas „Sistemos parinktys“

=== "Protegus app"

    Programėlėje Protegus: **Išplėstiniai nustatymai → Sistemos nustatymai → Bendri sistemos nustatymai** (objekto numeriai, laiko nustatymas) ir **Sistemos nustatymai → Prieiga** (kodai ir montuotojo teisės).

    Kur yra **Objekto ID nr.** ir **Modulio vartotojo ID nr.**, priklauso nuo aparatinės ir programinės įrangos versijos. Jei aparatinės įrangos versija yra x1x1, o programinės įrangos versija 1.31 arba naujesnė, jie yra languose **Perdavimas į CSP → CSP nustatymai → Pagrindinis kanalas** (**Pagrindinės paskyros Nr.**; lygiagrečiajame kanale – **Paralelinės paskyros Nr.**) ir **Perdavimas į CSP → Nustatymai** (**Modulio vartotojo ID nr.**), o lange **Bendri sistemos nustatymai** lieka tik **Laiko nustatymas**. Kitais atvejais jie yra lange **Bendri sistemos nustatymai**.

    <span class="trik-mob-pair">
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Programėlė Protegus, „Sistemos nustatymai → Bendri sistemos nustatymai“, kai GET aparatinė įranga x1x1, o programinė 1.35: rodoma tik „Laiko nustatymas“ – „Pirmas kanalas“; objekto numeriai yra CSP nustatymuose." src="./protegus-app/get-systemoptions-general-x1x1-phone.webp" /><span class="trik-mob-pair__caption">Aparatinė įranga x1x1</span></span>
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Programėlė Protegus, „Sistemos nustatymai → Bendri sistemos nustatymai“, kai GET aparatinė įranga x1x0: Objekto ID nr. 561234, Modulio vartotojo ID nr. 0123456789, Laiko nustatymas – Pirmas kanalas." src="./protegus-app/get-systemoptions-general-x1x0-phone.webp" /><span class="trik-mob-pair__caption">Aparatinė įranga x1x0</span></span>
    </span>

    ![Programėlė Protegus, „Sistemos nustatymai → Prieiga“: Administratoriaus kodas ir Instaliuotojo kodas (paslėpti), „Atkurti gali tik administratorius“ įjungta; grupėje „Gali keisti instaliuotojas“ įjungta viskas: Vartotojo numeris, CSP pranešimai, Vartotojų pranešimai, SIM kortelė ir Pranešimų santrauka.](./protegus-app/get-systemoptions-access-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    Programoje TrikdisConfig atidarykite langą **Sistemos parinktys**.

    <img alt="TrikdisConfig langas „Sistemos parinktys“. Grupėje „Pagrindinės“ yra laukai „Objekto numeris“, „Module ID“ ir „Laiko nustatymas“, kuriame pasirinkta „Pirmas kanalas“. Grupėje „Prisijungimas“ yra „Administratoriaus kodas“ ir „Instaliatoriaus kodas“; pažymėta „„Atkurti“ gali tik administratorius“. Skiltyje „Instaliuotojui leisti keisti“ pažymėti „Objekto numeris“, „Pranešimai į CSP“, „Pranešimai vartotojui“, „SIM kortelė“ ir „Įvykių aprašas“." src="./image47.webp" style="width:7.086614173228346in;height:2.7992125984251968in" />

**Parinkčių grupė „Pagrindinės“**

- **Objekto numeris** (**Objekto ID nr.**) – jei pranešimai bus siunčiami į CSP (centralizuoto stebėjimo pultą), įrašykite CSP suteiktą objekto numerį (6 simbolių šešioliktainis numeris, 0-9, A-F. **Nenaudokite FFFE, FFFF objekto numerių**.).

- **Module ID** (**Modulio vartotojo ID nr.**) – įrašykite modulio identifikacinį numerį.

- **Laiko nustatymas** - pasirinkite, kurį serverį naudoti laiko sinchronizacijai.

**Parinkčių grupė „Prisijungimas“**

- **Administratoriaus kodas** – leidžia prieiti prie visų konfigūravimo funkcijų (gamyklinis kodas – 123456).

- **Instaliuotojo kodas** – leidžia ribotai keisti komunikatoriaus konfigūraciją (gamyklinis kodas – 654321).

- **„Atkurti” gali tik administratorius** – uždėjus varnelę, gaminiui atkurti gamyklinius parametrus bus leidžiama tik įvedus administratoriaus kodą.

**Pastaba**: jei laukelis „**„Atkurti“ gali tik administratorius“** pažymėtas, o administratoriaus kodo nežinote, gamyklinius parametrus galės atkurti tik gamintojas – UAB „Trikdis“. Paslauga mokama.

- **Instaliuotojui leisti keisti** (**Gali keisti instaliuotojas**) – administratorius gali nustatyti, kuriuos parametrus galės keisti instaliuotojas: **Objekto numeris** (**Vartotojo numeris**), **Pranešimai į CSP** (**CSP pranešimai**), **Pranešimai vartotojui** (**Vartotojų pranešimai**), **SIM kortelė** ir **Įvykių aprašas** (**Pranešimų santrauka**).

!!! note "Montuotojo prieiga programėlėje Protegus"
    Prisijungus prie komunikatoriaus nustatymų su montuotojo kodu (**Instaliuotojo kodas**), programėlė Protegus nerodo parametrų **Administratoriaus kodas** ir **Atkurti gali tik administratorius**, o nustatymus, kurių administratorius neleido keisti, rodo tik peržiūrai. Programėlėje leidimas **SIM kortelė** galioja ir **LAN** nustatymams, o kai objekto numeriai yra CSP nustatymuose (žr. aukščiau), jiems galioja leidimas **CSP pranešimai**.

### Langas “Centralės sąsaja”

=== "Protegus app"

    Programėlėje Protegus: **Išplėstiniai nustatymai → Centralės nustatymai → TLF** (prijungta prie TIP/RING gnybtų) ir **Centralės nustatymai → Serijinė magistralė** (prijungta prie klaviatūros magistralės arba nuosekliosios magistralės).

    ![Programėlė Protegus, „Centralės nustatymai → TLF“: Apsaugos centralės modelis – 2. AUTO, Pirmas HSK tonas – Dual Tone, Antras HSK tonas – SIA FSK, „Naudoti apsaugos centralės paskyros ID“ ir „Palaukite CSP patvirtinimo“ išjungta, „Rinkimo tonas įjungtas“ įjungta, Rinkimo tono dažnis – 425 Hz.](./protegus-app/get-panel-tlf-phone.webp){ .trik-mob-img }

    ![Programėlė Protegus, „Centralės nustatymai → Serijinė magistralė“: Protocol – CID, Apsaugos centralės modelis – 6. PARADOX SP+/MG+, „Nuotolinis įjungimas/išjungimas“ įjungta, „Įvykis“ įjungta, bet papilkinta, PC atsisiuntimo slaptažodis (paslėptas).](./protegus-app/get-panel-serial-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    Programoje TrikdisConfig atidarykite langą **Centralės sąsaja**.

    <img alt="TrikdisConfig langas „Centralės sąsaja“. Grupėje „Tip/Ring sąsaja“: „Komunikacijos protokolas“ – 2. AUTO, „First HSK tone“ – Dual Tone, „Second HSK tone“ – SIA FSK; „Naudoti centralės obj. Nr“ ir „Laukti patvirtinimo iš CSP“ nepažymėti, „Dial tone dažnis“ pažymėtas – 425 Hz. Grupėje „Data/CLK sąsaja“: „Įvykių protokolas“ – CID, „Centralės modelis“ – 1. DISABLED; „Nuotolinis centralės valdymas“ ir „Įvykiai“ papilkinti ir nepažymėti." src="./image48.webp" style="width:7.086614173228346in;height:4.062992125984252in" />

    <img alt="TrikdisConfig langas „Centralės sąsaja“. Grupėje „Tip/Ring sąsaja“ „Komunikacijos protokolas“ – 1. DISABLED. Grupėje „Data/CLK sąsaja“: „Įvykių protokolas“ – CID, „Centralės modelis“ – 6. PARADOX SP+/MG+; „Nuotolinis centralės valdymas“ ir „Įvykiai“ pažymėti, „Centralės PC download slaptažodis“ laukelis užpildytas." src="./image49.webp" style="width:7.086614173228346in;height:1.9488188976377954in" />

**Parinkčių grupė „Tip/Ring sąsaja“**

Komunikatorius yra prijungtas prie centralės telefoninio komunikatoriaus gnybtų TIP RING.

- **Komunikacijos protokolas** (**Apsaugos centralės modelis**) – įjungti/išjungti komunikatoriaus telefoninės linijos „DTMF“ sąsają.

- **First HSK tone / Second HSK tone** (**Pirmas HSK tonas**, **Antras HSK tonas**) – „handshake“ centralės tonas.

- **Naudoti centralės obj. Nr** (**Naudoti apsaugos centralės paskyros ID**) – jei langelis pažymėtas varnele, tai komunikatorius siųs su pranešimais ne „**Objekto numeris**“ laukelyje nustatytą reikšmę, o centralėje įvestą objekto numerį.

- **Laukti patvirtinimo iš CSP** (**Palaukite CSP patvirtinimo**) – jei langelis pažymėtas varnele, tai po kiekvieno įvykio pranešimo išsiuntimo komunikatorius lauks patvirtinimo iš IP imtuvo, kad jis pranešimą sėkmingai priėmė. Jei komunikatorius negaus patvirtinimo signalo, jis neformuos ryšio pabaigos (kiss-off) signalo. Nesulaukęs ryšio pabaigos signalo, centralės telefoninis komunikatorius pakartotinai transliuos įvykio pranešimą.

- **Dial tone dažnis** (**Rinkimo tono dažnis**) – dažnis, kuriuo komunikatorius palaiko ryšį su centrale per telefoninį komunikatorių.

    Programėlės Protegus lange **TLF** dar yra jungiklis **Rinkimo tonas įjungtas**, kuriuo šis tonas įjungiamas arba išjungiamas; parametrą **Rinkimo tono dažnis** galima keisti tik tada, kai jis įjungtas.

**Parinkčių grupė „Data/CLK sąsaja“**

Komunikatorius prie centralės yra prijungtas per nuosekliąją sąsają.

- **Įvykių protokolas** (**Protocol**) – pasirinkite įvykių pranešimų protokolą (CID arba SIA).

- **Centralės modelis** (**Apsaugos centralės modelis**) – pasirinkite centralės modelį, kurį jungsite prie komunikatoriaus.

- **Nuotolinis centralės valdymas** (**Nuotolinis įjungimas/išjungimas**) – kai langelį pažymėsite varnele, komunikatorius GET centralę valdys tiesiogiai nuotoliniu būdu. Šis nustatymas rodomas tiesiogiai valdomoms centralėms. Tiesioginiam centralės valdymui reikia pakeisti apsaugos centralės nustatymus, tai aprašyta skyriuje 4.1 „Centralės programavimas kai komunikatorius yra prijungtas prie centralės nuosekliosios magistralės arba prie klaviatūros magistralės“.

- **Įvykiai** (**Įvykis**) – pažymėkite lauką varnele, kad komunikatorius siųstų įvykius į CSP ir į Protegus2. Programėlėje Protegus šis jungiklis rodomas, bet jo pakeisti negalima.

- **Centralės PC download slaptažodis** (**PC atsisiuntimo slaptažodis**; Texecom centralėms – **Apsaugos centralės UDL slaptažodis**) – Paradox ir Texecom centralių tiesioginiam valdymui reikia suvesti PC/UDL slaptažodį. Jis turi sutapti su slaptažodžiu, kuris įvestas centralėje. Kaip pakeisti šį slaptažodį centralėje aprašyta skyriuje 4.1 „Centralės programavimas kai komunikatorius yra prijungtas prie centralės nuosekliosios magistralės arba prie klaviatūros magistralės***“***.

### Langas “Pranešimai į CSP”

**Skirtukas „CSP nustatymai“**

Pranešimai gali būti siunčiami keliais ryšio kanalais. Pirmas ir antras ryšio kanalai gali veikti lygiagrečiai, taip komunikatorius gali siųsti įvykius tuo pačiu metu į du imtuvus. Tiek pirmam, tiek ir antram kanalui galima priskirti atsarginį ryšio kanalą, kuris bus naudojamas nutrūkus ryšiui pirmuoju arba lygiagrečiuoju kanalu.

Pranešimai į stebėjimo pultą perduodami užkoduoti ir apsaugoti slaptažodžiu. Naudojant TRK protokolus, pranešimams priimti ir perduoti į stebėjimo programą reikalingas TRIKDIS imtuvas (DC-09 skirtas universaliems, o TL150 – SUR-GARD imtuvams, žr. **Protokolas** žemiau):

- IP pranešimams – priėmimo programa IPcom Windows/Linux, aparatinis IP/SMS imtuvas RL14 arba daugiakanalis imtuvas RM14.

=== "Protegus app"

    Programėlėje Protegus: **Išplėstiniai nustatymai → Perdavimas į CSP → CSP nustatymai**, tada **Pagrindinis kanalas**, **Atsarginis kanalas** arba **Lygiagretus kanalas** (**Lygiagretus pagrindinis kanalas**, **Lygiagretus atsarginis kanalas**). Įjunkite jungiklį **Įjungta**, kad būtų rodomi kanalo nustatymai.

    ![Programėlė Protegus, „Perdavimas į CSP → CSP nustatymai“: Raportavimo rėžimas, Pagrindinis kanalas, Atsarginis kanalas ir Lygiagretus kanalas.](./protegus-app/get-reporting-cms-phone.webp){ .trik-mob-img }

    <span class="trik-mob-pair">
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Programėlė Protegus, „Pagrindinis kanalas“, kai GET aparatinė įranga x1x1: „Įjungta“ įjungta, Pagrindinės paskyros Nr. 561234, Komunikacijos tipas – IP, Domenas ar IP adresas – receiver.example.com, Prievadas (port) 55555, TCP ar UDP – TCP/IP; Protokolas – TRK8, TRK šifravimo raktas (paslėptas)." src="./protegus-app/get-reporting-cms-primary-x1x1-phone.webp" /><span class="trik-mob-pair__caption">Aparatinė įranga x1x1</span></span>
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Programėlė Protegus, „Pagrindinis kanalas“, kai GET aparatinė įranga x1x0: „Įjungta“ įjungta, Komunikacijos tipas – IP, Domenas ar IP adresas – receiver.example.com, Prievadas (port) 55555, TCP ar UDP – TCP/IP; Protokolas – TRK8, TRK šifravimo raktas (paslėptas)." src="./protegus-app/get-reporting-cms-primary-x1x0-phone.webp" /><span class="trik-mob-pair__caption">Aparatinė įranga x1x0</span></span>
    </span>

=== "TrikdisConfig"

    Programoje TrikdisConfig atidarykite langą **Pranešimai į CSP**, skirtuką **CSP nustatymai**.

    <img alt="TrikdisConfig langas „Pranešimai į CSP“, skirtukas „CSP nustatymai“. Matomos skiltys „Pirminis ryšio kanalas“, „Lygiagretusis ryšio kanalas“ ir „Atsarginio kanalo režimas“. Pirminio ir lygiagrečiojo kanalų „Ryšio būdas“ – „Išjungtas“; atsarginio kanalo režimas taip pat „Išjungtas“. Pirminio ir atsarginio kanalų srityse matomi protokolo, šifravimo rakto, domeno arba IP, prievado ir TCP ar UDP laukai. Abiejuose šifravimo rakto laukuose įrašyta reikšmė." src="./image50.webp" style="width:7.086614173228346in;height:3.3661417322834644in" />

**Parinkčių grupė „Pirminis ryšio kanalas”**

- **Ryšio būdas** (**Komunikacijos tipas**) – pasirinkite ryšio su stebėjimo pulto imtuvu būdą (IP).

- **Protokolas** – **TRK8** protokolu perduodamus įvykių pranešimus priims Trikdžio IP imtuvai; o **DC-09_2007, DC-09_2012** protokolais – IP imtuvai, gebantys priimti SIA DC-09 protokolais perduodamus įvykių pranešimus; **TL150** protokolu perduodamus įvykių pranešimus priims SUR-GARD IP imtuvai.

- **Šifravimo raktas** (**TRK šifravimo raktas**; DC-09 protokolams – **Įgalinti šifravimo raktą** ir **DC-09 šifravimo raktas**, o šešioliktainiam raktui – dar ir **HEX**) – pranešimų šifravimo raktas. Į komunikatorių įrašytas šifravimo raktas turi būti toks, koks įrašytas į imtuvą, t.y. turi sutapti, būti vienodas. Programėlėje Protegus TRK šifravimo raktas gali būti iki 6 simbolių, o DC-09 šifravimo raktas – iki 16 (su HEX – iki 32).

- **Domenas arba IP** (**Domenas ar IP adresas**) – įrašykite imtuvo domeno arba IP adresą.

- **Prievadas** (**Prievadas (port)**) – įrašykite imtuvo prievado (*angl. port*) numerį tinkle.

- **TCP ar UDP** – pasirinkite įvykių perdavimo protokolą (TCP arba UDP).

**Parinkčių grupės „Atsarginio kanalo režimas”**

Įgalinkite atsarginio kanalo režimą, kad, nutrūkus ryšiui, įvykiai būtų siunčiami atsarginiu kanalu. Sukonfigūruokite atsarginį kanalą, nustatymo laukai tokie patys kaip aprašyta aukščiau.

**Parinkčių grupė „Lygiagretusis ryšio kanalas”**

Šiuo kanalu pranešimai perduodami lygiagrečiai su pirmu kanalu. Įgalinus antrą kanalą pranešimai gali būti siunčiami vienu metu į du imtuvus (pvz., į lokalų ir į centralizuotą stebėjimo pultus). Lygiagretaus ryšio kanalo nustatymo laukai tokie patys kaip aprašyta aukščiau.

**Skirtukas „Parametrai“**

=== "Protegus app"

    Programėlėje Protegus: **Išplėstiniai nustatymai → Perdavimas į CSP → Nustatymai** (testas, PING, po kiek nesėkmingų bandymų pereiti į atsarginį kanalą ir kada iš jo grįžti, imtuvo ir linijos numeriai) ir **Perdavimas į CSP → CSP nustatymai → Raportavimo rėžimas** (ryšio tipų eilės tvarka).

    <span class="trik-mob-pair">
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Programėlė Protegus, „Perdavimas į CSP → Nustatymai“, kai GET aparatinė įranga x1x1: „Įgalinti testus“ įjungta, Testų laikas 24 h 0 min, „Įgalinti PING“ įjungta, IP PING laikas 3 min 0 s, Atsarginiai pranešimai po 3 bandymų, Grįžimas iš atsarginio kanalo po 1 min 0 s, Modulio vartotojo ID nr. 0123456789, Imtuvo Nr. 01, Linijos Nr. 1." src="./protegus-app/get-reporting-settings-x1x1-phone.webp" /><span class="trik-mob-pair__caption">Aparatinė įranga x1x1</span></span>
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Programėlė Protegus, „Perdavimas į CSP → Nustatymai“, kai GET aparatinė įranga x1x0: „Įgalinti testus“ įjungta, Testų laikas 24 h 0 min, „Įgalinti PING“ įjungta, IP PING laikas 3 min 0 s, Atsarginiai pranešimai po 3 bandymų, Grįžimas iš atsarginio kanalo po 1 min 0 s, Imtuvo Nr. 01, Linijos Nr. 1." src="./protegus-app/get-reporting-settings-x1x0-phone.webp" /><span class="trik-mob-pair__caption">Aparatinė įranga x1x0</span></span>
    </span>

    ![Programėlė Protegus, „CSP nustatymai → Raportavimo rėžimas“: Pagrindinis tipas – LAN, Backup type – SIM, Backup type 2 – Išjungta, Ryšio kanalo testas – 1 diena 0 h.](./protegus-app/get-reporting-cms-reportingmode-phone.webp){ .trik-mob-img }

    Prie laikotarpių programėlėje yra jungikliai: **Įgalinti testus** įjungia testų siuntimą (periodas – **Testų laikas**), **Įgalinti PING** – PING signalų siuntimą (periodas – **IP PING laikas**). **Ryšio kanalo testas** įjungiamas jungikliu **Įjungta**, kuris atsiranda paspaudus šį nustatymą. Lange **Raportavimo rėžimas** ryšio tipai vadinami **LAN**, **SIM** (SIM1) ir **SIM2**.

=== "TrikdisConfig"

    Programoje TrikdisConfig atidarykite langą **Pranešimai į CSP**, skirtuką **Parametrai**.

    <img alt="TrikdisConfig lango „Pranešimai į CSP“ skirtukas „Parametrai“. Grupėje „Parametrai“: „Testo periodas“ – 24 val. 0 min., „IP ping periodas“ – 0 min. 30 s, „Pereiti į atsarginį po“ – 2 bandymų, „Grįžti iš atsarginio po“ – 1 min. 30 s, „Linijos Nr.“ – 1, „Imtuvo Nr.“ – 1. Grupėje „Siuntimo tvarka“: „Pagrindinis“ – LAN, „Atsarginis“ – SIM1, „Atsarginis 2“ – Išjungtas, „Komunikacijos tikrinimas“ – 0, Išjungta." src="./image51.webp" style="width:7.086614173228346in;height:2.5866141732283463in" />

**Parinkčių grupė „Parametrai“**

- **Testo periodas** (**Testų laikas**) – ryšio tikrinimo TEST pranešimų periodas. Jie siunčiami kaip Contact ID pranešimai ir perduodami į stebėjimo programą.

- **IP ping periodas** (**IP PING laikas**) – vidinių PING ryšio tikrinimo signalų siuntimo periodas. Šie pranešimai siunčiami tik IP kanalu. Jų imtuvas neperduoda į stebėjimo programą, taip jos neapkraudamas. Į stebėjimo programą perduodama tik tada, kai imtuvas negauna PING pranešimo iš įrenginio per nustatytą laiką.

  Numatytai imtuvas perduos „*Connection lost*” prarasto ryšio pranešimą į stebėjimo programą praėjus trigubai ilgesniam laikui nei nustatytas komunikatoriaus PING pranešimo periodas. Pvz., jei nustatytas 3 minučių PING, imtuvas perduos prarasto ryšio pranešimą negavęs PING per 9 minutes.

  Kartu PING pranešimai palaiko aktyvią ryšio sesiją tarp įrenginio ir imtuvo. Aktyvi sesija reikalinga, kad komunikatorių būtų galima konfigūruoti ir valdyti nuotoliniu būdu. Rekomenduojame nustatyti ne ilgesnį nei 5 minučių PING periodą.

- **Pereiti į atsarginį po** (**Atsarginiai pranešimai po**) - nurodomas nesėkmingų bandymų perduoti pranešimą „**Pagrindiniu kanalu“** skaičius. Nepavykus perduoti nustatytą skaičių kartų, įrenginys jungsis perduoti pranešimus „**Atsarginiu kanalu“**.

- **Grįžti iš atsarginio po** (**Grįžimas iš atsarginio kanalo po**) - laikas, kuriam pasibaigus, komunikatorius bandys atstatyti ryšį ir perduoti pranešimus „**Pagrindiniu kanalu**“.

  - **Linijos Nr**. – įveskite linijos numerį imtuve.

  - **Imtuvo Nr.** – įveskite imtuvo numerį.

**Parinkčių grupė „Siuntimo tvarka“**

Nustatomi parametrai, kaip komunikatorius siųs pranešimus į CSP ir į Protegus2. Eilės tvarka nustatomi ryšio tipai. Nepavykus jungtis pirminiu ryšio tipu, pereinama į sekantį ir t.t. Jei atsarginiu ryšio tipu pavyko perduoti pranešimą į CSP, tai **Grįžimą iš atsarginio** ryšio į pagrindinį kanalą bus bandoma atlikti po nustatyto laiko tarpo.

- **Pagrindinis** (**Pagrindinis tipas**) – nurodykite ryšio tipą (LAN, SIM1, SIM2) su CSP imtuvu ir Protegus2.

- **Atsarginis** (**Backup type**) – nurodykite ryšio tipą (LAN, SIM1, SIM2) su CSP imtuvu ir Protegus2.

- **Atsarginis 2** (**Backup type 2**) – nurodykite ryšio tipą (LAN, SIM1, SIM2) su CSP imtuvu ir Protegus2.

- **Komunikacijos tikrinimas** (**Ryšio kanalo testas**) – nurodykite laiko periodą, kas kiek laiko būtų testuojami parinkti ryšio tipai (LAN, SIM1, SIM2).

### Langas „Pranešimai vartotojui”

**Skirtukas “Protegus servisas”**

Protegus paslauga leidžia vartotojams nuotoliniu būdu stebėti ir valdyti komunikatorių. Daugiau informacijos apie Protegus paslaugą rasite [www.protegus.app](https://www.protegus.app).

=== "Protegus app"

    Programėlėje Protegus: **Išplėstiniai nustatymai → Vartotojų pranešimai → Debesija**.

    ![Programėlė Protegus, „Vartotojų pranešimai → Debesija“: „Įjungta“ įjungta, „Lygiagretus siuntimas“ išjungta, Debesijos prieigos kodas (paslėptas).](./protegus-app/get-userreporting-cloud-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    Programoje TrikdisConfig atidarykite langą **Pranešimai vartotojui**, skirtuką **PROTEGUS servisas**.

    <img alt="TrikdisConfig lango „Pranešimai vartotojui“ skirtukas „PROTEGUS servisas“. „Leisti prisijungti“ pažymėta, „PROTEGUS Cloud prieigos kodas“ laukelis užpildytas, „Lygiagretus siuntimas“ nepažymėtas." src="./image52.webp" style="width:7.086614173228346in;height:1.9881889763779528in" />

**Parinkčių grupė „Protegus servisas“**

- **Leisti prisijungti** (**Įjungta**) – Protegus serviso įjungimas, komunikatorius galės keistis duomenimis su Protegus2 programėle ir bus galima su TrikdisConfig atlikti konfigūravimą nuotoliniu būdu.
- **PROTEGUS Cloud prieigos kodas** (**Debesijos prieigos kodas**) - prisijungimo su Protegus 6 skaitmenų kodas (gamyklinis kodas - 123456).

- **Lygiagretus siuntimas** (programėlėje rodomas, jei jį palaiko komunikatoriaus programinė įranga) – įgalintas lygiagretus pranešimų siuntimas *pagrindiniu* kanalu ir į Protegus2. Pranešimai į Protegus2 ir vartotojams bus siunčiami tik kai pranešimai bus perduoti saugos tarnybai.

### Langas “Tinklo nustatymai”

**Skirtukas „LAN“**

Šiuos nustatymus reikia atlikti jei komunikatorius yra prijungtas prie LAN tinklo.

=== "Protegus app"

    Programėlėje Protegus: **Išplėstiniai nustatymai → Tinklo nustatymai → LAN**. **Statinis IP**, **Potinklis**, **Numatyta tinklo sąsaja**, **DNS1** ir **DNS2** galima keisti tik tada, kai **Naudoti DHCP** išjungta.

    ![Programėlė Protegus, „Tinklo nustatymai → LAN“ (langas „Ethernet“): „Naudoti DHCP“ įjungta; papilkinti Statinis IP 192.168.1.100, Potinklis 255.255.255.0, Numatyta tinklo sąsaja 192.168.1.1, DNS1 8.8.8.8 ir DNS2 8.8.4.4.](./protegus-app/get-network-lan-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    Programoje TrikdisConfig atidarykite langą **Tinklo nustatymai**, skirtuką **LAN**.

    <img alt="TrikdisConfig lango „Tinklo nustatymai“ skirtukas „LAN“. Grupėje „Ethernet parinktys“: „Naudoti DHCP“ pažymėta, „Statinis IP“ – 0.0.0.0, „Potinklio kaukė“ – 255.255.255.0, „Numatytasis šliuzas“ – 0.0.0.0, „DNS 1“ – 8.8.8.8, „DNS 2“ – 8.8.4.4." src="./image53.webp" style="width:7.086614173228346in;height:2.322834645669291in" />

**Parinkčių grupė „Ethernet parinktys“**

- **Naudoti DHCP** – registracijos prie LAN tinklo režimas (rankinis arba automatinis). Pažymėjus langelį (automatinis registracijos režimas), komunikatorius GET automatiškai nuskaitys tinklo nustatymus (potinklio kaukę, šliuzą) ir jam bus priskirtas IP adresas. Jei automatiškai prisijungti nepavyksta, nustatymus reikia įvesti rankiniu būdu:

- **Statinis IP** – statinis IP adresas įrašomas pasirinkus rankinį registracijos režimą.

- **Potinklio kaukė** (**Potinklis**) – potinklio kaukė įrašoma pasirinkus rankinį registracijos režimą.

- **Numatytasis šliuzas** (**Numatyta tinklo sąsaja**) – tinklų sietuvo adresas įrašomas pasirinkus rankinį registracijos režimą.

- **DNS1, DNS2** - DNS serverių adresai. Naudojami, kai ryšio kanalo lauke „**Domenas arba IP**“ įrašytas domenas (ne IP adresas). Pagal nutylėjimą nustatyti „Google“ DNS serveriai. Nepriklausomai nuo IP nustatymų, įsitikinkite, kad DNS adresai atitinka tuos, kuriuos palaiko jūsų interneto tiekėjas.

  **Skirtukas „SIM1“**

!!! warning "Svarbu"
    1.  Prieš naudodami SIM kortelę, įsitikinkite, ar ji aktyvuota.

    2.  Patikrinkite, ar įjungta mobiliųjų duomenų perdavimo paslauga.

Šiuos nustatymus reikia atlikti jei į komunikatoriaus SIM1 lizdą yra įstatyta SIM kortelė.

=== "Protegus app"

    Programėlėje Protegus: **Išplėstiniai nustatymai → Tinklo nustatymai → SIM** (SIM1) arba **SIM2**.

    ![Programėlė Protegus, „Tinklo nustatymai → SIM“ (langas „SIM kortelė“): SIM kortelės PIN, APN – internet, Prisijungti, Slaptažodis, SIM ICCID, DNS1, DNS2 ir išjungtas „Uždrausti ryšį, kai aptiktas tarptinklinis ryšys“.](./protegus-app/get-network-sim-phone.webp){ .trik-mob-img }

    Programėlėje Protegus GET komunikatoriaus parametro **Numatytasis operatorius** nėra; vietoj jo šiame lange yra jungiklis **Uždrausti ryšį, kai aptiktas tarptinklinis ryšys**. Jei aparatinės įrangos revizija yra M15, o programinės įrangos versija 1.17 arba naujesnė, lange **SIM** dar yra **Karta** ir **Dažniai**: jie apriboja, kokią mobiliojo ryšio technologiją ir dažnių juostas naudoja komunikatorius.

=== "TrikdisConfig"

    Programoje TrikdisConfig atidarykite langą **Tinklo nustatymai**, skirtuką **SIM1** arba **SIM2**.

    <img alt="TrikdisConfig lango „Tinklo nustatymai“ skirtukas „SIM1“. Grupėje „SIM kortelė“ „SIM kortelės PIN kodas“ laukelis užpildytas, „APN“ – internet; „Vartotojas“, „Slaptažodis“, „SIM ICCID“, „DNS 1“, „DNS 2“ ir „Numatytasis operatorius“ laukai tušti." src="./image54.webp" style="width:7.086614173228346in;height:2.877952755905512in" />

    <img alt="TrikdisConfig lango „Tinklo nustatymai“ skirtukas „SIM2“. Grupėje „SIM kortelė“ „SIM kortelės PIN kodas“ laukelis užpildytas, „APN“ – internet; „Vartotojas“, „Slaptažodis“, „SIM ICCID“, „DNS 1“, „DNS 2“ ir „Numatytasis operatorius“ laukai tušti." src="./image55.webp" style="width:7.086614173228346in;height:2.874015748031496in" />

**Parinkčių grupė „SIM kortelė“**

- **SIM kortelės PIN kodas** (**SIM kortelės PIN**) – įveskite SIM kortelės PIN kodą. Šį kodą galite išjungti įdėdami SIM kortelę į mobilų telefoną ir išjungdami šią užklausą. Jei PIN kodo užklausą SIM kortelėje išjungėte, laukelyje palikite gamyklos įvestą reikšmę.

- **APN** – įveskite APN (angl. Access Point Name). Jis reikalingas, kad komunikatorius galėtų prisijungti prie interneto. APN rasite SIM operatoriaus interneto puslapyje. „Internet” yra universalus ir veikia daugelio operatorių tinkluose.

- **Vartotojas, Slaptažodis** (**Prisijungti**, **Slaptažodis**) – jei reikia, įveskite vardą ir slaptažodį prisijungimui prie APN.

- **SIM ICCID** – įveskite SIM kortelės ICCID numerį, jei norite, kad komunikatorius veiktų tik su šia SIM kortele.

- **DNS1, DNS2** - DNS serverių adresai. Naudojami, kai ryšio kanalo lauke „**Domenas arba IP**“ įrašytas domenas (ne IP adresas). Pagal nutylėjimą nustatyti „Google“ DNS serveriai. Nepriklausomai nuo IP nustatymų, įsitikinkite, kad DNS adresai atitinka tuos, kuriuos palaiko jūsų interneto tiekėjas.

- **Numatytasis operatorius** – įvedus mobilaus tinklo operatoriaus kodą, komunikatorius jungsis tik prie pasirinkto operatoriaus tinklo. Mobilaus tinklo operatoriaus kodas susideda iš MCC ir MNC kodų. *Tik programoje TrikdisConfig.*

**Skirtukas „SIM2“**

Šiuos nustatymus reikia atlikti jei į komunikatoriaus SIM2 lizdą yra įstatyta SIM kortelė.

**Parinkčių grupė „SIM kortelė“**

- **SIM kortelės PIN kodas** (**SIM kortelės PIN**) – įveskite SIM kortelės PIN kodą. Šį kodą galite išjungti įdėdami SIM kortelę į mobilų telefoną ir išjungdami šią užklausą. Jei PIN kodo užklausą SIM kortelėje išjungėte, laukelyje palikite gamyklos įvestą reikšmę.

- **APN** – įveskite APN (angl. Access Point Name). Jis reikalingas, kad komunikatorius galėtų prisijungti prie interneto. APN rasite SIM operatoriaus interneto puslapyje. „Internet” yra universalus ir veikia daugelio operatorių tinkluose.

- **Vartotojas, slaptažodis** (**Prisijungti**, **Slaptažodis**) – jei reikia, įveskite vardą ir slaptažodį prisijungimui prie APN.

- **SIM ICCID** – įveskite SIM kortelės ICCID numerį, jei norite, kad komunikatorius veiktų tik su šia SIM kortele.

- **DNS1, DNS2** - DNS serverių adresai. Naudojami, kai ryšio kanalo lauke „**Domenas arba IP**“ įrašytas domenas (ne IP adresas). Pagal nutylėjimą nustatyti „Google“ DNS serveriai. Nepriklausomai nuo IP nustatymų, įsitikinkite, kad DNS adresai atitinka tuos, kuriuos palaiko jūsų interneto tiekėjas.

- **Numatytasis operatorius** – įvedus mobilaus tinklo operatoriaus kodą, komunikatorius jungsis tik prie pasirinkto operatoriaus tinklo. Mobilaus tinklo operatoriaus kodas susideda iš MCC ir MNC kodų. *Tik programoje TrikdisConfig.*

### Langas „IN/OUT“

Komunikatorius turi 2 universalius (įėjimo/išėjimo) gnybtus. Lentelėje galima nustatyti gnybtui veikimo režimą (Išjungta, IN, OUT). Įėjimui reikia nurodyti prijungiamos grandinės tipą NC, NO, NO/EOL, NC/EOL, NO/DEOL, NC/DEOL.

Prie komunikatoriaus įėjimų galima prijungti papildomus jutiklius. Suveikus jutikliui komunikatorius išsius pranešimą apie įvykį. Įėjimui priskiriamas Contact ID (SIA) kodas, kuris bus išsiųstas į CSP ir Protegus2.

=== "Protegus app"

    Programėlėje Protegus: **Išplėstiniai nustatymai → IN/OUT**, tada pasirinkite gnybtą **1** arba **2**. Nustatykite **Funkcija** (**Išjungta**, **IN**, **OUT**), o įėjimui – ir **Tipas**. Dalyse **Aliarmas** ir **Kenkimo jutiklis (Tamper)** yra įvykio ir atsistatymo pranešimai, siunčiami suveikus įėjimui.

    ![Programėlė Protegus, „IN/OUT“, 1 gnybtas: Funkcija – IN, Tipas – NO; aliarmo įvykis: „Įjungta“ įjungta, Klasifikatorius – Įvykis, CID kodas 130, Sia kodas BA, Srities numeris 99, Zonos numeris 001.](./protegus-app/get-inout-terminal-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    Programoje TrikdisConfig atidarykite langą **IN/OUT**.

    <img alt="TrikdisConfig GET_S170 langas IN/OUT. 1 gnybtas nustatytas kaip IN, tipas NO; 2 gnybtas – OUT. Įvykiams IN1_ALARM ir IN1_TAMPER įjungtas Contact ID kodų siuntimas; jų įvykių kodai atitinkamai 130 ir 144." src="./image56.webp" style="width:7.086614173228346in;height:2.456692913385827in" />

- **Įgalinti** (**Įjungta**) – pažymėkite įvykių laukus, kurių pranešimai bus siunčiami į CSP ir Protegus2.

- **Į/A** (**Klasifikatorius**) – nurodykite komunikatoriaus vidinio įvykio siuntimo sąlygą (Įvykis arba Atsistatymas).

- **CID** (**CID kodas**) – įrašykite įvykio kodą arba palikite gamyklinę reikšmę. Šis kodas siunčiamas į CSP ir Protegus2.

- **SIA** (**Sia kodas**) – įrašykite įvykio kodą arba palikite gamyklinę reikšmę. Šis kodas siunčiamas į CSP ir Protegus2.

- **Srit.** (**Srities numeris**) – įrašykite srities numerį, kuris bus siunčiamas įvykus vidiniam įvykiui ir atsistačius sistemai.

- **Zona** (**Zonos numeris**) - įrašykite zonos numerį, kuris bus siunčiamas įvykus vidiniam įvykiui ir atsistačius sistemai.

### Langas „Įvykių aprašas”

Šiame lange galima įjungti, išjungti ir pakeisti įrenginio siunčiamus vidinius pranešimus. Išjungus vidinį pranešimą šiame lange, jis nebus siunčiamas nepriklausomai nuo kitų nustatymų.

=== "Protegus app"

    Programėlėje Protegus: **Išplėstiniai nustatymai → Sistemos įvykiai**. Įvykiai surašyti dalyse **Įvykis** ir **Atsistatymas**; norėdami pakeisti, pasirinkite įvykį.

    ![Programėlė Protegus, „Sistemos įvykiai“. Sąrašas „Įvykis“, viskas įjungta: COMMUNICATION E350, LAN_FAILURE E358, POWER E302, REMOTE_FINISHED E412, REMOTE_STARTED E411, SIM1_FAILURE E358, SIM2_FAILURE E358, TEST E602. Sąrašas „Atsistatymas“: COMMUNICATION R350, LAN_FAILURE R358, POWER R302, SIM1_FAILURE R358, SIM2_FAILURE R358.](./protegus-app/get-events-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    Programoje TrikdisConfig atidarykite langą **Įvykių aprašas**.

    <img alt="TrikdisConfig langas „Įvykių aprašas“ su Contact ID ir SIA įvykių bei atsistatymo kodais; visų eilučių sritis – 99. COMMUNICATION: įvykis 350 YC, atsistatymas 350 YK, zona 999; LAN_FAILURE: 358 YC ir 358 YK, zona 903; POWER: 302 YT ir 302 YR, zona 999; REMOTE_FINISHED: įvykis 412 RS, zona 999, atsistatymo nėra; REMOTE_STARTED: įvykis 411 RB, zona 999, atsistatymo nėra; SIM1_FAILURE: 358 YC ir 358 YK, zona 901; SIM2_FAILURE: 358 YC ir 358 YK, zona 905; TEST: įvykis 602 RP, zona 999, atsistatymo nėra." src="./image57.webp" style="width:7.086614173228346in;height:2.12992125984252in" />

- **COMMUNICATION** – pranešimas apie ryšio sutrikimą tarp centralės ir GET.

- **LAN_FAILURE** - pranešimas apie LAN ryšio sutrikimą.

- **POWER** – pranešimas apie žemą maitinimo įtampą.

- **REMOTE_FINISHED** – pranešimas apie atsijungimą nuo nuotolinio konfigūravimo su TrikdisConfig.

- **REMOTE_STARTED** – pranešimas apie nuotolinį prisijungimą konfigūruoti GET su TrikdisConfig.

- **SIM1_FAILURE** - pranešimas apie mobilaus ryšio sutrikimą.

- **SIM2_FAILURE** - pranešimas apie mobilaus ryšio sutrikimą.

- **TEST** – periodinis testo pranešimas.

!!! note "Pastaba"
    Norėdami įjungti periodinius TEST pranešimus ir nustatyti laikotarpį,
    eikite į langą „**Pranešimai į CSP**" **→ „Parametrai" → Testo
    periodas.** Programėlėje Protegus tam skirti **Įgalinti testus** ir **Testų laikas** lange **Perdavimas į CSP → Nustatymai**.
- **Įgalinti** (**Įjungta**) – pažymėjus varnele, įgalinamas pranešimo siuntimas.

Galite pakeisti kiekvieno įvykio Contact ID (SIA) kodą, taip pat su pranešimu nurodomą zonos ir srities numerį.

### Gamyklinių nustatymų atstatymas

Programėlėje Protegus gamyklinių nustatymų atkurti negalima. Naudokite TrikdisConfig arba mygtuką „RESET“.

Norint atkurti komunikatoriaus gamyklinius nustatymus, reikia nuspausti programos TrikdisConfig mygtuką **Atkurti.**

<img alt="TrikdisConfig lango „Gamintojo parametrai“ dalis. Raudonai apibrėžtas mygtukas „Atkurti“; po juo rodomas įrenginio IMEI / unikalus ID numeris." src="./image58.webp" style="width:7.086614173228346in;height:0.968503937007874in" />

Kitas būdas atkurti gamyklinius nustatymus.

Maitinimas prijungtas prie komunikatoriaus. Paspauskite ir palaikykite mygtuką „RESET“ komunikatoriaus plokštėje. Laikykite nuspaustą mygtuką „RESET“ 10 sekundžių, kol užges LED indikatoriai ("NETWORK", "POWER", "TROUBLE") ir užsidegs "POWER" LED indikatorius. Atleiskite mygtuką "RESET". Komunikatoriaus gamykliniai nustatymai atkurti.

## Nuotolinis veikimo parametrų nustatymas

!!! warning "Svarbu"
    Nuotolinis konfigūravimas veiks tik tuomet, kai GET:
    
    1.  Įstatyta aktyvuota SIM kortelė ir įvestas arba išjungtas PIN kodas.
    
    2.  Arba prijungtas LAN kabelis.
    
    3.  Įjungta Protegus servisas paslauga. Žr. 6.5 Langas
        „Pranešimai vartotojui".
    
    4.  Įjungtas maitinimas („POWER" LED šviečia žaliai).
    
    5.  Prisiregistravęs prie tinklo („NETWORK LTE" LED šviečia žaliai ir
        mirksi geltonai).
1. Kompiuteryje paleiskite konfigūravimo programą TrikdisConfig.

2.  Lauke „**Nuotolinė prieiga“** įveskite komunikatoriaus *IMEI/Unikalus ID* numerį. Šį numerį rasite ant įrenginio pakuotės ir nugarėlės lipduko.

<img alt="TrikdisConfig pagrindinis langas. Viršuje yra mygtukas „Atverti (F8)“. Grupėje „USB prisijungimas“ matomi „Konfigūravimo programa“ išskleidžiamasis laukas ir mygtukas „OK“. Apačioje, grupėje „Nuotolinė prieiga“, raudonai apvesti „Unikalus ID“ laukelis ir mygtukas „Konfigūravimas“; šalia yra „Sistemos pavadinimas“ laukelis ir mygtukas „Valdymas“." src="./image59.webp" style="width:7.086614173228346in;height:2.8622047244094486in" />

3. (Nebūtina) Langelyje „**Sistemos pavadinimas“** įveskite norimą komunikatoriaus pavadinimą.

2.  Paspauskite „**Konfigūravimas“**.

3.  Atsidariusiame lange paspauskite **Skaityti [F4]**. Programai paprašius, įveskite administratoriaus arba instaliuotojo kodą. Jei norite išsaugoti slaptažodį, pažymėkite **Įsiminti slaptažodį**.

4.  Nustatykite norimus nustatymus ir pabaigę nuspauskite **Įrašyti [F5]**.

## Komunikatoriaus testavimas

Kai konfigūravimas ir instaliavimas baigtas, atlikite sistemos patikrą:

1.  Sugeneruokite įvykį:

    - įjungdami/išjungdami saugojimo režimą su apsaugos centralės klaviatūra;

    - suveiksmindami centralės zoną esant įjungtam saugojimo režimui.

2.  Patikrinkite, ar įvykiai buvo gauti Centriniame stebėjimo pulte ir/arba Protegus2 programėlėje.

3.  Norėdami išbandyti komunikatoriaus įėjimą, suveiksminkite jį ir patikrinkite, ar gavėjai gauna teisingus pranešimus.

4.  Norėdami išbandyti komunikatoriaus išėjimus, juos įjunkite nuotoliniu būdu ir patikrinkite jų veikimą.

5.  Jei bus naudojamas nuotolinis centralės valdymas, įjunkite bei išjunkite centralės saugojimo režimą nuotoliniu būdu su Protegus2 programėle.

6.  Jei DSC centralė prijungta prie klaviatūros magistralės ir TIP/RING gnybtų, įjunkite saugojimo režimą ir suveiksminkite gaisro zoną. Stebėjimo pultas turi gauti įvykį su zonos tipo Contact ID kodu (pvz., E110), o ne kaip bendrą aliarmą E130.

## Programinės įrangos atnaujinimas

!!! note "Pastaba"
    Prijungus komunikatorių prie TrikdisConfig, programa automatiškai
    pasiūlys atnaujinti įrenginio veikimo programą, jeigu yra atnaujinimų.
    Šiam veikimui reikalingas interneto ryšys. Antivirusinė programa,
    ugniasienė arba griežti prieigos prie tinklo nustatymai gali blokuoti
    automatinių atnaujinimų funkciją. Šiuo atveju turėsite perkonfigūruoti
    savo antivirusinę programą.
Komunikatoriaus veikimo programą galima atnaujinti ar pakeisti ir rankiniu būdu. Po atnaujinimo išlieka visi ankstesni komunikatoriaus nustatymai. Veikimo programą įrašant rankiniu būdu, ją galima pakeisti į naujesnę arba senesnę versiją. Atlikite šiuos žingsnius:

1.  Paleiskite ***TrikdisConfig**.*

2.  Prijunkite komunikatorių per USB-C kabelį prie kompiuterio arba prisijunkite prie komunikatoriaus nuotoliniu būdu.

    - Jei yra naujesnė gamyklinė programinė įranga, programa pasiūlys atsisiųsti naujesnės gamyklinės programinės įrangos versijos bylą.

3.  Parinkite programos TrikdisConfig meniu „**Programos atnaujinimas“**.

<img alt="TrikdisConfig GET_S170 langas Programos atnaujinimas. Matomi mygtukai Atverti failą ir Naujinti (F12); atnaujinimo eigos juosta rodo 0 %." src="./image60.webp" style="width:7.086614173228346in;height:2.5354330708661417in" />

4. Paspauskite mygtuką „**Atverti failą“** ir parinkite reikiamą programinės įrangos bylą.

2.  Paspauskite atnaujinimo mygtuką **Naujinti [F12]**.

3.  Palaukite, kol bus atlikti atnaujinimai.

## Saugos reikalavimai

Komunikatorių turi įrengti ir prižiūrėti kvalifikuoti specialistai.

Prieš instaliavimą prašome atidžiai perskaityti šią instrukciją, kad išvengtumėte klaidų, dėl kurių galimi įrangos darbo sutrikimai ar net rimti gedimai.

Prieš jungdami bet kokius elektros kontaktus atjunkite elektros tiekimą.

Dėl bet kokių pakeitimų, modernizavimo ar remonto, kurie atlikti be gamintojo sutikimo, bus nutraukiamas teisės į garantiją galiojimas.

<img alt="Perbrauktos ratukinės atliekų dėžės simbolis (WEEE), nurodantis, kad prietaisą reikia šalinti atskirai nuo buitinių atliekų." src="./image2.webp" style="width:0.3937007874015748in;height:0.4448818897637795in" />Įrenginys pasibaigus eksploatacijai turi būti utilizuojamas pagal vietinius galiojančius teisės aktus ir jo bei jį sudarančių komponentų negalima išmesti kaip buitinių atliekų.

## Priedas

Komunikatorius, gautus iš signalizacijos centralės, Contact ID kodus konvertuoja į SIA kodus.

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
| Nebėra sistemos gedimo (143) | R143 | "ER" |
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
| Nebėra sistemos gedimo (300) | R300 | "YQ" |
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
