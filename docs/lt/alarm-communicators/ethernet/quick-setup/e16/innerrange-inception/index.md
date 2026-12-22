# Innerrange Inception su E16 greitas paruošimas

Trumpi prijungimo ir programavimo žingsniai, skirti prijungti E16 komunikatorių prie Innerrange Inception centralės, sukonfigūruoti E16 IP ryšiui ir pridėti sistemą į Protegus2. Naudokite kartu su pilna E16 instrukcija kitiems nustatymams.

!!! caution "Atsargiai"
    Montavimą ir aptarnavimą gali atlikti tik kvalifikuoti specialistai. Prieš jungdami laidus atjunkite maitinimą. Neautorizuoti pakeitimai panaikina garantiją.

## Reikalavimai

- E16 komunikatorius su prijungtu LAN ir USB Mini-B kabeliu konfigūravimui.
- Innerrange Inception centralė su interneto ryšiu ir programinės įrangos versija **2.3.0.3507-r0** arba aukštesne.
- Inner Range USB kabelis, dalies numeris `993030USB`.
- CSP objekto numeris, jei pranešimai bus siunčiami į stebėjimo pultą.
- Protegus2 paskyra ir komunikatoriaus MAC / Unique ID.

## Greitas konfigūravimas su programa *TrikdisConfig*

1. Parsisiųskite **TrikdisConfig** iš [www.trikdis.com](http://www.trikdis.com) ([tiesioginė nuoroda](https://drive.google.com/uc?export=download&id=1yXhcBs9oGJ6_qNTElp77_pmi1miGmpQV)) ir ją įdiekite.
2. Plokščiu atsuktuvu atidarykite E16 korpusą.

![Atidarykite E16 korpusą](../../../../e16/image6.webp)

3. Su USB Mini-B kabeliu prijunkite E16 prie kompiuterio.
4. Paleiskite **TrikdisConfig**. Programa atpažins komunikatorių ir atidarys konfigūravimo langą.
5. Paspauskite **Skaityti [F4]**, kad įkeltumėte esamus nustatymus. Jei reikia, įveskite administratoriaus arba instaliuotojo 6 skaitmenų kodą.

Atlikite tą poskyrį, kuris atitinka diegimą:

- **Protegus2 programėlė** jei sistema bus valdoma nuotoliniu būdu.
- **Stebėjimo pultas** jei komunikatorius siųs pranešimus į CSP.
- Atlikite abu poskyrius, jei komunikatorius turi veikti ir su CSP, ir su Protegus2.

### Nustatymai ryšiui su Protegus2 programėle

**Lange "Sistemos parinktys":**

![E16 sistemos parinktys](../../../../e16/image7.webp)

1. Pasirinkite **Centralės modelį**, kuris bus prijungtas prie komunikatoriaus.
2. Pažymėkite **Nuotolinis centralės valdymas**, jei vartotojai turi valdyti centralę per Protegus2 savo klaviatūros kodu.
3. Paradox ir Texecom centralių tiesioginiam valdymui įveskite **Centralės PC download/UDL slaptažodį**. Jis turi sutapti su centrėje nustatytu slaptažodžiu.

!!! note "Pastaba"
    Kad veiktų tiesioginis valdymas, centrinę taip pat reikia suprogramuoti, kaip nurodyta toliau esančiame centralės programavimo skyriuje.

**Lange "Pranešimai vartotojui", kortelėje "PROTEGUS servisas":**

![E16 Protegus Cloud nustatymai](../../../../e16/image8.webp)

4. Pažymėkite **Leisti prisijungti** prie Protegus serviso.
5. Pakeiskite **PROTEGUS Cloud prieigos kodą**, jei norite, kad vartotojai jį įvestų pridėdami sistemą į Protegus2.

Baigę konfigūravimą paspauskite **Įrašyti [F5]** ir atjunkite USB kabelį.

### Nustatymai ryšiui su Stebėjimo pultu

**Lange "Sistemos parinktys":**

![E16 CSP sistemos parinktys](../../../../e16/image9.webp)

1. Įveskite **Objekto numerį**, kurį suteikė stebėjimo pultas.
2. Pasirinkite **Centralės modelį**, kuris bus prijungtas prie komunikatoriaus.

**Lange "Pranešimai į CSP", parinkčių grupėje "Pirminis ryšio kanalas":**

![E16 CSP pranešimų nustatymai](../../../../e16/image10.webp)

3. Nustatykite **Ryšio būdą** į **IP**.
4. Pasirinkite imtuvui reikalingą protokolą: **TRK**, **DC-09_2007**, **DC-09_2012** arba **TL150**.
5. Jei pasirinktasis protokolas to reikalauja, įveskite imtuvo šifravimo raktą.
6. Įveskite imtuvo **Domeną arba IP** ir **Prievadą**.
7. Pasirinkite **TCP** arba **UDP**.
8. Jei reikia, sukonfigūruokite atsarginį ir lygiagretų ryšio kanalus.

!!! note "Pastaba"
    Jei pasirinkote **DC-09** protokolą, lange **Pranešimai į CSP** skirtuke **Parametrai** papildomai įveskite objekto, linijos ir imtuvo numerius.

Baigę konfigūravimą paspauskite **Įrašyti [F5]** ir atjunkite USB kabelį.

## Pajungimas

Prijunkite centralę prie E16, kaip parodyta žemiau:

| E16 gnybtas | Innerrange Inception centralė / kabelis | Pastabos |
| --- | --- | --- |
| `+DC` | `VOUT +` | Centralės maitinimas |
| `-DC` | `0V` ir juodas kabelio `993030USB` laidas | Centralės žemė |
| `CLK` | Žalias kabelio `993030USB` laidas | Nuoseklusis ryšys |
| `DATA` | Baltas kabelio `993030USB` laidas | Nuoseklusis ryšys |

<img alt="E16 Innerrange Inception centralės prijungimo schema" src="../images/innerrange-inception.webp" style="width:5.2in;max-width:100%;height:auto;" />

## Apsaugos centralės programavimas

1. Įsitikinkite, kad Innerrange Inception centrinės programinės įrangos versija yra **2.3.0.3507-r0** arba aukštesnė ir kad centrinė prijungta prie interneto.
2. Naršyklėje atidarykite `https://skytunnel.com.au/inception/SERIALNUMBER`, kur `SERIALNUMBER` yra ant centralės korpuso nurodytas serijinis numeris.
3. Atidarykite **Configuration > General > Alarm Reporting**.
4. Skiltyje **3rd Party Device Configuration** sukonfigūruokite centralę taip, kaip parodyta žemiau.

![Innerrange Inception pranešimų nustatymai](../../../../e16/image21.webp)

5. Pažymėkite **Enable 3rd Party Device Reporting**.
6. **3rd Party Device Type** nustatykite į **Trikdis**.
7. **Serial port** nustatykite į **Serial Port 1 (Plugged In, In Use By 3rd Party Device)**.
8. Išsaugokite nustatymus ir išeikite iš programos.

## Sistemos pridėjimas į Protegus2

1. Atidarykite [Protegus2](https://www.protegus.app) ir paspauskite **Pridėti naują sistemą**.
1. Įveskite E16 **MAC / Unique ID**.
1. Įveskite sistemos pavadinimą ir užbaikite vedlį.
1. Jei vietoje tiesioginio valdymo naudojate raktinę zoną, prijunkite `I/O 1` prie centralės raktinės zonos ir Protegus2 sukonfigūruokite sritį su `PGM1` veikimu **Pulse** arba **Level** režimu.
1. Palaukite, kol sistema bus rodoma kaip prisijungusi.

## Sistemos tikrinimas

1. Įjunkite ir išjunkite sistemą klaviatūra arba naudotojo sąsaja.
1. Sukelkite bandomą pavojaus signalą.
1. Patikrinkite, kad įvykiai pasiektų stebėjimo pultą ir Protegus2.
