# Apsaugos centralė “FLEXi” SP3

<div style="text-align: center;">

<img src="./sp3-product.webp" alt="FLEXi SP3" width="400">

</div>

**Dažni klausimai**

??? question "Kaip nustatyti pavienį Wiegand skaitytuvą (be klaviatūros), kad jis impulsu įjungtų durų išėjimą?"

    --8<-- "lt/faq/index.md:sp3-wiegand-reader-door-output-body"

    Žr. visą skyrių: [RFID pakabukų (kortelių) registravimas](#541-rfid-pakabuku-korteliu-registravimas).

Neradote atsakymo į savo klausimą? Susisiekite el. paštu [support@trikdis.lt](mailto:support@trikdis.lt).

## Aprašymas

Apsaugos centralė *“FLEXi” SP3 – tai apsaugos ir gaisro signalizavimo sistema, kurioje, priklausomai nuo aparatinės įrangos revizijos, integruotas WiFi modulis, 2G/4G mobiliojo ryšio modemas ir (arba) laidinio LAN tinklo jungtis. Centralė leidžia sukurti į 8 sritis sugrupuotų 64 laidinių ir bevielių zonų sistemą. Patalpų apsaugą galima valdyti tiek nuotoliniu būdu (su mobiliąja programa Protegus2, SMS, skambučiu), tiek klaviatūromis ir RFID. Informacija apie sistemos būklę gali būti siunčiama į saugos tarnybos centralizuoto stebėjimo pultą (CSP) ir objekto šeimininkui į programėlę Protegus2* per WiFi, laidinį LAN tinklą ir (arba) mobiliojo interneto tinklą (jei įdėta SIM kortelė), priklausomai nuo aparatinės įrangos revizijos.

**Kada rekomenduojame rinktis centralę *“FLEXi” SP3*?**

- Norint įrengti apsaugą mažose ar vidutinio dydžio patalpose panaudojant laidinius ir bevielius jutiklius.

- Pakeisti patalpose jau esančią apsaugos centralę – “FLEXi” SP3 nustatymuose galima nustatyti tokį laidinių zonų rezistorių nominalą, koks buvo naudojamas su senąja centrale. Nereikia keisti rezistorių kiekviename jutiklyje.

- Reikalingos išmaniojo namo funkcijos. Galima nuotoliniu būdu stebėti ir valdyti elektros prietaisus, sukurti prietaisų automatinio paleidimo ar sustabdymo užduotis.

**Savybės**

Pranešimų perdavimas į saugos tarnybos centralizuoto stebėjimo pultą (CSP):

- Per vietinį WiFi tinklą, 2G/4G mobilųjį internetą arba laidinį LAN tinklą, priklausomai nuo aparatinės įrangos revizijos.

- Prijungus papildomus ryšio modulius, pranešimus galima siųsti „LAN Ethernet“, VHF/UHF radijo ir Sigfox ryšio kanalais.

- Pranešimai galimais ryšio kanalais išsiunčiami parinktu prioritetu.

- Centrinio stebėjimo pulte pranešimai priimami TRIKDIS programiniu ar IP imtuvu arba kito gamintojo IP imtuvu, veikiančiu SIA DC-09 IP protokolu.


- Pranešimų perdavimo į CSP prioriteto priskyrimas: pranešimai pirmiausia perduodami į CSP ir tik po to – objekto šeimininkui.

- Pranešimus galima perduoti į du skirtingų saugos tarnybų CSP IP imtuvus.

**Pranešimų perdavimas vartotojams:**

- Protegus2 mobiliąja programėle: tiesioginiais (push) pranešimais ir specialiais garso signalais.

- SMS žinutėmis (iki aštuonių numerių).

- Skambučiu su įrašytu balsu (iki aštuonių numerių. Apsaugos centralei SP3_12xx su programinės įrangos versija iki 1.13 imtinai).

- Nuotolinis apsaugos valdymas (Arm/Disarm/Stay/Sleep).

- Nuotolinis prijungtų elektros prietaisų valdymas (apšvietimo sistema, vartų varstymo automatika, vėdinimo, šildymo, laistymo sistemos ir kt.).

- Nuotolinis temperatūros stebėjimas.

**Įėjimai ir išėjimai:**

- 10 I/O kontaktų, iš kurių kiekvieną galima nustatyti kaip įėjimo (IN) arba išėjimo (OUT) kontaktą. Įėjimo (IN) tipai: ATZ, EOL, NC, NO. EOL ir ATZ grandinėse galima naudoti skirtingų nominalų rezistorius. Klaviatūromis, iO, iO-8, iO8-LORA, iO- LORA ir iO-WL plėtimo moduliais IN įėjimų skaičių galima išplėsti iki 64.

- Plokštėje yra 2 dedikuoti išėjimai – „Bell“ ir „LED“. „Bell“ skirtas valdyti sireną, o „LED“ – šviesinius indikatorius. Su iO, iO-8, iO8-LORA, iO-LORA, REL-LORA ir iO-WL plėtimo moduliais išėjimų skaičių galima išplėsti iki 16.

- Septyni išėjimo veikimo režimai: kiekvienam išėjimui galima priskirti veikimo logiką pagal iš anksto nustatytą laiko grafiką ir savybes, pvz., termostato režimą.

- Vieno laido duomenų magistralė („1-Wire“) skirta prijungti temperatūros jutikliams (iki 8 vnt.) arba temperatūros ir drėgmės jutikliui (1 vnt.), arba kontaktinių („iButton“) raktų skaitytuvui.

- GRN-YEL duomenų magistralė skirta prijungti iki aštuonių vieno tipo klaviatūrų.

- RS485 duomenų magistralė skirta prijungti iO serijos plėtimo modulius; RF-SH, RF-LORA, RF-S8, RF-HW radijo bangų bevielių jutiklių imtuvams, E485 „Ethernet“ moduliui, T16 VHF arba UHF radijo siųstuvui, Sigfox moduliui.

**Apsaugos sistemos valdymas**

- 40 apsaugos sistemos valdymo kodų (kodas 4 skaitmenų arba 6 skaitmenų). Galima nustatyti būdą, kuriuo klaviatūra surinktas vartotojo kodas taptų prievartos (angl. Duress) kodu, t.y. tokiu būdu surinkus vartotojo kodą, apsauga išsijungs ir į CSP bus išsiųstas specialus pranešimas, pranešantis, kad apsauga išjungta panaudojus prievartą.

- Valdymas klaviatūromis: SK-LED TouchPad (Protegus SK232 LED W), SK-LCD TouchPad (FLEXi SK232LCD), SK LCD Button, SK LED Button; „Paradox“ K636, K10H(V) K32+LED, K32LED, K32LCD+, K35, TM50, TM70; „Crow“ klaviatūra CR16, CR-LCD; CZ-Dallas kontaktinių („iButton“) raktų skaitytuvas; TM17 kontaktinių raktų skaitytuvas, RFID skaitytuvas (Wiegand 26/34).

- Nuotolinis valdymas: Protegus2 mobiliąja programėle, telefono skambučiu arba SMS žinute.

**Paprastas diegimas:**

- Kelių dydžių „FLEXi” SP3 montažiniai rinkiniai, susidedantys iš dekoratyvinio balto metalinio korpuso su įmontuotu žeminančiu transformatoriumi arba impulsiniu maitinimo šaltiniu.

- Nustatyti gamykliniai „FLEXi” SP3 veikimo parametrai leidžia greitai įrengti mažo ir vidutinio dydžio patalpų apsaugos sistemą.

- „FLEXi” SP3 centralę galima įrengti vietoje buvusios centralės, jutikliuose nekeičiant EOL grandinių rezistorių nominalų.

- Atliktus nustatymus galima išsaugoti faile ateities panaudojimui.

- Įrenginio konfigūravimas galimas TrikdisConfig programa prisijungus USB kabeliu arba nuotoliniu būdu.

- Prisijungus nuotoliniu būdu TrikdisConfig programa, galima ne tik keisti centralės „FLEXi” SP3 sisteminius parametrus, bet ir stebėti jos veikimą.

- Du parametrų keitimo prieigos nustatymo lygiai: montuotojo ir administratoriaus.

### Techniniai parametrai

| Parametras | Aprašymas |
|----|----|
| Maitinimo įtampa\[AC /​ DC\] | Kintamos srovės 16 V arba nuolatinės srovės 16-24 V, 2,5 A |
| Srovės naudojimas | Iki 50 mA (budint), /​ Iki 200 mA (trumpalaikis, siuntimo metu) /​ Iki 2,5 A (prijungus maksimaliai galimą apkrovą išoriniais įrenginiais) |
| Atsarginis maitinimo šaltinis \[BAT\] | 12 V švino rūgštinis akumuliatorius, 4 Ah/​7 Ah |
| Akumuliatoriaus įkrovos srovė | Iki 500 mA |
| Išorinių įrenginių maitinimo įtampa ir srovė \[AUX\] | Nuolatinė 12 V, iki 1 A |
| Sirenos išėjimas \[BELL\] | 1 A |
| Išėjimas \[LED\] | 0,1 A |
| PGM išėjimas | 0,1 A |
| WiFi modulis | Integruotas, kai aparatinės įrangos revizija prasideda 1, 2, 3E, 5 arba 8 (pvz., SP3_1xxx, SP3_8xxx). Kai revizija prasideda 3L, 4 arba 6, WiFi nėra. Laidinio LAN tinklo jungtis yra, kai revizija prasideda 3E, 3L, 4 arba 6 |
| WiFi dažnis, protokolas, šifravimo tipas | 2,4 GHz, 802.11 b/​g/​n, WPA, WPA2, WPA mixed |
| WiFi tinklo konfigūracijos tipas | DHCP arba rankinis |
| SIM kortelė | 1 vnt., NANO dydžio |
| GSM/​GPRS modemo dažniai „FLEXi” SP3_12xx | 850 /​ 900 /​ 1800 /​ 1900 MHz |
| 4G modemo dažniai „FLEXi” SP3_14E /​ „FLEXi” SP3_24E /​ EMEA /​ Tailandas | B1/​B3/​B7/​B8/​B20/​B28 |
| 4G modemo dažniai „FLEXi” SP3_24S /​ Lotynų Amerika /​ Australija /​ Naujoji Zelandija | B1/​B3/​B4/​B5/​B7/​B8/​B28 |
| 4G modemo dažniai „FLEXi” SP3_24A /​ Šiaurės Amerika | B2/​B4/​B12 |
| Pranešimų siuntimo parinktys | Į dviejų skirtingų saugos tarnybų pagrindinius ir atsarginius imtuvus;​ Į Protegus debesiją ir į iOS/​Android Protegus2 mobiliąsias programas;​ SMS žinutės (iki aštuonių numerių);​ Skambučiai su įrašytu balsu (iki aštuonių numerių. Apsaugos centralei SP3_12xx su programinės įrangos versija iki 1.13 imtinai). |
| Įvykių pranešimų perdavimo kanalai | GPRS arba 4G, WiFi, LAN (integruotas, kai aparatinės įrangos revizija prasideda 3E, 3L, 4 arba 6, arba su moduliu E485), SMS, Balso skambutis (iki aštuonių numerių. Apsaugos centralei SP3_12xx su programinės įrangos versija iki 1.13 imtinai), VHF/​UHF radijo ryšiu (siųstuvu T16), Sigfox (moduliu SF485) |
| Ryšio su CSP protokolai | TCP /​ IP arba UDP /​ IP, arba SMS |
| Įvykių kodavimas | Contact ID kodai |
| Pranešimų šifravimas | TRK AES 128, SIA IP AES 128 |
| Vidinis laikrodis | Yra |
| Buferinės atmintinės talpa | 60 įvykių |
| Įvykių žurnalo atmintis | Iki 1000 įvykių. Seniausi įrašai trinami automatiškai. |
| Vartotojo kodai | 40 (4 skaitmenų arba 6 skaitmenų kodas) |
| Specialus apsaugos išjungimo kodas, reiškiantis, kad apsauga išjungta panaudojus prievartą (angl. Duress code) | Programuojant galima parinkti du vartotojo kodo surinkimo būdus |
| Dvigubos paskirties kontaktai \[I/​O\] | 10; programuojant nustatoma IN arba OUT funkcija. Kai nustatyta IN, galima priskirti tipą: NC, NO, EOL, EOL_T, 3EOL, ATZ, ATZ_T. Kai nustatyta OUT, kontaktas tampa atvirojo kolektoriaus (OC) tipo išvadu, komutuojančiu iki 100 mA srovę |
| Sričių skaičius | 8 |
| Zonų skaičius | 10 (20 zonų, naudojant ATZ), (su plėtikliais plečiamas iki 64 zonų) |
| PGM išėjimų skaičius | 2 (priskyrus IO gnybtams išėjimo darbo režimą galima gauti 12 PGM išėjimų. Su plėtikliais plečiamas iki 16 išėjimų) |
| Prijungiamų klaviatūrų skaičius | 8 |
| Palaikomos klaviatūros | SK-LED TouchPad (Protegus SK232 LED W) /​ SK-LCD TouchPad (FLEXi SK232LCD) /​ SK LCD Button /​ SK LED Button /​ Paradox K636 /​ Paradox K10H(V) /​ Paradox K32 LED /​ Paradox K32+ LED /​ Paradox K32LCD+ /​ Paradox K35 /​ Paradox TM50 /​ Paradox TM70 /​ Crow CR16 /​ Crow CR-LCD |
| Didžiausias RFID skaitytuvų (Wiegand 26/​34) skaičius | 2 |
| 1-Wire magistralės ilgis \[1 WIRE\] | Iki 30 m |
| Suderinami temperatūros jutikliai | Maxim®/​Dallas® DS18S20, DS18B20;​ AM2301 serijos |
| Didžiausias temperatūros jutiklių, jungiamų prie 1-Wire magistralės, skaičius | 8 (Dallas) arba 1 (jei naudojamas AM2301 serijos jutiklis) |
| Suderinami kontaktiniai (iButton) raktai \[1 WIRE\] | Maxim®/​Dallas® DS1990A |
| Didžiausias kontaktinių (iButton) raktų skaičius | 40 |
| RS485 magistralės ilgis | Iki 100 m |
| Didžiausias įrenginių, jungiamų prie RS485 magistralės, skaičius | 8 |
| Palaikomi moduliai | iO-8 - plėtimo modulis;​ /​ iO – plėtimo modulis;​ /​ iO-MOD – iO-WL radijo bangų imtuvas;​ /​ iO-WL – bevielis plėtimo modulis;​ /​ RF-SH – bevielių jutiklių radijo bangų imtuvas;​ /​ RF-HW - bevielių jutiklių radijo bangų imtuvas;​ /​ RF-S8 - bevielių jutiklių radijo bangų imtuvas /​ RF-LORA - bevielių LORA jutiklių radijo bangų imtuvas;​ /​ E485 – prijungimo prie „Ethernet“ tinklo modulis;​ /​ TM17 – iButton raktų skaitytuvas;​ /​ CZ-Dallas – iButton raktų skaitytuvas;​ /​ T16 – VHF arba UHF radijo bangų siųstuvas;​ /​ SF485 – prijungimo prie Sigfox tinklo modulis;​ /​ iO-LORA – plėtimo modulis;​ /​ iO8-LORA – plėtimo modulis;​ /​ PB-LORA – panikos mygtukas;​ /​ REL-LORA – relinis modulis;​ /​ RFID skaitytuvas. |
| Darbinė aplinka | Temperatūra nuo -10 °C iki +50 °C, santykinė drėgmė – iki 80%, prie +20 °C, be kondensacijos. |
| Centralės matmenys | 117x79x25 mm |
| Svoris | 0,1 kg |

### Suderinamų modulių sąrašas

| **Modulio pavadinimas** | **Srovė** |
|----|----|
| Klaviatūra SK-LED TouchPad (Protegus SK232 LED W) | Min 60 mA, max 150 mA |
| Klaviatūra SK-LCD TouchPad (FLEXi SK232LCD) | Min 25 mA, max 60 mA |
| Klaviatūra SK LCD Button | Max 70 mA |
| Klaviatūra SK LED Button | Max 70 mA |
| Klaviatūra Paradox K636 | Min 40 mA, max 70 mA |
| Klaviatūra Paradox K10H(V) | Min 44 mA, max 72 mA |
| Klaviatūra Paradox K32 LED | Min 49 mA, max 148 mA |
| Klaviatūra Paradox K32+ LED | Min 49 mA, max 148 mA |
| Klaviatūra Paradox K32LCD+ | Min 70 mA, max 150 mA |
| Klaviatūra Paradox K35 | Min 30 mA, max 70 mA |
| Klaviatūra Paradox ТМ50 | Мin 100 mA, max 230 mA |
| Klaviatūra Paradox ТМ70 | Min 200 mA, max 330 mA |
| Klaviatūra Crow CR16 | Min 40 mA, max 75 mA |
| Klaviatūra Crow CR-LCD | Min 40 mA, max 75 mA |
| iO-8 plėtimo modulis | Iki 20 mA |
| iO plėtimo modulis | Iki 50 mA |
| iO-MOD - iO-WL radijo bangų imtuvas | Min 50 mA, max 150 mA |
| iO-WL bevielis plėtimo modulis | Iki 200 mA |
| RF-SH bevielių jutiklių imtuvas | Iki 100 mA |
| E485 „Ethernet“ komunikatorius | Min 50 mA, max 150 mA |
| TM17 iButton raktų skaitytuvas | Iki 50 mA |
| CZ-Dallas iButton raktų skaitytuvas | Iki 25 mА |
| T16 (VHF arba UHF) radijo bangų siųstuvas | Min 100 mA, max 1,2 A |
| SF485 Sigfox komunikatorius | Iki 100 mA |
| RFID skaitytuvas (Wiegand 26/​34) | Iki 100 mA |
| RF-LORA siųstuvas-imtuvas, skirtas LORA bevieliams jutikliams ir LORA moduliams | Min. 50 mA, max. 150 mA |
| iO-LORA plėtimo modulis | Iki 50 mA |
| iO8-LORA plėtimo modulis | Iki 50 mA |
| PB-LORA panikos mygtukas | Baterija 3V, CR123A |
| REL-LORA relinis modulis | Max 45 mA |
| RF-S8 bevielių jutiklių imtuvas | Iki 100 mA |
| RF-HW bevielių jutiklių imtuvas | Iki 100 mA |

### Išorinių kontaktų paskirtis

<img alt="FLEXi SP3 plokštė: 1. ryšio ir veikimo šviesiniai indikatoriai; 2. rezervinio maitinimo gnybtų kaladėlė; 3. pagrindinio maitinimo gnybtų kaladėlė; 4. išorinių gnybtų kaladėlė; 5. 1-WIRE magistralės gnybtų kaladėlė; 6. WiFi antenos SMA užsukamo tipo jungtis; 7. nano-SIM kortelės laikiklis; 8. mobiliojo ryšio antenos SMA užsukamo tipo jungtis; 9. USB Mini-B jungtis centralės veikimo parametrams konfigūruoti." src="./image4.webp" style="width:5.480010936132984in;height:3.826674321959755in" />

1.  Ryšio ir veikimo šviesinė indikacija.
2.  Rezervinio maitinimo kontaktų kaladėlė.
3.  Pagrindinio maitinimo kontaktų kaladėlė.
4.  Išorinių kontaktų kaladėlė.
5.  1-WIRE magistralės kontaktų kaladėlė.
6.  WiFi antenos SMA užsukamo tipo jungtis.
7.  Nano-SIM kortelės laikiklis.
8.  GSM antenos SMA užsukamo tipo jungtis.
9.  USB Mini-B jungtis (SP3_8xx plokštėse – USB Type-C) centralės veikimo parametrams konfigūruoti.

| **Kontaktas** | **Aprašymas** |
|----|----|
| Maitinimo gnybtas | Maitinimo šaltinio gnybtas (16 V kintamos srovės arba teigiamas 16-24 V nuolatinės srovės) |
| Maitinimo gnybtas | Maitinimo šaltinio gnybtas (16 V kintamos srovės arba neigiamas 16-24 V nuolatinės srovės) |
| BAT+ | Atsarginio maitinimo šaltinio teigiamas gnybtas 12 V |
| BAT- | Atsarginio maitinimo šaltinio neigiamas gnybtas 12 V |
| AUX+ | Išorinių įrenginių teigiamas 12 V maitinimo gnybtas |
| AUX- | Bendras neigiamas gnybtas |
| GRN | Klaviatūros duomenų magistralė |
| YEL | Klaviatūros duomenų magistralė |
| A 485 | *RS485* magistralės A kontaktas |
| B 485 | *RS485* magistralės B kontaktas |
| IO1 – IO9 | Įėjimo/​išėjimo gnybtai (gamyklinis nustatymas – įėjimas) |
| IO10 | Įėjimo/​išėjimo gnybtas (gamyklinis nustatymas – PGM išėjimas, Gaisro jutiklių atstatymas) |
| C | Bendras neigiamas gnybtas |
| LED | PGM išėjimas (gamyklinis nustatymas – Sistemos būsena) |
| +5 V | *1-Wire* įrenginių teigiamas 5 V maitinimo kontaktas |
| 1 WIRE | *1-Wire* duomenų magistralės kontaktas |
| C | Bendras neigiamas gnybtas |

### Šviesinė veikimo indikacija

| LED indikatorius | Veikimas | Aprašymas |
|----|----|----|
| NET / (Tinklas) | Mirksi žaliai | Vyksta SIM kortelės registracija mobiliojo ryšio tinkle. |
| NET / (Tinklas) | Šviečia žaliai | SIM kortelė priregistruota mobiliojo ryšio tinkle. |
| NET / (Tinklas) | Mirksi geltonai | Rodomas mobiliojo ryšio signalo stiprumas nuo 0 iki 5. Pakankamas 3. |
| DAT / (Duomenys) | Nešviečia | Nėra neišsiųstų įvykių pranešimų |
| DAT / (Duomenys) | Šviečia žaliai | Siunčiamas pranešimas. |
| DAT / (Duomenys) | Šviečia geltonai | Yra neišsiųstų įvykių pranešimų buferinėje atmintyje. |
| MOD / (Prisijungimo prie WiFi tinklo indikatorius) | Mirksi žaliai | Jungiamasi prie WiFi tinklo. |
| MOD / (Prisijungimo prie WiFi tinklo indikatorius) | Šviečia žaliai | Prisijungta prie WiFi tinklo. |
| PWR / (Maitinimas) | Mirksi žaliai | Sistema veikia be nesklandumų. |
| PWR / (Maitinimas) | 1 raudonas mirksnis | Nėra SIM kortelės |
| PWR / (Maitinimas) | 2 raudoni mirksniai | Neteisingas SIM kortelės PIN kodas |
| PWR / (Maitinimas) | 3 raudoni mirksniai | Nepavyksta prisijungti prie mobiliojo ryšio tinklo |
| PWR / (Maitinimas) | 4 raudoni mirksniai | Nepavyksta prisijungti prie CSP imtuvo per 1-ą kanalą |
| PWR / (Maitinimas) | 5 raudoni mirksniai | Nepavyksta prisijungti prie CSP imtuvo per 2-ą kanalą |
| PWR / (Maitinimas) | 6 raudoni mirksniai | Nenustatytas vidinis laikrodis |
| PWR / (Maitinimas) | 7 raudoni mirksniai | Nepakankama atsarginio maitinimo šaltinio įtampa |
| PWR / (Maitinimas) | 8 raudoni mirksniai | Nėra maitinimo iš kintamos srovės tinklo |
| PWR / (Maitinimas) | 9 raudoni mirksniai | Nepavyksta prisijungti prie WiFi tinklo |

### Apsaugos centralės programinės įrangos revizijos

| **Centralės programos revizija** | **Radijo imtuvas** | **Bevieliai jutikliai** | **Palaikomas zonų kiekis** | **Palaikomos klaviatūros** | **Palaikomi moduliai** |
|----|----|----|:--:|----|----|
| SP3_xxx0 | RF-SH, RF-LORA | CROW | 32 | Flexi, Paradox, Crow CR Icon/LCD (ST) | iO, iO-8, iO-WL, iO-MO, TM17, E485, T16, SF485, RF-LORA, iO-LORA, iO8-LORA, PB-LORA, REL-LORA, RF-SH |
| SP3_xxx1 | RTX3, RF-LORA | PARADOX | 32 | Flexi, Paradox, Crow CR Icon/LCD (ST) | iO, iO-8, iO-WL, iO-MO, TM17, E485, T16, SF485, RF-LORA, iO-LORA, iO8-LORA, PB-LORA, REL-LORA |
| SP3_xxx2 | RF-HW, RF-LORA | HONEYWELL | 64 | Flexi, Paradox, Crow CR Icon/LCD (ST) | iO, iO-8, iO-WL, iO-MO, TM17, E485, T16, SF485, RF-LORA, iO-LORA, iO8-LORA, PB-LORA, REL-LORA, RF-HW |
| SP3_xxx4 | RF-LORA, RF-S8 | MAXIMUM, S8 | 64 | Flexi, Paradox | iO, iO-8, iO-WL, iO-MO, E485, T16, SF485, RF-LORA, iO-LORA, iO8-LORA, PB-LORA, REL-LORA, RF-S8 |

## Apsaugos centralės maitinimas

### Pagrindinis maitinimas

Centralė ir visa apsaugos sistema gali būti maitinamos arba iš kintamos, arba iš nuolatinės srovės šaltinio. Abiem atvejais, nenutrūkstamam sistemos maitinimui užtikrinti, prie centralės dar turi būti prijungtas rezervinio maitinimo šaltinis – 12 V akumuliatorius. Kad būtų tenkinami standarto EN50131 reikalavimai, rezervinio maitinimo akumuliatorius turi būti toks, kad sistemai praradus maitinimą iš pagrindinio šaltinio, ji galėtų veikti 12 val. pagal II apsaugos laipsnį arba 60 val. pagal III apsaugos laipsnį. Įvertinkite papildomų įrenginių naudojamą srovę, ji nurodyta skyriuje 1.2 „Suderinamų modulių sąrašas“.

### Rezervinis maitinimas

Sutrikus sistemos maitinimui iš pagrindinio maitinimo šaltinio, bus formuojamas įvykio „*AC Fault“* pranešimas ir centralė automatiškai persijungs sistemą maitinti iš rezervinio – 12 V akumuliatoriaus. Akumuliatoriaus įtampai sumažėjus iki 11,5 V, bus formuojamas įvykio „*Low* *Battery“* pranešimas. Akumuliatorius bus atjungtas, jei jo įtampa nukris žemiau 9,5 V. Atsiradus kintamos srovės tinklo įtampai, bus formuojamas „*AC Restore“* pranešimas ir automatiškai prasidės akumuliatoriaus įkrovimo procesas. Akumuliatoriaus įtampai atsistačius iki 12,6 V, bus formuojamas įvykio „*Battery Restore“* pranešimas.

### Centralės komplektai

#### Centralė „FLEXi” SP3

| **Pavadinimas**                            | **Kiekis** |
|:-------------------------------------------|:-----------|
| Centralės „FLEXi” SP3 plokštė              | 1 vnt.     |
| Akumuliatoriaus prijungimo laidas          | 1 vnt.     |
| Rezistorius 2,2 kΩ                         | 20 vnt.    |
| Rezistorius 4,7 kΩ                         | 10 vnt.    |
| Plastikinis laikiklis (tvirtinimo detalės) | 4 vnt.     |
| Antena ME301M su 2,5 m ilgio kabeliu       | 2 vnt.     |

#### Centralė *„FLEXi” SP3* KIT

| **Pavadinimas**                                             | **Kiekis** |
|:------------------------------------------------------------|:-----------|
| Centralės „FLEXi” SP3 plokštė, įmontuota į metalinį korpusą | 1 vnt.     |
| Metalinis korpusas K01 su 40 VA transformatoriumi           | 1 vnt.     |
| Rezistorius 2,2 kΩ                                          | 20 vnt.    |
| Rezistorius 4,7 kΩ                                          | 10 vnt.    |
| Antena ME301M su 2,5 m ilgio kabeliu                        | 2 vnt      |
| Akumuliatoriaus prijungimo laidas                           | 1 vnt.     |
| Sabotažo jutiklis (angl. Tamper)                            | 1 vnt.     |
| Kontaktų kaladėlė su 0,5 A saugikliu                        | 1 vnt.     |

#### Centralė *„FLEXi” SP3* KITi

| **Pavadinimas** | **Kiekis** |
|:---|:---|
| Centralės „FLEXi” SP3 plokštė, įmontuota į metalinį korpusą | 1 vnt. |
| Metalinis korpusas K02 su Mean Well impulsiniu maitinimo šaltiniu | 1 vnt. |
| Rezistorius 2,2 kΩ | 20 vnt. |
| Rezistorius 4,7 kΩ | 10 vnt. |
| Antena ME301M su 2,5 m ilgio kabeliu | 2 vnt |
| Akumuliatoriaus prijungimo laidas | 1 vnt. |
| Sabotažo jutiklis (angl. Tamper) | 1 vnt. |
| Kontaktų kaladėlė su 3,15 A saugikliu | 1 vnt. |

!!! note
    USB laidas (Mini-B tipo; SP3_8xx plokštėms – Type-C), skirtas centralei programuoti, kartu neteikiamas.

## Sistemos įrengimas

### Rekomenduojama įrengimo tvarka

**Sistemos planavimas:**

- Nubraižykite patalpų planą ir jame pažymėkite vietas, kur bus sumontuotas montažinis korpusas su centrale, klaviatūra (-os), signalizatoriai, automatiškai ir nuotoliniu būdu centralės valdoma įranga.

- Įvertinę patalpas, jų apsaugai keliamus reikalavimus ir galimų jutiklių charakteristikas, parinkite jutiklių tipus, skaičių ir nustatykite vietas, kur jie turėtų būti tvirtinami.

#### Centralės tvirtinimas montažiniame korpuse

Centralės plokštę galima montuoti į montažinį korpusą, kuriame sumontuotas žeminantis transformatorius su 500 mA saugikliu ir numatyta vieta rezervinio maitinimo akumuliatoriui. / Plastikiniais centralės plokštės atstumo laikikliais įtvirtinkite centralę į pasirinktą plastikinį arba metalinį montažinį korpusą. Jei parinkote metalinį korpusą, instaliacijos metu nepamirškite jo įžeminti. Naudojamas korpusas privalo tenkinti standartų EN 60950 ir EN 50131 reikalavimus.

<img alt="SP3 plokštės atstumo laikiklis, parodytas iš priekio ir iš šono. Viršutinė laikiklio dalis tvirtinama prie SP3 plokštės ir pažymėta Ø 4; apatinė dalis tvirtinama prie korpuso ir pažymėta Ø 4,8." src="./image5.webp" style="width:2.6766721347331583in;height:1.96667104111986in" />

**„FLEXi” SP3 plokštės matmenys**

Paveikslėlyje pateikti centralės plokštės ir jos tvirtinimo kiaurymių matmenys milimetrais ir kiaurymių išdėstymas.

<img alt="FLEXi SP3 plokštės matmenys milimetrais: plotis 116,5, aukštis 78,5. Pažymėtos keturios Ø4 mm tvirtinimo kiaurymės; jų centrai horizontaliai nutolę 93 mm, vertikaliai – 61 mm. Kairiųjų kiaurymių centrai yra 5 mm nuo kairiojo krašto, apatinių – 10 mm nuo apatinio krašto." src="./image6.webp" style="width:5.223344269466317in;height:3.9800076552930883in" />

#### Prietaisų prijungimo eiliškumas

<img alt="Prijungimo schema: FLEXi SP3 maitinimo šaltiniai. 1. GSM ir WiFi antenos jungiamos prie savo antenų jungčių; 2. nano-SIM kortelė dedama į SIM laikiklį; 3. įrenginiai jungiami prie išorinių gnybtų bloko; 4. pagrindinis maitinimas jungiamas prie AC/DC gnybtų: ~230 V/16 V, 40 VA, 50 Hz transformatorius su 500 mA, 250 V saugikliu ~230 V grandinėje arba 16–24 V, 2,5 A nuolatinės srovės šaltinis; 5. rezervinio 12 V, 7 Ah akumuliatoriaus teigiamas polius jungiamas prie BAT+, neigiamas – prie BAT–." src="./image7.webp" style="width:7.086805555555555in;height:3.2888888888888888in" />

1.  Prie antenos jungčių prijunkite GSM ir WiFi antenas.

2.  Į SIM kortelės laikiklį įdėkite aktyvuotą SIM kortelę. SIM kortelė nebūtina, jei centralė jungiasi per WiFi arba per modulį E485; tuomet pažymėkite **Išjungti SIM kortelės nebuvimo indikaciją** (žr. 5.3 „Langas „Pranešimai į ST pultą““).

3.  Vadovaudamiesi pateiktomis schemomis ir kiekvieno norimo prijungti gaminio prijungimo schemomis prijunkite durų ir langų magnetinius kontaktus, judesio, gaisro ir kitus jutiklius, signalizatorius, klaviatūras, valdomus įtaisus. Prie centralės išvadų prijunkite korpuso durelių ir tvirtinimo prie sienos sabotažo (angl. tamper) jutiklius.

4.  Prie centralės AC/DC gnybtų prijunkite pagrindinio maitinimo šaltinio laidus. Įjunkite pagrindinį maitinimą. „FLEXi” SP3 atpažins prie magistralių 1-WIRE ir YEL/GRN teisingai prijungtas klaviatūras, plėtiklius, sąsajas.

5.  Į montažinį korpusą įstatykite rezervinio maitinimo akumuliatorių. Jo gnybtus prijunkite prie centralės rezervinio maitinimo šaltinio jungties BAT+ / BAT–.

!!! note
    Akumuliatorius turi būti įkraunamas ne ilgiau nei per 72 val., kad apsaugos sistema atitiktų II apsaugos laipsnį, arba 24 val., kad atitiktų III apsaugos laipsnį.

#### Rekomendacijos centralės veikimo parametrams nustatyti

1.  Kaip prisijungti prie centralės ir ją konfigūruoti, žr. sk. 5 „[Veikimo parametrų nustatymas](#5-veikimo-parametru-nustatymas)“.

2.  Sisteminiai nustatymai:

    1.  **Sritys.** Jei tam tikrą zonų grupių saugojimą pageidaujate įjungti atskirai, apsaugos sistemą galima padalinti į sritis. Kaip sistemą padalinti ir nustatyti reikiamus sričių atributus, žr. 5.2 „Langas „Sistemos parinktys““.

    2.  **Zonos.** Žr. skyrių 5.7 „Langas „Zonų įėjimai““, kad kiekvieną zoną nustatytumėte pagal jutiklių charakteristikas ir pageidaujamą apsaugos veikimą po įvykio toje zonoje. Jei apsaugos sistema padalinta į sritis, kiekvieną zoną galėsite priskirti pageidaujamai sričiai.

    3.  **Vartotojai.** Kad apsaugos sistemą būtų galima valdyti klaviatūra, iButton raktu ar telefono skambučiu (SMS žinute), turi būti sukurti sistemos *vartotojai*. Kaip sukurti *vartotoją* ir jam priskirti teises, žr. 5.4 „Langas „Vartotojai ir pranešimai““.

3.  Pranešimų siuntimas:

    1.  **Laiko nustatymas.** Norint gauti pranešimus su tikslia įvykio laiko žyme, reikia nustatyti centralės laikrodžio laiką, žr. 5.2 „Langas „Sistemos parinktys““.

    2.  **Pranešimų siuntimo įjungimas.** Pirminėje centralės konfigūracijoje visų įvykių pranešimų siuntimo funkcija įjungta. Įvykus bet kuriam įvykiui, jo pranešimas bus siunčiamas nustatytiems adresatams per nustatytus ryšio kanalus. Kad išjungtumėte pageidaujamo įvykio pranešimo siuntimą, žr. 5.10 „Langas „Sistemos įvykiai““.

    3.  **SIM kortelės parametrai.** Jei pranešimų siuntimas numatytas per mobiliuosius tinklus, reikia nustatyti naudojamos SIM kortelės parametrus žr. 5.2 „Langas „Sistemos parinktys““.

    4.  **Pranešimai į centralizuoto** **stebėjimo pultą.** Pirminėje centralės konfigūracijoje pranešimų siuntimas į centralizuoto stebėjimo pultą išjungtas. Kaip nustatyti pranešimų siuntimo į centralizuoto stebėjimo pultą parametrus, žr. 5.3 „Langas „Pranešimai į ST pultą““.

    5.  **Pranešimai vartotojui.** Pirminėje centralės konfigūracijoje įjungta komunikacija su Protegus debesija, o pranešimų siuntimas SMS žinutėmis ir skambinimas – išjungti. Kaip nustatyti pranešimų siuntimo į vartotojo mobilųjį telefoną parametrus, žr. 5.10 „Langas „Sistemos įvykiai““.

4.  Nuotolinis sistemos valdymas:

    1.  **Vartotojo prieiga.** Nuotoliniu būdu (telefono skambučiu ir (arba) SMS žinute) apsaugos sistemą valdyti gali tie vartotojai, kurių telefonų numeriai įvesti į „Vartotojų“ sąrašą. Kaip įvesti telefonų numerius, žr. 5.4 „Langas „Vartotojai ir pranešimai““.

    2.  **Valdymas telefono skambučiu.** Telefono skambučiu galima ne tik įjungti ar išjungti visų ar tik dalies patalpų saugojimą, bet ir valdyti (paleisti veikti ar išjungti) prie PGM išvadų prijungtą įrangą. Kaip nustatyti, kad telefono skambučiu būtų pakeista norimo PGM išvado, prie kurio prijungta įrangos valdymo grandinė, būsena, žr. 4.4 „Valdymas skambučiu“.

    3.  **Valdymas** **SMS** **žinutėmis.** SMS žinutėmis galima keisti kai kuriuos centralės veikimo parametrus, įjungti ar išjungti visų ar tik dalies patalpų saugojimą, valdyti (paleisti veikti ar išjungti) prie PGM išvadų prijungtą įrangą. SMS žinutėmis siunčiamų komandų sąrašą žr. 4.3 „Konfigūravimas ir valdymas SMS žinutėmis“.

5.  Papildomai:

    1.  **Valdymo kodų keitimas.** Rekomenduojame pakeisti gamyklos nustatytas pirmines apsaugos valdymo ir centralės konfigūravimo kodų reikšmes į tik Jums žinomas.

        - **Pagrindinio (Master) vartotojo kodas** yra keičiamas programos meniu šakoje **Vartotojai ir pranešimai**.

        - **Administratoriaus** **kodas** yra keičiamas programos meniu šakoje **Sistemos parinktys** skiltyje **Prisijungimas**.

        - Nuotolinio SMS valdymo kodas yra keičiamas programos meniu šakoje **Sistemos parinktys** skiltyje **Prisijungimas** laukelyje **SMS slaptažodis**.

        - **Instaliuotojo kodas** yra keičiamas programos meniu šakoje **Sistemos parinktys** skiltyje **Prisijungimas**.

### Jutiklių jungimas

Centralės plokštėje yra 10 kontaktų IO1–IO10 (įėjimai) jutiklių grandinėms prijungti. Panaudojus įėjimų plėtiklius (***iO, iO8, iO-WL, iO-LORA, iO8-LORA**)*, įėjimų skaičių galima padidinti iki 64. Bet kurį kontaktą galima nustatyti kaip įėjimą ir priskirti zonos atributus: grandinės tipą (NO, NC, EOL, EOL_T, 3EOL, ATZ, ATZ_T); jautrumą trumpalaikiams grandinės įvykiams; zonos funkciją („Delay“, „Instant“, „Instant Stay“, „Interior“, „Interior Stay“, „Fire“, „Keyswitch“, „24_hour“, „Silent“, „Silent 24h“), žr. 5.7 „Langas „Zonų įėjimai““. iO8 ir iO8-LORA plėtikliai palaiko visus apsaugos centralės zonų varžų nominalus (EOL tipus).

**Jutiklių jungimo schemos.**

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin: 1rem 0;">

<figure style="margin: 0;">

<img src="./image8.webp" alt="Prijungimo schema: normaliai atvira (NO) jutiklio grandinė. Suveikęs NO kontaktas sujungia IOx su C." style="width: 100%; height: auto;" />
</figure>

<figure style="margin: 0;">

<img src="./image9.webp" alt="Prijungimo schema: normaliai uždara (NC) jutiklio grandinė. Uždarytas NC kontaktas sujungia IOx su C." style="width: 100%; height: auto;" />
</figure>

<figure style="margin: 0;">

<img src="./image10.webp" alt="Rezistorių lentelė su stulpeliais RT, R1 ir R2. Septynios eilutės: 2.2k, 2.2k, 4.7k; 1k, 1k, 2.2k; 5.6k, 5.6k, 3.3k; 5.6k, 3.3k, 5.6k; 3.3k, 6.8k, 3.3k; 2.2k, 4.7k, 8.2k; 4.7k, 4.7k, 2.2k." style="width: 100%; height: auto;" />
</figure>

</div>

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin: 1rem 0;">

<figure style="margin: 0;">

<img src="./image11.webp" alt="Prijungimo schema: normaliai atvira grandinė su rezistoriumi linijos gale (EOL) tarp IOx ir C. NO kontaktas ir rezistorius R1 sujungti lygiagrečiai." style="width: 100%; height: auto;" />
</figure>

<figure style="margin: 0;">

<img src="./image12.webp" alt="Prijungimo schema: normaliai uždara grandinė su rezistoriumi linijos gale (EOL) tarp IOx ir C. NC kontaktas ir rezistorius R1 sujungti nuosekliai." style="width: 100%; height: auto;" />
</figure>

<figure style="margin: 0;">

<img src="./image13.webp" alt="Prijungimo schema: normaliai uždara grandinė su rezistoriumi linijos gale ir tamperio stebėjimu (EOL_T) tarp IOx ir C. Nuo IOx nuosekliai prijungti NC Tamper kontaktas ir rezistorius RT; po jų rezistorius R1 ir kitas NC kontaktas prijungti lygiagrečiai iki C." style="width: 100%; height: auto;" />
</figure>

</div>

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin: 1rem 0;">

<figure style="margin: 0;">

<img src="./image14.webp" alt="Prijungimo schema: normaliai uždara grandinė be rezistoriaus linijos gale (ATZ). Nuo IOx iki C nuosekliai prijungti du jutikliai: pirmojo NC kontaktui lygiagrečiai prijungtas R1, antrojo NC kontaktui – R2." style="width: 100%; height: auto;" />
</figure>

<figure style="margin: 0;">

<img src="./image15.webp" alt="Prijungimo schema: normaliai uždara grandinė su rezistoriumi linijos gale ir tamperio stebėjimu (ATZ_T). Tarp IOx ir C nuosekliai sujungtos dvi jutiklių grandinės. 1 jutiklio gnybtuose NC tamperio kontaktas ir RT sujungti nuosekliai, po jų – NC kontaktas, lygiagrečiai sujungtas su R1. 2 jutiklio gnybtuose nuosekliai prijungtas NC tamperio kontaktas, po jo – NC kontaktas, lygiagrečiai sujungtas su R2." style="width: 100%; height: auto;" />
</figure>

</div>

| <img alt="Prijungimo schema: normaliai uždara grandinė su rezistoriumi linijos gale ir tamperio stebėjimu (3EOL). Nuo IOx iki C nuosekliai eina Tamper NC kontaktas, RT, aliarmo grandinė ir uždengimo aptikimo (anti-masking) grandinė. Aliarmo NC kontaktui lygiagrečiai prijungtas R1, uždengimo aptikimo NC kontaktui – R2." src="./image16.webp" style="width:3.1466732283464567in;height:1.690003280839895in" /> |  |
|----|----|

### Dūmų jutiklių jungimas

Prie „FLEXi“ SP3 galima prijungti iki 5 dvilaidžių gaisro daviklių.

Dvilaidžių dūmų jutiklių prijungimo schemos.

Dvilaidžių dūmų jutiklių prijungimo schema prie PGM (LED) išėjimo. Kai yra naudojama ši jungimo schema, reikia **Gaisro kilpa naudoja LED išėjimą** lauką pažymėti varnele (žr. 5.2 „Langas „Sistemos parinktys““).

<img alt="Prijungimo schema: SP3 prie dvilaidžių dūmų jutiklių. AUX+ į pirmojo jutiklio viršutinį IN, LED į apatinį IN; abiejų linijų OUT sujungti su kito jutiklio IN. Paskutinio jutiklio OUT linijas jungia 2.2kΩ galinis linijos rezistorius (EOL)." src="./image17.webp" style="width:4.600009842519685in;height:1.2900021872265968in" />

Dvilaidžių dūmų jutiklių su reliniu moduliu **SM1** prijungimo schemos. Norint prie pasirinkto įėjimo prijungti dūmų jutiklio grandinę reikia įėjimui (IOx) nustatyti „Gaisro“ zonos funkciją (žr. 5.7 „Langas „Zonų įėjimai“). Jungiant dūmų jutiklio grandinę prie pasirinkto PGM išėjimo (IO10), išėjimui turi būti nustatyta funkcija „**Gaisro jutiklių atstatymas**“ (žr. 5.8 „Langas „PGM išėjimai““). Relė (K1) naudojama nutrūkusio laido ir nuimto gaisro detektoriaus aptikimui.

<img alt="Prijungimo schema: SP3 prie SM1, dvilaidžių dūmų jutiklių ir relės K1. AUX+ į SM1 +12V ir pirmojo jutiklio viršutinį IN; IO10 į SM1 -12V ir vieną K1 ritės galą; SM1 R į apatinį IN. Jutiklių OUT linijos tęsiasi į kito IN; paskutinio viršutinis OUT į kitą K1 ritės galą. IOx į SM1 C; SM1 NC per K1 kontaktą ir galinį linijos rezistorių R1 į SP3 C. SM1 NO nenaudojamas." src="./image18.webp" style="width:5.796678696412949in;height:2.213337707786527in" />

Arba

<img alt="Prijungimo schema: alternatyvus SP3 jungimas su SM1 ir dvilaidžiais dūmų jutikliais. AUX+ jungiamas prie SM1 +12V ir jutiklio + IN; IO10 – prie SM1 -12V ir relės K1 ritės; SM1 R – prie jutiklio - IN. Jutiklių IN ir OUT gnybtai tęsia grandinę; paskutinio jutiklio + OUT jungiamas prie K1. Kontrolės grandinė: IOx jungiamas prie SM1 C; galinės linijos rezistorius R1 yra tarp SM1 C ir NO; SP3 C per K1 kontaktą jungiamas prie SM1 NO." src="./image19.webp" style="width:5.796678696412949in;height:1.9700043744531934in" />

Keturlaidžių dūmų jutiklių prijungimo schema.

Norint prie pasirinkto įėjimo prijungti dūmų jutiklio grandinę reikia įėjimui (IOx) nustatyti „Gaisro“ zonos funkciją (žr. 5.7 „Langas „Zonų įėjimai“). Jungiant keturlaidžio dūmų jutiklio grandinę prie pasirinkto PGM išėjimo (IO10), išėjimui turi būti nustatyta funkcija „**Gaisro jutiklių atstatymas**“ (žr. 5.8 „Langas „PGM išėjimai““). Relė (K1) naudojama nutrūkusio laido ir nuimto gaisro detektoriaus aptikimui.

<img alt="Prijungimo schema: keturlaidžiai dūmų jutikliai ir relė K1. SP3 AUX+, IOx, C ir IO10 iš viršaus į apačią jungiami prie pirmojo jutiklio +, viršutinio kontakto, apatinio kontakto ir - IN gnybtų. Kiekvienas iš keturių OUT gnybtų jungiamas prie atitinkamo kito jutiklio IN gnybto. Po paskutinio jutiklio K1 kontaktas ir galinės linijos rezistorius R1 nuosekliai jungiami tarp IOx ir C linijų. Relės K1 ritė jungiama tarp AUX+ ir IO10 linijų." src="./image20.webp" style="width:5.47667760279965in;height:1.450003280839895in" />

### Sirenos prijungimo schema

<img alt="Prijungimo schema: SP3 prie sirenos. BELL + į sirenos raudoną laidą, BELL - į juodą laidą." src="./image21.webp" style="width:3.40000656167979in;height:1.2166688538932633in" />

<img alt="Prijungimo schema: SP3 ir lauko sirena MR100. BELL + (+12V) jungiamas prie Vdd; BELL - – prie S ir L; AUX - – prie GND; C ir IO9 – prie dviejų SAB gnybtų. Trumpikliai pavaizduoti ties PL+, PS+, L-, S-, S1 ir 4; kitos padėtys pažymėtos PL-, PS-, L+, S+, S2, 1 ir 16. JPS1 ON: R_SAB = 0 Ω; JPS1 OFF: R_SAB = 2,2 kΩ." src="./image22.webp" style="width:5.016676509186352in;height:1.89667104111986in" />

Lauko sirenos MR100 prijungimas ir nustatymai pavaizduoti schemoje. Jei apsaugos centralėje bus naudojamas kitas sirenos tamperio (SAB gnybtai) grandinės EOL stebėjimo būdas (gamyklinis nustatymas EOL 2,2 kΩ), tai reikia trumpikliu užtrumpinti kontaktus JPS1 ir nuosekliai į tamperio grandinę įjungti reikiamo nominalo rezistorių. IO9 įėjimui gamykliškai yra nustatytas **24 valandų** zonos tipas.

### Klaviatūrų, RFID skaitytuvų (Wiegand 26/34) prijungimo schemos

Prie klaviatūros magistralės galima prijungti iki 8 įrenginių. Programoje TrikdisConfig reikia nurodyti prijungiamos klaviatūros tipą (žr. 5.5 „Langas „Moduliai““). Centralė automatiškai atpažins ir užregistruos prijungtus įrenginius.

Kaip valdyti apsaugos sistemą Protegus arba Paradox klaviatūra, programuoti vartotojų kodus, naudoti Bypass, iButton/RFID, skambučius, SMS ir PGM išėjimus, aprašyta [„FLEXi“ SP3 vartotojo instrukcijoje su Protegus ir Paradox klaviatūromis](paradox-user-guide/index.md).

<img alt="Dvi prijungimo schemos: SP3 prie klaviatūrų. Kairėje AUX+ (+12V) į RED, AUX- į BLK, GRN į GRN, YEL į YEL; klaviatūros ZONE per kontaktą jungiamas su AUX-. Tinka SK-LED TouchPad, SK-LCD TouchPad, SK LCD Button, SK LED Button, Paradox K636, K10H(V), K32 LED, K32+ LED, K32LCD+, K35, TM50 ir TM70. Dešinėje AUX+ (+12V) į POS, AUX- į NEG, GRN į DATA, YEL į CLOCK; tinka Crow CR16 ir Crow CR-LCD." src="./image23.webp" style="width:7.086805555555555in;height:1.875in" />

<img alt="Prijungimo schema: SP3 prie klaviatūros ir įėjimo RFID skaitytuvo su klaviatūra (Wiegand 26/34). Klaviatūra: AUX+ (+12V) į RED, AUX- į BLK, GRN į GRN, YEL į YEL. Skaitytuvas: AUX+ į R – raudoną laidą (+U), AUX- į B – juodą laidą (GND), IO1 į G – žalią laidą (D0), IO2 į W – baltą laidą (D1). Klaviatūros modeliai: SK-LED TouchPad, SK-LCD TouchPad, SK LCD Button, SK LED Button, Paradox K636, K10H(V), K32 LED, K32+ LED, K32LCD+, K35, TM50 ir TM70." src="./image24.webp" style="width:4.430008748906387in;height:3.7400076552930885in" />

<img alt="Prijungimo schema: SP3 prie Crow CR16 arba Crow CR-LCD klaviatūros ir įėjimo RFID skaitytuvo su klaviatūra (Wiegand 26/34). Klaviatūra: AUX+ (+12V) į POS, AUX- į NEG, GRN į DATA, YEL į CLOCK. Skaitytuvas: AUX+ į R – raudoną laidą (+U), AUX- į B – juodą laidą (GND), IO1 į G – žalią laidą (D0), IO2 į W – baltą laidą (D1)." src="./image25.webp" style="width:4.416675415573053in;height:3.136673228346457in" />

Prie centralės galima prijungti iki 2 RFID skaitytuvų. Klaviatūros prie centralės nesijungia, kai yra prijungti 2 RFID skaitytuvai.

<img alt="Prijungimo schema: SP3 prie įėjimo RFID skaitytuvo su klaviatūra (Wiegand 26/34). AUX+ (+12V) į R – raudoną laidą (+U), AUX- į B – juodą laidą (GND), GRN į G – žalią laidą (D0), YEL į W – baltą laidą (D1)." src="./image26.webp" style="width:4.410008748906387in;height:1.7633366141732283in" />

<img alt="Prijungimo schema: SP3 prie įėjimo ir išėjimo RFID skaitytuvų su klaviatūra (Wiegand 26/34). Abiem skaitytuvams AUX+ (+12V) į R – raudoną laidą (+U), AUX- į B – juodą laidą (GND). Įėjimo skaitytuvui GRN į G – žalią laidą (D0), YEL į W – baltą laidą (D1). Išėjimo skaitytuvui IO1 į G – žalią laidą (D0), IO2 į W – baltą laidą (D1)." src="./image27.webp" style="width:4.410008748906387in;height:3.22000656167979in" />

### TM17, CZ-Dallas skaitytuvų prijungimo schemos

**CZ-Dallas iButton raktų skaitytuvas** prie „FLEXi” SP3 jungiamas per „*1 Wire“* magistralę. Magistralės laidų ilgis gali būti iki 30 m:

<img alt="Prijungimo schema: SP3 centralė prie CZ-Dallas skaitytuvo. AUX+ per atskirus 1k rezistorius jungiamas rudu laidu prie RED LED+ ir žaliu laidu prie GREEN LED+; SP3 LED gnybtas taip pat jungiamas prie žalio laido. C jungiamas geltonu laidu prie LED- ir pilku laidu prie skaitytuvo; 1 W jungiamas baltu laidu prie skaitytuvo. LED išėjimo tipas – Sistemos būsena: įjungus apsaugą skaitytuvas šviečia raudonai, išjungus – geltonai." src="./image28.webp" style="width:5.270010936132984in;height:2.7000054680664918in" />

**TM17** skaitytuvas prie „FLEXi” SP3 jungiamas per *RS485* duomenų magistralę. *RS485* duomenų magistralės laidų ilgis gali būti iki 100 m.

<img alt="Prijungimo schema: SP3 centralė prie TM17 skaitytuvo. AUX+ (+12V) jungiamas raudonu laidu, AUX- – mėlynu laidu, 485 A – juodu laidu, 485 B – baltu laidu prie atitinkamų TM17 jungčių." src="./image29.webp" style="width:4.140008748906387in;height:2.043337707786527in" />

### Temperatūros jutiklio prijungimo schema

**Temperatūros jutikliai** jungiami pagal pateiktą schemą. Prie apsaugos centralės „FLEXi" SP3 galima prijungti Maxim®/Dallas® DS18S20, DS18B20 temperatūros jutiklius (iki 8 vnt.) arba temperatūros ir drėgmės jutiklį AM2301 (1 vnt.).

Jungiant temperatūros jutiklį laidu, ilgesniu nei 0,5 m, rekomenduojame naudoti **vytos poros kabelį (UTP4x2x0,5 arba STP4x2x0,5)**.

Plokštės gnybtas +5V skirtas prie „1-Wire" magistralės prijungtiems įrenginiams maitinti 5 V nuolatine įtampa. Leistina išėjimo srovė iki 0,2 A. Išėjimas apsaugotas nuo perkrovos. Viršijus leistiną srovę, maitinimas automatiškai atjungiamas. Prijungtus įrenginius centralė automatiškai atpažįsta ir registruoja.

<div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; margin: 1rem 0;">
  <figure style="margin: 0;">
    <img src="./image30.webp" alt="Prijungimo schema: SP3 centralė prie temperatūros jutiklio DS18B20. +5V jungiamas raudonu laidu prie +Vdd, 1 W – geltonu laidu prie DQ, C – juodu laidu prie GND." style="width: 100%; height: auto;" />
  </figure>
  <figure style="margin: 0;">
    <img src="./image31.webp" alt="Prijungimo schema: SP3 centralė prie temperatūros ir drėgmės jutiklio AM2301. +5V jungiamas raudonu laidu prie +Vdd, 1 W – geltonu laidu prie DQ, C – juodu laidu prie GND." style="width: 100%; height: auto;" />
  </figure>
</div>

### Relės, LED indikatoriaus prijungimo schemos

Nuotoliniu būdu su relės kontaktais galima valdyti (įjungti/išjungti) įvairius elektrinius prietaisus. Centralės universaliam įėjimo/išėjimo (I/O) gnybtui turi būti nustatytas išėjimo (OUT) veikimo režimas ir priskirtas veikimo tipas „Nuotolinis valdymas“.

<img alt="Dvi prijungimo schemos. Kairėje SP3 centralė prie relės: AUX+ ir IOx jungiami prie relės ritės; relės kontaktai pažymėti NC, C ir NO. Dešinėje SP3 centralė prie LED: AUX+ jungiamas per 2k2 rezistorių ir LED prie IOx." src="./image32.webp" style="width:4.10334208223972in;height:0.89333552055993in" />

### „Ethernet“ komunikatoriaus E485 prijungimo schema

Modulis *E485* leidžia centralei siųsti ir priimti valdymo komandas per laidinį interneto ryšį. Prie centralės prijungus modulį *E485*, pranešimai į CSP ir į *Protegus2* mobiliąją programą siunčiami laidiniais interneto tinklais, o mobilusis internetas nenaudojamas. Jei nutrūksta ryšys per laidinį internetą, pranešimai į CSP perduodami per mobilųjį internetą. Atsikūrus laidinio interneto ryšiui, centralė automatiškai išjungia pranešimų siuntimą per mobilųjį internetą ir vėl pradeda komunikuoti su CSP ir *Protegus2* mobiliąja programa per *E485*, t.y. per laidinį internetą.

<img alt="Prijungimo schema: SP3 centralė prie E485 komunikatoriaus. AUX+ (+12V) į + DC, AUX- į - DC, 485 A į A 485, 485 B į B 485. E485 prijungiamas LAN kabelis; RS485 jungties ilgis iki 100m." src="./image33.webp" style="width:3.3233398950131234in;height:1.5833366141732284in" />

Skyriuje p.5.3 „Langas „Pranešimai į ST pultą““ pasirenkamas ryšio prioritetas (SIM, WiFi, LAN (E485)). „FLEXi” SP3 konfigūravimas su „Ethernet“ moduliu E485 aprašytas p. 5.5. „Langas „Moduliai“.

Prijungus modulį E485 prie centralės ir jei mobilusis ryšys nenaudojamas, centralėje SIM kortelė nebūtina.

### RF-SH prijungimo schema

Centralės *„FLEXi“ SP3* veikimo programą reikia pakeisti į 0 revizijos programą SP3_xxx0_0101.fw (veikimo programos versija 1.01 arba aukštesnė). Prijungus bevielių jutiklių imtuvą *RF-SH*, centralė *„FLEXi“ SP3* gali dirbti su firmos „Crow“ bevieliais jutikliais (iki 32vnt.), bevielėmis sirenomis (iki 16 vnt.), valdymo pulteliais (iki 42 vnt.), bevielėmis klaviatūromis (iki 8vnt.).

<img alt="Prijungimo schema: SP3 centralė prie RF-SH. AUX+ (+12 V) į +DC, AUX- į -DC, 485 A į A 485, 485 B į B 485." src="./image34.webp" style="width:2.533338801399825in;height:1.21333552055993in" />

### RTX3 prijungimo schema

Centralės *„FLEXi“ SP3* veikimo programą reikia pakeisti į 1 revizijos programą SP3_xxx1_0112.fw (veikimo programos versija 1.12 arba aukštesnė). Prijungus bevielių jutiklių imtuvą *RTX3*, centralė *„FLEXi“ SP3* gali dirbti su firmos Paradox bevieliais jutikliais (magnetiniais kontaktais, PIR jutikliais, stiklo dūžio jutikliais(G550), dūmų jutikliais (SD360), nuotolinio valdymo pulteliais (REM2, REM25), sirenomis (SR230, SR250), klaviatūromis (K37), PGM ir zonos išplėtimo moduliu (2WPGM), kartotuvu (RPT1)).

RTX3 veikimo programos, prijungimo ir Paradox bevielių įrenginių registravimo arba šalinimo nurodymai pateikti instrukcijoje [Paradox belaidžiai įrenginiai su „FLEXi“ SP3 (RTX3)](paradox-rtx3/index.md).

<img alt="Prijungimo schema: SP3 ir RTX3. SP3 AUX+ (+12V) jungiamas prie RTX3 RED, AUX- – prie BLK, GRN – prie GRN, YEL – prie YEL." src="./image35.webp" style="width:2.2233377077865266in;height:1.20333552055993in" />

### RF-HW prijungimo schema

Centralės *„FLEXi“ SP3* veikimo programą reikia pakeisti į 2 revizijos programą SP3_xxx2_0114.fw (veikimo programos versija 1.14 arba aukštesnė). Prijungus bevielių jutiklių imtuvą *RF-HW*, centralė *„FLEXi“ SP3* gali dirbti su firmos „Honeywell“ bevieliais jutikliais, sirenomis, valdymo pulteliais.

<img alt="Prijungimo schema: SP3 ir RF-HW. SP3 AUX+ (+12 V) jungiamas prie RF-HW +DC, AUX- – prie -DC, 485 A – prie A 485, 485 B – prie B 485." src="./image36.webp" style="width:2.6100054680664915in;height:1.21333552055993in" />

### RF-S8 prijungimo schema

Centralės *„FLEXi“ SP3* veikimo programą reikia pakeisti į 4 revizijos programą SP3_xxx4_0122.fw (veikimo programos versija 1.22 arba aukštesnė). Prijungus bevielių jutiklių imtuvą *RF-S8*, centralė *„FLEXi“ SP3* gali dirbti su „S8“ bevieliais jutikliais, sirenomis, valdymo pulteliais.

<img alt="Prijungimo schema: SP3 ir RF-S8. SP3 AUX+ (+12 V) jungiamas prie RF-S8 +DC, AUX- – prie -DC, 485 A – prie A 485, 485 B – prie B 485." src="./image37.webp" style="width:2.6100054680664915in;height:1.23333552055993in" />

### RF-LORA prijungimo schema

Centralės *„FLEXi“ SP3* veikimo programą reikia pakeisti į 4 revizijos programą SP3_xxx4_0121.fw (veikimo programos versija 1.21 arba aukštesnė). Prijungus bevielių jutiklių imtuvą *RF-LORA*, centralė *„FLEXi“ SP3* gali dirbti su firmos „Maximum“ bevieliais jutikliais (iki 32vnt.), sirenomis (iki 16 vnt.), valdymo pulteliais (iki 32 vnt.). / *„FLEXi” SP3* konfigūravimas su plėtimo moduliais aprašytas p. 5.5. „Langas „Moduliai“.

<img alt="Prijungimo schema: SP3 ir RF-LORA. SP3 AUX+ (+12 V) jungiamas prie RF-LORA +DC, AUX- – prie -DC, 485 A – prie A 485, 485 B – prie B 485." src="./image38.webp" style="width:2.853338801399825in;height:1.2266688538932633in" />

### LORA serijos išplėtimo modulių prijungimo schema

<img alt="Prijungimo schema: SP3 AUX+ (+12 V), AUX-, 485 A ir 485 B atitinkamai jungiami prie RF-LORA +DC, -DC, A 485 ir B 485. RF-LORA bevieliu ryšiu iki 5000 m atstumu veikia su iO-LORA, iO-8-LORA, PB-LORA ir REL-LORA. REL-LORA L ir N jungiami prie 100-230V AC; iO-8-LORA +DC ir -DC – prie 12-26V maitinimo šaltinio. PB-LORA pavaizduotas be laidų. iO-LORA +DC ir -DC jungiami prie 12V DC. Jo D0, D1, -DC ir +DC atitinkamai jungiami prie Wiegand 26/34 įėjimo skaitytuvo G, W, B ir R laidų. Jo 1-Wire jungiamas prie CZ-Dallas skaitytuvo balto laido; COM – prie pilko laido, o per geltoną laidą – prie LED-. 1-Wire jungties ilgis – iki 30 m. iO-LORA C jungiamas prie +DC; NO per 1k rezistorių ir rudą laidą jungiamas prie RED LED+, o NC per 1k rezistorių ir žalią laidą – prie Green LED+. Išėjimui xOUT priskiriamas tipas „Sistemos būsena“: įjungus apsaugos sistemą skaitytuvas šviečia raudonai, išjungus – žaliai." src="./image39.webp" style="width:7.086805555555555in;height:5.420138888888889in" />

### iO serijos išplėtimo modulių prijungimo schemos

Jei reikia, kad apsaugos centralė „FLEXi” SP3 turėtų daugiau įėjimų IN arba išėjimų OUT, prijunkite laidinį arba bevielį TRIKDIS iO serijos įėjimų ir išėjimų plėtiklį. „FLEXi” SP3 konfigūravimas su plėtimo moduliais aprašytas p. 5.5. „Langas „Moduliai“.

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin: 1rem 0; max-width: 66%;">

<figure style="margin: 0;">

<img src="./image40.webp" alt="Prijungimo schema: SP3 centralė prie iO-8 išplėtimo modulio. AUX+ (+12 V) į +DC, AUX- į -DC, 485 A į A, 485 B į B." style="width: 100%; height: auto;" />
</figure>

<figure style="margin: 0;">

<img src="./image41.webp" alt="Prijungimo schema: SP3 centralė prie iO-WL išplėtimo modulio. AUX+ (+12 V) į +DC, AUX- į -DC, 485 A į A 485, 485 B į B 485." style="width: 100%; height: auto;" />
</figure>

</div>

<img alt="Prijungimo schema: SP3 BAT+ ir BAT- jungiami prie 12V akumuliatoriaus. SP3 AUX+ ir AUX- raudonu ir mėlynu laidais jungiami prie laidinių iO-MOD ir iO +DC ir -DC; 485 A ir 485 B juodu ir baltu laidais jungiami prie jų A RS485 ir B RS485. Abu pavaizduoti iO-MOD moduliai bevieliu ryšiu, iki 300 m atstumu, jungiasi su iO-WL. Viršutinis iO-WL ir iO naudoja bendrą 12-28V maitinimo šaltinį, prijungtą prie +DC ir -DC; jų A RS485 ir B RS485 jungiami RS485 linija, kurios ilgis – iki 300 m. Viršutinio iO +5V, 1-Wire ir COM jungiami prie temperatūros jutiklio DS18B20 arba DS18S20 Vdd+, DQ ir GND. Apatinis iO-WL turi 12-28V maitinimo šaltinį. Jo 1-Wire jungiamas prie CZ-Dallas skaitytuvo balto laido; COM – prie pilko laido, o per geltoną laidą – prie LED-. 1-Wire jungties ilgis – iki 30 m. Apatinio iO-WL C jungiamas prie +DC; NO per 1k rezistorių ir rudą laidą jungiamas prie RED LED+, o NC per 1k rezistorių ir žalią laidą – prie Green LED+. Išėjimui xOUT priskiriamas tipas „Sistemos būsena“: įjungus apsaugos sistemą skaitytuvas šviečia raudonai, išjungus – žaliai. Schemoje nurodyta iki 8 sistemos išplėtėjų ir iki 4 iO-MOD subsistemų." src="./image42.webp" style="width:7.086805555555555in;height:4.564583333333333in" />

### Radijo siųstuvo T16 prijungimo schema

Radijo siųstuvas *T16* naudojamas apsaugos centralių įvykių pranešimams perduoti per “Trikdis” radijo tinklus. / Siųstuvas gali siųsti savus įvykių pranešimus ir įvykių pranešimus, gautus iš apsaugos centralių į CSP (centralizuotą stebėjimo pultą) su galimybe iš CSP nukreipti galutiniam vartotojui.

<img alt="Prijungimo schema: SP3 centralė prie T16 radijo siųstuvo. AUX+ (+12 V) į +DC, AUX- į -DC, 485 A į A 485, 485 B į B 485." src="./image43.webp" style="width:2.220004374453193in;height:1.2400021872265967in" />

### SF485 modulio prijungimo schema

*SF485* veikia kaip rezervinis ryšio kanalas, skirtas apsaugos centralės įvykiams perduoti į CSP (centralizuoto stebėjimo pultą) arba į *Protegus2* mobiliąją programėlę per SigFox tinklą, kai nepavyksta įvykių perduoti pagrindiniu ryšio kanalu. Pranešimai perduodami „Contact ID“ formatu.

<img alt="Prijungimo schema: SP3 centralė prie SF485 modulio. Maitinimas (+12 V): AUX+ prie +DC, AUX- prie -DC. RS485: 485 A prie A 485, 485 B prie B 485." src="./image44.webp" style="width:2.2100043744531934in;height:1.24333552055993in" />

### Įtampos matavimas su „FLEXi“ SP3

Su *„FLEXI” SP3* galima atlikti nuolatinės įtampos matavimą. Matuojama įtampa nuo 0 V iki 30 V (viršijus 30 V apsaugos centralė *„FLEXI” SP3* bus sugadinta). Prie “IN1” ir “C” gnybtų reikia prijungti matuojamą įtampą. “IN1” - teigiamas gnybtas. “C” – neigiamas gnybtas.

<img alt="Prijungimo schema: įrenginys, kurio įtampa matuojama, prie SP3 centralės. Įrenginio +U prie SP3 IN1, -U prie SP3 C; viršutinis laidas pažymėtas +." src="./image45.webp" style="width:3.41000656167979in;height:0.9100021872265966in" />

Prijunkite „FLEXI” SP3 prie kompiuterio su USB Mini-B kabeliu (SP3_8xx plokštėms – USB Type-C). Paleiskite programą TrikdisConfig. Programa automatiškai atpažins prijungtą gaminį ir atidarys „FLEXI” SP3 konfigūravimo langą. „**Jutiklių**“ lange nurodykite „**IN1 įtampą**“ ir taip pat nurodykite įtampos dydį, kurį viršijus (sumažėjus) bus formuojamas pranešimas.

- **Maks.** – didžiausia ribinė įtampos reikšmė, kurią viršijus, bus formuojamas pranešimas apie įvykį. Kad būtų formuojamas pranešimas, turi būti uždėta varnelė „**Maks**“ stulpelyje. **Įtampos reikšmė nurodoma voltais**.

- **Min.** – mažiausia ribinė įtampos reikšmė, žemiau kurios nukritus, bus formuojamas pranešimas apie įvykį. Kad būtų formuojamas pranešimas, turi būti uždėta varnelė „**Min**“ stulpelyje. **Įtampos reikšmė nurodoma voltais**.

<img alt="TrikdisConfig langas „Jutikliai“. Pažymėtoje 1 eilutėje „Įrenginys“ yra „IN1 įtampa“, „Jutiklio pavadinimas“ – „Sensor 1“, „Maks.“ – 15, „Min.“ – 6, abu „Maks.“ ir „Min.“ žymimieji langeliai pažymėti, „Uždelsimas“ – 0." src="./image46.webp" style="width:7.086614173228346in;height:2.094488188976378in" />

PGM išėjimas gali būti valdomas, kai matuojama įtampa viršija nustatytą reikšmę arba yra žemesnė už nustatytą reikšmę. TrikdisConfig programoje reikia pasirinkti „**PGM**“ išėjimą ir nustatyti jam „**Nuotolinis valdymas**“ veikimo režimą.

<img alt="TrikdisConfig langas „PGM išėjimai“, skirtukas „Išėjimai“. Pažymėto PGM Nr. 3 pavadinimas „PGM 3“, išėjimas „SP3 10 I/O“, išėjimo aprašymas „Nuotolinis valdymas“, impulso trukmė – 20 s." src="./image47.webp" style="width:7.086614173228346in;height:1.9173228346456692in" />

Pereikite prie skirtuko „**Nustatyti veikimą**“.

<img alt="TrikdisConfig langas PGM išėjimai, skirtukas Nustatyti veikimą. Pirmoji eilutė įgalinta: PGM3 - SP3 10 I/O, veiksmas Įj. PGM, impulso trukmė 0, faktorius Jutiklio reikšmė, faktoriaus Nr. S1, pradėti kai Aukštesnė nei, nustatyta reikšmė 13." src="./image48.webp" style="width:7.086614173228346in;height:1.9330708661417322in" />

- **Įgalinti** – pažymėkite lauką varnele, kad PGM veiktų.

- **PGM Nr.** – nurodykite PGM išėjimo numerį, kurį valdys įėjimas „IN1“.

- **Veiksmas -** nustatykite PGM veikimo režimą:

- **Išj. PGM** – PGM išėjimo būsena - „Išjungta“.

- **Įj. PGM** – PGM išėjimo būsena - „Įjungta“.

- **Impulsu Išjungti** – pradinė PGM išėjimo būsena - „Įjungta“. Po komandos PGM būsena „**Impulso trukmės**“ metu taps „Išjungta“, o vėliau automatiškai grįžta į pradinę „Įjungta“ būseną**.**

- **Impulsu Įjungti** – pradinė PGM išėjimo būsena - „Išjungta“. Po komandos PGM būsena „**Impulso trukmės**“ metu taps „Įjungta“, o vėliau automatiškai grįžta į pradinę „Išjungta“ būseną**.**

- **Impulso trukmė, s** – galima nustatyti pageidaujamą nuo 0 iki 9999 sekundžių impulso trukmę.

- **Faktorius** – pasirinkite „**Jutiklio reikšmė**“.

- **Faktoriaus Nr.** – priskirkite įtampos matavimo įėjimą „**S1**“.

- **Pradėti, kai** – nustatykite papildomą PGM išėjimo valdymo sąlygą.

- **Nustatyta reikšmė** – nurodykite įtampos reikšmę (V), pagal kurią centralė valdys PGM išėjimą.

### Apsaugos centralės paleidimas veikti

Norint centralę paleisti veikti, reikia įjungti jos maitinimo šaltinį. Centralės plokštės šviesiniai diodai turi veikti taip:

- Diodas „**PWR**“ turi mirksėti žaliai – indikuoja, kad pakankama maitinimo įtampa;

- Diodas „**NET**“ turi šviesti žaliai ir periodiškai ne mažiau nei 3 kartus sužybsėti geltonai – žalia spalva indikuoja, kad SIM kortelė sėkmingai priregistruota prie mobiliojo ryšio tinklo, o geltonų žybsnių skaičius reiškia mobiliojo signalo lygį.

!!! note
    Pakankamas mobiliojo ryšio signalo lygis - 3 (trys „**NET**” indikatoriaus geltoni žybsniai). / Jei suskaičiuojate mažiau geltonų „**NET**” diodo žybsnių, tai mobiliojo ryšio signalo lygis nepakankamas. Rekomenduojame arba pasirinkti kitą centralės įrengimo vietą, arba pakeisti antenos vietą, arba naudoti jautresnę mobiliojo ryšio anteną. / Jei centralės šviesinė indikacija kitokia, kad nustatytumėte, kas nutikę, žiūrėkite skyrių 1.4 „Šviesinė veikimo indikacija”. / Jei „FLEXi” SP3 indikacija visai nešviečia, patikrinkite maitinimo šaltinį ir laidinius sujungimus.

## Nuotolinis valdymas

### *„FLEXi” SP3* priskyrimas prie vartotojo *Protegus2* paskyros

Su Protegus2 vartotojai galės valdyti apsaugos sistemą nuotoliniu būdu. Jie taip pat matys sistemos būseną ir gaus sistemos įvykių pranešimus.

1.  Jei dar nesate susikūręs asmeninės paskyros Protegus debesijoje, atsisiųskite Protegus2 aplikaciją arba atverkite naršyklėje [www.protegus.app](https://www.protegus.app) ir susikurkite asmeninę paskyrą.

    <div style="margin: 20px 0; text-align: center;">

    <a href="https://play.google.com/store/apps/details?id=lt.apps.protegus2" target="_blank" style="display: inline-block; margin-right: 10px;"> <img src="./protegus-android.webp" alt="Get it on Google Play" style="height:50px;"> </a> <a href="https://www.protegus.app" target="_blank" style="display: inline-block; margin-right: 10px;"> <img src="./protegus-web.webp" alt="Open Web App" style="height:50px;"> </a> <a href="https://apps.apple.com/us/app/protegus-2/id1555450252" target="_blank" style="display: inline-block;"> <img src="./protegus-ios.webp" alt="Download on the App Store" style="height:50px;"> </a>

    </div>

2.  Spustelkite elektroniniu paštu gautą nuorodą, kad patvirtintumėte paskyros sukūrimą. Telefone paleiskite Protegus2 aplikaciją ir savo vartotojo vardu ir slaptažodžiu prie jos prisijunkite.

!!! warning "Svarbu"
    Pridėjimo prie Protegus2 metu „FLEXi” SP3 turi būti:

    1.  Įstatyta aktyvuota SIM kortelė su įvestu PIN arba išjungtu PIN kodo
        reikalavimu arba prijungtas prie WiFi tinklo;

    2.  Įjungta paslauga „Protegus servisas“. Žr.5.4 „Vartotojai
        ir pranešimai" skiltyje **Protegus**;

    3.  Įjungtas maitinimas („**PWR**" LED mirksi žaliai);

    4.  Prisiregistravęs prie tinklo („**NET**" LED nuolat šviečia žaliai, kai
        prisiregistravęs prie mobiliojo ryšio tinklo; ir/arba „**MOD**" LED nuolat šviečia
        žaliai, kai prisijungęs prie WiFi tinklo ).

3.  Paspauskite „Pridėti sistemą“ ir įveskite *„FLEXi” SP3* „Unikalus ID“ numerį. Jį rasite ant gaminio ir pakuotės lipduko. Įvedę, paspauskite „Toliau“.

<img alt="Protegus2 ekranas Nuskaityti QR kodą. Galima užpildyti lauką Unikalus ID arba spausti Nuskaityti QR kodą; rodyklės anotacija nurodo įvesti IMEI kodą, rastą ant pakuotės, valdiklio arba programoje TrikdisConfig kaip Unikalų ID. Apačioje yra mygtukas Toliau." src="./image50.webp" style="width:3.0in;height:3.909448818897638in" />

### Sistemos įjungimas/išjungimas su *Protegus2*

1.  Norėdami valdyti sistemą, atverkite *Protegus2*.

2.  *Protegus2* lange paspauskite mygtuką „Išjungta“ (arba „Įjungta“). Atsivėrusiame lange įveskite savo centralės vartotojo kodą.

3.  Jei programa pateikia visai kitą vaizdą ar nevykdo Jūsų komandų, pasirinkite *Nustatymai* -\> *Sistemos konfigūracija* -\> *Sistema nesinchronizuota?* ir spustelkite mygtuką „Sinchronizuoti“.

<img alt="Protegus2 sistemos ekranas su dviem sritimis: „sritis 1“ yra „Įjungta“, „SRITIS 2“ – „Išjungta“. Kiekvienoje srityje yra įjungimo ir išjungimo mygtukai." src="./image51.webp" style="width:2.220472440944882in;height:3.283464566929134in" />

### Konfigūravimas ir valdymas SMS žinutėmis

Apsaugos centralę „FLEXi” SP3 nuotoliniu būdu galima valdyti ir konfigūruoti SMS pranešimais.

SMS pranešimo struktūra: Komanda `[tarpas]` Slaptažodis `[tarpas]` Duomenys

Pirminėje centralės konfigūracijoje SMS slaptažodis yra **123456**. Saugumo sumetimais rekomenduojame jį pakeisti tik jums žinomu slaptažodžiu ir jo nepamiršti!

#### SMS komandų sąrašas

| Komanda | Duomenys | Aprašymas |
|----|----|----|
| INFO |  | Informacijos apie centralę užklausa. Į atsakymą bus įtraukti: objekto pavadinimas, srities būsena, IMEI numeris, mobiliojo ryšio signalo lygis, programinės įrangos versija ir gaminio serijos numeris. Pvz.: INFO 123456 |
| RESET |  | Prietaiso paleidimas veikti iš naujo. Pvz.: RESET 123456 |
| OUTPUTx | ON | Įjungti išėjimą, kur “x” - išėjimo numeris. Pvz.: OUTPUT1 123456 ON |
|  | OFF | Išjungti išėjimą, kur “x” - išėjimo numeris. Pvz.: OUTPUT1 123456 OFF |
|  | PULSE=ttt | Įjungti išėjimą nurodytam laikui - “x” reiškia OUT išėjimo numerį, o “ttt” yra trijų skaitmenų skaičius, reiškiantis impulso trukmę sekundėmis. / Pvz.: OUTPUT1 123456 PULSE=002 |
| PSW | Naujas slaptažodis | Slaptažodžio keitimas. Pvz.: PSW 123456 654123 |
| TIME | YYYY/MM/DD,12:00:00 | Datos ir laiko nustatymas. Pvz.: TIME 123456 2025/05/09,10:02:00 |
| TXTA | Objekto pavadinimas | Objekto pavadinimo įrašymas. Pvz.: TXTA 123456 Namas |
| RDR | PhoneNR#SMStext | SMS pranešimų peradresavimas į nurodytą numerį. Telefono numeris turi būti su “+” ženklu ir šalies kodu. / Pvz.: RDR 123456 +37061234567#peradresuojamas tekstas |
| ASKI |  | Siųsti SMS pranešimą apie įėjimų IN būsenas. Pvz.: ASKI 123456 |
| ASKO |  | Siųsti SMS pranešimą apie OUT išėjimų būsenas. Pvz.: ASKO 123456 |
| ASKA |  | Siųsti SMS pranešimą apie sričių būsenas. Pvz.: ASKA 123456 |
| ASKT |  | Siųsti SMS pranešimą apie visų temperatūros jutiklių reikšmes. / Pvz.: ASKT 123456 |
| DISARM | SYS:x | Išjungti apsaugą, kur „x“ – srities numeris (1-8). Pvz.: DISARM 123456 SYS:1 |
| ARM | SYS:x | Įjungti apsaugą, kur „x“ – srities numeris (1-8). Pvz.: ARM 123456 SYS:1 |
| STAY | SYS:x | Įjungia „x“ sritį Stay režimu, kur „x“ – srities numeris (1-8). / Pvz.: STAY 123456 SYS:1 |
| SLEEP | SYS:x | Įjungia „x“ sritį Sleep režimu, kur „x“ – srities numeris (1-8). / Pvz.: SLEEP 123456 SYS:1 |
| FRS |  | Perkrauna gaisro jutiklio išėjimą, jei išėjimui OUT priskirta funkcija „Gaisro jutiklių atstatymas“. Pvz.: FRS 123456 |
| SETN | PhoneX=PhoneNR#Name#email | Pridėti telefono numerį, vartotojo vardą ir priskirti jį vartotojui „x“. „x“ reiškia telefono numerio eilės numerį sąraše. Telefono numeris turi būti su „+“ ženklu ir šalies kodu. Telefono numeris nuo vartotojo vardo turi būti atskirtas „#“ simboliu. Pvz.: SETN 123456 PHONE5=+37061234567#JONAS#jonas@trikdis.com |
| SETN | PhoneX=DEL | Įrašyto telefono numerio ir vartotojo vardo trynimas. / Pvz.: SETN 123456 PHONE5=DEL |
| UUSD | \*Uusd code# | Siunčia UUSD kodą operatoriui. Pvz.: UUSD 123456 \*245# |
| CONNECT | Protegus=ON | Prisijungti prie Protegus debesijos paslaugos. Pvz.: CONNECT 123456 PROTEGUS=ON |
| CONNECT | Protegus=OFF | Atsijungti nuo Protegus debesijos paslaugos. Pvz.: CONNECT 123456 PROTEGUS=OFF |
| CONNECT | Code=123456 | Protegus debesijos paslaugos kodas. Pvz.: CONNECT 123456 CODE=123456 |
| CONNECT | IP=0.0.0.0:8000 | Nurodomas pagrindinio ryšio kanalo serverio TCP/IP adresas ir prievadas (Port). / Pvz.: CONNECT 123456 IP=0.0.0.0:8000 |
| CONNECT | IP=0 | Jei norima išjungti pagrindinį kanalą. Pvz.: CONNECT 123456 IP=0 |
| CONNECT | ENC=123456 | TRK šifravimo raktas. Pvz.: CONNECT 123456 ENC=123456 |
| CONNECT | APN=Internet | APN vardas. Pvz.: CONNECT 123456 APN=INTERNET |
| CONNECT | USER=user | APN naudotojas. Pvz.: CONNECT 123456 USER=User |
| CONNECT | PSW=password | APN slaptažodis. Pvz.: CONNECT 123456 PSW=Password |

### Valdymas skambučiu

!!! note
    Sistemos administratorius gali valdyti „FLEXi” SP3 telefono skambučiu ir SMS komandomis. / Jei norite leisti sistemą valdyti skambučiu kitiems asmenims, įveskite jų identifikavimo duomenis su programa TrikdisConfig arba SMS komandomis. / **<u>Valdymas skambučiu neveikia su apsaugos centralėmis *SP3_хх7х*. *SP3_12xx* apsaugos centralės neturi balso pranešimo su 1.14 ir naujesne programinės įrangos versija.</u>**

**„FLEXi” SP3 valdymo komandos telefono skambučiu**

Išėjimų OUT ir apsaugos sričių valdymas skambučiu:

1.  Jei vartotojui priskirtas išėjimų OUT valdymas ir išėjimui OUT priskirtas tipas „Nuotolinis valdymas“ (naudojant TrikdisConfig), arba apsaugos sistema „FLEXi” SP3 suskirstyta į vieną arba daugiau sričių: paskambinkite „FLEXi” SP3 SIM kortelės telefono numeriu. „FLEXi” SP3 atsilieps, tada telefono klaviatūra surinkite komandą (žr. lentelę).

#### Telefono skaičių klaviatūra surenkamų valdymo komandų sąrašas

| Klaviatūros klavišai | Funkcija | Aprašymas |
|----|----|----|
| \[1\]\[srities nr\]\[#\] | Pasirinktos apsaugos srities įjungimas | Pvz. (įjungti apsaugos 1 srities saugojimą): 11# |
| \[2\]\[srities nr\]\[#\] | Pasirinktos apsaugos srities išjungimas | Pvz. (išjungti apsaugos 1 srities saugojimą): 21# |
| \[3\]\[išėjimo nr\]\[#\]\[būsenos nr\] | Pasirinkto OUT išėjimo valdymas | Valdo konkretų OUT išėjimą. Būsena: \[0\] – išėjimas nustatomas į padėtį „išjungtas“; \[1\] – išėjimas nustatomas į padėtį „įjungtas“; \[2\] - išėjimas nustatomas į padėtį „išjungtas“ nurodytai impulso trukmei; \[3\] - išėjimas nustatomas į padėtį „įjungtas“ nurodytai impulso trukmei; (impulso trukmė nustatoma programa TrikdisConfig, PGM lentelėje). Pvz. (nustatyti išėjimą 1OUT į padėtį „įjungta“): 31#1 Pvz. (išėjimas 2OUT nustatyti į padėtį „įjungtas“ Impulso trukmei, nurodytai TrikdisConfig „PGM išėjimai“ lentelėje): 32#3 |
| \[4\]\[#\]\[įrašo numeris\]\[#\] | Pradėti parinkto (1-5) garso failo įrašinėjimą skambučiu | Pvz. (įrašyti 1 balso įrašą): 4#1# |
| \[5\] | Perklausyti ką tik įrašytą balso įrašą | Pvz.: 5 |
| \[6\] | Patvirtinti įkalbėtą įrašą, t.y. išsaugoti | Pvz.: 6 |

Garso failo įrašo pradžią ir pabaigą palydi garso signalas. Garso failo įrašo trukmė 15 sek. Garso įrašo perklausos pabaigą palydi garso signalas. Garso įrašo išsaugojimo pabaigą pažymi garso signalas. Tik išgirdus garsinį signalą galima atlikti kitus veiksmus.

## Veikimo parametrų nustatymas <span id="5-veikimo-parametru-nustatymas-su-programa-trikdisconfig"></span>

Daugumą toliau aprašytų parametrų galima keisti programėlėje Protegus arba programoje TrikdisConfig. Ką daro kiekvienas parametras, aprašyta vieną kartą. Kur yra perjungiklis Protegus app | TrikdisConfig, pateikti abiejų įrankių žingsniai, o parametrai vadinami taip, kaip pasirinktame įrankyje. Kas yra tik viename iš jų, pažymėta. Tik su TrikdisConfig galima atkurti gamyklinius nustatymus, atnaujinti programinę įrangą, nustatyti SMS ir skambučių pranešimus vartotojams apie zonų, PGM išėjimų ir sistemos įvykius, keisti įvykių SMS tekstus ir įjungti SMS PING.

=== "Protegus app"

    **Prieš konfigūruojant programėle.** Centralė turi būti prisijungusi prie interneto ir pridėta prie Protegus2 paskyros (žr. [„FLEXi” SP3 priskyrimas prie vartotojo Protegus2 paskyros](#41-flexi-sp3-priskyrimas-prie-vartotojo-protegus2-paskyros)), o jos programinės įrangos versija turi būti 1.12 arba naujesnė. Jei versija senesnė, programėlė praneša, kad ji nepalaikoma, ir mygtuko **Nuskaityti** nerodo. Dar neprisijungusi centralė pirmiausia konfigūruojama per USB su TrikdisConfig. Jei centralę pridedate telefone, o ji dar neprisijungusi prie interneto, programėlė siūlo nustatyti jos WiFi iš telefono tik tada, kai revizija prasideda 1, 2, 3E arba 52. Į programėlės revizijų sąrašus dar neįtrauktos plokštės SP3_8xx (versija SP3_8…, pvz., SP3_8E74), kurios pakeitė SP3_1xx. Šioms plokštėms programėlė nerodo grupių **SIM** ir **WiFi tinklo nustatymai** ir nesiūlo nustatyti WiFi iš telefono, todėl šiuos parametrus nustatykite su TrikdisConfig.

    1. Programėlėje Protegus atidarykite sistemą ir eikite į **Nustatymai → Išplėstiniai nustatymai**. Pirmą kartą programėlė įspėja, kad dėl netinkamų nustatymų sistema gali nustoti veikti; patvirtinkite, kad norite tęsti.
    2. Paspauskite **Nuskaityti**, ir programėlė nuskaitys centralės parametrus. Jei administratoriaus kodas pakeistas iš gamyklinio, programėlė paprašys prieigos kodo.
    3. Pakeiskite parametrus, grįžkite į **Išplėstiniai nustatymai** ir paspauskite **Įrašyti**, kad jie būtų įrašyti į centralę.

    Kiekvieno lango viršuje rodoma, prie kokios centralės prisijungta: **Unikalus ID**, versija (**SP3_1E74** – revizija 1E74), **Serijos nr**, **Boot** ir **Firmware**.

    ![Programėlė Protegus, „Išplėstiniai nustatymai“, „FLEXi“ SP3: centralės kortelėje Unikalus ID, SP3_1E74, serijos numeris 000123, Boot 1.02 ir Firmware 1.23; mygtukai Nuskaityti ir Įrašyti; meniu punktai Sistemos nustatymai, Pranešimai į pultą, Vartotojai ir pranešimai, Plėtikliai, Belaidžiai įrenginiai, Zonos, PGM, Sensoriai, Sistemos įvykiai ir Įvykių žurnalas.](./protegus-app/sp3-menu-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    1.  Iš tinklapio [www.trikdis.com/lt](http://www.trikdis.com/lt)/ į kompiuterį įdiekite konfigūravimo programą TrikdisConfig ([tiesioginė nuoroda](https://drive.google.com/uc?export=download&id=1yXhcBs9oGJ6_qNTElp77_pmi1miGmpQV)).

    2.  Su USB Mini-B kabeliu (SP3_8xx plokštėms – USB Type-C) „FLEXi” SP3 prijunkite prie kompiuterio.

        **Pastaba:** Jei „FLEXi” SP3 bus maitinama ir veiks, o Jūs ją USB kabeliu sujungsite su kompiuteriu, „FLEXi” SP3 nustos atlikti centralės funkcijas ir įsijungs veikti programavimo režimu.

    3.  Paleiskite konfigūravimo programą TrikdisConfig. Programa automatiškai atpažins prijungtą gaminį ir automatiškai atidarys „FLEXi” SP3 konfigūravimo langą.

    4.  Spustelkite programos mygtuką **Skaityti \[F4\]**, kad ji pateiktų esamas „FLEXi” SP3 veikimo parametrų reikšmes. Jei programa pareikalaus, iššokusiame langelyje įveskite *administratoriaus* arba *montuotojo* kodą.

    5.  Pakeiskite nustatymus ir spustelkite **Įrašyti \[F5\]**, kad jie būtų įrašyti į „FLEXi” SP3.

<a id="trikdisconfig-būsenos-juostos-aprašymas"></a>
### TrikdisConfig būsenos juostos aprašymas

Prijungus „FLEXi” SP3, TrikdisConfig būsenų juostoje pateiks prijungto gaminio informaciją.

<img alt="TrikdisConfig būsenos juosta su laukais „IMEI/Unikalus ID“, „Būsena: Pasiruošęs“, „Modulis“, „SN“, „BL: 1.02“, „FW: 1.23“, „Būsena USB“ ir „Teisės: Administratorius“." src="./image52.webp" style="width:7.086614173228346in;height:0.6062992125984252in" />

| **Pavadinimas** | **Aprašymas** |
|----|----|
| IMEI/​Unikalus ID | Gaminio IMEI numeris |
| Būsena | Darbinė būsena |
| Modulis | Gaminio tipas (turi rodyti SP3_xxxx) |
| SN | Gaminio serijinis numeris |
| BL | Paleidyklės versija |
| FW | Gaminio programinės įrangos versija |
| HW | Gaminio aparatinės įrangos versija |
| Būsena | Sujungimo su programa būdas (per USB arba nuotolinis) |
| Teisės | Rodo, kokiomis teisėmis asmuo yra prisijungęs (rodomas po to, kai patvirtintas prieigos kodas) |

Paspaudus mygtuką **Skaityti \[F4\]**, programa nuskaitys ir parodys nustatymus, kurie yra įrašyti „FLEXi” SP3. Su TrikdisConfig, nustatykite reikiamus nustatymus pagal žemiau pateiktus programos langų aprašymus.

### Langas „Sistemos parinktys“

**Pagrindiniai nustatymai**

=== "Protegus app"

    Atidarykite **Sistemos nustatymai → Bendri sistemos nustatymai**.

    <span class="trik-mob-pair">
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Programėlė Protegus, „Sistemos nustatymai → Bendri sistemos nustatymai“, viršus: centralės kortelė; grupė „Pagrindiniai“: Objekto ID nr. 0001, Objekto pavadinimas SP3 security77, Testo periodas 1 diena 0 h, Pradėti testą 13:30, Po nustatymo iš naujo ištrinti įvykius įjungta, Teksto kalba – kirilica, Sustabdyti įvykių pranešimus – 10 tų pačių įvykių per 10 s, Atkurti įvykių siuntimą po 1 min, EOL tipas 2k2+2k2+4k7, Ryšio kanalo testas 1 diena, LED išėjimas skirtas &quot;2Wire&quot; (2 laidų) gaisro jutikliui išjungta, AC gedimo delsimas 300 s." src="./protegus-app/sp3-systemoptions-general-1-phone.webp" /><span class="trik-mob-pair__caption">Pagrindiniai</span></span>
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Programėlė Protegus, „Sistemos nustatymai → Bendri sistemos nustatymai“, apačia: grupė „SIM“: Operatoriaus kodas tuščias, SIM kortelės PIN 1234, APN internet, Prisijungimas, Slaptažodis ir Užrakintas ICCID tušti; grupė „Laiko nustatymai“: mygtukai Nuskaityti laiką ir Nustatyti laiką, Modulio laikas N/A, Laiko juosta +2 h 0 min, Nustatyti laiką pagal – GSM modemas, Vasaros laikas įjungtas." src="./protegus-app/sp3-systemoptions-general-2-phone.webp" /><span class="trik-mob-pair__caption">SIM, Laiko nustatymai</span></span>
    </span>

    **Objekto pavadinimas** programėlėje gali būti iki 19 simbolių, o **AC gedimo delsimas** yra grupėje **Pagrindiniai**. Paspaudus **Nustatyti laiką**, į centralę iš karto įrašomas telefono laikas. Grupė **SIM** rodoma, jei revizija prasideda 1, 2, 52, 4 arba 6, bet ne 10 ar 20. Parametras **Operatoriaus kodas** veikia nuo programinės įrangos versijos 1.21. TrikdisConfig parametrų „Sritys testiniame SMS“ ir „Skambinti“ programėlėje nėra.

=== "TrikdisConfig"

    **Skirtukas „Pagrindiniai”**
    {: .trik-tab-title }

    <img alt="TrikdisConfig langas Sistemos parinktys, skirtukas Pagrindiniai. Matomi Objekto numeris 0001, Testo periodas 1 diena ir 0 val., Pradėti testą 13:30, Pavadinimų kalba Baltų, SIM APN internet, Laiko juosta +2 ir Įtampos dingimo uždelsimas 300 s." src="./image53.webp" style="width:7.086614173228346in;height:4.070866141732283in" />

**Parinkčių grupė „Pagrindiniai“**

- Jei pranešimai bus siunčiami į CSP, įrašykite CSP suteiktą numerį į lauką <span class="trik-term"><span class="trik-term-app"><strong>Objekto ID nr.</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Objekto numeris</strong><span class="trik-term-note">)</span></span></span> (4 simbolių šešioliktainis skaičius, 0-9, A-F. **Nenaudokite FFFE, FFFF objekto numerių.**).

- **Objekto pavadinimas** - bus įrašytas į įvykių SMS pranešimus (iki 20 simbolių programoje TrikdisConfig, iki 19 – programėlėje; galima naudoti raides ir skaičius).

- **Testo periodas** - kai pažymėsite parinktį, bus įjungtas periodinių „Test“ pranešimų siuntimas kas nustatytą periodą, jei **Pradėti testą** lauke nėra pažymėtas ir nurodytas laikas.

- **Pradėti testą** – pažymėkite lauką ir nurodykite laiką, kada turėtų būti išsiųstas testo pranešimas.

- **Sritys testiniame SMS** – nurodykite numerius sričių, kurių esami įjungti saugojimo režimai būtų įrašyti į periodinį test SMS pranešimą. *Tik programoje TrikdisConfig.*

- <span class="trik-term"><span class="trik-term-app"><strong>Po nustatymo iš naujo ištrinti įvykius</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Išvalyti atmintį po paleidimo iš naujo</strong><span class="trik-term-note">)</span></span></span> – jei parinktis įjungta, centralę paleidus veikti iš naujo bus ištrinti visi buferinėje atmintyje užsilikę neišsiųsti įvykių pranešimai.

- <span class="trik-term"><span class="trik-term-app"><strong>Teksto kalba</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Pavadinimų kalba</strong><span class="trik-term-note">)</span></span></span> – nustatykite pageidaujamą kalbą ir SMS pranešimuose bus naudojami specifiniai tos kalbos simboliai.

- <span class="trik-term"><span class="trik-term-app"><strong>Sustabdyti įvykių pranešimus</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Sustabdyti pranešimų siuntimą kai …</strong><span class="trik-term-note">)</span></span></span> – nustatykite, kiek vienodų įvykių per kiek sekundžių turi pasikartoti, kad pranešimų apie juos siuntimas būtų sustabdytas.

- <span class="trik-term"><span class="trik-term-app"><strong>Atkurti įvykių siuntimą</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Atkurti pranešimų siuntimą po</strong><span class="trik-term-note">)</span></span></span> – nustatykite laiką, po kurio pranešimų apie įvykius sustabdymas bus atšauktas. Laikas nuo 0 iki 999 minučių.

- **Skambinti** – įvykus įvykiui, „FLEXi” SP3 skambins vartotojui (-ams) tiek kartų, kiek nustatyta. Jei skambutis bus atmestas arba bus atsiliepta, „FLEXi” SP3 daugiau nebeskambins. Skambinimo trukmė - 20 sekundžių. *Tik programoje TrikdisConfig.*

- <span class="trik-term"><span class="trik-term-app"><strong>EOL tipas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Varžos nominalas</strong><span class="trik-term-note">)</span></span></span> – nurodykite prie jutiklių prijungiamų rezistorių varžų nominalus (angl. EOL – End Of Line resistors. RT+R1+R2. Resistorius RT – tamper; rezistorius R1 – jutiklis Nr.1; rezistorius R2 – jutiklis Nr.2). Galima pasirinkti 2k2+2k2+4k7, 1k+1k+2k2, 5k6+5k6+3k3, 5k6+3k3+5k6, 3k3+6k8+3k3 ir 2k2+4k7+8k2, o nuo programinės įrangos versijos 1.19 – ir 4k7+4k7+2k2.

- <span class="trik-term"><span class="trik-term-app"><strong>Ryšio kanalo testas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Komunikacijos tikrinimas</strong><span class="trik-term-note">)</span></span></span> – nurodykite laiko intervalą, po kurio centralė patikrins atsarginius ryšio kanalus, siųsdama pranešimus į CSP. Išsiuntusi pranešimus rezerviniais ryšio kanalais, centralė vėl persijungs į pagrindinį ryšio kanalą.

- <span class="trik-term"><span class="trik-term-app"><strong>LED išėjimas skirtas "2Wire" (2 laidų) gaisro jutikliui</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>LED naudojamas priešgaisriniams jutikliams</strong><span class="trik-term-note">)</span></span></span> - pažymėkite lauką varnele, kai gaisro dvilaidžius jutiklius jungsite į LED išėjimą.

**Parinkčių grupė „SIM“**

- Įveskite SIM kortelės PIN kodą (laukas <span class="trik-term"><span class="trik-term-app"><strong>SIM kortelės PIN</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>SIM PIN kodas</strong><span class="trik-term-note">)</span></span></span>). Jei SIM kortelės PIN kodo įvedimo reikalavimas išjungtas, palikite gamyklos nustatytą kodo reikšmę.

  - **APN** – ryšio tiekėjo mobiliojo interneto prieigos adresas. APN būtina įrašyti, kai pranešimai turės būti siunčiami į Protegus debesiją arba į CSP per mobilųjį internetą.

- Jei SIM kortelės tiekėjas reikalauja, įveskite APN vartotojo vardą ir slaptažodį laukeliuose <span class="trik-term"><span class="trik-term-app"><strong>Prisijungimas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Vartotojas</strong><span class="trik-term-note">)</span></span></span> ir **Slaptažodis.**

- <span class="trik-term"><span class="trik-term-app"><strong>Užrakintas ICCID</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Susieti ICCID</strong><span class="trik-term-note">)</span></span></span> - įveskite SIM kortelės ICCID numerį, jei norite, kad centralė veiktų tik su šia SIM kortele.

- **Operatoriaus kodas** - įvedus mobiliojo tinklo operatoriaus kodą, centralė jungsis tik prie pasirinkto operatoriaus tinklo. Mobiliojo tinklo operatoriaus kodas susideda iš MCC ir MNC kodų. Nuo programinės įrangos versijos 1.21.

<strong>Parinkčių grupė „</strong><span class="trik-term"><span class="trik-term-app"><strong>Laiko nustatymai</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Laiko parametrai</strong><span class="trik-term-note">)</span></span></span><strong>“</strong>

Nustatyti laiką galima paspaudus mygtuką <span class="trik-term"><span class="trik-term-app"><strong>Nustatyti laiką</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Nustatyti PK</strong><span class="trik-term-note">)</span></span></span>. Jei lauke <span class="trik-term"><span class="trik-term-app"><strong>Nustatyti laiką pagal</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Laiko nustatymas</strong><span class="trik-term-note">)</span></span></span> nurodyta **Išjungta**, tai centralėje bus šiuo mygtuku nustatytas kompiuterio (programėlėje – telefono) laikas. Jei lauke <span class="trik-term"><span class="trik-term-app"><strong>Nustatyti laiką pagal</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Laiko nustatymas</strong><span class="trik-term-note">)</span></span></span> nurodytas serveris arba modemas, tai centralė sinchronizuos savo laiką pagal nurodytą serverį arba modemą.

- <span class="trik-term"><span class="trik-term-app"><strong>Laiko juosta</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Laiko juosta (val)</strong><span class="trik-term-note">)</span></span></span> – nurodykite savo šalies laiko juostą. Jei centralę montuosite Lietuvoje, nustatykite reikšmę „**+2**“.

- <span class="trik-term"><span class="trik-term-app"><strong>Nustatyti laiką pagal</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Laiko nustatymas</strong><span class="trik-term-note">)</span></span></span> – nurodykite, su kuriuo serveriu „FLEXi” SP3 sinchronizuos vidinį laikrodį. Sinchronizacija vyksta kai centralė įjungiama.

- <span class="trik-term"><span class="trik-term-app"><strong>Vasaros laikas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Vasaros laiko persukimas</strong><span class="trik-term-note">)</span></span></span> – pažymėjus lauką varnele, centralės vidinis laikrodis bus automatiškai pervestas į vasaros arba į žiemos laiką.

- <span class="trik-term"><span class="trik-term-app"><strong>AC gedimo delsimas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Įtampos dingimo uždelsimas</strong><span class="trik-term-note">)</span></span></span> – dingus įtampai pagrindiniame maitinimo šaltinyje, po nurodyto laiko uždelsimo bus išsiųstas pranešimas apie maitinimo įtampos dingimą. Kai maitinimo įtampa atsistatys, tai po nurodyto laiko uždelsimo bus išsiųstas pranešimas apie maitinimo įtampos atsistatymą.

**Sritys**

=== "Protegus app"

    Atidarykite **Sistemos nustatymai → Sritys** ir paspauskite reikiamą sritį.

    ![Programėlė Protegus, „Sistemos nustatymai → Sritys“: Aktyvių sričių skaičius 8 ir sąrašas nuo Area 1 iki Area 8.](./protegus-app/sp3-systemoptions-areas-phone.webp){ .trik-mob-img }

    ![Programėlė Protegus, srities langas: Srities pavadinimas Area 1, Įėjimo laikas 10, Išėjimo laikas 45, Sirenos veikimo laikas 300, Sirenos šūksnis (Squawk), Auto-įjungimas ir Priverstinis įjungimas išjungti, Jungiklio režimas – Lygis, Tamperio suveikimas – Visada aliarmas.](./protegus-app/sp3-systemoptions-area-phone.webp){ .trik-mob-img }

    Jei revizija prasideda 4 arba 6, o programinės įrangos versija yra 1.15 arba naujesnė, programėlė dar rodo parametrą **Įjungti po**. Tai laikas minutėmis: išjungus apsaugą, sistema po tiek minučių pati vėl ją įjungia (nustačius 2 – po dviejų minučių). Nustačius 0, sistema pati apsaugos neįjungia.

=== "TrikdisConfig"

    **Skirtukas „Sritys“**
    {: .trik-tab-title }

    <img alt="TrikdisConfig langas Sistemos parinktys, skirtukas Sritys. Sričių skaičius 8; Area 1 įėjimo, išėjimo ir sirenos laikai yra 10, 45 ir 300, o Area 2 – 30, 30 ir 120. Jungiklis: Area 1 – Lygis, Area 2 – Impulsas." src="./image54.webp" style="width:7.086614173228346in;height:2.783464566929134in" />

- <span class="trik-term"><span class="trik-term-app"><strong>Aktyvių sričių skaičius</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Sričių skaičius</strong><span class="trik-term-note">)</span></span></span> – nurodykite sričių skaičių, į kiek savarankiškų dalių apsaugos sistema bus padalinta.

- **Srities pavadinimas** – įrašykite srities pavadinimą.

- <span class="trik-term"><span class="trik-term-app"><strong>Įėjimo laikas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Įėjimas</strong><span class="trik-term-note">)</span></span></span> – laikas, per kurį galima nekliudomai per „*Įėjimo*“ zoną prieiti prie klaviatūros ir išjungti patalpų saugojimą. Laikas nuo 0 iki 999 sekundžių.

- <span class="trik-term"><span class="trik-term-app"><strong>Išėjimo laikas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Išėjimas</strong><span class="trik-term-note">)</span></span></span> - laikas, per kurį klaviatūra surinkus patalpų saugojimo įjungimo kodą, galima nekliudomai išeiti per „*Įėjimo*“ zoną. Laikas nuo 0 iki 999 sekundžių. Jei patalpų saugojimą įjungsite nuotoliniu būdu, pvz., Protegus2 mobiliąja programa, sistema **Išėjimo laiko** neskaičiuos, o įsijungs saugoti iškart.

- <span class="trik-term"><span class="trik-term-app"><strong>Sirenos veikimo laikas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Sirena</strong><span class="trik-term-note">)</span></span></span> – sirenos veikimo trukmė suveikus apsaugos sistemai. Laikas nuo 0 iki 999 sekundžių.

- <span class="trik-term"><span class="trik-term-app"><strong>Sirenos šūksnis (Squawk)</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Šūksnis</strong><span class="trik-term-note">)</span></span></span> - kai tik sistema įsijungs saugoti patalpas, sirena trumpam suveiks 1 kartą, o patalpų saugojimui išsijungus, sirena trumpam suveiks 2 kartus.

- **Auto-įjungimas** – pažymėkite lauką, kad sistema automatiškai vėl imtų patalpas saugoti po to, kai saugojimas buvo išjungtas nuotoliniu būdu, o per įeiti skirtą laiką nebuvo pažeista „*Įėjimo*“ zona.

- <span class="trik-term"><span class="trik-term-app"><strong>Priverstinis įjungimas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Priverstinis</strong><span class="trik-term-note">)</span></span></span> – pažymėkite lauką, kad sistemą būtų galima įjungti saugoti (ARM), net jei pažeistos „*Stay*“ zonos, bet nepažeista „*Įėjimo*“ zona.

- <span class="trik-term"><span class="trik-term-app"><strong>Jungiklio režimas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Jungiklis</strong><span class="trik-term-note">)</span></span></span> – nustato, kokiu būdu - *Impulsu* arba *Lygiu* – turi būti aktyvuota zona „*Jungiklis*“, kad sistema įsijungtų arba išsijungtų saugoti patalpas*.*

- <span class="trik-term"><span class="trik-term-app"><strong>Tamperio suveikimas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Sabotažo tipas</strong><span class="trik-term-note">)</span></span></span> – nurodykite reakcijos būdą (<span class="trik-term"><span class="trik-term-app"><strong>Tylus / Aliarmas, kai saugoma / Visada aliarmas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Tylus / Garsinis kai įjungta / Garsinis visada</strong><span class="trik-term-note">)</span></span></span>), kai sistema aptiks jutiklio sabotažo įvykį. „*Tylus*“ – bus siunčiami įvykio pranešimai, bet sirena neįsijungs; <span class="trik-term"><span class="trik-term-app"><strong>Aliarmas, kai saugoma</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Garsinis kai įjungta</strong><span class="trik-term-note">)</span></span></span> - bus siunčiami įvykio pranešimai, bet sirena įsijungs tik tada, jei sabotažo įvykis įvyks, kai patalpos saugomos; <span class="trik-term"><span class="trik-term-app"><strong>Visada aliarmas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Garsinis visada</strong><span class="trik-term-note">)</span></span></span> - bus išsiųsti įvykio pranešimai ir sirena įsijungs net tada, kai apsauga išjungta.

**Grafikai**

=== "Protegus app"

    Atidarykite **Sistemos nustatymai → Grafikai**. Norėdami pakeisti grafiko laiką, paspauskite jį. Paspaudę rodyklę pasirinksite sritį, veiksmą, švenčių parametrus ir savaitės dienas.

    ![Programėlė Protegus, „Sistemos nustatymai → Grafikai“, pirmosios sąrašo eilutės: 22:00, įjungta, pirmadienis–penktadienis, Įjungti; 07:00, įjungta, pirmadienis–penktadienis, Išjungti; toliau eilutės 00:00, išjungta, Išjungti.](./protegus-app/sp3-systemoptions-schedulers-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    **Skirtukas „Grafikas“**
    {: .trik-tab-title }

    <img alt="TrikdisConfig langas Sistemos parinktys, skirtukas Grafikas. Matomų grafikų eilutės neįgalintos; jose nurodyta Sritis 1, Laikas 00:00, Veiksmas Išjungti, savaitės dienos nepažymėtos, o Šventės nustatyta Nenaudoti." src="./image55.webp" style="width:7.086614173228346in;height:1.736220472440945in" />

Lentelėje galite nustatyti automatinius apsaugos sistemos įjungimo ir išjungimo scenarijus, pasirinkdami skirtingas savaitės dienas ir įtraukdami šventines dienas.

- **Įgalinta** – įjungti grafiką, kada sistema automatiškai įsijungtų ir išsijungtų saugoti patalpas.

- **Sritis** – nurodykite sistemos sritį, kuriai galios nurodytas grafikas.

- **Laikas** – nustatykite laiką, kada turi būti atliktas veiksmas.

- <span class="trik-term"><span class="trik-term-app"><strong>Įgalinta kol išjungta</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Neįjungta</strong><span class="trik-term-note">)</span></span></span> – pažymėkite lauką ir veiksmas bus įvykdytas tik jei sistema nėra įjungta pilnam saugojimui. Veikia nuo programinės įrangos versijos 1.15.

- **Veiksmas** – nustatykite saugojimo režimą (<span class="trik-term"><span class="trik-term-app"><strong>Išjungti / Įjungti / Nakties / Dienos</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Disarm/Arm/Sleep/Stay</strong><span class="trik-term-note">)</span></span></span>), į kurį sistema turi persijungti nurodytu laiku.

- **Pirmadienis, … Sekmadienis** – pažymėkite savaitės dienas, kurioms norite, kad galiotų nustatytas saugojimo režimo įsijungimo paros laikas.

- **Šventės** – nustatykite grafikų galiojimo švenčių dienomis sąlygas (<span class="trik-term"><span class="trik-term-app"><strong>Išjungta / Nepaisyti per šventines dienas / Ir per šventines dienas / Tik per šventines dienas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Nenaudoti / Neveikti per šventes / Papildomai ir šventėmis / Tik per šventes</strong><span class="trik-term-note">)</span></span></span>). <span class="trik-term"><span class="trik-term-app"><strong>Išjungta</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Nenaudoti</strong><span class="trik-term-note">)</span></span></span> – švenčių dienų nėra. <span class="trik-term"><span class="trik-term-app"><strong>Nepaisyti per šventines dienas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Neveikti per šventes</strong><span class="trik-term-note">)</span></span></span> – švenčių dienomis nevykdyti grafiko. <span class="trik-term"><span class="trik-term-app"><strong>Ir per šventines dienas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Papildomai ir šventėmis</strong><span class="trik-term-note">)</span></span></span> – švenčių dienomis atlikti papildomą veiksmą. <span class="trik-term"><span class="trik-term-app"><strong>Tik per šventines dienas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Tik per šventes</strong><span class="trik-term-note">)</span></span></span> – švenčių dienomis vykdyti grafiką.

- <span class="trik-term"><span class="trik-term-app"><strong>Šventinių dienų grupė</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Švenčių grupė</strong><span class="trik-term-note">)</span></span></span> – nurodykite švenčių dienų grupę (Bet kuri/1/2/3/4), pagal kurią bus vykdomas grafikas šventinėmis dienomis. Pasirinkus „Bet kuri“ veikimas šventinėmis dienomis bus vykdomas pagal bet kurią aktyvią šventinę dieną.

**Šventės**

=== "Protegus app"

    Atidarykite **Sistemos nustatymai → Atostogos**. Norėdami pakeisti datą, paspauskite ją. Paspaudę rodyklę pasirinksite šventės grupę nuo 1 iki 4.

    ![Programėlė Protegus, „Sistemos nustatymai → Atostogos“, pirmosios sąrašo eilutės: nuo 26-12-24 iki 26-12-26, įjungta, Grupė 1; toliau eilutės nuo 00-01-01 iki 00-01-01, įjungta, Grupė nėra.](./protegus-app/sp3-systemoptions-holidays-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    **Skirtukas „Šventės“**
    {: .trik-tab-title }

    <img alt="TrikdisConfig langas Sistemos parinktys, skirtukas Šventės. Matomos keturios įgalintos eilutės: Data nuo ir Data iki yra 01.01.2000, o Grupė 1, Grupė 2, Grupė 3 ir Grupė 4 nepažymėtos." src="./image56.webp" style="width:7.086614173228346in;height:1.7283464566929134in" />

- **Įgalinta** – pažymėkite lauką varnele, kad įjungtumėte švenčių dienos grafiką.

- <span class="trik-term"><span class="trik-term-app"><strong>Pradžios data</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Data nuo</strong><span class="trik-term-note">)</span></span></span> – nurodykite švenčių dienų periodo pradžią.

- <span class="trik-term"><span class="trik-term-app"><strong>Pabaigos data</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Data iki</strong><span class="trik-term-note">)</span></span></span> – nurodykite švenčių dienų periodo pabaigą. Jei šventinė diena yra tik viena, tai reikšmė turėtų sutapti su <span class="trik-term"><span class="trik-term-app"><strong>Pradžios data</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Data nuo</strong><span class="trik-term-note">)</span></span></span> reikšme.

- <span class="trik-term"><span class="trik-term-app"><strong>Grupė</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Grupė 1, Grupė 2, Grupė 3, Grupė 4</strong><span class="trik-term-note">)</span></span></span> – švenčių dienas sugrupuokite į grupes.

**Gedimai**

=== "Protegus app"

    Atidarykite **Sistemos nustatymai → Gedimai** ir įjunkite **Apriboti įjungimą** prie tų gedimų, kuriems esant sistema neturi leisti įjungti apsaugos.

    ![Programėlė Protegus, „Sistemos nustatymai → Gedimai“: 13 gedimų nuo Maitinimo dingimas iki Uždengimo apsauga, prie kiekvieno – jungiklis Apriboti įjungimą, visi išjungti.](./protegus-app/sp3-systemoptions-troubles-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    **Skirtukas „Gedimai“**
    {: .trik-tab-title }

    <img alt="TrikdisConfig langas Sistemos parinktys, skirtukas Gedimai. Lentelėje pateikti gedimai, įskaitant maitinimo, baterijos, maitinimo linijos, sirenos, CSP komunikacijos, RS485 modulio, bevielio jutiklio ir sabotažo gedimus; matomi stulpelio Apriboti įjungimą langeliai nepažymėti." src="./image57.webp" style="width:7.086614173228346in;height:2.956692913385827in" />

Jei yra pažymėtas bent vienas apsaugos centralės vidinio gedimo laukas, tai apsaugos įjungti negalėsite, kol yra šis gedimas.

**Prieiga**

=== "Protegus app"

    Atidarykite **Sistemos nustatymai → Prieiga**.

    ![Programėlė Protegus, „Sistemos nustatymai → Prieiga“: Administratoriaus kodas, SMS slaptažodis ir Instaliuotojo kodas, kodai paslėpti; Montuotojo leidimai: Gali keisti Objekto ID nr. įjungta; Srities nustatymai ir visi meniu nuo vartotojų iki sistemos įvykių – Redaguojama.](./protegus-app/sp3-systemoptions-access-phone.webp){ .trik-mob-img }

    **Gali keisti Objekto ID nr.** yra jungiklis, o eilutėje **Srities nustatymai** ir prie kiekvieno meniu pasirenkama **Redaguojama**, **Tik matyti** arba **Paslėpta**. **Administratoriaus kodas** ir **SMS slaptažodis** rodomi tik administratoriui. Leidimas montuotojui keisti SIM kortelės parametrus nustatomas tik su TrikdisConfig.

=== "TrikdisConfig"

    **Skirtukas „Prisijungimas“**
    {: .trik-tab-title }

    <img alt="TrikdisConfig langas „Sistemos parinktys“, skirtukas „Prisijungimas“. Grupėje „Prieigos kodai“ matomi Administratoriaus kodas 123456, SMS slaptažodžio ir Instaliuotojo kodo laukai. Grupėje „Instaliuotojo teisės“ pažymėti „Objekto numeris“ ir „SIM kortelė“; sričių nustatymų ir matomų meniu teisės nustatytos „Redaguojama“." src="./image58.webp" style="width:7.086614173228346in;height:3.074803149606299in" />

**Parinkčių grupė „Prieigos kodai“**

- **Administratoriaus kodas** – *(gamyklinis kodas - 123456)* suteikia pilną prieigą prie konfigūravimo (kodas turi būti 6 simbolių ilgio; jį gali sudaryti lotyniškos raidės ir/arba skaičiai).

- **SMS slaptažodis** – *(gamyklinis kodas - 123456)* naudojamas saugiai valdyti SMS pranešimais. Saugumui užtikrinti, pakeiskite jį į tik Jums žinomą šešiaženklį kodą.

- **Instaliuotojo kodas** – (*gamyklinis kodas - 654321*) suteikia prieigą prie sistemos konfigūravimo montuotojui. Saugumui užtikrinti, pakeiskite jį į tik Jums žinomą šešiaženklį kodą.

!!! note
    Jei nustatytas numatytasis *administratoriaus kodas* (123456), programa nereikalaus jo įvesti ir po mygtuko **Skaityti \[F4\]** paspaudimo pateiks esamų nustatytų gaminio veikimo parametrų reikšmes.

<strong>Parinkčių grupė „</strong><span class="trik-term"><span class="trik-term-app"><strong>Montuotojo leidimai</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Instaliuotojo teisės</strong><span class="trik-term-note">)</span></span></span><strong>“</strong>

- Nurodo, ką montuotojas gali keisti: objekto numerį – <span class="trik-term"><span class="trik-term-app"><strong>Gali keisti Objekto ID nr.</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Objekto numeris</strong><span class="trik-term-note">)</span></span></span>; SIM kortelės parametrus – **SIM kortelė** (*tik programoje TrikdisConfig*); sričių nustatymus ir kiekvieną meniu – juos galima leisti redaguoti, leisti tik matyti arba paslėpti.

### Langas „Pranešimai į ST pultą“

**Pranešimai**

=== "Protegus app"

    Atidarykite **Pranešimai į pultą → Pranešimai**. Kanalas įjungiamas jungikliu **Įjungta**. Grupė **Atsarginis kanalas** atsiranda įjungus pagrindinį kanalą, o **Lygiagretus atsarginis kanalas** – įjungus lygiagretų.

    <span class="trik-mob-pair">
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Programėlė Protegus, „Pranešimai į pultą → Pranešimai“, viršus: centralės kortelė; Pagrindinis kanalas įjungtas, Komunikacijos tipas TCP/IP, Domenas arba IP receiver.example.com, Prievadas (Port) 55555, Protokolas SIA DC-09_2012, SIA DCS įjungta, Įjungti šifravimą įjungta, Šifravimo raktas paslėptas, Raktas yra HEX išjungta." src="./protegus-app/sp3-reporting-1-phone.webp" /><span class="trik-mob-pair__caption">Pagrindinis kanalas</span></span>
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Programėlė Protegus, „Pranešimai į pultą → Pranešimai“, apačia: Atsarginis kanalas ir Lygiagretus kanalas, abu išjungti, Prievadas (Port) 0, Protokolas TRK, Šifravimo raktas paslėptas." src="./protegus-app/sp3-reporting-2-phone.webp" /><span class="trik-mob-pair__caption">Atsarginis ir lygiagretus kanalai</span></span>
    </span>

    - **Komunikacijos tipas** – TCP/IP arba UDP/IP; su protokolu TL150 – tik UDP/IP.
    - **Protokolas** – TRK, SIA DC-09_2012, SIA DC-09_2007, SIA DC-09_IPcom ir, nuo programinės įrangos versijos 1.14, TL150.
    - Su TRK **Šifravimo raktas** yra 6 simbolių. Su kitais protokolais programėlė rodo **Įjungti šifravimą**, **Šifravimo raktas** ir **Raktas yra HEX**: įjungus šifravimą raktas yra 16 simbolių, o įjungus **Raktas yra HEX** – 32 šešioliktainiai simboliai. Trumpesnis raktas papildomas nuliais.
    - **SIA DCS** rodoma su SIA DC-09 protokolais: ją įjungus, centralė į CSP siunčia SIA pranešimus. Tam reikia SIA arba IPcom imtuvo.

    SMS pranešimai į CSP ir antrojo atsarginio kanalo telefono numeriai nustatomi tik su TrikdisConfig.

=== "TrikdisConfig"

    **Skirtukas „Pranešimai“**
    {: .trik-tab-title }

    <img alt="TrikdisConfig langas „Pranešimai į ST pultą“, skirtukas „Pranešimai“. „Pagrindinis kanalas“ ir „Atsarginis kanalas“ turi išjungtą „Ryšio tipas“ nustatymą; „Lygiagretusis ryšio kanalas“ ir „Lygiagretaus kanalo atsarginis“ nustatyti kaip „TCP/IP“. Šiuose keturiuose skyduose yra laukai „Domenas arba IP“, „Prievadas“, „Protokolas“, „Telefono numeris“ ir „Šifravimo raktas“. Atskiruose skyduose „Atsarginis kanalas 2“ ir „Lygiagretaus kanalo atsarginis 2“ yra tik „Telefono numeris“ laukai." src="./image59.webp" style="width:7.086614173228346in;height:3.8188976377952755in" />

Apsaugos centralė siunčia pranešimus į stebėjimo pultą per internetą (IP) arba SMS pranešimais.

Pranešimai gali būti siunčiami keliais ryšio kanalais. Pagrindinis ir lygiagretusis ryšio kanalai gali veikti lygiagrečiai, taip centralė gali siųsti įvykius tuo pačiu metu į du imtuvus. Tiek pagrindiniam, tiek ir lygiagrečiam kanalui galima priskirti atsarginį ryšio kanalą, kuris bus naudojamas nutrūkus ryšiui pagrindiniu arba lygiagrečiu kanalu.

Naudojant **TRK** protokolą, pranešimai į stebėjimo pultą perduodami šifruoti ir apsaugoti slaptažodžiu, o jiems priimti ir perduoti į stebėjimo programą reikalingas TRIKDIS imtuvas:

- IP pranešimams – priėmimo programa IPcom Windows/Linux, aparatinis IP/SMS imtuvas RL14 arba daugiakanalis imtuvas RM14.

- SMS pranešimams – aparatinis IP/SMS imtuvas RL14, daugiakanalis imtuvas RM14 arba SMS imtuvas GM14.

Ryšys SMS pranešimais yra ypač naudingas kaip atsarginis kanalas, nes veikia, kai sutrinka mobiliojo interneto ryšys operatoriaus tinkle. Nerekomenduojame naudoti SMS kaip pagrindinio kanalo.

**Parinkčių grupės „Pagrindinis kanalas“ ir „Atsarginis kanalas“**

- <span class="trik-term"><span class="trik-term-app"><strong>Komunikacijos tipas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Ryšio tipas</strong><span class="trik-term-note">)</span></span></span> – pasirinkite ryšio su imtuvu protokolą (TCP/IP, UDP/IP; SMS – tik programoje TrikdisConfig).

- **Domenas arba IP** – įrašykite imtuvo domeno arba IP adresą.

- **Prievadas** – įrašykite imtuvo prievado (*angl. port*) numerį tinkle.

- **Protokolas** – **TRK** protokolu perduodamus įvykių pranešimus priims TRIKDIS imtuvai; o **SIA DC-09** protokolais – IP imtuvai, gebantys priimti SIA DC-09 protokolais perduodamus įvykių pranešimus.

- **Telefono numeris** – (tik SMS pranešimams) įrašykite TRIKDIS SMS imtuvo telefono numerį. Telefono numeris turi būti su šalies kodu (pvz., 370xxxxxxxx). *Tik programoje TrikdisConfig.*

- **Šifravimo raktas** – naudojant **TRK**, 6 skaitmenų pranešimų šifravimo raktas, turintis atitikti CSP pranešimų imtuvo šifravimo raktą.

Nustačius lygiagretaus pulto kanalo parametrus, pranešimai vienu metu bus siunčiami abiem pulto kanalais. Abiejuose kanaluose negali būti to paties imtuvo nustatymų.

**Parinkčių grupės „Atsarginis kanalas 2“ ir „Lygiagretaus kanalo atsarginis 2“** *Tik programoje TrikdisConfig.*

Atsarginiu SMS kanalu pranešimai siunčiami tada, kai jų nepavyksta perduoti pagrindiniu, lygiagrečiu ir atsarginiais kanalais. Jis ypač naudingas, nes veikia net ir tada, kai sutrinka IP ryšys mobiliojo ryšio operatoriaus tinkle.

Šis kanalas veikia tik tada, kai yra nustatytas IP režimas pagrindiniame kanale ir jo atsarginiame kanale.

SMS pranešimai bus siunčiami į stebėjimo pulto SMS imtuvą: 1) iš karto, pradėjus veikti apsaugos centralei pirmą kartą; ir 2) po TCP/IP ar UDP/IP ryšio nutrūkimo pagrindiniame kanale ir jo atsarginio ryšio kanale.

- **Telefono numeris** – (tik SMS pranešimams) įrašykite TRIKDIS SMS imtuvo telefono numerį. Telefono numeris turi būti su šalies kodu (pvz., 370xxxxxxxx).

**Pranešimų nustatymai**

=== "Protegus app"

    Atidarykite **Pranešimai į pultą → Nustatymai**.

    <span class="trik-mob-pair">
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Programėlė Protegus, „Pranešimai į pultą → Nustatymai“, viršus: centralės kortelė; grupė „Nustatymai“: Grįžti į pagrindinį po 5 min, IP Ping įjungtas įjungta, IP Ping laikotarpis 60 s, Atsarginis pranešimų kanalas po 3 bandymų, DNS1 8.8.8.8, DNS2 1.1.1.1, Objekto ID SIA DC-09 0001, SIA DC-09 imtuvo Nr. 1, SIA DC-09 linijos Nr. 1, Centralės laikas SIA pranešime išjungta." src="./protegus-app/sp3-reporting-settings-1-phone.webp" /><span class="trik-mob-pair__caption">Nustatymai</span></span>
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Programėlė Protegus, „Pranešimai į pultą → Nustatymai“, apačia: Pranešimų režimas: CSP ir Protegus2 Pagrindinis tipas WiFi, Atsarginio tipas SIM, Atsarginio tipas 2 išjungta; Radijo T16 (RS485) išjungta; Grįžti į pagrindinį (abu kanalai) 10 min; WiFi tinklo nustatymai: WiFi SSID pavadinimas Sample-WiFi, slaptažodis, DHCP režimas įjungtas, Statinis IP, Potinklis ir Numatytasis &quot;gateway&quot; 0.0.0.0." src="./protegus-app/sp3-reporting-settings-2-phone.webp" /><span class="trik-mob-pair__caption">Pranešimų režimas, WiFi tinklo nustatymai</span></span>
    </span>

    PING siuntimas įjungiamas jungikliu **IP Ping įjungtas**. Ką galima pasirinkti grupėje **Pranešimų režimas**, priklauso nuo centralės revizijos:

    - 10 ir 20: nėra SIM.
    - 3E ir 3L: vietoj SIM yra **LAN (eternetas)**; 3E neturi **LAN (RS485)**, o 3L – WiFi.
    - 4 ir 6: vietoj WiFi yra **LAN (eternetas)**.

    WiFi tinklo pavadinimas ir slaptažodis kartu su DHCP ir IP nustatymais yra grupėje **WiFi tinklo nustatymai** (kai revizija prasideda 1, 2, 3E arba 5). Kai revizija prasideda 3E, 3L, 4 arba 6, yra grupė **LAN tinklo nustatymai** su laidinio tinklo DHCP ir IP nustatymais, o grupėje **Nustatymai** – jungiklis **LAN trikčių indikacija**. Kai jis įjungtas, apie LAN sutrikimą praneša šviesos diodas centralės plokštėje. LAN sutrikimo įvykis siunčiamas ir tada, kai jungiklis išjungtas. SMS PING periodo ir SIM parametrų programėlėje nėra.

=== "TrikdisConfig"

    **Skirtukas „Nuostatos“**
    {: .trik-tab-title }

    <img alt="TrikdisConfig lango Pranešimai į ST pultą skirtukas Nuostatos. Grupėje Parametrai: Grįžti prie pagrindinio po 5 min, IP PING periodas 60 s įjungtas, SMS PING periodas išjungtas, Pereiti prie atsarginio po 3 bandymų, DNS1 8.8.8.8, DNS2 1.1.1.1. Komunikatoriaus tinklo nustatymuose įjungtas DHCP režimas; Siuntimo tvarkoje pagrindinis kanalas WiFi, atsarginis SIM." src="./image60.webp" style="width:7.086614173228346in;height:3.838582677165354in" />

<strong>Parinkčių grupė „</strong><span class="trik-term"><span class="trik-term-app"><strong>Nustatymai</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Parametrai</strong><span class="trik-term-note">)</span></span></span><strong>“</strong>

- <span class="trik-term"><span class="trik-term-app"><strong>Grįžti į pagrindinį po</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Grįžti prie pagrindinio po</strong><span class="trik-term-note">)</span></span></span> – laikas, kuriam pasibaigus, „FLEXi” SP3 bandys atstatyti ryšį *pagrindiniu* kanalu, kai pranešimai siunčiami *atsarginiu* kanalu, min.

- <span class="trik-term"><span class="trik-term-app"><strong>IP Ping laikotarpis</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>IP PING periodas</strong><span class="trik-term-note">)</span></span></span> – kas kiek sekundžių siunčiami PING signalai IP ryšiui (mobiliesiems duomenims, WiFi arba Ethernet) tikrinti. Kad įjungtumėte signalų siuntimo funkciją, varnele pažymėkite langelį.

- **SMS PING periodas** – ryšio tikrinimo signalų PING siuntimo SMS kanalu periodas, min. Kad įjungtumėte signalų siuntimo funkciją, varnele pažymėkite langelį. *Tik programoje TrikdisConfig.*

- <span class="trik-term"><span class="trik-term-app"><strong>Atsarginis pranešimų kanalas po</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Pereiti prie atsarginio po</strong><span class="trik-term-note">)</span></span></span> – nurodykite nesėkmingų bandymų perduoti pranešimą *pagrindiniu* kanalu skaičių. Nepavykus perduoti, bus jungiamasi pranešimus perduoti *atsarginiu* kanalu.

- **DNS1, DNS2** – DNS serverių adresai.

- <span class="trik-term"><span class="trik-term-app"><strong>Objekto ID SIA DC-09</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>SIA DC-09 obj. Nr.</strong><span class="trik-term-note">)</span></span></span> – nurodykite objekto numerį.

- **SIA DC-09 imtuvo Nr.** – nurodykite imtuvo numerį.

- **SIA DC-09 linijos Nr.** – nurodykite linijos numerį.

- <span class="trik-term"><span class="trik-term-app"><strong>Centralės laikas SIA pranešime</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Esamas laikas SIA</strong><span class="trik-term-note">)</span></span></span> - pažymėkite langelį, kad stebėjimo pultui siunčiamuose pranešimuose būtų nurodytas modulyje nustatytas laikas.

!!! warning "Svarbu"
    Nepriklausomai nuo jūsų IP nustatymų, įsitikinkite, kad jūsų DNS adresai atitinka tuos, kuriuos palaiko jūsų IPT.

<strong>Parinkčių grupė „</strong><span class="trik-term"><span class="trik-term-app"><strong>Pranešimų režimas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Siuntimo tvarka</strong><span class="trik-term-note">)</span></span></span><strong>“</strong>

Nustatomi parametrai, kaip centralė siųs pranešimus į CSP kanalus ir į Protegus2. Eilės tvarka nustatomi ryšio tipai. Nepavykus jungtis pirminiu ryšio tipu, pereinama į sekantį ir t.t. Jei atsarginiu ryšio tipu pavyko perduoti pranešimą į CSP, tai **Grįžimą į pagrindinį** ryšio tipą bus bandoma atlikti po nustatyto laiko tarpo.

- <span class="trik-term"><span class="trik-term-app"><strong>Pagrindinis tipas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Pagrindinis</strong><span class="trik-term-note">)</span></span></span> – nurodykite ryšio tipą (SIM, WiFi, <span class="trik-term"><span class="trik-term-app"><strong>LAN (RS485)</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>E485(LAN)</strong><span class="trik-term-note">)</span></span></span>) su CSP imtuvu ir Protegus2.

- <span class="trik-term"><span class="trik-term-app"><strong>Atsarginio tipas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Atsarginis</strong><span class="trik-term-note">)</span></span></span> – nurodykite ryšio tipą (SIM, WiFi, <span class="trik-term"><span class="trik-term-app"><strong>LAN (RS485)</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>E485(LAN)</strong><span class="trik-term-note">)</span></span></span>) su CSP imtuvu ir Protegus2.

- <span class="trik-term"><span class="trik-term-app"><strong>Atsarginio tipas 2</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Atsarginis 2</strong><span class="trik-term-note">)</span></span></span> – nurodykite ryšio tipą (SIM, WiFi, <span class="trik-term"><span class="trik-term-app"><strong>LAN (RS485)</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>E485(LAN)</strong><span class="trik-term-note">)</span></span></span>) su CSP imtuvu ir Protegus2.

- <span class="trik-term"><span class="trik-term-app"><strong>Radijo T16 (RS485)</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Radijo T16/SF485</strong><span class="trik-term-note">)</span></span></span> – pažymėkite lauką varnele, kai siųstuvas T16 bus naudojamas informacijos siuntimui. Siųstuvas T16 veikia kaip atsarginis ryšio kanalas, jei bent vienas iš ryšio metodų (SIM, WiFi, <span class="trik-term"><span class="trik-term-app"><strong>LAN (RS485)</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>E485(LAN)</strong><span class="trik-term-note">)</span></span></span>) yra panaudotas. Jei kitų ryšio metodų nėra, jis yra pagrindinis. T16 gali būti naudojamas tik pranešimams į CSP siųsti.

- <span class="trik-term"><span class="trik-term-app"><strong>Grįžti į pagrindinį (abu kanalai)</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Grįžimas į pagrindinį (abiems kanalams)</strong><span class="trik-term-note">)</span></span></span> – laikas, kuriam pasibaigus, „FLEXi” SP3 bandys atstatyti ryšį *pagrindiniu* kanalo tipu, jei veikė *atsarginiu* kanalu, min.

**Parinkčių grupė „Komunikatoriaus tinklo nustatymai“**

- **DHCP režimas** – registracijos prie WiFi tinklo režimas (rankinis arba automatinis). Pažymėjus langelį (automatinis registracijos režimas), centralė „FLEXi” SP3 automatiškai nuskaitys tinklo nustatymus (potinklio kaukę, šliuzą) ir jai bus priskirtas IP adresas.

- **Statinis IP** – statinis IP adresas įrašomas pasirinkus rankinį registracijos režimą.

- <span class="trik-term"><span class="trik-term-app"><strong>Potinklis</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Potinklio kaukė</strong><span class="trik-term-note">)</span></span></span> – potinklio kaukė įrašoma pasirinkus rankinį registracijos režimą.

- <span class="trik-term"><span class="trik-term-app"><strong>Numatytasis "gateway"</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Numatytasis šliuzas</strong><span class="trik-term-note">)</span></span></span> – tinklų sietuvo adresas įrašomas pasirinkus rankinį registracijos režimą.

- **WiFi SSID pavadinimas** – WiFi tinklo (prie kurio prisijungs centralė „FLEXi” SP3) pavadinimas.

- **WiFi SSID slaptažodis** – WiFi tinklo slaptažodis.

**Parinkčių grupė „SIM parametrai“** *Tik programoje TrikdisConfig.*

- **Išjungti SIM kortelės nebuvimo indikaciją** – pažymėjus langelį, bus išjungta SIM kortelės nebuvimo indikacija centralėje „FLEXi” SP3, kai ji naudojama be SIM kortelės.

- **Naudoti skambutį ir SMS, kai veikiama per IP tinklą** – pažymėjus langelį, bus įjungtas centralės valdymas skambučiu ir SMS žinutėmis. Jei laukas nepažymėtas ir naudojamas WiFi ryšys, tai SMS ir skambučiai nėra naudojami. Jei laukas nepažymėtas ir WiFi ryšio nėra, „FLEXi” SP3 galima valdyti skambučiu ir SMS. „FLEXi” SP3 siųs SMS vartotojui.

- **Išjungti SIM kortelės mobiliųjų duomenų naudojimą** – pažymėjus langelį, bus išjungtas mobiliųjų duomenų naudojimas. Duomenys bus siunčiami tik per WiFi. Jei dings WiFi ryšys, „FLEXi” SP3 kaups duomenis atmintyje. Kai WiFi ryšys atsistatys, „FLEXi” SP3 išsiųs duomenis per WiFi.

<a id="Users_window"></a>
### Langas „Vartotojai ir pranešimai“

**Vartotojai**

=== "Protegus app"

    Atidarykite **Vartotojai ir pranešimai → Vartotojai** ir paspauskite vartotoją. 1–8 vartotojai sąraše pažymėti raide **A**: tik jie gauna pranešimus SMS žinutėmis ir skambučiais, todėl tik jiems rodomas parametras **Peradresuoti SMS iš nežinomų numerių**.

    ![Programėlė Protegus, „Vartotojai ir pranešimai → Vartotojai“: sąraše 1A John Smith, 2A Emma Jones, 3A Cleaner, 4A–8A tušti pilkame fone, toliau 9–13 vartotojai tušti.](./protegus-app/sp3-users-phone.webp){ .trik-mob-img }

    ![Programėlė Protegus, vartotojo John Smith langas su mygtuku Pašalinti: Vardas John Smith, Telefono numeris +447700900123, El. paštas john.smith@example.com, Klaviatūros kodas paslėptas, Pakabuko kodas 000000000000, Gali valdyti sritis 1,2; įjungti visi jungikliai: Gali įjungti apsaugą, Gali išjungti apsaugą, Gali nuotoliniu būdu valdyti PGM, Gauti atsakymus iš gaminio ir Peradresuoti SMS iš nežinomų numerių.](./protegus-app/sp3-user-phone.webp){ .trik-mob-img }

    **Vardas** gali būti iki 18 simbolių, **Pakabuko kodas** – iki 12 šešioliktainių simbolių. **Klaviatūros kodas** yra 4 skaitmenų; jei programinės įrangos versija 1.24 arba naujesnė ir lange **Plėtikliai → Klaviatūros** įjungtas **6-skaitmenų naudotojo kodas** – 6 skaitmenų. Jei tokį el. paštą jau turi kitas vartotojas, programėlė apie tai praneša.

    Mygtukas **Pašalinti** ištrina vartotojo vardą, telefono numerį, el. paštą, klaviatūros ir pakabuko kodus, sritis ir išjungia **Gali įjungti apsaugą**, **Gali išjungti apsaugą** ir **Gali nuotoliniu būdu valdyti PGM**. Parametrai **Gauti atsakymus iš gaminio** ir **Peradresuoti SMS iš nežinomų numerių** lieka tokie, kokie buvo, todėl juos patikrinkite, kai toje pačioje vietoje įrašote kitą vartotoją.

=== "TrikdisConfig"

    **Skirtukas „Vartotojai“**
    {: .trik-tab-title }

    <img alt="TrikdisConfig lango Vartotojai ir pranešimai skirtukas Vartotojai. Lentelėje Vartotojai ir pranešimai vartotojams rodomi laukai Nr., Vardas, Telefono numeris, El-paštas, Kodas, Pakabuko kodas, Sritis ir pranešimų parinkčių žymimieji langeliai; pirmoje eilutėje pasirinkta sritis 1." src="./image61.webp" style="width:7.086614173228346in;height:2.732283464566929in" />

**Parinkčių grupė „Vartotojai ir pranešimai vartotojams“**

- **Vardas** – vartotojo vardas. Šie vardai bus įrašyti į įvykių SMS pranešimus.

- **Telefono numeris** – telefono numeris, iš kurio nuotoliniu būdu bus valdoma apsaugos sistema ir į kurį bus siunčiami SMS pranešimai. Numerius būtina įvesti su tarptautiniu kodu. Pirmi 8 numeriai gaus pranešimus apie įvykius SMS žinutėmis ir skambučiu.

- <span class="trik-term"><span class="trik-term-app"><strong>El. paštas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>El-paštas</strong><span class="trik-term-note">)</span></span></span> – įrašykite vartotojo el-paštą, kad vartotojas būtų pakviestas į Protegus2 sistemą valdyti.

- <span class="trik-term"><span class="trik-term-app"><strong>Klaviatūros kodas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Kodas</strong><span class="trik-term-note">)</span></span></span> – vartotojui priskirtas apsaugos sistemos įjungimo ir išjungimo kodas.

- **Pakabuko kodas** – įrašykite RFID kortelės, RFID pakabuko, iButton kontaktinio rakto identifikacinį numerį.

- <span class="trik-term"><span class="trik-term-app"><strong>Gali valdyti sritis</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Sritys</strong><span class="trik-term-note">)</span></span></span> – vartotojui priskiriamos sritys, kurias jis gali valdyti.

- <span class="trik-term"><span class="trik-term-app"><strong>Gali įjungti apsaugą</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>I</strong><span class="trik-term-note">)</span></span></span> – pažymėkite parinktį, jei norite leisti vartotojui ĮJUNGTI apsaugą.

- <span class="trik-term"><span class="trik-term-app"><strong>Gali išjungti apsaugą</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>O</strong><span class="trik-term-note">)</span></span></span> – pažymėkite parinktį, jei norite leisti vartotojui IŠJUNGTI apsaugą.

- <span class="trik-term"><span class="trik-term-app"><strong>Gali nuotoliniu būdu valdyti PGM</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>OUT</strong><span class="trik-term-note">)</span></span></span> – kai parinktis pažymėta, vartotojas galės paskambinti į „FLEXi” SP3 ir DTMF tonais įjungti ar išjungti pageidaujamą OUT išėjimą.

- <span class="trik-term"><span class="trik-term-app"><strong>Gauti atsakymus iš gaminio</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>ACK</strong><span class="trik-term-note">)</span></span></span> – kai parinktis pažymėta, „FLEXi” SP3 vartotojui siųs SMS žinutes su **atsakymo SMS tekstu** apie siųstos komandos įvykdymą.

- <span class="trik-term"><span class="trik-term-app"><strong>Peradresuoti SMS iš nežinomų numerių</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>FWD</strong><span class="trik-term-note">)</span></span></span> – pažymėkite parinktį, jei norite vartotojui persiųsti SMS žinutes, gautas ne iš sistemos vartotojų (pvz., SIM kortelės sąskaitos likutį, atsitiktinius reklaminius pranešimus ir t. t.).

#### RFID pakabukų (kortelių) registravimas

=== "Protegus app"

    Atidarykite **Vartotojai ir pranešimai → Vartotojai**, paspauskite vartotoją, į lauką **Pakabuko kodas** įrašykite RFID pakabuko (kortelės) ID numerį ir paspauskite **Išplėstiniai nustatymai → Įrašyti**.

=== "TrikdisConfig"

    RFID pakabukų (kortelių) registravimą galima atlikti programoje *TrikdisConfig* įvedant jų ID numerius į lauką Pakabuko kodas. Nuspauskite mygtuką Įrašyti \[F5\], kad RFID pakabukų (kortelių) sąrašas būtų įrašytas į centralę.

--8<-- "lt/faq/index.md:sp3-wiegand-reader-door-output"

<img alt="RFID kortelė, kurios ties apatiniu kraštu išspausdintas ID numeris apibrėžtas raudonai." src="./image62.webp" style="width:2.3833377077865268in;height:1.5166699475065617in" />

#### Kontaktinių (iButton) raktų registravimas

Kontaktinių raktų registravimas skaitytuvu TM17.

1.  Jei sąrašas **Pakabuko kodas** tuščias, pirmas priregistruotas raktas įrašomas į pirmąją sąrašo eilutę ir jam priskiriama „**Pagrindinio rakto“** funkcija.

2.  Norint įjungti kontaktinių raktų registravimo režimą, reikia „**Pagrindinį raktą**“ priglausti prie raktų skaitytuvo „akies“ ir palaikyti jį ne trumpiau kaip 10 sekundžių. Kai įsijungs registravimo režimas, skaitytuvo TM17 LED indikatorius „*State“* (liet. būsena) pradės mirksėti žaliai.

3.  Kad priregistruotumėte vartotojų raktus, vieną po kito raktus priglauskite ir palaikykite prie skaitytuvo „akies“. Rakto priregistravimą žymės 3 garsiniai skaitytuvo signalai.

4.  Baigus registruoti kontaktinius (*iButton*) vartotojų raktus, vėl „**Pagrindinį raktą“** priglauskite prie skaitytuvo „akies“, kad išjungtumėte registravimo režimą. Kai registravimo režimas išsijungs, nustos mirksėti skaitytuvo TM17 LED indikatorius „*State“.*

5.  Norint ištrinti visus raktus (ir pagrindinį), reikia palaikyti **„Pagrindinį raktą“** priglaudus prie skaitytuvo ne trumpiau kaip 20 s.

Kontaktinių raktų registravimas su skaitytuvu CZ-Dallas.

1.  Jei sąrašas **Pakabuko kodas** tuščias, pirmas priregistruotas raktas įrašomas į pirmąją sąrašo eilutę ir jam priskiriama „**Pagrindinio rakto“** funkcija.

2.  Norint įjungti kontaktinių raktų registravimo režimą, reikia „**Pagrindinį raktą**“ priglausti prie raktų skaitytuvo „akies“ ir palaikyti jį ne trumpiau kaip 10 sekundžių.

3.  Kad priregistruotumėte vartotojų raktus, vieną po kito raktus priglauskite ir palaikykite prie skaitytuvo „akies“.

4.  Baigus registruoti kontaktinius (*iButton*) vartotojų raktus, vėl „**Pagrindinį raktą“** priglauskite prie skaitytuvo „akies“, kad išjungtumėte registravimo režimą.

5.  Norint ištrinti visus raktus (ir pagrindinį), reikia palaikyti **„Pagrindinį raktą“** priglaudus prie skaitytuvo ne trumpiau kaip 20 s.

!!! warning "Svarbu"
    „Pagrindinio rakto” paskirtis – kitiems kontaktiniams raktams registruoti. Naudojant „Pagrindinį raktą” komandų (ARM/DISARM) vykdymas turės uždelsimą.

**Protegus2**

=== "Protegus app"

    Atidarykite **Vartotojai ir pranešimai → Protegus2**.

    ![Programėlė Protegus, „Vartotojai ir pranešimai → Protegus2“: Įjungti Protegus2 aplikaciją įjungta, Įgalinti lygiagrečius pranešimus įjungta, Protegus2 cloud prieigos kodas paslėptas.](./protegus-app/sp3-users-cloud-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    **Skirtukas „Protegus“**
    {: .trik-tab-title }

    <img alt="TrikdisConfig lango Vartotojai ir pranešimai skirtukas Protegus. Grupėje Mobilioji aplikacija pažymėti Įgalinti jungimąsi ir Lygiagretus siuntimas; lauke Aplikacijos prieigos kodas įrašyta 123456." src="./image63.webp" style="width:7.086614173228346in;height:1.7283464566929134in" />

**Parinkčių grupė „Mobilioji aplikacija“**

- <span class="trik-term"><span class="trik-term-app"><strong>Įjungti Protegus2 aplikaciją</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Įgalinti jungimąsi</strong><span class="trik-term-note">)</span></span></span> – Protegus serviso įjungimas, „FLEXi” SP3 galės keistis duomenimis su Protegus2 programėle ir bus galima su TrikdisConfig atlikti konfigūravimą nuotoliniu būdu.

- <span class="trik-term"><span class="trik-term-app"><strong>Įgalinti lygiagrečius pranešimus</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Lygiagretus siuntimas</strong><span class="trik-term-note">)</span></span></span> – pažymėkite langelį ir bus leidžiama vienu metu perduoti pranešimus pagrindiniu kanalu (į CSP) ir į Protegus2.

- <span class="trik-term"><span class="trik-term-app"><strong>Protegus2 cloud prieigos kodas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Aplikacijos prieigos kodas</strong><span class="trik-term-note">)</span></span></span> – 6 skaitmenų prisijungimo prie Protegus2 kodas (gamyklinis kodas - 123456).

**SMS atsakymų tekstai**

=== "Protegus app"

    Atidarykite **Vartotojai ir pranešimai → SMS pranešimų tekstas** ir paspauskite atsakymą, kurio tekstą norite pakeisti.

    ![Programėlė Protegus, „Vartotojai ir pranešimai → SMS pranešimų tekstas“: Komanda įvykdyta – Command done, Neteisingas slaptažodis – Wrong password, Neteisinga komanda – Wrong command, Neteisingi duomenys – Wrong data.](./protegus-app/sp3-users-sms-phone.webp){ .trik-mob-img }

    Programėlėje yra tik šie keturi atsakymai. Pranešimų apie zonų ir išėjimų būseną tekstai keičiami tik su TrikdisConfig.

=== "TrikdisConfig"

    **Skirtukas „SMS atsakymo tekstai“**
    {: .trik-tab-title }

    <img alt="TrikdisConfig lango Vartotojai ir pranešimai skirtukas SMS atsakymo tekstai. Grupės Atsakymas SMS žinute lentelėje atsakymų tipams Komanda įvykdyta, Neteisingas slaptažodis, Neteisingi duomenys ir Neteisinga komanda priskirti redaguojami SMS žinutės tekstai anglų kalba." src="./image64.webp" style="width:7.086614173228346in;height:2.437007874015748in" />

**Parinkčių grupė „Atsakymas SMS žinute“**

- Atsakymų į SMS žinutėmis siųstas valdymo komandas tekstus galima keisti (programoje TrikdisConfig – stulpelyje **SMS žinutės tekstas**). Atsakymai **Komanda įvykdyta**, **Neteisingas slaptažodis**, **Neteisingi duomenys** ir **Neteisinga komanda** yra ir programėlėje, ir TrikdisConfig, o **Zonos įvykis**, **Zonos atsistatymas**, **Išėjimo suveikimas** ir **Išėjimo atsistatymas** keičiami *tik programoje TrikdisConfig*.

### Langas „Moduliai“

**Klaviatūros**

=== "Protegus app"

    Atidarykite **Plėtikliai → Klaviatūros**. Viršuje yra grupė **Klaviatūros nustatymai**, o po ja – sąrašas **Klaviatūros** su visomis centralės rastomis klaviatūromis, jų tipu ir serijos numeriu. Paspaudę klaviatūrą galite pasirinkti, kokias sritis ji valdo, arba pašalinti ją mygtuku **Pašalinti**.

    <span class="trik-mob-pair">
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Programėlė Protegus, „Plėtikliai → Klaviatūros“, viršus: centralės kortelė; Klaviatūros nustatymai: Klaviatūros tipas Paradox/Protegus, Papildomas &quot;Wiegand&quot; 1IO/2IO išjungta, Prievartos (duress) kodo tipas – 0 vietoj pirmojo skaitmens, Įjungimas be kodo įjungta, Neteisingi kodai iki blokavimo 3, Blokavimo laikas 1 min, Panikos aliarmo tipas, Medicininės pagalbos aliarmo tipas ir Gaisro aliarmo tipas – Tylus, Žemos įtampos skaitytuvas (1IO/2IO) išjungta ir papilkinta, Naudoti piršto skaitytuvą, Nekeiskite simbolių rinkinio ir Pertraukiamas įėjimo garsas išjungta." src="./protegus-app/sp3-keypads-1-phone.webp" /><span class="trik-mob-pair__caption">Klaviatūros nustatymai</span></span>
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Programėlė Protegus, „Plėtikliai → Klaviatūros“, apačia: sąraše FLEXi LCD Button klaviatūra 52001A3C ir septynios tuščios vietos 00000000." src="./protegus-app/sp3-keypads-2-phone.webp" /><span class="trik-mob-pair__caption">Klaviatūrų sąrašas</span></span>
    </span>

    ![Programėlė Protegus, FLEXi LCD Button klaviatūros langas su mygtuku Pašalinti: Serijinis 52001A3C, Area 1 ir Area 2 įjungtos, Area 3–Area 8 išjungtos, mygtukas Gerai.](./protegus-app/sp3-keypad-phone.webp){ .trik-mob-img }

    Programėlėje galima pasirinkti šiuos klaviatūros tipus: **Išjungta**, **"Paradox"/Protegus**, **"Wiegand" skaitytuvas** ir **"Crow" CR Icon/LCD (ST)**. „Crow“ nesiūloma, kai revizija baigiasi 4, o programinės įrangos versija yra 1.18 arba naujesnė. Klaviatūros sričių jungikliai rodomi, kai pasirinktas „Crow“ tipas, o kai revizija baigiasi 4 ir versija yra 1.19 arba naujesnė – klaviatūroms, kurių serijos numeris prasideda 52, 51, 1E arba 1D.

    **6-skaitmenų naudotojo kodas** veikia nuo programinės įrangos versijos 1.24, **Žemos įtampos skaitytuvas (1IO/2IO)**, **Naudoti piršto skaitytuvą** ir **Nekeiskite simbolių rinkinio** – nuo 1.15, **Pertraukiamas įėjimo garsas** – nuo 1.17. **Žemos įtampos skaitytuvas (1IO/2IO)** galima keisti tik įjungus **Papildomas "Wiegand" 1IO/2IO**.

=== "TrikdisConfig"

    **Skirtukas „Klaviatūros“**
    {: .trik-tab-title }

    <img alt="TrikdisConfig lango Moduliai skirtukas Klaviatūros. Kairėje klaviatūrų lentelė su laukais Serijos nr., Klaviatūros tipas, Sritis ir Pašalinti. Dešinėje Klaviatūros parametrai: Klaviatūros tipas Paradox/Proteg, Greitas įjungimas įjungtas, Neteisingi kodai iki blokavimo 3, Blokavimo laikas 1 min, Pavojaus tipas, Medicinos tipas ir Gaisro tipas – Tylus." src="./image65.webp" style="width:7.086614173228346in;height:3.6496062992125986in" />

- <span class="trik-term"><span class="trik-term-app"><strong>Serijinis</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Serijos Nr</strong><span class="trik-term-note">)</span></span></span> – klaviatūros serijinis numeris, kurį centralė aptinka automatiškai. Norint ištrinti klaviatūrą, reikia nuspausti „**Pašalinti**“. Programoje TrikdisConfig taip pat galima įrašyti nulius.

- **Klaviatūros tipas** – klaviatūros tipas, kurį nuskaito centralė.

- **Sritis** – galima nurodyti, kurias sritis galės valdyti klaviatūra (galioja tik šioms klaviatūroms: FLEXi SK LCD, FLEXi SK LED, SK LCD Button, SK LED Button).

- **Pašalinti** – nuspaudus mygtuką iš sąrašo bus pašalinta klaviatūra.

<strong>Parinkčių grupė „</strong><span class="trik-term"><span class="trik-term-app"><strong>Klaviatūros nustatymai</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Klaviatūros parametrai</strong><span class="trik-term-note">)</span></span></span><strong>“</strong>

- **Klaviatūros tipas** – nurodykite klaviatūros tipą (Paradox/Protegus, Wiegand skaitytuvas, Crow CR Icon/LCD (ST)), kuris bus prijungtas prie centralės (GRN, YEL gnybtų).

- <span class="trik-term"><span class="trik-term-app"><strong>Papildomas "Wiegand" 1IO/2IO</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Papildomas Wiegand skaitytuvas</strong><span class="trik-term-note">)</span></span></span> – pažymėkite lauką jei bus prijungtas papildomas RFID kortelių skaitytuvas. Papildomas skaitytuvas jungiamas prie **IO1** ir **IO2** gnybtų, kurių šiuo atveju nebus galima naudoti kaip įėjimų arba išėjimų.

- <span class="trik-term"><span class="trik-term-app"><strong>6-skaitmenų naudotojo kodas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>6 skaitmenų klaviatūros kodas</strong><span class="trik-term-note">)</span></span></span> – pažymėkite langelį ir vartotojo klaviatūros kodas bus 6 skaitmenų ilgio. Jei esamas kodas buvo 4 skaitmenų tai papildomai bus naudojami pirmi du esamo kodo skaitmenys (kodas 1234 taps 123412). Visi 4 skaitmenų vartotojų kodai bus pakeisti pagal aprašytą metodą.

- <span class="trik-term"><span class="trik-term-app"><strong>Prievartos (duress) kodo tipas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Įsibrovimo kodo tipas</strong><span class="trik-term-note">)</span></span></span> – pasirinkite prievartos kodo tipą. Jei esate priversti įjungti ar išjungti sistemos apsaugą, įvedę prieigos kodą su prievartos parinktimi, sistema įjungs arba išjungs apsaugą ir nedelsdama perduos tylųjį perspėjimą į CSP.

- <span class="trik-term"><span class="trik-term-app"><strong>Įjungimas be kodo</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Greitas įjungimas</strong><span class="trik-term-note">)</span></span></span> – naudojami mygtukai ARM, STAY, SLEEP greitam apsaugos sistemos įjungimui be kodo įvedimo.

- **Neteisingi kodai iki blokavimo** – nurodykite neteisingai įvedamų kodų skaičių, po kurio klaviatūra bus užblokuota.

- **Blokavimo laikas** – įrašykite klaviatūros blokavimo laiką.

- <span class="trik-term"><span class="trik-term-app"><strong>Panikos aliarmo tipas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Pavojaus tipas</strong><span class="trik-term-note">)</span></span></span> – nurodykite koks bus pavojaus signalas (<span class="trik-term"><span class="trik-term-app"><strong>Girdimas / Tylus / Išjungta</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Garsinis / Tylus / Išjungta</strong><span class="trik-term-note">)</span></span></span>), jei bus nuspausti **Pavojaus** funkciniai klavišai klaviatūroje. Kai yra nustatytas <span class="trik-term"><span class="trik-term-app"><strong>Girdimas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Garsinis</strong><span class="trik-term-note">)</span></span></span> pavojaus signalas, į Protegus2 ir CSP (centralizuotas stebėjimo pultas) yra siunčiami pavojaus pranešimai, o centralėje bus įjungtas garsinis signalas klaviatūroje ir įjungta sirena. Kai yra nustatytas **Tylus** pavojaus signalas, į Protegus2 ir CSP yra siunčiami pavojaus pranešimai, o centralėje bus išjungti garsiniai signalai. Jei nustatyta **Išjungta** – tai į Protegus2 ir CSP pavojaus pranešimas nesiunčiamas.

- <span class="trik-term"><span class="trik-term-app"><strong>Medicininės pagalbos aliarmo tipas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Medicinos tipas</strong><span class="trik-term-note">)</span></span></span> - nurodykite koks bus pavojaus signalas (<span class="trik-term"><span class="trik-term-app"><strong>Girdimas / Tylus / Išjungta</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Garsinis / Tylus / Išjungta</strong><span class="trik-term-note">)</span></span></span>), jei bus nuspausti **Medicinos** funkciniai klavišai klaviatūroje. Kai yra nustatytas <span class="trik-term"><span class="trik-term-app"><strong>Girdimas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Garsinis</strong><span class="trik-term-note">)</span></span></span> pavojaus signalas, į Protegus2 ir CSP yra siunčiami pavojaus pranešimai, o centralėje bus įjungtas garsinis signalas klaviatūroje ir įjungta sirena. Kai yra nustatytas **Tylus** pavojaus signalas, į Protegus2 ir CSP yra siunčiami pavojaus pranešimai, o centralėje bus išjungti garsiniai signalai. Jei nustatyta **Išjungta** – tai į Protegus2 ir CSP pavojaus pranešimai nesiunčiami.

- <span class="trik-term"><span class="trik-term-app"><strong>Gaisro aliarmo tipas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Gaisro tipas</strong><span class="trik-term-note">)</span></span></span> - nurodykite koks bus pavojaus signalas (<span class="trik-term"><span class="trik-term-app"><strong>Girdimas / Tylus / Išjungta</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Garsinis / Tylus / Išjungta</strong><span class="trik-term-note">)</span></span></span>), jei bus nuspausti **Gaisro** funkciniai klavišai klaviatūroje. Kai yra nustatytas <span class="trik-term"><span class="trik-term-app"><strong>Girdimas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Garsinis</strong><span class="trik-term-note">)</span></span></span> pavojaus signalas, į Protegus2 ir CSP yra siunčiami pavojaus pranešimai, o centralėje bus įjungtas garsinis signalas klaviatūroje ir įjungta sirena. Kai yra nustatytas **Tylus** pavojaus signalas, į Protegus2 ir CSP yra siunčiami pavojaus pranešimai, o centralėje bus išjungti garsiniai signalai. Jei nustatyta **Išjungta** – tai į Protegus2 ir CSP pavojaus pranešimai nesiunčiami.

- **Žemos įtampos skaitytuvas (1IO/2IO)** – pažymėkite langelį, kad pakeistumėte ryšio protokolą tarp apsaugos centralės ir skaitytuvo, jei prijungtas RFID skaitytuvas neveikia.

- <span class="trik-term"><span class="trik-term-app"><strong>Naudoti piršto skaitytuvą</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Leisti pirštų antspaudus</strong><span class="trik-term-note">)</span></span></span> – pažymėkite langelį, jei bus prijungtas pirštų antspaudų skaitytuvas su Wiegand 26/34 protokolu.

- <span class="trik-term"><span class="trik-term-app"><strong>Nekeiskite simbolių rinkinio</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Nekeisti koduotės</strong><span class="trik-term-note">)</span></span></span> - pažymėkite langelį, jei nenorite keisti SK-LCD TouchPad klaviatūros zonų ir sričių pavadinimų teksto kodavimo.

- **Pertraukiamas įėjimo garsas** - pažymėkite langelį ir klaviatūros įėjimo delsos pyptelėjimas bus su pertraukimais.

**RS485 moduliai**

=== "Protegus app"

    Atidarykite **Plėtikliai → RS485 moduliai** ir paspauskite modulį, o jei norite pridėti naują – laisvą eilutę **&lt;Pridėti modulį&gt;**. Jei programinės įrangos versija 1.23 arba naujesnė, paspaudus **Atnaujinti** prie kiekvieno modulio parodomas signalo stiprumas ir maitinimo įtampa.

    ![Programėlė Protegus, „Plėtikliai → RS485 moduliai“: mygtukas Atnaujinti; RF-LORA 0A13F7, signalas 92 %, 12.1 V; iO-8 išplėtėjas 0B2C51, 78 %, 12 V; E485 komunikatorius 0C3D82, signalas N/A, 12 V; penkios laisvos eilutės moduliui pridėti.](./protegus-app/sp3-rs485-phone.webp){ .trik-mob-img }

    ![Programėlė Protegus, antrojo modulio langas: Įrenginys – iO-8 išplėtėjas, Programinės įrangos (FW) versija 1.10, Serijinis numeris 0B2C51, Plėtiklio pavadinimas Garage ir mygtukas Gerai.](./protegus-app/sp3-rs485-module-phone.webp){ .trik-mob-img }

    Kokius modulius galima pasirinkti, priklauso nuo centralės revizijos ir programinės įrangos versijos. Komunikatorių E485, SF485, RF-S8/S9 ir PSTN galima pridėti tik po vieną. **Priskirta sritis** rodoma tik skaitytuvui TM17.

=== "TrikdisConfig"

    **Skirtukas „RS485 moduliai“**
    {: .trik-tab-title }

    <img alt="TrikdisConfig lango Moduliai skirtukas RS485 moduliai. Atvertas pirmos eilutės lauko Modulis sąrašas: Nenaudojamas, iO plėtiklis, iO-WL bevielis plėtiklis, iO-8 plėtiklis, E485 komunikatorius, T16 komunikatorius, SF485 komunikatorius, iO-MO plėtiklis, iO-LORA plėtiklis, iO8-LORA plėtiklis ir PB-LORA Panikos mygtukas." src="./image66.webp" style="width:7.086614173228346in;height:2.9803149606299213in" />

**Parinkčių grupė „RS485 moduliai“**

- **ID** – modulio eilės numeris.

- <span class="trik-term"><span class="trik-term-app"><strong>Įrenginys</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Modulis</strong><span class="trik-term-note">)</span></span></span> – pasirinkite naudojamą modulį (moduliai iO, iO-WL, TM17, iO-8, RF-SH, E485, T16, SF485, iO-MO, iO-LORA, iO8-LORA, PB-LORA, REL-LORA, RF-LORA, RF-HW, RF-S8) iš modulių sąrašo.

- <span class="trik-term"><span class="trik-term-app"><strong>Serijinis numeris</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Serijos Nr.</strong><span class="trik-term-note">)</span></span></span> – įrašykite privalomą šešioliktainį serijos numerį (0–9, A–F), kuris pateikiamas lipdukuose ant modulio korpuso ir pakuotės.

- <span class="trik-term"><span class="trik-term-app"><strong>Priskirta sritis</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Sritis</strong><span class="trik-term-note">)</span></span></span> – modulio priskyrimas sričiai (TM17 rodys tos srities, kuriai jis priskirtas, būseną, taip pat ir šiai sričiai priskirtų zonų būsenas).

- <span class="trik-term"><span class="trik-term-app"><strong>Plėtiklio pavadinimas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Pavadinimas</strong><span class="trik-term-note">)</span></span></span> – galite suteikti moduliui pavadinimą.

- <span class="trik-term"><span class="trik-term-app"><strong>Programinės įrangos (FW) versija</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Mikroprogramos versija</strong><span class="trik-term-note">)</span></span></span> – bus rodoma modulio mikroprogramos versija, kai „FLEXi” SP3 suras prijungtą modulį.

**E485 parametrai**

=== "Protegus app"

    Programėlėje E485 tinklo nustatymai yra paties E485 komunikatoriaus lange: atidarykite **Plėtikliai → RS485 moduliai** ir paspauskite **E485 komunikatorius**.

    ![Programėlė Protegus, trečiojo modulio langas: Įrenginys – E485 komunikatorius, Programinės įrangos (FW) versija 1.02, Serijinis numeris 0C3D82, Plėtiklio pavadinimas E485, DHCP režimas įjungtas, Statinis IP, Potinklis ir Numatytasis "gateway" 0.0.0.0, mygtukas Gerai.](./protegus-app/sp3-rs485-e485-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    **Skirtukas „E485 parametrai“**
    {: .trik-tab-title }

    <img alt="TrikdisConfig langas „Moduliai“, skirtukas „E485 parametrai“. Skiltyje „Komunikatoriaus tinklo nustatymai“ pažymėtas „DHCP režimas“; laukuose „Statinis IP“, „Potinklio kaukė“ ir „Numatytasis šliuzas“ nurodyta 0.0.0.0." src="./image67.webp" style="width:7.086614173228346in;height:2.0866141732283463in" />

- **DHCP režimas** – modulio E485 registracijos prie LAN tinklo režimas (rankinis arba automatinis). Pažymėjus langelį (automatinis registracijos režimas), centralė „FLEXi” SP3 automatiškai nuskaitys tinklo nustatymus (potinklio kaukę, šliuzą) ir jai bus priskirtas IP adresas.

- **Statinis IP** – statinis IP adresas įrašomas pasirinkus rankinį registracijos režimą.

- <span class="trik-term"><span class="trik-term-app"><strong>Potinklis</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Potinklio kaukė</strong><span class="trik-term-note">)</span></span></span> – potinklio kaukė įrašoma pasirinkus rankinį registracijos režimą.

- <span class="trik-term"><span class="trik-term-app"><strong>Numatytasis "gateway"</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Numatytasis šliuzas</strong><span class="trik-term-note">)</span></span></span> - tinklų sietuvo adresas įrašomas pasirinkus rankinį registracijos režimą.

### Langas „Bevieliai jutikliai“

=== "Protegus app"

    Atidarykite **Belaidžiai įrenginiai**. Sąraše rodoma kiekvieno bevielio įrenginio baterijos įtampa ir signalo stiprumas; paspaudus įrenginį atidaromi jo parametrai. Norėdami nuskaityti esamą baterijų ir signalo lygį, paspauskite **Atnaujinti** (mygtuko nėra, kai revizija baigiasi 1).

    ![Programėlė Protegus, „Belaidžiai įrenginiai“, skirtukas „Davikliai“: pranešimas, kad nustatymai pakeisti ir juos reikia įrašyti; mygtukai Pridėti ir Atnaujinti; 1 Corner Pir 403117, 3.05 V, 86 %; 2 Magnet 403542, 3.10 V, 72 %; 3 Smoke 404018, 3.00 V, 64 %; 4 Remote control 405233, 2.95 V, 78 %; 5–11 vietos laisvos (Disabled).](./protegus-app/sp3-wireless-phone.webp){ .trik-mob-img }

    ![Programėlė Protegus, bevielio jutiklio Corner Pir langas: Įrenginys Corner Pir, Serijinis numeris 403117, RSSI 86 %, Baterija 3.05 V, LED įjungtas, Nejautrumo laikas 10 s, PIR1 jautrumas 10, PIR1 suveikimai 3, mygtukas Gerai.](./protegus-app/sp3-wireless-device-phone.webp){ .trik-mob-img }

    Mygtukas **Atnaujinti** šiuos lygius tik nuskaito. Po to programėlė gali parodyti, kad nustatymai pakeisti, bet nieko įrašyti nereikia. Įrenginio parametrai priklauso nuo jo tipo. Kai revizija baigiasi 4, o programinės įrangos versija yra 1.19 arba naujesnė, programėlė dar rodo **Tikrinimo laikas (min)** – nuo 30 iki 2880 minučių. Jei per šį laiką centralė iš bevielio jutiklio negauna jokio signalo, ji siunčia gedimo įvykį *RF device lost* (Contact ID 381), o jutikliui vėl atsiliepus – *RF device restore*.

=== "TrikdisConfig"

    <img alt="TrikdisConfig lango Bevieliai jutikliai skirtukas Jutikliai. Lentelėje matomi laukai Nr., Įrenginio tipas, Serijos Nr., Sritis, Vartotoj, Klavišas3, Klavišas4 ir Konfigūravimas; matomose eilutėse įrenginio tipas yra Išjungtas." src="./image68.webp" style="width:7.086614173228346in;height:1.7165354330708662in" />

Prijungus RF-LORA modulį „FLEXi” SP3 gali dirbti su firmos „Maximum“ bevieliais jutikliais, sirenomis, valdymo pulteliais.

#### RF-LORA imtuvo registravimas bevielių jutiklių primokymui

Centralės „FLEXi“ SP3 veikimo programa yra 4 revizijos SP3_xxx4_0121.fw (veikimo programos versija 1.21 arba aukštesnė). Centralė gali dirbti su firmos „Maximum“ bevieliais jutikliais, sirenomis, valdymo pulteliais. Prie centralės reikia prijungti bevielių jutiklių imtuvą RF-LORA.

=== "Protegus app"

    1. Įjunkite centralės „FLEXi“ SP3 maitinimą ir palaukite 1 minutę.
    2. Programėlėje Protegus atidarykite **Nustatymai → Išplėstiniai nustatymai** ir paspauskite **Nuskaityti**.
    3. Atidarykite **Plėtikliai → RS485 moduliai**. Jei sąraše yra **RF-LORA**, paspauskite jį: jei rodoma **Programinės įrangos (FW) versija**, modulis jau priregistruotas ir daugiau nieko daryti nereikia.
    4. Paspauskite **&lt;Pridėti modulį&gt;**, lauke **Įrenginys** pasirinkite **RF-LORA**, į lauką **Serijinis numeris** įrašykite RF-LORA serijos numerį (jį rasite ant gaminio ir pakuotės etiketės) ir paspauskite **Gerai**.
    5. Paspauskite **Išplėstiniai nustatymai → Įrašyti**.
    6. Palaukite 1 minutę, kol „FLEXi“ SP3 ir RF-LORA susijungs, tada paspauskite **Nuskaityti**.
    7. Lange **Plėtikliai → RS485 moduliai** paspauskite RF-LORA eilutę. Jei rodoma **Programinės įrangos (FW) versija**, modulis priregistruotas.

=== "TrikdisConfig"

    1.  Įjunkite maitinimą centralei „FLEXi“ SP3.

    2.  Palaukite 1 minutę.

    3.  Paleiskite ***TrikdisConfig**.*

    4.  Prijunkite „FLEXi” SP3 per USB Mini-B kabelį (SP3_8xx plokštėms – USB Type-C) prie kompiuterio.

    5.  **„Modulių“** sąraše turi atsirasti **„RF-LORA imtuvas“**, jo serijos numeris ir mikroprogramos versija**.** Jei matote RF-LORA siųstuvo-imtuvo programinės įrangos versiją, galite praleisti 6–13 veiksmus.

        <img alt="TrikdisConfig lango Moduliai skirtukas RS485 moduliai. Raudonu rėmeliu pažymėtoje pirmoje eilutėje Modulis yra RF-LORA imtuvas, Sritis 1, o Mikroprogramos versija RF-Lora 433 02.39." src="./image69.webp" style="width:7.086614173228346in;height:1.7480314960629921in" />

    6.  Jei RF-LORA imtuvas neatsirado, tai reikia **„Modulių“** sąraše išsirinkti **„RF-LORA imtuvą“.**

    7.  Lauke **„Serijos Nr.“** įrašykite gaminio RF-LORA serijos numerį. Serijos numerį rasite ant gaminio ir pakuotės etiketės.

        <img alt="TrikdisConfig lango Moduliai skirtukas RS485 moduliai. Raudonu rėmeliu pažymėtoje pirmoje eilutėje pasirinktas Modulis RF-LORA imtuvas, užpildytas laukas Serijos Nr., nustatyta Sritis 1; Mikroprogramos versija nerodoma." src="./image70.webp" style="width:7.086614173228346in;height:1.7401574803149606in" />

    8.  Nuspauskite **Įrašyti \[F5\]**.

    9.  Ištraukite USB kabelį.

    10.  Palaukite 1 minutę, kad „FLEXi” SP3 ir RF-LORA susijungtų tarpusavyje.

    11.  Prijunkite USB Mini-B kabelį (SP3_8xx plokštėms – USB Type-C) prie „FLEXi” SP3.

    12.  Nuspauskite **Skaityti \[F4\]**.

    13.  Lange „**Moduliai**“ rodoma RF-LORA mikroprogramos versija.

        <img alt="TrikdisConfig lango Moduliai skirtukas RS485 moduliai. Raudonu rėmeliu pažymėtoje pirmoje eilutėje Modulis yra RF-LORA imtuvas, Sritis 1, o Mikroprogramos versija RF-Lora 433 02.39." src="./image69.webp" style="width:7.086614173228346in;height:1.7480314960629921in" />

    14. Modulis RF-LORA priregistruotas prie „FLEXi” SP3.

    15. Ištraukite USB kabelį.

    16. Nuspauskite **„Atsijungti“**.

        <img alt="TrikdisConfig lango Moduliai skirtukas RS485 moduliai. Pirmoje eilutėje rodomas RF-LORA imtuvas ir jo Mikroprogramos versija RF-Lora 433 02.39; viršuje raudonu rėmeliu pažymėtas mygtukas Atsijungti." src="./image71.webp" style="width:7.086614173228346in;height:1.7559055118110236in" />

    17. Palaukite 1 minutę.

#### Nuotolinė bevielių jutiklių registracija

=== "Protegus app"

    Programėlė prie centralės visada jungiasi nuotoliniu būdu, todėl centralė turi būti prisijungusi prie interneto.

    1. Įdėkite baterijas į bevielius jutiklius. Modulis RF-LORA turi būti ne arčiau kaip 1 m nuo jutiklių.
    2. Atidarykite **Belaidžiai įrenginiai** ir paspauskite **Pridėti**. Programėlė parodys **Laukiama jutiklių**, o RF-LORA modulio indikatorius **„DATA/TROUBLE“** mirksės žaliai / raudonai. Jei programėlė parašo, kad operacija nutraukiama, patikrinkite, ar visų sričių apsauga išjungta ir ar sistemoje nėra gedimų, ir bandykite dar kartą.
    3. Paspauskite jutiklio mygtuką „**TAMPER**“.

        <img alt="Atviro bevielio jutiklio galinės dalies brėžinys. Raudona rodyklė su užrašu „Tamperis“ rodo spyruoklinį tamperio jungiklį viršuje kairėje." src="./image76.webp" style="width:1.8233366141732283in;height:2.37667104111986in" />

    4. Kai programėlė ras jutiklį („Primokytas įrenginys“), lauke **Priskirkite zonai** pasirinkite laisvą zoną, o lauke **Pasirinkite zonos tipą** – jos paskirtį. Pridedant kitus įrenginius, pvz., sireną ar pultelį, vietoj zonos gali reikėti nurodyti išėjimą, sritį arba vartotoją.
    5. Jei reikia pridėti dar vieną jutiklį, paspauskite jo mygtuką „**TAMPER**“ ir taip pat pasirinkite zoną ir jos paskirtį.
    6. Paspauskite **Sustabdyti pridėjimą**, tada **Išplėstiniai nustatymai → Įrašyti**.
    7. Lange **Zonos** patikrinkite, ar jutikliai priskirti reikiamoms zonoms ir sritims.

    Norėdami pašalinti bevielį įrenginį, atidarykite jį lange **Belaidžiai įrenginiai**, lauke **Įrenginys** pasirinkite **Išjungta**, paspauskite **Gerai**, tada **Išplėstiniai nustatymai → Įrašyti**.

=== "TrikdisConfig"

    Dabar atliksime nuotolinį prisijungimą su TrikdisConfig prie centralės „FLEXi“ SP3.

    !!! warning "Svarbu"
        Nuotolinis konfigūravimas veiks tik tuomet, kai „FLEXi” SP3:

        1.  Įstatyta aktyvuota SIM kortelė ir įvestas arba išjungtas PIN kodas
            arba prijungtas prie WiFi tinklo.

        2.  Jei naudojama SIM kortelė, joje įjungtas mobilusis internetas.

        3.  Įjungta „Protegus servisas" paslauga.

        4.  Įjungtas maitinimas („**PWR**" LED mirksi žaliai).

        5.  Prisiregistravęs prie tinklo („**NET**" LED šviečia žaliai ir mirksi
            geltonai).

    TrikdisConfig lauke **„Nuotolinė prieiga“** įveskite centralės „FLEXi“ SP3 „**Unikalus ID“** numerį. Šį numerį rasite ant įrenginio pakuotės ir centralės plokštės.

    <img alt="TrikdisConfig lango „Nuotolinė prieiga“ skiltis. Prisijungimui prie centralės pažymėti laukas „Unikalus ID“ ir mygtukas „Konfigūravimas“." src="./image72.webp" style="width:7.086614173228346in;height:2.031496062992126in" />

    Paspauskite **„Konfigūravimas“**.

    Atsidariusiame lange paspauskite **Skaityti \[F4\]**. Programai paprašius, įveskite administratoriaus arba montuotojo kodą.

    Pereikite į langą **„Bevieliai jutikliai“**.

    <img alt="TrikdisConfig programos langas 'Bevieliai jutikliai', skirtukas 'Jutikliai'. Virš tuščio jutiklių sąrašo yra mygtukas 'Jutiklių primokymas'." src="./image73.webp" style="width:7.086614173228346in;height:1.7401574803149606in" />

    Paspauskite **„Jutiklių primokymas“**.

    <img alt="TrikdisConfig programos langas 'Bevieliai jutikliai', skirtukas 'Jutikliai'. Raudonai pažymėtas mygtukas 'Jutiklių primokymas'." src="./image74.webp" style="width:7.086614173228346in;height:1.7401574803149606in" />

    Bevielių jutiklių registravimą galima atlikti visiems iš karto. Įdėkite į bevielius jutiklius (PIR, magnetinis kontaktas, vandens nuotėkio jutiklis, dūmų jutiklis, sirena) baterijas.

    Registruojant jutiklius *RF-LORA* modulis turi būti ne arčiau 1 m atstumu nuo jutiklių.

    1.  RF-LORA modulyje pradės mirksėti LED indikatorius **„DATA/TROUBLE“** žaliai / raudonai.

    2.  RF-LORA modulis perėjo į primokymo režimą. TrikdisConfig atvers programos primokymo langą.

        <img alt="TrikdisConfig langas 'Primokymas': primokymas pradėtas; prašoma įdėti baterijas į naują jutiklį ir palaukti, kol jis baigs inicijuotis. Apačioje yra mygtukas 'Sustabdyti'." src="./image75.webp" style="width:3.7401574803149606in;height:2.3503937007874014in" />

    3.  Nuspauskite „**TAMPER**“ mygtuką jutiklyje.

        <img alt="Atviro bevielio jutiklio galinės dalies brėžinys. Raudona rodyklė su užrašu „Tamperis“ rodo spyruoklinį tamperio jungiklį viršuje kairėje." src="./image76.webp" style="width:1.8233366141732283in;height:2.37667104111986in" />

    4.  RF-LORA modulyje **„DATA/TROUBLE“** indikatorius trumpam užsidegs žalia spalva (tai reiškia, kad jutiklis priregistruotas). Po kelių sekundžių indikatorius “**DATA/TROUBLE**” vėl mirksės žaliai/raudonai.

    5.  TrikdisConfig atvers naują langą, kur reikia priskirti bevieliui jutikliui **„Zonos numerį“**, **„Zonos paskirtį“**.

    6.  Paspauskite **„Išsaugoti“**.

        <img alt="TrikdisConfig langas 'Rastas naujas jutiklis'. Rasto 'Corner PIR' jutiklio laukai: 'Zonos numeris' – 1, 'Zonos paskirtis' – 'Momentinė'; raudonai pažymėtas mygtukas 'Išsaugoti'." src="./image77.webp" style="width:3.0708661417322833in;height:2.173228346456693in" />

    7.  Naujas jutiklis įtrauktas į jutiklių sąrašą.

    8.  Jei reikia primokyti kitą jutiklį, nuspauskite „**TAMPER**“ mygtuką jutiklyje ir atlikite aukščiau aprašytus nustatymus.

    9.  Jei jutiklių primokymas baigtas, nuspauskite **„Sustabdyti“**.

        <img alt="TrikdisConfig lange „Primokymas“ rodomas pranešimas „Rastas naujas jutiklis: ID:1 Corner PIR“ su jutiklio UID. Raudonai pažymėti pranešimas ir mygtukas „Sustabdyti“." src="./image78.webp" style="width:3.7401574803149606in;height:2.6496062992125986in" />

    10. Atsivėrusiame lange paspauskite „**Yes**“. Priregistruoti bevieliai jutikliai bus įrašyti į centralės „FLEXi“ SP3 atmintį. Arba paspauskite „**No**“, jei norite papildomai nustatyti parametrus.

        <img alt="TrikdisConfig patvirtinimo langas 'Išsaugoti' klausia, ar iškart išsaugoti parametrus į įrenginį. Raudonai pažymėtas mygtukas 'Yes'; šalia yra 'No'." src="./image79.webp" style="width:2.7559055118110236in;height:1.2716535433070866in" />

    Palaukite kelias minutes. Nuspauskite mygtuką **Skaityti \[F4\]**.

    Programoje TrikdisConfig lange **„Bevieliai jutikliai“** bus sąrašas priregistruotų bevielių jutiklių. Lauke **„Serijos Nr.“** bus surašyti 7-ženkliai kodai.

    <img alt="TrikdisConfig programos langas 'Bevieliai jutikliai', skirtukas 'Jutikliai'. Pirmoje sąrašo eilutėje raudonai pažymėti priregistruoto 'Corner PIR' jutiklio tipas ir užpildytas laukas 'Serijos Nr.'." src="./image80.webp" style="width:7.086614173228346in;height:1.7322834645669292in" />

    Patikrinkite, ar jutikliai teisingai priskirti apsaugos centralės zonoms ir sritims (langas **„Zonų įėjimai“**).

    <img alt="TrikdisConfig langas „Zonų įėjimai“, skirtukas „Zonų nustatymai“. Pažymėtoje „Zone 1“ eilutėje įėjimo pavadinimas prasideda „Belaidis Corner“, sritis – 1, paskirtis – momentinė, tipas – „EOL_T“." src="./image81.webp" style="width:7.086614173228346in;height:1.7401574803149606in" />

    Jei nustatote zonos **„Tipą“** EOL-T, bus įjungtas jutiklio tamperio stebėjimo režimas.

    Atlikę pakeitimus, nuspauskite **Įrašyti \[F5\]**.

    !!! note
        Bevielių jutiklių ištrynimas iš „FLEXi” SP3 atminties:

        1.  Paleiskite ***TrikdisConfig**.*

        2.  Prijunkite „FLEXi" SP3 per USB Mini-B kabelį (SP3_8xx plokštėms – USB Type-C) prie kompiuterio
            arba prisijunkite prie „FLEXi" SP3 nuotoliniu būdu.
            Nuspauskite mygtuką **Skaityti [F4]**.

        3.  Programoje TrikdisConfig, lango „**Bevieliai jutikliai"**
            lauke „**Įrenginio tipai"**, kur buvo priregistruotas **bevielis
            jutiklis**, nurodykite „**Išjungtas"** ir paspauskite
            **Įrašyti [F5]**. Bevielis jutiklis ištrintas iš „FLEXi" SP3
            atminties.

#### Bevielių jutiklių registravimas be nuotolinės prieigos

Bevielių jutiklių registravimą galima atlikti visiems iš karto. Įdėkite į bevielius jutiklius (PIR, magnetinis kontaktas, vandens nuotėkio jutiklis, dūmų jutiklis, sirena) baterijas. **Registruojant jutiklius *RF-LORA* modulis turi būti ne arčiau 1 m atstumu nuo jutiklių.**

1.  Įsitikinkite, ar imtuvas RF-LORA priregistruotas prie „FLEXi” SP3.

2.  Įjunkite maitinimą centralei.

3.  Nuo RF-LORA imtuvo nuimkite dangtelį.

4.  Nuspauskite ir palaikykite imtuvo RF-LORA modulio mygtuką „**LEARN“**, kol LED indikatorius “**DATA/TROUBLE**” pradės mirksėti žaliai/raudonai.

5.  Atleiskite mygtuką.

6.  Mirksintis žaliai/raudonai LED “**DATA/TROUBLE**“ indikatorius parodo, kad RF-LORA yra bevielių jutiklių registravimo režime.

7.  Nuspauskite „TAMPER“ mygtuką jutiklyje.

    <img alt="Atviro bevielio jutiklio galinės dalies brėžinys. Raudona rodyklė su užrašu „Tamperis“ rodo spyruoklinį tamperio jungiklį viršuje kairėje." src="./image76.webp" style="width:1.8233366141732283in;height:2.37667104111986in" />

8.  RF-LORA modulyje **„DATA/TROUBLE“** indikatorius trumpam užsidegs žalia spalva (tai reiškia, kad jutiklis priregistruotas).

9.  Po kelių sekundžių indikatorius “**DATA/TROUBLE**” vėl mirksės žaliai/raudonai.

10.  Jei reikia primokyti kitą jutiklį, nuspauskite „**TAMPER**“ mygtuką jutiklyje.

11.  Jei jutiklių primokymas baigtas, nuspauskite ir palaikykite mygtuką **„LEARN“,** kol LED indikatorius “**DATA/TROUBLE**” nustos mirksėti žaliai/raudonai. Atleiskite mygtuką **„LEARN“**. Imtuvas RF-LORA išėjo iš registravimo režimo.

Tada patikrinkite rezultatą:

=== "Protegus app"

    1. Paspauskite **Išplėstiniai nustatymai → Nuskaityti** (centralė turi būti prisijungusi prie interneto).
    2. Atidarykite **Belaidžiai įrenginiai**: priregistruoti įrenginiai bus sąraše.
    3. Lange **Zonos** patikrinkite, ar jutikliai priskirti reikiamoms zonoms ir sritims.
    4. Jei ką nors pakeitėte, paspauskite **Išplėstiniai nustatymai → Įrašyti**.

=== "TrikdisConfig"

    1.  Prijunkite USB Mini-B kabelį (SP3_8xx plokštėms – USB Type-C) prie „FLEXi” SP3.

    2.  Paleiskite TrikdisConfig, nuspauskite mygtuką **Skaityti \[F4\]**.

    3.  Programoje TrikdisConfig lange **„Bevieliai jutikliai“** bus sąrašas priregistruotų bevielių jutiklių. Lauke **„Serijos Nr.“** bus surašyti 7-ženkliai kodai.

        <img alt="TrikdisConfig programos langas 'Bevieliai jutikliai', skirtukas 'Jutikliai'. Pirmoje sąrašo eilutėje raudonai pažymėti priregistruoto 'Corner PIR' jutiklio tipas ir užpildytas laukas 'Serijos Nr.'." src="./image80.webp" style="width:7.086614173228346in;height:1.7322834645669292in" />

    4. Patikrinkite, ar jutikliai teisingai priskirti apsaugos centralės zonoms ir sritims (langas **„Zonų įėjimai“**).

        <img alt="TrikdisConfig langas „Zonų įėjimai“, skirtukas „Zonų nustatymai“. Pažymėtoje „Zone 1“ eilutėje įėjimo pavadinimas prasideda „Belaidis Corner“, sritis – 1, paskirtis – momentinė, tipas – „EOL_T“." src="./image81.webp" style="width:7.086614173228346in;height:1.7401574803149606in" />

    5. Atlikę pakeitimus, nuspauskite **Įrašyti \[F5\]**.

    6. Bevieliai jutikliai pilnai priregistruoti.

### Langas „Zonų įėjimai“

**Zonų nustatymai**

=== "Protegus app"

    Atidarykite **Zonos** ir paspauskite zoną. Sąraše prie kiekvienos zonos rodomas jos įėjimas, sritys, paskirtis ir tipas, o jei įėjimas nepriskirtas – **Išjungta**.

    ![Programėlė Protegus, „Zonų nustatymai“: Zone 1 – SP3 1 I/O, Area 1, Momentinė, EOL_T; Zone 2 – SP3 2 I/O, Area 1, Vidinė, EOL; Zone 3–7 – SP3 3–7 I/O, Area 1, Momentinė, EOL; Zone 8–10 – Išjungta; Zone 11 – Bevielis įrenginys Corner Pir ID1, Area 1, Momentinė; Zone 12 – Magnet ID2, Area 1, Įėjimo, NC; Zone 13 – Smoke ID3, Area 1, Gaisro, NC.](./protegus-app/sp3-zones-phone.webp){ .trik-mob-img }

    ![Programėlė Protegus, zonos Zone 1 langas: Terminalas SP3 1 I/O, Priskirta sritims Area 1, Paskirtis Momentinė, Tipas EOL_T, Įjungti varpelį išjungta, Galima atjungti (bypass) įjungta, Nepaisyti jungiant išjungta, Pranešimai į pultą ir Pranešimai į Protegus2 aplikaciją įjungta, Reakcijos laikas 400 ms, CID kodas 130, mygtukas Gerai.](./protegus-app/sp3-zone-phone.webp){ .trik-mob-img }

    Prie iO, iO-WL, iO-MO, iO-LORA ir PB-LORA plėtiklių įėjimų programėlėje galima pasirinkti tik NO arba NC tipą.

=== "TrikdisConfig"

    **Skirtukas „Zonų nustatymai“**
    {: .trik-tab-title }

    <img alt="TrikdisConfig programos langas 'Zonų įėjimai', skirtukas 'Zonų nustatymai'. Lentelėje matomos 1–8 zonos, jų pavadinimai, įėjimai 'SP3 1 I/O'–'SP3 8 I/O', sritis 1, paskirtys ir tipas 'EOL'." src="./image82.webp" style="width:7.086614173228346in;height:2.263779527559055in" />

- **Zonos Nr** – zonos eilės numeris.

- **Pavadinimas** – įrašykite zonos pavadinimą.

- <span class="trik-term"><span class="trik-term-app"><strong>Terminalas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Įėjimas</strong><span class="trik-term-note">)</span></span></span> – galima parinkti, kokį „FLEXi” SP3 ar plėtimo modulio IN įėjimą priskirti zonai.

- <span class="trik-term"><span class="trik-term-app"><strong>Priskirta sritims</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Sritis</strong><span class="trik-term-note">)</span></span></span> – zonos priskyrimas sričiai.

- **Paskirtis** – kiekvienai zonai galima priskirti vieną iš zonos funkcijų:

  - **Įėjimo** – įėjimo durų magnetiniam kontaktui prijungti. Šio tipo zonai yra nustatomi įėjimo ir išėjimo laikai.

Kai įjungiama apsauga, per nustatytą išėjimo laiką galima pažeisti „Įėjimo“ zoną. Jei pasibaigus laikui zona lieka pažeista, įjungiami OUT išėjimų „Sirena“ ir „Blykstė“ signalai ir siunčiamas pranešimas apie apsaugos sistemos suveikimą.

Kai apsauga yra įjungta, „Įėjimo“ zonos pažeidimas pradeda įėjimo laiko skaičiavimą, per kurį turi būti išjungta apsauga. Jei pasibaigus laikui apsauga nebus išjungta, bus įjungti OUT išėjimų „Sirena“ ir „Blykstė“ signalai ir siunčiamas pranešimas apie apsaugos sistemos suveikimą.

- <span class="trik-term"><span class="trik-term-app"><strong>Vidinė</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Vidaus</strong><span class="trik-term-note">)</span></span></span> – judesio jutikliui prie įėjimo durų prijungti.

Kai apsauga įjungta, pažeidus „Vidaus“ zoną, bus įjungiami OUT išėjimų „Sirena“ ir „Blykstė“ signalai ir išsiunčiamas pranešimas apie apsaugos suveikimą.

Jei esant įjungtai apsaugai pirma pažeidžiama „Įėjimo“ zona, per nustatytą įėjimo laiką galima pažeisti ir „Vidaus“ zoną. Per nustatytą įėjimo laiką neišjungus apsaugos bus įjungiami OUT išėjimų „Sirena“ ir „Blykstė“ signalai ir siunčiamas pranešimas apie apsaugos sistemos suveikimą.

- <span class="trik-term"><span class="trik-term-app"><strong>Vidinė (nakties)</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Vidaus (nakties)</strong><span class="trik-term-note">)</span></span></span> – judesio jutikliui prie įėjimo durų prijungti.

Kai apsauga įjungta (ARM režimas), pažeidus „Vidaus (nakties)“ zoną, bus įjungiami OUT išėjimų „Sirena“ ir „Blykstė“ signalai ir išsiunčiamas pranešimas apie apsaugos sistemos suveikimą.

Jei esant įjungtai apsaugai (ARM režimas) pirma pažeidžiama „Įėjimo“ zona, per nustatytą įėjimo laiką galima pažeisti ir „Vidaus (nakties)“ zoną. Per nustatytą įėjimo laiką neišjungus apsaugos bus įjungiami OUT išėjimų „Sirena“ ir „Blykstė“ signalai ir siunčiamas pranešimas apie apsaugos sistemos suveikimą.

Kai apsauga įjungta STAY režimu, „Vidaus (nakties)“ zona nesaugoma.

- **Momentinė** – judesio jutikliams prijungti. Kai apsauga įjungta, pažeidus zoną „Momentinė“, bus įjungiami OUT išėjimų „Sirena“ ir „Blykstė“ signalai ir siunčiamas pranešimas apie apsaugos sistemos suveikimą.

- **Momentinė (nakties)** – judesio jutikliams prijungti. Kai apsauga įjungta (ARM režimas), pažeidus zoną „Momentinė (nakties)“, bus įjungiami OUT išėjimų „Sirena“ ir „Blykstė“ signalai ir siunčiamas pranešimas apie apsaugos sistemos suveikimą. Kai apsauga įjungta STAY režimu, „Momentinė (nakties)“ zona nesaugoma.

- **Gaisro** – gaisro jutikliams prijungti. Pažeidus šią zoną, nedelsiant bus formuojami OUT išėjimų „Sirena“ ir „Blykstė“ signalai bei siunčiamas įvykio pranešimas.

  - **Jungiklis** – kodinei klaviatūrai ar kitam jungikliui prijungti. Jungikliu pažeidus šią zoną, bus perjungtas apsaugos režimas į įjungta arba išjungta. Apsauga įsijungs pasibaigus nustatytam **Išėjimo laikui**.

  - **24 valandų** – stiklo dūžio ir/arba kenkimo (angl. tamper detector) jutikliams prijungti. Pažeidus šią zoną, nedelsiant bus formuojami OUT išėjimų „Sirena“ ir „Blykstė“ signalai bei siunčiamas įvykio pranešimas.

  - **Tylioji** – esant įjungtai apsaugai, pažeidus šią zoną, nedelsiant bus siunčiamas įvykio pranešimas, tačiau „Sirena“ ir „Blykstė“ išėjimų signalai nebus formuojami.

  - <span class="trik-term"><span class="trik-term-app"><strong>Tylioji 24h</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Tylioji 24</strong><span class="trik-term-note">)</span></span></span> – pavojaus mygtukams prijungti. Pažeidus šią zoną, nepriklausomai nuo apsaugos sistemos būsenos, nedelsiant bus siunčiamas įvykio pranešimas, tačiau „Sirena“ ir „Blykstė“ išėjimų signalai nebus formuojami.

- **Tipas** – iš sąrašo pasirinkite prie zonos įėjimo IN prijungtos grandinės tipą: NC – normaliai uždaras kontaktas; NO – normaliai atviras kontaktas; EOL – su varža grandinės gale; EOL_T – su varža grandinės gale ir tamperio stebėjimu; ATZ – dviejų zonų normaliai uždara grandinė su varžomis linijos gale, be tamperio sekimo funkcijos (naudojant šį tipą, įėjimų sąraše reikia pasirinkti antrąją ATZ zoną); ATZ_T – dviejų zonų normaliai uždara grandinė su varžomis linijos gale, su tamperio sekimo funkcija (naudojant šį tipą, įėjimų sąraše reikia pasirinkti antrąją ATZ zoną); 3EOL – su varža grandinės gale ir tamperio sekimo funkcija (nustatymas skirtas atvejams, kai naudojamas PIR jutiklis su „anti-masking“ funkcija).

- <span class="trik-term"><span class="trik-term-app"><strong>Įjungti varpelį</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Varpelis</strong><span class="trik-term-note">)</span></span></span> – pažymėjus lauką varnele bus įjungtas zonos suveikimo varpelis. Kai zona bus aktyvuojama, klaviatūra skleis garso signalą.

- <span class="trik-term"><span class="trik-term-app"><strong>Galima atjungti (bypass)</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Apėjimas</strong><span class="trik-term-note">)</span></span></span> – uždėkite varnelę, jei norite leisti zoną apeiti (angl. bypass) ir nereaguoti į jos suveikimus.

- <span class="trik-term"><span class="trik-term-app"><strong>Nepaisyti jungiant</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Nepaisyti</strong><span class="trik-term-note">)</span></span></span> – uždėkite varnelę, jei norite leisti įjungti apsaugą su atvira zona. Įjungus apsaugą, atviros zonos su „Nepais“ režimu bus laikinai atjungtos. Atsistačius zonai, ji vėl bus įjungta ir pradėtas jos stebėjimas. Šios zonos pažeidimas sukels aliarmą.

- <span class="trik-term"><span class="trik-term-app"><strong>Pranešimai į pultą</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>CSP</strong><span class="trik-term-note">)</span></span></span> – kai parinktis pažymėta, zonos įvykių pranešimai bus siunčiami į centralizuoto stebėjimo pultą (CSP).

- <span class="trik-term"><span class="trik-term-app"><strong>Pranešimai į Protegus2 aplikaciją</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Prot.</strong><span class="trik-term-note">)</span></span></span> - kai parinktis pažymėta, zonos įvykių pranešimai bus siunčiami į Protegus debesiją.

- <span class="trik-term"><span class="trik-term-app"><strong>Reakcijos laikas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Užlaikymas</strong><span class="trik-term-note">)</span></span></span> – IN įėjimo zonų reakcijos laikas, milisekundėmis.

- **CID kodas** – įvykių Contact ID kodai. Kai bus pasirinkta zonos paskirtis, kodo reikšmė nusistatys automatiškai.

- **Balsas** – nurodykite balso pranešimo numerį, kuris bus atkurtas vartotojui, kai „FLEXi” SP3 centralė paskambins aliarmo metu (ši funkcija galioja SP3_12xx apsaugos centralei su programinės įrangos versija iki 1.13 imtinai). *Tik programoje TrikdisConfig.*

**Skirtukas „SMS ir skambučiai“** *Tik programoje TrikdisConfig.*

<img alt="TrikdisConfig programos langas 'Zonų įėjimai', skirtukas 'SMS ir skambučiai'. Lentelėje matomos zonų įvykių ir grįžčių eilutės bei vartotojo SMS ir skambučių pasirinkimo langeliai." src="./image83.webp" style="width:7.086614173228346in;height:2.2598425196850394in" />

Šis langas bus rodomas, jei bent vieno vartotojo telefono numeris yra įrašytas [lange *„Vartotojai ir pranešimai”*](#Users_window)*.*

- **Zn** – zonos numeris su įvykių identifikavimo žodžiu. Gali būti *„Įvykis“* arba „*Grįžtis*“.

- **Vartotojas / SMS ir Skambutis** – pažymėkite, kokiu būdu vartotojai turi būti informuoti apie kiekvienos zonos įvykius – SMS žinutėmis ar/ir skambučiais.

### Langas „PGM išėjimai“

**Išėjimai**

=== "Protegus app"

    Atidarykite **PGM → Išėjimai** ir paspauskite išėjimą.

    ![Programėlė Protegus, „PGM → Išėjimai“: 1 PGM 1 – BELL, Sirena, Area 1; 2 PGM 2 – LED, Sistemos būsena, Area 1; 3 PGM 3 – SP3 10 I/O, Perkrauti gaisro kilpą; 4 Garden lights – SP3 9 I/O, Nuotolinis valdymas; 5 Heating – SP3 8 I/O, Termostatas; PGM 6–PGM 15 – Išjungta.](./protegus-app/sp3-outputs-phone.webp){ .trik-mob-img }

    ![Programėlė Protegus, išėjimo Garden lights langas: Pavadinimas Garden lights, Terminalas SP3 9 I/O, Paskirtis Nuotolinis valdymas, Pulso laikas 20 s, Pranešimai į pultą išjungta, Pranešimai į Protegus2 aplikaciją įjungta, mygtukas Gerai.](./protegus-app/sp3-output-phone.webp){ .trik-mob-img }

    **Pulso laikas** rodomas tik tada, kai paskirtis yra **Nuotolinis valdymas**. Nuo programinės įrangos versijos 1.19 sąraše yra ir paskirtis **Perkrauti gaisro kilpą (invertuotai)**, kuri veikia atvirkščiai nei **Perkrauti gaisro kilpą**.

=== "TrikdisConfig"

    **Skirtukas „Išėjimai“**
    {: .trik-tab-title }

    <img alt="TrikdisConfig langas „PGM išėjimai“, skirtukas „Išėjimai“. PGM 1 naudoja „BELL“, išėjimo aprašymas – „Sirena“; PGM 2 naudoja „LED“, aprašymas – „Sistemos būsena“; PGM 3 naudoja „SP3 10 I/O“, aprašymas prasideda „Gaisro jutiklių atst“. Kiekvienos matomos eilutės impulso trukmė – 20 s." src="./image84.webp" style="width:7.086614173228346in;height:2.078740157480315in" />

- **PGM Nr**– nurodo PGM išėjimo eilės numerį.

- **Pavadinimas** - įrašykite PGM išėjimo pavadinimą.

- <span class="trik-term"><span class="trik-term-app"><strong>Terminalas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Išėjimas</strong><span class="trik-term-note">)</span></span></span> – priskirkite „FLEXi” SP3 ar išorinio įrenginio OUT išėjimus prie PGM.

- <span class="trik-term"><span class="trik-term-app"><strong>Priskirta sritims</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Sritis</strong><span class="trik-term-note">)</span></span></span> – išėjimo OUT priskyrimas sričiai.

- <span class="trik-term"><span class="trik-term-app"><strong>Paskirtis</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Išėjimo aprašymas</strong><span class="trik-term-note">)</span></span></span> – OUT išėjimo veikimo režimo parinkimas.

- **Sirena** – skirtas sirenai prijungti.

- **Nuotolinis valdymas** – skirtas elektros prietaisams valdyti.

- <span class="trik-term"><span class="trik-term-app"><strong>Perkrauti gaisro kilpą</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Gaisro jutiklių atstatymas</strong><span class="trik-term-note">)</span></span></span> – skirtas paleisti gaisro jutiklį veikti iš naujo po jo suveikimo.

- **Sistemos būsena** – skirtas apsaugos sistemos būsenos indikacijai prijungti. Pvz., LED rodys, kada apsauga įjungta / išjungta.

- **Blykstė** – esant įjungtai apsaugai, formuojamas ištisinis signalas, apsaugos sistemai suveikus – impulsinis. Signalas nutraukiamas išjungus apsaugą.

- **Termostatas** – skirtas PGM išėjimui veikti termostato režimu. Prie „FLEXi” SP3 turi būti prijungtas temperatūros jutiklis. PGM išėjimui turi būti nustatytas termostato režimas ir nurodyta temperatūra, kurią reikia palaikyti.

- <span class="trik-term"><span class="trik-term-app"><strong>Buzeris</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Varpelis</strong><span class="trik-term-note">)</span></span></span> – skirta klaviatūros garsinio signalo atkartojimui.

- <span class="trik-term"><span class="trik-term-app"><strong>Pulso laikas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Impulso trukmė, s</strong><span class="trik-term-note">)</span></span></span> – laukelyje galima nustatyti pageidaujamą OUT įsijungimo trukmę nuo 0 iki 9999 sekundžių.

- <span class="trik-term"><span class="trik-term-app"><strong>Pranešimai į pultą</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>CSP</strong><span class="trik-term-note">)</span></span></span> – kai parinktis pažymėta, PGM išėjimo suveikimo/atsistatymo įvykių pranešimai bus siunčiami į CSP.

- <span class="trik-term"><span class="trik-term-app"><strong>Pranešimai į Protegus2 aplikaciją</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Prot.</strong><span class="trik-term-note">)</span></span></span> - kai parinktis pažymėta, PGM išėjimo suveikimo/atsistatymo įvykių pranešimai bus siunčiami į Protegus debesiją.

**Automatinis išėjimų valdymas**

=== "Protegus app"

    Atidarykite **PGM → Automatika**. Kiekvienoje eilutėje rodomas išėjimas ir jo veiksmas, po jais – sąlyga, o šalia – jungiklis, kuriuo eilutė įjungiama. Paspaudę eilutę nustatysite sąlygą (**Jei**) ir išėjimą su veiksmu (**Tada**).

    ![Programėlė Protegus, „PGM → Automatika“: pirmoje eilutėje Garden lights - SP3 9 I/O ĮJ., Jei Įjungimas Area 1; antroje Garden lights - SP3 9 I/O IŠJ, Jei Išjungimas Area 1; abi eilutės įjungtos, kitos – N/A ir išjungtos.](./protegus-app/sp3-actions-phone.webp){ .trik-mob-img }

    Dalyje **Jei** taip pat nurodoma, kada sąlyga galioja (pvz., aliarmas ar atsistatymas), ir, jei reikia, reikšmė. Galimi veiksmai: **Išj**, **Įj.**, **Išjungti pulsu**, **Įjungti pulsu** ir, nuo programinės įrangos versijos 1.20, **Perjungti** (sąlygai įvykus išėjimo būsena pasikeičia į priešingą). Sąlygos **Dingo įtampa**, **Išsikrovė akumuliatorius** ir **Zonos tamperis** taip pat veikia nuo versijos 1.20.

=== "TrikdisConfig"

    **Skirtukas „Nustatyti veikimą“**
    {: .trik-tab-title }

    <img alt="TrikdisConfig programos langas 'PGM išėjimai', skirtukas 'Nustatyti veikimą'. Matomi stulpeliai 'Nr.', 'Įgalinti', 'PGM Nr.', 'Veiksmas', 'Impulso trukmė', 'Faktorius', 'Faktoriaus Nr.', 'Pradėti, kai' ir 'Nustatyta reikšmė'; pirmoje eilutėje 'Įgalinti' nepažymėta, 'PGM Nr.' yra 'N/A', o impulso trukmė – 0." src="./image85.webp" style="width:7.086614173228346in;height:2.090551181102362in" />

- **Nr** – išėjimo eilės numeris.

- **Įgalinti** – įgalina PGM veikimo algoritmą.

- <span class="trik-term"><span class="trik-term-app"><strong>Tada</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>PGM Nr.</strong><span class="trik-term-note">)</span></span></span> – pasirenkamas norimas PGM išėjimas OUT, kuris bus valdomas, kai įvyks nurodyta sąlyga.

- **Veiksmas**:

- <span class="trik-term"><span class="trik-term-app"><strong>Išj</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Išj. PGM</strong><span class="trik-term-note">)</span></span></span> – išėjimo OUT būsena - „Išjungta“.

- <span class="trik-term"><span class="trik-term-app"><strong>Įj.</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Įj. PGM</strong><span class="trik-term-note">)</span></span></span> – išėjimo OUT būsena - „Įjungta“.

- <span class="trik-term"><span class="trik-term-app"><strong>Išjungti pulsu</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Impulsu Išjungti</strong><span class="trik-term-note">)</span></span></span> – pradinė išėjimo OUT būsena - „Įjungta“. Po komandos OUT būsena **Impulso trukmės** metu taps „Išjungta“, o vėliau automatiškai grįš į pradinę „Įjungta“ būseną**.**

- <span class="trik-term"><span class="trik-term-app"><strong>Įjungti pulsu</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Impulsu Įjungti</strong><span class="trik-term-note">)</span></span></span> – pradinė išėjimo OUT būsena - „Išjungta“. Po komandos OUT būsena **Impulso trukmės** metu taps „Įjungta“, o vėliau automatiškai grįš į pradinę „Išjungta“ būseną**.**

- <span class="trik-term"><span class="trik-term-app"><strong>Pulso laikas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Impulso trukmė, s</strong><span class="trik-term-note">)</span></span></span> – galima nustatyti pageidaujamą nuo 0 iki 9999 sekundžių impulso trukmę.

- <span class="trik-term"><span class="trik-term-app"><strong>Jei</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Faktorius/Faktoriaus Nr.</strong><span class="trik-term-note">)</span></span></span> – galima parinkti, koks įvykis (<span class="trik-term"><span class="trik-term-app"><strong>Zona (pažeista) / Sensorius / GSM blokavimas / Pamestas jutiklis / "iButton" / Įjungimas / Išjungimas / SMS gautas / Zona / Įjungta dienos / Įjungta Nakties / Dingo įtampa / Išsikrovė akumuliatorius / Zonos tamperis</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Įėjimas (zona), Jutiklio reikšmė, GSM slopinimas, Sensoriaus gedimas, iButton (kontaktinis raktas), Saugoti įjungta, Saugoti išjungta, Gautos SMS žinutės, Įėjimas nesaugomas, Saugoma Stay, Saugoma Sleep, Įtampos dingimas, Žema baterijos įtampa, Zonos tamperis</strong><span class="trik-term-note">)</span></span></span>) sąlygos OUT išėjimo įjungimą.

  - OUT išėjimui galima priskirti grafiką, nurodantį, kada išėjimas turi būti įjungtas. Skirtuke <span class="trik-term"><span class="trik-term-app"><strong>PGM → Tvarkaraščiai</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Grafikas</strong><span class="trik-term-note">)</span></span></span> galima paruošti 10 skirtingų grafikų.

- **Pradėti, kai** – galima nustatyti papildomą OUT išėjimo įjungimo sąlygą.

- <span class="trik-term"><span class="trik-term-app"><strong>Reikšmė</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Nustatyta reikšmė</strong><span class="trik-term-note">)</span></span></span> – priklausomai nuo pasirinktos sąlygos (*Gautos SMS žinutės*, *Jutiklio reikšmė*) galima nustatyti reikšmę (gaunamos SMS žinutės tekstą, nurodyti įtampos arba temperatūros reikšmę), kurią nustačius bus atliktas nurodytas veiksmas. SMS žinutės tekstą galima išskirti % ženklais. % ženklais išskiriamas raktinis žodis iš viso gauto SMS pranešimo, pagal kurį bus suveikdintas PGM išėjimas.

**%…..%** - gaunamos SMS žinutės teksto dalis turi sutapti su tekstu įrašytu tarp % ženklų (pvz., **%naMAs%**. SMS žinutėje turi būti įrašytas tekstas, kuriame būtų tekstas „**naMAs**“. SMS žinutės pavyzdys: **PoilsionaMAs25864**).

**…..%** - gaunamos SMS žinutės teksto pradžia turi sutapti su tekstu įrašytu iki % ženklo (pvz., **naMAs%**. SMS žinutė turi prasidėti tekstu „**naMAs“**. SMS žinutės pavyzdys: **naMAsddss**).

**%…..** - gaunamos SMS žinutės teksto pabaiga turi sutapti su tekstu įrašytu po % ženklo. (pvz., **%naMAs**. SMS žinutė turi pasibaigti tekstu „**naMAs“**. SMS žinutės pavyzdys: **1144naMAs**).

SMS žinutės tekste yra svarbios didžiosios ir mažosios raidės.

**Valdymas**

=== "Protegus app"

    Atidarykite **PGM → Valdymas**.

    <span class="trik-mob-pair">
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Programėlė Protegus, „PGM → Valdymas“, viršus: centralės kortelė; Praėjimo valdymas: iButton įjungtas, PGM Garden lights - SP3 9 I/O, PGM režimas Impulsas, Srities veiksmas Įjungti ir išjungti; Wiegand 1 ir Wiegand 2: Įjungta ir Kodas išjungta, PGM nėra, PGM režimas Impulsas, Srities veiksmas nėra." src="./protegus-app/sp3-control-1-phone.webp" /><span class="trik-mob-pair__caption">Praėjimo valdymas</span></span>
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Programėlė Protegus, „PGM → Valdymas“, apačia: Paradox klaviatūros valdymas: Funkcinė kombinacija 1 (2) – Sričių būsena; Funkcinė kombinacija 2 (5) – PGM Garden lights - SP3 9 I/O, PGM režimas Impulsas; 3–6 kombinacijos – PGM nėra, PGM režimas Impulsas." src="./protegus-app/sp3-control-2-phone.webp" /><span class="trik-mob-pair__caption">Paradox klaviatūros valdymas</span></span>
    </span>

    Jei naudojama „Crow“ klaviatūra, vietoj „Paradox“ klavišų programėlė rodo grupę **Crow klaviatūros išvesties valdymas**.

=== "TrikdisConfig"

    **Skirtukas „Valdymas“**
    {: .trik-tab-title }

    <img alt="TrikdisConfig langas 'PGM išėjimai', skirtukas 'Valdymas'. Grupėje 'Įeigos kontrolė' išvardyti iButton ir kiti skaitytuvai, jų įjungimo, kodo, išėjimo ir režimo laukai. Grupėje 'Paradox/Protegus valdymas' funkcinio klavišo 1 parinktis yra 'Sričių būsena', kitų funkcinių klavišų – 'Išjungta' ir 'Impulsas'." src="./image86.webp" style="width:7.086614173228346in;height:2.6338582677165356in" />

<strong>Parinkčių grupė „</strong><span class="trik-term"><span class="trik-term-app"><strong>Praėjimo valdymas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Įeigos kontrolė</strong><span class="trik-term-note">)</span></span></span><strong>“</strong>

- **Skaitytuvai** – išvardinti skaitytuvai, kurie gali būti prijungti prie centralės.

- <span class="trik-term"><span class="trik-term-app"><strong>Įjungta</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Įj.</strong><span class="trik-term-note">)</span></span></span> – pažymėkite lauką varnele, kad skaitytuvas galėtų valdyti nurodytą PGM išėjimą.

- **Kodas -** pažymėkite lauką varnele, kad vartotojo kodu būtų galima valdyti nurodytą PGM išėjimą arba apsaugos režimą.

- <span class="trik-term"><span class="trik-term-app"><strong>PGM</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Išėjimas</strong><span class="trik-term-note">)</span></span></span> – nurodykite PGM išėjimą, kurį valdys skaitytuvas. PGM išėjimui turi būti nustatytas **Nuotolinio valdymo** režimas.

- <span class="trik-term"><span class="trik-term-app"><strong>PGM režimas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Režimas</strong><span class="trik-term-note">)</span></span></span> – nustatykite PGM suveikimo režimą (**Impulsas** arba **Lygis)**.

- **Srities veiksmas** – nustatykite centralės saugojimo režimo pasikeitimą, kai bus pridedamas iButton raktas arba RFID kortelė prie skaitytuvo.

<strong>Parinkčių grupė „</strong><span class="trik-term"><span class="trik-term-app"><strong>Paradox klaviatūros valdymas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Paradox/Protegus valdymas</strong><span class="trik-term-note">)</span></span></span><strong>“</strong>

- <span class="trik-term"><span class="trik-term-app"><strong>Funkcinė kombinacija</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Funkc. klavišas</strong><span class="trik-term-note">)</span></span></span> – paspaudus ir palaikius funkcinius klavišus 3 sekundes, suveiks PGM išėjimas. Pasirinktas PGM išėjimas (jam turi būti nustatytas **Nuotolinio valdymo** režimas) suveiks impulso trukmei (jei nustatytas **Impulsas** darbo režimas) arba pasikeis PGM išėjimo signalo lygis (jei nustatytas darbo režimas **Lygis**).

**Išėjimų grafikai**

=== "Protegus app"

    Atidarykite **PGM → Tvarkaraščiai**. Norėdami pakeisti laiką, paspauskite jį; grafikas įjungiamas jungikliu, o dienos pasirenkamos paspaudus rodyklę. Pradžios ir pabaigos dienos pasirenkamos atskirai.

    ![Programėlė Protegus, „PGM → Tvarkaraščiai“: pirmasis grafikas – Pradžios laikas 19:00, Pabaigos laikas 23:00, visos savaitės dienos, įjungtas; kiti – nuo 00:00 iki 00:00, dienų nėra, išjungti.](./protegus-app/sp3-output-schedulers-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    **Skirtukas „Grafikas“**
    {: .trik-tab-title }

    <img alt="TrikdisConfig langas 'PGM išėjimai', skirtukas 'Grafikas'. Lentelėje kiekvienam grafikui pateikiami 'Nr.', 'Įgalinti', 'Laikas nuo' ir 'Laikas iki' laukai bei savaitės dienų žymimieji langeliai; matomų eilučių pradžios ir pabaigos laikas yra 00:00." src="./image87.webp" style="width:7.086614173228346in;height:2.094488188976378in" />

- **Nr.** – grafiko eilės numeris.

- **Įgalinti** – įjungti grafiką.

- <span class="trik-term"><span class="trik-term-app"><strong>Pradžios laikas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Laikas nuo</strong><span class="trik-term-note">)</span></span></span> – nustatomas laikas, kada PGM turės būti įjungtas (grafiko pradžios laikas).

- <span class="trik-term"><span class="trik-term-app"><strong>Pabaigos laikas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Laikas iki</strong><span class="trik-term-note">)</span></span></span> – nustatomas laikas, kada PGM turės būti išjungtas (grafiko pabaigos laikas).

- **Pr – S** – galima pažymėti savaitės dienas, kada PGM turės būti įjungtas/išjungtas.

**Termostatai**

=== "Protegus app"

    Atidarykite **PGM → Termostatai** ir paspauskite termostatą.

    ![Programėlė Protegus, „PGM → Termostatai“: pirmasis termostatas – Heating - SP3 8 I/O, Living room - Šildymas - Temperatūra 21.50; kitos trys eilutės – Nėra.](./protegus-app/sp3-thermostats-phone.webp){ .trik-mob-img }

    Kiti termostato parametrai atsiranda įjungus **Aktyvus**.

=== "TrikdisConfig"

    **Skirtukas „Termostatas“**
    {: .trik-tab-title }

    <img alt="TrikdisConfig langas 'PGM išėjimai', skirtukas 'Termostatas'. Lentelėje matomi 'Nr.', 'PGM Nr.', 'Veiksmas', 'Aktyvuoti', 'Jutiklio Nr' ir 'Temperatūra' laukai; matomų termostatų veiksmas yra 'Šildymas', jutiklio numeris 'N/A', temperatūra 0." src="./image88.webp" style="width:7.086614173228346in;height:3.3897637795275593in" />

- **Nr.** – termostato eilės numeris.

- <span class="trik-term"><span class="trik-term-app"><strong>Priskirtas išėjimas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>PGM Nr.</strong><span class="trik-term-note">)</span></span></span> – nurodykite PGM išėjimo numerį, kurį valdys termostatas.

- **Veiksmas** – nustatykite termostato veikimo režimą: šildymas arba vėsinimas.

- <span class="trik-term"><span class="trik-term-app"><strong>Aktyvus</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Aktyvuoti</strong><span class="trik-term-note">)</span></span></span> – pažymėjus lauką varnele, termostatas veiks su pažymėtu temperatūros jutikliu pagal nustatytą temperatūrą.

- <span class="trik-term"><span class="trik-term-app"><strong>Priskirtas jutiklis</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Jutiklio Nr.</strong><span class="trik-term-note">)</span></span></span> – priskiriamas temperatūros jutiklis termostatui.

- **Temperatūra –** nustatoma temperatūra, kurią palaikys termostatas.

**Skirtukas „SMS ir skambučiai“** *Tik programoje TrikdisConfig.*

<img alt="TrikdisConfig langas „PGM išėjimai“, skirtukas „SMS ir skambučiai“. Eilutėse „1 Įvykis“, „1 Grįžtis“ ir paskesniuose išėjimų įvykiuose „Vartotojas 1“ turi „SMS“ ir „Skamb.“ žymimuosius langelius; matomi langeliai nepažymėti." src="./image89.webp" style="width:7.086614173228346in;height:2.090551181102362in" />

Šis langas bus rodomas, jei bent vieno vartotojo telefono numeris yra įrašytas [lange „Vartotojai ir pranešimai”](#Users_window). Tik pirmiems 8 vartotojams galima padaryti šiuos nustatymus.

- **PGM** – rodomas OUT išėjimo numeris ir įjungimo/išjungimo įvykio tipas („Įvykis“ – OUT išėjimo įjungimo įvykis ir „Grįžtis“ – OUT išjungimo įvykis).

- **Vartotojas / SMS ir Skambutis** – galite parinkti, kurį vartotoją SMS žinute ar/ir skambučiu informuoti, kada OUT išėjimas bus įjungtas/išjungtas.

### Langas „Jutikliai“

=== "Protegus app"

    Atidarykite **Sensoriai**. Viršuje pasirenkamas **Jutiklio tipas**; norėdami nustatyti jutiklį, paspauskite jį sąraše.

    ![Programėlė Protegus, „Sensoriai“: Jutiklio tipas Dallas 1-wire; 1 Living room, 1W įėjimas; 2–8 – Išjungta.](./protegus-app/sp3-sensors-phone.webp){ .trik-mob-img }

    ![Programėlė Protegus, jutiklio langas: Pavadinimas Living room, Jutiklio įėjimas 1W įėjimas, Serijinis Nr. 28FF6A1B3C160452, Maks. temp. 30, Siųsti įvykį, kai pasiekiama maksimumas išjungta, Minimali temp. 5, Siųsti įvykį, kai pasiekiamas minimumas išjungta, Delsa 0 min.](./protegus-app/sp3-sensor-phone.webp){ .trik-mob-img }

    **Delsa** veikia nuo programinės įrangos versijos 1.15.

=== "TrikdisConfig"

    <img alt="TrikdisConfig langas „Jutikliai“. Lentelėje yra įrenginio, serijos numerio, jutiklio pavadinimo, didžiausios ir mažiausios reikšmių, jų žymimųjų langelių ir uždelsimo stulpeliai. Atvertame meniu „Jutiklio tipas“ galima pasirinkti „Dallas 1-Wire“ arba „Drėgmės ir temperatūros (AM23xx tipo)“." src="./image90.webp" style="width:7.086614173228346in;height:2.8464566929133857in" />

- **Nr** – temperatūros jutiklio eilės numeris.

- <span class="trik-term"><span class="trik-term-app"><strong>Jutiklio įėjimas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Įrenginys</strong><span class="trik-term-note">)</span></span></span> – pasirinktas temperatūros jutiklis bus priskirtas prie eilės numerio.

- <span class="trik-term"><span class="trik-term-app"><strong>Serijinis Nr.</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Serijos Nr.</strong><span class="trik-term-note">)</span></span></span> - temperatūros jutiklio serijos numeris, kurį nuskaito centralė.

- <span class="trik-term"><span class="trik-term-app"><strong>Pavadinimas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Jutiklio pavadinimas</strong><span class="trik-term-note">)</span></span></span> – suteikite temperatūros jutikliui pavadinimą.

- <span class="trik-term"><span class="trik-term-app"><strong>Maks. temp.</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Maks.</strong><span class="trik-term-note">)</span></span></span> – didžiausia ribinė matuojama reikšmė (temperatūra, drėgmė arba įtampa), kurią viršijus, bus formuojamas pranešimas apie įvykį. Kad būtų formuojamas pranešimas, turi būti įjungta <span class="trik-term"><span class="trik-term-app"><strong>Siųsti įvykį, kai pasiekiama maksimumas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Maks</strong><span class="trik-term-note">)</span></span></span>.

- <span class="trik-term"><span class="trik-term-app"><strong>Minimali temp.</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Min.</strong><span class="trik-term-note">)</span></span></span> – mažiausia ribinė matuojama reikšmė (temperatūra, drėgmė arba įtampa), žemiau kurios nukritus, bus formuojamas pranešimas apie įvykį. Kad būtų formuojamas pranešimas, turi būti įjungta <span class="trik-term"><span class="trik-term-app"><strong>Siųsti įvykį, kai pasiekiamas minimumas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Min</strong><span class="trik-term-note">)</span></span></span>.

- <span class="trik-term"><span class="trik-term-app"><strong>Delsa</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Uždelsimas</strong><span class="trik-term-note">)</span></span></span> - įvykis bus išsiųstas, jei per nustatytą laiką bus viršyta jutiklio išmatuota (MAX arba MIN) reikšmė. Uždelsimo laikas nurodomas minutėmis.

- **Jutiklio tipas** – nurodykite prijungiamo temperatūros jutiklio tipą (Dallas 1Wire – galima prijungti 8 vnt. temperatūros jutiklių. Pasirinkus Dallas jutiklius jie bus priregistruojami automatiškai; <span class="trik-term"><span class="trik-term-app"><strong>Drėgmės ir temperatūros (AM23xx serija)</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Drėgmės ir temperatūros (AM23xx tipo)</strong><span class="trik-term-note">)</span></span></span> – galima prijungti 1 vnt. AM2301 temperatūros ir drėgmės jutiklį. Šį jutiklį reikia rankiniu būdu pasirinkti iš sąrašo lauke <span class="trik-term"><span class="trik-term-app"><strong>Jutiklio įėjimas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Įrenginys</strong><span class="trik-term-note">)</span></span></span>).

### Langas „Sistemos įvykiai“

**Įvykiai**

=== "Protegus app"

    Atidarykite **Sistemos įvykiai**. Įvykis įjungiamas jungikliu jo eilutėje, o paspaudus rodyklę rodomi **Siųsti į CSP**, **Siųsti į aplikaciją** ir **CID kodas**.

    ![Programėlė Protegus, „Sistemos įvykiai“, įjungti įvykiai su CID kodais: Išsikrovė akumuliatorius 302, Periodinis testas 602, Įjungimas/Išjungimas 401, RS485 klaida 333, Aukšta temperatūra 158, Žema temperatūra 159, Prarastas temperatūros daviklis 380, GSM slopinimas 344, Maitinimo klaida 301, Dalinis įjungimas 456.](./protegus-app/sp3-events-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    **Skirtukas „Įvykiai“**
    {: .trik-tab-title }

    <img alt="TrikdisConfig lango „Sistemos įvykiai“ skirtukas „Įvykiai“. Lentelėje yra stulpeliai „Įvykio pavadinimas“, „Įgalinti“, „CSP“, „Prot.“, „CID kodas“, „Įvykio SMS tekstas“ ir „Grįžties įvykio SMS tekstas“. Matomi įvykiai „Žema baterijos įtampa“, „Testas“, „Įjungimas/Išjungimas“, „RS485 gedimas“, „Aukšta temperatūra“ ir „Žema temperatūra“." src="./image91.webp" style="width:7.086614173228346in;height:2.4488188976377954in" />

- **Nr** – įvykio numeris pagal sąrašą.

- **Įvykio pavadinimas** – įvykio pavadinimas.

- **Įgalinti** – įgalinti įvykio atpažinimą ir pranešimo generavimą.

- <span class="trik-term"><span class="trik-term-app"><strong>Siųsti į CSP / Siųsti į aplikaciją</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>CSP / Prot.</strong><span class="trik-term-note">)</span></span></span> – parinktų įvykių pranešimai bus siunčiami į CSP ir/arba į Protegus debesiją.

- **CID kodas** – įvykio Contact ID kodas.

- **Įvykio SMS tekstas** – įvykio SMS pranešimo tekstas. *Tik programoje TrikdisConfig.*

- **Grįžties įvykio SMS tekstas** – grįžties įvykio SMS pranešimo tekstas. *Tik programoje TrikdisConfig.*

**Skirtukas „SMS ir skambučiai“** *Tik programoje TrikdisConfig.*

<img alt="TrikdisConfig lango „Sistemos įvykiai“ skirtukas „SMS ir skambučiai“. Įvykio ir grįžties eilutėse, įskaitant „Battery low“ ir „Battery restore“, prie „Vartotojas 1“ yra SMS ir skambučio žymimieji langeliai. Matomi langeliai nepažymėti." src="./image92.webp" style="width:7.086614173228346in;height:2.452755905511811in" />

Šis langas bus rodomas, jei bent vieno vartotojo telefono numeris yra įrašytas [lange „Vartotojai ir pranešimai”](#Users_window)*.*

- **Nr.** – įvykio numeris ir identifikavimo žodis (*Įvykis*, *Grįžtis*).

- **Įvykio SMS tekstas** – tekstas, kuris bus įrašytas į įvykių SMS pranešimus.

- **Vartotojas / SMS ir Skambutis** – pažymėkite, kokiu būdu vartotojai turi būti informuoti apie kiekvieną įvykį – SMS žinute ir/arba skambučiu.

### Langas „Įvykių žurnalas“

=== "Protegus app"

    Atidarykite **Įvykių žurnalas** ir paspauskite **Nuskaityti įrašus**. Naujausias įvykis rodomas viršuje, su kodu ir laiku. Jei administratoriaus kodas pakeistas iš gamyklinio, programėlė jo paprašys. Mygtuką **Ištrinti įrašus** mato tik vartotojai, kuriems leista keisti nustatymus.

    ![Programėlė Protegus, „Įvykių žurnalas“: mygtukai Nuskaityti įrašus ir Ištrinti įrašus; 8–1 įvykiai nuo naujausio: Sistema 1 išjungta. Vartotojo Nr.1, 2026-10-07 07:40:55; Periodinis testas; Įėjimas atsistatė. IN3; Aliarmas įėjime IN3; Sistema 1 įjungta. Vartotojo Nr.1; AC atsistatymas; AC dingimas; Sistema 1 išjungta. Vartotojo Nr.2, 2026-10-06 07:45:12.](./protegus-app/sp3-eventlog-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    <img alt="TrikdisConfig langas 'Įvykių žurnalas'. Virš žurnalo yra mygtukai 'Nuskaityti' ir 'Išvalyti'; lentelės stulpeliai – 'Įvykio Nr.', 'Laikas', 'CID' ir 'Įvykio pavadinimas'." src="./image93.webp" style="width:7.086614173228346in;height:2.6692913385826773in" />

- Mygtukas <span class="trik-term"><span class="trik-term-app"><strong>Nuskaityti įrašus</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Nuskaityti</strong><span class="trik-term-note">)</span></span></span> – komanda, kuria galima nuskaityti įvykių žurnalą iš įrenginio atminties.

- Mygtukas <span class="trik-term"><span class="trik-term-app"><strong>Ištrinti įrašus</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Išvalyti</strong><span class="trik-term-note">)</span></span></span> – komanda, kuria galima išvalyti įvykių žurnalo įrašus iš įrenginio atminties.

- Lentelėje galima rasti **Įvykio Nr.**, **Laiką**, **CID** kodą, **Įvykio pavadinimą**. Įvykių žurnalo istorijoje gali būti parodyta iki 1000 įvykių išsaugotų „FLEXi” SP3 atmintyje.

### Gamyklinių nustatymų atstatymas

Norint atkurti centralės gamyklinius nustatymus, reikia nuspausti programos TrikdisConfig mygtuką „**Atkurti**“**.**

<img alt="TrikdisConfig lango apačia: raudonu rėmeliu pažymėtas mygtukas 'Atkurti' prie užrašo 'Gamintojo parametrai'." src="./image94.webp" style="width:7.086614173228346in;height:1.1023622047244095in" />

### Nuotolinis konfigūravimas su TrikdisConfig <span id="513-nuotolinis-valdymas-su-trikdisconfig"></span>

!!! warning "Svarbu"
    Nuotolinė konfigūracija veiks tik tuo atveju, jei:

    1.  Įstatyta aktyvuota SIM kortelė su įvestu PIN arba išjungtu PIN kodo
        reikalavimu arba prijungtas prie WiFi tinklo;

    2.  Įjungta paslauga „Protegus servisas“. Žr.5.4 „Vartotojai
        ir pranešimai" skiltyje „**Protegus**";

    3.  Įjungtas maitinimas („**PWR**" LED mirksi žaliai);

    4.  Prisiregistravęs prie tinklo („**NET**" LED nuolat šviečia žaliai, kai
        prisiregistravęs prie mobiliojo ryšio tinklo; ir/arba „**MOD**" LED
        nuolat šviečia žaliai, kai prisijungęs prie WIFI tinklo).

1.  Kompiuteryje paleiskite konfigūravimo programą TrikdisConfig.

2.  Lauke „**Nuotolinė prieiga**“ įveskite centralės „*IMEI/Unikalus ID“* numerį. Šį numerį rasite ant įrenginio pakuotės ir nugarėlės lipduko.

<img alt="TrikdisConfig lango 'Nuotolinė prieiga' dalis. Raudonais rėmeliais pažymėti įvedimo laukas 'Unikalus ID' ir mygtukas 'Konfigūravimas'; greta yra laukas 'Sistemos pavadinimas'." src="./image95.webp" style="width:7.086614173228346in;height:2.1338582677165356in" />

3.  (Nebūtina) Langelyje „**Sistemos pavadinimas**“ įveskite norimą centralės pavadinimą.

4.  Paspauskite „**Konfigūravimas**“.

5.  Atsidariusiame lange paspauskite **Skaityti \[F4\]**. Programai paprašius, įveskite administratoriaus arba montuotojo kodą. Kad slaptažodis būtų išsaugotas, pažymėkite **Įsiminti slaptažodį**.

6.  Nustatykite norimus nustatymus ir pabaigę nuspauskite **Įrašyti \[F5\]**.

### Apsaugos centralės testavimas

Kai konfigūravimas ir instaliavimas baigti, atlikite sistemos patikrą:

1.  Sugeneruokite įvykį:

    - įjungdami/išjungdami saugojimo režimą su apsaugos centralės klaviatūra;

    - sukeldami zonos aliarmą, kai apsauga įjungta.

2.  Patikrinkite, ar įvykiai buvo gauti Centriniame stebėjimo pulte ir/arba Protegus2 programėlėje.

3.  Norėdami išbandyti centralės išėjimus (PGM), juos įjunkite nuotoliniu būdu ir patikrinkite jų veikimą.

4.  Jei bus naudojamas nuotolinis centralės valdymas, įjunkite bei išjunkite centralės saugojimo režimą nuotoliniu būdu su Protegus2 programėle.

### Programinės įrangos atnaujinimas

!!! note
    Prijungus „FLEXi” SP3 prie TrikdisConfig, programa pasiūlys atnaujinti įrenginio veikimo programą, jeigu yra atnaujinimų. Šiai funkcijai reikalingas interneto ryšys. / Jei jūsų kompiuteryje yra instaliuota antivirusinė programa, ji gali blokuoti automatinio gamyklinės programinės įrangos atnaujinimo funkciją. Šiuo atveju turėsite perkonfigūruoti savo antivirusinę programą.

„FLEXi” SP3 veikimo programą galima atnaujinti ar pakeisti ir rankiniu būdu. Po atnaujinimo išlieka visi ankstesni „FLEXi” SP3 parametrai. Veikimo programą įrašant rankiniu būdu, ji gali būti pakeista į naujesnę arba senesnę versiją.

Atlikite šiuos žingsnius:

1.  Paleiskite ***TrikdisConfig**.*

2.  Prijunkite „FLEXi” SP3 per USB Mini-B kabelį (SP3_8xx plokštėms – USB Type-C) prie kompiuterio arba prisijunkite prie „FLEXi” SP3 nuotoliniu būdu. Jei yra naujesnė gamyklinė programinė įranga, programa pasiūlys įdiegti naujesnės gamyklinės programinės įrangos versijos bylą.

3.  Parinkite gamyklinės programinės įrangos submeniu **Programos atnaujinimas**.

<img alt="TrikdisConfig langas „Programos atnaujinimas“: laukas „Atverti failą“ tuščias, šalia yra mygtukas „Atverti failą“ ir neaktyvus mygtukas „Naujinti (F12)“. Eigos juosta rodo 0%." src="./image96.webp" style="width:7.086614173228346in;height:2.909448818897638in" />

4.  Paspauskite gamyklinės programinės įrangos atidarymo langelį **Atverti failą** ir parinkite reikiamą gamyklinės programinės įrangos bylą. Jei neturite bylos, naujausią gamyklinės programinės įrangos bylą galite parsisiųsti <u>kaip registruotas vartotojas</u> iš [www.trikdis.com](http://www.trikdis.com), pagal „FLEXi” SP3 parsisiuntimo sekciją.

5.  Paspauskite atnaujinimo mygtuką **Naujinti \[F12\]**.

6.  Palaukite, kol bus atlikti atnaujinimai.

Baigę konfigūravimą paspauskite mygtuką **Įrašyti \[F5\]** ir atjunkite USB kabelį.

## Garantija ir atsakomybės ribojimas <span id="6-turinys"></span>

Centralei suteikiama 24 mėnesių garantija, kuri įsigalioja nuo jos pirkimo-pardavimo datos. Garantijos metu užtikrinamas nemokamas dėl gamintojo kaltės atsiradusių gedimų remontas.

Garantija taikoma, jei centralė buvo įrengta kvalifikuotų specialistų pagal šį dokumentą ir elektros įrenginių įrengimo taisykles (<http://www3.lrs.lt/pls/inter3/dokpaieska.showdoc_l?p_id=418124&p_query=&p_tr2=2>) ir eksploatuota pagal šį dokumentą ir saugos eksploatuojant elektros įrenginius taisykles (<http://www3.lrs.lt/pls/inter3/dokpaieska.showdoc_l?p_id=368840&p_tr2=2>).

Centralė remontui pateikiama gamintojo pakuotėje kartu su defektavimo aktu, nurodžius gedimo pobūdį.

Pasibaigus garantiniam laikotarpiui, centralės techninė priežiūra ir remontas atliekami pirkėjo sąskaita.

Garantija gali būti nutraukta anksčiau laiko, jeigu:

- Centralę remontavo ar bandė remontuoti tai atlikti teisės neturintis asmuo;

- Centralė naudota ne pagal paskirtį;

- Centralė sandėliuota ir (arba) įrengta netinkamoje patalpoje, kurioje netinkamos klimatinės sąlygos, agresyvi cheminė aplinka;

- Centralė mechaniškai sulaužyta ir (arba) sąmoningai sugadinta;

- Centralė sugadinta *force majeure* (žaibo išlydžio ir kt.) aplinkybių.

Gamintojas neatsako:

- už centralės veikimo sutrikimus, jei centralė įrengta arba naudojama ne pagal jos naudojimo instrukciją.

- už centralės veikimo sutrikimus, jei šie atsirado sutrikus, dingus GSM/GPRS/Internet ryšiui arba atsiradus gedimams ryšio operatoriaus tinkluose.

- už centralės pirkėjui arba centralės vartotojui GSM/GPRS/Internet ryšio paslaugos teikimo nutraukimą arba apribojimą, ir neatlygina centralės pirkėjui arba centralės vartotojui dėl to atsiradusių turtinių arba neturtinių nuostolių.

- už elektros energijos tiekimo centralės pirkėjui arba centralės vartotojui nutraukimą arba apribojimą, ir neatlygina centralės pirkėjui arba centralės vartotojui dėl to atsiradusių turtinių arba neturtinių nuostolių.

- už centralės pirkėjo arba centralės vartotojo patalpų plėšimą, gaisrą, ar kitus patirtus nuostolius, ir dėl minėtų įvykių neatlygina centralės pirkėjui arba centralės vartotojui padarytos turtinės arba neturtinės žalos.

## Saugos reikalavimai

Prieš naudodami centralę, būtinai susipažinkite su šia instrukcija.

Centralė „FLEXi” SP3 – elektros įrenginys, todėl ją įrengti ir aptarnauti gali tik kvalifikuoti specialistai, vadovaudamiesi šiuo dokumentu ir elektros įrenginių įrengimo taisyklėmis (<http://www3.lrs.lt/pls/inter3/dokpaieska.showdoc_l?p_id=418124&p_query=&p_tr2=2>).

Atliekant centralės įrengimo darbus, jos maitinimas privalo būti išjungtas!

Patalpose centralė turi būti įrengta ribotos prieigos vietose ir saugiu atstumu nuo jautrios elektroninės įrangos. Centralė nėra atspari vibracijoms, kitam mechaniniam poveikiui, drėgmei ir agresyviai cheminei aplinkai. Centralė tenkina standarto EN 50131 keliamus reikalavimus taikomus II atsparumo aplinkos poveikiui klasei.

!!! warning

    Naudojami korpusai, transformatoriai, akumuliatoriai ir programavimo
    įrenginiai turi atitikti standarto EN 60950 keliamus saugos
    reikalavimus.

    Įrenginys maitinamas iš 230 V įtampos 50 Hz dažnio elektros tinklo per
    žeminantį iki 16 -- 18 V įtampos II klasės transformatorių arba iš 16 --
    24 V nuolatinės srovės šaltinio. Rezerviniam maitinimui užtikrinti
    naudojamas 12 V ne mažesnės nei 7 Ah talpos akumuliatorius. Naudojama
    srovė priklauso nuo prijungtų išorinių įrenginių galios.

    Apsaugai elektros tiekimo grandinėje turi būti įrengtas dvipolis
    automatinis saugiklis. Skiriamasis tarpas tarp išjungimo kontaktų turi
    būti ne mažesnis nei 3 mm. Saugiklis turi būti montuojamas centralę
    aptarnaujantiems specialistams žinomoje vietoje.

    Centralė nuo elektros srovės tinklo atjungiama:

    - nuo kintamosios srovės tinklo -- išjungus automatinį saugiklį;

    - nuo akumuliatoriaus -- atkabinus gnybtus.
