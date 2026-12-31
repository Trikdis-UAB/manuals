# Émetteur-récepteur sans fil RF-LoRa

<div style="text-align: center;">
  <img src="./image1.webp" alt="Face avant du boîtier blanc de l’émetteur-récepteur sans fil RF-LORA : connecteur d’antenne SMA sur le dessus, voyants DATA/TROUBLE et POWER, et bornier à vis vert repéré +DC, -DC, A 485, B 485, IO1, COM, IO2, IO3, COM, IO4." width="200">
</div>

## Description

L’émetteur-récepteur **RF-LORA**, associé aux modules d’extension sans fil iO-LORA et iO-8-LORA, augmente le nombre d’entrées et de sorties de la centrale d’alarme « FLEXi » SP3 grâce à une liaison radio bidirectionnelle.


Compatible avec la centrale d’alarme [SP3](../../control-panels/sp3/index.md) et avec les contrôleurs de portail et d’accès [GATOR Cellular](../../gate-controllers/gator/index.md) et [GATOR WiFi](../../gate-controllers/gator-wifi/index.md).
Jusqu’à 8 modules LORA (iO-LORA, iO-8-LORA, PB-LORA) peuvent être raccordés à la centrale d’alarme « FLEXi » SP3 par l’intermédiaire de l’émetteur-récepteur RF-LORA. La liste « RS485 modules » de la centrale compte 8 emplacements, partagés par tous les modules qui y sont ajoutés (par exemple aussi iO-8 ou E485). Si le RF-LORA figure lui-même dans la liste, il occupe un emplacement et il en reste 7 pour les autres modules.

### Caractéristiques

**Communication :**

- Portée radio jusqu’à 5 000 m en champ libre.

- Un seul émetteur-récepteur *RF-LORA* peut être raccordé à la centrale *« FLEXi » SP3*.

- Le produit est livré avec une antenne standard adaptée à la plupart des applications. <u>Lorsqu’il faut garantir une communication de qualité à la distance maximale, utilisez une antenne à gain radio plus élevé (AX-ANT-KIT – 433 MHz, AX-ANT01S_SF – 868 MHz)</u>.

**Raccordement :**

- L’émetteur-récepteur *RF-LORA* est relié à la centrale *« FLEXi » SP3* par le bus RS485.
### Caractéristiques techniques 

| Paramètre | Description |
|----|----|
| Fréquence d’émission | Version 8F : 867-869 MHz /​ version 4F : 433,3-434,7 MHz |
| Type de modulation | LORA |
| Tension d’alimentation | 9-26 V DC |
| Consommation | Jusqu’à 50 mA (veille) /​ jusqu’à 150 mA (brièvement, pendant l’émission) |
| Chiffrement des messages | Oui |
| Portée en champ libre | Jusqu’à 5 000 m |
| Environnement de fonctionnement | Température de –20 °C à +50 °C, humidité relative jusqu’à 80 % à +20 °C |
| Dimensions | 62 x 82 x 25 mm |
| Poids | 80 g |

### Éléments de l’émetteur-récepteur

<img alt="Schéma annoté de la face avant et du boîtier ouvert de l’émetteur-récepteur RF-LORA, avec sept éléments repérés : 1, le connecteur d’antenne SMA ; 2, les voyants DATA/TROUBLE et POWER ; 3, une languette de verrouillage latérale ; 4, le bornier ; 5, un port mini-USB ; 6, un cavalier repéré SW1 ; 7, un bouton près du connecteur d’antenne." src="./image3.webp" style="display: block; margin: 1rem auto; max-width: 480px; height: auto;" />

1. Connecteur SMA pour l’antenne radio.
2. Voyants lumineux.
3. Encoche d’ouverture du boîtier.
4. Bornier de raccordement externe.
5. Connecteur USB Mini-B pour la mise à jour du firmware.
6. Commutateur DIP « SW ».
7. Bouton « DJ1 » d’activation/désactivation du mode d’appairage des modules LORA.

!!! note "Réglages du commutateur DIP « SW »"
    1. Fréquence radio (« OFF » - RF1 ; « ON » - RF2). Permet de changer de canal radio lorsque le canal utilisé est très chargé.
    2. Type de modulation (« OFF » - rapide ; « ON » - lente). La position « ON » permet d’augmenter la portée d’environ 2 fois (selon les conditions environnantes). Si la liaison est de bonne qualité en position « OFF », privilégiez cette position.

    **REMARQUE :** sur le RF-LORA et les autres modules LORA, les positions du commutateur « SW » doivent être identiques. Sinon, la liaison radio ne fonctionne pas.

### Fonction des bornes 

| Borne    | Description                         |
|----------|-------------------------------------|
| +DC      | Borne d’alimentation (9-26 V DC, positif) |
| -DC      | Borne d’alimentation (9-26 V DC, négatif) |
| A 485    | Contact A du bus *RS485*            |
| B 485    | Contact B du bus *RS485*            |
| IO1-IO4  | Non utilisées                       |
| COM      | Non utilisée                        |

### Signalisation par voyants 

| Voyant | État | Description |
|-----------|--------------|-------------|
| DATA/TROUBLE | Rouge clignotant/fixe | Communication avec le module interrompue |
| DATA/TROUBLE | Clignotement alterné vert/rouge | Mode d’appairage des modules LORA |
| DATA/TROUBLE | Vert allumé pendant 3 secondes | Module LORA déjà appairé (en mode d’appairage) |
| POWER | Éteint | Pas de tension d’alimentation |
| POWER | Vert clignotant | Tension d’alimentation normale |
| POWER | Jaune clignotant | Tension d’alimentation faible (≤ 11,5 V) |
| POWER | Jaune | Pas de communication avec la centrale « FLEXi » SP3 par le bus RS485 |

## Schémas de raccordement 

### Fixation 

1.  Retirez le couvercle supérieur.

<img alt="Deux dessins au trait de mains utilisant un tournevis pour ouvrir le côté du boîtier, puis pour soulever la carte électronique." src="./image4.webp" style="display: block; margin: 1rem auto; max-width: 780px; height: auto;" />

2.  Retirez la carte électronique.

3.  Fixez le fond du boîtier à l’emplacement voulu avec des vis.

4.  Remettez la carte électronique en place.

5.  Refermez le couvercle supérieur.

<img alt="Dessin au trait de la carte électronique, avec une flèche pointant vers une patte de fixation sur son bord, à côté d’un dessin distinct de la plaque arrière du boîtier montrant les trous de vis et une fente de fixation murale." src="./image5.webp" style="display: block; margin: 1rem auto; max-width: 520px; height: auto;" />

### Raccordement de l’émetteur-récepteur RF-LORA à la centrale d’alarme « FLEXi » SP3 

<img alt="Schéma de raccordement : les bornes AUX+, AUX-, 485 A et 485 B de la centrale SP3 sont reliées, chacune par une ligne repérée (+12V ou données), aux bornes +DC, -DC, A RS485 et B RS485 du RF-LORA." src="./image6.webp" style="display: block; margin: 1rem auto; max-width: 400px; height: auto;" />

### Raccordement des modules LORA 

<img alt="Schéma de raccordement : les bornes AUX+, AUX-, 485 A et 485 B de la centrale SP3 sont reliées aux bornes +DC, -DC, A RS485 et B RS485 du RF-LORA ; le RF-LORA communique par radio (jusqu’à 5 000 m) avec un ou plusieurs modules iO-LORA ou iO-8-LORA, dont les bornes +DC et -DC sont reliées chacune à une alimentation 12-26 V distincte." src="./image7.webp" style="display: block; margin: 1rem auto; max-width: 780px; height: auto;" />

## Configuration avec TrikdisConfig

1.  Raccordez un émetteur-récepteur RF-LORA à la centrale « FLEXi » SP3.

2.  Mettez sous tension l’alimentation de la centrale « FLEXi » SP3.

3.  Mettez sous tension les modules d’extension sans fil iO-LORA et/ou iO-8-LORA.

4.  Lancez ***TrikdisConfig**.*

5.  Raccordez la « FLEXi » SP3 à un ordinateur avec un câble USB Mini-B, ou connectez-vous à la « FLEXi » SP3 à distance.

6.  Cliquez sur **Read [F4]** pour que le logiciel lise les paramètres actuels de la centrale « FLEXi » SP3. Si une fenêtre de saisie du code administrateur s’ouvre, saisissez le code administrateur à six caractères.

7.  Dans la liste **Modules**, sélectionnez **iO-LORA expander** (**iO-8-LORA expander**).

8.  Dans le champ **Serial No.**, saisissez le numéro de série du module iO-LORA (iO-8-LORA).

<img alt="Capture d’écran de TrikdisConfig, onglet Modules : le tableau RS485 modules liste un iO-LORA expander et un iO8-LORA expander, avec leurs champs ID, numéro de série, zone et nom." src="./image8.webp" style="display: block; margin: 1rem auto; max-width: 100%; height: auto;" />

9.  Dans l’onglet **Zones**, configurez l’entrée du module.

<img alt="Capture d’écran de TrikdisConfig, onglet Zones settings, avec la liste Input ouverte pour la zone 6 : options Disable, SP3 I/O et diverses entrées et sorties RS485 Expander ID." src="./image9.webp" style="display: block; margin: 1rem auto; max-width: 100%; height: auto;" />

10. Dans l’onglet **PGM**, configurez la sortie PGM du module.

<img alt="Capture d’écran de TrikdisConfig, onglet PGM Outputs : liste des numéros de PGM avec les sorties RS485 Expander affectées, les définitions de sortie, les durées d’impulsion et les cases CMS/Prot." src="./image10.webp" style="display: block; margin: 1rem auto; max-width: 100%; height: auto;" />

11. Une fois la configuration terminée, cliquez sur **Write [F5]**.

12. Attendez la fin de la mise à jour.

13. Cliquez sur **Disconnect** et débranchez le câble USB.

14. Activez les entrées et commutez les sorties pour tester l’installation.

## Consignes de sécurité 

Le module d’alarme anti-intrusion doit être installé et entretenu uniquement par du personnel qualifié.

Lisez attentivement ce manuel avant l’installation afin d’éviter les erreurs pouvant entraîner un dysfonctionnement, voire endommager l’équipement.

Coupez toujours l’alimentation avant d’effectuer un raccordement électrique.

Toute modification ou réparation non autorisée par le fabricant entraîne l’annulation de la garantie.

<img alt="Symbole de poubelle à roulettes barrée : le produit ne doit pas être jeté avec les déchets ménagers." src="./image2.webp" style="height: 1.2em; vertical-align: middle;" />Respectez les règles locales de tri des déchets : ne jetez pas cet équipement ni ses composants avec les ordures ménagères.
