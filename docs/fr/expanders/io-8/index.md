# Module d’extension d’entrées/sorties iO-8

<div style="text-align: center;">
  <img src="./cover.webp" alt="Photo du circuit imprimé vert du module d’extension iO-8 : bornes +DC, -DC, A, B et AUX d’alimentation à gauche, et huit bornes d’entrée numérotées de 1 à 8, chacune avec une borne commune C, le long du bord inférieur." width="400">
</div>

Le module d’extension iO-8 permet d’augmenter le nombre d’entrées et de sorties d’un appareil TRIKDIS compatible.

L’iO-8 dispose de 8 contacts, configurables chacun en entrée ou en sortie.

Les caractéristiques techniques et la liste à jour des appareils TRIKDIS compatibles se trouvent sur la [page iO-8 de *trikdis.com*](http://www.trikdis.com/).

Compatible avec [SP3](../../control-panels/sp3/index.md), [CG17](../../control-panels/cg17/index.md), [GT+](../../alarm-communicators/cellular/gt-plus/index.md), [GT](../../alarm-communicators/cellular/gt/index.md), [G16](../../alarm-communicators/cellular/g16/index.md), [G16T](../../alarm-communicators/cellular/g16t/index.md), [G17F](../../alarm-communicators/fire-panels/g17f/index.md), [E16](../../alarm-communicators/e16/index.md), [E16T](../../alarm-communicators/e16t/index.md), [GATOR Cellular](../../gate-controllers/gator/index.md) et [GATOR WiFi](../../gate-controllers/gator-wifi/index.md).

**Pour installer l’iO-8, procédez comme suit :**

1.  Raccordez l’iO-8 à un appareil TRIKDIS compatible, comme indiqué :

<img alt="Schéma de raccordement : les bornes +DC, -DC, 485 A et 485 B d’un appareil TRIKDIS sont reliées par quatre fils parallèles, repérés (+12 V), aux bornes +DC, -DC, A et B correspondantes du module iO-8." src="./image1.webp" style="display: block; margin: 1rem auto; max-width: 350px; height: auto;" />

2.  Raccordez les entrées comme indiqué :

<img alt="Trois schémas de raccordement d’une entrée (xIN) et de la borne commune (C) de l’iO-8 : à un contact normalement ouvert, à un contact normalement fermé, et à un contact normalement ouvert ou fermé associé à une résistance de fin de ligne de 2,2 kΩ (10 kΩ)." src="./image2.webp" style="display: block; margin: 1rem auto; max-width: 400px; height: auto;" />

Les schémas de raccordement des entrées et les valeurs des résistances dépendent de l’appareil principal auquel le module iO-8 est raccordé.

3.  Raccordez les sorties comme indiqué :

<img alt="Deux schémas de raccordement : les bornes AUX+ et xOUT de l’iO-8 reliées à la bobine d’un relais dont les contacts donnent les bornes NF, C et NO ; et, séparément, à une résistance de 2,2 kΩ en série avec une LED." src="./image3.webp" style="display: block; margin: 1rem auto; max-width: 530px; height: auto;" />

4.  Branchez un câble USB à l’appareil TRIKDIS principal et ouvrez le logiciel TrikdisConfig. Cliquez sur **Read [F4]**.

5.  Allez dans la fenêtre **Modules**, puis cliquez sur une ligne libre du tableau **RS485 modules**. Sélectionnez **iO-8 expander** dans la liste déroulante, comme indiqué :

<img alt="Capture d’écran de TrikdisConfig, fenêtre Modules : tableau RS485 modules avec la liste déroulante ouverte sur la ligne 1. L’option iO-8 expander est sélectionnée parmi Not available, iO expander, iO-WL radio expander, TM17 Reader, RF-SH wireless transceiver, FLS fuel sensor, E485 communicator et W485 (W17u) module." src="./image4.webp" style="display: block; margin: 1rem auto; max-width: 520px; height: auto;" />

6.  Saisissez le numéro de série de l’iO-8 (chiffres uniquement) dans la cellule de droite. Ce numéro figure sur l’étiquette de l’iO-8.

7.  Dans les listes déroulantes **Input** et **PGM Output** (fenêtre **Zones and PGM**), les entrées et les sorties de l’iO-8 apparaissent désormais et peuvent être activées :

    <img alt="Capture d’écran de TrikdisConfig, fenêtre Zones : liste déroulante Input de la zone 1 ouverte, avec les options Disable, CG17 1 IN et RS485 Expander ID1 IO2 à IO8. L’option RS485 Expander ID1, IO2 est sélectionnée." src="./image5.webp" style="display: block; margin: 1rem auto; max-width: 480px; height: auto;" />

La configuration peut varier selon l’appareil TRIKDIS principal. Configurez les zones et les sorties PGM en vous référant au manuel de l’appareil principal.

8.  Une fois terminé, cliquez sur **Write [F5]** et débranchez le câble USB.

9.  Activez les entrées et commutez les sorties pour tester l’installation.
