# Transmetteur FIRECOM pour centrales incendie

<div style="text-align: center;">

<img src="./image1.webp" alt="Face avant du transmetteur FIRECOM : emplacements des voyants POWER, DATA et TROUBLE sur le boîtier rouge." width="400">

</div>

## Description

Le transmetteur ***FIRECOM*** est conforme aux exigences des normes EN 54-21:2006 et EN 54-4:1997/AC:1999/A1:2002/A2:2006.

Le produit satisfait aux exigences de performance de l’annexe A de la norme EN 54-21 pour un système de transmission de type 1.

Certificat n° 1922-CPR-2083 du transmetteur ***FIRECOM***. Systèmes de détection et d’alarme incendie. Équipement de transmission d’alarme et de signalisation de dérangement. Équipement d’alimentation.

Le produit est certifié par l’organisme notifié de certification des produits n° 1922 « Dedal », Nesebar Mladost str. 50, Bulgarie, 8230.

Assistance technique Trikdis : support@trikdis.lt, +37067422877.

Le ***FIRECOM*** sert à transmettre les messages des centrales incendie, par les réseaux LAN et/ou cellulaires, au récepteur du centre de télésurveillance.

Principe de fonctionnement. Lorsqu’une entrée (zone) du transmetteur est déclenchée, le ***FIRECOM*** transmet un message d’événement au récepteur du centre de télésurveillance ou à l’application ***Protegus2***, par Internet mobile et/ou par le réseau LAN. Il peut aussi envoyer des SMS et passer des appels téléphoniques. Le transmetteur est disponible avec un modem 4G.

### Caractéristiques

**Messages à la société de télésurveillance**

- Envoie les événements par le module LAN intégré ou par le modem cellulaire 4G.

- Les événements sont envoyés par les canaux de communication disponibles, selon la priorité choisie.

- Tout centre de télésurveillance peut recevoir les transmissions, à condition de disposer d’un logiciel ou d’un récepteur IP TRIKDIS, ou d’un récepteur IP d’un autre fabricant compatible avec le protocole SIA DC-09 IP.

- Priorité à la transmission vers le centre de télésurveillance : les messages sont d’abord transmis au centre de télésurveillance, puis seulement à ***Protegus2***.

- Possibilité d’envoyer les rapports d’événements aux centres de télésurveillance de deux sociétés de télésurveillance différentes.

- Les messages d’événements sont envoyés avec des codes Contact ID ou SIA.

**Messages aux utilisateurs**

- Appelle des numéros de téléphone sélectionnés (jusqu’à 8 utilisateurs).

- Envoie des SMS pour signaler les événements.

- Notifications « push » et sonneries spéciales pour signaler les événements avec l’application ***Protegus2***.

- Surveillance de la température à distance.

**Commande à distance des sorties**

- Avec l’application ***Protegus2***.

- En appelant le numéro de téléphone de l’appareil.

- Par SMS.

**Paramètres et installation**

- Installation simple et rapide.

- Configuration de l’appareil avec un câble USB, ou à distance avec le logiciel ***TrikdisConfig***.

- Mise à jour du firmware à distance.

- Deux niveaux d’accès (types de comptes) pour définir les paramètres : installateur et administrateur.

**Entrées et sorties**

- 3 sorties relais (1 A, 30 V DC).

- L’entrée « **FLOOP** » sert au raccordement de détecteurs d’incendie bifilaires.

- 10 bornes d’entrée/sortie, chacune configurable en entrée (IN) ou en sortie (OUT). Types d’entrée (IN) au choix : NC, NO, EOL, EOL-T, ATZ, ATZ-T. Des résistances de valeurs différentes peuvent être utilisées dans les circuits EOL et ATZ.

- Avec les modules d’extension ***iO***, le nombre d’entrées IN peut être porté à 32 et le nombre de sorties OUT à 16.

- Le bus RS485 sert à raccorder les modules d’extension de la série ***iO***.

- Le bus RS485 2 sert à raccorder les centrales incendie.

### Caractéristiques techniques

| Paramètre | Description |
|----|----|
| Fréquences du modem LTE : /​ EU (Europe) /​ LA (Amérique latine) | LTE-FDD : B1/​B3/​B5/​B7/​B8/​B20/​B28 /​ LTE-FDD : B2/​B3/​B4/​B5/​B7/​B8/​B28/​B66 |
| Tension d’alimentation | 15-32 V DC, 2,5 A |
| Consommation | Jusqu’à 50 mA (en veille). /​ Jusqu’à 300 mA (pendant l’émission). /​ Jusqu’à 2,5 A (avec la charge maximale possible d’appareils externes raccordés). |
| Source d’alimentation de secours \[BAT\] | Batterie au plomb 12 V, 4 Ah/​7 Ah |
| Courant de charge de la batterie | Jusqu’à 500 mA |
| Tension et courant d’alimentation des appareils externes \[AUX\] | 12 V DC, jusqu’à 1 A |
| Protocole de transmission | TRK, SIA DC-09_2007, SIA DC-09_2012, SIA DC-09_IPcom, TL150 |
| Clé de chiffrement | Clé de chiffrement à 6 caractères. |
| Liaison avec le centre de télésurveillance | TCP/​IP ou UDP/​IP |
| Codes d’événements | Contact ID, codes SIA. |
| Module LAN | Oui, intégré |
| Mode de configuration du réseau LAN | DHCP ou manuel |
| Carte SIM | 2, format nano |
| Destinations de transmission des rapports | Récepteurs principal et de secours de 2 sociétés de télésurveillance différentes ;​ cloud ***Protegus2***, applications mobiles ***Protegus2*** iOS/​Android ;​ 8 téléphones mobiles par SMS. Appelle 8 téléphones mobiles. |
| Canaux de transmission des événements | 4G, Ethernet (LAN), SMS, appel |
| Chiffrement des messages | Oui |
| Horloge interne | Oui |
| Utilisateurs | 40 |
| Bornes à double usage \[I/​O\] | 10 ;​ fonction IN ou OUT choisie lors de la programmation. Lorsque IN est sélectionné, types disponibles : NC, NO, EOL, EOL_T, ATZ, ATZ_T. Lorsque OUT est sélectionné, la borne devient une sortie à collecteur ouvert (OC) jusqu’à 100 mA |
| Nombre de groupes | 8 |
| Nombre de zones | 10 (20 zones avec ATZ), (extensible à 32 zones avec des modules d’extension) |
| Nombre de sorties PGM | 3 relais (1 A, 30 V DC). (13 si les bornes IO sont configurées en sorties. Extensible à 16 sorties avec des modules d’extension) |
| Capacité de la mémoire tampon | 60 événements |
| Mémoire du journal des événements | Jusqu’à 1 000 événements. Les plus anciennes entrées sont effacées automatiquement. |
| Configuration | À distance avec le logiciel ***TrikdisConfig*** ou en local par USB Type-C. |
| Longueur du bus de données 1-Wire \[1 WIRE\] | Jusqu’à 30 m |
| Capteurs de température compatibles | Maxim®/​Dallas® DS18S20, DS18B20 ;​ série AM2301 |
| Nombre maximal de capteurs de température raccordés au bus de données 1-Wire | 8 (Dallas) ou 1 (si un capteur de la série AM2301 est utilisé) |
| Bus RS485 | 2 |
| Longueur du bus RS485 | Jusqu’à 100 m |
| Modules pris en charge | **iO-8** – module d’extension ;​ /​ **iO-MO** – émetteur-récepteur radio **iO-WL** ;​ /​ **iO-LORA** – module d’extension ;​ /​ **iO8-LORA** – module d’extension ;​ /​ **PB-LORA** – bouton d’urgence ;​ /​ **REL-LORA** – module d’extension ;​ /​ centrale incendie avec protocole **ESPA 4.4.4** ;​ /​ **NSC Solution** – centrale incendie ;​ /​ **INIM Smartline** – centrale incendie ;​ /​ **C-TEC Cast ZFP** – centrale incendie ; / **Polon -Alfa 3000** – centrale incendie. |
| Conditions d’utilisation | Température de -10 °C à +50 °C, humidité relative de l’air jusqu’à 80 % à +20 °C. |
| Dimensions | 235 x 205 x 92 mm |
| Poids | 1,35 kg |

### Éléments du transmetteur *FIRECOM*

<img src="./image4.webp" alt="Éléments du transmetteur FIRECOM" style="width: 7.0in; height:in;" />

1. Voyants de connectivité et de fonctionnement
2. Bouton. Non utilisé
3. Bornier de l’alimentation de secours
4. Bornier de l’alimentation principale
5. Bouton RESET
6. Bornier des raccordements externes
7. Bornier 1-Wire
8. Prise LAN
9. Bornier des sorties relais
10. Logements des cartes SIM
11. Connecteur de l’antenne GSM
12. Connecteur USB Type-C


### Fonction des bornes

| Borne              | Description                                            |
|--------------------|--------------------------------------------------------|
| Borne d’alimentation « + » | Borne d’alimentation (positif 15 – 32 V DC) |
| Borne d’alimentation « - » | Borne d’alimentation (négatif 15 – 32 V DC) |
| BAT+               | Borne positive de l’alimentation de secours 12 V       |
| BAT-               | Borne négative de l’alimentation de secours 12 V       |
| AUX+               | Borne d’alimentation positive 12 V pour les appareils externes |
| AUX-               | Borne négative commune                                 |
| A1 RS485           | Bus RS485 pour le raccordement des modules d’extension iO |
| A2 RS485           | Bus RS485 pour le raccordement de la centrale incendie |
| IO1 – IO10         | Bornes d’entrée/​sortie (réglage par défaut : entrée)   |
| C                  | Borne négative commune                                 |
| AUX+               | Borne d’alimentation positive 12 V pour les appareils externes |
| FLOOP              | Borne de raccordement d’un détecteur d’incendie bifilaire |
| +5 V               | Borne d’alimentation positive 5 V, 0,2 A pour les appareils 1-Wire |
| 1 WIRE             | Borne du bus de données « 1-Wire »                     |
| C                  | Borne négative commune                                 |
| NO1/​C1/​NC1         | Bornes de la 1re sortie relais PGM                     |
| NO2/​C2/​NC2         | Bornes de la 2e sortie relais PGM                      |
| NO3/​C3/​NC3         | Bornes de la 3e sortie relais PGM                      |

### Signalisation par voyants

| Voyant | État | Description |
|----|----|----|
| SIM | Éteint | Pas de connexion au réseau mobile |
|     | Vert clignotant | La carte SIM s’enregistre sur le réseau mobile. |
|     | Vert fixe | La carte SIM est enregistrée sur le réseau mobile. |
|     | Vert fixe et jaune clignotant | Le transmetteur est connecté au réseau mobile. Niveau de signal suffisant en 4G : niveau 3 (trois clignotements jaunes). |
| ETH | Vert clignotant | Câble LAN débranché ou problème de DHCP. |
|     | Vert fixe | Connecté au réseau LAN. |
| DAT / DATA | Éteint | Tous les messages d’événements sont envoyés |
|            | Vert fixe | Un message est en cours d’envoi |
|            | Jaune fixe (DAT) | Des messages d’événements non envoyés sont dans la mémoire tampon |
| STA / TROUBLE | Vert clignotant (STA) | Aucun problème de fonctionnement |
|  | Éteint (TROUBLE) | Aucun problème de fonctionnement |
|  | 1 clignotement rouge | Aucune carte SIM insérée |
|  | 2 clignotements rouges | Le code PIN de la carte SIM est incorrect |
|  | 3 clignotements rouges | Impossible de se connecter au réseau mobile |
|  | 4 clignotements rouges | Impossible de se connecter au récepteur IP par le canal principal |
|  | 5 clignotements rouges | Impossible de se connecter au récepteur IP par le canal secondaire |
|  | 6 clignotements rouges | Pas d’alimentation DC |
|  | 7 clignotements rouges | Défaut de la sortie AUX (surintensité ou surtension) |
|  | 8 clignotements rouges | Défaut de la batterie |
|  | 9 clignotements rouges | Le câble LAN est débranché |
|  | 10 clignotements rouges | Problème de DHCP sur le LAN |
| FPS / POWER | Éteint | L’alimentation n’est pas raccordée |
|  | Vert fixe | Aucun problème d’alimentation |
|  | 1 clignotement vert | Pas d’alimentation secteur |
|  | 2 clignotements verts | Tension de l’alimentation de secours insuffisante |

### Éléments nécessaires à l’installation

Avant de commencer l’installation, assurez-vous de disposer des éléments suivants :

1.  Un câble USB Type-C pour la configuration.

2.  Un câble d’au moins 4 fils pour raccorder le transmetteur à la centrale incendie.

3.  Un tournevis plat de 2,5 mm.

4.  Une antenne cellulaire externe si la couverture réseau de la zone est faible.

5.  Une carte nano-SIM activée (la demande de code PIN peut être désactivée).

6.  Le manuel de la centrale incendie à laquelle le transmetteur sera raccordé.

Commandez ces éléments séparément auprès de votre distributeur local.

## Alimentation du transmetteur

### Alimentation principale

Le transmetteur doit être alimenté par une source DC. Une alimentation de secours – une batterie 12 V – doit être raccordée au système pour garantir une alimentation ininterrompue.

### Alimentation de secours

En cas de problème d’alimentation du système par l’alimentation principale, un rapport d’événement « **DC Fault** » (défaut d’alimentation DC) est généré et la centrale bascule automatiquement sur la batterie de secours 12 V. Si la tension de la batterie descend à 11,5 V, un rapport d’événement « **Low Battery** » (batterie faible) est généré. La batterie est déconnectée si la tension descend sous 9,5 V. Lorsque la tension DC est rétablie, un rapport « **DC Restore** » (rétablissement de l’alimentation DC) est généré et la charge de la batterie démarre automatiquement. Lorsque la tension de la batterie remonte à 12,6 V, un rapport d’événement « **Battery Restore** » (rétablissement de la batterie) est généré.

### Contenu du kit du transmetteur

| Désignation | Quantité |
|----|:--:|
| Carte du transmetteur ***FIRECOM*** avec antenne, intégrée dans un boîtier métallique | 1 pièce |
| Boîtier métallique avec alimentation à découpage Mean Well | 1 pièce |
| Résistance 10 kΩ | 20 pièces |
| Fil de raccordement de la batterie | 1 pièce |
| Contact d’autoprotection | 1 pièce |
| Bornier avec fusible 3,15 A | 1 pièce |
| Éléments de fixation (vis - 4 pièces, chevilles nylon - 4 pièces). | 1 |

!!! note
    Le câble USB (type USB Type-C) de programmation du transmetteur est vendu séparément.

## Installation du système

La carte du transmetteur s’installe dans un boîtier de montage qui contient déjà une alimentation DC avec un fusible de 3,15 A, ainsi qu’un emplacement prévu pour une batterie de secours.

**Dimensions de la carte FIRECOM**

L’image ci-dessous montre les dimensions de la carte et de ses trous de fixation (en millimètres), ainsi que l’emplacement des trous.

<img alt="Plan de la carte FIRECOM avec ses dimensions en millimètres. La carte mesure 138 x 78,5 mm, avec quatre trous de fixation Ø 4 mm espacés de 93 mm à l’horizontale et de 61 mm à la verticale ; le trou inférieur gauche est à 5 mm du bord gauche et à 10 mm du bas. Les repères indiquent SIM1, SIM2, USB, GSM ANT, LAN, alimentation, RS485, IO1–IO10 et trois relais." src="./image5.webp" style="width:6.080012029746282in;height:4.020007655293089in" />

### Ordre de raccordement des appareils

<img alt="Schéma de raccordement du FIRECOM à la carte SIM, au réseau LAN, à l’alimentation DC et à la batterie de secours. Repères : 1 insérer la carte nano-SIM activée dans SIM1 ; 2 raccorder le câble LAN ; 3 utiliser le bornier à rail pour les détecteurs d’incendie, les avertisseurs et les appareils commandés ; 4 raccorder ~230 V à l’alimentation DC marquée 15–32 V, 1,5 A, par un fusible FU 500 mA, 250 V, puis raccorder ses bornes + et − aux bornes + et − de la carte ; 5 raccorder la batterie de secours 12 V, 7 Ah aux bornes batterie en respectant la polarité indiquée." src="./image6.webp" style="width:7.086805555555555in;height:3.696527777777778in" />

1.  Si vous utilisez une carte SIM, insérez la carte SIM activée dans son logement.

2.  Si vous utilisez le LAN, raccordez le câble LAN.

3.  D’après les schémas de raccordement donnés et ceux de chaque appareil à raccorder, raccordez les détecteurs d’incendie, les avertisseurs et les appareils commandés.

4.  Raccordez les fils d’alimentation secteur aux bornes.

5.  Placez une batterie de secours dans le boîtier de montage. Raccordez les bornes de la batterie aux bornes BAT+ / BAT– du transmetteur.

!!! note
    Pour répondre aux exigences de la norme EN 54, la batterie choisie doit être chargée à 80 % de sa capacité en 24 heures, et atteindre la capacité restante dans les 48 heures suivantes.

### Raccordement des détecteurs

La carte du transmetteur comporte 10 bornes IO1–IO10 (entrées) pour raccorder les circuits de détecteurs. Le nombre d’entrées peut être porté à 32 avec des modules d’extension d’entrées (***iO-8, iO-MO, iO-LORA, iO8-LORA**)*. Chaque borne peut être configurée en entrée et recevoir les attributs de zone : type de circuit (NO, NC, EOL, EOL_T, ATZ, ATZ_T) ; sensibilité aux événements temporaires du circuit ; voir le chapitre 6.6 « Fenêtre Zones ».

**Schémas de raccordement des détecteurs.**

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin: 1rem 0;">
<figure style="margin: 0;">
<img src="./image7.webp" alt="Schéma de raccordement : entrée IOx du FIRECOM vers le commun C par un contact normalement ouvert (NO). Le contact est représenté ouvert ; aucune résistance n’est présente." style="width: 2.0in; height:in;" />
</figure>

<figure style="margin: 0;">
<img src="./image8.webp" alt="Schéma de raccordement : entrée IOx du FIRECOM vers le commun C par un contact normalement fermé (NC). Le contact est représenté fermé ; aucune résistance n’est présente." style="width: 2.0in; height:in;" />
</figure>

<figure style="margin: 0;">
<img src="./image9.webp" alt="Tableau des valeurs de résistances avec les colonnes RT, R1 et R2. Lignes, dans l’ordre : 2.2k, 2.2k, 4.7k ; 1k, 1k, 2.2k ; 5.6k, 5.6k, 3.3k ; 5.6k, 3.3k, 5.6k ; 3.3k, 6.8k, 3.3k ; 2.2k, 4.7k, 8.2k ; et 10k, 10k, 5.6k." style="width: 2.0in; height:in;" />
</figure>


</div>

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin: 1rem 0;">
<figure style="margin: 0;">
<img src="./image10.webp" alt="Schéma de raccordement : entrée IOx du FIRECOM vers le commun C, normalement ouvert avec résistance de fin de ligne (EOL). Le contact NO et la résistance R1 sont raccordés en parallèle entre IOx et C." style="width: 2.0in; height:in;" />
</figure>

<figure style="margin: 0;">
<img src="./image11.webp" alt="Schéma de raccordement : entrée IOx du FIRECOM vers le commun C, normalement fermé avec résistance de fin de ligne (EOL). Le contact NC et la résistance R1 sont raccordés en série." style="width: 2.0in; height:in;" />
</figure>

<figure style="margin: 0;">
<img src="./image12.webp" alt="Schéma de raccordement : entrée IOx du FIRECOM vers le commun C, normalement fermé avec résistance de fin de ligne, détection de l’autoprotection et de la coupure de fil (EOL_T). À partir de IOx, le contact d’autoprotection NC et RT sont en série ; après RT, R1 est en parallèle avec un second contact NC relié à C." style="width: 3.0in; height:in;" />
</figure>

</div>

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin: 1rem 0;">
<figure style="margin: 0;">
<img src="./image13.webp" alt="Schéma de raccordement : IOx du FIRECOM vers C par deux bornes de détecteur. Normalement fermé sans EOL (ATZ) : la borne de détecteur 1 a un contact NC en parallèle avec R1 ; la borne de détecteur 2 a un contact NC en parallèle avec R2. Les deux circuits de détecteurs sont en série." style="width: 2.5in; height:in;" />
</figure>

<figure style="margin: 0;">
<img src="./image14.webp" alt="Schéma de raccordement : IOx du FIRECOM vers C par deux bornes de détecteur. Normalement fermé avec EOL, avec détection de l’autoprotection et de la coupure de fil (ATZ_T) : la borne de détecteur 1 a un contact d’autoprotection NC en série avec RT, suivi d’un contact NC en parallèle avec R1 ; la borne de détecteur 2 a un contact d’autoprotection NC en série, suivi d’un contact NC en parallèle avec R2." style="width: 4.5in; height:in;" />
</figure>


</div>

### Raccordement des détecteurs de fumée

Schéma de raccordement des détecteurs de fumée bifilaires.

Schéma de raccordement des détecteurs de fumée bifilaires à la sortie « **FLOOP** ». Avec ce schéma, le type d’**entrée** « **FC Fire sensor (FLOOP input)** » doit être indiqué dans la fenêtre **Zones**. Le courant d’alarme du détecteur d’incendie doit être supérieur à 10 mA. Jusqu’à 8 détecteurs d’incendie peuvent être raccordés à la sortie « **FLOOP** ».

<img alt="Schéma de raccordement : FIRECOM vers deux détecteurs de fumée. AUX+ vers la borne + IN du premier détecteur ; FLOOP vers sa borne - IN. Les bornes + et - OUT de chaque détecteur alimentent les bornes IN du suivant. Une résistance de fin de ligne de 2,2 kΩ relie les dernières bornes + et - OUT." src="./image15.webp" style="width:6.0in;height:in" />

Schémas de raccordement des détecteurs de fumée bifilaires avec le module relais SM1. Pour raccorder le circuit de détecteurs de fumée à l’entrée choisie, activez l’entrée (IOx) et définissez le type de circuit (NO, NC, EOL, EOL_T, ATZ, ATZ_T) (voir 6.6 « Fenêtre Zones »). Pour raccorder le circuit d’alimentation des détecteurs de fumée à la sortie PGM (IO10), la fonction **« Fire Sensor Reset »** doit être affectée à la sortie (voir le chapitre 6.7 « Fenêtre PGM »).

\* Le relais sert à détecter une coupure de câble et le retrait d’un détecteur d’incendie. Si vous n’utilisez pas de relais (K1), le contact K1 doit être court-circuité.

<img alt="Schéma de raccordement du FIRECOM avec deux détecteurs de fumée, le module relais SM1 et le relais K1. AUX+ est relié à +12V de SM1 et à la borne + IN du premier détecteur ; IO10 est relié à -12V de SM1 et à une extrémité de la bobine de K1. La borne R de SM1 est reliée à la borne - IN du premier détecteur. Les deux lignes OUT du premier détecteur se poursuivent vers le second. La borne + OUT du second détecteur est reliée à l’autre extrémité de la bobine de K1 ; sa borne - OUT n’a pas de fil sortant. Pour l’entrée surveillée, IOx est relié à C de SM1, tandis que NC de SM1 est relié au C du FIRECOM par le contact K1 et la résistance de fin de ligne R1 en série." src="./image16.webp" style="width:6.5in;height:in" />

Ou

<img alt="Autre schéma de raccordement du FIRECOM avec deux détecteurs de fumée, le module relais SM1 et le relais K1. AUX+ est relié à +12V de SM1 et à la borne + IN du premier détecteur ; IO10 est relié à -12V de SM1 et à une extrémité de la bobine de K1. La borne R de SM1 est reliée à la borne - IN du premier détecteur. Les deux lignes OUT se poursuivent vers le second détecteur. Sa borne + OUT est reliée à l’autre extrémité de la bobine de K1 ; sa borne - OUT n’a pas de fil sortant. IOx est relié à C de SM1, et NO de SM1 est relié au C du FIRECOM. Le contact K1 et la résistance de fin de ligne R1 forment une branche en série entre IOx et C." src="./image17.webp" style="width:6.5in;height:in" />

Schéma de raccordement des détecteurs de fumée quadrifilaires.

Pour raccorder le circuit de détecteurs de fumée à l’entrée choisie, activez l’entrée (IOx) et définissez le type de circuit (NO, NC, EOL, EOL_T, ATZ, ATZ_T) (voir 6.6 « Fenêtre Zones »). Pour raccorder le circuit d’alimentation d’un détecteur de fumée quadrifilaire à la sortie PGM (IO10), la fonction « **Fire Sensor Reset** » doit être affectée à la sortie (voir le chapitre 6.7 « Fenêtre PGM »).

\* Le relais sert à détecter une coupure de câble et le retrait d’un détecteur d’incendie. Si vous n’utilisez pas de relais (K1), le contact K1 doit être court-circuité.

<img alt="Schéma de raccordement : FIRECOM vers deux détecteurs de fumée quadrifilaires et le relais K1. Alimentation : AUX+ vers la première borne + IN et IO10 vers la première borne - IN ; leurs bornes OUT alimentent le second détecteur, dont les dernières bornes + et - OUT sont reliées aux bornes de la bobine de K1. Boucle d’alarme : IOx et C sont reliés aux bornes IN du contact du premier détecteur et se poursuivent vers le second. Le contact de chaque détecteur ponte la paire d’alarme ; la résistance de fin de ligne R1 et le contact K1 forment une branche en série aux bornes de la dernière paire OUT." src="./image18.webp" style="width:6.5in;height:in" />

### Schéma de raccordement du transmetteur à une centrale incendie

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin: 1rem 0;">
<figure style="margin: 0;">
<img src="./image19.webp" alt="Raccordement d’une centrale incendie au FIRECOM sans alimentation intégrée. Le +24 V de la centrale est relié à +DC du FIRECOM, et la masse GND de la centrale à -DC. Les bornes supérieures des sorties PGM1, PGM2 et PGM3 de la centrale sont reliées respectivement à IO1, IO2 et IO3 du FIRECOM. Leurs bornes inférieures sont reliées à la ligne C du FIRECOM. Une résistance R1 ponte les bornes supérieure et inférieure de chaque sortie PGM ; les bornes centrales des sorties PGM n’ont pas de fil extérieur sur ce schéma." style="width: 4.0in; height:in;" />
</figure>

<figure style="margin: 0;">
<img src="./image20.webp" alt="Raccordement d’une centrale incendie au FIRECOM avec alimentation intégrée. Les bornes supérieures des sorties PGM1, PGM2 et PGM3 de la centrale sont reliées respectivement à IO1, IO2 et IO3 du FIRECOM. Leurs bornes inférieures sont reliées à la ligne C du FIRECOM. Une résistance R1 ponte les bornes supérieure et inférieure de chaque sortie PGM ; les bornes centrales des sorties PGM n’ont pas de fil extérieur sur ce schéma. Aucun raccordement d’alimentation n’est représenté." style="width: 4.0in; height:in;" />
</figure>


</div>

Pour surveiller l’état de la centrale incendie, raccordez ses sorties correspondantes aux entrées du ***FIRECOM***. Les sorties (PGM1, PGM2, PGM3) de la centrale incendie doivent être configurées comme sorties d’état de la centrale (alarme, dérangement, etc.).

### Schéma de raccordement d’une centrale incendie avec le protocole ESPA4.4.4

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin: 1rem 0;">
<figure style="margin: 0;">
<img src="./image21.webp" alt="Schéma de raccordement : centrale incendie ESPA4.4.4 vers FIRECOM sans alimentation. Alimentation : +24V de l’ESPA4.4.4 vers +DC du FIRECOM, 0V vers -DC. RS485 : A de l’ESPA4.4.4 vers A2 du FIRECOM, B vers B2." style="width: 3.5in; height:in;" />
</figure>

<figure style="margin: 0;">
<img src="./image22.webp" alt="Schéma de raccordement : centrale incendie ESPA4.4.4 vers FIRECOM avec alimentation intégrée. 0V de l’ESPA4.4.4 vers C du FIRECOM. RS485 : A de l’ESPA4.4.4 vers A2 du FIRECOM, B vers B2." style="width: 3.5in; height:in;" />
</figure>


</div>

Paramètres du transmetteur ***FIRECOM*** dans ***TrikdisConfig*** pour le raccordement de la centrale incendie.

1.  Choisissez **ESPA4.4.4**.

2.  Sélectionnez le type de connexion.

3.  Le transmetteur ***FIRECOM*** et la centrale incendie doivent avoir les mêmes paramètres de transmission de données.

<img alt="TrikdisConfig 1.66.60, Program  Modules  interface RS485 2. Repère 1 : choisir ESPA 4.4.4 dans Interface type ; repère 2 : sélectionner RS485 dans Connection ; repère 3 : faire correspondre les paramètres de transmission de données : Baudrate 9600, 8 bits, parité None, 1 bit d’arrêt, Delay 0 ms." src="./image23.webp" style="width:7.0in;height:in" />

4.  Saisissez les numéros de téléphone et les adresses e-mail des utilisateurs qui doivent recevoir les messages du ***FIRECOM***.

<img alt="TrikdisConfig 1.66.60, Program  Users & Reporting  Users. Le repère 4 met en évidence une ligne d’utilisateur avec les champs Name, Tel number et Email pour saisir les destinataires ; ses cases PGM, ACK et FWD sont cochées." src="./image24.webp" style="width:7.0in;height:in" />

5.  Si vous voulez que l’utilisateur reçoive des messages (ou des appels) pour des événements, cochez la case **SMS** (ou **Call**).

<img alt="TrikdisConfig 1.66.60, Program  System events  SMS & Call reporting. Le repère 5 met en évidence les paramètres de User 1 pour l’événement 19, texte ESPA 4.4.4 : SMS est coché et Call est décoché." src="./image25.webp" style="width:7.0in;height:in" />

6.  Configurez le canal de communication si les messages doivent être envoyés au récepteur du centre de télésurveillance. Les messages d’événements sont transmis avec le protocole SIA DC-09.

<img alt="TrikdisConfig 1.66.60, Program  Reporting to CMS  Reporting. Le repère 6 met en évidence Primary channel : Communication type Disabled, Domain or IP vide, Port 0, Protocol TRK et Encryption Key masquée. Le Communication type du Parallel channel est Disabled." src="./image26.webp" style="width:7.0in;height:in" />

Testez le système. Déclenchez l’alarme feu et vérifiez que les messages du ***FIRECOM*** sont envoyés au centre de télésurveillance et à ***Protegus2***.

### Schéma de raccordement de la centrale incendie NSC Solution

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin: 1rem 0;">
<figure style="margin: 0;">
<img src="./image27.webp" alt="Schéma de raccordement : centrale incendie NSC Solution vers FIRECOM sans alimentation. Alimentation : +24V de la NSC Solution vers +DC du FIRECOM, 0V vers -DC. RS485 : A de la NSC Solution vers A2 du FIRECOM, B vers B2." style="width: 4.0in; height:in;" />
</figure>

<figure style="margin: 0;">
<img src="./image28.webp" alt="Schéma de raccordement : centrale incendie NSC Solution vers FIRECOM avec alimentation intégrée. RS485 et commun : 0V de la centrale vers C du FIRECOM, A vers A2, B vers B2." style="width: 4.0in; height:in;" />
</figure>



</div>

Paramètres du transmetteur ***FIRECOM*** dans ***TrikdisConfig*** pour le raccordement de la centrale incendie **NSC Solution**.

1.  Choisissez la centrale incendie **NSC solution**.

2.  L’adresse **NSC slave address** ne doit pas être identique à l’adresse des modules de la centrale incendie raccordés.

<img alt="Écran Modules de TrikdisConfig. Dans RS485 2 interface, Interface type est NSC solution et NSC slave address est 10." src="./image29.webp" style="width:7.0in;height:in" />

3.  Saisissez les numéros de téléphone et les adresses e-mail des utilisateurs qui doivent recevoir les messages du ***FIRECOM***.

<img alt="Écran Users & Reporting de TrikdisConfig, onglet Users. Le repère 3 met en évidence une ligne d’utilisateur avec les champs Name, Tel number et Email et les cases PGM, ACK et FWD cochées." src="./image30.webp" style="width:7.0in;height:in" />

4.  Les utilisateurs reçoivent des SMS et des appels téléphoniques pour les événements cochés. Vous pouvez ajouter des codes d’événements CID supplémentaires dans la colonne **CID**. Vous devez saisir les messages **SMS text** en regard des nouveaux codes. Si vous voulez que l’utilisateur reçoive des messages (ou des appels) pour des événements, cochez la case **SMS** (ou **Call**).

<img alt="Écran Users & Reporting de TrikdisConfig, onglet SMS for Panel events. Pour User 1, SMS est coché et Call est décoché pour les événements visibles : E110 Fire alarm, E118 Fire pre-alarm state, E380 Detector fault, E323 Line fault, E301 AC loss, E302 Low battery et E311 Missing battery." src="./image31.webp" style="width:7.0in;height:in" />

5.  Configurez le canal de communication si les messages doivent être envoyés au récepteur du centre de télésurveillance.

<img alt="Écran Reporting to CMS de TrikdisConfig, onglet Reporting. Le Primary channel en évidence affiche Communication type Disabled, un champ Domain or IP vide, Port 0, Protocol TRK et une Encryption Key masquée. Le Communication type du Parallel channel est Disabled." src="./image32.webp" style="width:7.0in;height:in" />

Après avoir configuré le transmetteur ***FIRECOM***, mettez la centrale incendie sous tension. Attendez le chargement du logiciel de la centrale incendie. Il faut ensuite scanner, sur la centrale incendie, les modules raccordés au bus RS485. Sur la centrale incendie, appuyez sur : **PROG.\>INSTALLER\>(Saisissez le code installateur) 00000 OK\>(Sélectionnez) SETTINGS\>ENTER\>(Sélectionnez) SCAN RS485\>ENTER**. Attendez la fin du scan. Revenez à l’écran principal en appuyant deux fois sur « **CANCEL** ».

Testez le système. Déclenchez l’alarme feu et vérifiez que les messages du ***FIRECOM*** sont envoyés au centre de télésurveillance et à ***Protegus2***.

### Schéma de raccordement de la centrale incendie INIM SMARTLINE

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin: 1rem 0;">
<figure style="margin: 0;">
<img src="./image33.webp" alt="Schéma de raccordement : centrale incendie INIM Smartline vers FIRECOM sans alimentation. Alimentation : borne 13 +24 de la centrale vers +DC du FIRECOM, 16 GND vers -DC. RS485 : 15 +RS485 de la centrale vers A2 du FIRECOM, 14 -RS485 vers B2. Les fils qui se croisent n’ont pas de point de jonction." style="width: 4.5in; height:in;" />
</figure>

<figure style="margin: 0;">
<img src="./image34.webp" alt="Schéma de raccordement : centrale incendie INIM Smartline vers FIRECOM avec alimentation intégrée. RS485 et commun : 16 GND de la centrale vers C du FIRECOM, 15 +RS485 vers A2, 14 -RS485 vers B2. Les fils qui se croisent n’ont pas de point de jonction." style="width: 4.5in; height:in;" />
</figure>


</div>

Le mode **Slave** doit être réglé sur la centrale **INIM Smartline** lorsqu’elle est raccordée au transmetteur ***FIRECOM*** par le bus RS485.

<img alt="SmartLeague, fenêtre RS485 Bus Programming. Sous Master/Slave Settings, Configure as Slave est sélectionné et Assign address est 1." src="./image35.webp" style="width:7.0in;height:in" />

!!! note
    Vous ne pouvez pas raccorder le ***FIRECOM*** par le bus RS485 si des répéteurs sont raccordés à la centrale **INIM Smartline**. / Les modules d’extension **iO** ne sont pas pris en charge lorsque le ***FIRECOM*** est raccordé à la centrale **INIM Smartline** par le bus RS485. Paramètres du transmetteur ***FIRECOM*** dans ***TrikdisConfig*** pour le raccordement de la centrale incendie **INIM SMARTLINE**.

1.  Choisissez la centrale incendie **Inim Smartline**.

<img alt="Écran Modules de TrikdisConfig. Dans RS485 2 interface, Interface type est INIM smartline." src="./image36.webp" style="width:7.0in;height:in" />

2.  Saisissez les numéros de téléphone et les adresses e-mail des utilisateurs qui doivent recevoir les messages du ***FIRECOM***.

<img alt="Écran Users & Reporting de TrikdisConfig, onglet Users. Le repère 2 met en évidence une ligne d’utilisateur avec les champs Name, Tel number et Email et les cases PGM, ACK et FWD cochées." src="./image37.webp" style="width:7.0in;height:in" />

3.  Les utilisateurs reçoivent des SMS et des appels téléphoniques pour les événements cochés. Vous pouvez ajouter des codes d’événements CID supplémentaires dans la colonne **CID**. Vous devez saisir les messages **SMS text** en regard des nouveaux codes. Si vous voulez que l’utilisateur reçoive des messages (ou des appels) pour des événements, cochez la case **SMS** (ou **Call**).

<img alt="Écran Users & Reporting de TrikdisConfig, onglet SMS for Panel events. Pour User 1, SMS est coché et Call est décoché pour les événements visibles : E110 Fire alarm, E118 Fire pre-alarm state, E380 Detector fault, E323 Line fault, E301 AC loss, E302 Low battery et E311 Missing battery." src="./image38.webp" style="width:7.0in;height:in" />

4.  Configurez le canal de communication si les messages doivent être envoyés au récepteur du centre de télésurveillance.

<img alt="Écran Reporting to CMS de TrikdisConfig, onglet Reporting. Le Primary channel en évidence affiche Communication type Disabled, un champ Domain or IP vide, Port 0, Protocol TRK et une Encryption Key masquée. Le Communication type du Parallel channel est Disabled." src="./image39.webp" style="width:7.0in;height:in" />

Testez le système. Déclenchez l’alarme feu et vérifiez que les messages du ***FIRECOM*** sont envoyés au centre de télésurveillance et à ***Protegus2***.

### Schéma de raccordement de la centrale incendie C-TEC Cast ZFP

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin: 1rem 0;">
<figure style="margin: 0;">
<img src="./image40.webp" alt="Schéma de raccordement : centrale incendie C-TEC Cast ZFP vers FIRECOM sans alimentation. Alimentation : +24V de la centrale vers +DC du FIRECOM, 0V vers -DC ; le fil positif est repéré +24 V. ABUS RS485 : A de la centrale vers A2 du FIRECOM, B vers B2." style="width: 4.0in; height:in;" />
</figure>

<figure style="margin: 0;">
<img src="./image41.webp" alt="Schéma de raccordement : centrale incendie C-TEC Cast ZFP vers FIRECOM avec alimentation intégrée. ABUS RS485 et commun : 0V de la centrale vers C du FIRECOM, A vers A2, B vers B2." style="width: 4.0in; height:in;" />
</figure>


</div>

Paramètres du transmetteur ***FIRECOM*** dans ***TrikdisConfig*** pour le raccordement de la centrale incendie **C-TEC Cast ZFP**.

1.  Choisissez la centrale incendie **C-TEC Cast ZFP**.

<img alt="Écran Modules de TrikdisConfig. Dans RS485 2 interface, Interface type est C-TEC Cast ZFP." src="./image42.webp" style="width:7.0in;height:in" />

2.  Saisissez les numéros de téléphone et les adresses e-mail des utilisateurs qui doivent recevoir les messages du ***FIRECOM***.

<img alt="Écran Users & Reporting de TrikdisConfig, onglet Users. Le repère 2 met en évidence une ligne d’utilisateur avec les champs Name, Tel number et Email et les cases PGM, ACK et FWD cochées." src="./image37.webp" style="width:7.0in;height:in" />

3.  Les utilisateurs reçoivent des SMS et des appels téléphoniques pour les événements cochés. Vous pouvez ajouter des codes d’événements CID supplémentaires dans la colonne **CID**. Vous devez saisir les messages **SMS text** en regard des nouveaux codes. Si vous voulez que l’utilisateur reçoive des messages (ou des appels) pour des événements, cochez la case **SMS** (ou **Call**).

<img alt="Écran Users & Reporting de TrikdisConfig, onglet SMS for Panel events. Pour User 1, SMS est coché et Call est décoché pour les événements visibles : E110 Fire alarm, E118 Fire pre-alarm state, E380 Detector fault, E323 Line fault, E301 AC loss, E302 Low battery et E311 Missing battery." src="./image43.webp" style="width:7.0in;height:in" />

4.  Configurez le canal de communication si les messages doivent être envoyés au récepteur du centre de télésurveillance.

<img alt="Écran Reporting to CMS de TrikdisConfig, onglet Reporting. Le Primary channel en évidence affiche Communication type Disabled, un champ Domain or IP vide, Port 0, Protocol TRK et une Encryption Key masquée. Le Communication type du Parallel channel est Disabled." src="./image39.webp" style="width:7.0in;height:in" />

Installez le programme **ZFPtools** sur votre ordinateur. Lancez **ZFPtools**. Mettez la centrale incendie sous tension. Attendez le chargement du logiciel de la centrale incendie. Raccordez la centrale incendie à l’ordinateur avec un câble USB2.0 A-B.

1.  Ouvrez l’onglet « **Node View** ».

<img alt="ZFP Programming Tools, fenêtre Site Details. L’onglet Node View est mis en évidence pour être sélectionné." src="./image44.webp" style="width:7.0in;height:in" />

2.  Téléchargez les paramètres de la centrale incendie sur votre ordinateur.

<img alt="ZFP Programming Tools, Node View du Panel 1. Le bouton Retrieve All Data est mis en évidence." src="./image45.webp" style="width:7.0in;height:in" />

3.  Saisissez le code (code par défaut : 4444).

4.  Cliquez sur « **OK** ».

<img alt="ZFP Programming Tools, fenêtre Panel Log In. Enter Access Level 3 Code s’affiche au-dessus de quatre cases de code vides ; le bouton à coche verte valide la saisie." src="./image46.webp" style="width:3.5in;height:in" />

5.  Sélectionnez « **BMS Interface** ».

6.  Cliquez sur l’icône libre.

<img alt="ZFP Programming Tools, Node View  Devices. BMS Interface est sélectionné dans la Device Palette, et le bouton Edit Devices est mis en évidence." src="./image47.webp" style="width:7.0in;height:in" />

7.  Cliquez sur « **Edit Devices** ».

<img alt="ZFP Programming Tools, Node View  Devices. Une BMS Interface occupe l’emplacement d’appareil 16, et le bouton Edit Devices est mis en évidence." src="./image48.webp" style="width:7.0in;height:in" />

8.  Dans l’onglet « **Device** », saisissez le nom du système.

<img alt="ZFP Programming Tools, Node View  Devices  Device Properties de l’appareil 16. Dans l’onglet Device, Name est FIRECOM et Device Type est BMS Interface." src="./image49.webp" style="width:7.0in;height:in" />

9.  Dans l’onglet « **Properties** », saisissez le nom du système.

10. Indiquez le bus « **ABUS RS485** » auquel le transmetteur ***FIRECOM*** est raccordé.

11. Configurez les messages.

12. Écrivez les paramètres dans la centrale incendie.

<img alt="ZFP Programming Tools, Device Properties de la BMS Interface. Name est FIRECOM ; Connection est ABUS RS485 ; BAUD Rate est 57600 ; Response Timeout est 250 ; Max Retries est 5. Zone Disablements signale Zone ; Input Group Disablements, Output Group Disablements et Group Actions signalent Group. Le bouton Send All Data est mis en évidence." src="./image50.webp" style="width:7.0in;height:in" />

13. Saisissez le code (code par défaut : 4444).

14. Cliquez sur « **OK** ».

<img alt="ZFP Programming Tools, fenêtre Panel Log In. Enter Access Level 3 Code s’affiche au-dessus de quatre cases de code vides ; le bouton à coche verte valide la saisie." src="./image51.webp" style="width:3.5in;height:in" />

La centrale incendie est programmée. Débranchez le câble USB2.0 A-B de la centrale incendie.

Testez le système. Déclenchez l’alarme feu et vérifiez que les messages du ***FIRECOM*** sont envoyés au centre de télésurveillance et à ***Protegus2***.

### Schéma de raccordement de la centrale incendie Polon-Alfa 3000

**Le transmetteur FIRECOM est raccordé à la Polon-Alfa 3000 par le bus RS485**

<img alt="Schéma de raccordement : Polon-Alfa 3000 MSO-30 et MK-30 vers FIRECOM. Alimentation : Z1 24V ZEW + du MSO-30 vers 15-32V/DC 2,5A + du FIRECOM, Z1 - vers -. RS485 : Z1 RS485 A du MK-30 vers RS485 A2 du FIRECOM, B vers B2. GND du MK-30 est représenté non raccordé." src="./image98.webp" style="width:7.0in;height:in" />

Configuration du transmetteur ***FIRECOM*** avec ***TrikdisConfig***.

1.  Choisissez **Polon-Alfa 3000**.

2.  Sélectionnez le type de connexion **RS485**.

<img alt="TrikdisConfig FC, Modules  interface RS485 2. Repère 1 : Interface type est Polon-Alfa 3000. Repère 2 : Connection est RS485." src="./image99.webp" style="width:7.0in;height:in" />

3.  Saisissez les numéros de téléphone et les adresses e-mail des utilisateurs qui doivent recevoir les messages du ***FIRECOM***.

<img alt="TrikdisConfig FC, Users & Reporting  Users. Le repère 3 met en évidence l’utilisateur 1A avec un nom, un numéro de téléphone et une adresse e-mail renseignés ; PGM, ACK et FWD sont cochés." src="./image100.webp" style="width:7.0in;height:in" />

4.  Si vous voulez que l’utilisateur reçoive des messages (ou des appels) pour des événements, cochez la case **SMS** (ou **Call**).

<img alt="TrikdisConfig FC, System events  SMS & Call reporting. Repère 4 : pour User 1, 10 Event a SMS et Call cochés ; 10 Restore a SMS coché et Call décoché." src="./image101.webp" style="width:7.0in;height:in" />

5.  Configurez le canal de communication si les messages doivent être envoyés au récepteur du centre de télésurveillance.

<img alt="TrikdisConfig FC, Reporting to CMS  Reporting. Le repère 5 met en évidence Primary channel : Communication type Disabled, Domain or IP et Port vides, Protocol TRK, Encryption Key vide. Le Communication type du Parallel channel est Disabled." src="./image102.webp" style="width:7.0in;height:in" />

La centrale incendie **POLON-ALFA 3000** avec le module **MK-30** doit être configurée avec l’application **POLON Studio** pour fonctionner avec le protocole Modbus RTU (RS485).

<img alt="Fenêtre du module MK-30 (1). Modbus Interface est RS-485 ; Modbus RTU Bitrate est 115200, Parity None, Stop Bits 1 et Address 1." src="./image111.webp" style="width:3.5in;height:in" />

Testez le système. Déclenchez l’alarme feu et vérifiez que les messages du ***FIRECOM*** sont envoyés au centre de télésurveillance et à ***Protegus2***.

**Le transmetteur FIRECOM et la centrale incendie Polon-Alfa 3000 sont raccordés au même réseau LAN**

<img alt="Schéma de raccordement : Polon-Alfa 3000 MSO-30/MK-30 vers FIRECOM par un ROUTER. LAN : LAN du MK-30 vers un port LAN du ROUTER, et un second port LAN du ROUTER vers le LAN du FIRECOM, avec des câbles LAN." src="./image103.webp" style="width:7.0in;height:in" />

Configuration du transmetteur ***FIRECOM*** avec TrikdisConfig.

1.  Choisissez **Polon-Alfa 3000**.

2.  Sélectionnez le type de connexion **TCP**.

3.  Saisissez l’adresse IP de la centrale incendie **Polon-AlfA 3000**.

<img alt="TrikdisConfig FC, Modules  interface RS485 2. Repère 1 : Interface type Polon-Alfa 3000. Repère 2 : Connection TCP. Repère 3 : adresse IP 192.168.1.2." src="./image104.webp" style="width:7.0in;height:in" />

4.  Cochez la case « **DHCP** » (mode d’enregistrement automatique) pour que le transmetteur ***FIRECOM*** lise automatiquement les paramètres du réseau (masque de sous-réseau, passerelle) et se voie attribuer une adresse IP.

<img alt="TrikdisConfig FC, Reporting to CMS  Settings  LAN network parameters. Le repère 4 met en évidence DHCP coché ; Static IP, Subnet mask et Default gateway sont vides et inactifs." src="./image105.webp" style="width:7.0in;height:in" />

5.  Saisissez les numéros de téléphone et les adresses e-mail des utilisateurs qui doivent recevoir les messages du ***FIRECOM***.

<img alt="TrikdisConfig FC, Users & Reporting  Users. Le repère 5 met en évidence l’utilisateur 1A avec un nom, un numéro de téléphone et une adresse e-mail renseignés ; PGM, ACK et FWD sont cochés." src="./image106.webp" style="width:7.0in;height:in" />

6.  Si vous voulez que l’utilisateur reçoive des messages (ou des appels) pour des événements, cochez la case **SMS** (ou **Call**).

<img alt="TrikdisConfig FC, System events  SMS & Call reporting. Repère 6 : pour User 1, 10 Event a SMS et Call cochés ; 10 Restore a SMS coché et Call décoché." src="./image107.webp" style="width:7.0in;height:in" />

7.  Configurez le canal de communication si les messages doivent être envoyés au récepteur du centre de télésurveillance.

<img alt="TrikdisConfig FC, Reporting to CMS  Reporting. Le repère 7 met en évidence Primary channel : Communication type Disabled, Domain or IP et Port vides, Protocol TRK, Encryption Key vide. Le Communication type du Parallel channel est Disabled." src="./image108.webp" style="width:7.0in;height:in" />

La centrale incendie **Polon-Alfa 3000** avec le module **MK-30** doit être configurée avec l’application **Polon Studio** pour fonctionner par le LAN. Les adresses IP du LAN doivent être saisies selon les paramètres de votre réseau.

<img alt="Fenêtre du module MK-30 (1). Modbus TCP IP est 192.168.1.2, Modbus TCP Mask 255.255.255.0, Modbus TCP Gate 192.168.1.1 et Modbus TCP Port 502." src="./image112.webp" style="width:3.5in;height:in" />

Testez le système. Déclenchez l’alarme feu et vérifiez que les messages du ***FIRECOM*** sont envoyés au centre de télésurveillance et à ***Protegus2***.

### Schéma de raccordement d’un capteur de température

<img alt="Schéma de raccordement : FIRECOM vers le capteur de température DS18B20. Fil rouge : +5V vers +Vdd. Fil jaune : 1 W vers DQ. Fil noir : C vers GND." src="./image52.webp" style="width:4.5in;height:in" /> / <img alt="Schéma de raccordement : FIRECOM vers le capteur de température et d’humidité AM2301. Fil rouge : +5V vers +Vdd. Fil jaune : 1 W vers DQ. Fil noir : C vers GND." src="./image53.webp" style="width:3.616674321959755in;height:1.3200021872265966in" />

Raccordez les capteurs de température selon le schéma donné. Des capteurs de température Maxim®/Dallas® DS18S20, DS18B20 (jusqu’à 8) ou un capteur d’humidité et de température AM2301 (1 au maximum) peuvent être raccordés au transmetteur ***FIRECOM***. 
Si le fil de raccordement d’un capteur de température dépasse 0,5 mètre, nous recommandons d’utiliser un câble à paires torsadées (UTP4x2x0,5 ou STP4x2x0,5). 
La borne « **+5V** » de la carte sert à alimenter en 5 V DC les appareils raccordés au bus de données « **1-Wire** ». Le courant de sortie maximal est de 0,2 A. La sortie est protégée contre les surcharges. Si le courant maximal admissible est dépassé, l’alimentation est coupée automatiquement. Le transmetteur reconnaît et associe automatiquement les appareils raccordés. 


### Schémas de raccordement d’un relais et d’un voyant LED

<img alt="Schéma de raccordement : FIRECOM vers un relais externe. Bobine : AUX+ vers une borne de la bobine, IOx vers l’autre. Les contacts du relais sont repérés NC, C et NO." src="./image54.webp" style="width:3.5in;height:in" /> / <img alt="Schéma de raccordement : FIRECOM vers un voyant LED. AUX+ est relié à IOx par une résistance de 2k2 et la LED en série." src="./image55.webp" style="width:2.09667104111986in;height:0.9066688538932633in" />

Les bornes relais permettent de commander à distance (marche/arrêt) divers appareils électriques. La borne universelle « **I/O** » du transmetteur doit être configurée en sortie (OUT) et recevoir la fonction « **Remote control** ». 

### Schémas de raccordement des entrées de la centrale incendie au transmetteur

Selon la norme EN 54, la centrale incendie doit recevoir du transmetteur l’information sur la perte de communication avec le centre de télésurveillance, ainsi que sur la bonne réception des messages par le centre de télésurveillance. Il faut raccorder les sorties PGM du transmetteur (par exemple « **Relay1** » et « **Relay2** ») à des entrées spéciales de la centrale incendie. La sortie PGM « **Relay1** » doit être réglée sur « **CMS fail** ». La sortie PGM « **Relay2** » doit être réglée sur « **ACK received** ». La sortie « **Relay1** » est activée en cas de défaut du canal de communication avec le centre de télésurveillance. La sortie « **Relay2** » est activée pendant 5 s lorsqu’un message est envoyé avec succès au centre de télésurveillance.

<img alt="Schéma de raccordement : centrale incendie vers FIRECOM. Relay1 : C de la centrale vers C1, IN1 vers NO1, avec R1 en parallèle entre C1 et NO1. Relay2 : C de la centrale vers C2, IN2 vers NO2, avec une seconde R1 en parallèle entre C2 et NO2. IN3, NC1 et NC2 n’ont pas de raccordement représenté." src="./image56.webp" style="width:4.5in;height:in" />

### Schémas de raccordement des modules d’extension de la série iO

Si le transmetteur ***FIRECOM*** a besoin de plus d’entrées IN ou de sorties OUT, raccordez un module d’extension d’entrées et de sorties TRIKDIS de la série ***iO***, filaire ou sans fil. La configuration du ***FIRECOM*** pour les modules d’extension est décrite au chapitre 6.5 « Fenêtre Modules ».

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin: 1rem 0;">
<figure style="margin: 0;">
<img src="./image57.webp" alt="Schéma de raccordement : FIRECOM vers iO-8. Alimentation : AUX+ (+12 V) vers +DC, AUX- vers -DC. RS485 : A1 vers A, B1 vers B." style="width: 4.0in; height:in;" />
</figure>

<figure style="margin: 0;">
<img src="./image58.webp" alt="Schéma de raccordement : FIRECOM vers iO-MO. Alimentation : AUX+ (+12 V) vers +DC, AUX- vers -DC. RS485 : A1 vers A RS485, B1 vers B RS485." style="width: 4.0in; height:in;" />
</figure>


</div>

Schémas de raccordement des modules **LORA**.

<img alt="Le FIRECOM est raccordé au RF-LORA : AUX+ (+12 V) vers +DC, AUX− vers −DC, RS485 A1 vers A RS485 et B1 vers B RS485. Le RF-LORA fonctionne sans fil, jusqu’à 5 000 m, avec 1* iO-LORA, 2* iO-8-LORA, 3* PB-LORA et 8* REL-LORA. L’iO-LORA et l’iO-8-LORA ont chacun une alimentation séparée 12–26 V raccordée à +DC et −DC ; le REL-LORA est alimenté en 100–230 V AC sur L et N." src="./image59.webp" style="width:7.0in;height:in" />

### Mise sous tension du transmetteur

Pour mettre le transmetteur sous tension, mettez d’abord son alimentation sous tension. Les voyants du transmetteur doivent indiquer ceci :

- le voyant « **STA** » doit clignoter en vert – la tension d’alimentation est suffisante ;

- le voyant « **SIM** » doit être vert fixe et clignoter périodiquement en jaune au moins 3 fois – le vert indique que la carte SIM est bien enregistrée sur le réseau mobile, et le nombre de clignotements jaunes indique le niveau du signal mobile. Le voyant « **ETH** » s’allume en vert lorsque le transmetteur est connecté au réseau LAN.

!!! note
    Un niveau de signal suffisant sur le réseau mobile 4G correspond au niveau 3 (trois clignotements jaunes du voyant « **SIM** »). / Si vous comptez moins de clignotements jaunes du voyant « **SIM** », le niveau du signal du réseau mobile est insuffisant. Nous recommandons de choisir un autre emplacement pour installer le transmetteur, de déplacer l’antenne ou d’utiliser une antenne mobile plus sensible. / Si la signalisation des voyants est différente, voir le chapitre 1.5 « Signalisation par voyants » pour en trouver la cause. / Si tous les voyants du FIRECOM sont éteints, vérifiez l’alimentation et les raccordements.

## Configuration rapide avec le logiciel *TrikdisConfig*

1.  Téléchargez le logiciel de configuration ***TrikdisConfig*** sur [www.trikdis.com](http://www.trikdis.com) ([lien direct](https://drive.google.com/uc?export=download&id=1yXhcBs9oGJ6_qNTElp77_pmi1miGmpQV)) et installez-le*.*

2.  Raccordez le ***FIRECOM*** à l’ordinateur avec un câble USB Type-C.

3.  Lancez ***TrikdisConfig***. Le logiciel reconnaît automatiquement l’appareil raccordé et ouvre automatiquement la fenêtre de configuration du ***FIRECOM***.

4.  Cliquez sur **Read [F4]** pour afficher les paramètres actuels du ***FIRECOM***. Si une fenêtre demande le code administrateur ou installateur, saisissez le code à 6 chiffres.

Les paragraphes ci-dessous décrivent les paramètres à modifier pour que le transmetteur envoie des événements à l’application ***Protegus2*** ou au centre de télésurveillance.

### Paramètres de connexion à l’application Protegus2

**Dans la fenêtre System options, groupe de paramètres SIM :**

<img alt="Configuration du FIRECOM dans TrikdisConfig, fenêtre System Options, onglet System general. Dans le groupe SIM, le repère 1 met en évidence deux champs de code PIN de carte SIM, affichant tous deux 1234. Le repère 2 met en évidence deux champs APN, affichant tous deux internet." src="./image60.webp" style="width:7.0in;height:in" />

1.  Saisissez le code **SIM card PIN**.

2.  Modifiez l’**APN**. Vous trouverez l’**APN** sur le site de l’opérateur de la carte SIM. « **Internet** » est universel et fonctionne sur les réseaux de la plupart des opérateurs.

**Dans la fenêtre Users & Reporting, groupe de paramètres Cloud application :**

<img alt="Configuration du FIRECOM dans TrikdisConfig, fenêtre Users & Reporting, onglet Protegus. Dans Cloud application, le repère 3 met en évidence la case Enable cloud service cochée ; le repère 4 met en évidence Cloud Access Code 123456. Parallel reporting est également cochée." src="./image61.webp" style="width:7.0in;height:in" />

3.  Cochez la case **Enable cloud service**.

4.  Modifiez le **Cloud access Code** de ***Protegus2*** si vous voulez que les utilisateurs le saisissent lorsqu’ils ajoutent le système dans l’application ***Protegus2*** (mot de passe par défaut : 123456).

**Dans la fenêtre Reporting to CMS, onglet Settings :**

<img alt="Configuration du FIRECOM dans TrikdisConfig, fenêtre Reporting to CMS, onglet Settings. Le repère 5 met en évidence DHCP coché. Le repère 6 met en évidence le mode de transmission Protegus : Main type Ethernet (LAN), Backup type SIM et Backup type 2 Disabled." src="./image62.webp" style="width:7.0in;height:in" />

5.  Si un câble LAN est raccordé au transmetteur, cochez la case **DHCP** (mode d’enregistrement automatique) pour que le transmetteur ***FIRECOM*** lise automatiquement les paramètres du réseau (masque de sous-réseau, passerelle) et se voie attribuer une adresse IP.

6.  Les paramètres d’envoi des messages du transmetteur à ***Protegus2*** sont définis ici. Les types de connexion sont définis dans l’ordre. Si la connexion avec le type principal échoue, le transmetteur passe au suivant, et ainsi de suite. Si le type de connexion de secours a réussi à transmettre le message à ***Protegus2***, le retour au type principal (**Return to Primary**) est tenté après un intervalle de temps défini.

**Dans la fenêtre Zones, onglet Zones settings :**

<img alt="Configuration du FIRECOM dans TrikdisConfig, fenêtre Zones, onglet Zones settings. Le repère 7 met en évidence la colonne Prot. Ses cases sont cochées pour les zones 1 à 5, entièrement visibles." src="./image63.webp" style="width:7.0in;height:in" />

7.  Cochez les cases si vous voulez que les utilisateurs reçoivent dans ***Protegus2*** des notifications sur les changements d’état des zones.

**Dans la fenêtre PGM, onglet Outputs :**

<img alt="Configuration du FIRECOM dans TrikdisConfig, fenêtre PGM, onglet Outputs. Le repère 8 met en évidence la colonne Prot. ; ses cases sont décochées pour les sorties PGM 1 à 4 visibles. PGM 1, 2 et 3 utilisent RELAY 1, 2 et 3 ; PGM 4 est réglée sur Disable. Chaque ligne visible affiche Remote Control et une durée d’impulsion de 20 secondes." src="./image64.webp" style="width:7.0in;height:in" />

8.  Cochez les cases si vous voulez que les utilisateurs reçoivent dans ***Protegus2*** des notifications sur les changements d’état des sorties PGM.

**Dans la fenêtre System events, onglet Events :**

<img alt="TrikdisConfig, fenêtre System events, onglet Events. Le repère 9 entoure la colonne Prot., dont les cases sont cochées pour les sept événements visibles : Low Battery, Periodic test, Battery missing, RS485 fault, High temperature, Low temperature et Temp. sensor lost." src="./image65.webp" style="width:7.0in;height:in" />

9.  Cochez les cases si vous voulez que les utilisateurs reçoivent dans ***Protegus2*** des notifications sur les changements d’état des événements internes du transmetteur.

Une fois la configuration terminée, cliquez sur **Write [F5]** et débranchez le câble USB.

!!! note
    Pour en savoir plus sur les autres paramètres du ***FIRECOM*** dans ***TrikdisConfig***, voir le chapitre 6 « Description des fenêtres de TrikdisConfig ».

### Paramètres de connexion au centre de télésurveillance

**Dans la fenêtre System Options, onglet System general :**

<img alt="TrikdisConfig, fenêtre System Options, onglet System general. Le repère 1 met en évidence Object ID 0001. Le repère 2 met en évidence deux champs de code PIN de carte SIM, affichant tous deux 1234. Le repère 3 met en évidence deux champs APN, affichant tous deux internet." src="./image66.webp" style="width:7.0in;height:in" />

1.  Saisissez le numéro **Object ID** (numéro de compte) fourni par le centre de télésurveillance (4 caractères, 0-9, A-F. **N’utilisez pas les Object ID FFFE et FFFF**).

2.  Saisissez le code **SIM card PIN**.

3.  Modifiez l’**APN**. Vous trouverez l’**APN** sur le site de l’opérateur de la carte SIM. « **Internet** » est universel et fonctionne sur les réseaux de la plupart des opérateurs.

**Dans la fenêtre Reporting to CMS, onglet Settings :**

<img alt="Configuration du FIRECOM dans TrikdisConfig, fenêtre Reporting to CMS, onglet Settings. Le repère 4 met en évidence DHCP coché. Le repère 5 met en évidence le mode de transmission au centre de télésurveillance : Main type Ethernet (LAN), Backup type SIM et Backup type 2 Disabled." src="./image67.webp" style="width:7.0in;height:in" />

4.  Si un câble LAN est raccordé au transmetteur, cochez la case **DHCP** (mode d’enregistrement automatique) pour que le transmetteur ***FIRECOM*** lise automatiquement les paramètres du réseau (masque de sous-réseau, passerelle) et se voie attribuer une adresse IP.

5.  Les paramètres d’envoi des messages du transmetteur au centre de télésurveillance sont définis ici. Les types de connexion sont définis dans l’ordre. Si la connexion avec le type principal échoue, le transmetteur passe au suivant, et ainsi de suite. Si le type de connexion de secours a réussi à transmettre le message au centre de télésurveillance, le retour au type principal (**Return to Primary**) est tenté après un intervalle de temps défini.

**Dans la fenêtre Reporting to CMS, onglet Reporting :**

<img alt="TrikdisConfig, fenêtre Reporting to CMS, onglet Reporting. Les repères 6 à 10 mettent en évidence les champs du Primary channel : Communication type Disabled, Domain or IP vide, Port 0, Protocol TRK et Encryption Key 123456. Le repère 11 entoure le Backup channel avec les mêmes valeurs affichées. Le repère 12 entoure le Parallel channel : Communication type TCP/IP, Domain or IP vide, Port 0, Protocol TRK et Encryption Key 123456. Le Parallel backup channel affiche aussi TCP/IP, un Domain or IP vide, Port 0, Protocol TRK et Encryption Key 123456." src="./image68.webp" style="width:7.0in;height:in" />

6.  **Communication type** : choisissez un type de communication (TCP ou UDP).

7.  **Domain or IP** : saisissez le domaine ou l’adresse IP du récepteur.

8.  **Port** : saisissez le numéro de port réseau du récepteur.

9.  **Protocol** : choisissez le protocole de transmission des messages : **TRK** (vers les récepteurs TRIKDIS), **DC-09_2007** ou **DC-09_2012** (vers les récepteurs universels), **TL150** (vers les récepteurs SUR-GARD).

10.  **Encryption Key** : saisissez la clé de chiffrement du récepteur.

!!! note
    Si vous avez choisi **DC-09** comme protocole de transmission, saisissez en plus les numéros d’objet, de ligne et de récepteur dans le groupe de paramètres **Settings** de la fenêtre **Reporting to CMS**.

11. (Recommandé) Configurez les paramètres du **Backup channel**. 

12. Configurez le **Parallel channel** si les messages doivent être envoyés au second récepteur du centre de télésurveillance.

Une fois la configuration terminée, cliquez sur **Write [F5]** et débranchez le câble USB.

!!! note
    Pour en savoir plus sur les autres paramètres du ***FIRECOM*** dans ***TrikdisConfig***, voir le chapitre 6 « Description des fenêtres de TrikdisConfig ».

## Commande à distance

### Ajout du transmetteur à l’application Protegus2

Avec ***Protegus2***, les utilisateurs voient l’état du système et reçoivent des notifications sur les événements du système.

1.  Téléchargez et lancez l’application ***Protegus2***, ou utilisez la version navigateur [www.protegus.app](https://www.protegus.app) :

    <div style="margin: 20px 0; text-align: center;">

    <a href="https://play.google.com/store/apps/details?id=lt.apps.protegus2" target="_blank" style="display: inline-block; margin-right: 10px;"> <img src="./protegus-android.webp" alt="Disponible sur Google Play" style="height:50px;"> </a> <a href="https://www.protegus.app" target="_blank" style="display: inline-block; margin-right: 10px;"> <img src="./protegus-web.webp" alt="Ouvrir l’application web" style="height:50px;"> </a> <a href="https://apps.apple.com/us/app/protegus-2/id1555450252" target="_blank" style="display: inline-block;"> <img src="./protegus-ios.webp" alt="Télécharger dans l’App Store" style="height:50px;"> </a>

    </div>

2.  Créez un nouveau compte ou connectez-vous avec votre nom d’utilisateur et votre mot de passe.

!!! warning "Important"
    Pour ajouter le système à ***Protegus2***, le transmetteur ***FIRECOM*** doit :

    1.  avoir une carte SIM insérée et activée, avec le code PIN saisi ou désactivé ;

    2.  avoir le service ***Protegus2*** activé. Voir 6.4 « Fenêtre Users & Reporting » ;

    3.  être sous tension (le voyant « **STA** » doit clignoter en vert) ;

    4.  être connecté à un réseau (le voyant « **SIM** » doit être vert fixe et clignoter en jaune ; et/ou le voyant « **ETH** » est vert lorsque le transmetteur est connecté au réseau LAN).

3.  Touchez **Ajouter un système** (Add new system) et saisissez le numéro **ID/IMEI unique** (Unique ID/IMEI) du ***FIRECOM***. Ce numéro figure sur l’appareil et sur l’étiquette de l’emballage. Après avoir saisi l’ID unique, touchez **Suivant** (Next).

<img alt="Capture annotée de l’écran « Scan QR code » de l’application Protegus2 : un repère désigne le champ Unique ID/IMEI et explique où trouver le code IMEI, et un cadre rouge met en évidence l’emplacement du code QR sur un exemple d’étiquette de produit." src="./image72.webp" style="width:3.5in;height:in" />

### Configuration et commande par SMS

**1.  Modifier le mot de passe administrateur**

Pour plus de sécurité, modifiez le mot de passe administrateur SMS par défaut. Envoyez un SMS au format suivant :

​	**PSW 123456 xxxxxx**

**123456**	Mot de passe administrateur par défaut

**xxxxxx**	Nouveau mot de passe administrateur à 6 caractères

**2.  Autoriser d’autres utilisateurs à commander**

Seuls les numéros de téléphone de la liste des utilisateurs peuvent commander le système par SMS ou par appel téléphonique. Depuis un téléphone administrateur, envoyez des SMS contenant les numéros de téléphone et les noms des autres personnes pour les autoriser à commander le système :

​	**SETN xxxxxx PHONEx=+PHONENR#NAME#EMAIL**

**xxxxxx**		Mot de passe administrateur à 6 caractères

**x**			Numéro de l’utilisateur dans la liste. (Si vous saisissez 1 comme numéro d’utilisateur, vous transférez vos droits d’administrateur à l’autre utilisateur.)

**PHONENR**	Numéro de téléphone de l’utilisateur

**NAME**		Nom de l’utilisateur

**EMAIL**		Adresse e-mail de l’utilisateur



**Liste des commandes SMS**

| Commande | Données | Description |
|----|----|----|
| INFO |  | Demande des informations sur le transmetteur. La réponse contient le nom de l’objet, l’état de la partition, le numéro IMEI, le niveau du signal cellulaire, la version du firmware et le numéro de série. Ex. : **INFO 123456** |
| RESET |  | Redémarre l’appareil. Ex. : **RESET 123456** |
| OUTPUTx | ON | Active une sortie, « x » est le numéro de la sortie. Ex. : **OUTPUT1 123456 ON** |
|  | OFF | Désactive une sortie, « x » est le numéro de la sortie. Ex. : **OUTPUT1 123456 OFF** |
|  | PULSE=ttt | Active une sortie pendant quelques secondes - « x » est le numéro de la sortie OUT et « ttt » un nombre à trois chiffres qui indique la durée de l’impulsion en secondes.  Ex. : **OUTPUT1 123456 PULSE=002** |
| PSW | Nouveau mot de passe | Modifie le mot de passe. Ex. : **PSW 123456 654123** |
| TIME | YYYY/MM/DD,12:00:00 | Règle la date et l’heure. Ex. : **TIME 123456 2026/05/09,10:02:00** |
| TXTA | Nom de l’objet | Définit le nom de l’objet. Ex. : **TXTA 123456 House** |
| RDR | PhoneNR#SMStext | Transfère les SMS vers le numéro indiqué. Le numéro de téléphone doit commencer par le signe « + » et l’indicatif international du pays. Ex. : **RDR 123456 +37061234567#forwarded text** |
| ASKI |  | Demande un SMS sur l’état des entrées IN. Ex. : **ASKI 123456** |
| ASKO |  | Demande un SMS sur l’état des sorties OUT. Ex. : **ASKO 123456** |
| ASKT |  | Envoie un SMS avec les valeurs de tous les capteurs de température.  Ex. : **ASKT 123456** |
| FRS |  | Réinitialise la sortie du détecteur d’incendie, si la fonction « Fire sensor reset » est affectée à la sortie OUT. Ex. : **FRS 123456** |
| SETN | PhoneX=PhoneNR#Name#email | Ajoute un numéro de téléphone, un nom d’utilisateur et une adresse e-mail et les affecte à l’utilisateur « x ». « x » est la ligne du numéro de téléphone dans la liste. Le numéro de téléphone doit commencer par le symbole « + » et l’indicatif international du pays. Le numéro de téléphone et le nom d’utilisateur doivent être séparés par le symbole « # ».  Ex. : **SETN 123456 PHONE5=+37061234567#JOHN#jonas@trikdis.lt** |
|  | PhoneX=DEL | Supprime du système le numéro de téléphone et le nom de l’utilisateur.  Ex. : **SETN 123456 PHONE5=DEL** |
| UUSD | \*Uusd code# | Envoie un code UUSD à l’opérateur. Ex. : **UUSD 123456 \*245#** |
| CONNECT | Protegus=ON | Se connecte au service cloud Protegus. Ex. : **CONNECT 123456 PROTEGUS=ON** |
|  | Protegus=OFF | Se déconnecte du service cloud Protegus.  Ex. : **CONNECT 123456 PROTEGUS=OFF** |
|  | Code=123456 | Code du service cloud Protegus. Ex. : **CONNECT 123456 CODE=123456** |
|  | IP=0.0.0.0:8000 | Définit l’adresse IP TCP et le port du canal de connexion au serveur principal.  Ex. : **CONNECT 123456 IP=0.0.0.0:8000** |
|  | IP=0 | Désactive le canal principal. Ex. : **CONNECT 123456 IP=0** |
|  | ENC=123456 | Clé de chiffrement TRK. Ex. : **CONNECT 123456 ENC=123456** |
|  | APN=Internet | Nom de l’APN. Ex. : **CONNECT 123456 APN=INTERNET** |
|  | USER=user | Utilisateur de l’APN. Ex. : **CONNECT 123456 USER=User** |
|  | PSW=password | Mot de passe de l’APN. Ex. : **CONNECT 123456 PSW=Password** |

### Commande des sorties PGM par appel téléphonique

Pour commander une sortie PGM à distance :

- L’utilisateur doit être autorisé à commander les sorties OUT et la sortie OUT doit avoir le type « Remote control » (à définir avec ***TrikdisConfig***).

- Appelez le numéro de la carte SIM du ***FIRECOM***. Le ***FIRECOM*** décroche et vous pouvez composer les commandes avec le clavier du téléphone (voir le tableau).

**Liste des commandes au clavier du téléphone mobile**

| Touches du clavier | Fonction | Description |
|----|----|----|
| [n° de sortie]*[n° d’état]# | Commande de la sortie OUT sélectionnée | Commande la sortie PGM indiquée. État : |
|  |  | [**0**] – sortie désactivée ; |
|  |  | [**1**] – sortie activée ; |
|                         |  | [**2**] – désactivée pendant la durée d’impulsion ; |
|  |  | [**3**] – activée pendant la durée d’impulsion ; (la durée d’impulsion est définie dans le logiciel ***TrikdisConfig***, tableau « PGM ») ; |
|  |  | [*****] – ce symbole marque la fin de la commande. |
|  |  | Ex. (activer la sortie 1) : **1*1#** |
|  |  | Ex. (désactiver la sortie 1) : **1*0#** |
|  |  | Ex. (activer la sortie 2 pendant la durée d’impulsion « Pulse time » définie dans le tableau « PGM » de ***TrikdisConfig***) : **2\*3#** |
| # | Ressaisir la commande | Si vous avez fait une erreur en saisissant la commande, appuyez sur « # » sur le clavier du téléphone et saisissez de nouveau la commande. |

## Description des fenêtres de *TrikdisConfig*

### Description de la barre d’état de TrikdisConfig

Une fois le ***FIRECOM*** raccordé, ***TrikdisConfig*** affiche dans sa barre d’état les informations sur l’appareil connecté.

<img alt="Barre d’état de TrikdisConfig pour FC_E170 : les champs IMEI/Unique ID et SN sont affichés, Status est Ready, BL est 1.02, FW est 1.07, State est USB et Role est Administrator." src="./image73.webp" style="width:7.0in;height:in" />

| Nom            | Description                                         |
| -------------- | --------------------------------------------------- |
| IMEI/​Unique ID | Numéro IMEI de l’appareil                           |
| Status         | État de fonctionnement                              |
| Device         | Type d’appareil (doit afficher **FC_xxxx**)         |
| SN             | Numéro de série de l’appareil                       |
| BL             | Version du bootloader                               |
| FW             | Version du firmware de l’appareil                   |
| HW             | Version matérielle de l’appareil                    |
| State          | Mode de connexion au logiciel (USB ou à distance)   |
| Role           | Niveau d’accès (affiché une fois le code d’accès validé) |

Après un clic sur le bouton **Read [F4]**, le logiciel lit et affiche les paramètres actuellement enregistrés dans le ***FIRECOM***. Avec ***TrikdisConfig***, définissez les paramètres nécessaires d’après les descriptions des fenêtres du logiciel ci-dessous.

### Fenêtre « System Options »

<img alt="TrikdisConfig FC_E170, System Options  System general. Les paramètres généraux affichent Object ID 0001, Object name Fire communicator, Test period coché à 1 jour et 0 h, Start test at coché pour 13:30, Clear Events after reset coché, Text language English, suspension de la transmission après 10 mêmes événements en 10 s, reprise de la transmission après 1 min, Call 2 fois, EOL Type 10k+10k+5k6 et Communication path test 1 jour. Les paramètres SIM affichent le PIN 1234 et l’APN internet dans les deux colonnes. Les paramètres d’heure affichent l’heure du module 2026/06/05 09:39:03, le fuseau horaire +2 h 0 min, Time set GSM modem, l’heure d’été cochée et un délai de défaut d’alimentation de 300 s." src="./image74.webp" style="width:7.0in;height:in" />

**Onglet « System general »** **Groupe de paramètres « General »**

- **Object ID** : si les événements doivent être envoyés au centre de télésurveillance, saisissez l’Object ID (nombre hexadécimal à 4 caractères, 0-9, A-F. **N’utilisez pas les Object ID FFFE et FFFF**) fourni par le centre de télésurveillance.

- **Object name** : nom donné à l’objet, utilisé dans les SMS envoyés à l’utilisateur.

- **Test period** : lorsque la case est cochée, des messages « **Test** » sont envoyés à chaque période définie.

- **Start test at** : cochez la case et indiquez l’heure à laquelle les rapports de test doivent être envoyés.

- **Clear Events after reset** : tous les messages d’événements non envoyés sont supprimés lors d’un redémarrage.

- **Text language** : choisissez la langue voulue ; les caractères spécifiques de cette langue sont utilisés dans les SMS.

- Vous pouvez **suspendre la transmission des événements** (**Suspend event reporting when …**) lorsqu’un certain nombre des **mêmes événements en … s** (**same events per … s**) se produisent.

- **Restore event reporting after …** : définissez le délai après lequel la suspension de la transmission des événements est annulée. Ce délai peut aller de 0 à 999 minutes.

- **Call** : lorsqu’un événement se produit, le ***FIRECOM*** appelle le ou les utilisateurs autant de fois que défini. Si l’appel est refusé ou décroché, le ***FIRECOM*** cesse d’appeler. La durée d’un appel est de 20 secondes.

- **EOL Type** : indiquez les valeurs nominales des résistances raccordées aux détecteurs (EOL – End Of Line, fin de ligne. **RT + R1 + R2**. Résistance **RT** : autoprotection ; résistance **R1** : détecteur n° 1 ; résistance **R2** : détecteur n° 2).

- **Communication path test** : indiquez l’intervalle de temps après lequel le transmetteur vérifie les canaux de communication de secours en envoyant des messages au centre de télésurveillance. Après l’envoi des messages sur les canaux de communication de secours, le transmetteur revient au canal de communication principal.

**Groupe de paramètres « SIM »**

- Saisissez le code **SIM card PIN**. 

- **APN** : nom du point d’accès Internet mobile du fournisseur de services réseau. Vous devez saisir l’**APN** si les messages d’événements doivent être envoyés à l’application ***Protegus2*** ou au centre de télésurveillance par GPRS.

- Si le fournisseur de services du réseau GPRS l’exige, saisissez le nom d’utilisateur et le mot de passe de l’**APN** dans les champs **Login** et **Password**.

- **Locked ICCID** : saisissez le numéro ICCID de la carte SIM si vous voulez que le transmetteur ne fonctionne qu’avec cette carte SIM.

- **Preferred operator** : après la saisie du code de l’opérateur de réseau mobile, le transmetteur ne se connecte qu’au réseau de l’opérateur choisi. Le code de l’opérateur mobile se compose des codes MCC et MNC.

**Groupe de paramètres « Time settings »**

Vous pouvez régler l’heure en cliquant sur le bouton « **Set PC time** ». Si « **Disabled** » est choisi dans le champ « **Time set** », l’heure de l’ordinateur est appliquée au transmetteur. Si un modem ou un serveur est choisi dans le champ « **Time set** », le transmetteur synchronise son heure sur ce modem ou ce serveur.

- **Time zone (hours)** : indiquez le fuseau horaire de votre pays. Par exemple, si le transmetteur est installé en Lituanie, saisissez **+2**.

- **Time set** : indiquez le serveur avec lequel synchroniser l’horloge interne du ***FIRECOM***. La synchronisation a lieu après la mise sous tension du transmetteur.

- **Daylight saving time** : si vous cochez la case, l’horloge interne du transmetteur passe automatiquement à l’heure d’été ou à l’heure d’hiver.

- **Power failure delay** : en cas de défaut de l’alimentation principale, une notification de défaut d’alimentation est envoyée après le délai indiqué. Lorsque la tension d’alimentation est rétablie, une notification de rétablissement de la tension d’alimentation est envoyée après le délai indiqué.

**Onglet « Groups »**

<img alt="TrikdisConfig FC_E170, System Options  Groups : le tableau des groupes affiche l’ID 1 avec le nom de groupe Group 1." src="./image75.webp" style="width:7.0in;height:in" />

Les zones peuvent être affectées à des groupes. Le nom de chaque groupe peut être modifié. Les noms de **groupes** sont visibles dans ***Protegus2***.

**Onglet « Access »**

<img alt="TrikdisConfig FC_E170, System Options  Access. Les codes d’accès affichés sont Administrator Code 123456, SMS password 123456 et Installer Code 654321. Les droits de l’installateur sur Object ID et SIM card sont cochés. Area Settings et les droits des menus visibles Users & Reporting, Modules, Zones, PGM, Reporting to CMS et System events sont réglés sur Editable." src="./image76.webp" style="width:7.0in;height:in" />

**Groupe de paramètres « Access codes »**

- **Administrator Code** : donne un accès complet aux fonctions de configuration (code par défaut : 123456).

- **SMS password** : mot de passe de commande et de programmation à distance par SMS (code par défaut : 123456).

- **Installer Code** : donne un accès limité à la modification de la configuration du transmetteur (code par défaut : 654321).

!!! note
    Si le code administrateur par défaut (123456) est défini, après un appui sur **Read [F4]** le logiciel affiche immédiatement les paramètres de fonctionnement actuels de l’appareil, sans demander le code. 

**Groupe de paramètres « Installer permissions »**

L’administrateur peut définir les paramètres que l’installateur peut modifier.

### Fenêtre « Reporting to CMS »

**Onglet « Reporting »**

<img alt="TrikdisConfig FC_E170, Reporting to CMS  Reporting. Le Primary channel et le Backup channel ont le Communication type Disabled ; le Parallel channel et le Parallel backup channel ont le Communication type TCP/IP. Les quatre canaux affichent Port 0, Protocol TRK et Encryption Key 123456. Les champs Domain or IP sont vides." src="./image77.webp" style="width:7.0in;height:in" />

Le transmetteur envoie les messages au centre de télésurveillance par Internet (IP).

Vous pouvez affecter un canal de secours au canal principal. Il est utilisé lorsque la connexion par le canal principal est perdue.

Les messages envoyés au centre de télésurveillance sont chiffrés et protégés par mot de passe. Pour recevoir les messages et les transmettre au logiciel de télésurveillance, un récepteur TRIKDIS est nécessaire :

- Pour les messages IP : programme de réception IPcom Windows/Linux, récepteur matériel IP/SMS RL14 ou récepteur multicanal RM14.

**Groupe de paramètres « Primary channel » (« Parallel channel »)**

- **Communication type** : choisissez le mode de connexion au récepteur du centre de télésurveillance.

- **Domain or IP** : saisissez le domaine ou l’adresse IP du récepteur.

- **Port** : saisissez le numéro de port réseau du récepteur.

- **Protocol** : choisissez le codage dans lequel les événements doivent être envoyés : **TRK** (vers les récepteurs TRIKDIS), **DC-09_2007** ou **DC-09_2012** (vers les récepteurs universels. En sélectionnant le protocole SIA DC, vous pouvez choisir le format de message SIA-DCS), **TL150** (vers les récepteurs SUR-GARD).

- **Encryption Key** : clé de chiffrement des messages à 6 chiffres. La clé de chiffrement du transmetteur doit être identique à celle du récepteur.

Si des paramètres sont définis pour le canal parallèle, les rapports sont envoyés simultanément par les deux canaux. Les deux canaux ne peuvent pas être configurés pour le même récepteur.

**Groupe de paramètres « Backup channel » (« Parallel backup channel »)**

Activez le mode canal de secours pour permettre l’envoi des messages par le canal de secours en cas de perte de connexion. Configurez le canal de secours avec les mêmes paramètres que ceux décrits ci-dessus.

**Onglet « Settings »**

<img alt="TrikdisConfig FC_E170, Reporting to CMS  Settings : Return to Primary after 5 min, IP Ping period activée à 60 s, Backup reporting after 3 tentatives, DNS1 8.8.8.8 et DNS2 1.1.1.1. DHCP est coché ; CMS et Protegus utilisent Ethernet (LAN) comme Main type, SIM comme Backup type et Disabled comme Backup type 2." src="./image78.webp" style="width:7.0in;height:in" />

**Groupe de paramètres « Settings »**

- **Return to Primary after** : délai après lequel le ***FIRECOM*** tente de rétablir la connexion avec le **Primary channel**.
- **IP PING period** : période d’envoi des signaux PING internes servant à vérifier la connexion. Ces messages ne sont envoyés que par le canal IP. Le récepteur ne transmet pas ces signaux au logiciel de télésurveillance, afin de ne pas le surcharger. Le logiciel de télésurveillance n’est averti que si le récepteur ne reçoit pas de message PING de l’appareil pendant un délai prédéfini.

Par défaut, le récepteur envoie un message « **Connexion perdue** » au logiciel de télésurveillance après un délai trois fois plus long que la période d’envoi des PING du transmetteur. Par exemple, si la période IP PING est de 3 minutes, le récepteur envoie un message de perte de connexion s’il ne reçoit pas de PING pendant 9 minutes.

Les messages PING maintiennent aussi une session de connexion active entre l’appareil et le récepteur. Une session active est nécessaire pour configurer et commander le transmetteur à distance. Nous recommandons de régler la période PING sur 5 minutes au maximum.

- **Backup reporting after** : indiquez le nombre de tentatives d’envoi infructueuses d’un message par le **Primary channel**. Si l’envoi échoue après ce nombre de tentatives, l’appareil transmet par le **Backup channel**.

- **DNS1, DNS2** : serveur DNS (Domain Name System) qui détermine l’adresse IP d’un domaine. Il est utilisé lorsqu’un domaine est indiqué dans le champ **Domain or IP** du canal de connexion (à la place d’une adresse IP). Réglage par défaut : adresses des serveurs DNS de Google.

Les paramètres suivants ne s’affichent que si le protocole **DC-09_2007** ou **DC-09_2012** est choisi dans le champ **Protocol** du canal de connexion.

- **Object ID in SIA DC-09** : <u>saisissez le numéro d’objet. Si vous avez choisi le protocole DC-09, le numéro d’objet saisi dans ce champ est utilisé</u>. Vous pouvez saisir le nombre hexadécimal de 3 à 16 caractères fourni par le centre de télésurveillance.

- **SIA DC-09 receiver No.** : saisissez le numéro du récepteur.

- **SIA DC-09 line No.** : saisissez le numéro de ligne dans le récepteur.

- **Local time in SIA** : cochez la case pour que les messages envoyés au centre de télésurveillance indiquent l’heure réglée dans le module.

**Groupe de paramètres « Reporting mode »**

Ce groupe définit la façon dont le transmetteur communique avec les canaux du centre de télésurveillance et avec ***Protegus2***. Les types de connexion sont indiqués dans l’ordre. Si le transmetteur n’arrive pas à se connecter avec le type **Main type**, il bascule sur **Backup type**, et ainsi de suite. Si le type de connexion de secours a réussi à transmettre le message au centre de télésurveillance, le retour au type de connexion **Return to main** est tenté après l’intervalle de temps défini.

- **Main type** : sélectionnez un type de connexion (SIM, Ethernet (LAN)) avec le récepteur du centre de télésurveillance et avec ***Protegus2***.

- **Backup type** : sélectionnez un type de connexion (SIM, Ethernet (LAN)) avec le récepteur du centre de télésurveillance et avec ***Protegus2***.

- **Backup type 2** : sélectionnez un type de connexion (SIM, Ethernet (LAN)) avec le récepteur du centre de télésurveillance et avec ***Protegus2***.

- **Dual path for CMS** : le mode double chemin permet au CMS1 de fonctionner par le LAN et au CMS2 par la SIM. Ces deux canaux et chemins de communication fonctionnent en parallèle. 

- **Return to main (both channel)** : délai en minutes après lequel le ***FIRECOM*** tente de rétablir la connexion par le canal *principal*, s’il fonctionnait sur un canal de secours.

**Groupe de paramètres « LAN network parameters »**

- **DHCP mode** : mode d’enregistrement sur le réseau LAN (manuel ou automatique). Cochez la case : le transmetteur ***FIRECOM*** lit automatiquement les paramètres du réseau (masque de sous-réseau, passerelle) et se voit attribuer une adresse IP automatiquement (mode d’enregistrement automatique).

- **Static IP** : adresse IP statique pour le mode d’enregistrement manuel.

- **Subnet mask** : masque de sous-réseau pour le mode d’enregistrement manuel.

- **Default gateway** : passerelle pour le mode d’enregistrement manuel.

- **LAN Trouble indication** : cochez la case pour que le voyant du transmetteur s’allume en cas de défaut de la liaison de communication LAN.

**Groupe de paramètres « SIM parameters »**

- **Disable indication of the absence of a SIM card** : lorsque la case est cochée, le transmetteur ***FIRECOM*** n’indique pas l’absence de carte SIM.

- **Use dial and SMS when working over internet module** : cocher cette case permet de commander le transmetteur par appels téléphoniques et par SMS. Si la case n’est pas cochée et qu’un réseau LAN est disponible, les SMS et les appels téléphoniques ne sont pas utilisés. Si la case n’est pas cochée et qu’il n’y a pas de réseau LAN, le ***FIRECOM*** peut quand même être commandé par appels téléphoniques et SMS. Le ***FIRECOM*** envoie des SMS à l’utilisateur.

- **Disable the use of SIM card mobile data** : cocher cette case désactive l’utilisation des données mobiles de la carte SIM. Les données ne sont envoyées que par le LAN. Si le réseau LAN est temporairement indisponible, le ***FIRECOM*** conserve les données en mémoire. Lorsque le réseau LAN est rétabli, le ***FIRECOM*** envoie les données par le LAN.

### Fenêtre « Users & Reporting »

**Onglet « Users »**

<img alt="TrikdisConfig FC_E170, Users & Reporting  Users : le tableau Users & Reporting to User affiche un utilisateur configuré en ligne 1A avec les champs Name, Tel number et Email. Les cases PGM, ACK et FWD de cette ligne sont cochées ; les lignes visibles suivantes sont vides." src="./image79.webp" style="width:7.0in;height:in" />

**Groupe de paramètres « Users & Reporting to User »**

- **ID** : numéro de l’utilisateur dans la liste.

- **Name** : nom de l’utilisateur. Ces noms sont utilisés dans les SMS d’événements et dans l’application.

- **Tel number** : numéro de téléphone de l’utilisateur qui reçoit les SMS. Les numéros doivent commencer par l’indicatif international du pays. Les 8 premiers numéros de téléphone reçoivent les rapports par messages et par appels téléphoniques.

- **E-mail** : saisissez l’adresse e-mail de l’utilisateur pour qu’il soit invité dans ***Protegus2*** à commander le système.

- **PGM** : si la case est cochée, l’utilisateur peut commander les sorties à distance (appels, SMS).

- **ACK** : si la case est cochée, le ***FIRECOM*** envoie à l’utilisateur des SMS avec le texte **SMS answer text** après chaque commande SMS reçue.

- **FWD** : si la case est cochée, les SMS reçus de numéros qui ne sont pas des utilisateurs du système sont transférés à l’utilisateur (par exemple le solde du compte de la carte SIM, des messages promotionnels aléatoires, etc.).

**Onglet « Protegus »**

<img alt="TrikdisConfig FC_E170, Users & Reporting  Protegus : dans Cloud application, Enable cloud service et Parallel reporting sont cochées, et Cloud Access Code affiche 123456." src="./image80.webp" style="width:7.0in;height:in" />

**Groupe de paramètres « Cloud application »**

- **Enable cloud service** : activez le service ***Protegus*** 2 pour que le ***FIRECOM*** puisse échanger des données avec l’application ***Protegus2*** et que l’appareil puisse être configuré à distance avec ***TrikdisConfig***.

- **Parallel reporting** : activez l’envoi parallèle des messages par le **Primary channel** et vers ***Protegus2***.

- **Cloud access code** : code à 6 chiffres de connexion à ***Protegus2*** (code par défaut : 123456).

**Onglet « SMS answer texts »**

<img alt="TrikdisConfig FC_E170, Users & Reporting  SMS answer texts : les colonnes Answer et SMS text affichent Command done, Wrong password, Wrong data et Wrong command avec les textes correspondants ; Zone alarm utilise Alarm!!, Zone restore utilise Alarm restored, Output ON utilise OUT ON et Output OFF utilise OUT OFF." src="./image81.webp" style="width:7.0in;height:in" />

**Groupe de paramètres « SMS answer texts »**

Le texte des réponses aux commandes envoyées par SMS peut être personnalisé dans la colonne **SMS text**. On y trouve aussi les textes des SMS utilisés lors de l’activation des entrées ou des sorties.

### Fenêtre « Modules »

**Onglet « RS485 modules »**

<img alt="TrikdisConfig FC_E170, Modules  RS485 modules : la liste déroulante Module propose Not available, iO-8 expander, iO-MO expander, iO-LORA expander, iO8-LORA expander, PB-LORA Panic button et REL-LORA expander. Le tableau comporte les colonnes ID, Module, Serial No., Name et Firmware version." src="./image82.webp" style="width:7.0in;height:in" />

**Groupe de paramètres « RS485 modules »**

- **ID** : numéro du module dans la liste.

- **Module** : choisissez dans la liste le module utilisé (modules ***iO-8***, ***iO-MO***, ***iO-LORA***, ***iO8-LORA***, ***PB-LORA***, ***REL-LORA***).

- **Serial No**. : nombre obligatoire à 6 chiffres, indiqué sur le boîtier du module et sur son emballage.

- **Name** : vous pouvez donner un nom au module.

- **Firmware version** : la version du firmware s’affiche lorsque le ***FIRECOM*** détecte le module raccordé.

<img alt="TrikdisConfig FC_E170, Modules  RS485 modules : la liste déroulante Interface type de l’interface RS485 2 propose Disabled, ESPA 4.4.4, NSC solution, INIM smartline, C-TEC Cast ZFP et Polon-Alfa 3000." src="./image83.webp" style="width:7.0in;height:in" />

**Groupe de paramètres « RS485 2 modules »**

Des centrales incendie (avec le protocole **ESPA4.4.4**, **NSC solution**, **INIM smartline**, **C-TEC Cast ZFP**, **Polon-Alfa 3000**) peuvent être raccordées au bus RS485 2 du transmetteur ***FIRECOM***. Le schéma de raccordement de la centrale incendie et les paramètres sont indiqués aux paragraphes 3.5 à 3.9.

### Fenêtre « Zones »

**Onglet « Zones settings »**

<img alt="TrikdisConfig FC_E170, Zones  Zones settings : les zones 1 à 5 visibles utilisent les entrées FC 1 I/O à FC 5 I/O, Group 1, Type EOL et Delay 800. Leurs cases CMS et Prot. sont cochées." src="./image84.webp" style="width:7.0in;height:in" />

- **Zone No** : numéro de la zone dans la liste.

- **Name** : la zone peut recevoir un nom, utilisé dans les SMS et dans l’application.

- **Input** : choisissez l’entrée IN du ***FIRECOM*** ou d’un module d’extension à affecter à une zone.

- **Group** : affectation d’une zone à un groupe.

- **Type** : choisissez dans la liste le type de circuit raccordé à l’entrée IN de la zone : **NC** – normalement fermé ; **NO** – normalement ouvert ; **EOL** – avec résistance de fin de ligne ; **EOL_T** – avec résistance de fin de ligne et surveillance de l’autoprotection ; **ATZ** – circuit normalement fermé à deux zones avec résistances de fin de ligne, sans surveillance de l’autoprotection (pour utiliser ce type, choisissez la seconde zone ATZ dans la liste des entrées) ; **ATZ_T** – circuit normalement fermé à deux zones avec résistances de fin de ligne, avec surveillance de l’autoprotection (pour utiliser ce type, choisissez la seconde zone ATZ dans la liste des entrées).

- **CMS** : si la case est cochée, les messages sur les événements de la zone sont envoyés au centre de télésurveillance.

- **Prot**. : si la case est cochée, les notifications sur les événements de la zone sont envoyées à l’application ***Protegus2***.

- **Delay** : temps de réaction de la zone d’entrée IN, en millisecondes.

**Onglet « SMS & Call reporting »**

<img alt="TrikdisConfig FC_E170, Zones  SMS & Call reporting : le tableau User 1 comporte des colonnes SMS et Call pour les événements et les rétablissements de zone. Les cases visibles de Zone 1 Event, Zone 1 Restore et Zone 2 Event sont vides." src="./image85.webp" style="width:7.0in;height:in" />

**Cette fenêtre ne s’affiche que si au moins un numéro de téléphone d’utilisateur a été ajouté dans la fenêtre « Users & Reporting ».**

- **Zn** : numéro de la zone avec un mot d’identification de l’événement. Il peut s’agir de « **Event** » ou de « **Restore** ».

- **User SMS/Call** : choisissez comment informer les utilisateurs de chaque événement de zone : par SMS et/ou par appel.

**Onglet « Zone’s codes »**

<img alt="TrikdisConfig FC_E170, Zones  Zone's codes : la transmission des alarmes de la zone 1 est activée avec E/R E, CID 110, SIA TA, Group 1, Zone 001 ; la transmission de son rétablissement est activée avec E/R R, CID 110, SIA TR, Group 1, Zone 001. Les zones 2 à 5 visibles utilisent SIA FA pour les alarmes et FH pour les rétablissements." src="./image86.webp" style="width:7.0in;height:in" />

Lorsque la zone est déclenchée, le transmetteur envoie un message d’événement. L’entrée se voit affecter un code Contact ID (SIA), qui est envoyé au centre de télésurveillance et à ***Protegus2***.

- **Enable** : champs d’événements cochés pour lesquels des messages sont envoyés au centre de télésurveillance et à ***Protegus2***.

- **E/R** : choisissez le type d’événement envoyé lorsque l’entrée est déclenchée : « **Event** » (E) ou « **Restore** » (R).

- **CID** : saisissez le code de l’événement ou laissez la valeur par défaut.

- **SIA** : codes SIA des événements.

- **Group** : saisissez le numéro de groupe qui est envoyé lorsqu’un événement se produit.

- **Zone** : saisissez le numéro de zone qui est envoyé lorsqu’un événement se produit.

### Fenêtre « PGM »

**Onglet « Outputs »**

<img alt="TrikdisConfig FC_E170, PGM  Outputs : PGM 1, 2 et 3 correspondent à RELAY 1, 2 et 3 ; PGM 4 affiche Disable. Les quatre lignes visibles ont l’Output definition Remote Control et un Pulse Time de 20 s ; leurs cases CMS et Prot. sont vides." src="./image87.webp" style="width:7.0in;height:in" />

- **PGM No** : numéro de la sortie PGM dans la liste.

- **Name** : saisissez le nom de la sortie PGM.

- **PGM output** : affectez des sorties OUT du ***FIRECOM*** ou d’un appareil externe à une sortie PGM.

- **Output definition** : sélectionnez le mode de fonctionnement d’une sortie OUT.

- **Pulse time, s** : définissez la durée d’activation voulue de la sortie OUT, de 0 à 9999 secondes.

- **CMS** : si la case est cochée, les messages sur les événements choisis sont envoyés au centre de télésurveillance.

- **Prot**. : si la case est cochée, les notifications sur les événements de la sortie sont envoyées à l’application ***Protegus2***.

**Onglet « Set Action »**

<img alt="TrikdisConfig, fenêtre PGM, onglet Set Action. Les lignes visibles ont Enable décoché, PGM No. réglé sur N/A, Action réglée sur PGM OFF, Pulse Time réglé sur 0 s, Factor réglé sur SMS received, Factor No. et Start when réglés sur N/A, et Set value affichant SMS text." src="./image88.webp" style="width:7.0in;height:in" />

- **ID** : numéro de la sortie dans la liste.

- **Enable** : active l’algorithme de fonctionnement de la sortie PGM.

- **PGM No.** : sélectionnez la sortie PGM OUT à commander après l’événement décrit dans les colonnes **Factor**, **Factor No.**, **Start when** et **Set value**.

- **Action** :

- **PGM OFF** : état de la sortie OUT : « **Off** ».

- **PGM ON** : état de la sortie OUT : « **On** ».

- **Pulse OFF** : état initial de la sortie OUT : « **On** ». Après la commande, la sortie OUT passe à « **Off** » pendant la durée **Pulse time**, puis revient automatiquement à l’état initial « **On** ».

- **Pulse ON** : état initial de la sortie OUT : « **Off** ». Après la commande, la sortie OUT passe à « **On** » pendant la durée **Pulse time**, puis revient automatiquement à l’état initial « **Off** ».

- **Pulse time, s** : vous pouvez régler la durée d’impulsion de 0 à 9999 secondes.

- **Factor/Factor No.** : choisissez l’événement (Zone, SMS received, Zone tamper) qui active la sortie OUT.

- **Start when** : vous pouvez définir une condition supplémentaire d’activation de la sortie OUT selon l’événement **Factor**.

- **Set value** : selon la condition choisie dans la colonne **Factor**, une valeur (texte du SMS reçu) peut être indiquée. Si cette valeur est reconnue, l’action (choisie dans la colonne **Action**) est exécutée. Le texte du SMS peut être délimité avec des symboles **%**. Les symboles **%** servent à séparer, dans l’ensemble du SMS reçu, le mot-clé qui change l’état d’une sortie PGM.

**%…..%** : une partie du texte du SMS reçu doit correspondre au texte saisi entre les symboles % (par ex. **%hoUSe%**. Le texte du SMS doit contenir « **hoUSe** ». Exemple de SMS : **VacationhoUSe25864**).

**…..%** : le début du SMS reçu doit correspondre au texte saisi avant le symbole % (par ex. **hoUSe%**. Le SMS doit commencer par le texte « **hoUSe** ». Exemple de SMS : **hoUSeddss**).

**%…..** : la fin du SMS reçu doit correspondre au texte saisi après le symbole % (par ex. **%hoUSe**. Le SMS doit se terminer par le texte « **hoUSe** ». Exemple de SMS : **1144hoUSe**).

Le texte du SMS est sensible à la casse.

**Onglet « Scheduler »**

<img alt="TrikdisConfig, fenêtre PGM, onglet Scheduler. Le tableau des plannings comporte des champs Start time et Stop time, chacun avec des cases à cocher du lundi au dimanche ; les heures visibles sont 00:00 et les cases sont vides." src="./image89.webp" style="width:7.0in;height:in" />

- **ID** : numéro du planning dans la liste.

- **Enable** : active le planning.

- **Start time** : réglez l’heure d’activation de la sortie OUT (heure de début du planning).

- **Stop time** : réglez l’heure de désactivation de la sortie OUT (heure de fin du planning).

- **Mon – Sun** : vous pouvez cocher les jours de la semaine où la sortie OUT doit être activée/désactivée.

**Onglet « SMS & Call reporting »**

<img alt="TrikdisConfig, fenêtre PGM, onglet SMS & Call reporting. Le tableau liste les lignes Event et Restore de PGM 1, 2 et 3, avec des cases SMS et Call vides pour User 1." src="./image90.webp" style="width:7.0in;height:in" />

**Cet onglet ne s’affiche que s’il existe au moins un numéro de téléphone d’utilisateur dans la fenêtre « Users & Reporting »**. Ces paramètres ne peuvent être définis que pour les 8 premiers utilisateurs.

- **PGM** : numéro de la sortie OUT et type d’événement d’activation/désactivation (« **Event** » : activation de la sortie OUT ; « **Restore** » : désactivation de la sortie OUT).

- **User SMS/Call** : choisissez les utilisateurs à informer par SMS et/ou par appel lorsqu’une sortie OUT est activée/désactivée.

### Fenêtres « Sensors »

<img alt="Fenêtre Sensors de TrikdisConfig. Huit lignes de capteurs affichent Module type Disable, les noms de capteurs Sensor 1 à Sensor 8, Max 30, Min 2, High et Low cochés, et Delay 0 min. Le menu Sensor type propose Dallas 1-Wire et Humidity & Temperature (AM23xx series)." src="./image91.webp" style="width:7.0in;height:in" />

- **ID** : numéro du capteur de température dans la liste.

- **Module type** : choisissez un capteur de température à affecter à l’ID.

- **Serial No.** : numéro de série du capteur de température lu par le transmetteur.

- **Sensor name** : donnez un nom au capteur de température.

- **Max** : lorsque la température dépasse ce réglage, un rapport d’événement est généré. Pour qu’un message d’événement soit généré, la case **High** doit être cochée.

- **Min** : lorsque la température est inférieure à ce réglage, un rapport d’événement est généré. Pour qu’un message d’événement soit généré, la case **Low** doit être cochée.

- **Delay** : un événement est envoyé si la valeur mesurée (**Max** ou **Min**) par le capteur est dépassée pendant le délai défini. Le délai est saisi en minutes.

- **Sensor type** : choisissez le type du capteur de température raccordé (Dallas 1Wire : jusqu’à 8 capteurs de température de ce type peuvent être raccordés. Si des capteurs Dallas sont choisis, ils sont associés automatiquement ; Humidity & Temperature : un capteur de température et d’humidité AM2301 peut être raccordé. Si le capteur Humidity & Temperature est utilisé, il doit être affecté manuellement dans la colonne **Module type**).

### Fenêtre « System events »

**Onglet « Events »**

<img alt="TrikdisConfig, fenêtre System events, onglet Events. Le tableau liste Low Battery (CID 302), Periodic test (602), Battery missing (311), RS485 fault (333), High temperature (158), Low temperature (159) et Temp. sensor lost (380), avec Enable, CMS et Prot. cochés. Il affiche aussi les champs de texte SMS event et restore." src="./image92.webp" style="width:7.0in;height:in" />

- **ID** : numéro de l’événement dans la liste.

- **Event name** : nom de l’événement.

- **Enable** : active la reconnaissance de l’événement.

- **CMS** : les messages sur les événements choisis sont envoyés au centre de télésurveillance.

- **Prot**. : les notifications sur les événements choisis sont envoyées à l’application ***Protegus*** 2.

- **CID Code** : code Contact ID de l’événement.

- **SMS event text** : texte du SMS de l’événement.

- **SMS restore text** : texte du SMS de rétablissement de l’événement.

**Onglet « SMS & Call reporting »**

<img alt="TrikdisConfig, fenêtre System events, onglet SMS & Call reporting. Les textes SMS d’événements comprennent Battery low, Battery restore, Periodic test, Battery missing et Battery restore ; les cases SMS et Call de User 1 visibles sont vides." src="./image93.webp" style="width:7.0in;height:in" />

**Cet onglet ne s’affiche que s’il existe au moins un numéro de téléphone d’utilisateur dans la fenêtre « Users & Reporting »**

- **ID** : numéro et mot d’identification (**Event**, **Restore**) de l’événement.

- **Event SMS text** : texte utilisé dans les SMS d’événements.

- **User SMS/Call** : choisissez comment les utilisateurs sont informés de chaque événement : par SMS et/ou par appel téléphonique.

### Fenêtre « Events Log »

<img alt="Fenêtre Events Log de TrikdisConfig. Les boutons Read Log et Clear Log sont placés au-dessus d’un tableau avec les colonnes Event No., Time, CID et Event definition. La première entrée visible est Main power failure avec le CID 301:00:000." src="./image94.webp" style="width:7.0in;height:in" />

- Bouton **Read Log** : lit le journal des événements dans la mémoire de l’appareil.

- Bouton **Clear Log** : efface les entrées du journal des événements dans la mémoire de l’appareil.

- Le tableau contient les colonnes **Event No.**, **Time**, code **CID** et **Event definition**. Le journal des événements peut afficher jusqu’à 1 000 événements enregistrés dans la mémoire du ***FIRECOM***.

### Rétablissement des paramètres d’usine

Pour rétablir les paramètres d’usine du transmetteur, cliquez sur le bouton **Restore** de ***TrikdisConfig***.

<img alt="Zone Default settings de TrikdisConfig, avec le bouton Restore entouré en rouge. La barre d’état affiche Ready, State USB et Role Administrator." src="./image95.webp" style="width:7.0in;height:in" />

## Configuration des paramètres à distance

!!! warning "Important"
    La configuration à distance ne fonctionne que si le ***FIRECOM*** :

    1.  a une carte SIM insérée et activée, avec le code PIN saisi ou désactivé ;
    
    2.  a le service Protegus activé. Voir **6.4 « Fenêtre Users & Reporting »** ;
    
    3.  est sous tension (le voyant « **STA** » doit clignoter en vert) ;
    
    4.  est connecté à un réseau (le voyant « **SIM** » doit être vert fixe et clignoter en jaune ; et/ou le voyant « **ETH** » est vert lorsque le transmetteur est connecté au réseau LAN).
    
    Si le voyant « **SIM** » est jaune fixe ou si le voyant « **DAT** » est jaune fixe, l’appareil ne peut pas se connecter au réseau GSM et/ou à ***Protegus2***.

1.  Sur votre ordinateur, lancez le logiciel de configuration ***TrikdisConfig***.

2.  Dans la fenêtre **Remote access**, saisissez le numéro **Unique ID** du transmetteur. Ce numéro figure au dos de l’appareil et sur son emballage.

<img alt="Fenêtre de démarrage de TrikdisConfig, section Remote access. Le champ Unique ID, vide, et le bouton Configure sont entourés en rouge ; un champ System Name et un bouton Control se trouvent à côté." src="./image96.webp" style="width:7.0in;height:in" />

3.  (Facultatif) Saisissez le nom voulu pour le transmetteur dans le champ **System Name**.

4.  Cliquez sur **Configure**.

5.  Dans la fenêtre qui s’ouvre, cliquez sur **Read [F4]**. Si le code est demandé, saisissez le code administrateur ou installateur.

6.  Une fois les paramètres voulus définis, cliquez sur **Write [F5]**. Si vous avez terminé avec ***TrikdisConfig***, cliquez sur **Disconnect**.

## Test du fonctionnement du transmetteur

Une fois la configuration et l’installation terminées, effectuez un contrôle du système :

1.  Pour tester une entrée du transmetteur, activez-la. Vérifiez que les événements ont bien été reçus par le centre de télésurveillance et/ou par l’application ***Protegus2***.

2.  Pour tester les sorties du transmetteur, activez-les à distance et vérifiez leur fonctionnement. Vérifiez que les événements ont bien été reçus par le centre de télésurveillance et/ou par l’application ***Protegus2***.

3.  Effectuez un test d’alarme feu pour vérifier que le centre de télésurveillance reçoit correctement les événements.

## Mise à jour du firmware

!!! note
    Lorsque le transmetteur est connecté à TrikdisConfig, le logiciel propose automatiquement de mettre à jour le firmware si des mises à jour sont disponibles. Une connexion Internet est nécessaire pour cette fonction. Un antivirus, un pare-feu ou des paramètres d’accès Internet restrictifs peuvent bloquer la mise à jour automatique. Dans ce cas, vous devrez reconfigurer votre antivirus. Le firmware du transmetteur peut aussi être mis à jour ou changé manuellement. Tous les paramètres précédemment définis restent inchangés après une mise à jour. Si le firmware est installé manuellement, il est possible de passer à une version plus récente ou plus ancienne. Procédez comme suit :

1.  Lancez ***TrikdisConfig**.*

2.  Raccordez le transmetteur à l’ordinateur par un câble USB Type-C, ou connectez-vous au transmetteur à distance.

3.  Si une version plus récente du firmware existe, le logiciel propose automatiquement de l’installer.

4.  Ouvrez la fenêtre **Firmware** de ***TrikdisConfig***.

<img alt="Fenêtre Firmware de TrikdisConfig. Le champ Open firmware file est vide, le bouton Open firmware est disponible, Update (F12) est désactivé et la barre de progression affiche 0 %." src="./image97.webp" style="width:7.0in;height:in" />

5.  Cliquez sur le bouton **Open firmware** et choisissez le fichier de firmware voulu.

6.  Cliquez sur **Update [F12]**.

7.  Attendez la fin de la mise à jour.

## Exigences de sécurité

Le transmetteur doit être installé et entretenu par du personnel qualifié.

Avant l’installation, lisez attentivement ce manuel afin d’éviter des erreurs pouvant entraîner un dysfonctionnement, voire endommager l’équipement.

Coupez l’alimentation avant d’effectuer tout raccordement électrique.

Les changements, modifications ou réparations non autorisés par le fabricant entraînent la perte de vos droits au titre de la garantie.

<img alt="Symbole de la poubelle à roues barrée (DEEE), indiquant que l’appareil doit être éliminé séparément des déchets ménagers." src="./image2.webp" style="width:0.39375in;height:0.44513888888888886in" />Respectez la réglementation locale et ne jetez pas cet équipement ni ses composants avec les déchets ménagers.
