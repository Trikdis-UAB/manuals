# Wi-Fi valdiklis GATOR WiFi skirtas automatinių durų (arba kitai elektros įrangai) valdymui nuotoliniu būdu

<div style="text-align: center;">
  <img src="./image1.webp" alt="GATOR WiFi valdiklio priekis su NETWORK, DATA ir STATUS indikatoriais. Ant korpuso nurodyta 9–32 V DC, 0.15 A max. Apatinė gnybtų kaladėlė pažymėta +DC, -DC, 1 I/O, 2 I/O, 3 I/O, 4 I/O, +AUX, NC, C, NO, A RS485 ir B RS485; NC, C ir NO pažymėti kaip 5 OUT." width="400">
</div>

##  Aprašymas

Wi-Fi valdiklis GATOR WiFi skirtas automatinių durų (arba kitai elektros įrangai) valdymui nuotoliniu būdu.

GATOR WiFi galima valdyti su Protegus2 programėle. Valdikliui galima įvesti 1000 vartotojų (reikia nurodyti vartotojo e-mail). Valdikliui GATOR WiFi galima nustatyti vartotojų valdymo grafiką, nustatyti skaitliuką, kiek kartų vartotojas gali suvaldyti sistemą. Valdiklis gali siųsti pranešimus apie įėjimų ir išėjimų suveikimus ir atsistatymus į CSP (centralizuoto stebėjimo pulto) imtuvą ir į programėlę Protegus2.

**Savybės**

Nuotolinis valdymas

- Mobilioji/Web programėle *Protegus2.*

Pranešimai vartotojams

- Siunčia pranešimus apie įvykius į *Protegus2* programėlę.

Pranešimai saugos tarnybai

- Contact ID kodais siunčia įvykių pranešimus į TRIKDIS programinius arba aparatūrinius imtuvus, kurie dirba su bet kuria pranešimų stebėjimo programa.

- Gali vienu metu siųsti įvykių pranešimus ir į saugos tarnybos imtuvą, ir veikti su *Protegus2* programėle.

- Nutrūkus ryšiui su pagrindiniu imtuvu, pranešimai automatiškai perduodami į atsarginį imtuvą.

Įėjimai ir išėjimai

- 4 universalus įėjimai/išėjimai. Veikimo režimas nustatomas kaip įėjimas (NO; NC; EOL) arba išėjimas.

- 1 išėjimas (OUT) - relė.


- Su iO-LORA plėtikliu galima papildomai pridėti vieną įėjimą ir vieną išėjimą (relinis kontaktas). Iš viso galima pridėti 8 iO- LORA plėtiklių (pridėti iki 8 papildomų įėjimų ir 8 papildomų išėjimų).

#### Nustatymai ir diegimas

- Greitas ir paprastas paleidimas veikti.

- Naujų vartotojų pridėjimas ir esamų pašalinimas naudojantis Protegus2 programėle (prisijungus administratoriaus teisėmis), TrikdisConfig programa.

- Įrenginio konfigūravimas prijungus USB Mini-B kabeliu arba nuotoliniu būdu, naudojant TrikdisConfig programą.

- Nuotolinis programinės įrangos atnaujinimas.

### Techniniai parametrai

| Parametras | Aprašymas |
|:---|----|
| Maitinimo įtampa | 9-32 V nuolatinės srovės |
| Naudojama srovė | 150 mA |
| Universalus įėjimas/​išėjimas | 4 vnt., nustatomas arba įėjimas IN, kurio tipas: NC, NO, EOL=10 kΩ, arba išėjimas OUT (atviras kolektorius (OC) 50 mA) |
| Išėjimas | 1 vnt., relė, 1 A 30 V nuolatinės srovės, 0,5 A 125 V kintamos srovės |
| Ryšys su CSP | TCP/​IP arba UDP/​IP per Wi-Fi |
| Įvykių perdavimo protokolas | TRK_TCP arba TRK_UDP |
| Šifravimo raktas | 6 simbolių šifravimo raktas |
| Wi-Fi dažnis | 2,4 GHz |
| Wi-Fi protokolas | 802.11 b/​g/​n |
| Šifravimo tipas | WPA, WPA2, WPA mixed |
| Tinklo konfigūracijos tipas | DHCP arba rankinis tinklo konfigūravimas (naudojant telefoną ar nešiojamą kompiuterį) |
| Neišsiųstų įvykių atmintis | Iki 60 įvykių |
| Įvykių žurnalo atmintis | Iki 5000 įvykių |
| Vartotojai, kurie gali valdyti | 1000 |
| Palaikomi moduliai | iO-LORA – plėtimo modulis (naudojant iO-LORA prie GATOR WiFi turi būti prijungtas RF-LORA transiveris) |
| Darbinė aplinka | Temperatūra nuo –20 °C iki +50 °C, santykinis oro drėgnumas 80 %, kai temperatūra siekia +20 °C |
| Matmenys | 88 x 62 x 26 mm |
| Svoris | 80 g |

### Valdiklio elementai

1.  Šviesos indikatoriai.

2.  Priekinio dangtelio atidarymo plyšys.

3.  USB Mini-B jungtis valdikliui programuoti.

4.  Gnybtai laidų prijungimui.

5.  Mygtukas įjungiantis modulio Wi-Fi konfigūravimo režimą.

<img alt="Sunumeruoti GATOR WiFi valdiklio vaizdai. Kairėje, vaizdas iš priekio: 1 – šviesos indikatoriai; 2 – priekinio dangtelio atidarymo plyšys. Dešinėje, nuėmus dangtelį: 3 – USB Mini-B jungtis valdikliui programuoti; 4 – išorinių jungčių gnybtas; 5 – mygtukas modulio Wi-Fi konfigūravimo režimui įjungti." src="./image4.webp" style="width:4.853343175853018in;height:2.8366721347331585in" />

### Išorinių kontaktų paskirtis 

| Gnybtas | Aprašymas                                                         |
|---------|:------------------------------------------------------------------|
| +DC     | Maitinimo gnybtas (9-32 V nuolatinės srovės teigiamas gnybtas)    |
| -DC     | Maitinimo gnybtas (9-32 V nuolatinės srovės neigiamas gnybtas)    |
| 1 I/​O   | Įėjimo/​išėjimo gnybtas (gamyklinis nustatymas – įėjimas, NO)      |
| 2 I/​O   | Įėjimo/​išėjimo gnybtas (gamyklinis nustatymas –įėjimas, NO)       |
| 3 I/​O   | Įėjimo/​išėjimo gnybtas (gamyklinis nustatymas – OC tipo išėjimas) |
| 4 I/​O   | Įėjimo/​išėjimo gnybtas (gamyklinis nustatymas – OC tipo išėjimas) |
| +AUX    | Išorinių įrenginių teigiamas maitinimo gnybtas                    |
| NC      | Relės gnybtas NC                                                  |
| C       | Relės gnybtas C                                                   |
| NO      | Relės gnybtas NO                                                  |
| A RS485 | *RS485* magistralės A kontaktas                                   |
| B RS485 | *RS485* magistralės B kontaktas                                   |

### Šviesinė veikimo indikacija 

| Indikatorius | Veikimas | Aprašymas |
|--------------|----------|-----------|
| NETWORK (Tinklas) | Šviečia žaliai | Prisijungta prie Wi-Fi tinklo |
| NETWORK (Tinklas) | Mirksi žaliai | Jungiasi prie Wi-Fi tinklo |
| NETWORK (Tinklas) | Mirksi geltonai | Rodo ryšio stiprumą nuo 0 iki 5 |
| NETWORK (Tinklas) | Greitai mirksi žaliai geltonai | Wi-Fi konfigūravimo režimas |
| DATA / (Duomenys) | Šviečia žaliai | Siunčiamas pranešimas |
| DATA / (Duomenys) | Šviečia geltonai | Pranešimo išsiųsti nepavyksta |
| STATUS / (Būsena) | Mirksi žaliai | Veikia be nesklandumų |
| STATUS / (Būsena) | 1 mirktelėjimas raudonai | Nepavyksta prisijungti prie Wi-Fi tinklo |
| STATUS / (Būsena) | 2 mirktelėjimai raudonai | Žemas Wi-Fi ryšio stiprumas |
| STATUS / (Būsena) | 3 mirktelėjimai raudonai | Neprisijungta prie pagrindinio pulto kanalo |
| STATUS / (Būsena) | 4 mirktelėjimai raudonai | Neprisijungta prie Protegus2 serverio |
| STATUS / (Būsena) | 5 mirktelėjimai raudonai | Neprisijungta prie abiejų pulto kanalų |
| STATUS / (Būsena) | 6 mirktelėjimai raudonai | Nenustatytas modulio laikrodis |
| STATUS / (Būsena) | 7 mirktelėjimai raudonai | Žema maitinimo įtampa |

Jeigu LED indikacija visai nešviečia, patikrinkite maitinimo šaltinį ir sujungimus.

!!! note "Pastaba"
    Prieš pradėdami įrengimą patikrinkite, ar turite visus reikiamus
    komponentus:
    
    1.  USB Mini-B tipo kabelį, reikalingas konfigūravimui.
    
    2.  Mažiausiai 4 gyslų kabelį valdiklio prijungimui.
    
    3.  Plokščią 2,5 mm atsuktuvą.
    
    Trūkstamus komponentus užsisakykite atskirai iš savo vietinio
    platintojo.
### Valdiklio *GATOR WiFi* pakuotės turinys 

|  \- | Valdiklis GATOR WiFi    | 1 vnt. |
|----:|-------------------------------|--------|
|  \- | Rezistorius 10 kΩ             | 3 vnt. |
|  \- | Dvipusė lipni juostelė (5 cm) | 1 vnt. |
|  \- | Varžtas                       | 2 vnt. |

## Valdiklio GATOR WiFi laidinių sujungimų schemos 

### Tvirtinimas

1.  Nuimkite viršutinį dangtelį. Ištraukite kontaktų kaladėlės kištukinę dalį.

2.  Išimkite plokštę.

3.  Korpuso pagrindą varžtais pritvirtinkite pageidaujamoje vietoje.

4.  Atgal surinkite plokštę ir kontaktinę kaladėlę.

5.  Uždarykite viršutinį dangtį.

<img alt="Tvirtinimo piešiniai: kairėje apibrauktas šoninis fiksatorius, o rodyklė nukreipta į išorę; dešinėje apibrauktos dvi varžtų tvirtinimo angos korpuso pagrinde." src="./image5.webp" style="width:3.937007874015748in;height:2.0551181102362204in" />

### Maitinimo prijungimo schema 

Laidais sujunkite valdiklį GATOR WiFi pagal pateiktą sujungimų schemą.

<img alt="Prijungimo schema: GATOR WiFi prie nuolatinės srovės maitinimo šaltinio ir vartų valdymo. Maitinimas 9-32 V, 0,2 A: teigiamas laidas į + DC, neigiamas į - DC. Vartų valdymas: relės 5 OUT gnybtai C ir NO; kontaktų apkrova 1 A / 30 V DC arba 0,5 A / 125 V AC." src="./image6.webp" style="width:3.6900076552930883in;height:2.652505468066492in" />

### RFID skaitytuvo (Wiegand 26/34) prijungimo schema 

Valdiklio GATOR WiFi konfigūravimas su RFID skaitytuvų aprašytas p.5.3 „Langas IN/OUT“. Su RFID skaitytuvu galima valdyti tik išėjimą 5 OUT.

RFID skaitytuvo prijungimo schema prie valdiklio GATOR WiFi.

<img alt="Prijungimo schema: RFID skaitytuvas su klaviatūra (Wiegand 26/34) prie GATOR WiFi. Skaitytuvas: R, raudonas (+U), į + DC; B, juodas (GND), į - DC; G, žalias (D0), į 1 I/O; W, baltas (D1), į 2 I/O. Maitinimas 9-16 V, 0,5 A, jungiamas prie + DC ir - DC. Mygtukas 'Išėjimas': tarp - DC ir 3 I/O. Vartų valdymas: relės 5 OUT gnybtai C ir NO, 1 A / 30 V DC arba 0,5 A / 125 V AC." src="./image7.webp" style="width:4.850009842519685in;height:3.9275076552930885in" />

Programoje TrikdisConfig būtina pažymėti lauką **„Wiegand“ skaitytuvo režimas.** Paspaudus „Išėjimo“ mygtuką, valdiklio išėjimas 5OUT suveiks nustatytai impulso trukmei.

<img alt="TrikdisConfig langas 'IN/OUT': skiltyje 'Skaitytuvo parametrai' pažymėtas laukas 'Wiegand' skaitytuvo režimas. Lentelėje 5 OUT nustatytas kaip išėjimas, tipas 'Impuls', impulso reikšmė 3." src="./image8.webp" style="width:7.086614173228346in;height:2.437007874015748in" />

### iO-LORA plėtimo modulių prijungimo schema 

Vartų valdiklio veikimo programos versija nuo 1.21.

Prijunkite RF-LORA transiverį prie GATOR WiFi. Po to galite naudoti iO-LORA plėtiklį, prie kurio prijungtas RFID skaitytuvas (Wiegand 26/34). RFID skaitytuvas valdo iO-LORA PGM išėjimą, prie kurio jis prijungtas. GATOR WiFi ir aštuoni prie jo prijungti iO-LORA moduliai gali valdyti devynias skirtingas duris.

<img alt="Prijungimo schema: GATOR WiFi su RF-LORA sujungti gnybtais +DC–+DC, -DC–-DC, A RS485–A RS485 ir B RS485–B RS485; bendras nuolatinės srovės maitinimo šaltinis – 9-16 V, 0,5 A. RF-LORA bevieliu ryšiu iki 5000 m jungiasi su iO-LORA. Viršutiniame iO-LORA 1* ir apatiniame iO-LORA 8* 9-16 V maitinimo šaltinis prijungtas prie +DC ir -DC; RFID skaitytuvo R, raudonas laidas (+U), – prie +DC, B, juodas laidas (GND), – prie -DC, G, žalias laidas (D0), – prie D0, W, baltas laidas (D1), – prie D1. Mygtukas „Išėjimas“ prijungtas tarp COM ir IN; vartų valdymas – prie C ir NO, 2 A / 230 V AC." src="./image9.webp" style="width:7.086805555555555in;height:6.590972222222222in" />

Paleiskite TrikdisConfig. Prijunkite GATOR WiFi prie kompiuterio naudodami USB Mini-B kabelį arba nuotoliniu būdu. Spustelkite programos TrikdisConfig mygtuką **Skaityti [F4]**, kad ji pateiktų esamas valdiklio veikimo parametrų reikšmes. Jei programa pareikalaus, iššokusiame langelyje įveskite administratoriaus arba montuotojo kodą. "**Modulių**" sąraše išsirinkite "**iO-LORA valdiklis**". Lauke "**Serijos Nr.**" įrašykite gaminio serijos numerį.

<img alt="TrikdisConfig langas 'Moduliai': pirmoje modulio eilutėje pasirinktas 'iO-LORA valdiklis', o šalia pažymėtas laukas 'Serijos Nr.'." src="./image10.webp" style="width:7.086614173228346in;height:1.4173228346456692in" />

"**IN/OUT**" sąraše „**6IN**“ nustatykite „**Išėjimo mygtukas**“. Paspaudus „**Išėjimo**“ mygtuką, iO-LORA išėjimas „**OUT7**“ suveiks nustatytai impulso trukmei.

<img alt="TrikdisConfig WP17 langas, skirtukas IN/OUT. Eilutėje 6 IN parinkta paskirtis Išėjimo mygtukas, pavadinimas IN6, tipas NO ir užlaikymas 200. Eilutėje 7 OUT nurodyta paskirtis Išėjimas, pavadinimas OUT7 ir impulso trukmė 3." src="./image11.webp" style="width:7.086614173228346in;height:2.6929133858267718in" />

Sąraše "**Vartotojai**" įrašykite RFID kortelės numerį, vartotojo vardą, įjunkite leidimą valdyti PGMą, nurodykite valdoma PGMą, kodą. Atlikus pakeitimus nuspauskite **Įrašyti [F5]**. Palaukite, kol bus atlikti atnaujinimai. Nuspauskite "**Atsijungti**" ir atjunkite USB kabelį.

<img alt="TrikdisConfig WP17 langas, skirtukas Vartotojai. Pažymėtose naudotojų eilutėse matomi laukai RFID kodas, Vardas ir Kodas; stulpeliuose 5 ir 7 pažymėti išėjimų valdymo langeliai." src="./image12.webp" style="width:7.086614173228346in;height:1.9015748031496063in" />

Suveikdinkite su RFID kortele/kodu PGM išėjimą. Paspauskite išėjimo mygtuką (turi suveikti PGM išėjimas).

### Zonų įėjimų laidinių sujungimų schemos 

GATOR WiFi turi keturis universalius **I/O** (įėjimas/išėjimas) gnybtus, kurie gali veikti kaip įėjimai arba išėjimai. Įėjimai gali veikti NC, NO, EOL režimais. Prijunkite įėjimus pagal nustatytą įėjimo tipą (NC, NO, EOL), kaip tai pavaizduota žemiau pateiktose schemose:

<img alt="Keturios prijungimo schemos: GATOR WiFi įėjimo gnybtai -DC ir xI/O. Normaliai atvira grandinė (NO): NO kontaktas tarp gnybtų. Normaliai uždara grandinė (NC): NC kontaktas tarp gnybtų. Normaliai uždara grandinė su rezistoriumi (10k) linijos gale (EOL): NC kontaktas ir 10k rezistorius sujungti nuosekliai. Normaliai atvira grandinė su rezistoriumi (10k) linijos gale (EOL): 10k rezistorius sujungtas lygiagrečiai NO kontaktui." src="./image13.webp" style="width:6.463346456692913in;height:1.560003280839895in" />

### Relės prijungimo schema

Nuotoliniu būdu su relės kontaktais galima valdyti (įjungti/išjungti) įvairius elektrinius prietaisus. xI/O gnybtui turi būti nustatytas Išėjimo veikimo režimas.

<img alt="Prijungimo schema: GATOR WiFi prie relės. Relės ritė: +AUX prie vieno ritės galo, xI/O prie kito. Relės kontaktų gnybtai pažymėti NC, C ir NO." src="./image14.webp" style="width:2.6850054680664917in;height:0.8875021872265967in" />

### LED prijungimo schema

xI/O gnybtui turi būti nustatytas Išėjimo veikimo režimas.

<img alt="Prijungimo schema: GATOR WiFi prie LED. +AUX per nuosekliai prijungtą 2k2 rezistorių ir LED sujungtas su xI/O." src="./image15.webp" style="width:2.242504374453193in;height:0.7475010936132983in" />

## Valdymas su *Protegus2* programėle 

Su programėle vartotojai galės valdyti valdiklį nuotoliniu būdu. Jie taip pat matys sistemos būseną ir gaus visus sistemos įvykių pranešimus.

1.  Parsisiųskite ir paleiskite Protegus2 programėlę arba naudokite versiją naršyklėje [www.protegus.app](https://www.protegus.app)<u>.</u>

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

2.  Prisijunkite savo vartotojo vardu ir slaptažodžiu arba registruokitės ir susikurkite naują paskyrą.

!!! note "Pastaba"
    Pridėjimo prie programėlės metu valdiklis turi būti:
    
    1.  Įjungtas maitinimas („**STATUS**" LED mirksi žaliai);
    
    2.  Prisiregistravęs prie tinklo („**NETWORK**" LED šviečia žaliai ir
        mirksi geltonai).
Paspauskite “**Pridėti sistemą**”.

<img alt="Protegus2 programėlės meniu. Raudonai apibrėžtas pasirinkimas Pridėti sistemą." src="./image22.webp" style="width:2.7559055118110236in;height:2.5393700787401574in" />

Įveskite „**Unikalus ID**“ (MAC) numerį. Jį rasite ant gaminio ir pakuotės lipduko. Įvedę, paspauskite „**Toliau**“.

<img alt="Protegus2 ekranas Nuskaityti QR kodą. Raudonai pažymėtas užpildytas laukas Unikalus ID ir mygtukas Toliau; taip pat galima pasirinkti Nuskaityti QR Kodą." src="./image23.webp" style="width:2.7559055118110236in;height:5.405511811023622in" />

Spustelėkite „**Pradėkite „WiFi“ konfigūravimą WP17**“.

<img alt="Protegus2 ekranas Patikrinkite įrenginį: rodoma Įrenginys neprisijungęs ir patikros nurodymai. Raudonai apibrėžtas pasirinkimas Pradėkite „WiFi“ konfigūravimą WP17." src="./image24.webp" style="width:2.7559055118110236in;height:4.539370078740157in" />

Plokščiu atsuktuvu nuimkite GATOR WiFi dangtelį. Nuspauskite ir palaikykite mygtuką „PAIR“ 3 sekundes. Indikatorius „**NETWORK**“ pradės greitai mirksėti žaliai geltonai. Atleiskite mygtuką. GATOR WiFi valdiklyje įsijungė registravimo režimas prie Wi-Fi tinklo.

<img alt="Protegus2 ekranas Aptikti netoliese esančius įrenginius. Rodoma Ieškoma netoliese WP17; rodyklė plokštės piešinyje nurodo mygtuką, kurį reikia palaikyti nuspaustą, kol NETWORK indikatorius pradės mirksėti žaliai ir geltonai." src="./image25.webp" style="width:2.7559055118110236in;height:4.208661417322834in" />

Palaukite kol bus surastas GATOR WiFi (WP17) valdiklis. Spustelėkite „**Gerai**“.

<img alt="Protegus2 ekranas Įrenginys. Pranešimas Surasta WP17, po juo rodomas įrenginio pavadinimas; raudonai apibrėžtas mygtukas Gerai." src="./image26.webp" style="width:2.7559055118110236in;height:2.7716535433070866in" />

Pasirinkite WiFi tinklą, prie kurio bus prijungtas valdiklis ***GATOR WiFi*.**

<img alt="Protegus2 ekranas 'WiFi konfigūracija': skiltyje 'WiFi tinklai' raudonai pažymėtas tinklas Trikdis2, kurį reikia pasirinkti." src="./image27.webp" style="width:2.7559055118110236in;height:2.204724409448819in" />

Įrašykite WiFi tinklo slaptažodį. Spustelėkite „**Gerai**“.

<img alt="Protegus2 langas 'WiFi slaptažodis': pažymėtas užmaskuoto slaptažodžio laukas ir mygtukas 'Gerai'." src="./image28.webp" style="width:2.7559055118110236in;height:2.9448818897637796in" />

Spustelėkite „**Jungtis**“.

<img alt="Protegus2 jungimosi prie WP17 ekranas: patvirtinimo lange paaiškinta, kad programėlė naudos laikiną Wi-Fi tinklą; pažymėtas mygtukas 'Jungtis'." src="./image29.webp" style="width:2.7559055118110236in;height:3.8976377952755907in" />

Palaukite kol valdiklis prisijungs.

<img alt="Protegus2 jungimosi prie WP17 ekranas: rodoma 'Laukiama, kol įrenginys prisijungs...' ir jungimosi indikatorius." src="./image30.webp" style="width:2.7559055118110236in;height:2.578740157480315in" />

Įveskite sistemos „**Pavadinimą**“. Spustelėkite „**Toliau**".

<img alt="Protegus2 ekranas 'Pridėti sistemą': lauke 'Pavadinimas' įrašyta WP17, 'Laiko juosta' nustatyta Europe/Vilnius; pažymėtas mygtukas 'Toliau'." src="./image31.webp" style="width:2.7559055118110236in;height:2.8622047244094486in" />

Spustelėkite „**Praleisti**".

<img alt="Protegus2 praneša 'Sistema sėkmingai pridėta!' ir siūlo pakeisti numatytuosius pavadinimus; pažymėtas mygtukas 'Praleisti'." src="./image32.webp" style="width:2.7559055118110236in;height:4.082677165354331in" />

Palaukite 1 minute. Valdiklis GATOR WiFi po kelių minučių pats išeis iš primokymo režimo (arba nuspauskite ir palaikykite „**PAIR**“ mygtuką 3 sekundes, kol indikatorius „**NETWORK**“ nustos greitai mirksėti žaliai geltonai).

<img alt="Protegus2 WP17 valdymo ekranas: rodoma būsena 'Prijungtas', išėjimo ikona 'Output5' ir pranešimas, kad sistema gali pradėti pilnai veikti per 1 minutę." src="./image33.webp" style="width:2.7559055118110236in;height:2.405511811023622in" />

Suvaldykite PGM išėjimą paspausdami ikoną „**Output5**“.

<img alt="Protegus2 WP17 valdymo ekranas: rodoma būsena 'Prijungtas'; raudonai pažymėta 'Output5' išėjimo ikona, kurią reikia paspausti." src="./image34.webp" style="width:2.7559055118110236in;height:1.9645669291338583in" />

## Widget pridėjimas telefone 

Vartų valdymo Widget galima įkelti į telefono ekraną. Telefonas turi turėti Android operacinę sistemą. Valdiklis turi būti priregistruotas programėlėje Protegus2. Telefone prisijunkite prie programėlės Protegus2. Uždarykite programėlės langą.

Pridėkite pirštą prie ekrano ir palaikykite. Atsiras parinkčių juosta.

1.  Nuspauskite „**Widgets**“.

<img alt="Android pradžios ekrano redagavimo rodinys. Žyma 1 išryškina „Widgets“ apatinėje parinkčių juostoje." src="./image35.webp" style="width:2.7559055118110236in;height:3.02755905511811in" />

Suraskite parinkčių juostoje Protegus2.

2. Nuspauskite Protegus2.

<img alt="Android valdiklių pasirinkimo langas. Žyma 2 išryškina Protegus 2 valdiklių grupę." src="./image36.webp" style="width:2.7559055118110236in;height:3.0708661417322833in" />

3. Nuspauskite „**Switch Protegus2**“.

<img alt="Android valdiklių pasirinkimo langas su Protegus 2 valdikliais. Žyma 3 išryškina valdiklį „Switch Protegus 2“." src="./image37.webp" style="width:2.7559055118110236in;height:3.0708661417322833in" />

4. Pasirinkite valdiklio „**WP17 Output5**“**.**

2.  Nuspauskite „**Pridėti valdiklį**“.

<img alt="Protegus valdiklio pridėjimo ekranas. 4 kairėje: pasirinkite valdiklio 'WP17 Output5' parinkimo mygtuką. 5 dešinėje apačioje: spauskite 'PRIDĖTI VALDIKLĮ'." src="./image38.webp" style="width:2.7559055118110236in;height:2.232283464566929in" />

6. Telefono ekrane atsiras ikona.

<img alt="Žyma 6 Protegus 2 valdiklių pasirinkimo lange nurodo „Output5“ valdiklį su įjungimo mygtuku. Po juo „Switch Protegus 2“ rodomas kaip 1 x 1 valdiklis." src="./image39.webp" style="width:2.7559055118110236in;height:3.1141732283464565in" />

7. Pereikite prie normalaus ekrano. Spustelkite ikoną.

<img alt="Telefono pradžios ekranas. Žyma 7 apibrėžia pilką „Output5“ valdiklį su įjungimo mygtuku šalia Protegus 2 programėlės piktogramos." src="./image40.webp" style="width:2.7559055118110236in;height:1.6456692913385826in" />

Ekrane atsiras apskritimas, kuriame bus atvaizduotas PGM suveikimas.

<img alt="Telefono pradžios ekranas su pilku „Output5“ valdikliu šalia Protegus 2 programėlės piktogramos. Apačioje matomas didelis baltas apskritimas su pilku įjungimo mygtuku ir mažu atnaujinimo simboliu." src="./image41.webp" style="width:2.7559055118110236in;height:2.8818897637795278in" />

8. Kai valdiklis prijungtas prie vartų automatikos su vartų būsenos indikacija, tai ikona atvaizduos atvirų/uždarų vartų būseną.

<img alt="Telefono pradžios ekranas. Žyma 8 apibrėžia „Output5“ valdiklį, kurio įjungimo mygtukas žalias." src="./image42.webp" style="width:2.7559055118110236in;height:1.5393700787401574in" />

## Veikimo parametrų nustatymas programa *TrikdisConfig* 

Su TrikdisConfig galite pakeisti valdiklio GATOR WiFi nustatymus (jei gamyklinių nustatymų nepakanka) pagal žemiau pateiktus programos langų aprašymus.

1.  Parsisiųskite konfigūravimo programą TrikdisConfig iš [www.trikdis.com/lt](http://www.trikdis.com/lt) ([tiesioginė nuoroda](https://drive.google.com/uc?export=download&id=1yXhcBs9oGJ6_qNTElp77_pmi1miGmpQV)) ir ją įdiekite.

2.  Plokščiu atsuktuvu nuimkite GATOR WiFi dangtelį, kaip parodyta žemiau:

<img alt="Dviejuose brėžiniuose plokščias atsuktuvas įkištas ties GATOR WiFi dangtelio viršutiniu kraštu. Dešiniajame brėžinyje atsuktuvas juda žemyn, kairiajame dangtelis juda į kairę. Šalia įrenginio pažymėta USB Mini-B jungtis." src="./image43.webp" style="width:6.881889763779528in;height:1.8503937007874016in" />

3.  Su USB Mini-B kabeliu prijunkite GATOR WiFi prie kompiuterio.

4.  Paleiskite konfigūravimo programą TrikdisConfig. Programa automatiškai atpažins prijungtą gaminį ir automatiškai atidarys GATOR WiFi konfigūravimo langą.

5.  Spustelkite programos mygtuką **Skaityti [F4]**, kad ji pateiktų esamas GATOR WiFi veikimo parametrų reikšmes. Jei reikalaujama, įveskite administratoriaus arba instaliuotojo kodą iššokančiame lange.

!!! note "Pastaba"
    Nuspaudus mygtuką **Skaityti [F4]**, programa nuskaitys ir parodys
    nustatymus, kurie yra įrašyti įrenginyje. / Nuspaudus mygtuką **Įrašyti
    [F5]**, įrenginį bus įrašyti programoje padaryti
    nustatymai. / Nuspaudus mygtuką **Išsaugoti [F9]**, padaryti
    nustatymai bus išsaugoti konfigūravimo byloje. Išsaugotus nustatymus
    vėliau galėsite įkelti į kitus įrenginius. Tai leidžia greitai
    konfigūruoti keletą gaminių su vienodais nustatymais. / Nuspaudus
    mygtuką **Atverti [F8** ir pasirinkus konfigūravimo bylą programoje bus
    atverti ir parodyti išsaugoti nustatymai. / Norėdami atkurti gamyklinius
    nustatymus, paspauskite **Atkurti** mygtuką lango apačioje kairėje.
### TrikdisConfig būsenų juosta 

Prijungus GATOR WiFi prie programos TrikdisConfig, programa būsenų juostoje pateiks informaciją apie prijungtą gaminį:

<img alt="TrikdisConfig būsenų juosta: 'MAC/Unikalus ID' laukas, 'Būsena: skaitymas baigtas', 'Modulis: WP17_3001', 'SN' laukas, 'BL: 1.08', 'FW: 1.21', 'HW' laukas ir ryšio būsena 'USB'." src="./image44.webp" style="width:7.086614173228346in;height:0.5393700787401575in" />

| Pavadinimas      | Aprašymas                                             |
|------------------|-------------------------------------------------------|
| IMEI/​Unikalus ID | Gaminio MAC numeris                                   |
| Būsena           | Darbinė būsena                                        |
| Modulis          | Gaminio tipas (turi rodyti WP17_xxxx)           |
| SN               | Gaminio serijinis numeris                             |
| BL               | Paleidyklės versija                                   |
| FW               | Gaminio programinės įrangos versija                   |
| HW               | Gaminio aparatinės įrangos versija                    |
| Būsena           | Sujungimo su programa būdas (per USB arba nuotolinis) |

Paspaudus mygtuką **Skaityti [F4]**, programa nuskaitys ir parodys nustatymus, kurie yra įrašyti į GATOR WiFi. Su TrikdisConfig nustatykite reikiamus nustatymus pagal žemiau pateiktus programos langų aprašymus.

### Langas „Sistemos parinktys“ 

<img alt="TrikdisConfig langas „Sistemos parinktys“. Skiltyje „Pagrindiniai“ „Laiko nustatymas“ yra „NTP serveris“, „Laiko juosta“ – +0, „Vasaros laiko regionas“ – „Europa“, „Vartotojų sąrašo kalba“ – „Baltų“. Skiltyje „Komunikatoriaus tinklo nustatymai“ pažymėtas „DHCP režimas“, „Statinis IP“ – 192.168.0.2, „Potinklio kaukė“ – 255.255.255.0, „Numatytasis šliuzas“ – 192.168.0.1. Skiltyje „Periodinis testas“ „Įgalinti testą“ nepažymėta, „Testo periodas“ – 1 diena ir 0 val., „Pradėti testą“ – 12:00." src="./image45.webp" style="width:7.086614173228346in;height:4.05511811023622in" />

**Parinkčių grupė „Pagrindiniai“**

- **Objekto numeris** – įveskite objekto numerį (4 simbolių šešioliktainis skaičius, 0-9, A-F. **Nenaudokite FFFE, FFFF objekto numerių**).

- **Laiko nustatymas** – pasirinkite šaltinį, pagal kurį būtų nustatomas laikas.

- **Laiko juosta** – nurodoma, kai yra nurodytas laiko sinchronizavimo **NTP serveris**.

- **Vasaros laiko persukimas** – pažymėjus langelį, įjungsite automatinį laiko persukimą pavasario/rudens mėnesiais.

- **Vasaros laiko regionas** – pasirinkite regioną, kuriam priklauso jūsų šalis.

- **Administratoriaus kodas** – šiuo kodu prisijungusiam leidžiama keisti visus valdiklio veikimo parametrus.

- **Vartotojo sąrašo kalba** – parinkite kalbą (Vartotojų sąrašas gali būti įrašytas pasirinktos kalbos rašmenimis).

**Parinkčių grupė „Periodinis testas“**

- **Įgalinti testą** – pažymėjus langelį, įjungiamas periodinio testo pranešimo siuntimas.

- **Testo periodas** – nustatomas testo siuntimo laiko periodas.

- **Pradėti testą** – nurodomas testo pradžios laikas.

- **Į mobiliąją aplikaciją** – pažymėjus lauką testo pranešimas bus siunčiamas į Protegus2.

**Parinkčių grupė „Komunikatoriaus tinklo nustatymai“**

- **DHCP režimas** – Wi-Fi valdiklio registracijos tinkle rėžimas (rankinis arba automatinis).

- **Statinis IP** – statinis IP adresas esant rankiniam registracijos rėžimui.

- **Potinklio kaukė** – potinklio kaukė esant rankiniam registracijos rėžimui.

- **Numatytasis šliuzas** – tinklų sietuvo adresas esant rankiniam registracijos rėžimui.

- **Wifi SSID pavadinimas** – Wi-Fi tinklo pavadinimas, prie kurio jungsis valdiklis GATOR WiFi.
- **Wifi SSID slaptažodis** – Wi-Fi tinklo slaptažodis.

### Langas „IN/OUT“ 

**Skirtukas „IN/OUT“**

<img alt="TrikdisConfig lango IN/OUT skirtukas IN/OUT. Lentelėje Įėjimų/Išėjimų nustatymai 1–4 I/O išjungti, o 5 OUT pavadintas Output5; skiltyje Skaitytuvo parametrai pažymėtas laukas Žemos įtampos skaitytuvai." src="./image46.webp" style="width:7.086614173228346in;height:2.952755905511811in" />

Įėjimų/Išėjimų nustatymų langas.

**Parinkčių grupė „Įėjimų/Išėjimų nustatymai“**

- **Išvadai** – nurodyti valdiklio įėjimų ir išėjimų gnybtų numeriai.

- **Paskirtis** – nurodyti gnybtų tipai (įėjimas, išėjimas, išjungta).

- **Pavadinimas** - įrašykite įėjimo IN arba išėjimo OUT pavadinimą.

- **Tipas** – nurodomas įėjimo tipas (NC, NO, EOL=10kΩ) arba išėjimo tipas (impulsas, lygis).

- **Nejautra** – įėjimas bus nejautrus nustatytą laiką po pirmo suveikimo. Norint išjungti šią funkciją laukelyje įrašykite 0.

- **Užlaikymas** - nurodykite įėjimo (IN) reakcijos laiką, ms.

- **CSP** – pažymėjus lauką, pranešimas bus siunčiamas į CSP (centralizuoto stebėjimo pultą) ir į Protegus2

- **Be atsi**. – išjungti atsistatymo įvykio siuntimą.
- **Impulsas** – išėjimo suveikimo laikas, kai išėjimui priskirtas „**Impulso**“ tipas.

- **Grafikas** – priskiriamas grafiko numeris, pagal kurį bus valdomas išėjimas.

- **Prisk. IN** – priskirti įėjimą (IN) išėjimui, kad pagal įėjimo suveikimą būtų matoma reali įrenginio būsena.

- **Patvirtinti** - nurodykite įėjimą, kuris turi būti aktyvus, kad galima būtu valdyti išėjimą.

- **Įėjimas** – pasirinktas įėjimas aktyvuos išėjimą.

**Parinkčių grupė „Skaitytuvo parametrai“**

- **„Wiegand“ skaitytuvo režimas** – pažymėkite langelį, jei prie GATOR WiFi valdiklio bus prijungtas RFID skaitytuvas („Wiegand 26/34“).

- **Įeigos kodai su išėjimais** - pažymėkite langelį ir įėjimų / išėjimų įvykiai bus siunčiami, kai išėjimas valdomas nuotoliniu būdu.

- **Išjungti filtrą** - pažymėjus lauką, bus išjungtas vidinis filtras naudojamas su skaitytuvu, kuris siunčia trumpus impulsus.

- **Žemos įtampos skaitytuvas** – pažymėjus lauką, bus įjungtas žemos įtampos skaitytuvas.

**Skirtukas „Grafikas“**

<img alt="TrikdisConfig lango IN/OUT skirtukas Grafikas. Lentelėje pateikti keturi grafikai su laukais Grafiko pradžia ir Grafiko pabaiga: abiejų laikas 00:00, savaitės dienų langeliai nepažymėti." src="./image47.webp" style="width:7.086614173228346in;height:2.0in" />

OUT išėjimas gali būti aktyvuotas pagal nustatyta grafiką. Būtina nurodyti laiką ir savaitės dienas, įgalinti grafiką ir priskirti grafiką Išėjimui.

- **Pavadinimas** – suteikite laiko grafikui pavadinimą.

- **Įgalinti** – pažymėkite lauką, kad būtų įjungtas tvarkaraštis.

- **Drausti** – pažymėkite lauką, kad uždrausti išėjimo valdymą kitais būdais, kai jis suveikė pagal nustatyta grafiką.

- **Rankinis** – pažymėjus lauką grafikas neįjungs išėjimo starto metu. Grafikas pradės veikti tik kai išėjimas bus suvaldytas vartotojo.

- **Išėjimo režimas** – nurodykite PGM išėjimo darbo režimą. **Lygis** – išėjimas bus aktyvuotas nurodytam laiko tarpui; **Impulsas** – išėjimas bus aktyvuotas grafiko pradžios ir grafiko pabaigos metu nustatytai impulso trukmei.

- **Šventinis režimas** – nurodykite, kaip tvarkaraštis turi elgtis šventinėmis dienomis (Nenaudoti / Neveikti per šventes / Papildomai ir šventėmis / Tik per šventes).

- **Šv.L.** – pažymėkite lauką, kad naudoti šventinių dienų laiką, kai tvarkaraštis suveikia per šventines dienas.

- **Grafiko pradžia** – nurodomas laikas ir savaitės dienos nuo kada valdiklio išėjimas bus suveikdintas.

- **Grafiko pabaiga** – nurodomas laikas ir savaitės dienos iki kada valdiklio išėjimas bus suveikdintas.

  **Skirtukas „Šventės“**

  Įveskite kalendorines šventines dienas, kuriu laikotarpyje bus galima nustatyti papildomą automatinį Išėjimų (OUT) veikimą numatytą **Grafikų** lentelėje.

  <img alt="TrikdisConfig lango IN/OUT skirtukas Šventės. Lentelėje yra laukai Įj., Data nuo ir Data iki; atskirai nurodyti Pradžios laikas per šventes 15:25 ir Pabaigos laikas per šventes 16:44." src="./image48.webp" style="width:7.086614173228346in;height:1.9330708661417322in" />
- **Įj.** – pažymėkite lauką, kad būtu įjungtas švenčių tvarkaraštis.

- **Data nuo** – nurodykite šventinių dienų pradžią.

- **Data iki** - nurodykite šventinių dienų pabaigą.

- **Pradžios laikas per šventes** – nurodykite šventinės dienos pradžios valandas.

- **Pabaigos laikas per šventes** - nurodykite šventinės dienos pabaigos valandas.

### Langas „Moduliai“ 

Prie GATOR WiFi valdiklio galima prijungti iO-LORA modulius.

Prijungus RF-LORA transiverį, prie valdiklio GATOR WiFi galima prijungti iki 8 vnt. belaidžių iO-LORA plėtiklių. RFID skaitytuvai prijungti prie belaidžių iO – LORA plėtimo modulių gali valdyti dar iki 8 durų (GATOR WiFi vartų valdiklio veikimo programos versija nuo 1.21). Vienas iO-LORA plėtiklis su vienų RFID skaitytuvu valdo tik vienas duris.

<img alt="TrikdisConfig lango „Moduliai“ lentelėje yra aštuonios išplėtimo modulių vietos, visose rodoma „Nenaudojamas“. Atvertame „Modulis“ sąraše pateikti „Nenaudojamas“ ir „iO-LORA valdiklis“." src="./image49.webp" style="width:7.086614173228346in;height:2.5511811023622046in" />

- **Modulis** - iš sąrašo išrinkite prie valdiklio prijungtą iO-LORA modulį.

- **Serijos Nr**. - įveskite prijungto modulio serijinį numerį (6 skaitmenys). Numerį rasite ant lipduko, užklijuoto ant prijungto modulio arba jo įpakavimo dėžutės.

### Langas „IP pranešimai“ 

<img alt="TrikdisConfig langas „IP pranešimai“: „Pagrindinis kanalas“ ir „Atsarginis kanalas“ turi „Ryšio tipas“ reikšmę „Išjungta“. Skiltyje „Parametrai“ „Grįžti prie pagrindinio po“ – 5 min, pažymėtas „IP PING periodas“ – 60 s, „Pereiti prie atsarginio po“ – 3 bandymų. Skiltyje „Mobilioji aplikacija“ pažymėti „Įgalinti jungimąsi“ ir „Lygiagretus siuntimas“." src="./image50.webp" style="width:7.086614173228346in;height:3.251968503937008in" />

**Parinkčių grupė „Pagrindinis kanalas“**

Pranešimai iš valdiklio GATOR WiFi gali būti siunčiami į CSP. Tam reikia nustatyti ryšio kanalus su CSP imtuvu.

- **Ryšio būdas** – pasirinkite ryšio su CSP (centralizuoto stebėjimo pulto) imtuvu būdą (TCP/IP, UDP/IP).

- **Domenas arba IP** – įrašykite imtuvo domeno arba IP adresą.

- **Prievadas** – įrašykite imtuvo prievado (*angl. port*) numerį tinkle.

- **Šifravimo raktas** - 6 skaitmenų pranešimų šifravimo raktas, turintis atitikti CSP pranešimų imtuvo šifravimo raktą.

**Parinkčių grupė „Atsarginis kanalas“**

Nustatymai analogiški pagrindiniam ryšio kanalui.

**Parinkčių grupė „Parametrai“**

- **Grįžti prie pagrindinio po** – laiko tarpas, po kurio valdiklis bandys atstatyti ryšį su pagrindiniu kanalu.

- **IP PING periodas** – įjungti PING signalo siuntimą ir nurodyti jo periodo laiką.

- **Pereiti prie atsarginio po** – nurodomas bandymų skaičius prisijungti prie pagrindinio kanalo, po kurio automatiškai jungsis veikti per atsarginį ryšio kanalą.

**Parinkčių grupė „Mobilioji aplikacija“**

- **Įgalinti jungimąsi** – Protegus2 serviso įjungimas, GATOR WiFi galės keistis duomenimis su Protegus2 programėle ir bus galima su TrikdisConfig atlikti konfigūravimą nuotoliniu būdu.

- **Lygiagretus siuntimas** – pranešimai lygiagrečiai siunčiami į CSP, Protegus2 Priešingu atveju, pranešimai į Protegus2 bus nusiųsti tik tada, kai pranešimai bus perduoti į CSP.

- **Aplikacijos prieigos kodas** - prisijungimo su Protegus2 6 skaitmenų kodas (gamyklinis kodas - 123456).

### Langas „Vartotojai“ 

**Skirtukas „Vartotojai“**

<img alt="TrikdisConfig langas „Vartotojai“, skirtukas „Vartotojai“. Virš lentelės yra mygtukai „Registruokite RFID“ ir „Ištrinti sąrašą“. Lentelės stulpeliai: „El. pašto adresas“, „RFID kodas“, „Vardas“, „Įj“, „Schedule“, „5“ ir „Daugiau parametrų“." src="./image51.webp" style="width:7.086614173228346in;height:2.0039370078740157in" />

- **El. pašto adresas** – įrašykite vartotojo el.pašto adresą.

- **RFID kodas** – įrašykite vartotojo RFID kortelės ID numerį, jei prie valdiklio prijungtas RFID skaitytuvas ir vartotojas turės RFID pakabuką (kortelę).

- **Vardas** - įrašykite vartotojo vardą.

- **Įj** – pažymėkite lauką, kad vartotojas būtu aktyvuotas.

- **Grafikas** – nurodykite grafiko numerį, pagal kurį vartotojas galės valdyti išėjimus OUT.

- **Išėjimai** – pažymėkite lauką varnele, kad vartotojas galėtu valdyti išėjimą (OUT).

- **Kodas** – kai prie vartų valdiklio yra prijungtas RFID skaitytuvas su klaviatūra (Wiegand 26/34), tai vartotojui galima suteikti keturių skaitmenų valdymo kodą.

- **Daugiau parametrų** - nuspaudus lauką, atsidaro papildomas langas su vartotojo nustatymais.

  **Vartotojų nustatymai (numeriai nuo 11 iki 1010)**
- Įgalintas – pažymėkite lauką, kad vartotojas galėtu valdyti išėjimus (OUT).

- Vardas – įveskite vartotojo vardą.

- El. pašto adresas – įveskite vartotojo el.pašto adresą.

- RFID kodas – kai prie valdiklio yra prijungtas RFID skaitytuvas su klaviatūra (Wiegand 26/34), tai vartotojui galima priskirti RFID kortelės ID numerį.

- Klaviatūros kodas – kai prie valdiklio yra prijungtas RFID skaitytuvas su klaviatūra (Wiegand 26/34), tai vartotojui galima suteikti valdymo kodą.

- Priskirtas tvarkaraštis – vartotojui priskiriamas laiko grafikas (nurodomas laiko grafiko numeris), kada jis gali valdyti išėjimus OUT.

<img alt="TrikdisConfig langas „Vartotojo aprašymas“. „Įgalintas“ nepažymėta; „Aktyvus nuo“ rodo 22.01.2025 00:00, „Aktyvus iki“ – 23.01.2025 00:00, abu jų žymimieji langeliai nepažymėti. „Įgalinti skaitliuką“ ir „Gali valdyti išėjimus“ OUT5 nepažymėti; „Nustatytasis skaitliukas“ ir „Esamas skaitliukas“ yra 0." src="./image52.webp" style="width:4.366141732283465in;height:3.4645669291338583in" />

- **Aktyvus nuo** – nurodoma data ir laikas, kada vartotojui leista valdyti valdiklį.

- **Aktyvus iki** – nurodoma data ir laikas iki kada vartotojas gali valdyti valdiklį.

- **Įgalinti skaitliuką** – pažymėjus lauką, įjungsite skaitliuką.

- **Nustatytasis skaitliukas** – nurodomas skaičius kiek kartų vartotojas gali valdyti valdiklį per nustatyta laiko tarpą.

- **Esamas skaitliukas** – esama valdymo kartų reikšmė.

- **Gali valdyti išėjimus** - pažymėkite išėjimus, kurios valdys vartotojas.

- **Gali valdyti iO-LORA išėjimus** - pažymėkite išėjimus, kurios valdys vartotojas.

#### RFID pakabukų (kortelių) registracija 

Prie valdiklio prijunkite RFID skaitytuvą (žr. p.2.3 „RFID skaitytuvo (Wiegand 26/34) prijungimo schema“). Įjunkite maitinimą valdikliui. Prijunkite USB Mini-B kabelį prie valdiklio. Programos TrikdisConfig lange „IN/OUT**“** pažymėkite „**„Wiegand“ skaitytuvo režimo“** lauką.

<img alt="TrikdisConfig langas 'IN/OUT': skiltyje 'Skaitytuvo parametrai' pažymėtas laukas 'Wiegand' skaitytuvo režimas. Lentelėje 5 OUT nustatytas kaip išėjimas, tipas 'Impuls', impulso reikšmė 3." src="./image8.webp" style="width:7.086614173228346in;height:2.437007874015748in" />

Programos lange „**Vartotojai**“ nuspauskite „**Registruokite RFID“**.

<img alt="TrikdisConfig langas „Vartotojai“, skirtukas „Vartotojai“; mygtukas „Registruokite RFID“ apvestas raudonai." src="./image53.webp" style="width:7.086614173228346in;height:2.0196850393700787in" />

Atsivers RFID pakabukų (kortelių) registravimo langas.

<img alt="TrikdisConfig langas RFID registracijos režimas ragina pridėti RFID žymę / kortelę prie skaitytuvo. Apačioje yra mygtukas SUSTABDYTI registraciją." src="./image54.webp" style="width:2.838582677165354in;height:2.3149606299212597in" />

Pridėkite RFID pakabuką (kortelę) prie RFID skaitytuvo. Kai skaitytuvas nuskaitys pakabuką (kortelę) atsivers naujas langas. Jame „**Įveskite vartotojo vardą“** ir pažymėkite lauką „**Vartotojas gali valdyti PGM išėjimą 5“**. Nuspauskite mygtuką „**PRIDĖTI“**. / Jei norite pridėti dar RFID pakabukų (kortelių), pakartokite aukščiau aprašytus veiksmus.

<img alt="TrikdisConfig lange RFID registracijos režimas rodoma rasta kortelė / žyma, laukas Įveskite vartotojo vardą, pažymėtas langelis Vartotojas gali valdyti PGM išėjimą 5 ir mygtukas PRIDĖTI." src="./image55.webp" style="width:2.84251968503937in;height:2.3976377952755907in" />

Kai registracija visų RFID pakabukų (kortelių) bus baigta nuspauskite mygtuką „**SUSTABDYTI registracija“**. / Nuspauskite mygtuką **Įrašyti [F5]**, kad RFID pakabukų sąrašas būtų įrašytas į valdiklį.

<img alt="TrikdisConfig langas RFID registracijos režimas rodo pranešimą Vartotojas pridėtas ir mygtuką SUSTABDYTI registraciją." src="./image56.webp" style="width:2.838582677165354in;height:2.377952755905512in" />

<img alt="TrikdisConfig langas „Vartotojai“, skirtukas „Vartotojai“; raudonai apvesta naujai užpildyta vartotojo eilutė, kurioje pažymėti laukai „Įj“ ir „5“." src="./image57.webp" style="width:7.086614173228346in;height:2.0354330708661417in" />

RFID pakabukų (kortelių) registravimą galima atlikti programoje TrikdisConfig įvedant jų ID numerius į lauką „**RFID kodas“**. Suteikite vartotojui „**Vardą“**, pažymėkite lauką „**Įj.**“ ir valdomo „**Išėjimo“** lauką. Nuspauskite mygtuką **Įrašyti [F5]**, kad RFID pakabukų (kortelių) sąrašas būtų įrašytas į valdiklį.

**Skirtukas „Grafikas“**

<img alt="TrikdisConfig lango Vartotojai skirtukas Grafikas. Keturių grafikų lentelėje yra Įgalinti langeliai, Laikas nuo ir Laikas iki laukai su 00:00 bei savaitės dienų langeliai." src="./image58.webp" style="width:7.086614173228346in;height:2.0039370078740157in" />

Vartotojui galima sudaryti tvarkarašti, nurodant laiką ir savaitės dienas kada jis galės valdyti išėjimą.

- **Pavadinimas** - įrašykite grafiko pavadinimą.

- **Įgalinti** – įjungti laiko grafiką, kada vartotojas galės valdyti valdiklio išėjimus.

- **Laikas nuo** – nurodomas laikas ir savaitės dienos nuo kada vartotojas gali valdyti valdiklio išėjimus.

- **Laikas iki** – nurodomas laikas ir savaitės dienos iki kada vartotojas gali valdyti valdiklio išėjimus.

**Skirtukas „Juodasis sąrašas“**

<img alt="TrikdisConfig lango Vartotojai skirtukas Juodasis sąrašas. Rodoma tuščia lentelė su stulpeliu El-paštas/RFID kodas." src="./image59.webp" style="width:7.086614173228346in;height:1.9015748031496063in" />

Į „**Juodąjį sąrašą“** įtraukiami vartotojų elektroninio pašto adresai, kuriems bus uždrausta valdyti GATOR WiFi.

Patogu į juodąjį sąrašą pridėti vartotojus tiesiai iš „**Įvykių žurnalo**. **Įvykių žurnale“** dešiniuoju pelės mygtuku spustelkite ant „**Vardo“** arba ID numerio RFID kortelės ir pasirinkite „**Pridėti į juodąjį sąrašą**“.

### Langas „Įvykių žurnalas“ 

<img alt="TrikdisConfig WP17 langas „Įvykių žurnalas“. Virš lentelės yra mygtukai „Nuskaityti“ ir „Išvalyti“. Lentelės stulpeliai: „Įvykio Nr.“, „Vardas / E-paštas“, „Vartotojo kodas“, „Laikas“ ir „Įvykio pavadinimas“. Matomuose įvykiuose yra „Įsijungė išėjimas Nr 5“ ir „Išsijungė išėjimas Nr 5“." src="./image60.webp" style="width:7.086614173228346in;height:1.9763779527559056in" />

Nuspauskite mygtuką „**Nuskaityti**. **Įvykių žurnalas“** bus nuskaitytas iš valdiklio atminties. „**Įvykių žurnalas“** suteikia informaciją apie valdiklio atliktus veiksmus ir jo vidinius įvykius.

### Gamyklinių nustatymų atstatymas 

Prijunkite GATOR WiFi prie kompiuterio naudodami USB Mini-B kabelį. Valdiklio GATOR WiFi gamykliniams nustatymams atstatyti reikia programos TrikdisConfig lange nuspausti mygtuką „**Atkurti“**.

<img alt="TrikdisConfig skiltis „Gamintojo parametrai“; mygtukas „Atkurti“ apvestas raudonai. Apačioje rodoma įrenginio būsenos informacija." src="./image61.webp" style="width:7.086614173228346in;height:0.8582677165354331in" />

## Nuotolinis veikimo parametrų nustatymas 

!!! note "Pastaba"
    Nuotolinis konfigūravimas veiks tik tuomet, kai valdiklyje:
    
    1.  Įjungta Protegus2 servisas paslauga. Paslaugos įjungimas
        aprašytas skyriuje 5.5 Langas „IP pranešimai";
    
    2.  Prisiregistravęs prie Wi-Fi tinklo („**NETWORK**" LED šviečia žaliai
        ir mirksi geltonai).
1.  Parsisiųskite programą TrikdisConfig iš [www.trikdis.lt](http://www.trikdis.lt) ([tiesioginė nuoroda](https://drive.google.com/uc?export=download&id=1yXhcBs9oGJ6_qNTElp77_pmi1miGmpQV)).

2.  Įsitikinkite, kad valdiklis yra prisijungęs prie interneto ir jam įjungtas ryšys su Protegus2.

3.  Paleiskite konfigūravimo programą TrikdisConfig ir skyriaus „**Nuotolinė prieiga“** laukelyje „**Unikalus ID“** įrašykite turimo valdiklio MAC numerį (MAC numeris nurodytas ant lipdukų, užklijuotų ant gaminio korpuso apatinės dalies ir pakuotės).

<img alt="TrikdisConfig pradinio lango skiltyje Nuotolinė prieiga pažymėti laukas Unikalus ID ir mygtukas Konfigūravimas; šalia yra laukas Sistemos pavadinimas." src="./image62.webp" style="width:7.086614173228346in;height:2.358267716535433in" />

4. Laukelyje „**Sistemos pavadinimas“** norimu vardu pavadinkite valdiklį. Spauskite „**Konfigūravimas“**.

2.  Atsivers valdiklio konfigūravimo langas. Spustelkite mygtuką **Skaityti [F4]**, kad programa nuskaitytų valdiklio nustatytų parametrų reikšmes. Jei atsivers „**Administratoriaus kodo“** įvedimo reikalavimo langas, įveskite šešiaženklę *administratoriaus* kodo reikšmę. Norint, kad programa atsimintų kodą, reikia pažymėti langelį šalia „**Prisiminti slaptažodį“** ir paspausti programos mygtuką **Įrašyti [F5]**.

3.  Nustatykite norimus nustatymus valdiklyje, o pabaigę nuspauskite **Įrašyti [F5]**. Jei norite atsijungti nuo valdiklio nuspauskite „**Atsijungti“** ir išjunkite programą TrikdisConfig.

## Valdiklio GATOR WiFi testavimas 

Kai konfigūracija ir diegimas bus baigti, atlikite sistemos patikrą:

1.  Patikrinkite, ar maitinimas yra įjungtas;

2.  Patikrinkite tinklo ryšį („**NETWORK**“ indikatorius šviečia žaliai ir mirksi geltonai);

3.  Norėdami išbandyti GATOR WiFi įėjimus, įjunkite juos ir įsitikinkite, kad gavėjams pasiekiami teisingi pranešimai;

4.  Norėdami patikrinti GATOR WiFi išėjimus, aktyvinkite juos nuotoliniu būdu ir įsitikinkite, kad gavėjams yra pasiekiami teisingi pranešimai, o išėjimai aktyvuojami taip, kaip turėtų.

## Programinės aparatinės įrangos atnaujinimas 

!!! note "Pastaba"
    Prijungus GATOR WiFi prie TrikdisConfig, programa pasiūlys
    atnaujinti įrenginio veikimo programą, jeigu yra atnaujinimų. Šiam
    veikimui reikalingas interneto ryšys. / Jei jūsų kompiuteryje yra
    instaliuota antivirusinė programa, ji gali blokuoti automatinio
    gamyklinės programinės įrangos atnaujinimo funkciją. Šiuo atveju
    turėsite perkonfigūruoti savo antivirusinę programą.
GATOR WiFi veikimo programą galima atnaujinti ar pakeisti ir rankiniu būdu. Po atnaujinimo išlieka visi ankstesni GATOR WiFi parametrai. Veikimo programą įrašant rankiniu būdu, ji gali būti pakeista į naujesnę arba senesnę versiją. Atlikite šiuos žingsnius:

1.  Paleiskite ***TrikdisConfig**.*

2.  Prijunkite GATOR WiFi prie kompiuterio naudodami USB Mini-B kabelį arba nuotoliniu būdu. Jei yra naujesnė gamyklinė programinė įranga, programa pasiūlys įdiegti naujesnės gamyklinės programinės įrangos versijos bylą.

3.  Parinkite gamyklinės programinės įrangos submeniu „**Programos naujinimas“**.

4.  Paspauskite gamyklinės programinės įrangos atidarymo langelį **Atverti failą** ir parinkite reikiamą gamyklinės programinės įrangos bylą.

    <img alt="TrikdisConfig WP17 langas „Programos atnaujinimas“. Failo pasirinkimo laukas tuščias; matomi mygtukai „Atverti failą“ ir „Įkelti (F12)“, o atnaujinimo eigos juosta rodo 0 %." src="./image63.webp" style="width:7.086614173228346in;height:2.4763779527559056in" />

5.  Paspauskite atnaujinimo mygtuką **Naujinti [F12]**.

6.  Palaukite, kol bus atlikti atnaujinimai.

## Turinys 

## Saugos reikalavimai 

Valdiklį įrengti ir aptarnauti gali tik kvalifikuoti asmenys.

Prieš įrengdami, atidžiai perskaitykite šią instrukciją, kad išvengtumėte klaidų, dėl kurių prietaisas gali blogai veikti ar net būti sugadintas.

Visada išjunkite el. energijos tiekimą prieš atliekant prietaiso pajungimą.

Ne gamintojo atlikti gaminio pakeitimai, modifikacijos ar remontai panaikina gamintojo suteiktą garantiją.

<img alt="Perbrauktos ratukinės atliekų dėžės simbolis (WEEE), nurodantis, kad prietaisą reikia šalinti atskirai nuo buitinių atliekų." src="./image2.webp" style="width:0.3937007874015748in;height:0.4448818897637795in" />Laikykitės atliekų rūšiavimo taisyklių ir neišmeskite nenaudojamos įrangos komponentų su kitomis buitinėmis atliekomis.
