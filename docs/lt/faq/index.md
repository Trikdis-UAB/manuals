# Dažniausiai užduodami klausimai

Atsakymai į realius klausimus, kilusius instaliacijos metu – surinkti iš klientų aptarnavimo užklausų. Jei čia neradote atsakymo į savo klausimą, susisiekite el. paštu [support@trikdis.lt](mailto:support@trikdis.lt).

## FLEXi SP3

<span id="sp3-wiegand-reader-door-output"></span>

<!-- --8<-- [start:sp3-wiegand-reader-door-output] -->
??? question "Kaip nustatyti pavienį Wiegand skaitytuvą (be klaviatūros), kad jis impulsu suveiktų durų išėjimą?"

<!-- --8<-- [start:sp3-wiegand-reader-door-output-body] -->
    1. Prijunkite skaitytuvo duomenų linijas prie centralės **GRN**/**YEL** gnybtų.
    2. Programoje TrikdisConfig nustatykite **Klaviatūros tipas = Wiegand skaitytuvas**, net jei fizinė klaviatūra neprijungta (langas „Moduliai“ → skirtukas „Klaviatūros“ → Klaviatūros parametrai).
    3. Lange „PGM išėjimai“ norimam išėjimui priskirkite **Išėjimo aprašymas = Nuotolinis valdymas** ir nustatykite **Impulso trukmė, s** (pvz., 5).
    4. Lango „PGM išėjimai“ skirtuke „Valdymas“ pažymėkite **Įj.** tam skaitytuvui, laukelyje **Išėjimas** nurodykite išėjimo numerį ir nustatykite **Režimas = Impulsas**.

    !!! note
        RFID/Wiegand kortelių negalima priregistruoti priglaudžiant jas prie skaitytuvo – kiekvienos kortelės **Pakabuko kodą** įveskite rankiniu būdu, **dešimtainiu** skaičiumi, skyriuje „RFID pakabukų (kortelių) registravimas“.
<!-- --8<-- [end:sp3-wiegand-reader-door-output-body] -->
<!-- --8<-- [end:sp3-wiegand-reader-door-output] -->

Žr. [„FLEXi“ SP3 instrukciją](../control-panels/sp3/index.md) – ten rasite pilnas prijungimo schemas ir TrikdisConfig nustatymus.

## Protegus programėlė

Klausimai apie Protegus programėlę (Protegus2): telefono programėlę ir [web.protegus.app](https://web.protegus.app).

<span id="protegus-incorrect-keypad-code"></span>

<!-- --8<-- [start:protegus-incorrect-keypad-code] -->
??? question "Įjungiant apsaugą Protegus programėle rodoma „Neteisingas klaviatūros kodas“. Ką daryti?"

<!-- --8<-- [start:protegus-incorrect-keypad-code-body] -->
    Centralė nepriėmė vartotojo kodo, kurį atsiuntė programėlė. Dažniausiai taip nutinka, kai kodas programėlėje buvo išsaugotas pažymėjus **Įsiminti**, o vėliau centralėje pakeistas.

    1. Protegus programėlėje atverkite sritį ir paspauskite **Pamiršti PIN**. Šis mygtukas rodomas tik tada, kai tai sričiai išsaugotas kodas, ir ištrina tik jūsų paskyrai išsaugotą kodą.
    2. Dar kartą įjunkite arba išjunkite apsaugą. Programėlė paprašys kodo: įveskite tai sričiai galiojantį centralės vartotojo kodą.
    3. **Įsiminti** pažymėkite tik tada, jei norite, kad programėlė ir toliau siųstų šį kodą pati, neprašydama jo įvesti.
<!-- --8<-- [end:protegus-incorrect-keypad-code-body] -->
<!-- --8<-- [end:protegus-incorrect-keypad-code] -->

<span id="protegus-installer-restrictions"></span>

<!-- --8<-- [start:protegus-installer-restrictions] -->
??? question "Apribojau, ką gali keisti montuotojas, bet Protegus programėlėje vis tiek galiu keisti visus nustatymus. Kodėl?"

<!-- --8<-- [start:protegus-installer-restrictions-body] -->
    Kad atvertų langą **Išplėstiniai nustatymai**, programėlė nuskaito įrenginio nustatymus. Tam reikia įrenginio konfigūravimo kodo. Programėlė pirmiausia bando gamyklinį administratoriaus kodą (123456). Jei įrenginys jį priima, nustatymai atveriami su visomis administratoriaus teisėmis, o montuotojui nustatyti apribojimai (programoje TrikdisConfig – **Instaliuotojui leisti keisti**) negalioja.

    Apribojimai galioja tik tada, kai įrenginio nustatymai atveriami įvedus montuotojo kodą (**Instaliuotojo kodas**). Kad jie veiktų:

    1. Pakeiskite gamyklinį administratoriaus kodą ir niekam jo neatskleiskite. Protegus programėlėje jis yra **Sistemos nustatymai → Prieiga → Administratoriaus kodas** (kai kurių įrenginių – **Administrator code**), o programoje TrikdisConfig – lange „Sistemos parinktys“, prie prieigos kodų.
    2. Montuotojui duokite montuotojo kodą. Jį montuotojas įves, kai programėlėje atsivers laukas **Prisijungimo kodas**, o nustatymus, kurių keisti neleidote, galės tik peržiūrėti.
<!-- --8<-- [end:protegus-installer-restrictions-body] -->
<!-- --8<-- [end:protegus-installer-restrictions] -->
