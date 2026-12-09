# Contrôleur de portail cellulaire GATOR

<div style="text-align: center;">
  <img src="./image1.webp" alt="Boîtier du contrôleur GATOR : voyants NETWORK, DATA, POWER et TROUBLE sur la face avant, connecteur d'antenne sur le dessus et bornier à vis le long du bas." width="400">
</div>


##  Description 

Le contrôleur de portail cellulaire permet de commander à distance des portails automatiques et d’autres équipements.

Les utilisateurs commandent le contrôleur avec l’application Protegus2, par appel téléphonique ou par SMS. Le contrôleur reconnaît jusqu’à 7 numéros de téléphone d’administrateur et 1000 numéros d’utilisateur. Il est possible de définir pour le contrôleur une programmation horaire de commande par utilisateur, ainsi qu’un compteur limitant le nombre de commandes d’un utilisateur donné. Le contrôleur cellulaire peut envoyer des SMS pour signaler l’activation et le rétablissement des entrées et des sorties (le texte des SMS est personnalisable). Il peut aussi envoyer des messages d’événements au récepteur d’une société de télésurveillance. En raccordant au contrôleur un module WiFi (W485) ou Ethernet (E485), vous pouvez envoyer les messages d’événements et commander le contrôleur par Internet, sans fil ou par câble, sans utiliser les données mobiles de la carte SIM. Avec l’émetteur-récepteur RF-LORA, vous pouvez raccorder au contrôleur GATOR le module d’extension sans fil iO8-LORA (1 unité) et des modules d’extension sans fil iO-LORA (jusqu’à 8 unités). Les lecteurs RFID raccordés aux modules d’extension sans fil iO-LORA peuvent commander jusqu’à 8 sorties PGM (contrôleur GATOR en version de programme 2.13 ou supérieure). Un module d’extension iO-LORA avec lecteur RFID ne commande qu’une seule sortie PGM.

### Caractéristiques

**Commande à distance**

- Avec l’application mobile/Internet *Protegus2*.

- Par SMS.

- Par appel téléphonique.

**Messages pour les utilisateurs**

- Envoie les messages d’événements à l’application *Protegus2* ou par SMS.

**Messages pour la société de télésurveillance**

- Envoie les informations d’événements en codes Contact ID aux récepteurs logiciels et matériels TRIKDIS, qui fonctionnent avec tout logiciel de télésurveillance.

- Peut envoyer en même temps les messages d’événements au récepteur de la société de télésurveillance et fonctionner avec l’application *Protegus2*.

- Si la liaison avec le récepteur principal est perdue, les messages sont envoyés automatiquement à un récepteur de secours.

**Entrées et sorties**

- 2 entrées (IN), de type au choix : NO ; NC ; EOL.


- 2 entrées/sorties universelles. Le mode de fonctionnement (entrée ou sortie) est configurable.

- 1 sortie (OUT) : relais.

- Avec un module d’extension iO-LORA, vous pouvez ajouter une entrée et une sortie PGM (relais). Au total, vous pouvez ajouter 8 modules d’extension iO-LORA (jusqu’à 8 entrées et 8 sorties PGM supplémentaires).

- Un module d’extension iO8 ou iO8-LORA permet d’ajouter d’autres entrées et sorties. Le contrôleur GATOR accepte un seul module d’extension iO8 ou iO8-LORA.

**Configuration et installation**

- Installation rapide et simple.

- L’ajout et la suppression d’utilisateurs se font avec l’application Protegus2 (connecté avec les droits d’administrateur), par SMS ou avec le logiciel TrikdisConfig.

- L’appareil se configure avec un câble USB Mini-B ou à distance avec le logiciel TrikdisConfig.

- Mise à jour du firmware à distance.

- Deux niveaux d’accès à la configuration de l’appareil : installateur et administrateur.

### Caractéristiques techniques

| Paramètre | Description |
|-----------|-------------|
| Fréquences du modem 2G | 850 /​ 900 /​ 1800 /​ 1900 MHz |
| Fréquences du modem LTE : EU (Europe) LA (Amérique latine) | LTE-FDD : B1/​B3/​B5/​B7/​B8/​B20/​B28 LTE-FDD : B2/​B3/​B4/​B5/​B7/​B8/​B28/​B66 |
| Tension d’alimentation | 9-32 V DC 12-24 V AC |
| Consommation | 100 mA |
| Entrées | 2, type au choix : NC, NO, EOL=10 kΩ |
| Entrées/​sorties universelles | 2, configurables en entrée IN de type NC, NO, EOL=10 kΩ, ou en sortie OUT (collecteur ouvert (OC) 50 mA) |
| Sortie | 1, relais, 1 A 30 V DC, 0,5 A 125 V AC |
| Mémoire des événements non envoyés | Jusqu’à 60 événements |
| Mémoire du journal des événements | Jusqu’à 5000 événements |
| Utilisateurs qui reçoivent des messages et ont le droit de commande | 7 |
| Utilisateurs qui ont le droit de commande | 1000 |
| Conditions d’utilisation | Température de –20 °C à +50 °C, humidité relative jusqu’à 80 % à +20 °C |
| Dimensions | 92 x 62 x 26 mm |
| Poids | 80 g |

### Éléments du contrôleur

1.  Voyants lumineux.

2.  Fente d’ouverture du boîtier (face avant).

3.  Port USB Mini-B pour la programmation du contrôleur.

4.  Bornier pour les raccordements externes.

5.  Logement de la carte nano-SIM.

6.  Connecteur SMA de l’antenne cellulaire.

<img alt="Éléments du contrôleur GATOR. Photo de gauche : 1 voyants lumineux ; 2 fente d'ouverture du boîtier (face avant). Photo de droite : 3 port USB Mini-B pour la programmation du contrôleur ; 4 bornier pour les raccordements externes ; 5 logement de la carte nano-SIM ; 6 connecteur SMA de l'antenne cellulaire." src="./image4.webp" style="width:4.606299212598425in;height:2.7874015748031496in" />

### Rôle des bornes 

| **Borne** | **Description** |
|----|:---|
| AC/​+DC | Borne d’alimentation (9-32 V DC positif ; 12-24 V AC) |
| AC/​-DC | Borne d’alimentation (9-32 V DC négatif ; 12-24 V AC) |
| 1 IN | 1<sup>re</sup> entrée, de type au choix : NO, NC, EOL (valeur d’usine : NO) |
| 2 IN | 2<sup>e</sup> entrée, de type au choix : NO, NC, EOL (valeur d’usine : désactivée) |
| COM | Borne commune |
| 3 I/​O | Entrée/sortie (valeur d’usine : désactivée) |
| 4 I/​O | Entrée/sortie (valeur d’usine : désactivée) |
| NC | Borne NC du relais |
| C | Borne C du relais |
| NO | Borne NO du relais |
| A RS485 | Contact A du bus *RS485* |
| B RS485 | Contact B du bus *RS485* |

### Signalisation par voyants 

| Voyant | État | Description |
|-----------|--------------|-------------|
| NETWORK | Vert fixe | Connecté au réseau mobile |
| NETWORK | Jaune clignotant | Niveau du signal mobile de 0 à 5. Un niveau de 3 est suffisant. |
| DATA | Vert fixe | Un message est en cours d’envoi |
| DATA | Jaune fixe | Des messages d’événements non envoyés se trouvent dans la mémoire tampon |
| POWER | Vert clignotant | La tension d’alimentation est suffisante |
| POWER | Jaune clignotant | La tension d’alimentation est insuffisante |
| POWER | Rouge et jaune clignotants | Le mode de configuration est activé |
| TROUBLE | Éteint | Aucun défaut de fonctionnement |
| TROUBLE | 1 clignotement | Aucune carte SIM insérée |
| TROUBLE | 2 clignotements | Le code PIN de la carte SIM est incorrect |
| TROUBLE | 3 clignotements | Connexion au réseau mobile impossible |
| TROUBLE | 4 clignotements | Connexion impossible au GATOR ou au récepteur IP principal |
| TROUBLE | 5 clignotements | Connexion impossible au récepteur IP de secours |
| TROUBLE | 6 clignotements | L’horloge interne n’est pas réglée |
| TROUBLE | 7 clignotements | La tension d’alimentation est insuffisante |

Si la signalisation par voyants ne fonctionne pas, vérifiez l’alimentation et les raccordements.

!!! note
    Avant de commencer l’installation, vérifiez que vous disposez du
    matériel nécessaire :
    
    1.  Un câble USB Mini-B pour la configuration.
    
    2.  Un câble d’au moins 4 fils pour raccorder le contrôleur.
    
    3.  Un tournevis plat de 2,5 mm.
    
    4.  Une antenne cellulaire externe si la réception est faible à l’endroit de l’installation.
    
    5.  Une carte nano-SIM activée (la demande de code PIN peut être désactivée).
    
    6.  La notice de l’automatisme du portail auquel le contrôleur de portail cellulaire va être raccordé.
    
    Commandez le matériel nécessaire séparément auprès de votre revendeur local.
### Contenu standard du colis : contrôleur de portail cellulaire *GATOR* 

|  \- | Contrôleur de portail cellulaire GATOR   | 1 pièce  |
|----:|-----------------------------------|--------|
|  \- | Antenne cellulaire                       | 1 pièce  |
|  \- | Résistance 10 kΩ                    | 3 pièces |
|  \- | Ruban adhésif double face (5 cm) | 1 pièce  |
|  \- | Vis                             | 2 pièces |

## Schémas de raccordement du contrôleur de portail cellulaire 

### Fixation 

1.  Retirez le couvercle supérieur. Retirez la partie enfichable du bornier.

2.  Retirez la carte électronique.

3.  Fixez la base du boîtier à l’endroit voulu avec les vis.

4.  Remettez en place la carte et le bornier.

5.  Vissez l’antenne cellulaire.

6.  Insérez la carte nano-SIM.

7.  Refermez le couvercle supérieur.

<img alt="Deux schémas de fixation. À gauche : la languette de maintien de la carte électronique est entourée, avec une flèche vers la gauche pour le retrait. À droite : les deux trous de vis de la base du boîtier sont entourés." src="./image5.webp" style="width:3.4645669291338583in;height:1.7716535433070866in" />

<img alt="Une carte nano-SIM glisse dans le sens de la flèche vers son logement sur la carte électronique du contrôleur." src="./image6.webp" style="width:2.2913385826771653in;height:0.984251968503937in" />

### Schéma de raccordement de l’alimentation 

Raccordez le contrôleur avec des fils d’après le schéma ci-dessous.

<img alt="Schéma de raccordement : alimentation et commande du portail vers le GATOR. Alimentation : ~230 V par un fusible FU 125 mA, 250 V vers un transformateur ~230 V/16 V, 10 VA, 50 Hz ; son secondaire est raccordé à AC/+ DC et AC/- DC. Une alimentation DC de remplacement est indiquée : 9-32 V, 0,2 A. Commande du portail : contacts C et NO de 5 OUT, de pouvoir de coupure 1 A / 30 V DC ou 0,5 A / 125 V AC." src="./image7.webp" style="width:4.0in;height:2.8464566929133857in" />

### Schémas de raccordement des entrées 

Le contrôleur possède quatre entrées IN (dont deux universelles, utilisables en entrée ou en sortie) pour raccorder différents détecteurs d’alarme. Ces entrées fonctionnent en mode NC, NO ou EOL. Raccordez les entrées selon le type défini (NC, NO, EOL), comme le montrent les schémas ci-dessous :

<img alt="Quatre circuits d'entrée de COM à INx. Normalement ouvert (NO) : contact NO ; court-circuit : alarme, ouvert : rétablissement. Normalement fermé (NC) : contact NC ; court-circuit : rétablissement, ouvert : alarme. Normalement fermé avec résistance de fin de ligne (EOL) de 10k : contact NC et résistance de 10k en série ; court-circuit : alarme, ouvert : alarme, 10k : rétablissement. Normalement ouvert avec résistance de fin de ligne (EOL) de 10k : contact NO et résistance de 10k en parallèle ; court-circuit : alarme, ouvert : alarme, 10k : rétablissement." src="./image8.webp" style="width:5.417322834645669in;height:1.7007874015748032in" />

### Schéma de raccordement du relais 

Le schéma ci-dessus montre le raccordement du relais lorsque le contrôleur est alimenté par une source DC. Les bornes du relais permettent de commander à distance (mise en marche/arrêt) différents appareils électriques. La borne I/O du contrôleur doit être configurée en mode sortie (OUT).

<img alt="Schéma de raccordement : GATOR vers un relais externe. AC/+DC et xI/O du GATOR sont raccordées à la bobine du relais ; le relais fournit les bornes de contact NC, C et NO." src="./image9.webp" style="width:2.4645669291338583in;height:0.8740157480314961in" />

### Schéma de raccordement d’un automatisme de portail au contrôleur 

<img alt="Schéma de raccordement : logique de commande du portail vers le GATOR par le relais K1. Alimentation : 24 V du portail vers AC/+ DC du GATOR, 0 V vers AC/- DC. État du portail : OUT et N du portail vers la bobine de K1 ; contact de K1 entre 1 IN et COM du GATOR. Commande du portail : COM du portail vers C de 5 OUT du GATOR, IN du portail vers NO de 5 OUT." src="./image10.webp" style="width:3.8858267716535435in;height:2.6692913385826773in" />

Tous les raccordements doivent être effectués hors tension. / Le rôle et la tension des bornes de l’automatisme du portail sont décrits en détail dans la notice du portail. / Les bornes IN et COM du portail servent à commander le portail. / Le portail possède une sortie d’état (OUT) qui indique s’il est fermé ou ouvert. Cette sortie d’état peut être une sortie en tension ou une sortie relais. Sur le schéma, le relais K1 est raccordé à une sortie en tension du portail automatique. Lorsque le portail est ouvert, une tension (~230 V) est présente entre les sorties en tension OUT et N du portail. Le relais intermédiaire K1 est alors activé et il active l’entrée 1IN du contrôleur. L’état de l’entrée 1IN du contrôleur indique avec précision l’état du portail (fermé ou ouvert).

### Schéma de raccordement d’un lecteur RFID (Wiegand 26/34) 

La configuration du contrôleur avec un lecteur RFID est décrite au chapitre 5.3, fenêtre « IN/OUT ».

Schéma de raccordement d’un seul lecteur RFID au contrôleur GATOR.

<img alt="Schéma de raccordement : un lecteur RFID Wiegand 26/34 avec clavier et un bouton de sortie (Exit) vers le GATOR. Alimentation DC 9-16 V, 0,5 A vers AC/+ DC et AC/- DC. Lecteur : R rouge (+U) vers AC/+ DC, G vert (D0) vers 1 IN, W blanc (D1) vers 2 IN, B noir (GND) vers COM. Bouton de sortie entre COM et 3 I/O. Commande du portail sur C et NO de 5 OUT, pouvoir de coupure 1 A / 30 V DC ou 0,5 A / 125 V AC." src="./image11.webp" style="width:4.590009842519685in;height:3.9033409886264216in" />

Dans TrikdisConfig, indiquez qu’un seul lecteur RFID et le bouton « **Exit** » sont utilisés. Lorsque vous appuyez sur le bouton « **Exit** », la sortie 5OUT du contrôleur est activée pendant la durée d’impulsion définie. Si le bouton « **Exit** » n’est pas raccordé au contrôleur, il n’est pas nécessaire de cocher la case « **IO3** **as exit button** ».

<img alt="TrikdisConfig Gator, fenêtre IN/OUT. Sous Tag reader settings, Wiegand reader mode est réglé sur Single Reader et IO3 as exit button (5 OUT) est coché." src="./image12.webp" style="width:7.086614173228346in;height:2.594488188976378in" />

Schéma de raccordement de deux lecteurs RFID au contrôleur GATOR.

<img alt="Schéma de raccordement : lecteurs RFID Wiegand 26/34 d'entrée et de sortie, avec clavier, vers le GATOR. Alimentation DC 9-16 V, 0,5 A vers AC/+ DC et AC/- DC. Les deux lecteurs : R rouge (+U) vers AC/+ DC et B noir (GND) vers COM. Lecteur d'entrée : G vert (D0) vers 1 IN, W blanc (D1) vers 2 IN ; lecteur de sortie : G vers 3 I/O, W vers 4 I/O. Commande du portail sur C et NO de 5 OUT, pouvoir de coupure 1 A / 30 V DC ou 0,5 A / 125 V AC." src="./image13.webp" style="width:4.830009842519685in;height:3.9000076552930882in" />

Lorsque deux lecteurs RFID sont raccordés au contrôleur, indiquez dans TrikdisConfig que deux lecteurs RFID sont utilisés.

<img alt="TrikdisConfig Gator, fenêtre IN/OUT. Sous Tag reader settings, Wiegand reader mode est réglé sur Dual Reader." src="./image14.webp" style="width:7.086614173228346in;height:2.4448818897637795in" />

### Schéma de raccordement du module WiFi W485 

Contrôleur en version de firmware 1.06 ou supérieure. / Le module *W485* envoie les messages au centre de télésurveillance (CMS) et aux applications *Protegus2* par un routeur WiFi. Lorsque la connexion WiFi est disponible, le contrôleur envoie les messages d’événements par le module *W485*. Si la connexion WiFi est interrompue, le contrôleur envoie les messages par GPRS. Lorsque la connexion WiFi est rétablie, le contrôleur recommence à envoyer les messages par le module *W485*. / La configuration du module WiFi *W485* pour qu’il fonctionne avec le contrôleur est décrite au chapitre 5.4, fenêtre « Modules ». / Aucune carte SIM n’est nécessaire lorsque le *W485* est utilisé avec le contrôleur*.*

<img alt="Schéma de raccordement : GATOR vers W485. Alimentation 10-28 V DC, 0,5 A : le positif est raccordé à AC/+ DC du GATOR et à + DC du W485 ; le négatif à AC/- DC du GATOR et à - DC du W485, avec des points de jonction. Liaison RS485 jusqu'à 100 m : A 485 du GATOR vers A 485 du W485, B 485 vers B 485." src="./image15.webp" style="width:3.141732283464567in;height:2.1496062992125986in" />

### Schéma de raccordement du module Ethernet E485 

Contrôleur en version de firmware 1.06 ou supérieure. / Le module *E485* envoie les messages au centre de télésurveillance (CMS) et aux applications *Protegus2* par une connexion Internet filaire. Avec le *E485*, les messages vers le CMS et le *GATOR* passent par Internet filaire et les données mobiles ne sont pas utilisées. Si la connexion Internet filaire est interrompue, le contrôleur envoie les messages par Internet mobile. Lorsque la connexion filaire est rétablie, le contrôleur recommence à envoyer les messages par le module *E485*. / La configuration du module *E485* pour qu’il fonctionne avec le contrôleur est décrite au chapitre 5.4, fenêtre « Modules ». / Aucune carte SIM n’est nécessaire lorsque le *E485* est utilisé avec le contrôleur*.*

<img alt="Schéma de raccordement : GATOR vers E485. Alimentation 10-28 V DC, 0,5 A : le positif est raccordé à AC/+ DC du GATOR et à + DC du E485 ; le négatif à AC/- DC du GATOR et à - DC du E485, avec des points de jonction. Liaison RS485 jusqu'à 100 m : A 485 du GATOR vers A 485 du E485, B 485 vers B 485." src="./image16.webp" style="width:3.141732283464567in;height:2.1496062992125986in" />

### Schéma de raccordement du module d’extension iO-LORA avec lecteur RFID 

Contrôleur GATOR en version de firmware 2.13 ou supérieure.

Raccordez l’émetteur-récepteur RF-LORA au contrôleur GATOR. Vous pouvez ensuite utiliser le module d’extension iO-LORA auquel est raccordé le lecteur RFID (Wiegand 26/34). Le lecteur RFID commande la sortie PGM du module d’extension iO-LORA auquel il est raccordé.

<img alt="Schéma de raccordement : GATOR vers RF-LORA et modules d'extension iO-LORA. Alimentation DC commune 9-16 V, 0,5 A : AC/+ DC du GATOR vers + DC du RF-LORA, AC/- DC vers - DC ; A RS485 vers A RS485, B RS485 vers B RS485. Liaison sans fil du RF-LORA vers les iO-LORA, jusqu'à 5000 m ; les modules 1* à 8* sont représentés, chacun avec une alimentation 9-16 V. Sur l'iO-LORA 1*, lecteur RFID Wiegand 26/34 : R rouge (+U) vers +DC, B noir (GND) vers -DC, G vert (D0) vers D0, W blanc (D1) vers D1. Bouton de sortie entre COM et IN ; commande du portail sur C et NO, pouvoir de coupure 2 A / 230 V AC." src="./image17.webp" style="width:7.086805555555555in;height:5.251388888888889in" />

Lancez TrikdisConfig. Raccordez le GATOR à l’ordinateur par un câble USB Mini-B, ou connectez-vous à distance. Cliquez sur le bouton **Read [F4]** : TrikdisConfig affiche les paramètres actuels du contrôleur. Si le code est demandé, saisissez dans la fenêtre qui s’affiche le code à 6 chiffres de l’administrateur ou de l’installateur. Sélectionnez « **iO-LORA controller** » dans la liste « **Modules** ». Dans le champ « **Serial No.** », saisissez le numéro de série de l’appareil.

<img alt="Écran Modules de TrikdisConfig Gator. La ligne sélectionnée indique iO-LORA controller dans la colonne Module ; le champ Serial No. est mis en évidence pour la saisie." src="./image18.webp" style="width:7.086614173228346in;height:1.3700787401574803in" />

Dans la liste « **IN/OUT** », la fonction « **EXIT button** » doit être attribuée à l’entrée « **6 IN** ». Lorsque vous appuyez sur le bouton « **Exit** », la sortie « **7 OUT** » de l’iO-LORA est activée pendant la durée d’impulsion définie.

<img alt="Écran IN/OUT de TrikdisConfig Gator. Dans Input/Output settings, le champ Function de 6 IN indique Exit butt ; 7 OUT est réglée sur Output, de type Pulse, avec une impulsion de 3 secondes." src="./image19.webp" style="width:7.086614173228346in;height:2.283464566929134in" />

Dans la liste « **Users** », indiquez le numéro de la carte RFID, le nom de l’utilisateur, activez le droit de commander la sortie PGM, indiquez la sortie PGM (qui sera commandée par l’utilisateur) et le code. Une fois les paramètres définis, cliquez sur **Write [F5]**. Attendez la fin de la mise à jour des paramètres du contrôleur. Cliquez sur « **Disconnect** » et débranchez le câble USB.

<img alt="Écran User list de TrikdisConfig Gator. Une ligne d'utilisateur en surbrillance a les champs E-mail address, Phone/RFID, Name et Code renseignés, En coché et la sortie 7 cochée." src="./image20.webp" style="width:7.086614173228346in;height:2.9015748031496063in" />

Activez la sortie PGM avec le badge RFID ou le code. Appuyez sur le bouton « **Exit** » (la sortie PGM doit s’activer pendant la durée d’impulsion définie).

### Schéma de raccordement des modules d’extension iO8 et iO8-LORA 

Le contrôleur *GATOR* peut être raccordé à un module d’extension *iO8* ou *iO8-LORA* pour augmenter le nombre d’entrées (IN) et de sorties (OUT). Un seul module d’extension *iO8* ou *iO8-LORA* peut être raccordé au contrôleur. / Schéma de raccordement du module d’extension *iO8*.

<img alt="Schéma de raccordement : GATOR vers iO8. Alimentation (10-28 V DC, 0,5 A) : le positif est raccordé à AC/+ DC du GATOR et à + DC de l'iO8 ; le négatif à AC/- DC du GATOR et à - DC de l'iO8, avec des points de jonction. Liaison RS485 (jusqu'à 100 m) : A RS485 du GATOR vers A de l'iO8, B RS485 du GATOR vers B de l'iO8." src="./image21.webp" style="width:3.346673228346457in;height:2.1333377077865268in" />

Schéma de raccordement du module d’extension iO8-LORA.

<img alt="Schéma de raccordement : GATOR vers RF-LORA, puis liaison sans fil vers l'iO8-LORA. GATOR vers RF-LORA : AC/+ DC vers + DC, AC/- DC vers - DC, A RS485 vers A 485, B RS485 vers B 485. L'alimentation DC (9-16 V, 0,5 A) rejoint les deux premières liaisons par des points de jonction. RF-LORA vers iO8-LORA : liaison sans fil jusqu'à 5000 m. Alimentation 9-16 V distincte vers +DC et -DC de l'iO8-LORA." src="./image22.webp" style="width:5.936678696412948in;height:1.94667104111986in" />

## Configuration rapide du contrôleur 

!!! note
    Le contrôleur est préconfiguré en usine pour fonctionner. Un appel
    depuis n’importe quel téléphone vers le numéro de la carte SIM du
    contrôleur active la sortie relais 5 OUT pendant 3 (trois) secondes.
    Le contrôleur peut être installé sans configuration supplémentaire si
    ce mode de fonctionnement convient.
1.  Insérez une carte nano-SIM dans le contrôleur. Désactivez la demande de code PIN de la carte avant de l’insérer dans le contrôleur.

2.  Raccordez une source d’alimentation au contrôleur (voir le chapitre 2, « Schémas de raccordement du contrôleur de portail cellulaire »).

3.  Mettez le contrôleur sous tension. Les voyants du contrôleur doivent alors indiquer :

- le voyant « POWER » clignote en vert ;

- le voyant « NETWORK » est vert fixe et clignote en jaune.

Avec les paramètres par défaut, toute personne qui appelle le numéro de la carte SIM insérée dans le contrôleur peut le commander.

Pour que seules certaines personnes puissent commander le contrôleur, envoyez une commande SMS contenant les numéros de téléphone des personnes autorisées (exemple de commande SMS : ***SETU 123456 +370xxxxxxxx#Peter#peter@trikdis.com**).* Après réception de cette commande, le contrôleur ne réagit qu’aux numéros de la liste. Il ignore les appels entrants des autres numéros.

!!! note
    Pour modifier les paramètres par défaut ou activer d’autres fonctions
    du contrôleur, reportez-vous au chapitre 5, « Définition des
    paramètres avec le logiciel TrikdisConfig ».
## Commande à distance 

### Commande par appel téléphonique 

!!! note
    La première personne qui appelle le contrôleur (ou lui envoie un SMS)
    devient l’administrateur du système et est la seule à pouvoir
    administrer et commander le contrôleur par commandes SMS.
Appelez le numéro de la carte SIM insérée dans le contrôleur. Le contrôleur rejette automatiquement l’appel et active la *sortie relais 5 OUT* pendant *3 (trois)* secondes. Avec les paramètres par défaut, toute personne qui appelle le numéro de la carte SIM insérée dans le contrôleur peut le commander.

### Commande avec le clavier du téléphone 

Le contrôleur décroche et permet de commander les sorties par un appel téléphonique lorsque l’utilisateur est autorisé à commander plusieurs sorties OUT :

1.  Appelez le numéro de la carte SIM du contrôleur. Le contrôleur décroche.

2.  Avec le clavier du téléphone, composez la commande (des exemples de commandes figurent dans le tableau **Commandes DTMF**).

#### Commandes DTMF (ne fonctionnent pas avec les modules GV17_2E70 et GV17_2S70)

| Code DTMF | Fonction | Description |
|-----------|----------|-------------|
| OUTPUT*STATE# | Commande de sortie | Commande de sortie (mise en marche/arrêt ; mise en marche/arrêt pendant la durée d’impulsion). OUTPUT : numéro de la sortie commandée. STATE : commande — 0 : désactiver la sortie ; 1 : activer la sortie ; 2 : désactiver la sortie pendant la durée d’impulsion ; 3 : activer la sortie pendant la durée d’impulsion ; (la durée d’impulsion de la sortie se définit avec TrikdisConfig, dans le tableau Input/Output settings) # : symbole de fin de commande. Ex. (activer la sortie 5) : 5*1# Ex. (activer l’entrée 4 pendant la durée d’impulsion) : 4*3# |
| # | Symbole de fin de commande | En cas d’erreur de saisie, composez # et entrez de nouveau la commande. |

### Commande par le cloud *Protegus2* 

Avec le cloud Protegus2, les utilisateurs commandent le contrôleur à distance. Ils voient aussi l’état du système et reçoivent tous les messages d’événements du système.

1.  Téléchargez et lancez l’application Protegus2, ou utilisez la version navigateur de Protegus2 sur [www.protegus.app](https://www.protegus.app).

    <div style="margin: 20px 0; text-align: center;">
      <a href="https://play.google.com/store/apps/details?id=lt.apps.protegus2" target="_blank" style="display: inline-block; margin-right: 10px;">
        <img src="./protegus-android.webp" alt="Disponible sur Google Play" style="height:50px;">
      </a>
      <a href="https://www.protegus.app" target="_blank" style="display: inline-block; margin-right: 10px;">
        <img src="./protegus-web.webp" alt="Ouvrir l'application web" style="height:50px;">
      </a>
      <a href="https://apps.apple.com/us/app/protegus-2/id1555450252" target="_blank" style="display: inline-block;">
        <img src="./protegus-ios.webp" alt="Télécharger dans l'App Store" style="height:50px;">
      </a>
    </div>

2.  Connectez-vous avec votre nom d’utilisateur et votre mot de passe, ou inscrivez-vous et créez un compte.

!!! warning "Important"
    Pour ajouter le contrôleur à l’application Protegus2 :

    1.  Le service Protegus doit être activé. L’activation du service est
        décrite au chapitre 5.5, fenêtre « IP Reporting » ;

    2.  L’alimentation doit être branchée (le voyant « POWER » clignote en vert) ;

    3.  Le contrôleur doit être enregistré sur le réseau (le voyant « NETWORK » est
        vert fixe et clignote en jaune).
3. Sélectionnez **Ajouter un système** (Add new system).

<img alt="Menu latéral de l'application Protegus2 avec l'entrée Add new system mise en évidence." src="./image27.webp" style="width:2.7559055118110236in;height:2.5826771653543306in" />

4. Saisissez le numéro d'**ID/IMEI unique** (Unique ID/IMEI) du contrôleur, indiqué sur le produit ou sur l’étiquette de l’emballage. Appuyez sur **Suivant** (Next).

<img alt="Écran Scan QR code de Protegus2. Le champ Unique ID/IMEI, le QR code sur l'étiquette d'un produit donné en exemple et le bouton Next sont mis en évidence ; un bouton Scan QR code est aussi disponible." src="./image28.webp" style="width:2.7559055118110236in;height:4.606299212598425in" />

5. Saisissez le nom du système. Appuyez sur **Suivant**.

<img alt="Écran Add new system de Protegus2. Name est réglé sur Gator, Time zone indique Europe/Kaliningrad et Next est mis en évidence." src="./image29.webp" style="width:2.7559055118110236in;height:2.7598425196850394in" />

6. Appuyez sur **Sauter** (Skip).

<img alt="Écran System added successfully de Protegus2. Il propose Personalize pour modifier les noms par défaut et met en évidence Skip pour les modifier plus tard." src="./image30.webp" style="width:2.7559055118110236in;height:3.8464566929133857in" />

7. Patientez 1 minute.

<img alt="Écran du système Gator de Protegus2 : état Online et tuile de commande Output5. Une bannière indique que le système peut mettre jusqu'à 1 minute pour être pleinement opérationnel." src="./image31.webp" style="width:2.7559055118110236in;height:2.405511811023622in" />

8. Activez la sortie PGM en appuyant sur l’icône **Sortie 5** (Output5).

<img alt="Écran du système Gator de Protegus2 : état Online, tuile de commande Output5 mise en évidence." src="./image32.webp" style="width:2.7559055118110236in;height:2.0in" />

### Ajouter un widget sur votre téléphone 

Le widget de commande du portail peut être placé sur l’écran d’accueil de votre téléphone. Le contrôleur doit être enregistré dans le cloud Protegus2. Connectez-vous à l’application Protegus2 sur votre téléphone. Fermez la fenêtre de Protegus2.

Touchez l’écran et maintenez le doigt appuyé. Une barre de paramètres s’affiche.

1.  Appuyez sur **Widgets**.

<img alt="Écran d'accueil Android en mode édition. Le repère 1 met en évidence Widgets dans la barre de paramètres du bas." src="./image33.webp" style="width:2.7559055118110236in;height:3.02755905511811in" />

Repérez Protegus2 dans la barre de paramètres.

2. Sélectionnez « Protegus2 ».

<img alt="Sélecteur de widgets Android. Le repère 2 met en évidence le groupe de widgets Protegus 2." src="./image34.webp" style="width:2.7559055118110236in;height:3.0708661417322833in" />

3. Appuyez sur **Switch Protegus2**.

<img alt="Sélecteur de widgets Android affichant les widgets Protegus 2. Le repère 3 met en évidence le widget Switch Protegus 2." src="./image35.webp" style="width:2.7559055118110236in;height:3.0708661417322833in" />

4. Sélectionnez la sortie du contrôleur **Gator Output5**.

5.  Appuyez sur **ADD WIDGET** (ajouter le widget).

<img alt="Écran de sélection de la sortie du widget Protegus. Le repère 4 marque l'option Gator Output5 sélectionnée ; le repère 5 met en évidence ADD WIDGET." src="./image36.webp" style="width:2.7559055118110236in;height:2.2755905511811023in" />

6. Une icône apparaît sur l’écran du téléphone.

<img alt="Le repère 6 marque le widget bouton marche/arrêt Output5 dans le sélecteur de widgets Protegus 2. En dessous, Switch Protegus 2 est affiché comme widget de 1 x 1." src="./image37.webp" style="width:2.7559055118110236in;height:3.1141732283464565in" />

7. Revenez à l’écran d’accueil. Appuyez sur l’icône.

<img alt="Écran d'accueil du téléphone avec le repère 7 autour du widget gris Output5 (bouton marche/arrêt), à côté de l'icône de l'application Protegus 2." src="./image38.webp" style="width:2.7559055118110236in;height:1.6456692913385826in" />

Un cercle indiquant que la sortie PGM est activée apparaît à l’écran.

<img alt="Écran d'accueil du téléphone avec le widget gris Output5 à côté de l'icône de l'application Protegus 2. Un grand cercle blanc avec un bouton marche/arrêt gris et un petit symbole d'actualisation apparaît en dessous." src="./image39.webp" style="width:2.7559055118110236in;height:2.8818897637795278in" />

8. Lorsque le contrôleur est raccordé à un portail automatique avec indication de l’état du portail, l’icône indique si le portail est ouvert ou fermé.

<img alt="Écran d'accueil du téléphone avec le repère 8 autour du widget Output5, dont le bouton marche/arrêt est vert." src="./image40.webp" style="width:2.7559055118110236in;height:1.5393700787401574in" />

### Ajouter des utilisateurs depuis votre téléphone 

| Lancez l’application Protegus2 sur votre téléphone. Connectez-vous avec votre nom d’utilisateur et votre mot de passe. 1. Appuyez sur **Paramètres** (Settings). |  |
|-----------------------------------------------------------------------------------------------------------|--|
| Appuyez sur **Configuration du système** (System configuration). |  |
| Appuyez sur **Utilisateurs** (Users). |  |
| Appuyez sur **Ajouter un nouvel utilisateur** (Add new user). |  |
| Saisissez l’adresse e-mail de l’utilisateur. Saisissez le nom de l’utilisateur. Saisissez le numéro de téléphone de l’utilisateur. Sélectionnez la sortie PGM que l’utilisateur pourra commander. Appuyez sur **Ajouter un utilisateur** (Add user). |  |
| Le nouvel utilisateur apparaît dans la liste des utilisateurs. Appuyez sur **Retour** (Back) pour revenir à la fenêtre principale. |  |

### Commande par SMS 

Commandez la sortie relais OUT5 avec ces commandes SMS :

> #### OUTPUT5 xxxxxx ON
>
> #### OUTPUT5 xxxxxx OFF
>
> #### OUTPUT5 xxxxxx PULSE=002

| xxxxxx | Mot de passe administrateur de 6 caractères (code par défaut : 123456). |
|----|----|
| ON | Activer la sortie. |
| OFF | Désactiver la sortie. |
| PULSE=ttt | Activer la sortie pendant une durée donnée. « ttt » est la durée d’impulsion en secondes. |

Vous pouvez commander d’autres sorties par SMS, mais il faut d’abord les activer dans TrikdisConfig.

Liste des commandes SMS de commande

| Commande | Données | Description |
|---------|------|-------------|
| OUTPUTx | ON | Activer la sortie. « x » : numéro de la sortie. Ex. : OUTPUT5 123456 ON |
| OUTPUTx | OFF | Désactiver la sortie. « x » : numéro de la sortie. Ex. : OUTPUT5 123456 OFF |
| OUTPUTx | PULSE=ttt | Activer la sortie pendant une durée donnée. « ttt » est la durée d’impulsion en secondes, de 1 à 999. Ex. : OUTPUT5 123456 PULSE=002 |

### Configuration par SMS 

1.  **Changer le mot de passe de l’administrateur**

Pour des raisons de sécurité, changez le mot de passe administrateur par défaut. Envoyez un SMS au format suivant :

#### PSW 123456 xxxxxx

| 123456 | Mot de passe administrateur par défaut.      |
|--------------|--------------------------------------|
| xxxxxx | Nouveau mot de passe administrateur de 6 caractères. |

1.  **Autoriser uniquement certains utilisateurs à commander le système**

Vous pouvez limiter la commande du système à certaines personnes. Depuis le téléphone d’un administrateur, envoyez des SMS contenant les numéros de téléphone et les noms des utilisateurs :

#### SETU xxxxxx +PHONENO#NAME#EMAIL

| xxxxxx  | Mot de passe administrateur de 6 caractères. |
|---------------|----------------------------------|
| PHONENO | Numéro de téléphone de l’utilisateur.             |
| NAME    | Nom de l’utilisateur.                     |
| EMAIL   | Adresse e-mail de l’utilisateur.                   |

Dès que le premier numéro est ajouté à la liste des numéros d’utilisateur du contrôleur, le contrôleur ne réagit qu’aux appels des numéros de la liste. Il ignore les appels des autres numéros.

1.  **Donner les droits d’administrateur à un autre utilisateur**

Vous pouvez donner les droits d’administrateur à d’autres personnes. Elles reçoivent les messages d’information du système et peuvent ajouter des utilisateurs. Envoyez un SMS au format suivant :

#### SETA xxxxxx Nox=+PHONENO#NAME#EMAIL

| xxxxxx | Mot de passe administrateur de 6 caractères. |
|----|:---|
| Nox | x : numéro de l’administrateur dans la liste. (Si vous écrivez **1**, vous transférez vos droits d’administrateur à un autre utilisateur.) |
| PHONENO | Numéro de téléphone de l’administrateur. |
| NAME | Nom ou adresse e-mail de l’administrateur. |
| EMAIL | Adresse e-mail de l’administrateur. |

Liste des commandes SMS de configuration

| Commande | Données | Description |
|---------|------|-------------|
| INFO |  | Demander des informations sur le contrôleur. La réponse contient : type de contrôleur, numéro IMEI, niveau du signal mobile, tension d’alimentation, version du logiciel, numéro de série, date et heure. Ex. : INFO 123456 |
| ASKI |  | Interroger l’état des entrées. Ex. : ASKI 123456 |
| ASKO |  | Interroger l’état des sorties. Ex. : ASKO 123456 |
| SETA | NoX=phoneno#name#email | Ajouter un administrateur à la liste (numéro d’administrateur de 1A à 7A). Ajoute le numéro de téléphone, le nom et l’adresse e-mail à la ligne indiquée. Le numéro doit être séparé du nom par un dièse (#). Le numéro doit commencer par « + » et l’indicatif international. / Ex. : SETA 123456 No3=+37061234567#John#john_M@trikdis.com |
| SETA | NoX=DEL | Supprime le numéro de téléphone et le nom de la ligne indiquée. / Ex. : SETA 123456 No2=DEL |
| SETU | phoneno#name#email | Ajouter un utilisateur (numéro d’utilisateur de 11 à 1010). Ajoute le numéro de téléphone, le nom et l’adresse e-mail à la liste. Le numéro doit être séparé du nom par un dièse (#). Le numéro doit commencer par « + » et l’indicatif international. / Ex. : SETU 123456 +37061234567#Peter#peter@trikdis.com |
| DELU | phoneno | Supprimer l’utilisateur ayant le numéro de téléphone indiqué. Ex. : DELU 123456 +37061234567 |
| DELU | name | Supprimer l’utilisateur ayant le nom indiqué. Ex. : DELU 123456 Peter |
| SETB | Email/phoneNo | Ajouter une entrée à la liste noire (e-mail ; numéro de téléphone). / Ex. : SETB 123456 john_S@trikdis.com / Ex. : SETB 123456 +37060123456 |
| DELB | ALL | Supprimer toute la liste noire. Ex. : DELB 123456 ALL |
| DELB | Email/phoneNo | Supprimer une entrée précise de la liste noire (pour l’adresse e-mail, la casse est importante). / Ex. : DELB 123456 john_S@trikdis.com / Ex. : DELB 123456 +37060123456 |
| RESET |  | Redémarrer le contrôleur. Ex. : RESET 123456 |
| PSW | New password | Changer le mot de passe. Ex. : PSW 123456 654123 |
| TXTA | Object name | Définir le nom de l’objet. Ex. : TXTA 123456 House |
| TXTE | N1= / …… / N5= | Définir le texte du SMS d’activation d’une entrée ou d’une sortie. N1…N5 est le numéro du contact sur le bornier. / Ex. : TXTE 123456 N1=Alarm in the living room |
| TXTR | N1= / …… / N5= | Définir le texte du SMS de rétablissement d’une entrée ou d’une sortie. N1…N5 est le numéro du contact sur le bornier. / Ex. : TXTR 123456 N5=Relay turn off |
| SETD | IDx=yy | Définir le temps d’inactivité de l’entrée « x ». « yy » est le temps d’inactivité en minutes, de 0 à 2880. Lorsque l’entrée est activée, le contrôleur envoie une notification et ne réagit plus aux perturbations suivantes du circuit pendant le temps d’inactivité défini. Avec la valeur 0, l’inactivité est désactivée. Ex. : SETD 123456 ID1=30 |
| RESD | IDx | Réinitialiser le temps d’inactivité de l’entrée « x » si le décompte a commencé. / Ex. : RESD 123456 ID1 |
| TIME | YYYY/MM/DD, / HH:mm:ss | Régler la date et l’heure. / Ex. : TIME 123456 2025/05/09,10:03:00 |
| RDR | PhoneNO#SMStext | Transfère le texte du SMS au numéro indiqué. / Ex. : RDR 123456 +37061234567#Refill account by 10EUR |
| HELLO | ON | Activer la fonction qui informe par SMS un nouvel utilisateur de son ajout au contrôleur GATOR via l’application Protegus2 ou par SMS. / Ex. : HELLO 123456 ON |
| HELLO | OFF | Désactiver la fonction qui informe par SMS un nouvel utilisateur de son ajout au contrôleur GATOR via l’application Protegus2 ou par SMS. / Ex. : HELLO 123456 OFF |
| NATH | ON | Activer le mode de fonctionnement « Not authorized » sans modifier les autres paramètres. / Ex. : NATH 123456 ON / Si le contrôleur commande plusieurs sorties PGM, le SMS est le suivant (active « Not authorized » et les sorties PGM indiquées, et désactive les autres) : / Ex. : NATH 123456 ON=5,7,22 |
| NATH | OFF | Désactiver le mode « Not authorized ». / Ex. : NATH 123456 OFF |
| UUSD | *UUSD code# | Envoie un code USSD à l’opérateur mobile. Les codes USSD fournis par l’opérateur servent à consulter ou recharger le solde de la carte SIM et à d’autres opérations similaires. / Ex. : UUSD 123456 *245# |
| CONNECT | Protegus=ON | Se connecter au cloud Protegus. Ex. : CONNECT 123456 PROTEGUS=ON |
| CONNECT | Protegus=OFF | Se déconnecter du cloud Protegus. Ex. : CONNECT 123456 PROTEGUS=OFF |
| CONNECT | APN=Internet | Nom de l’APN. Ex. : CONNECT 123456 APN=INTERNET |
| CONNECT | USER=user | Utilisateur de l’APN. Ex. : CONNECT 123456 USER=User |
| CONNECT | PSW=password | Mot de passe de l’APN. Ex. : CONNECT 123456 PSW=password |
| CONNECT | Code=password | Changer le mot de passe de connexion au cloud Protegus. / Ex. : CONNECT 123456 Code=123456 |

## Définition des paramètres avec le logiciel *TrikdisConfig* 

Avec TrikdisConfig, vous pouvez modifier les paramètres du contrôleur (si les paramètres par défaut ne suffisent pas) d’après les descriptions des fenêtres du logiciel ci-dessous.

1.  Téléchargez le logiciel de configuration TrikdisConfig sur [www.trikdis.com/lt](http://www.trikdis.com/lt) ([lien direct](https://drive.google.com/uc?export=download&id=1yXhcBs9oGJ6_qNTElp77_pmi1miGmpQV)) et installez-le.

2.  À l’aide d’un tournevis plat, retirez le couvercle du contrôleur comme indiqué ci-dessous :

<img alt="Trois schémas, de gauche à droite : tenez le contrôleur et insérez un tournevis plat dans la fente du couvercle ; déplacez le tournevis vers le bas pour libérer le couvercle ; repérez le connecteur USB Mini-B." src="./image47.webp" style="width:5.905511811023622in;height:1.562992125984252in" />

1.  Raccordez le contrôleur à un ordinateur avec un câble USB Mini-B.

2.  Lancez le logiciel de configuration TrikdisConfig. Le logiciel reconnaît automatiquement l’appareil raccordé et ouvre automatiquement la fenêtre de configuration du contrôleur.

3.  Cliquez sur **Read [F4]** pour afficher les paramètres actuels du contrôleur. Si le code est demandé, saisissez dans la fenêtre qui s’affiche le code de l’administrateur ou de l’installateur.

!!! note
    Le bouton **Read [F4]** lit et affiche les paramètres actuellement
    enregistrés dans l’appareil. / Le bouton **Write [F5]** enregistre
    dans l’appareil les paramètres définis dans le logiciel. / Le bouton
    **Save [F9]** enregistre les paramètres dans un fichier de
    configuration. Vous pourrez charger ces paramètres sur d’autres
    appareils par la suite, ce qui permet de configurer rapidement
    plusieurs appareils avec les mêmes paramètres. / Le bouton
    **Open [F8]** permet de choisir un fichier de configuration et
    d’ouvrir les paramètres enregistrés. / Pour revenir aux paramètres
    d’usine, cliquez sur le bouton « **Restore** » en bas à gauche de la
    fenêtre.
### Barre d’état de TrikdisConfig 

Après le raccordement du contrôleur à TrikdisConfig, le logiciel affiche dans la barre d’état des informations sur l’appareil connecté :

<img alt="Barre d'état de TrikdisConfig : champ IMEI/Unique ID, Status : reading done, Device : GV17_2200, champ du numéro de série, BL : 2.02, FW : 2.16, champ State et connexion USB." src="./image48.webp" style="width:7.086614173228346in;height:0.6614173228346457in" />

| Nom           | Description                                               |
|----------------|-----------------------------------------------------------|
| IMEI/​Unique ID | Numéro IMEI de l’appareil                                  |
| State          | État de fonctionnement                                         |
| Device         | Type d’appareil (doit afficher GV17_xxxx)                   |
| SN             | Numéro de série de l’appareil                                    |
| BL             | Version du lanceur (bootloader)                                          |
| FW             | Version du firmware de l’appareil                                 |
| HW             | Version matérielle de l’appareil                                 |
| State          | Type de connexion avec le logiciel (USB ou à distance) |
| Role           | Niveau d’accès (affiché une fois le code d’accès validé)        |

Lorsque vous cliquez sur **Read [F4]**, le logiciel lit et affiche les paramètres actuellement enregistrés dans le contrôleur. Avec TrikdisConfig, définissez les paramètres nécessaires d’après les descriptions des fenêtres du logiciel ci-dessous.

### Fenêtre « System Options » 

<img alt="Fenêtre System Options de TrikdisConfig Gator. Paramètres généraux : Object ID 0000, Object name GV17, Time set sur GSM modem, Administrator Code 123456, Text language Baltic et Modem reboot désactivé. Paramètres SIM : APN internet avec Auto coché. Le fuseau horaire est +2 heures avec l'heure d'été cochée ; Periodical Test est désactivé." src="./image49.webp" style="width:7.086614173228346in;height:4.188976377952756in" />

**Groupe de paramètres « General »**

- **Object ID** : saisissez le numéro de compte (nombre hexadécimal de 4 caractères, 0-9, A-F) fourni par le centre de télésurveillance (**n’utilisez pas les Object ID FFFE et FFFF**).

- **Object name** : chaque événement est envoyé avec le nom de l’objet.

- **Time set** : choisissez la source de réglage de l’heure.

- **SMS time synchronization** : cochez la case et saisissez le numéro de téléphone de la carte SIM du contrôleur. Le numéro doit comporter l’indicatif international.

- **Administrator Code** : ce code permet de modifier tous les paramètres du contrôleur.

- **Text language** : les SMS sont envoyés avec les caractères de la langue choisie.

- **Hang-up after** : le contrôleur rejette l’appel après la durée indiquée.

- **Modem reboot** : vous pouvez programmer le redémarrage du modem à une heure donnée.

**Groupe de paramètres « Periodical test »**

- **Test Enable** : si la case est cochée, l’envoi de messages de test périodiques est activé.

- **Test period** : période d’envoi du message de test.

- **Start test at** : heure de début du test.

- **Test SMS text** : saisissez le texte du SMS de test.

- **To mobile application** : si la case est cochée, le message de test est envoyé aux applications Protegus2.

**Groupe de paramètres « SIM »**

- **SIM card PIN** : saisissez le code PIN de la carte SIM.

- **APN** : saisissez le nom de l’APN. **Auto** : si la case est cochée, la carte SIM recherche automatiquement un APN dans la liste interne. Cette liste contient les APN de plusieurs opérateurs mobiles internationaux et, pour certains pays, ceux des opérateurs mobiles nationaux. Si l’opérateur de réseau mobile n’est pas trouvé, la valeur d’APN saisie dans le champ est utilisée.

- **Login** : si nécessaire, saisissez le nom d’utilisateur.

- **Password** : si nécessaire, saisissez le mot de passe.

- **Preferred operator** : si un code est saisi dans ce champ, le contrôleur se connecte uniquement à l’opérateur de réseau mobile choisi. Le code de l’opérateur de réseau mobile se compose du MCC et du MNC. Ce paramètre concerne les cartes SIM internationales.

**Groupe de paramètres « Time zone »**

Dans le GATOR, vous pouvez régler l’heure actuelle de votre pays. Pour cela, indiquez le fuseau horaire (« **Time zone** ») de votre pays et précisez si votre pays passe à l’heure d’été (« **Daylight saving time** »).

- **Time zone (hours)** : cochez la case et saisissez le fuseau horaire de votre pays.

- **Daylighting saving time** : cochez la case si votre pays passe à l’heure d’été.

**Groupe de paramètres « SMS ack texts »**

Texte des SMS que l’utilisateur reçoit après l’envoi de commandes SMS.

- **Force greeting message** : cochez la case pour envoyer un SMS de bienvenue au nouvel utilisateur ajouté au contrôleur de portail par SMS ou par l’application Protegus2. (Cette fonction peut être désactivée par SMS : HELLO 123456 OFF.)

###  Fenêtre « IN/OUT » 

**Onglet « IN/OUT »**

<img alt="Fenêtre IN/OUT de TrikdisConfig Gator, onglet IN/OUT. Le tableau Input/Output settings montre la borne 1 IN en Input, la borne 2 IN et les bornes 3 et 4 I/O en Disabled, et la borne 5 OUT en Output nommée PGM5_5 de type Pulse avec une impulsion de 5 secondes. Les sections Tag reader settings et Work status apparaissent en dessous." src="./image50.webp" style="width:7.086614173228346in;height:3.015748031496063in" />

**Groupe de paramètres « Input/Output settings »**

- **Terminal** : numéros des bornes d’entrée et de sortie du contrôleur.

- **Function** : type de borne (entrée, sortie, désactivée).

- **Name** : saisissez le nom de l’entrée IN ou de la sortie OUT.

- **SMS event text** : saisissez le texte du SMS d’événement.

- **SMS restore text** : saisissez le texte du SMS de rétablissement de la borne.

- **Type** : indiquez le type d’entrée (NC, NO, EOL=10kΩ).

- **Inactive** : après sa première activation, l’entrée reste inactive pendant la durée indiquée. Saisissez 0 pour désactiver cette fonction.

- **Delay** : temps de réaction de l’entrée (zone), en ms.

- **CMS** : si la case est cochée, le message est envoyé au centre de télésurveillance (CMS) et à l’application Protegus2.

- **No rest**. : n’envoie pas d’événement de rétablissement.
- **Pulse** : durée pendant laquelle la sortie est activée lorsqu’elle est de type « **Pulse** ».

- **Sched** : attribuez un numéro de programmation horaire pour commander la sortie.

- **Assign IN** : associez une entrée (IN) à la sortie pour connaître l’état réel de l’appareil d’après l’état de l’entrée.

- **CID** : code Contact ID.

- **Confirm** : indiquez le numéro de l’entrée dont le déclenchement autorise la commande de la sortie (OUT).

- **CTRL by IN** : l’entrée sélectionnée active la sortie.

  **Groupe de paramètres « Tag reader settings »**

- **Wiegand reader mode** : indiquez le nombre de lecteurs RFID « Wiegand » raccordés au contrôleur.

- **IO3 as exit button (5 OUT)** : cochez la case si le bouton de sortie (« Exit ») est raccordé à l’entrée IO3 du contrôleur ; l’activation de l’entrée IO3 déclenche alors la sortie (5OUT) pendant la durée d’impulsion définie.

- **Low voltage reader** : cochez la case pour activer le mode lecteur basse tension.

- **Disable reader filter** : cochez la case pour désactiver le filtre interne de l’appareil pour un lecteur qui envoie des impulsions courtes.

  **Groupe de paramètres « Work status »**

- **Enable “work status” feature** : cochez la case pour activer l’indication de l’état de travail (« **Work status** ») dans l’application Protegus2.

- **Entry/Exit event with output** : si la case est cochée, des messages d’événement d’entrée/sortie sont envoyés lorsque la sortie est commandée à distance.

- **Auto end of work** : vous pouvez indiquer quand le suivi du temps de travail se termine.

- **End work at/after** : indiquez la fin du suivi du temps de travail. Selon le paramètre précédent, vous saisissez soit une heure précise, soit une durée.

  **Onglet « Scheduler »**

  Les sorties peuvent être commandées automatiquement selon une programmation horaire.

  <img alt="Fenêtre IN/OUT de TrikdisConfig Gator, onglet Scheduler. Le tableau des programmations a des colonnes pour l'activation, le verrouillage, le mode de sortie, les jours fériés et les heures de début et de fin par jour de la semaine. La première ligne indique Output Level, Start time 09:25 et End time 09:28." src="./image51.webp" style="width:7.086614173228346in;height:2.1811023622047245in" />

- **Name** : saisissez le nom de la programmation.

- **Enable** : active la programmation horaire pendant laquelle le contrôleur commande la sortie.

- **Lock** : cochez la case pour empêcher la commande de la sortie par un autre moyen lorsqu’elle est déclenchée selon la programmation indiquée.

- **MANUAL** : cochez la case pour empêcher la programmation d’activer la sortie au démarrage. La programmation ne commence à s’exécuter que lorsque l’utilisateur active la sortie.

- **Output mode** : indiquez le mode de fonctionnement de la sortie PGM : « **Level** » : la sortie est activée pendant la période indiquée ; « **Pulse** » **:** la sortie est activée au début et à la fin de la programmation pendant la durée d’impulsion définie.

- **Holiday mode** : indiquez comment la programmation horaire doit fonctionner lorsque les jours fériés commencent.

- **Hol** : cochez la case pour utiliser l’horaire des jours fériés lorsqu’ils surviennent.

- **Start time** : indiquez l’heure et les jours de la semaine à partir desquels la sortie est activée.

- **End time** : indiquez l’heure et les jours de la semaine jusqu’auxquels la sortie est activée.

  Si le mode de la sortie PGM est « **Level** » et que seule l'« **End time** » est indiquée dans le tableau « **Scheduler** », la sortie PGM est désactivée à l’heure indiquée si elle était activée. Une programmation de commande de sortie doit être attribuée à une sortie PGM.

  **Onglet « Holidays »**

Saisissez les jours fériés du calendrier pendant lesquels il est possible de définir l’activation supplémentaire de la sortie PGM prévue dans le tableau Scheduler.

<img alt="Fenêtre IN/OUT de TrikdisConfig Gator, onglet Holidays. Le premier intervalle de jours fériés est activé, avec Start date 12.06.2025 et Stop date 13.06.2025. Start time on holidays est 09:30 et Stop time on holidays est 09:33." src="./image52.webp" style="width:7.086614173228346in;height:2.0984251968503935in" />

- **En.** : cochez la case pour définir un intervalle de jours fériés précis.

- **Start date** : indiquez la date de début des jours fériés.

- **Stop date** : indiquez la date de fin des jours fériés.

- **Annual** : cochez cette case pour activer des jours fériés qui reviennent chaque année. Le contrôleur ne vérifie alors que le jour et le mois.

- **Start time on holidays** : indiquez l’heure de début des jours fériés.

- **Stop time on holidays** : indiquez l’heure de fin des jours fériés.

### Fenêtre « Modules »

**Onglet « Modules »**

Les modules suivants peuvent être raccordés au contrôleur GATOR : iO-LORA, W485, ***E485**, **iO8, iO8-LORA***.

Avec l’émetteur-récepteur RF-LORA, vous pouvez raccorder au contrôleur GATOR le module d’extension sans fil iO8-LORA (1 unité) et des modules d’extension sans fil iO-LORA (jusqu’à 8 unités). Les lecteurs RFID raccordés aux modules d’extension sans fil iO-LORA peuvent commander jusqu’à 8 sorties PGM supplémentaires (contrôleur GATOR en version de firmware 2.13 ou supérieure). Un module d’extension iO-LORA avec lecteur RFID ne commande qu’une seule sortie PGM.

Un seul module d’extension iO8 ou iO8-LORA peut être raccordé au contrôleur GATOR.

Si un réseau sans fil (WiFi) ou un réseau Internet filaire est disponible sur le site d’installation du contrôleur, le module WiFi W485 ou le module « Ethernet » E485 peut être raccordé au contrôleur. Le module transmet alors les données au cloud Protegus2 et au centre de télésurveillance (CMS) par Internet. Avec un module (W485 ou E485) : 1) les données mobiles ne sont pas utilisées, et il est aussi possible de désactiver la transmission de données GPRS du contrôleur ; 2) vous pouvez utiliser le contrôleur sans carte SIM (commande par les applications Protegus2).

<img alt="Fenêtre Modules de TrikdisConfig Gator. La liste déroulante Module est ouverte avec les options W485 (W17u) module, E485 communicator, iO-LORA controller, IO-8, IO8-Lora et AP-IO4R. Le tableau comporte aussi les colonnes Serial No., Name et Firmware version." src="./image53.webp" style="width:7.086614173228346in;height:2.2755905511811023in" />

- **Modules** : sélectionnez dans la liste le module raccordé au contrôleur de portail par le RS485.

- **Serial No.** : saisissez le numéro de série du module (6 chiffres), indiqué sur les étiquettes du boîtier du module et de son emballage.

Après avoir sélectionné le module raccordé et saisi son numéro de série, passez à **Modules** → **Parameters.**

**Onglet « Parameters »**

**Fenêtre de paramètres du module WiFi W485**

<img alt="Fenêtre Modules de TrikdisConfig Gator, onglet Parameters. Communicator network settings : DHCP mode coché, Static IP, Subnet mask et Default gateway tous à 0.0.0.0, et WiFi SSID name TRIKDIS. Dans SIM parameters, Use dial and SMS when working over internet module est coché ; les deux autres options sont décochées." src="./image54.webp" style="width:7.086614173228346in;height:2.7007874015748032in" />

**Groupe de paramètres « Communicator network settings »**

- **DHCP mode** : mode d’enregistrement du module WiFi sur le réseau (manuel ou automatique). Si vous cochez la case (enregistrement automatique), le module WiFi détecte automatiquement les paramètres du réseau (masque de sous-réseau, passerelle) et reçoit une adresse IP.

  - **Static IP** : adresse IP statique pour le mode d’enregistrement manuel.

  - **Subnet mask** : masque de sous-réseau pour le mode d’enregistrement manuel.

  - **Default gateway** : adresse de la passerelle pour le mode d’enregistrement manuel.

  - **Wifi SSID name** : nom du réseau WiFi auquel le W485 se connecte.

- **Wifi SSID password** : mot de passe du réseau WiFi.

**Groupe de paramètres « SIM parameters »**

- **Disable indication of the absence of a SIM card** : si vous cochez la case, l’indication d’absence de carte SIM dans le contrôleur est désactivée.

- **Use dial and SMS when working over internet module** : si vous cochez la case, la commande du contrôleur de portail par appel et par SMS est activée. Si la case n’est pas cochée et qu’un réseau WiFi est disponible, les appels et les SMS ne sont pas utilisés. Si la case n’est pas cochée et qu’il n’y a pas de réseau WiFi, le contrôleur peut être commandé par appel et par SMS. Le contrôleur envoie des SMS à l’utilisateur.

- **Disable the use of SIM card mobile data** : si vous cochez la case, l’utilisation des données mobiles de la carte SIM est désactivée. Les données ne sont envoyées que par le module W485. Si le réseau WiFi est coupé, le contrôleur conserve les données en mémoire. Une fois le réseau WiFi rétabli, le contrôleur envoie les données enregistrées par le module WiFi W485.

**Fenêtres de paramètres du module « Ethernet » E485**

<img alt="Fenêtre Modules de TrikdisConfig Gator, onglet Parameters. Communicator network settings : DHCP mode coché, Static IP, Subnet mask et Default gateway tous à 0.0.0.0. Dans SIM parameters, Use dial and SMS when working over internet module est coché ; les deux autres options sont décochées." src="./image55.webp" style="width:7.086614173228346in;height:2.094488188976378in" />

**Groupe de paramètres « Communicator network settings »**

- **DHCP mode** : mode d’enregistrement du module « Ethernet » sur le réseau (manuel ou automatique).

- **Static IP** : adresse IP statique pour le mode d’enregistrement manuel.

- **Subnet mask** : masque de sous-réseau pour le mode d’enregistrement manuel.

- **Default gateway** : adresse de la passerelle pour le mode d’enregistrement manuel.

**Groupe de paramètres « SIM parameters »**

- **Disable indication of the absence of a SIM card** : si vous cochez la case, l’indication d’absence de carte SIM dans le contrôleur est désactivée.

- **Use dial and SMS when working over internet module** : si vous cochez la case, la commande du contrôleur de portail par appel et par SMS est activée. Si la case n’est pas cochée et qu’Internet est disponible, les SMS et les appels ne sont pas utilisés. Si la case n’est pas cochée et qu’il n’y a pas d’Internet, le contrôleur peut être commandé par appel et par SMS. Le contrôleur envoie des SMS à l’utilisateur.

- **Disable the use of SIM card mobile data** : si vous cochez la case, l’utilisation des données mobiles de la carte SIM est désactivée. Les données ne sont envoyées que par le module E485. Si la connexion Internet est coupée, le contrôleur conserve les données en mémoire. Une fois Internet rétabli, le contrôleur envoie les données enregistrées par le module « Ethernet » E485.

### Fenêtre « IP Reporting » 

<img alt="Fenêtre IP Reporting de TrikdisConfig Gator. Communication type est Disabled pour Primary channel et Backup channel. Paramètres : Return to Primary after 5 min, IP Ping period 60 s, SMS Ping period 10 min, Backup reporting after 3 attempts, DNS1 8.8.8.8 et DNS2 1.1.1.1. Enable cloud service est décoché ; Cloud Access Code est 123456." src="./image56.webp" style="width:7.086614173228346in;height:3.4960629921259843in" />

Le contrôleur peut envoyer des messages au récepteur du centre de télésurveillance.

**Groupe de paramètres « Primary channel »**

- **Communication type** : choisissez le type de communication (IP, SMS) avec le récepteur du centre de télésurveillance (CMS).

- **Domain or IP** : saisissez le nom de domaine ou l’adresse IP du récepteur.

- **Port** : saisissez le numéro de port réseau du récepteur.

- **Phone number** : numéro de téléphone du récepteur du centre de télésurveillance capable de recevoir des SMS (p. ex. 370xxxxxxxx), lorsque le **Communication type** sélectionné est SMS.

- **Encryption Key** : clé de chiffrement des messages à 6 chiffres, qui doit correspondre à la clé de chiffrement du récepteur du centre de télésurveillance.

**Groupe de paramètres « Backup channel »**

Les paramètres sont identiques à ceux du canal de communication principal.

**Groupe de paramètres « Settings »**

- **Return to primary after** : délai après lequel le contrôleur tente de rétablir la connexion avec le canal principal.

- **IP Ping period** : active l’envoi du signal PING et définit sa période.

- **SMS Ping period** : active l’envoi du signal PING et définit sa période.

- **Backup reporting after** : nombre de tentatives de connexion au canal principal après lesquelles le contrôleur se connecte automatiquement au canal de secours.

- **DNS1 and DNS2** : adresses IP des serveurs DNS.

**Groupe de paramètres « Backup channel 2 »**

- **Phone number** : numéro de téléphone du récepteur du centre de télésurveillance capable de recevoir des SMS (p. ex. 370xxxxxxxx). Le canal SMS de secours est utilisé lorsque l’envoi des messages échoue sur les canaux principal et de secours. Il est extrêmement utile, car il fonctionne même lorsque la connectivité IP est interrompue sur le réseau de l’opérateur mobile. Ce canal ne fonctionne que si le mode GPRS est défini à la fois pour le canal principal et pour le canal de secours. Les SMS sont envoyés au récepteur SMS du centre de télésurveillance : 1) dès la première activation du contrôleur ; 2) après la perte de la connexion TCP/IP ou UDP/IP sur les canaux principal et de secours.

**Groupe de paramètres « Cloud application »**

- **Enable cloud service** : cochez la case pour activer le service cloud. Le contrôleur peut alors communiquer avec l’application Protegus2 et il devient possible de le configurer à distance avec TrikdisConfig.

- **Parallel reporting** : les messages sont envoyés en même temps au centre de télésurveillance, à l’application Protegus2 et aux utilisateurs. Si cette option n’est pas activée, les messages vers l’application Protegus2 et les utilisateurs ne sont envoyés qu’après leur envoi au centre de télésurveillance.

- **Cloud Access Code** : code à 6 chiffres pour la connexion à Protegus2 (code par défaut : 123456).

### Fenêtre « User list » 

**Onglet « Users »**

<img alt="Fenêtre User list de TrikdisConfig Gator, onglet Users. Au-dessus du tableau des utilisateurs : boutons Register RFID et Clear users. Le tableau comporte les colonnes ID, E-mail address, Phone/RFID, Name, En, GRE, Schedule, Dial et More Settings ; une ligne est marquée Not authorized." src="./image57.webp" style="width:7.086614173228346in;height:1.9015748031496063in" />

- **ID** : numéro d’ordre de l’utilisateur. Les numéros avec la lettre « A » (de 1A à 7A) sont des numéros d’administrateur : ils peuvent configurer le contrôleur, commander les sorties et recevoir les messages du contrôleur de portail. Les autres numéros d’utilisateur (de 11 à 1010) peuvent commander les sorties.

- **E-mail address** : indiquez l’adresse e-mail de l’utilisateur.

- **Phone/RFID** : indiquez le numéro de téléphone de l’administrateur (p. ex. +370xxxxxxxx).

- **Name** : indiquez le nom de l’utilisateur.

- **En** : cochez la case pour activer l’utilisateur.

- **GRE** : cochez la case pour envoyer un SMS à l’utilisateur du GATOR.

- **Scheduler** : sélectionnez le numéro de la programmation horaire selon laquelle l’utilisateur est autorisé à commander le contrôleur.

- **Output** : cochez le numéro de la sortie que l’utilisateur commande.

- **Code** : si un lecteur RFID avec clavier (Wiegand 26/34) est raccordé au contrôleur, l’utilisateur peut saisir le code de commande.

- **Dial** : cochez les sorties qui sont activées automatiquement lors d’un appel (si plusieurs sorties OUT sont attribuées à l’utilisateur) ; l’appel est ensuite rejeté.

- **More settings** : le bouton « **More settings** » ouvre une fenêtre de paramètres supplémentaires de l’utilisateur.

!!! note
    Si la case « **En.** » est décochée pour l’utilisateur « **No.10** »
    nommé « **Not authorized** »**,** les utilisateurs qui ne figurent pas
    dans la liste ne peuvent pas commander le contrôleur par appel
    téléphonique.
**Paramètres de l’administrateur (numéros de 1A à 7A)**

- ID : numéro de l’administrateur.

- Enabled : si la case est cochée, l’utilisateur est autorisé à commander les sorties OUT.

- Name : indiquez le nom de l’administrateur.

- E-mail address : indiquez l’adresse e-mail de l’administrateur.

- Phone or RFID code : saisissez le numéro de téléphone de l’administrateur ou le numéro d’identification du badge RFID (carte ou porte-clés).

- Keypad code : si un lecteur RFID avec clavier (Wiegand 26/34) est raccordé au contrôleur, l’utilisateur peut saisir le code de commande.

- ACK for SMS message : l’administrateur reçoit des SMS de réponse lorsqu’il commande et configure le contrôleur par SMS.

- Receive test SMS : cochez la case pour que l’administrateur reçoive les messages de test.

<img alt="Fenêtre User settings de TrikdisConfig. Enabled est coché. SMS notification for IN1 et OUT5 est coché ; ACK for SMS message, Receive test SMS, Forward unknown SMS et Can control outputs OUT5 sont décochés." src="./image58.webp" style="width:4.330708661417323in;height:3.4803149606299213in" />

- **Forward unknown SMS** : transfert des SMS provenant de numéros inconnus.

- **SMS notification for** : indiquez les événements (IN1, IN2, OUT3, OUT4, OUT5) pour lesquels l’administrateur reçoit des notifications par SMS.

- **Can control output** : cochez le numéro de la sortie que l’administrateur commande.

- **Greetings** : cochez la case pour que le contrôleur de portail GATOR envoie un SMS de bienvenue à l’utilisateur**.**

- **Automatic call control** : cochez les sorties qui sont activées automatiquement lors d’un appel (si plusieurs sorties OUT sont attribuées à l’utilisateur) ; l’appel est ensuite rejeté.

  **Paramètres de l’utilisateur (numéros de 11 à 1010)**
- ID : numéro de l’utilisateur.

- Enabled : si la case est cochée, l’utilisateur est autorisé à commander les sorties OUT.

- Name : indiquez le nom de l’utilisateur.

- E-mail address : indiquez l’adresse e-mail de l’utilisateur.

- Phone or RFID code : saisissez le numéro de téléphone de l’utilisateur ou le numéro d’identification du badge RFID (carte ou porte-clés).

- Keypad code : saisissez le code utilisateur du lecteur RFID avec clavier.

- Assign schedule : attribuez une programmation horaire (indiquez les numéros des programmations voulues) pendant laquelle l’utilisateur peut commander les sorties OUT.

- Valid from : indiquez la date et l’heure à partir desquelles l’utilisateur peut commander le contrôleur.

- Valid until : indiquez la date et l’heure jusqu’auxquelles l’utilisateur peut commander le contrôleur.

<img alt="Fenêtre User settings de TrikdisConfig. Assign schedule est vide. Valid from indique 13.10.2025 00:00 et Valid until indique 14.10.2025 00:00, avec les deux cases de date décochées. Enable counter est décoché ; Set counter et Current counter indiquent tous deux 0." src="./image59.webp" style="width:4.330708661417323in;height:3.9763779527559056in" />

- **Enable counter** : cochez la case pour activer le compteur.

- **Set counter** : indiquez le nombre de fois où l’utilisateur peut commander le contrôleur pendant la période choisie.

- **Current counter** : nombre actuel de commandes.

- **Can control outputs** : cochez le numéro de la sortie que l’utilisateur commande.

- **Greetings** : cochez la case pour que le contrôleur de portail GATOR envoie un SMS de bienvenue à l’utilisateur**.**

- **Automatic call control** : cochez les sorties qui sont activées automatiquement lors d’un appel (si plusieurs sorties OUT sont attribuées à l’utilisateur) ; l’appel est ensuite rejeté.

#### Enregistrement d’un badge RFID (carte ou porte-clés) 

1.  Raccordez le lecteur RFID au contrôleur (voir le chapitre 2.6, « Schéma de raccordement d’un lecteur RFID (Wiegand 26/34) »). Mettez le contrôleur sous tension. Branchez le câble USB Mini-B au contrôleur. Dans la fenêtre « IN / OUT » de TrikdisConfig, indiquez le nombre de lecteurs RFID raccordés.

<img alt="Fenêtre IN/OUT de TrikdisConfig. Le menu Wiegand reader mode est ouvert avec Dual Reader sélectionné et Single Reader disponible." src="./image60.webp" style="width:7.086614173228346in;height:2.97244094488189in" />

Cliquez sur « **Register RFID** » dans la fenêtre « User list ».

<img alt="Fenêtre User list de TrikdisConfig avec le bouton Register RFID mis en évidence au-dessus du tableau Users." src="./image61.webp" style="width:7.086614173228346in;height:1.7401574803149606in" />

La fenêtre d’enregistrement des badges RFID (cartes ou porte-clés) s’ouvre.

<img alt="Fenêtre RFID registration mode de TrikdisConfig : le message Add RFID tag/card to reader invite à présenter un badge au lecteur, et un bouton STOP registration est affiché." src="./image62.webp" style="width:2.854330708661417in;height:2.3070866141732282in" />

Présentez le badge RFID (carte ou porte-clés) au lecteur RFID. Une nouvelle fenêtre s’ouvre lorsque le lecteur a lu le badge. Saisissez le nom de l’utilisateur dans « **Enter user name** » et sélectionnez « **User can control PGM Output 5** ». Cliquez sur le bouton « **ADD** ». / Répétez ces étapes pour ajouter d’autres badges RFID. Lorsque tous les badges RFID sont enregistrés, cliquez sur le bouton « **STOP registration** ». / Cliquez sur le bouton **Write [F5]** pour enregistrer la liste des badges RFID dans le contrôleur.

<img alt="Fenêtre RFID registration mode de TrikdisConfig après la détection d'une carte. Enter user name est renseigné, User can control PGM Output 5 et Device administrator sont cochés, et le bouton ADD est mis en évidence." src="./image63.webp" style="width:2.858267716535433in;height:2.6653543307086616in" />

Dans *TrikdisConfig*, vous pouvez aussi enregistrer des badges RFID (cartes ou porte-clés) en saisissant leur numéro d’identification dans le champ « Phone/RFID ». Donnez un nom à l’utilisateur (Name), cochez la case « En. » et renseignez le champ des sorties commandées (« Outputs »). Cliquez sur le bouton **Write [F5]** pour enregistrer la liste des badges RFID dans le contrôleur.

<img alt="Carte RFID avec son numéro d'identification imprimé, mis en évidence sur le bord inférieur." src="./image64.webp" style="width:2.3818897637795278in;height:1.515748031496063in" />

<img alt="Fenêtre User list de TrikdisConfig. Une ligne d'utilisateur nouvellement ajoutée est en surbrillance, avec Phone/RFID et Name renseignés, En coché et la sortie 5 cochée." src="./image65.webp" style="width:7.086614173228346in;height:1.9133858267716535in" />

2. Enregistrement d’un badge RFID (carte ou porte-clés) avec l’application Protegus2.

Dans l’application *Protegus2*, sélectionnez **Ajouter un nouvel utilisateur** (Add new user). Saisissez l’adresse e-mail, le nom de l’utilisateur, le numéro d’identification du badge RFID (carte ou porte-clés) et le code utilisateur à 4 caractères (avec un lecteur RFID à clavier). Cochez la **Sortie** (Output) commandée. Appuyez sur **Enregistrer** (Save). Le nouvel utilisateur avec son badge RFID (carte ou porte-clés) est ajouté à la liste des utilisateurs.

<img alt="Écran Edit user de Protegus2. Les champs Email, Name, Phone number or RFID code et Code sont mis en évidence. L'interrupteur de commande Output5 est activé, et Save est mis en évidence." src="./image66.webp" style="width:2.7559055118110236in;height:5.6141732283464565in" />

**Onglet « Scheduler »**

L’utilisateur peut commander les sorties selon la programmation horaire définie. Une programmation doit être attribuée à l’utilisateur.

<img alt="Onglet Scheduler de User list dans TrikdisConfig. Les programmations Schedule 1 à Schedule 5 ont chacune une case Enable, Start time et jours de la semaine, et Stop time et jours de la semaine ; les heures visibles sont 00:00 et les cases sont décochées." src="./image67.webp" style="width:7.086614173228346in;height:2.2125984251968505in" />

- **Name** : saisissez un nom pour la programmation.

- **Enable** : active la programmation horaire pendant laquelle l’utilisateur peut commander les sorties du contrôleur.

- **Start time** : indiquez l’heure et les jours de la semaine à partir desquels l’utilisateur peut commander les sorties du contrôleur.

- **Stop time** : indiquez l’heure et les jours de la semaine jusqu’auxquels l’utilisateur peut commander les sorties du contrôleur.

**Onglet « Black list »**

<img alt="Onglet Black list de User list dans TrikdisConfig, avec un tableau Email/Phone no vide." src="./image68.webp" style="width:7.086614173228346in;height:1.7401574803149606in" />

La liste noire (« **Black list** ») contient les adresses e-mail, les numéros de téléphone et les numéros d’identification des badges RFID (cartes ou porte-clés) des utilisateurs qui n’ont pas le droit de commander le contrôleur.

Il est facile d’ajouter de nouvelles entrées à la liste noire directement depuis le journal des événements. Faites un clic droit sur un numéro de téléphone, une adresse e-mail ou un numéro d’identification de badge RFID (carte ou porte-clés), puis choisissez « **Add to black list** ».

### Fenêtre « System events » 

<img alt="Fenêtre System events de TrikdisConfig. Le tableau liste les noms d'événements et les codes CID, dont IPcom registration 700, Test 602, Output ON/OFF 780, Configuration changed 306, RS485 bus fault 333, Exit button 779, Access denied 421, Working start/end 786, Automatic work end 787 et Test when work status 601. Enabled, CMS et Cloud sont cochés pour chaque événement visible." src="./image69.webp" style="width:7.086614173228346in;height:2.295275590551181in" />

Définition des événements du contrôleur envoyés au centre de télésurveillance (CMS) et à l’application Protegus2.

- **ID** : numéro de l’événement dans la liste.

- **Event name** : nom de l’événement.

- **Enabled** : active la reconnaissance de l’événement.

- **CMS** : les messages des événements choisis sont envoyés au centre de télésurveillance.

- **Cloud** : les notifications des événements choisis sont envoyées à l’application Protegus2.

- **CID Code** : code Contact ID de l’événement.

### Fenêtre « Events Log » 

<img alt="Fenêtre Events Log de TrikdisConfig avec les boutons Read Log et Clear Log. Le tableau comporte les colonnes Event No., Name / E-mail, Tel number, Time et Event definition ; les entrées visibles comprennent System start, Low Power et Output OFF, OUT 5." src="./image70.webp" style="width:7.086614173228346in;height:2.1141732283464565in" />

Cliquez sur le bouton « **Read Log** ». Le journal des événements est lu dans la mémoire du contrôleur. Le journal des événements (« **Events log** ») renseigne sur les actions du contrôleur et sur ses événements internes.

### Rétablir les paramètres d’usine 

Pour rétablir les paramètres d’usine du contrôleur, cliquez sur le bouton « **Restore** » dans la fenêtre de TrikdisConfig.

<img alt="Section Default settings de TrikdisConfig avec le bouton Restore mis en évidence au-dessus du champ IMEI/Unique ID." src="./image71.webp" style="width:7.086614173228346in;height:1.0118110236220472in" />

### Paramètres de l’indication de l’état du portail 

L’application Protegus2 et le widget peuvent afficher l’état actuel du portail (fermé ou ouvert). Pour cela, l’entrée IN1 du contrôleur doit être raccordée à la sortie d’état de l’automatisme du portail, comme indiqué au chapitre 2.5, « Schéma de raccordement d’un automatisme de portail au contrôleur ».

Dans la fenêtre « **IN/OUT** » de TrikdisConfig, associez l’entrée raccordée à la sortie du contrôleur qui commande le portail :

<img alt="Fenêtre IN/OUT de TrikdisConfig. La ligne 1 IN en surbrillance a pour Function Input, Name Input1_1, SMS event Open, SMS restore Close, Type NO, Inactive 0 et Delay 400. Sur la ligne 5 OUT, Assign I est réglé sur 1 IN." src="./image72.webp" style="width:7.086614173228346in;height:2.0826771653543306in" />

Pour recevoir des SMS à l’ouverture et à la fermeture du portail, saisissez les textes SMS d’événement et de rétablissement de l’entrée 1IN.

Dans la fenêtre « **Users** », cliquez sur le bouton « **More settings** ».

<img alt="TrikdisConfig Gator, onglet Users : le bouton More Settings est mis en évidence pour une ligne d'utilisateur." src="./image73.webp" style="width:7.086614173228346in;height:1.7440944881889764in" />

Dans la fenêtre « User settings », cochez la case IN1 si vous voulez que l’utilisateur reçoive des SMS sur l’état du portail. Cliquez sur « Save ».

<img alt="Fenêtre User settings de TrikdisConfig : sous SMS notification for, IN1 et OUT5 sont cochés. La case IN1 est mise en évidence, et Save se trouve en dessous." src="./image74.webp" style="width:4.330708661417323in;height:3.4606299212598426in" />


## Configuration à distance 

!!! warning "Important"
    La configuration à distance ne fonctionne que si :

    1.  Le service Protegus est activé. L’activation du service est
        décrite au chapitre 5.5, fenêtre « IP Reporting » ;

    2.  Le contrôleur est sous tension (le voyant « POWER » clignote en vert) ;

    3.  Le contrôleur est connecté au réseau (le voyant « NETWORK » est vert fixe et
        clignote en jaune).
1.  Téléchargez le logiciel TrikdisConfig sur [www.trikdis.com](http://www.trikdis.com) ([lien direct](https://drive.google.com/uc?export=download&id=1yXhcBs9oGJ6_qNTElp77_pmi1miGmpQV)).

2.  Vérifiez que le contrôleur est connecté à Internet et que la connexion à Protegus est activée***.***

3.  Lancez le logiciel de configuration TrikdisConfig et, dans le champ « **Unique ID** » de la section « **Remote access** », saisissez le numéro « **IMEI/Unique ID** » de votre contrôleur (le numéro IMEI figure sur les étiquettes situées sous le boîtier de l’appareil et sur l’emballage).

<img alt="Section Remote access de TrikdisConfig : le champ Unique ID et le bouton Configure sont mis en évidence, avec le champ System Name entre les deux." src="./image75.webp" style="width:7.086614173228346in;height:2.043307086614173in" />

4. Dans le champ « **System Name** », vous pouvez donner le nom de votre choix à ce contrôleur. Cliquez sur « **Configure** ».

2.  La fenêtre de configuration du contrôleur s’ouvre. Cliquez sur le bouton **Read [F4]** pour que le logiciel lise les paramètres actuels du contrôleur. Si une fenêtre de saisie du *code administrateur* s’ouvre, saisissez le code administrateur à six caractères. Pour que le logiciel mémorise le code, cochez la case « **Remember password** » et cliquez sur le bouton **Write [F5]**.

3.  Définissez les paramètres voulus pour le contrôleur, puis cliquez sur **Write [F5]**. Pour vous déconnecter du contrôleur, cliquez sur « **Disconnect** » et quittez TrikdisConfig.

## Test du contrôleur de portail cellulaire 

Une fois la configuration et l’installation terminées, testez le système :

1.  Vérifiez que l’alimentation est branchée ;

2.  Vérifiez la connexion au réseau (le voyant « **NETWORK** » doit être vert fixe et clignoter en jaune) ;

3.  Pour tester les entrées du contrôleur, déclenchez-les et vérifiez que les destinataires reçoivent les messages corrects ;

4.  Pour tester les sorties du contrôleur, activez-les à distance et vérifiez que les destinataires reçoivent les messages corrects et que les sorties s’activent correctement.

## Mise à jour manuelle du firmware 

!!! note
    Lorsque le contrôleur est connecté à TrikdisConfig, le logiciel
    propose de mettre à jour le firmware de l’appareil si une mise à jour
    est disponible. La mise à jour nécessite une connexion Internet. / Si
    un antivirus est installé sur votre ordinateur, il peut bloquer la
    fonction de mise à jour automatique du firmware. Dans ce cas, vous
    devez reconfigurer votre antivirus.
Le firmware du contrôleur peut aussi être mis à jour et changé manuellement. Tous les paramètres précédents du contrôleur sont conservés après la mise à jour. Lors d’une écriture manuelle, le firmware peut être remplacé par une version plus ancienne ou plus récente. Procédez comme suit :

1.  Lancez ***TrikdisConfig**.*

2.  Raccordez le contrôleur à un ordinateur avec un câble USB Mini-B, ou connectez-vous à distance au contrôleur. Si une version plus récente du firmware est disponible, le logiciel propose de l’installer.

3.  Choisissez la branche de menu « **Firmware** ».

4.  Cliquez sur le bouton « **Open firmware** » et choisissez le fichier de firmware voulu.

    <img alt="TrikdisConfig Gator, fenêtre Firmware : champ Open firmware file vide, bouton Open firmware, bouton Start update (F12) et barre de progression à 0 %." src="./image76.webp" style="width:7.086614173228346in;height:2.47244094488189in" />

5.  Cliquez sur le bouton **Start update [F12]**.

6.  Attendez la fin de la mise à jour.

## Consignes de sécurité 

Le contrôleur de portail cellulaire doit être installé et entretenu uniquement par du personnel qualifié.

Lisez attentivement cette notice avant l’installation afin d’éviter les erreurs pouvant entraîner un dysfonctionnement, voire un endommagement de l’équipement.

Coupez toujours l’alimentation avant d’effectuer un raccordement électrique.

Toute modification, transformation ou réparation non autorisée par le fabricant entraîne l’annulation de la garantie.

<img alt="Symbole de la poubelle barrée (DEEE) : l'appareil doit être éliminé séparément des déchets ménagers." src="./image2.webp" style="width:0.3937007874015748in;height:0.4448818897637795in" />Respectez la réglementation locale sur le tri des déchets et ne jetez pas cet équipement ni ses composants avec les autres déchets ménagers.
