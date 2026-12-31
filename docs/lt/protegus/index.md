# Protegus programėlė

Protegus programėle (Protegus2) vartotojai nuotoliniu būdu valdo savo apsaugos sistemą ir gauna pranešimus apie jos įvykius. Montuotojai ta pačia programėle prideda TRIKDIS įrenginius į Protegus ir juos sukonfigūruoja. Programėlė veikia „Android“ telefonuose, „iPhone“ ir interneto naršyklėje adresu [web.protegus.app](https://web.protegus.app). Šioje instrukcijoje aprašyta, kaip programėlė atrodo telefone. Kompiuterio naršyklėje funkcijos tos pačios, tik kitaip išdėstytos.

Konkretaus įrenginio nustatymai (**Išplėstiniai nustatymai**) aprašyti to įrenginio instrukcijoje.

Kai kurie programėlės mygtukai ir pranešimai dar neišversti į lietuvių kalbą, todėl čia jie pateikti angliškai, o reikšmė parašyta skliaustuose. Dalį tokių pranešimų jūsų programėlė gali parodyti ir lietuviškai.

**Dažni klausimai**

??? question "Įjungiant apsaugą Protegus programėle rodoma „Neteisingas klaviatūros kodas“. Ką daryti?"

    --8<-- "lt/faq/index.md:protegus-incorrect-keypad-code-body"

??? question "Apribojau, ką gali keisti montuotojas, bet Protegus programėlėje vis tiek galiu keisti visus nustatymus. Kodėl?"

    --8<-- "lt/faq/index.md:protegus-installer-restrictions-body"

Neradote atsakymo? Rašykite [support@trikdis.lt](mailto:support@trikdis.lt).

<span id="getting-started"></span>

## Darbo pradžia

Įsidiekite Protegus programėlę iš „Google Play“ arba „App Store“ arba naršyklėje atverkite [web.protegus.app](https://web.protegus.app).

<span id="register"></span>

### Paskyros sukūrimas

Jei jus pakvietė sistemos savininkas, naudokite kvietimo el. laiške esančią nuorodą; žr. [Jus pakvietė į sistemą](#invited).

1. Prisijungimo lange paspauskite **Registruokite vartotoją**.
2. Įveskite savo el. pašto adresą, pažymėkite **I agree to the End User License Agreement** (sutinku su licencijos sutartimi) ir paspauskite **Toliau**. Taip pat galite registruotis mygtuku **Jungtis su Google**, o „iPhone“ programėlėje – ir **Jungtis su Apple**.

    ![Protegus programėlės registracijos langas „Įveskite savo el. pašto adresą“ su paaiškinimu „Jei neturite Protegus2 paskyros, mes nedelsdami ją sukursime“: tuščias el. pašto adreso laukas, nepažymėtas langelis „I agree to the End User License Agreement“, mygtukas „Jungtis su Google“ ir neaktyvus mygtukas „Toliau“.](./protegus-app/protegus-register-phone.webp){ .trik-mob-img }

3. Lange **Patvirtinkite savo el. pašto adresą** įveskite 3 skaitmenų kodą iš gauto el. laiško. Jei laiško nėra, patikrinkite šlamšto aplanką. Kodas galioja 24 valandas.
4. Lange **Sukurkite slaptažodį** įveskite bent 8 simbolių slaptažodį. Jame turi būti skaitmuo, didžioji ir mažoji raidės.
5. Lange **Įveskite savo vardą** įrašykite vardą. Jis bus matomas sistemos įvykių ir vartotojų sąrašuose.

<span id="older-protegus"></span>

### Jei naudojotės senąja Protegus programėle

Ši instrukcija skirta Protegus2. Senoji Protegus yra atskira paslauga su atskiromis paskyromis, Protegus2 ją vadina **Europe v1**. Jūsų senoji paskyra ir sistemos pačios į Protegus2 nepersikelia:

1. Susikurkite Protegus2 paskyrą. Naudokite tą patį el. pašto adresą kaip senojoje programėlėje: perkeliant įrenginį jis tikrinamas.
2. Pridėkite kiekvieną įrenginį iš naujo; žr. [Įrenginys yra „Europe v1“ arba kitame regione](#other-region).

<span id="log-in"></span>

### Prisijungimas

1. Lauke **Pasirinkite regioną** nurodykite regioną, kuriame sukurta jūsų paskyra. Lauke **El. pašto adresas** įrašykite savo adresą ir paspauskite **Toliau**.

    ![Protegus programėlės langas „Prisijungti“ su užrašu „Norėdami prisijungti, įveskite savo paskyros el. pašto adresą.“: pasirinktas regionas Europe v2, tuščias el. pašto adreso laukas, mygtukas „Toliau“ ir nuoroda „Atgal“; žemiau „Jungtis su Google“, „Pamiršau slaptažodį“, „Registruokite vartotoją“, „Užregistruokite įmonės paskyrą“ ir „Pagalba“.](./protegus-app/protegus-login-email-phone.webp){ .trik-mob-img }

2. Įveskite slaptažodį ir paspauskite **Prisijungti**. Jei registravotės su „Google“ arba „Apple“ paskyra, spauskite **Jungtis su Google** arba **Jungtis su Apple**.
3. Jei įjungta dviejų lygių autorizacija, įveskite 6 skaitmenų kodą iš autentifikavimo programėlės. Kad šiame telefone kodo nebereikėtų įvesti 30 dienų, pažymėkite **Remember this device for 30 days** (prisiminti šį įrenginį 30 dienų).

Prisijungus atsiveria sistema, kuria naudojotės paskutinį kartą.

| Pranešimas | Ką daryti |
|---|---|
| Šio vartotojo nėra. | Patikrinkite el. pašto adresą ir regioną arba paspauskite **Registruotis.** |
| Šis vartotojas nesuaktyvintas. | Registracija nebaigta. Paspauskite **Aktyvuoti.** ir gausite naują kodą. |
| Nenustatytas slaptažodis. | Paspauskite **Slaptažodžio nustatymas**. |
| Šis vartotojas yra registruotas su Google paskyra. | Prisijunkite mygtuku **Jungtis su Google**. |
| Šis vartotojas yra užsiregistravęs socialinėje paskyroje. Naudokite žemiau esančius socialinio prisijungimo mygtukus. | Prisijunkite mygtuku **Jungtis su Apple** arba **Jungtis su Google**. |
| Wrong password. (neteisingas slaptažodis) | Bandykite dar kartą arba nustatykite naują slaptažodį (žr. žemiau). |
| Too many login attempts. Please try again in N minutes. (per daug bandymų prisijungti, bandykite po N min.) | 5 kartus įvedus neteisingą slaptažodį, prisijungti neleidžiama 15 minučių, net ir su teisingu slaptažodžiu. Palaukite ir bandykite dar kartą. |

<span id="reset-password"></span>

### Pamiršote slaptažodį?

1. Prisijungimo lange paspauskite **Pamiršau slaptažodį**, įveskite savo el. pašto adresą ir paspauskite **Atstatyti slaptažodį**.
2. Per 60 minučių atverkite el. laiške esančią nuorodą. Veikia tik naujausia nuoroda ir tik vieną kartą.
3. Sukurkite naują slaptažodį ir prisijunkite.

Nustačius naują slaptažodį, visuose jūsų įrenginiuose išsijungia prisijungimas su „Face ID“ arba piršto atspaudu. Paskui jį įjunkite iš naujo.

<span id="several-accounts"></span>

### Kelios paskyros viename telefone

Telefonas įsimena visas paskyras, kuriomis jame prisijungta. Jos rodomos lange **Pasirinkite paskyrą**: paspauskite paskyrą, prie kurios norite prisijungti, **Pridėti paskyrą**, jei reikia dar vienos, arba **Pamiršti paskyras**, jei kurią nors norite pašalinti iš sąrašo. Tą patį galima padaryti ir programėlės meniu: **Keisti paskyrą** ir **Atsijungti**.

![Protegus programėlės langas „Pasirinkite paskyrą“: pažymėta viena išsaugota paskyra „Pavyzdinis montuotojas“, installer@example.com, vaidmuo INSTALLER, regionas Europe; mygtukas „Pridėti paskyrą“ ir nuoroda „Pamiršti paskyras“; žemiau „Jungtis su Google“, „Registruokite vartotoją“, „Užregistruokite įmonės paskyrą“ ir „Pagalba“.](./protegus-app/protegus-login-accounts-phone.webp){ .trik-mob-img }

<span id="biometric"></span>

### „Face ID“ arba piršto atspaudas

Kai prisijungiate su slaptažodžiu, telefono programėlė pasiūlo greitesnį prisijungimą: **Log in faster next time?** (kitą kartą prisijungti greičiau?). Jį įjungti arba išjungti galima ir lange **Profilis** (jungiklis **Face ID login** – prisijungimas veidu – arba atitinkamas piršto atspaudo jungiklis). Įjungus **Require biometric auth. on every app activation** (tapatybę patvirtinti kiekvieną kartą), veido arba piršto atspaudo prašoma kaskart, kai programėlę atveriate, į ją grįžtate arba atrakinate telefoną, kuriame ji atverta.

Šis prisijungimo būdas išsijungia, kai atsijungiate, pakeičiate arba iš naujo nustatote slaptažodį ir kai išjungiate dviejų lygių autorizaciją. Jei programėlė rašo „Biometric login is no longer valid. Please log in with your password.“ (prisijungimas veidu arba piršto atspaudu nebegalioja, prisijunkite su slaptažodžiu), vieną kartą prisijunkite su slaptažodžiu ir įjunkite jį iš naujo.

<span id="two-factor"></span>

### Dviejų lygių autorizacija

Įjungus dviejų lygių autorizaciją, prisijungiant dar reikia įvesti kodą iš autentifikavimo programėlės (pvz., „Google Authenticator“).

1. Atverkite **Profilis → Dviejų lygių autorizacija** ir paspauskite **Įjungti dviejų lygių autorizaciją**.
2. Autentifikavimo programėle nuskaitykite QR kodą ir įveskite jos rodomą 6 skaitmenų kodą.
3. Išsisaugokite atkūrimo kodus (**Recovery codes**). Jei prarasite telefoną su autentifikavimo programėle, vietoj 6 skaitmenų kodo įveskite vieną iš jų.

### Slaptažodžio keitimas ir paskyros ištrynimas

**Profilis → Keisti slaptažodį**: įveskite dabartinį ir naują slaptažodžius. Pakeitus slaptažodį, programėlė jus atjungia.

**Profilis → Panaikinti profilį**: paskyra ištrinama visam laikui. Kartu ištrinamos ir jums priklausančios sistemos, todėl jų neteks ir kiti tų sistemų vartotojai.

<span id="get-a-system"></span>

## Kaip sistema atsiranda programėlėje

Sistema jūsų Protegus programėlėje atsiranda vienu iš trijų būdų:

- **Jus pakvietė:** sistemos savininkas pridėjo jus kaip vartotoją.
- **Sistemą perdavė jums:** montuotojas perdavė jums sistemos nuosavybę.
- **Sistemą pridedate patys:** pridedate naują įrenginį pagal jo unikalų ID.

Jei sistemą įrengė montuotojas, jos iš naujo nepridėkite. Paprašykite, kad montuotojas jus pakviestų arba perduotų sistemą jums.

<span id="invited"></span>

### Jus pakvietė į sistemą

Sistemos savininkas arba vartotojas, kuriam leista redaguoti vartotojų sąrašą, prideda jus pagal el. pašto adresą (**Nustatymai → Vartotojai → +**). Savininkas taip pat nustato, ką galėsite daryti: valdyti sritis ir išėjimus, matyti įvykius, apeiti zonas ir pan.

- **Protegus paskyros dar neturite:** gausite el. laišką su nuoroda. Atverkite ją per 7 dienas, languose **Sukurkite slaptažodį** ir **Įveskite savo vardą** įrašykite slaptažodį ir vardą. Sistema jau bus jūsų programėlėje.
- **Jau turite paskyrą:** prisijunkite kaip įprastai. Sistema jūsų paskyroje atsiranda iš karto, kai savininkas jus išsaugo kaip vartotoją.

Jei nuorodos galiojimas pasibaigė, programėlė rodo „Activation failed. This link or code is no longer valid, or your account has already been activated.“ (aktyvuoti nepavyko: nuoroda ar kodas nebegalioja arba paskyra jau aktyvuota). Paprašykite savininko pridėti jus dar kartą.

<span id="ownership-transfer"></span>

### Sistemą perdavė jums

Montuotojas sistemą paprastai sukonfigūruoja savo paskyroje, o tada perduoda jos nuosavybę jums:

1. Montuotojas atveria sistemos **Nustatymai → Perduoti sistemą**.
2. Paspaudžia **Pasirinkite iš sąrašo** ir pasirenka jus arba įrašo jūsų el. pašto adresą, tada paspaudžia **Perduoti**.

    ![Protegus programėlės langas „Perduoti sistemą“: paaiškinimas, kad sistema perkeliama vartotojui su nurodytu Protegus2 registruotu el. pašto adresu ir kad ją perdavęs vartotojas netenka jos kontrolės, eilutė „Pasirinkite iš sąrašo“, tuščias el. pašto adreso laukas ir mygtukas „Perduoti“.](./protegus-app/protegus-system-transfer-phone.webp){ .trik-mob-img }

Sistema perduodama iš karto. Jums nieko tvirtinti nereikia, apie tai gausite el. laišką. Sistema atsiras jūsų programėlėje, o jūs būsite jos savininkas. Ankstesnis savininkas sistemos valdyti nebegali, kitų vartotojų teisės nesikeičia. Montuotojas sistemą nuo tada mato tik sąraše **Sistemų istorija**, kuris skirtas vien peržiūrai.

Geriausia, kai jūsų el. pašto adresas Protegus jau užregistruotas. Sistemą galima perduoti ir dar neužregistruotu adresu: programėlė paprašys montuotojo tai patvirtinti, o jūs gausite el. laišką naujai paskyrai aktyvuoti.

Montuotojas arba įmonės administratorius, pridėjęs sistemą, gali paspausti ir **Užbaigti neperkeliant**. Tada sistema savininko neturi ir lieka jų įmonei.

<span id="add-system"></span>

### Naujos sistemos pridėjimas

Prieš pradėdami įsitikinkite, kad įrenginys įjungtas ir prijungtas prie interneto, ir susiraskite jo unikalų ID (IMEI arba MAC adresą). Jis užrašytas ant įrenginio ir jo pakuotės, dažnai ir kaip QR kodas; žr. įrenginio instrukciją. Toliau paveikslėliuose rodomas GET komunikatorius.

Jei įrenginys dar nesumontuotas, pradėkite nuo trumpos jo paruošimo instrukcijos. Joje aprašytas laidų prijungimas, pirmieji nustatymai ir sistemos pridėjimas į programėlę:

| Įrenginys | Trumpa paruošimo instrukcija |
|---|---|
| Komunikatoriai GT, GT+, GET | Pagal centralę: [Paradox SP/MG](../alarm-communicators/cellular/quick-setup/paradox/index.md), [DSC PowerSeries Neo](<../alarm-communicators/cellular/quick-setup/dsc neo hs/GT+ NEO HS2016 2026 01 07.md>), [DSC PowerSeries](<../alarm-communicators/cellular/quick-setup/dsc pc/GT+ DSC PC585 2026 01 06.md>), [Honeywell Vista](<../alarm-communicators/cellular/quick-setup/honeywell vista/GT+ Honeywell vista 48 ENG 2026 01 07.md>), [Interlogix NX-4v2 / NX-6v2](<../alarm-communicators/cellular/quick-setup/interlogix nx-4v2 nx-6v2/GT+ Interlogix NX-4V2 NX-6V2 ENG 2026 01 07.md>), [Interlogix NX-8v2](<../alarm-communicators/cellular/quick-setup/interlogix nx-8v2/GT+ Interlogix NX-8V2 2026 01 07.md>), [Texecom](<../alarm-communicators/cellular/quick-setup/texecom/GT+ Texecom ENG 2026 03 24.md>), [Inner Range Inception](<../alarm-communicators/cellular/quick-setup/innerrange inception/GT+ Innerrange Inception ENG 2026 03 24.md>), [Inner Range Integriti](<../alarm-communicators/cellular/quick-setup/innerrange integriti/GT+ Innerrange Integriti ENG 2026 03 24.md>). Kitoms centralėms: [universalus TIP/RING prijungimas](../alarm-communicators/cellular/quick-setup/generic-dial-capture/index.md) |
| Komunikatorius E16 | Pagal centralę: [Paradox SP/MG](../alarm-communicators/ethernet/quick-setup/e16/paradox/index.md), [DSC PowerSeries](../alarm-communicators/ethernet/quick-setup/e16/dsc-pc585/index.md), [Honeywell Vista](../alarm-communicators/ethernet/quick-setup/e16/honeywell-vista/index.md), [Interlogix NX-4v2 / NX-6v2](../alarm-communicators/ethernet/quick-setup/e16/interlogix-nx-4v2-nx-6v2/index.md), [Interlogix NX-8v2](../alarm-communicators/ethernet/quick-setup/e16/interlogix-nx-8v2/index.md), [Texecom](../alarm-communicators/ethernet/quick-setup/e16/texecom/index.md), [Inner Range Inception](../alarm-communicators/ethernet/quick-setup/e16/innerrange-inception/index.md), [Inner Range Integriti](../alarm-communicators/ethernet/quick-setup/e16/innerrange-integriti/index.md) |
| Komunikatorius E16T | [E16T greitas paruošimas](../alarm-communicators/ethernet/quick-setup/e16t/index.md) |
| Apsaugos centralė FLEXi SP3 | [Rekomenduojama įrengimo tvarka](../control-panels/sp3/index.md#31-rekomenduojama-irengimo-tvarka), tada [FLEXi SP3 priskyrimas prie vartotojo Protegus2 paskyros](../control-panels/sp3/index.md#41-flexi-sp3-priskyrimas-prie-vartotojo-protegus2-paskyros) |
| Vartų valdiklis GATOR | [Greitas valdiklio paleidimas veikti](../gate-controllers/gator/index.md#3-greitas-valdiklio-paleidimas-veikti), tada [Valdymas su Protegus2 programėle](../gate-controllers/gator/index.md#43-valdymas-su-protegus2-programele) |
| GATOR LTE, GATOR WiFi su iO4R | [Greitas paruošimas](../gate-controllers/gator-io4r/index.md) |

Kitų įrenginių paruošimas aprašytas jų instrukcijose.

1. Pagrindiniame ekrane paspauskite **+** (jei sistemų dar neturite – **Spustelėkite pliusą, jei norite pridėti sistemą**) arba meniu pasirinkite **Pridėti sistemą**.
2. Paspauskite **Nuskaityti QR kodą** ir nuskaitykite kodą arba įrašykite ID į lauką **Unikalus ID** (IMEI sudaro 15 arba 16 skaitmenų, MAC adresą – 12 simbolių). Paspauskite **Toliau**.

    ![Protegus programėlės langas „Nuskaityti QR kodą“ sistemai pridėti: tuščias laukas „Unikalus ID“, „ARBA“, mygtukas „Nuskaityti QR kodą“, užrašas „Nuskaitykite QR kodą arba užpildykite teksto lauką.“ ir gaminio lipduko piešinys su pažymėtu QR kodu. Mygtukai „Atšaukti“ ir „Toliau“.](../alarm-communicators/cellular/get/protegus-app/get-add-system-qr-phone.webp){ .trik-mob-img }

3. Programėlė patikrina įrenginį. Jei prašoma paslaugos prieigos kodo, įveskite jį.
4. Kai kuriems komunikatoriams (GET, GT, GT+) programėlė pasiūlo langą **Pasirinkite stebėjimo tarnybą**, kuriame pranešimų siuntimas nustatomas pagal šabloną. Jei įrenginį norite tik pridėti į programėlę, pasirinkite **Pridėti tik į Protegus2**.
5. Lange **Pridėti sistemą** užpildykite lauką **Pavadinimas**, pasirinkite foną ir patikrinkite laiko juostą. Paspauskite **Toliau**.

    ![Protegus programėlės langas „Pridėti sistemą“: pavadinimas GET, fono spalvos apskritimas „Fonas“ ir laiko juosta Europe/Vilnius. Mygtukai „Atšaukti“ ir „Toliau“.](../alarm-communicators/cellular/get/protegus-app/get-add-system-details-phone.webp){ .trik-mob-img }

6. Jei programėlė negali tiesiogiai įjungti ir išjungti centralės apsaugos, ji rodo **Sistema nėra valdoma nuotoliniu būdu**. Paspauskite **Tęsti** ir pridėkite sritis, kurias valdys įrenginio išėjimas: **Srities numeris**, **Srities pavadinimas**, **Valdyti naudojant Protegus2** ir **Priskirtas išėjimas**. Išėjimas turi būti laidais prijungtas prie centralės jungiklio zonos; žr. įrenginio instrukciją (GET komunikatoriui: [Papildomi nustatymai sistemos įjungimui/išjungimui su jungiklio zona](../alarm-communicators/cellular/get/index.md#52-papildomi-nustatymai-sistemos-ijungimuiisjungimui-su-jungiklio-zona)).

    ![Protegus programėlės langas „Sistema nėra valdoma nuotoliniu būdu“: komunikatoriaus piešinys šalia susimąsčiusio žmogaus, „Ką reikia žinoti!“ ir paaiškinimas, kad išėjimą reikia prijungti prie apsaugos sistemos įvesties ir sukonfigūruoti Protegus2, kad būtų galima įjungti arba išjungti apsaugą. Mygtukas „Tęsti“.](../alarm-communicators/cellular/get/protegus-app/get-add-system-indirect-phone.webp){ .trik-mob-img }

7. Kai pasirodo **Sistema sėkmingai pridėta!**, paspauskite **Suasmeninkite**, jei sritis ir zonas norite pavadinti dabar, arba **Praleisti** (arba **Baigti**), jei tai padarysite vėliau.

Maždaug minutę pagrindiniame ekrane rodoma „Gali užtrukti iki 1 minutės, kol sistema pradės pilnai veikti.“

<span id="add-system-offline"></span>

#### Jei programėlė rodo „Įrenginys neprisijungęs“

Kai įrenginys neatsako, programėlė atveria langą **Patikrinkite įrenginį** ir prašo patikrinti tris dalykus:

1. Ar teisingas unikalus ID.
2. Ar įrenginio indikatorius **POWER** nuolat šviečia žaliai.
3. Ką rodo indikatorius **NETWORK**.

![Protegus programėlės langas „Patikrinkite įrenginį“: „Įrenginys neprisijungęs“, unikalus ID 123456789012345, trys patikrinimai, mygtukas „Kartoti“, tada „ARBA“ ir du mygtukai Pradėkite „WiFi“ konfigūravimą – įrenginiams WP17 ir SP3, apačioje „Atšaukti“.](./protegus-app/get-add-system-offline-phone.webp){ .trik-mob-img }

Tada paspauskite **Kartoti**. „Wi-Fi“ įrenginį, pvz., FLEXi SP3, telefonu galima čia pat prijungti prie „Wi-Fi“ tinklo: paspauskite **Pradėkite „WiFi“ konfigūravimą**.

#### Pranešimai pridedant sistemą

| Pranešimas | Ką jis reiškia |
|---|---|
| Neteisingas unikalus ID | ID įvestas su klaida arba per trumpas. |
| System already exists. (sistema jau yra) | Įrenginys Protegus jau užregistruotas. Paprašykite jo savininko perduoti sistemą arba jus pakviesti. |
| Access denied. Unable to add new system. Device with provided unique ID belongs to a different company. (prieiga uždrausta: įrenginys priklauso kitai įmonei) | Įrenginys priskirtas saugos įmonės paskyrai. Kreipkitės į tą įmonę. |
| This device is used by system … in …. Only the owner of that system can move it here. (įrenginį naudoja kita sistema, perkelti jį gali tik jos savininkas) | Įrenginys užregistruotas kitame Protegus regione arba senojoje Protegus. Žr. [žemiau](#other-region). |
| This device is currently working in …, but we could not verify its owner there. (įrenginys veikia kitame regione, bet jo savininko patikrinti nepavyko) | Protegus nepavyko patikrinti, kam įrenginys priklauso kitame regione. Pabandykite vėliau arba [parašykite techninei pagalbai](#support-ticket). |
| Įrenginys šiuo metu veikia …, tačiau negalime jo perkelti čia dėl nepalaikomos programinės įrangos versijos | Įrenginio programinė įranga perkėlimo nepalaiko. Žr. [žemiau](#other-region). |
| Netinkamas „Protegus2“ paslaugos prieigos kodas. Prašome nustatyti jį meniu punkte "Sistemos informacija". | Įvestas paslaugos prieigos kodas nesutampa su nustatytu įrenginyje. |
| Įrenginyje nėra sričių, susisiekite su montuotoju. | Centralė nepranešė apie nė vieną sritį. |
| Kai kurių duomenų nepavyko perskaityti. Jūsų „PC Download“ kodas gali būti neteisingas. | Komunikatorius negalėjo nuskaityti centralės duomenų; patikrinkite „PC Download“ kodą įrenginio nustatymuose. |

<span id="other-region"></span>

#### Įrenginys yra „Europe v1“ arba kitame regione

Protegus veikia atskirais regionais: **Europe v2**, **North America v2** ir **Asia v2**. **Europe v1** yra senoji Protegus. Įrenginys vienu metu veikia tik viename iš jų. Jei jūsų įrenginys prijungtas prie kito regiono, programėlė tai nustato, kai jį pridedate:

- **Ten sistema priklauso jums ir el. pašto adresas tas pats.** Jei programėlė atveria langą **Perleisti įrenginį**, patikrinkite regioną po užrašu „Šiuo metu jūsų įrenginys veikia“ ir sistemą po užrašu „Tai yra veikianti sistema“, tada paspauskite **Perduoti** ir užbaikite naujos sistemos pridėjimą. Įrenginį perkėlus, senoji sistema nustoja veikti.
- **Ten sistema priklauso jums, bet užregistruota kitu jūsų el. pašto adresu.** Prisijunkite prie Protegus2 tuo adresu regione, kuriame norite naudoti įrenginį, ir pridėkite įrenginį. Jei paskyros tuo adresu ten neturite, ją sukurkite.
- **Ten sistema priklauso kitam asmeniui.** Programėlė rašo „Only the owner of that system can move it here.“ (perkelti gali tik tos sistemos savininkas). Paprašykite savininko ten ištrinti sistemą ir pridėkite įrenginį dar kartą. Tas pats pranešimas rodomas, kai sistema savininko neturi ir liko įmonei: tada kreipkitės į įmonę.
- **Ten įrenginys nepriskirtas jokiai sistemai.** Pridedant programėlė pati bando jį perkelti. Įrenginys turi būti prisijungęs, o jo programinė įranga – palaikyti perkėlimą.
- **„… negalime jo perkelti čia dėl nepalaikomos programinės įrangos versijos“.** Jei įrenginiui yra naujesnė programinė įranga, atnaujinkite ją, kaip aprašyta įrenginio instrukcijoje, ir pridėkite įrenginį dar kartą. Jei naujesnės nėra arba pranešimas kartojasi, [parašykite techninei pagalbai](#support-ticket).

Jei jūsų turima sistema neprisijungusi, o Protegus randa, kad jos įrenginys prisijungęs kitame regione, pagrindiniame ekrane klausiama: „Jūsų įrenginys yra kitame regione, ar norėtumėte perkelti jį į esamą regioną?“ Paspauskite **Taip**, jei įrenginį norite naudoti čia. Programėlė iki minutės laukia, kol sistema prisijungs. Jei perkelti nepavyksta, pabandykite vėliau arba [parašykite techninei pagalbai](#support-ticket).

<span id="home-screen"></span>

## Pagrindinis ekranas

Prisijungus atsiveria jūsų sistemos pagrindinis ekranas. Jei turite kelias sistemas, atsiveria ta, kuria naudojotės paskutinį kartą.

![Protegus programėlės pagrindinis sistemos „Pavyzdinė sistema“ ekranas, kaip jį mato savininkas: viršuje kairėje meniu ženklas, dešinėje įrankio ženklas ir trijų taškų meniu; „Prijungta“ su tinklo ženklu; penki naujausi įvykiai ir „Rodyti daugiau“; sritis „Namai“ – „Įjungta“ ir sritis „Garažas“ – „Pasiruošęs įjungti“, „Išjungta“, kiekviena su mygtukais „Nakties“, „Įjungti“, „Išjungti“ ir „Dienos“.](./protegus-app/protegus-home-general-phone.webp){ .trik-mob-img }

Iš viršaus į apačią:

- **☰** atveria meniu; žr. [Kaip pereiti į kitą sistemą](#switch-systems).
- **⋮** atveria **Redaguoti pagrindinį ekraną** ir **Sistemos konfigūracija** (sistemos **Nustatymai**). Jei sistema turi montuotoją, šalia yra įrankio ženklas, kuriuo galite paprašyti jo pagalbos; žr. [Kaip paprašyti montuotojo pagalbos](#installer-assistance).
- Po sistemos pavadinimu rodoma **Prijungta** arba **Atsijungęs**. Paspauskite būseną, ir matysite ryšio tipą bei signalo stiprumą.
- **Sutrikimas:** rodomas, kai sistema praneša apie gedimą. Paspauskite jį, ir matysite gedimus bei atviras zonas.
- Toliau – blokai: **Įvykiai** (žr. [Įvykiai ir pranešimai](#events)), sritys (žr. [Apsaugos įjungimas ir išjungimas](#arming)), **PGM išvestys** (žr. [Išėjimų valdymas](#outputs)), **Temperatūros jutikliai**, **Video** (tiesioginis kamerų vaizdas), **Termostatai**, o kai kuriems komunikatoriams – ir **Įrenginio būsena**. Blokas rodomas tik tada, kai sistema tokią funkciją turi ir jums leista ją matyti.

Norėdami atnaujinti ekraną, traukite jį žemyn, kol pasirodys „Atleiskite, kad atnaujintumėte.“, ir atleiskite. Būsenų pokyčiai, pvz., kai apsauga įjungiama klaviatūra, pasirodo ir savaime.

<span id="switch-systems"></span>

### Kaip pereiti į kitą sistemą

Atverkite meniu (☰). Po atverta sistema išvardytos kitos jūsų sistemos; paspauskite tą, kurią norite atverti. Jei sąrašo nematyti, paspauskite atvertos sistemos pavadinimą.

![Protegus programėlės šoninis meniu, kaip jį mato paprastas vartotojas: „Pavyzdinis savininkas“ su žyma „GENERAL USER“; „Skydelis“; „Pridėti sistemą“; sistemų sąrašas su atverta sistema „Pavyzdinė sistema“ ir sistema „Sodyba“, prie kurios rodoma atrakinta spyna; toliau „Įvykiai“, „Vartotojai“, „Nustatymai“ ir „Mano kameros“; apačioje „Įrenginio konfigūracija“, „Pagalba“ ir „Aplikacijos nustatymai“.](./protegus-app/protegus-menu-general-phone.webp){ .trik-mob-img }

Jei sistema turi vieną sritį, jos būsena matoma sistemos ženkle. Paspauskite ženklą, ir pasirodys mygtukai **Įjungti** ir **Išjungti** (jei centralė palaiko – ir **Dienos** bei **Nakties**).

Po sąrašu yra atvertos sistemos puslapiai: **Įvykiai**, **Vartotojai**, **Išvestys**, **Temperatūros jutikliai**, **Nustatymai** ir **Mano kameros**. Rodomi tik tie, kuriuos sistema turi ir kuriuos jums leista matyti. **Skydelis** – puslapis, kurį iš valdiklių (sričių, išėjimų, kamerų, jutiklių, įvykių) susidėliojate patys. Paspaudę savo vardą meniu viršuje, rasite **Paskyros nustatymai**, **Keisti paskyrą** ir **Atsijungti**; žr. [Paskyra ir pagalba](#account-help).

<span id="edit-home-screen"></span>

### Ką rodyti pagrindiniame ekrane

1. Paspauskite **⋮** → **Redaguoti pagrindinį ekraną**.

    ![Protegus programėlės langas „Redaguoti pagrindinį ekraną“: pažymėti blokai „Įvykiai“ (5), „Sritys“ (2/2), „PGM išvestys“ (0/0) ir „Video“ (0/0), prie kiekvieno dešinėje rodyklės aukštyn ir žemyn; apačioje „Atšaukti“ ir „Patvirtinti“.](./protegus-app/protegus-edit-home-phone.webp){ .trik-mob-img }

2. Jei bloko nereikia, nuimkite jo žymėjimą. Norėdami bloką perkelti, tempkite jį už rodyklių dešinėje.
3. Paspauskite bloko pavadinimą ir pasirinkite, kurias sritis, išėjimus, jutiklius, kameras ar termostatus jis rodys. Bloke **Įvykiai** nustatykite **Rodyti įvykius** (nuo 1 iki 20); sistemose su VideoHub nuotraukas galima paslėpti pažymėjus **Kompaktiška peržiūra (be nuotraukų)**.
4. Paspauskite **Patvirtinti**.

Išdėstymas šiai sistemai išsaugomas jūsų paskyroje, todėl jį matysite ir kituose savo telefonuose. **Rodyti įvykius** ir **Kompaktiška peržiūra (be nuotraukų)** galioja tik šiame telefone arba naršyklėje. Atstatymo mygtuko nėra: norėdami grąžinti blokus, juos vėl pažymėkite.

**Redaguoti pagrindinį ekraną** turi tik paprastų vartotojų paskyros. Montuotojų ir įmonių paskyrose visada rodomi visi blokai.

<span id="offline"></span>

### Kai sistema atsijungusi

**Atsijungęs** po sistemos pavadinimu reiškia, kad įrenginys neprisijungęs prie Protegus. Kol ryšio nėra, programėlė negali nei įjungti ar išjungti apsaugos, nei valdyti išėjimų. Ji rodo „Sistema yra nepasiekiama. Bandykite dar kartą arba patikrinkite ryšį“. Patikrinkite įrenginio maitinimą ir interneto ryšį arba kreipkitės į montuotoją.

Virš blokų gali pasirodyti dar du pranešimai:

| Pranešimas | Ką jis reiškia | Ką daryti |
|---|---|---|
| No response from security panel. Please check that PC download password matches on both, panel and the transmitter. (centralė neatsako; patikrinkite, ar centralėje ir komunikatoriuje sutampa „PC Download“ kodas) | Įrenginys prisijungęs, bet apsaugos centralė jam neatsako. | Paprašykite montuotojo patikrinti įrenginio ir centralės ryšį. |
| Netinkamas „Protegus2“ paslaugos prieigos kodas. Prašome nustatyti jį meniu punkte "Sistemos informacija". | Programėlėje išsaugotas paslaugos prieigos kodas nesutampa su nustatytu įrenginyje. | Teisingą kodą įrašykite lange [Sistemos informacija](#system-information). |

<span id="arming"></span>

## Apsaugos įjungimas ir išjungimas

Srities apsaugą įjungti ir išjungti galima trijose vietose:

- srities kortelėje pagrindiniame ekrane;
- srities lange (paspauskite kortelę);
- sistemų sąraše, jei sistema turi tik vieną sritį.

![Protegus programėlės pagrindinis sistemos „Pavyzdinė sistema“ ekranas, būsena „Prijungta“: naujausi įvykiai „Sritis išjungta, Garažas, 17:18“ ir „Sritis įjungta, Garažas, 07:42“, nuoroda „Rodyti daugiau“; sritis „Namai“ – „Įjungta“, mygtukai „Nakties“, „Įjungta“ (paryškintas), „Išjungti“ ir „Dienos“; sritis „Garažas“ – „Pasiruošęs įjungti“, „Išjungta“, mygtukai „Nakties“, „Įjungti“, „Išjungti“ (paryškintas) ir „Dienos“.](./protegus-app/protegus-home-areas-phone.webp){ .trik-mob-img }

Mygtukai yra **Įjungti**, **Išjungti**, **Dienos** ir **Nakties**. DSC centralėse vietoj **Nakties** rodomas **Pasišalinęs**. Ką saugo **Dienos** ir **Nakties** režimai, nustatyta apsaugos centralėje, todėl žr. centralės instrukciją (FLEXi SP3: [FLEXi SP3 vartotojo instrukcija](../control-panels/sp3/paradox-user-guide/index.md)).

**Dienos** ir **Nakties** rodomi tik tada, kai programėlė centralę valdo tiesiogiai. Jei sritis valdoma vienu iš įrenginio išėjimų (jis laidais prijungtas prie centralės jungiklio zonos; žr. [Naujos sistemos pridėjimas](#add-system)), programėlė rodo tik **Įjungti** ir **Išjungti** ir klaviatūros kodo niekada neprašo. Jei sritis nevaldoma nei vienu, nei kitu būdu, jos lange vietoj mygtukų rodoma **Spustelėkite, kad priskirtumėte išvestį**.

### Kaip įjungti arba išjungti srities apsaugą

1. Srities kortelėje arba lange paspauskite **Įjungti**, **Dienos**, **Nakties** arba **Išjungti**.

    ![Protegus programėlės srities „Garažas“ langas: mygtukai „Nakties“, „Įjungti“, „Išjungti“ ir „Dienos“, eilutė „Zonų būsenos“ ir šiandienos įvykiai: „Sritis išjungta“ 17:18 ir „Sritis įjungta“ 07:42, po jais mygtukas „Daugiau“.](./protegus-app/protegus-area-view-phone.webp){ .trik-mob-img }

2. Jei programėlė prašo kodo (**Įveskite klaviatūros kodą**), įveskite šiai sričiai galiojantį centralės vartotojo kodą ir paspauskite žalią rodyklę. Kad kitą kartą kodo vesti nereikėtų, prieš tai pažymėkite **Įsiminti**.

    ![Protegus programėlės klaviatūra virš srities „Garažas“ lango: „Įveskite klaviatūros kodą“, tuščias laukas su akies ženklu kodui parodyti, nepažymėtas langelis „Įsiminti“, skaitmenys nuo 0 iki 9, trynimo mygtukas ir žalia rodyklė kodui patvirtinti.](./protegus-app/protegus-area-keypad-phone.webp){ .trik-mob-img }

3. Kol komanda vykdoma, mygtuke matyti judantys taškeliai, o prie srities rašoma **Įjungiama…** arba **Išjungiama…**.
4. Kai centralė patvirtina komandą, matote naują srities būseną: **Įjungta**, **Dienos**, **Nakties** (arba **Pasišalinęs**) ar **Išjungta**.

Jei centralė per maždaug dvi minutes komandos nepatvirtina, prie srities rodoma **Nežinoma**.

Kai srities apsauga išjungta, po jos pavadinimu rodoma **Pasiruošęs įjungti** arba **Neparuošta**. Prie **Neparuošta** nurodomas ir atvirų zonų skaičius.

<span id="arming-keypad-code"></span>

### Klaviatūros kodas

Klaviatūros kodas – vienas iš apsaugos centralės vartotojų kodų, sudarytas iš 4 arba 6 skaitmenų. Tai ne jūsų Protegus slaptažodis.

Pažymėjus **Įsiminti**, po pirmos sėkmingos komandos kodas išsaugomas jūsų paskyrai ir šiai sričiai, ir programėlė jo nebeprašo. Kiti sistemos vartotojai išsaugo savo kodus. Norėdami išsaugotą kodą ištrinti, atverkite sritį ir paspauskite **Pamiršti PIN**.

![Protegus programėlės srities „Garažas“ langas, kai kodas išsaugotas: viršuje dešinėje, virš mygtukų „Nakties“, „Įjungti“, „Išjungti“ ir „Dienos“, rodoma „Pamiršti PIN“.](./protegus-app/protegus-area-forget-pin-phone.webp){ .trik-mob-img }

--8<-- "lt/faq/index.md:protegus-incorrect-keypad-code"

### Kai yra atvirų zonų

Jei įjungiant apsaugą kuri nors zona yra atvira arba joje yra gedimas, centralė apsaugos neįjungia. Tada programėlė atveria langą **Apeiti pažeistas zonas (bypass)** su atvirų zonų sąrašu.

1. Pažymėkite zonas, kurias norite apeiti, arba **Pasirinkti viską**.
2. Paspauskite **Patvirtinti**. Programėlė apeina pažymėtas zonas ir dar kartą siunčia komandą įjungti apsaugą.

![Protegus programėlės langas „Apeiti pažeistas zonas (bypass)“: nepažymėti langeliai „Pasirinkti viską“, „Galinės durys“ ir „Garažo langas“, mygtukai „Atšaukti“ ir „Patvirtinti“.](./protegus-app/protegus-area-bypass-zones-phone.webp){ .trik-mob-img }

Jei srities būsenos keisti nenorite, paspauskite **Atšaukti**. Apeita zona aliarmo nesukelia, todėl apeikite tik tas zonas, kurias tikrai saugu palikti be apsaugos.

Zonas apeiti galima ir prieš įjungiant apsaugą: srities lange paspauskite **Zonų būsenos** (rodoma tik tada, kai programėlė centralę valdo tiesiogiai). Sąraše **Zonos būsena / apėjimas** matyti kiekvienos zonos būsena ir jungiklis jai apeiti.

![Protegus programėlės sąrašas „Zonos būsena / apėjimas“: 3 zona „Garažo vartai“ uždaryta, 4 zona „Galinės durys“ atvira (raudonas šauktukas), 5 zona „Garažo langas“ apeita (jungiklis įjungtas), 6 zona „Garažo judesys“ uždaryta.](./protegus-app/protegus-zone-status-list-phone.webp){ .trik-mob-img }

Apeiti zoną iš sąrašo pavyks tik tada, kai centralė leidžia apėjimą, o jums leista valdyti zonas. G16T, E16T ir FireCom šios funkcijos neturi. Naudojant DSC centrales programėlė negali parodyti, ar zona apeita, net jei apėjimas suveikė.

### Kai srityje kilo aliarmas

Iki penkių minučių po aliarmo prie srities rodoma **Imtis veiksmų**, jei centralė tai palaiko. Paspauskite ir pasirinkite:

- **Išjungti** – išjungia srities apsaugą;
- **Nutildyti sireną** – nutildo sireną;
- **Atšaukti pavojų** – atšaukia aliarmą centralėje ir programėlėje;
- **Perkrauti gaisro jutiklius** – tik kilus gaisro aliarmui ir jei centralė tai palaiko.

<span id="linked-areas"></span>

### Susietos sritys

Kartu su viena sritimi gali įsijungti arba išsijungti ir kitų sričių apsauga. Tai nustatoma srities nustatymuose: **Automatiškai įjungti apsaugą šiai sričiai kai įjungiama sritis** ir **Automatiškai išjungti apsaugą kai išjungiama sritis**. Prie srities, kuri turi susietų sričių, rodomas grandinės ženklas. Jei susietos srities būsenos pakeisti nepavyksta, programėlė ją parodo sąraše **Nepavykusios sritys** ir nurodo priežastį.

<span id="arming-schedule"></span>

### Ar programėlė gali įjungti apsaugą nustatytu laiku?

Pati programėlė laikmačio neturi. Grafiką reikia nustatyti apsaugos centralėje:

- **FLEXi SP3:** atverkite **Išplėstiniai nustatymai → Sistemos nustatymai → Grafikai**. Nustatykite sritį, laiką, savaitės dienas ir veiksmą (įjungti, dienos, nakties ar išjungti), įjunkite grafiką ir paspauskite **Įrašyti**. Jums turi būti leista redaguoti išplėstinius nustatymus (teisė **Redaguoti**). Centralė turi būti prisijungusi, o jos programinės įrangos versija – 1.12 arba naujesnė. Tie patys grafikai aprašyti SP3 instrukcijoje, lango [„Sistemos parinktys“](../control-panels/sp3/index.md#52-langas-sistemos-parinktys) skirtuke „Grafikas“.
- **Kito gamintojo centralė su GET, GT, GT+ arba E16 komunikatoriumi:** centralės instrukcijoje pasižiūrėkite, ar ji gali automatiškai įjungti apsaugą, ir tai nustatykite centralėje. Kai centralė praneša, kad apsauga įjungta, programėlėje ta sritis rodoma kaip įjungta.

<span id="arming-fails"></span>

### Kodėl nepavyksta įjungti ar išjungti apsaugos?

Programėlė parodo priežastį. Kai kurių centralių pranešimai gali šiek tiek skirtis.

| Pranešimas | Ką jis reiškia | Ką daryti |
|---|---|---|
| Neteisingas klaviatūros kodas. Prašome pabandyti dar kartą. | Centralė kodo nepriėmė. | Įveskite galiojantį vartotojo kodą; žr. [Klaviatūros kodas](#arming-keypad-code). |
| Atsiveria langas **Apeiti pažeistas zonas (bypass)** | Yra atvirų zonų arba zonų su gedimu. | Uždarykite jas arba apeikite. |
| Sistema yra nepasiekiama. Bandykite dar kartą arba patikrinkite ryšį | Įrenginys neprisijungęs prie Protegus. | Patikrinkite įrenginio maitinimą ir ryšį. |
| Įrenginys negalėjo apdoroti užklausos, ji galėjo būti neteisinga | Centralė atmetė komandą. | Bandykite dar kartą. Jei pranešimas kartojasi, kreipkitės į montuotoją. |
| Įrenginys atsakė, kad sistemos būsena nepasikeitė, todėl išjungimas nepavyko. | Centralė atsakė, bet apsaugos neišjungė. | Bandykite dar kartą arba išjunkite apsaugą klaviatūra. |
| Atsiprašome, bet jūs negalite pakeisti srities būsenos. Susisiekite su Jūsų montuotoju. | Sritis centralėje išjungta arba nesukonfigūruota. | Kreipkitės į montuotoją. |
| Jūs neturite leidimo atlikti šią operaciją. | Jums neleista valdyti šios srities. | Paprašykite sistemos savininko suteikti teisę. |
| Šiuo metu vykdoma operacija. Palaukite, kol baigsis. | Sistema dar vykdo kitą komandą. | Palaukite ir bandykite dar kartą. |
| Nėra interneto ryšio arba Ryšys nestabilus. Užklausa išsiųsta 3 kartus, bet vis tiek nepavyko. | Telefonas nepasiekia Protegus. | Patikrinkite telefono interneto ryšį ir bandykite dar kartą. |

<span id="sos"></span>

### SOS mygtukas

!!! warning "Įspėjimas"

    **SOS** neskambina skubios pagalbos numeriu. Jei jums gresia pavojus, skambinkite 112 patys.

Pagrindiniame ekrane esantis mygtukas **SOS** iš jūsų telefono į Protegus siunčia pavojaus signalą. Šią funkciją savo prižiūrimoms sistemoms gali įjungti saugos įmonė. Mygtuką matysite tik tada, kai:

- jūsų sistema Protegus priskirta įmonei, kuri yra įjungusi SOS;
- jūsų paskyra turi teisę jį naudoti, o jei paskyra priklauso įmonei, jūsų narystė joje aktyvi;
- sistema turi sričių (vartų valdikliuose GATOR šio mygtuko nėra).

Jei **SOS** nematote, bet norėtumėte jį turėti, arba jei paspaudus nieko nevyksta, kreipkitės į jūsų sistemą prižiūrinčią įmonę. Kad galėtumėte išsiųsti SOS, jūsų paskyrai turi būti prieinama bent viena sritis.

1. Paspauskite **SOS**.
2. **Matote vieną sritį:** prie užrašo „SOS bus išsiųstas po“ prasideda 4 sekundžių atgalinis skaičiavimas, tada programėlė išsiunčia signalą. Jei signalo siųsti nenorite, iki tol paspauskite **Atšaukti**.
   **Matote kelias sritis:** programėlė rodo **Pasirinkite sritį** ir išsiunčia signalą iš karto, kai paspaudžiate sritį. Atgalinio skaičiavimo tada nėra.
3. „SOS signalas išsiųstas“ reiškia, kad Protegus signalą priėmė. Tai nereiškia, kad jį kas nors pamatė. Ar signalas rodomas tarp įvykių ir ar jis perduodamas į stebėjimo pultą, įmonė nustato atskirai. Paklauskite jos, kaip ji reaguoja į SOS signalą.

**Jūsų buvimo vieta.** Jei lange **Sistemos informacija** įjungta **Siųsti GPS su SOS paspaudimu** (kai kuriose paskyrose – **Sistemos funkcijos → SOS su GPS**), telefono programėlė jūsų buvimo vietą gali perduoti vos paspaudus **SOS**, net jei paskui siuntimą atšaukiate. Prieš tai telefonas gali paprašyti leidimo naudoti buvimo vietą.

**Sirena.** Mygtukas **SOS** sirenos neįjungia. Ją įjungia pačios centralės panikos funkcija, jei nustatytas garsinis aliarmas. Kaip tai nustatyti FLEXi SP3 klaviatūrai, žr. „Pavojaus tipas“ SP3 instrukcijos skyriuje [„Moduliai“](../control-panels/sp3/index.md#55-langas-moduliai) (programėlėje šis nustatymas vadinasi **Panikos aliarmo tipas**).

<span id="outputs"></span>

## Išėjimų valdymas

Išėjimai (PGM) įjungia ir išjungia tai, kas prijungta prie įrenginio: vartus, garažo vartus, apšvietimą. Pagrindiniame ekrane jie yra bloke **PGM išvestys**, o meniu – puslapyje **Išvestys**.

### Kaip įjungti arba išjungti išėjimą

Paspauskite išėjimo mygtuką. Kol komanda vykdoma, vietoj ženklo rodomi judantys taškeliai, o kiti paspaudimai laukia savo eilės.

![Protegus programėlės pagrindinis sistemos „Pavyzdinė sistema“ ekranas: naujausi įvykiai, sritys „Namai“ („Įjungta“) ir „Garažas“ („Išjungta“), o po jomis du išėjimų mygtukai: „Vartai“ su vartų ženklu ir „Kiemo apšvietimas“ su šviečiančios lemputės ženklu.](./protegus-app/protegus-home-outputs-phone.webp){ .trik-mob-img }

- **Lygis**: kiekvienas paspaudimas išėjimą įjungia arba išjungia. Ženklas rodo būseną, kurią pranešė įrenginys.
- **Impulsas**: paspaudus išėjimas įsijungia nustatytam laikui ir pats išsijungia. Likusias sekundes rodo apskritimas. Jei tuo metu paspausite dar kartą, išėjimas išsijungs anksčiau.

Ženklas rodo įrenginio praneštą išėjimo būseną, o ne tai, ar vartai arba durys iš tikrųjų pajudėjo.

Palaikykite mygtuką paspaudę, ir pasirodys **Redaguoti** (išėjimo nustatymai) ir **Keisti dydį** (mygtuko dydis pagrindiniame ekrane). Kuriuos išėjimus rodyti pagrindiniame ekrane, pasirinksite paspaudę **⋮** → **Redaguoti pagrindinį ekraną** ir **PGM išvestys**; žr. [Ką rodyti pagrindiniame ekrane](#edit-home-screen).

Išėjimas, kuris įjungia ir išjungia srities apsaugą, atskiru mygtuku nerodomas. Tokia sritis valdoma jos pačios mygtukais; žr. [Apsaugos įjungimas ir išjungimas](#arming).

<span id="output-settings"></span>

### Išėjimo nustatymai

Atverkite meniu, paspauskite **Nustatymai → Išvestys** ir pasirinkite išėjimą:

- **Išėjimo pavadinimas** ir ženklas: paspauskite ženklą ir lange **Pasirinkite piktogramą** parinkite kitą.
- **Impulsas** ir **Impulso trukmė sekundėmis** (naujam išėjimui nustatytos 3 sekundės) arba **Lygis**.

![Protegus programėlės išėjimo „Vartai“ langas: „Išėjimo numeris“ 1, „Išėjimo pavadinimas“ Vartai, dešinėje vartų ženklas, pasirinktas „Impulsas“, „Impulso trukmė sekundėmis“ 3, „Lygis“ nepasirinktas; apačioje „Atšaukti“ ir „Išsaugoti“.](./protegus-app/protegus-output-settings-phone.webp){ .trik-mob-img }

Paspauskite **Išsaugoti**. Išėjimus keisti gali tik vartotojai, kuriems leista juos redaguoti. Vartų valdiklių GATOR išėjimus čia galima ir pridėti arba ištrinti, o jų grafikai yra lange **Išplėstiniai nustatymai**.

### Kas kuriuos išėjimus gali valdyti

Sistemos savininkas gali valdyti visus išėjimus. Kitiems vartotojams išėjimus savininkas parenka jų nustatymuose: prie **Leisti valdyti išėjimus** kiekvienas išėjimas turi savo jungiklį. FLEXi centralėse prieš tai reikia įjungti **Can control outputs** (gali valdyti išėjimus). Žr. [Ką vartotojui galima leisti](#user-permissions).

Jei GATOR naudojamas pažangusis vartų stebėjimas ir vartai valdomi, kai apeitas saugos įėjimas, programėlė parodo **Reikalingas saugumo patvirtinimas**: patvirtinkite, kad apžiūrėjote vartų zoną ir ji laisva: joje nėra nei žmonių, nei kliūčių.

<span id="outputs-fail"></span>

### Kodėl nepavyksta įjungti ar išjungti išėjimo?

| Pranešimas | Ką jis reiškia | Ką daryti |
|---|---|---|
| Jūs neturite leidimo atlikti šią operaciją. arba Access denied. You do not have permission to perform this operation. (prieiga uždrausta, neturite leidimo) | Jums neleista valdyti šio išėjimo. | Paprašykite sistemos savininko suteikti teisę. |
| Sistema yra nepasiekiama. Bandykite dar kartą arba patikrinkite ryšį | Įrenginys neprisijungęs prie Protegus. | Patikrinkite įrenginio maitinimą ir ryšį. |
| Failed to change status. Make sure device is online or try again later. (būsenos pakeisti nepavyko; patikrinkite, ar įrenginys prisijungęs, arba bandykite vėliau) | Įrenginys neatsakė. | Po akimirkos bandykite dar kartą. |
| There is no such user in the device (įrenginyje tokio vartotojo nėra) arba This user does not have permission to control the device (šiam vartotojui neleista valdyti įrenginio) | Jūsų komandą atmetė pats įrenginys. | Paprašykite sistemos savininko arba montuotojo patikrinti, ar esate įrašyti įrenginio vartotojų sąraše ir ar jums ten leista jį valdyti. |
| Nėra interneto ryšio arba Ryšys nestabilus. Užklausa išsiųsta 3 kartus, bet vis tiek nepavyko. | Telefonas nepasiekia Protegus. | Patikrinkite telefono interneto ryšį ir bandykite dar kartą. |

<span id="system-settings"></span>

## Sistemos nustatymai

Atverkite meniu (☰) ir paspauskite **Nustatymai** arba pagrindiniame ekrane paspauskite **⋮** → **Sistemos konfigūracija**. Puslapyje rodoma tik tai, ką sistema turi ir ką jums leista matyti.

![Protegus programėlės nustatymų sąrašas „Konfigūruoti Pavyzdinė sistema“: „Sistemos informacija“, „Pranešimų nustatymai“, „Sritys“, „Zonos“, „Išvestys“, „Vartotojai“, „Mano kameros“, „Išplėstiniai nustatymai“, toliau „Perduoti sistemą“, „Sistema nesinchronizuota?“ ir „Pašalinti sistemą“.](./protegus-app/protegus-system-settings-phone.webp){ .trik-mob-img }

| Punktas | Kam jis skirtas |
|---|---|
| **Sistemos informacija** | Sistemos pavadinimas, adresas, laiko juosta ir paslaugos prieigos kodas; žr. žemiau. |
| **Pranešimų nustatymai** | Žr. [Pranešimų nustatymas](#notifications). |
| **Sritys** (FC – **Grupės**) | Sričių pavadinimai ir susietos sritys; žr. žemiau. |
| **Zonos** (GV17 ir WP17 – **Įėjimai**) | Zonų pavadinimai, jų sritys ir kameros; žr. žemiau. |
| **Išvestys** | Žr. [Išėjimo nustatymai](#output-settings). |
| **Įrenginiai** | Centralės bevieliai įrenginiai. Rodoma, jei centralė jų turi. |
| **Temperatūros jutikliai** | Jutiklių pavadinimai ir ribos, termostatai; žr. žemiau. |
| **Perkrauti priešgaisrinius jutiklius** | Žr. žemiau. |
| **Vartotojai** | Žr. [Vartotojai ir jų teisės](#users). |
| **Mano kameros** | Žr. žemiau. |
| **Išplėstiniai nustatymai** | Žr. [Išplėstiniai nustatymai](#advanced-settings). |
| **Perduoti sistemą** | Sistema perduodama kitam asmeniui; žr. [Sistemą perdavė jums](#ownership-transfer). |
| **Sistema nesinchronizuota?** | Žr. žemiau. |
| **Pašalinti sistemą** | Žr. žemiau. |

Keisti sritis, zonas, kameras, jutiklius ir sistemos informaciją gali tik savininkas ir montuotojas. Kiti vartotojai šiuos puslapius gali tik peržiūrėti, o **Sistema nesinchronizuota?** ir **Perkrauti priešgaisrinius jutiklius** nemato. Pranešimus kiekvienas vartotojas nusistato pats (**Pranešimų nustatymai**). Apie punktus **Vartotojai** ir **Išplėstiniai nustatymai** žr. [Ką vartotojui galima leisti](#user-permissions).

<span id="system-information"></span>

### Sistemos informacija

- **Pavadinimas**, **Adresas** ir **Laiko juosta**: pakeiskite ir paspauskite **Išsaugoti**.
- **Prieigos kodas**: įrenginio Protegus paslaugos prieigos kodas, 6 skaitmenys. Jei programėlė rašo „Netinkamas „Protegus2“ paslaugos prieigos kodas. Prašome nustatyti jį meniu punkte "Sistemos informacija".“, įveskite kodą, kuris nustatytas įrenginyje.
- **Unikalus ID**: įrenginio identifikatorius. Paspaudus jis nukopijuojamas. Pakeisti jo negalima.
- **Ownership** (nuosavybė): įmonė, kuriai priklauso sistema, jei tokia yra. Jei vartotojų sąrašo atverti negalite, čia rodomas savininko vardas, el. paštas ir telefonas.

Kiti vartotojai paslaugos prieigos kodo ir unikalaus ID nemato.

### Sritys

Paspauskite sritį, pakeiskite lauką **Srities pavadinimas** ir paspauskite **Išsaugoti**. Dar du nustatymai susieja sritis tarpusavyje (žr. [Susietos sritys](#linked-areas)):

- **Automatiškai įjungti apsaugą šiai sričiai kai įjungiama sritis**: pasirinkite kitą sritį. Kai įjungiama jos apsauga, įsijungia ir šios srities apsauga.
- **Automatiškai išjungti apsaugą kai išjungiama sritis**: kartu su ta sritimi išsijungia ir šios srities apsauga.

Jei įrenginys centralės apsaugą įjungia vienu iš savo išėjimų, jis nurodomas prie **Valdyti naudojant Protegus2**: pasirinkite **Priskirtas išėjimas** ir jo veikimo būdą – **Impulsas** (jo ilgis – **Impulso trukmė sekundėmis**) arba **Lygis**.

Daugumos centralių, kurias programėlė valdo tiesiogiai, sritys gaunamos iš centralės, todėl jas galima pervadinti, bet ne pridėti ar ištrinti. Kitose sistemose sritis pridedama mygtuku **+**, o ištrinama paspaudus šiukšliadėžės ženklą; prieš ištrindama programėlė klausia „Ar tikrai norite ištrinti šią sritį?“.

### Zonos

Paspauskite zoną. Lauke **Zonos pavadinimas** galite ją pervadinti, o prie **Pasirinkite sritis, kurioms priklauso ši zona** – pakeisti jos sritis (turi likti bent viena). Prie užrašo **Priskirti kamerą prie** ir zonos pavadinimo su zona galite susieti vieną kamerą: kilus zonos aliarmui, atsivers tiesioginis tos kameros vaizdas.

Jei jums leista apeiti zonas, zonos lange dar yra **Apeiti zoną (bypass)** arba **Atšaukti zonos apeitį (bypass)**.

Zonų tipai ir uždelsimo laikai nustatomi pačioje centralėje: lange **Išplėstiniai nustatymai** arba programa TrikdisConfig; žr. įrenginio instrukciją.

Paspaudus šiukšliadėžės ženklą, zona pašalinama iš karto, be klausimo. Jei programėlė centralę valdo tiesiogiai, zona tik paslepiama programėlėje: norėdami ją grąžinti, paspauskite **+** ir pasirinkite zoną.

### Kameros

Paspauskite **+** ir pasirinkite:

- **Pridėti kamerą**, jei kameros duomenis įvesite patys: **Kameros pavadinimas**, **Protokolas** (https://, http:// arba rtsp://), **Prisijungimo prie kameros URL arba IP adresas**, **Prievadas ("Port")**, **Kameros vartotojo vardas**, **Kameros vartotojo slaptažodis** ir **Tiesioginio srauto kelias**. Vietoj to galite įklijuoti visą kameros nuorodą – laukai užsipildys patys.
- **Aptikti vietines kameras** arba **Susieti VideoHub su sistema**, jei kameros prijungtos per TRIKDIS VideoHub; žr. [VideoHub instrukciją (anglų k.)](/en/video-verification/videohub/).

Kameros lange ją galima susieti su zonomis. HTTP ir HTTPS srautai atveriami atskirame lange (naršyklėje – naujame skirtuke). Tiesioginis vaizdas rodomas pagrindinio ekrano bloke **Video**. Norėdami kamerą ištrinti, atverkite ją ir viršuje paspauskite **Pašalinti**; patvirtinti programėlė neprašo.

### Temperatūros ir gaisro jutikliai

Puslapyje **Temperatūros jutikliai** išvardyti sistemos jutikliai, o jei centralė turi termostatų – ir jie. Paspaudę jutiklį galite jį pervadinti, o FLEXi SP3 ir FC centralėse – ir nustatyti aukštos bei žemos temperatūros ribas pranešimams.

**Perkrauti priešgaisrinius jutiklius** grąžina gaisro jutiklius į pradinę būseną po gaisro aliarmo. Pirmiausia patikrinkite visus jutiklius ir įsitikinkite, kad niekas nedega, tada paspauskite **Perkrauti gaisro jutiklius**. Komanda išsiunčiama iš karto, be klausimo.

<span id="out-of-sync"></span>

### Sistema nesinchronizuota?

Protegus pati sinchronizuoja programėlės duomenis su įrenginiu. Jei programėlėje matomi pavadinimai, būsenos ar reikšmės vis tiek skiriasi nuo esančių įrenginyje, paspauskite **Sistema nesinchronizuota?** → **Sinchronizuoti**. Programėlė duomenis iš naujo nuskaitys iš įrenginio; tai gali užtrukti kelias minutes. Jei po 3 minučių nuskaitymas dar nebaigtas, programėlė rašo „Sinchronizavimas užtruko per ilgai. Pabandykite dar kartą.“

<span id="delete-system"></span>

### Pašalinti sistemą

Jei esate savininkas, paspauskite **Pašalinti sistemą** → **Taip ištrinti**. Sistema ištrinama visam laikui ir visiems: pašalinamos jos sritys, zonos, išėjimai ir įvykiai, o visi vartotojai jos programėlėje nebemato.

Jei sistema turi galiojančią prenumeratą, programėlė pirmiausia klausia, ar ją nutraukti. Paspaudus **Taip**, nutraukiama prenumerata, o tada ištrinama sistema. Paspaudus **Ne**, sistema ištrinama, o prenumerata lieka galioti.

Jei nesate savininkas, **Pašalinti sistemą** pašalina tik jus; žr. [Kaip pasitraukti iš sistemos](#leave-system).

<span id="advanced-settings"></span>

## Išplėstiniai nustatymai

**Išplėstiniai nustatymai** – tai paties įrenginio konfigūracija, tie patys nustatymai kaip programoje TrikdisConfig, tik keičiami internetu. Jie skirti montuotojams. Kiekvieno įrenginio nustatymai aprašyti jo instrukcijoje; žr. [Nustatymai įrenginių instrukcijose](#device-settings-manuals).

### Kaip atverti išplėstinius nustatymus

Įrenginys turi būti prisijungęs ir pridėtas į programėlę.

1. Atverkite sistemą, tada meniu (☰ viršuje kairėje) ir paspauskite **Nustatymai**. Kompiuteryje **Išplėstiniai nustatymai** yra sistemos meniu kairėje.

    ![Protegus programėlės šoninis meniu atvertoje sistemoje: vartotojas „Pavyzdinis montuotojas“, vaidmuo INSTALLER; „Skydelis“, „Pridėti sistemą“, „Išeiti iš sistemos“, sistemos kortelė „Pavyzdinė sistema, Prijungta, Adresas: Pavyzdžio g. 1“, toliau „Įvykiai“, „Vartotojai“, „Išvestys“, „Nustatymai“ ir „Mano kameros“, apačioje „Įrenginio konfigūracija“, „Pagalba“ ir „Aplikacijos nustatymai“.](./protegus-app/protegus-menu-phone.webp){ .trik-mob-img }

2. Paspauskite **Išplėstiniai nustatymai**. Jei jų sąraše nėra, žr. [Kas gali atverti išplėstinius nustatymus](#who-can-configure).

3. Pirmą kartą programėlė parodo įspėjimą **Tęskite atsargiai**. Paspauskite **Prisiimti riziką ir tęsti**. Kad šiame telefone arba naršyklėje įspėjimas daugiau nepasirodytų, pažymėkite **Daugiau nerodyti.**

    ![Protegus programėlės langas „Išplėstiniai nustatymai“: įspėjimas „Tęskite atsargiai“, kad šie nustatymai skirti tik profesionalams, langelis „Daugiau nerodyti.“ ir mygtukas „Prisiimti riziką ir tęsti“.](./protegus-app/get-advanced-intro-phone.webp){ .trik-mob-img }

4. Jei sistema turi susijusių sistemų, programėlė klausia „Your system has related systems. Please choose which one you would like to configure.“ (jūsų sistema turi susijusių sistemų; pasirinkite, kurią norite konfigūruoti). Paspauskite **Main** (pagrindinė) arba **Related** (susijusi) su jos IMEI.
5. Jei atsiveria laukas **Prieigos kodas**, įveskite įrenginio Protegus paslaugos prieigos kodą (6 skaitmenys, gamyklinis – 123456).
6. Atsiveria įrenginio nustatymų meniu. Jei nustatymai dar nenuskaityti, paspauskite **Nuskaityti**.

    ![Protegus programėlės GET komunikatoriaus išplėstinių nustatymų meniu: įrenginio kortelė su unikaliu ID, serijos numeriu, „Boot“ ir „Firmware“ versijomis; mygtukai „Nuskaityti“ ir „Įrašyti“; punktai „Sistemos nustatymai“, „Centralės nustatymai“, „Perdavimas į CSP“, „Vartotojų pranešimai“, „Tinklo nustatymai“, „IN/OUT“ ir „Sistemos įvykiai“.](./protegus-app/get-menu-phone.webp){ .trik-mob-img }

7. Programėlė pirmiausia bando gamyklinį įrenginio administratoriaus kodą. Jei įrenginys jo nepriima, atsiveria laukas **Prisijungimo kodas**: įveskite administratoriaus arba montuotojo kodą.
8. Pakeiskite nustatymus ir paspauskite **Įrašyti**, kad jie būtų išsaugoti įrenginyje. Programėlė patvirtina: „Įrenginio konfigūracija buvo sėkmingai įrašyta.“

Jei išeinate neįrašę pakeitimų, programėlė klausia **Išeiti iš konfigūravimo?** Paspauskite **Įrašyti ir išeiti**, jei pakeitimus norite išsaugoti, arba **Išeiti be įrašymo**.

**Jei sistemos programėlėje nėra.** Meniu apačioje esanti **Įrenginio konfigūracija** atveria įrenginio nustatymus pagal unikalų ID, nepridėdama įrenginio prie jūsų paskyros. Lauke **Įveskite unikalų ID nuotolinei konfigūracijai** įrašykite IMEI arba MAC adresą ir paspauskite **Nuskaityti**; kodų programėlė prašo taip pat, kaip aprašyta aukščiau. Jei kompiuterio naršyklė tai palaiko, ten pat galima konfigūruoti ir USB laidu prijungtą įrenginį (**USB įrenginio konfigūracija**).

### Administratoriaus ir montuotojo kodai

**Administratoriaus kodas** (kai kurių įrenginių nustatymuose – **Administrator code**) suteikia visas teises. **Montuotojo kodas** (programėlėje – **Instaliuotojo kodas**) suteikia ribotas teises: nustatymus, kurių administratorius neleido keisti montuotojui, galima tik peržiūrėti. Gamyklinis administratoriaus kodas – 123456 (VideoHub – 12345678). Pakeiskite jį, kad visas teises turėtumėte tik jūs; žr. įrenginio instrukciją.

--8<-- "lt/faq/index.md:protegus-installer-restrictions"

<span id="who-can-configure"></span>

### Kas gali atverti išplėstinius nustatymus

**Išplėstiniai nustatymai** rodomi, kai tenkinamos visos šios sąlygos:

- Įrenginys juos palaiko. Jei programėlė įrenginio konfigūruoti negali, ji rašo „Nepalaikomas“.
- Šioje sistemoje turite teisę naudotis išplėstiniais nustatymais: **Peržiūrėti** leidžia juos atverti, **Redaguoti** – keisti.
- Jei Protegus dirbate įmonės vardu, tos įmonės paskyra yra aktyvi.

Jei jų nematote, paprašykite sistemos savininko įjungti jums **Gali matyti išplėstinius nustatymus**; žr. [Ką vartotojui galima leisti](#user-permissions).

<span id="advanced-messages"></span>

### Išplėstinių nustatymų pranešimai

| Pranešimas | Ką jis reiškia | Ką daryti |
|---|---|---|
| Neteisingas prisijungimo kodas | Įrenginys nepriėmė konfigūravimo kodo. | Įveskite įrenginyje nustatytą administratoriaus arba montuotojo kodą. |
| Netinkamas „Protegus2“ paslaugos prieigos kodas. Prašome nustatyti jį meniu punkte "Sistemos informacija". | Šiai sistemai išsaugotas Protegus paslaugos prieigos kodas nesutampa su nustatytu įrenginyje. | Įrašykite įrenginio paslaugos prieigos kodą: **Nustatymai → Sistemos informacija**. |
| Nepalaikomas | Programėlė šio įrenginio konfigūruoti negali. | Naudokite programą TrikdisConfig. |

<span id="device-settings-manuals"></span>

### Nustatymai įrenginių instrukcijose

| Įrenginys | Kur aprašyti jo nustatymai |
|---|---|
| Komunikatorius GET | [Greitas konfigūravimas su programa TrikdisConfig](../alarm-communicators/cellular/get/index.md#2-greitas-konfiguravimas-su-programa-trikdisconfig) |
| Apsaugos centralė FLEXi SP3 | [Veikimo parametrų nustatymas su programa TrikdisConfig](../control-panels/sp3/index.md#5-veikimo-parametru-nustatymas-su-programa-trikdisconfig) |
| VideoHub | [Nustatymai Protegus programėlėje (anglų k.)](/en/video-verification/videohub/#13-settings-in-the-protegus-app) |

Kitų įrenginių instrukcijose nustatymai taip pat aprašyti pagal programą TrikdisConfig. Programėlėje nustatymai tie patys, bet kai kurie vadinasi kitaip: pvz., TrikdisConfig „Sistemos parinktys“ programėlėje yra **Sistemos nustatymai**.

**Grafikai ir šventinės dienos.** Jie yra įrenginio nustatymuose, o ne pagrindiniame ekrane:

| Įrenginys | Kur rasti išplėstiniuose nustatymuose |
|---|---|
| FLEXi SP3 | **Sistemos nustatymai → Grafikai** ir **Sistemos nustatymai → Atostogos** |
| GATOR | **IN/OUT → Grafikai** – išėjimams, **IN/OUT → Atostogos** – šventinėms datoms ir valandoms, **Vartotojai → Grafikai** – laikui, kada vartotojai gali valdyti vartus |

Valdiklyje GATOR šventinę dieną įjunkite skiltyje **IN/OUT → Atostogos**, tada atverkite išėjimo grafiką ir prie **Atostogų režimas** pasirinkite režimą. Jei tą dieną turi galioti atskiros valandos, ten pat įjunkite ir **Kai šventinės dienos ateina**. Grafikas veikia tik ten, kur priskirtas: išėjimo grafikas – išėjimui, vartotojo grafikas – vartotojui. Kad pakeitimai būtų išsaugoti įrenginyje, paspauskite **Įrašyti**.

<span id="users"></span>

## Vartotojai ir jų teisės

Sąraše **Vartotojai** yra visi, kas naudojasi sistema: savininkas ir įrenginyje įrašyti vartotojai. Vartotojas, kurio el. pašto adresas įrašytas, sistemą mato savo Protegus programėlėje. Vartotojas be el. pašto adreso yra tik įrenginio vartotojas: jis turi klaviatūros kodą arba telefono numerį.

### Kaip atverti vartotojų sąrašą

Atverkite meniu (☰) ir paspauskite **Vartotojai** arba atverkite **Nustatymai → Vartotojai**.

![Protegus programėlės langas „Vartotojai“: dalyje „Savininkas“ – „Pavyzdinis savininkas“, owner@example.com; dalyje „Naudotojai“ su rūšiavimo ir paieškos ženklais – 1 „Pavyzdinis savininkas“ owner@example.com, 2 „Pavyzdinis vartotojas“ user@example.com ir 3 „Pavyzdinis svečias“ <nėra el.pašto>; apačioje dešinėje apvalus mygtukas „+“.](./protegus-app/protegus-users-list-phone.webp){ .trik-mob-img }

- **Savininkas** – sistemos savininkas Protegus.
- **Naudotojai** – įrenginyje įrašyti vartotojai. Skaičius prieš vardą yra vartotojo numeris įrenginyje. **Neaktyvus** žymi išjungtą vartotoją, **&lt;nėra el.pašto&gt;** – vartotoją be Protegus paskyros.
- Kai kurių įrenginių sąraše atskirai rodomi administratoriai (**Įrenginio administratorius**), o FLEXi centralių – **Prižiūrėtojai**.

### Kaip pridėti vartotoją

1. Vartotojų sąraše paspauskite **+**.
2. Lauke **El. pašto adresas** įrašykite asmens adresą, kad sistema atsirastų jo programėlėje, o lauke **Vartotojo vardas** – vardą. **Telefono numeris** neprivalomas.
3. Kai kuriems įrenginiams dar reikia užpildyti laukus **Kodas** (klaviatūros kodas, 4 arba 6 skaitmenys) ir **Vartotojo eilės numeris saugos sistemos vartotojų sąraše**.
4. Pasirinkite, ką vartotojui leidžiate daryti ir kurias sritis bei išėjimus valdyti (žr. [Ką vartotojui galima leisti](#user-permissions)).
5. Paspauskite **Pridėti vartotoją**.

![Protegus programėlės langas „Redaguoti vartotoją“, viršuje „Pašalinti“: el. pašto adresas user@example.com, vartotojo vardas „Pavyzdinis vartotojas“, tuščias telefono numeris, vartotojo eilės numeris saugos sistemos vartotojų sąraše 2; jungikliai: „Gali redaguoti vartotojų sąrašą“ išjungtas, „Gali peržiūrėti įvykius“ įjungtas, „Gali išjungti zonas“ įjungtas, „Gali matyti išplėstinius nustatymus“ išjungtas; „Leisti valdyti sritis“: „Namai“ įjungta, „Garažas“ išjungta; „Leisti valdyti išėjimus“: „Vartai“ įjungta; apačioje „Atšaukti“ ir „Išsaugoti“.](./protegus-app/protegus-user-edit-phone.webp){ .trik-mob-img }

Daugeliui įrenginių programėlė vartotoją įrašo į patį įrenginį, todėl jis turi būti prisijungęs. Jei programėlė kodą įrašo į apsaugos centralę (**Įvesti centralės kodą**), ji pirmiausia prašo centralės pagrindinio (Master) kodo (**Meistrų kodas**), o sistemos apsauga turi būti išjungta.

Jei el. pašto adresas Protegus dar neregistruotas, asmuo gauna kvietimą; žr. [Jus pakvietė į sistemą](#invited).

<span id="user-limits"></span>

### Papildomi telefono numeriai ir didžiausias vartotojų skaičius

**Antras telefono numeris vartams atidaryti skambučiu.** Valdiklyje GATOR su SIM kortele kiekvienas vartotojas turi vieną lauką **Telefono numeris arba RFID kodas**. Antram numeriui pridėkite dar vieną vartotoją ir leiskite jam valdyti išėjimą, kuris atidaro vartus. Jei vartotojui leista valdyti kelis išėjimus, vartų išėjimą dar nurodykite **Išplėstiniai nustatymai → Vartotojai**, prie **Automatinis skambučių valdymas**. Jei šis vartotojas tik skambins ir programėle nesinaudos, lauką **El. pašto adresas** palikite tuščią.

**Kiek gali būti vartotojų.** Skaičių riboja įrenginys, todėl programėlėje jo padidinti negalima. Jis nurodytas įrenginio instrukcijoje: pvz., FLEXi SP3 – 40 vartotojų kodų, GATOR su SIM kortele – 1000 vartotojų telefono numerių ir 7 administratoriai. Kai sąrašas pilnas, programėlė parodo pranešimą, pvz., „Vartotojo sąrašas yra pilnas“, arba mygtuko **+** paspausti nebegalima. Ištrinkite nebereikalingą vartotoją. Administratorių ir prižiūrėtojų skaičius ribojamas atskirai: atlaisvinkite vietą toje grupėje, kurią nurodo pranešimas.

<span id="user-permissions"></span>

### Ką vartotojui galima leisti

| Nustatymas | Ką jis leidžia |
|---|---|
| **Gali redaguoti vartotojų sąrašą** | Pridėti, keisti ir ištrinti sistemos vartotojus. |
| **Gali peržiūrėti įvykius** | Matyti sistemos įvykius. |
| **Gali išjungti zonas** | Apeiti zonas. Rodoma, jei centralė palaiko apėjimą. |
| **Gali matyti išplėstinius nustatymus** | Atverti langą **Išplėstiniai nustatymai**; žr. [Kas gali atverti išplėstinius nustatymus](#who-can-configure). |
| **Yra įrenginio administratorius**, FLEXi centralėse – **Prižiūrėtojas** | Padaro vartotoją vienu iš paties įrenginio administratorių (FLEXi centralėse – prižiūrėtoju). Ką administratorius gali daryti įrenginyje, aprašyta įrenginio instrukcijoje. Rodoma ne visuose įrenginiuose. |
| **Leisti valdyti sritis** | Įjungti ir išjungti kiekvienos pažymėtos srities apsaugą. |
| **Leisti valdyti išėjimus** | Valdyti kiekvieną pažymėtą išėjimą. FLEXi centralėse pirmiausia reikia įjungti **Can control outputs** (gali valdyti išėjimus). |

Pirmiesiems keturiems nustatymams reikia el. pašto adreso: be jo vartotojas neturi Protegus paskyros, kuriai šias teises būtų galima suteikti.

Kitam vartotojui galite suteikti tik tas teises, sritis ir išėjimus, kuriuos turite patys; savininkas turi visus. Savo pirmųjų keturių nustatymų pasikeisti negali niekas, net savininkas. Savo sritis, išėjimus ir įrenginio administratoriaus nustatymą savininkas pasikeisti gali, kiti vartotojai – ne. Atimti kito vartotojo teisę, sritį ar išėjimą gali kiekvienas, kam leista redaguoti vartotojų sąrašą.

FLEXi centralėse vartotojų grupei priskirtas vartotojas gauna grupės teises. Programėlė apie tai praneša, o tokio vartotojo sritis ir išėjimus galima keisti tik lange **Išplėstiniai nustatymai**.

### Kaip pakeisti arba ištrinti vartotoją

Paspauskite vartotoją, pakeiskite, ką reikia, ir paspauskite **Išsaugoti**.

Norėdami vartotoją ištrinti, atverkite jį ir viršuje paspauskite **Pašalinti**. Patvirtinti programėlė neprašo. Asmuo sistemos savo programėlėje nebematys. Jei vartotojo lange yra jungiklis **Įvesti centralės kodą**, prieš spausdami **Pašalinti** įjunkite jį: programėlė paprašys centralės pagrindinio kodo (**Meistrų kodas**) ir pašalins vartotoją ir iš centralės. Jei to nepadarysite, vartotojas ir jo kodas centralėje liks.

### Kaip paslėpti savo duomenis nuo kitų vartotojų

Jei esate savininkas, dalyje **Savininkas** paspauskite savo vardą – atsivers **Privatumo nustatymai**. **Paslėpti mano el.paštą**, **Paslėpti mano vardą** ir **Paslėpti mano tel. numerį** turi po du jungiklius: **administratoriams** ir **vartotojams**. Paspauskite **Išsaugoti**. Tada kiti vartotojai vietoj šių duomenų matys „&lt;paslėpta&gt;“.

<span id="leave-system"></span>

### Kaip pasitraukti iš sistemos

Jei nesate savininkas, o sistemos puslapyje **Nustatymai** yra punktas **Pašalinti sistemą**, jis pašalina tik jus: programėlė klausia „Ar tikrai norite būti pašalintas iš šios sistemos?“. Paspauskite **Taip, pašalink mane**. Kitiems sistema lieka. Jei **Pašalinti sistemą** paspaudžia savininkas, sistema ištrinama visiems jos vartotojams.

<span id="user-messages"></span>

### Pranešimai apie vartotojus

| Pranešimas | Ką jis reiškia | Ką daryti |
|---|---|---|
| Turite įvesti bent vieną iš šių laukų: el. paštas, telefonas arba kodas. | Neįrašyti jokie vartotojo duomenys. | Įrašykite el. pašto adresą, telefono numerį arba kodą. |
| Jau egzistuoja vartotojas su tokiu pačiu el. pašto adresu. | Šis adresas priklauso kitam sistemos vartotojui. | Redaguokite tą vartotoją. |
| Ši pozicija jau priskirta kitam vartotojui. | Vartotojo numeris užimtas. | Pasirinkite laisvą numerį. |
| Netinkamas vartotojo kodas | Kodas sudarytas ne iš 4 arba 6 skaitmenų. | Įveskite 4 arba 6 skaitmenų kodą. |
| Neįvestas valdymo kodas. Vartotojas negalės valdyti sričių, tol kol neturės valdymo kodo. Ar tikrai norite tęsti? | Vartotojas neturi klaviatūros kodo. | Paspauskite **Taip**, jei vis tiek norite jį pridėti, arba įveskite kodą. |
| Vartotojo sąrašas yra pilnas arba Pasiektas prižiūrėtojų limitas 8 | Įrenginyje nebėra laisvos vietos. | Pirmiausia ištrinkite nereikalingą vartotoją, o jei pranešime nurodytas prižiūrėtojų limitas – vieną iš prižiūrėtojų. |
| Sistema turi būti išjungta prieš atliekant pakeitimus | Programėlė pakeitimą įrašo į centralę. | Išjunkite sistemos apsaugą ir tada išsaugokite. |
| Access denied. You do not have permission to perform this operation. (prieiga uždrausta, neturite leidimo) | Bandėte suteikti teisę, sritį ar išėjimą, kurių patys neturite, arba pakeisti savo teises, sritis ar išėjimus. | Kreipkitės į sistemos savininką. |
| Sistema yra nepasiekiama. Bandykite dar kartą arba patikrinkite ryšį | Įrenginys neprisijungęs, todėl vartotojo į jį įrašyti negalima. | Patikrinkite įrenginio maitinimą ir ryšį. |

<span id="events"></span>

## Įvykiai ir pranešimai

Programėlėje kaupiamas sistemos įvykių sąrašas: apsaugos įjungimas ir išjungimas, aliarmai, gedimai ir kiti įvykiai. Apie juos programėlė gali pranešti ir į telefoną.

### Kaip peržiūrėti įvykius

Naujausi įvykiai rodomi pagrindinio ekrano bloke **Įvykiai**. Visas sąrašas atsiveria paspaudus **Rodyti daugiau** arba meniu (☰) punktą **Įvykiai**.

![Protegus programėlės langas „Įvykiai“: „Paskutinis lango atnaujinimas“ su data ir laiku; „Šiandien“: „Sritis įjungta“ Namai 08:05, „Sritis įjungta“ Garažas 07:42, „Sritis išjungta“ Namai 06:50; „Vakar“: „Sritis įjungta“ Namai 22:30, „Sritis išjungta“ Namai 18:06, zonos „Lauko durys“ aliarmas Namai 18:05 su raudonu varpelio ženklu, „Sritis išjungta“ Garažas 17:18, „Sritis įjungta“ Namai 08:10 ir „Sritis įjungta“ Garažas 07:45; viršuje dešinėje trijų taškų meniu.](./protegus-app/protegus-events-phone.webp){ .trik-mob-img }

- Įvykiai sugrupuoti pagal dienas (**Šiandien**, **Vakar**, toliau – data), naujausi viršuje.
- Kiekvienoje eilutėje matyti įvykis, sritis, kuriai jis priklauso, ir laikas. Laikas rodomas pagal jūsų telefono laiko juostą.
- Jei kamera padarė įvykio nuotrauką, ji rodoma vietoj ženklo. Vietos ženklas reiškia, kad įvykis turi buvimo vietą: paspauskite jį, ir atsivers žemėlapis.
- Senesni įvykiai įkeliami slenkant žemyn. Sąraše matyti maždaug paskutinio mėnesio įvykiai.
- Norėdami sąrašą atnaujinti, patraukite jį žemyn. Kol sąrašas atvertas, nauji įvykiai pasirodo ir savaime.

Srities lange ir vartų valdiklio GATOR išėjimo lange rodomi naujausi jų pačių įvykiai. Visas sąrašas atsiveria paspaudus **Daugiau**.

### Kaip atverti įvykį

- **Vaizdo aliarmas** (iš kameros): atveria langą **Renginių peržiūra** su kameros nuotraukomis ir vaizdo įrašu, išdėstytais skirtukuose, pvz., **Momentinė nuotrauka**, **Peržiūra** ir **Video**. „Nėra vizualinių duomenų“ reiškia, kad šiam įvykiui kamera nieko neatsiuntė.
- **Aliarmas zonoje, su kuria susieta kamera**: atveria tiesioginį tos kameros vaizdą.
- Kitų įvykių papildomos informacijos programėlė nerodo.

### Kaip paslėpti arba vėl rodyti įvykių tipus

Įvykių sąraše paspauskite **⋮** → **Slėpti / rodyti įvykius**. Pažymėkite, kokių tipų įvykius rodyti (jie sugrupuoti: **Aliarmai**, **Klaidos**, **Maitinimas**, **Būsena** ir **Kita**), ir paspauskite **Išsaugoti**.

Taip pasikeičia tik tai, ką matote jūs šios sistemos sąrašuose ir pagrindiniame ekrane. Kitų vartotojų sąrašai ir visi pranešimai lieka tokie patys. Montuotojų ir įmonių paskyros šio meniu neturi.

Kiek įvykių rodyti pagrindiniame ekrane, nustatysite pagrindiniame ekrane paspaudę **⋮** → **Redaguoti pagrindinį ekraną** ir bloke **Įvykiai** pakeitę **Rodyti įvykius** (nuo 1 iki 20); žr. [Ką rodyti pagrindiniame ekrane](#edit-home-screen).

### Kas mato įvykius

Savininkas ir sistemos montuotojas mato visus jos įvykius. Kiti vartotojai juos mato, jei jiems įjungta **Gali peržiūrėti įvykius**; žr. [Ką vartotojui galima leisti](#user-permissions). Vartotojas, kuriam leista valdyti tik kai kurias sritis, mato tų sričių įvykius ir įvykius, kurie nepriklauso jokiai sričiai.

Jei šios teisės neturite, pagrindiniame ekrane nėra bloko **Įvykiai**, o meniu – punkto **Įvykiai**. Jokio pranešimo apie tai programėlė nerodo.

<span id="notifications"></span>

### Pranešimų nustatymas

Atverkite meniu (☰), paspauskite **Nustatymai**, tada **Pranešimų nustatymai**.

![Protegus programėlės langas „Pranešimų nustatymai“: „Leisti pranešimus“ įjungta, „Pranešimai su garsu“ įjungta, „Garsiniai pranešimai Netrukdyti režime“ išjungta; žemiau įvykių tipai su slankikliais: „Aliarmas“, „Plėšimas“ ir „Gaisras“ – „Įspėjamasis pranešimas“, „Įjungti“, „Išjungti“, „Maitinimo gedimas“ ir „Gedimas“ – „Standartinis pranešimas“, „Atsistatymas“ ir „Testas“ – „Pranešimas išjungtas“.](./protegus-app/protegus-notifications-phone.webp){ .trik-mob-img }

| Jungiklis | Ką jis daro |
|---|---|
| **Leisti pranešimus** | Įjungia arba išjungia visus šios sistemos pranešimus. |
| **Pranešimai su garsu** | Pranešimai ateina su garsu. Turi būti įjungta **Leisti pranešimus**. |
| **Garsiniai pranešimai Netrukdyti režime** | Įspėjimai skamba net tada, kai telefone įjungtas „Netrukdyti“ režimas. Turi būti įjungti abu aukščiau esantys jungikliai. |

Žemiau kiekvienas įvykių tipas turi slankiklį su trimis padėtimis:

- **Pranešimas išjungtas**: apie šio tipo įvykius nepranešama.
- **Standartinis pranešimas**: pranešimas su įprastu garsu.
- **Įspėjamasis pranešimas**: pranešimas su įspėjimo garsu.

Pakeitimai išsaugomi iš karto, mygtuko **Išsaugoti** nėra. Šie nustatymai galioja tik jums ir tik šiai sistemai: kiekvienas vartotojas juos pasirenka sau. Jie susieti su jūsų paskyra, todėl galioja kiekviename telefone, kuriame prisijungiate.

<span id="no-notifications"></span>

### Negaunate pranešimų?

- Patikrinkite, ar tai sistemai įjungta **Leisti pranešimus** ir ar reikiamam įvykių tipui nenustatyta **Pranešimas išjungtas**.
- Patikrinkite, ar telefonas leidžia Protegus programėlės pranešimus. „Android“ telefone programėlė įspėja: „Šios programos pranešimai gali būti išjungti telefono nustatymuose.“ Paspauskite šalia esantį telefono ženklą, ir atsivers telefono nustatymai šiai programėlei. Telefono programėlėje juos atveria ir meniu (☰) → **Aplikacijos nustatymai**.
- **Slėpti / rodyti įvykius** pranešimų nekeičia, todėl apie sąraše paslėptus įvykių tipus vis tiek pranešama.
- Jei naudojatės interneto naršykle, jos pranešimai rodomi tik tada, kai atvertas programėlės puslapis ir naršyklėje leidote pranešimus.

Paspaudus pranešimą, programėlėje atsiveria sistema.

<span id="codes"></span>

## Kuris kodas kam skirtas

Programėlė prašo kelių skirtingų kodų, ir vienas kito jie nepakeičia: Protegus slaptažodžiu apsaugos neįjungsite, o klaviatūros kodu neprisijungsite.

| Kodas | Kas tai | Kur programėlė jo prašo | Jei kodas neteisingas |
|---|---|---|---|
| **Slaptažodis** | Jūsų Protegus paskyros slaptažodis. | [Prisijungimas](#log-in) | „Wrong password.“ (neteisingas slaptažodis) |
| **El. pašto adreso patvirtinimo kodas** | 3 skaitmenys iš el. laiško, kurį Protegus atsiunčia registruojantis. | [Paskyros sukūrimas](#register) | „Activation code is incorrect. Please correct it, alternatively you can click the link we have sent you by email.“ (aktyvavimo kodas neteisingas; pataisykite jį arba paspauskite el. laiške atsiųstą nuorodą) |
| **Verification code** (patvirtinimo kodas) | 6 skaitmenys iš autentifikavimo programėlės arba vienas iš jūsų atkūrimo kodų. | Prisijungiant, kai įjungta [dviejų lygių autorizacija](#two-factor) | „The code you entered is incorrect. Please try again.“ (įvestas kodas neteisingas, bandykite dar kartą) |
| **Klaviatūros kodas** | Vienas iš apsaugos centralės vartotojų kodų – tas, kurį renkate klaviatūra. | Įjungiant ir išjungiant apsaugą; žr. [Klaviatūros kodas](#arming-keypad-code) | „Neteisingas klaviatūros kodas. Prašome pabandyti dar kartą.“ |
| **Meistrų kodas** | Apsaugos centralės pagrindinis (Master) kodas. | Pridedant arba ištrinant vartotoją, kai įjungta **Įvesti centralės kodą**; žr. [Kaip pridėti vartotoją](#users) | — |
| **Prieigos kodas** | Įrenginio Protegus paslaugos prieigos kodas, 6 skaitmenys (gamyklinis – 123456). Be jo Protegus negali pasiekti įrenginio. | [Naujos sistemos pridėjimas](#add-system), [Sistemos informacija](#system-information) ir [Išplėstiniai nustatymai](#advanced-settings) | „Netinkamas „Protegus2“ paslaugos prieigos kodas. Prašome nustatyti jį meniu punkte "Sistemos informacija".“ |
| **Prisijungimo kodas** | Įrenginio administratoriaus arba montuotojo kodas. | [Išplėstiniai nustatymai](#advanced-settings) ir **Įrenginio konfigūracija** | „Neteisingas prisijungimo kodas“ |

<span id="account-help"></span>

## Paskyra ir pagalba

### Paskyros nustatymai

Atverkite meniu (☰), viršuje paspauskite savo vardą, tada **Paskyros nustatymai**.

- **Vardas**, **Telefono numeris**, **Šalis** ir **Datos ir laiko formatas**: pakeiskite ir paspauskite **Išsaugoti**. El. pašto adreso čia pakeisti negalima.
- **Kalba**: paspauskite, pasirinkite kalbą ir paspauskite **Išsaugoti**.
- **Gauti vartotojo informaciją**: paruošiama jūsų paskyros duomenų kopija. Kai ji paruošta, mygtukas pasikeičia į **Atsisiųsti**.
- **Keisti slaptažodį**, **Dviejų lygių autorizacija**, „Face ID“ arba piršto atspaudas ir **Panaikinti profilį**: žr. [Darbo pradžia](#getting-started).

### Kaip atsijungti arba pakeisti paskyrą

Atverkite meniu (☰), paspauskite savo vardą, tada **Atsijungti**. Atsijungiama tik šiame telefone arba naršyklėje, kituose telefonuose liekate prisijungę. **Keisti paskyrą** ir **Pridėti paskyrą** aprašyti skyriuje [Kelios paskyros viename telefone](#several-accounts).

Telefone meniu apačioje esantys **Aplikacijos nustatymai** atveria paties telefono nustatymus Protegus programėlei: ten, pvz., galima leisti jos pranešimus.

### Kur rasti pagalbą

Atverkite meniu (☰) ir paspauskite **Pagalba**. Ten rasite:

- **Pagalbos užklausa**: žinutė techninei pagalbai; žr. žemiau.
- **Instaliavimo instrukcijos**: prijungimo schemos ir montavimo instrukcijos TRIKDIS svetainėje.
- Programėlės **Versija**, **Leidimas** ir **Kas naujo?**. Kai išleidžiama naujesnė telefono programėlės versija, puslapyje rašoma „Yra nauja versija!“; norėdami atnaujinti programėlę, paleiskite ją iš naujo.
- Techninės pagalbos kontaktai: įmonės, kuriai priklauso jūsų sistema (dažniausiai tai jūsų montuotojo įmonė), o jei tokios nėra – TRIKDIS (support@trikdis.lt).

<span id="support-ticket"></span>

### Kaip parašyti techninei pagalbai

1. Atverkite meniu (☰), paspauskite **Pagalba** → **Pagalbos užklausa**.
2. Lauke **Aprašykite savo problemą** aprašykite, kas nutiko, ir paspauskite **Pateikti**.

Žinutę gauna įmonės, kuriai priklauso jūsų sistema (dažniausiai tai jūsų montuotojo įmonė), techninė pagalba. Jei sistema jokiai įmonei nepriklauso, žinutę gauna bendra Protegus techninė pagalba. Atsakymas ateina jums į el. paštą.

Programėlė išsiunčia tik jūsų tekstą ir nurodo, kuri sistema atverta. Kad jums galėtų padėti iš karto, parašykite:

- sistemos pavadinimą;
- kada tai įvyko ir ką darėte;
- tikslų programėlės pranešimą;
- programėlės versiją ir leidimą (**Versija** ir **Leidimas** puslapyje **Pagalba**).

<span id="installer-assistance"></span>

### Kaip paprašyti montuotojo pagalbos

Jei esate sistemos savininkas ir sistema turi montuotoją, galite jam suteikti laikiną prieigą:

1. Pagrindinio ekrano viršuje paspauskite įrankio ženklą. Atsivers langas **Instaliuotojo pagalba** su jūsų montuotoju. Jei norite kreiptis į kitą, paspauskite **Pakeisti montuotoją**.
2. Pasirinkite **Nustatyti prieigos laiką instaliuotojui (valandomis)**.
3. Prie **Prašome apibūdinti nesklandumą** aprašykite problemą ir paspauskite **Prašymas**. Programėlė patvirtina: „Prieiga montuotojui suteikta“.

Tuo laiku montuotojas mato ir gali keisti visą sistemą taip pat kaip jūs. Puslapyje rodoma **Vykdoma pagalba** ir **Liko laiko pagalbai**. Jei prieigą norite nutraukti anksčiau, paspauskite **Atšaukti prieigą**.

<span id="troubleshooting"></span>

## Problemų sprendimas

| Problema | Kur ieškoti atsakymo |
|---|---|
| Programėlė neatsidaro arba nuolat kraunasi | [Programėlė neatsidaro](#not-loading) |
| Nepavyksta prisijungti arba rodoma „Wrong password.“ (neteisingas slaptažodis) | [Prisijungimas](#log-in), [Pamiršote slaptažodį?](#reset-password) |
| Prarastas telefonas su autentifikavimo programėle | [Dviejų lygių autorizacija](#two-factor) |
| Programėlėje nėra sistemos | [Kaip sistema atsiranda programėlėje](#get-a-system) |
| Įrenginys yra „Europe v1“ arba kitame regione | [Įrenginys yra „Europe v1“ arba kitame regione](#other-region) |
| „Neteisingas klaviatūros kodas“ | [Klaviatūros kodas](#arming-keypad-code) |
| Srities apsauga neįsijungia arba neišsijungia | [Kodėl nepavyksta įjungti ar išjungti apsaugos?](#arming-fails) |
| Nėra mygtuko **SOS** | [SOS mygtukas](#sos) |
| Išėjimas neįsijungia arba neišsijungia | [Kodėl nepavyksta įjungti ar išjungti išėjimo?](#outputs-fail) |
| Prie sistemos rodoma **Atsijungęs** | [Kai sistema atsijungusi](#offline) |
| „Netinkamas „Protegus2“ paslaugos prieigos kodas“ | [Sistemos informacija](#system-information) |
| Pavadinimai arba būsenos programėlėje skiriasi nuo esančių įrenginyje | [Sistema nesinchronizuota?](#out-of-sync) |
| Neateina pranešimai | [Negaunate pranešimų?](#no-notifications) |
| Nematyti punkto **Išplėstiniai nustatymai** | [Kas gali atverti išplėstinius nustatymus](#who-can-configure) |
| „Neteisingas prisijungimo kodas“ | [Išplėstinių nustatymų pranešimai](#advanced-messages) |
| Nepavyksta pridėti arba pakeisti vartotojo | [Pranešimai apie vartotojus](#user-messages) |
| Neaišku, kokio kodo prašo programėlė | [Kuris kodas kam skirtas](#codes) |
| Niekas nepadėjo | [Kaip parašyti techninei pagalbai](#support-ticket) |

<span id="not-loading"></span>

### Programėlė neatsidaro

Jei telefono programėlė rodo tik įkėlimo langą arba tuščią puslapį:

1. Telefono naršyklėje atverkite [web.protegus.app](https://web.protegus.app), pasirinkite regioną ir prisijunkite. Jei pavyksta, kol kas sistemas galite valdyti ten. (**Jungtis su Apple** yra tik „iPhone“ programėlėje; jei prisijungiate taip, tik patikrinkite, ar puslapis atsidaro.)
2. **Neatsidaro ir naršyklėje:** išbandykite kitą interneto ryšį, pvz., vietoj „Wi-Fi“ – mobiliuosius duomenis.
3. **Naršyklėje atsidaro:** visiškai uždarykite telefono programėlę ir paleiskite ją iš naujo. Telefono nustatymuose patikrinkite, ar Protegus leista naudoti mobiliuosius duomenis, o „Google Play“ arba „App Store“ – ar nėra atnaujinimo.
4. Jei tai nepadeda, ištrinkite programėlę ir įdiekite ją iš naujo. Sistemos liks jūsų paskyroje, bet reikės iš naujo prisijungti, todėl pirmiausia įsitikinkite, kad galite tai padaryti (tam tinka 1 žingsnis naršyklėje).
5. Vis tiek neatsidaro? Rašykite [support@trikdis.lt](mailto:support@trikdis.lt) ir nurodykite telefono modelį bei „Android“ arba „iOS“ versiją.
