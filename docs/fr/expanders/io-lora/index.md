# Module d’extension sans fil iO-LORA

<div style="text-align: center;">
  <img src="./image3.webp" alt="Face avant du module d’extension sans fil TRIKDIS iO-LORA, avec les voyants NETWORK, OUTPUT et POWER. Le boîtier porte l’inscription 9-26 V, 0,1 A max. et les repères de bornes +DC, -DC, D0, D1, +5V, 1 Wire/OUT wgd, COM, IN1, NC, C et NO." width="200">
</div>

## Description 

Les modules d’extension sans fil iO-LORA, associés à l’émetteur-récepteur RF-LORA, augmentent le nombre d’entrées et de sorties de la centrale d’alarme « FLEXi » SP3 grâce à une liaison radio bidirectionnelle.


Compatible avec la centrale d’alarme [SP3](../../control-panels/sp3/index.md) et avec les contrôleurs de portail et d’accès [GATOR Cellular](../../gate-controllers/gator/index.md) et [GATOR WiFi](../../gate-controllers/gator-wifi/index.md).
Il est possible de raccorder au module iO-LORA une sonde de température (1 pièce) et des lecteurs de clés à contact (« iButton »). La sortie PGM (relais) du module permet de commander à distance (marche/arrêt) divers appareils électriques. L’iO-LORA dispose d’une entrée numérique.

### Caractéristiques

**Communication :**

- Portée radio jusqu’à 5 000 m en champ libre.

- Jusqu’à 8 modules d’extension sans fil *iO-LORA* peuvent être raccordés à la centrale *« FLEXi » SP3*. Ces 8 emplacements sont partagés avec les autres modules de la liste « RS485 modules » de la centrale, y compris le RF-LORA s’il figure dans la liste.

- Les produits à partir de la version matérielle iO-LO_x30x_7_230418 sont livrés avec une antenne standard adaptée à la plupart des applications. <u>Lorsqu’il faut garantir une communication de qualité à la distance maximale, utilisez une antenne à gain radio plus élevé (AX-ANT-KIT – 433 MHz, AX-ANT01S SF – 868 MHz)</u>.

**Entrées et sorties :**

- Le bus « 1-Wire » permet de raccorder une sonde de température (1 pièce) et des lecteurs de clés à contact (« iButton »).
- 1 entrée, de type configurable : NF, NO.

- 1 sortie (relais).

Raccordement :
- Le module d’extension sans fil iO-LORA est relié à la centrale « FLEXi » SP3 par l’intermédiaire de l’émetteur-récepteur RF-LORA.

### Caractéristiques techniques 

| Paramètre | Description |
|----|----|
| Fréquence d’émission | Version 4F : 433,3 - 434,7 MHz /​ version 8F : 867 - 869 MHz |
| Type de modulation | LORA |
| Tension d’alimentation | 9-26 V DC |
| Consommation | Jusqu’à 50 mA (veille) /​ jusqu’à 100 mA (brièvement, pendant l’émission) |
| Chiffrement des messages | Oui |
| Portée en champ libre | Jusqu’à 5 000 m |
| Entrée | 1, type configurable : NF, NO |
| Sortie | 1, relais, 250 V AC, 4 A |
| Sonde de température | 1, Maxim®/​Dallas® DS18S20, DS18B20 |
| Environnement de fonctionnement | Température de –20 °C à +50 °C, humidité relative jusqu’à 80 % à +20 °C |
| Dimensions | 62 x 77 x 25 mm |
| Poids | 80 g |

### Éléments du module 

<img alt="Deux photos du module iO-LORA, boîtier fermé à gauche et carte électronique apparente à droite. À gauche : 1, voyants lumineux (NETWORK, OUTPUT, POWER) ; 2, encoche d’ouverture du boîtier sur le bord droit. À droite : 3, bornier de raccordement externe ; 4, bouton SW2 d’appairage du module et de test de la liaison ; 5, commutateur DIP SW1." src="./image4.webp" style="display: block; margin: 1rem auto; max-width: 600px; height: auto;" />

1. Voyants lumineux.
2. Encoche d’ouverture du boîtier.
3. Bornier de raccordement externe.
4. Bouton « SW2 » d’appairage du module et de test de la liaison.
5. Commutateur DIP « SW1 ».

!!! note "Réglages du commutateur DIP « SW1 »"
    Pour les produits de version matérielle iO-LO_x30x_7_230418 :

    1. Fréquence radio (`OFF` - RF1 ; `ON` - RF2). Permet de changer de canal radio lorsque le canal utilisé est très chargé.
    2. Type de modulation (`OFF` - rapide ; `ON` - lente). La position `ON` permet d’augmenter la portée d’environ 2 fois (selon les conditions environnantes). Si la liaison est de bonne qualité en position `OFF`, privilégiez cette position : en position `ON`, les performances du système diminuent.

    **REMARQUE :** sur les modules iO-LORA et RF-LORA, les positions du commutateur `SW1` doivent être identiques. Sinon, la liaison radio ne fonctionne pas.

### Fonction des bornes 

| Borne           | Description                                               |
|-----------------|-----------------------------------------------------------|
| +DC             | Borne d’alimentation (9-26 V DC, positif)                 |
| -DC             | Borne d’alimentation (9-26 V DC, négatif)                 |
| D0              | Non utilisée                                              |
| D1              | Non utilisée                                              |
| +5V             | Borne d’alimentation positive 5 V pour les appareils « **1-Wire** » |
| 1Wire /​ OUT wgd | Borne du bus de données « **1-Wire** » (« **OUT wgd** » : non utilisée) |
| COM             | Borne commune négative                                    |
| IN1             | 1 entrée, de type configurable NO, NF (réglage d’usine : NO) |
| NC              | Borne NF du relais                                        |
| C               | Borne C du relais                                         |
| NO              | Borne NO du relais                                        |

### Signalisation par voyants 

| Voyant | État | Description |
|-----------|--------------|-------------|
| NETWORK | Éteint | Pas de signal radio |
| NETWORK | Vert clignotant | Niveau du signal radio de 0 à 10. Un niveau de 4 est suffisant. |
| OUTPUT/KEY | Vert fixe | Sortie relais activée |
| OUTPUT/KEY | Jaune fixe | Clé à contact Dallas activée |
| POWER | Éteint | Pas de tension d’alimentation |
| POWER | Vert clignotant | Tension d’alimentation normale |
| POWER | Jaune clignotant | Tension d’alimentation faible (≤ 11,5 V) |

## Schémas de raccordement 

### Fixation 

1.  Retirez le couvercle supérieur.

<img alt="Deux dessins montrant comment retirer le couvercle supérieur de l’iO-LORA. À gauche : introduire un tournevis dans l’encoche du bord supérieur. À droite : appuyer vers le bas sur le manche du tournevis pour libérer le couvercle." src="./image5.webp" style="display: block; margin: 1rem auto; max-width: 750px; height: auto;" />

2.  Retirez la carte électronique.

3.  Fixez le fond du boîtier à l’emplacement voulu avec des vis.

4.  Remettez la carte en place.

5.  Refermez le couvercle supérieur.

<img alt="Dessin du boîtier de l’iO-LORA : la vue de droite montre le fond et ses trous de fixation ; la vue de gauche montre la carte électronique au bord du boîtier, avec un point de retenue entouré et une flèche dirigée vers l’extérieur." src="./image6.webp" style="display: block; margin: 1rem auto; max-width: 520px; height: auto;" />

### Raccordement de l’alimentation 

<img alt="Schéma de raccordement : alimentation vers l’iO-LORA. +12V de l’alimentation vers +DC, 0V vers -DC ; l’alimentation est repérée +12 V." src="./image7.webp" style="display: block; margin: 1rem auto; max-width: 400px; height: auto;" />

### Raccordement de l’entrée 

L’iO-LORA dispose d’une entrée. Le type d’entrée est configurable : NF, NO.

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin: 1rem 0;">
  <figure style="margin: 0;">
    <img src="./image8.webp" alt="Circuit d’entrée normalement ouvert (NO) : le contact NO ouvert est placé entre IN et COM." style="width: 100%; height: auto;" />
  </figure>
  <figure style="margin: 0;">
    <img src="./image9.webp" alt="Circuit d’entrée normalement fermé (NF) : le contact NF fermé est placé entre IN et COM." style="width: 100%; height: auto;" />
  </figure>
</div>

### Raccordement d’une sonde de température 

Raccordez les sondes de température selon le schéma ci-dessous. Une sonde de température Maxim®/Dallas® DS18S20 ou DS18B20 (1 pièce) peut être raccordée au module d’extension sans fil *iO-LORA*. Si la sonde est reliée par un câble de plus de 0,5 m, nous recommandons un câble à paires torsadées (UTP4x2x0,5 ou STP4x2x0,5). La borne « +5V » de la carte alimente en 5 V DC les appareils raccordés au bus de données « 1-Wire ».

<img alt="Schéma de raccordement : iO-LORA vers une sonde de température DS18B20. Fil rouge : +5V vers +Vdd. Fil jaune : 1 Wire vers DQ. Fil noir : C vers GND." src="./image10.webp" style="display: block; margin: 1rem auto; max-width: 480px; height: auto;" />

Le courant de sortie maximal est de 0,2 A. La sortie est protégée contre les surcharges : si le courant maximal admissible est dépassé, l’alimentation est coupée automatiquement. La centrale « FLEXi » SP3 reconnaît et appaire automatiquement la sonde de température raccordée.

### Raccordement d’un lecteur CZ-Dallas 

Le lecteur de clés iButton **CZ-Dallas** se raccorde à l’iO-LORA par le bus de données « **1 Wire** ». Les fils reliés au bus de données peuvent mesurer jusqu’à 30 m.

<img alt="Schéma de raccordement : iO-LORA vers un lecteur CZ-Dallas. Alimentation : 12-26V + vers +DC, - vers -DC. Lecteur : fil blanc de 1-Wire vers le lecteur ; fil gris de COM vers le lecteur, relié au fil jaune LED-. C est relié à +DC ; NO alimente la LED+ ROUGE par une résistance de 1k et NF alimente la LED+ verte par une résistance de 1k. Les fils vert et marron des LED sont repérés. Liaison 1-Wire jusqu’à 30 m. Réglez xOUT sur « System State » : alarme activée, voyant rouge ; alarme désactivée, voyant vert." src="./image11.webp" style="display: block; margin: 1rem auto; max-width: 750px; height: auto;" />

### Raccordement des modules iO-LORA 

<img alt="Schéma de raccordement : SP3 vers RF-LORA, puis liaison radio vers les modules iO-LORA 1 à 8, jusqu’à 5 000 m. AUX+ (+12 V) de la SP3 vers +DC du RF-LORA, AUX- vers -DC, 485 A vers A RS 485, 485 B vers B RS485. Module 1 : 12-26V vers +DC et -DC ; +5V, 1-Wire et COM vers Vdd+, DQ et GND d’une sonde de température (DS18B20 ou DS18S20). Module 8 : 12-26V vers +DC et -DC ; 1-Wire vers le fil blanc d’un lecteur CZ-Dallas, COM vers les fils gris et jaune LED- ; C est relié à +DC, NO alimente la LED+ ROUGE par 1k et NF alimente la LED+ verte par 1k. Liaison 1-Wire du lecteur jusqu’à 30 m ; réglez xOUT sur « System State » pour obtenir le rouge alarme activée et le vert alarme désactivée." src="./image12.webp" style="display: block; margin: 1rem auto; max-width: 100%; height: auto;" />

!!! note
    Il faut d’abord raccorder un émetteur-récepteur RF-LORA à la centrale
    « FLEXi » SP3 ; jusqu’à 8 modules d’extension sans fil iO-LORA peuvent
    ensuite être raccordés. Pour raccorder la sonde de température, nous
    recommandons un câble à paires torsadées (UTP4x2x0,5 ou STP4x2x0,5).
    Les lecteurs de clés iButton **CZ-Dallas** et la sonde de température
    doivent être raccordés au bus « **1-Wire** ».

## Centrale d’alarme « FLEXi » SP3

1.  Raccordez un émetteur-récepteur RF-LORA à la centrale « FLEXi » SP3.

2.  Mettez sous tension l’alimentation de la centrale « FLEXi » SP3.

3.  Mettez sous tension le module d’extension sans fil iO-LORA.

4.  Lancez ***TrikdisConfig**.*

5.  Raccordez la « FLEXi » SP3 à un ordinateur avec un câble USB Mini-B, ou connectez-vous à la « FLEXi » SP3 à distance.

6.  Cliquez sur **Read [F4]** pour que le logiciel lise les paramètres actuels de la centrale « FLEXi » SP3. Si une fenêtre de saisie du code administrateur s’ouvre, saisissez le code administrateur à six caractères.

7.  Dans la liste **Modules**, sélectionnez **iO-LORA expander**.

8.  Dans le champ **Serial No.**, saisissez le numéro de série du module iO-LORA.

<img alt="TrikdisConfig SP3, fenêtre Modules, onglet RS485 modules. La ligne ID 1 a pour Module iO-LORA expander, avec un champ Serial No. renseigné, Area 1 et Name Expander ID1." src="./image13.webp" style="display: block; margin: 1rem auto; max-width: 100%; height: auto;" />

9.  Dans l’onglet **Zones**, configurez l’entrée du module.

<img alt="TrikdisConfig SP3, fenêtre Zones, onglet Zones settings. La liste Input propose RS485 Expander ID1, IN1 pour affecter l’entrée du module à une zone ; le tableau indique aussi Area, Definition, Type et les paramètres de transmission." src="./image14.webp" style="display: block; margin: 1rem auto; max-width: 100%; height: auto;" />

10. Dans l’onglet **PGM**, configurez la sortie PGM du module.

<img alt="TrikdisConfig SP3, fenêtre PGM, onglet Outputs. La PGM 2 a pour PGM output RS485 Expander ID1, OUT1, pour Output definition Remote Control et pour Pulse Time 10 s." src="./image15.webp" style="display: block; margin: 1rem auto; max-width: 100%; height: auto;" />

11. Si une sonde de température est raccordée au module iO-LORA, elle apparaît dans la liste **Sensors**.

<img alt="TrikdisConfig SP3, fenêtre Sensors. La sonde ID 1 a pour Module type RS485 Expander ID1, avec les champs Serial No., Sensor name, Max, Min, High, Low et Delay, min ; l’exemple indique Max 30, Min 20, High et Low cochés, et Delay 0." src="./image16.webp" style="display: block; margin: 1rem auto; max-width: 100%; height: auto;" />

12. Une fois la configuration terminée, cliquez sur **Write [F5]**.

13. Attendez la fin de la mise à jour.

14. Cliquez sur **Disconnect** et débranchez le câble USB.

## Consignes de sécurité 

Le module d’extension sans fil iO-LORA doit être installé et entretenu uniquement par du personnel qualifié.

Lisez attentivement ce manuel avant l’installation afin d’éviter les erreurs pouvant entraîner un dysfonctionnement, voire endommager l’équipement.

Coupez toujours l’alimentation avant d’effectuer un raccordement électrique.

Toute modification ou réparation non autorisée par le fabricant entraîne l’annulation de la garantie.

<img alt="Symbole de poubelle à roulettes barrée : le produit ne doit pas être jeté avec les déchets ménagers." src="./image2.webp" style="display: inline; height: 1.2em; vertical-align: middle;" />Respectez les règles locales de tri des déchets : ne jetez pas cet équipement ni ses composants avec les ordures ménagères.
