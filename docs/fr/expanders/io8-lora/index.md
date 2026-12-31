# Module d’extension sans fil iO8-LoRa

<div style="text-align: center;">
  <img src="./image1.webp" alt="Photo de la carte électronique du module d’extension iO8-LoRa, avec ses borniers, ses voyants, le bouton SW1 et le commutateur DIP SW2." width="400">
</div>

## Description 

Les modules d’extension sans fil iO-8-LORA, associés à l’émetteur-récepteur RF-LORA, augmentent le nombre d’entrées et de sorties de la centrale d’alarme « FLEXi » SP3 grâce à une liaison radio bidirectionnelle.


Compatible avec la centrale d’alarme [SP3](../../control-panels/sp3/index.md) et avec le contrôleur de portail et d’accès [GATOR Cellular](../../gate-controllers/gator/index.md).
Le module d’extension sans fil iO-8-LORA dispose de 8 bornes E/S, chacune configurable en entrée (IN) ou en sortie (OUT).

### Caractéristiques

**Communication :**

- Portée radio jusqu’à 5 000 m en champ libre.

- Jusqu’à 8 modules d’extension sans fil *iO-8-LORA* peuvent être raccordés à la centrale *« FLEXi » SP3*. Ces 8 emplacements sont partagés avec les autres modules de la liste « RS485 modules » de la centrale, y compris le RF-LORA s’il figure dans la liste.

- Les produits à partir de la version matérielle iO8_x5xx_7_230419 sont livrés avec une antenne standard adaptée à la plupart des applications. <u>Lorsqu’il faut garantir une communication de qualité à la distance maximale, utilisez une antenne à gain radio plus élevé (AX-ANT-KIT – 433 MHz, AX-ANT01S SF – 868 MHz)</u>.

Entrées et sorties :
- 8 bornes E/S, chacune configurable en entrée (IN) ou en sortie (OUT). Types d’entrée (IN) : ATZ, EOL, NC, NO. Différentes valeurs de résistances peuvent être utilisées dans les circuits de type EOL et ATZ.

**Raccordement :**

- Le module d’extension sans fil iO-8-LORA est relié à la centrale « FLEXi » SP3 par l’intermédiaire de l’émetteur-récepteur RF-LORA.

### Caractéristiques techniques 

| Paramètre | Description |
|----|----|
| Fréquence d’émission | Version 4F : 433,3 - 434,7 MHz /​ version 8F : 867 - 869 MHz |
| Type de modulation | LORA |
| Tension d’alimentation | 10-26 V DC |
| Consommation | Jusqu’à 50 mA (veille) /​ jusqu’à 120 mA (brièvement, pendant l’émission) |
| Chiffrement des messages | Oui |
| Portée en champ libre | Jusqu’à 5 000 m |
| Bornes à double fonction [E/​S] | 8, fonction IN ou OUT choisie lors de la programmation. En IN, types disponibles : NC, NO, EOL, EOL_T, 3EOL, ATZ, ATZ_T. En OUT, la borne devient une sortie à collecteur ouvert (OC) jusqu’à 100 mA |
| Environnement de fonctionnement | Température de –20 °C à +50 °C, humidité relative jusqu’à 80 % à +20 °C |
| Dimensions | 65 x 90 x 12 mm |
| Poids | 80 g |

### Éléments du module 

<img alt="Photo numérotée de la carte du module iO8-LoRa à gauche. Le repère 1 désigne les voyants lumineux ; le 2, les bornes de raccordement externe ; le 3, le bouton SW1 d’appairage du module et de test de la liaison ; le 4, le commutateur DIP SW2. Les noms numérotés figurent dans une liste à droite." src="./image3.webp" style="display: block; margin: 1rem auto; max-width: 860px; height: auto;" />

!!! note "Réglages du commutateur DIP « SW2 »"
    Pour les produits de version matérielle iO8_x5xx_7_230419 :

    1. Fréquence radio (`OFF` - RF1 ; `ON` - RF2). Permet de changer de canal radio lorsque le canal utilisé est très chargé.
    2. Type de modulation (`OFF` - rapide ; `ON` - lente). La position `ON` permet d’augmenter la portée d’environ 2 fois (selon les conditions environnantes). Si la liaison est de bonne qualité en position `OFF`, privilégiez cette position : en position `ON`, les performances du système diminuent.

    **REMARQUE :** sur les modules iO8-LORA et RF-LORA, les positions du commutateur `SW` doivent être identiques. Sinon, la liaison radio ne fonctionne pas.

### Fonction des bornes 

| Borne    | Description                           |
|----------|---------------------------------------|
| +DC      | Borne d’alimentation (10-26 V DC, positif) |
| -DC      | Borne d’alimentation (10-26 V DC, négatif) |
| A        | Borne A du bus de données *RS485*     |
| B        | Borne B du bus de données *RS485*     |
| 1- 8     | Bornes d’entrée/​sortie                |
| C        | Borne commune négative                |

### Signalisation par voyants 

| Voyant | État | Description |
|-----------|--------------|-------------|
| NETWORK | Éteint | Pas de signal radio |
| NETWORK | Vert clignotant | Niveau du signal radio de 0 à 10. Un niveau de 3 est suffisant. |
| POWER | Éteint | Pas de tension d’alimentation |
| POWER | Vert clignotant | Tension d’alimentation normale |
| POWER | Jaune clignotant | Tension d’alimentation faible (≤ 11,5 V) |

## Schémas de raccordement 

### Raccordement de l’alimentation 

<img alt="Schéma de raccordement : alimentation vers l’iO-8-LORA. +12V vers +DC, 0V vers -DC ; le fil positif est repéré (+12 V)." src="./image4.webp" style="display: block; margin: 1rem auto; max-width: 480px; height: auto;" />

### Raccordement des entrées 

La carte du module iO-8-LORA comporte 8 bornes IO1 à IO8 (entrées) pour raccorder des circuits de détection. Chaque borne peut être configurée en entrée et recevoir des attributs de zone : type de circuit (NO, NC, EOL, EOL_T, 3EOL, ATZ, ATZ_T) ; sensibilité aux événements temporaires du circuit ; fonction de zone (Delay, Instant, Instant Stay, Interior, Interior Stay, Fire, Keyswitch, 24_hour, Silent, Silent 24h).

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin: 1rem 0;">
  <figure style="margin: 0;">
    <img src="./image5.webp" alt="Circuit d’entrée normalement ouvert (NO) : un contact NO relie IOx à C lorsqu’il est fermé. Aucune résistance n’est représentée." style="width: 100%; height: auto;" />
  </figure>
  <figure style="margin: 0;">
    <img src="./image6.webp" alt="Circuit d’entrée normalement fermé (NF) : un contact NF relie IOx à C. Aucune résistance n’est représentée." style="width: 100%; height: auto;" />
  </figure>
  <figure style="margin: 0;">
    <img src="./image7.webp" alt="Tableau des valeurs de résistances, colonnes RT, R1, R2. Les six lignes sont : 2,2k, 2,2k, 4,7k ; 1k, 1k, 2,2k ; 5,6k, 5,6k, 3,3k ; 5,6k, 3,3k, 5,6k ; 3,3k, 6,8k, 3,3k ; et 2,2k, 4,7k, 8,2k." style="width: 100%; height: auto;" />
  </figure>
</div>

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin: 1rem 0;">
  <figure style="margin: 0;">
    <img src="./image8.webp" alt="Circuit d’entrée normalement ouvert avec résistance de fin de ligne (EOL) : IOx et C sont reliés par la résistance R1, avec un contact NO monté en parallèle sur R1." style="width: 100%; height: auto;" />
  </figure>
  <figure style="margin: 0;">
    <img src="./image9.webp" alt="Circuit d’entrée normalement fermé avec résistance de fin de ligne (EOL) : IOx est relié à C par un contact NF en série avec la résistance R1." style="width: 100%; height: auto;" />
  </figure>
  <figure style="margin: 0;">
    <img src="./image10.webp" alt="Schéma de raccordement : entrée EOL_T normalement fermée entre IOx et C. Le contact d’autoprotection NF et la résistance RT sont en série ; le contact NF du détecteur et la résistance R1 sont en parallèle entre RT et C." style="width: 100%; height: auto;" />
  </figure>
</div>

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin: 1rem 0;">
  <figure style="margin: 0;">
    <img src="./image11.webp" alt="Schéma de raccordement : entrée normalement fermée sans résistance de fin de ligne (ATZ) entre IOx et C. La borne 1 du détecteur a un contact NF en parallèle avec R1 ; la borne 2 du détecteur a un contact NF en parallèle avec R2. Les deux circuits de détection sont en série." style="width: 100%; height: auto;" />
  </figure>
  <figure style="margin: 0;">
    <img src="./image12.webp" alt="Schéma de raccordement : entrée ATZ_T normalement fermée entre IOx et C. La borne 1 du détecteur a un contact d’autoprotection NF en série avec RT, puis un contact NF en parallèle avec R1. La borne 2 du détecteur a un contact d’autoprotection NF en série, puis un contact NF en parallèle avec R2." style="width: 100%; height: auto;" />
  </figure>
</div>

<img alt="Schéma de raccordement : entrée 3EOL normalement fermée entre IOx et C. Un contact d’autoprotection NF et RT sont en série avec les circuits d’alarme et d’anti-masque. Le contact NF d’alarme est en parallèle avec R1 ; le contact NF d’anti-masque est en parallèle avec R2." src="./image13.webp" style="display: block; margin: 1rem auto; max-width: 480px; height: auto;" />

### Raccordement d’un relais 

Les bornes du relais permettent de commander à distance (marche/arrêt) divers appareils électriques. La borne E/S universelle du module d’extension sans fil *iO-8-LORA* doit être configurée en sortie (OUT) et avoir la définition « Remote control ».

<img alt="Schéma de raccordement : iO-8-LORA vers un relais. AUX+ et IOx sont reliés à la bobine du relais. Le relais fournit les contacts repérés NC, C et NO." src="./image14.webp" style="display: block; margin: 1rem auto; max-width: 400px; height: auto;" />

### Raccordement des modules iO-8-LORA à la centrale « FLEXi » SP3 

<img alt="Schéma de raccordement : SP3 vers RF-LORA et jusqu’à huit modules iO-8-LORA. AUX+ (+12 V) de la SP3 vers +DC du RF-LORA, AUX- vers -DC, 485 A vers A RS 485 et 485 B vers B RS485. Le RF-LORA communique par radio avec les modules sur une distance pouvant atteindre 5 000 m. Chaque iO-8-LORA a sa propre alimentation 12-26 V reliée à +DC et -DC." src="./image15.webp" style="display: block; margin: 1rem auto; max-width: 760px; height: auto;" />

!!! note
    Il faut d’abord raccorder un émetteur-récepteur RF-LORA à la centrale
    d’alarme « FLEXi » SP3 ; jusqu’à 8 modules d’extension sans fil
    iO-8-LORA peuvent ensuite être raccordés.

## Centrale d’alarme « FLEXi » SP3

1.  Raccordez un émetteur-récepteur RF-LORA à la centrale « FLEXi » SP3.

2.  Mettez sous tension l’alimentation de la centrale « FLEXi » SP3.

3.  Mettez sous tension le module d’extension sans fil iO-8-LORA.

4.  Lancez ***TrikdisConfig**.*

5.  Raccordez la « FLEXi » SP3 à un ordinateur avec un câble USB Mini-B, ou connectez-vous à la « FLEXi » SP3 à distance.

6.  Cliquez sur **Read [F4]** pour que le logiciel lise les paramètres actuels de la centrale « FLEXi » SP3. Si une fenêtre de saisie du code administrateur s’ouvre, saisissez le code administrateur à six caractères.

7.  Dans la liste **Modules**, sélectionnez **iO-8-LORA expander**.

8.  Dans le champ **Serial No.**, saisissez le numéro de série du module iO-8-LORA.

<img alt="TrikdisConfig SP3, fenêtre Modules, onglet RS485 modules. La ligne 1 indique un iO8-LORA expander avec un numéro de série saisi, Area 1 et Name Expander ID1. La ligne 2 indique Not available, Area 1 et Name Expander ID2." src="./image16.webp" style="display: block; margin: 1rem auto; max-width: 100%; height: auto;" />

9.  Dans l’onglet **Zones**, configurez les entrées du module.

<img alt="TrikdisConfig SP3, fenêtre Zones, onglet Zones settings. La liste Input ouverte contient Disable, SP3 10 I/O et les entrées IO1, IO2 et IO3 de RS485 Expander ID1 ; RS485 Expander ID1, IO1 est en surbrillance pour une zone." src="./image17.webp" style="display: block; margin: 1rem auto; max-width: 100%; height: auto;" />

10. Dans l’onglet **PGM**, configurez les sorties PGM du module.

<img alt="TrikdisConfig SP3, fenêtre PGM, onglet Outputs. La colonne PGM output indique BELL pour la PGM 1 et RS485 Expander ID1, IO2 pour la PGM 222. La PGM 222 a pour Output definition Remote Control et pour Pulse Time, s la valeur 10." src="./image18.webp" style="display: block; margin: 1rem auto; max-width: 100%; height: auto;" />

11. Une fois la configuration terminée, cliquez sur **Write [F5]**.

12. Attendez la fin de la mise à jour.

13. Cliquez sur **Disconnect** et débranchez le câble USB.

## Consignes de sécurité 

Le module d’extension sans fil iO-8-LORA doit être installé et entretenu uniquement par du personnel qualifié.

Lisez attentivement ce manuel avant l’installation afin d’éviter les erreurs pouvant entraîner un dysfonctionnement, voire endommager l’équipement.

Coupez toujours l’alimentation avant d’effectuer un raccordement électrique.

Toute modification ou réparation non autorisée par le fabricant entraîne l’annulation de la garantie.

<img alt="Symbole de poubelle à roulettes barrée : le produit ne doit pas être jeté avec les déchets ménagers." src="./image2.webp" style="display: inline; height: 1.2em; vertical-align: middle;" />Respectez les règles locales de tri des déchets : ne jetez pas cet équipement ni ses composants avec les ordures ménagères.
