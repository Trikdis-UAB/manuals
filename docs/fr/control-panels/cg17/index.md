# Centrale d’alarme cellulaire CG17

<div style="text-align: center;">
  <img src="./image1.webp" alt="Photo de la centrale CG17 : boîtier mural blanc avec un connecteur d’antenne sur le dessus, quatre voyants NETWORK, DATA, POWER et TROUBLE, et deux rangées de bornes à vis vertes en bas, repérées par les désignations d’alimentation, de bus, d’entrées et de sorties." width="400">
</div>


## Description

La **CG17** est une centrale d’alarme multifonction avec transmetteur cellulaire intégré. Elle permet de regrouper 12 zones filaires et sans fil dans un système à 8 partitions.

**Avec la CG17, vous pouvez :**

- Installer un système d’alarme simple, qui peut être surveillé et commandé à distance.

- Commander à distance divers équipements (p. ex. chauffage, ventilation, portails automatiques).

- Surveiller une température, un niveau de carburant ou un niveau de tension continue.

- Informer les utilisateurs des événements.

- Transmettre les événements au récepteur d’une société de télésurveillance (CTS).

### Caractéristiques

Transmission des événements au récepteur du centre de télésurveillance :

- Transmission des événements aux récepteurs logiciels ou matériels TRIKDIS, qui fonctionnent avec n’importe quel logiciel de télésurveillance.

- Possibilité d’envoyer les messages d’événements à des récepteurs SIA DC-09.

- Supervision de la liaison par interrogation (polling) du récepteur IP toutes les 30 secondes (ou selon une période définie par l’utilisateur).

- Canal de secours, utilisé en cas de perte de la liaison avec le canal principal.

- Les événements peuvent être transmis au CTS par SMS. Les SMS sont envoyés même si la connexion de données cesse de fonctionner sur le réseau de l’opérateur mobile.

- Lorsque le service *Protegus* est activé, les événements sont d’abord transmis au CTS, puis seulement ensuite envoyés aux utilisateurs de l’application.

**Fonctionne avec l’application Protegus2 :**

- Notifications « push » et notifications sonores spéciales pour signaler les événements.

- Armement et désarmement du système à distance.

- Commande à distance des dispositifs raccordés (éclairage, portails, systèmes de ventilation, chauffage, arrosage, etc.).


- Surveillance de la température à distance (avec des modules d’extension iO, iO-WL ou iO-LORA).

- Droits différents pour l’administrateur, l’installateur et l’utilisateur.

- Les utilisateurs peuvent aussi être informés des événements par SMS et par appel téléphonique.

**Informe les utilisateurs des événements :**

- Appel de numéros de téléphone définis (jusqu’à 8 utilisateurs).

- Envoi de SMS pour signaler les événements.

- Notifications « push » et notifications sonores spéciales avec l’application Protegus2.

**Commande à distance du système et des sorties :**

- Avec l’application Protegus2.

- Avec un lecteur de clés électroniques (*iButton*).

- Avec un lecteur RFID et clavier (Wiegand 26/34).

- En appelant le numéro de téléphone du dispositif.

- Par SMS.

- Par un algorithme automatique « *si… alors* ». Par exemple, lorsqu’une entrée est activée ou que la température dépasse une limite donnée, une sortie est activée.

**Modules d’extension et accessoires pris en charge :**

- Modules d’extension filaires ou sans fil des séries iO et LORA, qui augmentent le nombre d’entrées (IN) et de sorties (OUT).

- Récepteur GPS (utile pour protéger des distributeurs de billets et des distributeurs automatiques).

- Sonde de niveau de carburant, pour protéger des réservoirs de carburant ou en surveiller le niveau.

- Alimentation de secours et charge d’une batterie 12 V.

**Entrées et sorties**

- 1 entrée, 2 sorties et 3 bornes E/S, configurables en entrées (IN) ou en sorties commandées (OUT).

- Un bus de données à un fil (*1-Wire*) pour raccorder des sondes de température (jusqu’à 8) et un lecteur de clés électroniques (*iButton*).
- Le nombre d’entrées (IN) ou de sorties (OUT) peut être porté à 12 avec des modules d’extension filaires ou sans fil de la série iO.

**Installation simple :**

- Paramètres par défaut pour une utilisation en centrale ou en transmetteur.

- Les paramètres peuvent être enregistrés dans un fichier, puis écrits rapidement dans d’autres dispositifs.

- Configuration par câble USB ou à distance avec le logiciel TrikdisConfig.

- Deux niveaux d’accès (comptes) : installateur et administrateur.

### Modèles concernés

Ce manuel s’applique aux modèles de CG17 suivants :

- CG17_12 : centrale CG17 avec modem 2G.

- CG17_14, CG17_1E, CG17_1S : centrale CG17 avec modem 4G.

### Caractéristiques techniques

| Paramètre | Description |
|-----------|-------------|
| Fréquences du modem GSM/GPRS | 850 / 900 / 1800 / 1900 MHz |
| Fréquences du modem 4G : Europe / Amérique latine | - Bandes LTE-FDD : B1/B3/B5/B7/B8/B20/B28 / - Bandes GSM : B2/B3/B5/B8 / - Bandes LTE-FDD : B2/B3/B4/B5/B7/B8/B28/B66 / - Bandes GSM : B2/B3/B5/B8 |
| Tension d’alimentation [AC / DC] | 16-24 V DC ou 16-18 V AC |
| Consommation | Jusqu’à 50 mA (veille) / jusqu’à 200 mA (brève, pendant l’envoi) |
| Source d’alimentation de secours [BAT] | Batterie au plomb 12 V |
| Courant de charge de la batterie | Jusqu’à 500 mA |
| Tension et courant d’alimentation des dispositifs externes [+12 V] | 12 V DC, jusqu’à 1 A |
| Bornes à double usage [IN/OUT] | 3, configurables en entrées de type NC, NO, EOL=10 kΩ, EOL_T ou en sorties de type collecteur ouvert (OC) avec un courant jusqu’à 100 mA |
| Nombre de partitions | 8 |
| Nombre de zones | 4 (extensible à 12 zones avec des modules d’extension) |
| Nombre de sorties PGM | 2 (5 si les bornes IO sont configurées en sorties. Extensible à 12 sorties avec des modules d’extension) |
| Longueur du bus de données « 1-Wire » [1 WIRE] | Jusqu’à 30 m |
| Sondes de température compatibles | Maxim®/Dallas® DS18S20, DS18B20 |
| Nombre maximal de sondes de température sur le bus de données « 1-Wire » | 8 |
| Clés électroniques (iButton) compatibles [1 WIRE] | Maxim®/Dallas® DS1990A |
| Nombre maximal de clés électroniques (iButton) | 12 |
| Longueur du bus de données RS485 | Jusqu’à 100 m |
| Nombre maximal de dispositifs sur le bus de données RS485 | 8 |
| Claviers compatibles | Crow CR-16, Crow LCD, clavier tactile Crow |
| Modules compatibles | iO-8 – module d’extension ; / iO – module d’extension ; / iO-MOD – émetteur-récepteur radio iO-WL ; / iO-WL – module d’extension sans fil ; / RF-SH – récepteur radio pour détecteurs sans fil ; / E485 – module de connexion au réseau Ethernet ; / W485 – module de connexion au réseau Wi-Fi ; / TM17 – lecteur de clés iButton ; / CZ-Dallas – lecteur de clés iButton ; / FLS – sonde de niveau de carburant Strela RS485 ; / iO-LORA – module d’extension ; / iO8-LORA – module d’extension ; / PB-LORA – bouton de panique ; / REL-LORA – module d’extension. |
| Capacité de la mémoire tampon | 60 événements |
| Nombre de canaux de transmission | 2 (1er canal : principal, secours ; 2e canal : Protegus) |
| Horloge interne | Oui |
| Canaux de transmission des événements | GPRS ou 4G, SMS |
| Communication avec le CTS | TCP / IP ou UDP / IP, ou SMS |
| Protocoles de communication | TRK, SIA DC-09_2007 chiffré, SIA DC-09_2012, SIA DC-09_IPcom |
| Conditions de fonctionnement | De -10 °C à +50 °C, humidité relative de l’air jusqu’à 70 % entre 0 et +40 °C (sans condensation) |
| Dimensions | 113 x 70 x 25 mm |
| Poids | 0,10 kg |

### Éléments de la centrale

1.  Connecteur de type SMA pour l’antenne mobile.

2.  Voyants.

3.  Encoche pour ouvrir le couvercle supérieur.

4.  Borniers pour les raccordements externes.

5.  Port USB Mini-B pour la programmation de la *CG17.*

6.  Logement de la carte nano-SIM.

<img alt="Deux schémas légendés de la CG17. À gauche, le boîtier fermé avec les repères 1 (connecteur d’antenne), 2 (groupe de voyants) et 3 (port USB sur le côté). À droite, la carte ouverte avec les repères 4 (borniers), 5 (port USB Mini-B) et 6 (logement de la carte SIM)." src="./image4.webp" style="width:3.937007874015748in;height:2.4921259842519685in" />

### Fonction des bornes

| Borne | Description |
|----|----|
| AC / +DC | Borne d’alimentation (16-18 V AC ou 16-24 V DC positif) |
| AC / -DC | Borne d’alimentation (16-18 V AC ou 16-24 V DC négatif) |
| BAT+ | Borne positive de la batterie de secours 12 V |
| BAT- | Borne négative de la batterie de secours 12 V |
| +5 V | Borne d’alimentation positive 5 V pour les dispositifs « *1-Wire* » |
| 1 WIRE | Borne du bus de données *« 1-Wire »* |
| A 485 | Borne A du bus *RS485* |
| B 485 | Borne B du bus *RS485* |
| 1 IN | Borne de la 1<sup>re</sup> entrée (réglage par défaut « Delay », type de zone EOL) |
| 2 I/O | Borne d’entrée / sortie : 2<sup>e</sup> entrée ou sortie de type OC (réglage par défaut « Interior », type de zone EOL) |
| COM | Borne négative commune |
| 3 I/O | Borne d’entrée / sortie : 3<sup>e</sup> entrée ou sortie de type OC (réglage par défaut « Instant », type de zone EOL) |
| 4 I/O | Borne d’entrée / sortie : 4<sup>e</sup> entrée ou sortie de type OC (réglage par défaut « Fire », type de zone EOL) |
| +12 V | Borne d’alimentation positive 12 V pour les dispositifs externes |
| 5 OUT | Borne de sortie de type OC (réglage par défaut « Fire sensor reset ») |
| 6 OUT | Borne de sortie de type OC (réglage par défaut « Siren ») |

### Signalisation par voyants

| Voyant | État | Description |
|-----------|--------------|-------------|
| NETWORK | Vert fixe | Connectée au réseau mobile |
| NETWORK | Jaune clignotant | Niveau du signal mobile, de 0 à 5. Un niveau suffisant est 3. |
| DATA | Vert fixe | Un message est en cours d’envoi |
| DATA | Jaune fixe | La mémoire tampon contient des événements non envoyés |
| POWER | Vert clignotant | La tension d’alimentation est suffisante |
| POWER | Jaune clignotant | La tension d’alimentation est insuffisante |
| POWER | Vert et jaune clignotants | Le mode de configuration est activé |
| TROUBLE | Éteint | Aucun défaut de fonctionnement |
| TROUBLE | 1 clignotement | Aucune carte SIM insérée |
| TROUBLE | 2 clignotements | Le code PIN de la carte SIM est incorrect |
| TROUBLE | 3 clignotements | Connexion au réseau mobile impossible |
| TROUBLE | 4 clignotements | Connexion au récepteur IP impossible par le canal principal |
| TROUBLE | 5 clignotements | Connexion au récepteur IP impossible par le canal de secours |
| TROUBLE | 6 clignotements | L’horloge interne de la CG17 n’est pas réglée |
| TROUBLE | 7 clignotements | Tension d’alimentation insuffisante sur l’alimentation de secours |
| TROUBLE | 8 clignotements | Absence d’alimentation secteur (AC) |
| TROUBLE | 9 clignotements | Problème de connexion avec le module RS485 |

### Composants nécessaires à l’installation

Avant de commencer l’installation, assurez-vous de disposer des composants nécessaires, que vous pouvez commander auprès de votre revendeur local.

## Configuration rapide avec le logiciel *TrikdisConfig*

1.  Téléchargez le logiciel de configuration **TrikdisConfig** sur [www.trikdis.com](http://www.trikdis.com) ([lien direct](https://drive.google.com/uc?export=download&id=1yXhcBs9oGJ6_qNTElp77_pmi1miGmpQV)) et installez-le.

2.  Ouvrez le boîtier de la CG17 avec un tournevis plat, comme indiqué ci-dessous :

<img alt="Trois étapes en dessin au trait : un tournevis plat soulève le côté et le bas du boîtier de la CG17, puis un gros plan indique l’emplacement du port USB Mini-B à l’intérieur." src="./image6.webp" style="width:6.0236220472440944in;height:1.594488188976378in" />

3.  Raccordez la CG17 à l’ordinateur avec un câble USB Mini-B.

4.  Lancez TrikdisConfig. Le logiciel reconnaît automatiquement la CG17 raccordée et ouvre la fenêtre de configuration.

5.  Cliquez sur **Read [F4]** pour lire les paramètres de la CG17. Si la fenêtre contextuelle vous le demande, saisissez le code à 6 chiffres de l’administrateur ou de l’installateur.

Les paragraphes ci-dessous décrivent les paramètres à régler pour que le transmetteur commence à envoyer les événements au centre de télésurveillance (CTS) et pour que le système d’alarme puisse être commandé avec l’application Protegus2.

### Paramètres de connexion à l’application Protegus2

**Dans la fenêtre « System option », onglet « SIM » :**

<img alt="Capture de la fenêtre System Options de TrikdisConfig, avec le champ SIM card PIN (1) et le champ APN (2) entourés en rouge." src="./image7.webp" style="width:7.086614173228346in;height:1.7401574803149606in" />

1.  Saisissez le code « **SIM card PIN** ».

2.  Modifiez le nom « **APN** ». L’« **APN** » figure sur le site web de l’opérateur de la carte SIM (« internet » est universel et fonctionne sur les réseaux de nombreux opérateurs).

**Dans la fenêtre « User reporting », onglet « Cloud application » :**

<img alt="Capture de la fenêtre Users & Reporting de TrikdisConfig, avec la liste des utilisateurs et le tableau iButton. La case Enable cloud service (3) et le champ Cloud Access Code (4) sont entourés en rouge." src="./image8.webp" style="width:7.086614173228346in;height:3.5393700787401575in" />

3. Cochez la case « **Enable cloud service** » pour activer le cloud Protegus.

2.  Modifiez le « **Cloud Access Code** » de connexion à Protegus2 si vous voulez que les utilisateurs doivent le saisir lorsqu’ils ajoutent le système dans l’application Protegus2 (mot de passe par défaut : 123456).

Une fois la configuration terminée, cliquez sur le bouton **Write [F5]** et débranchez le câble USB.

!!! note
    Pour plus d’informations sur les autres paramètres de la CG17
    dans TrikdisConfig, voir le chapitre 4 « Paramétrage avec le
    logiciel TrikdisConfig ».
### Paramètres de connexion au centre de télésurveillance

**Dans la fenêtre « System options » :**

<img alt="Capture de la fenêtre System Options de TrikdisConfig, avec les champs Object ID (1), SIM card PIN (2) et APN (3) entourés en rouge pour la configuration de la connexion au centre de télésurveillance." src="./image9.webp" style="width:7.086614173228346in;height:1.7519685039370079in" />

1.  Saisissez le numéro « **Object ID** » (numéro de compte) fourni par le centre de télésurveillance (4 caractères, 0-9, A-F. **N’utilisez pas les Object ID FFFE et FFFF**).

2.  Saisissez le code « **SIM card PIN** ».

3.  Modifiez le nom « **APN** ». L’« **APN** » figure sur le site web de l’opérateur de la carte SIM (« internet » est universel et fonctionne sur les réseaux de nombreux opérateurs).

**Dans la fenêtre « Reporting to CMS », réglages du « Primary channel » :**

<img alt="Capture de la fenêtre Reporting to CMS de TrikdisConfig, avec les réglages des canaux Primary et Backup (type de communication, IP ou domaine, port, protocole, clé de chiffrement repérés 4 à 9), les réglages généraux de transmission et le champ du numéro de téléphone du Backup channel 2 (10)." src="./image10.webp" style="width:7.086614173228346in;height:3.5118110236220472in" />

4. **Communication type** : sélectionnez le mode de connexion **IP** (nous déconseillons le SMS comme canal principal).

2.  **Domain or IP** : saisissez le domaine ou l’adresse IP du récepteur.

3.  **Port** : saisissez le numéro de port réseau du récepteur.

4.  **Protocol** : sélectionnez le type de protocole des messages d’événements : **TRK** (vers les récepteurs TRIKDIS), **DC-09_2007, DC-09_2012** ou **DC-09_IPcom** (vers les récepteurs universels).

5.  **Encryption key** : saisissez la clé de chiffrement définie dans le récepteur.

!!! note
    Si vous voulez régler la communication avec le CTS par messages **SMS**, il suffit de
    régler « **Encryption key** » et « **Phone number** ». Les SMS ne peuvent être
    reçus que par les récepteurs TRIKDIS : récepteur IP/SMS RL14,
    récepteur multicanal RM14 et récepteur SMS GM14. / Si vous avez
    sélectionné le protocole **DC-09**, saisissez en plus les numéros d’objet, de ligne et
    de récepteur dans l’onglet « **Settings** » de la fenêtre « **Reporting to**
    **CMS** ».
1.  (Recommandé) Réglez le « **Backup channel** ».

2.  (Recommandé) Saisissez le numéro de transmission par SMS du « **Backup channel 2** ».

Une fois la configuration terminée, cliquez sur **Write [F5]** et débranchez le câble USB.

!!! note
    Pour plus d’informations sur les autres paramètres de la CG17
    dans TrikdisConfig, voir le chapitre 4 « Paramétrage avec le
    logiciel TrikdisConfig ».
## Schémas et installation

### Montage

1.  Avant de commencer, assurez-vous que le niveau du signal mobile est suffisant à l’endroit où la *CG17* sera montée.

2.  Retirez le couvercle supérieur et extrayez les borniers.

3.  Retirez la carte électronique.

4.  Fixez la base du boîtier à l’endroit voulu avec des vis.

5.  Remettez en place la carte électronique et les borniers.

6.  Vissez l’antenne mobile.

7.  Insérez une carte nano-SIM. La carte SIM doit déjà être activée sur le réseau mobile et tous les services nécessaires doivent être activés : la carte doit pouvoir appeler, envoyer et recevoir des SMS et utiliser l’internet mobile. <u>Demandez à l’opérateur de votre carte SIM comment activer les services nécessaires.</u>

<img alt="Deux dessins au trait : la carte électronique de la CG17 avec une languette cerclée sur le bord gauche pour la libérer du boîtier, et le fond du boîtier avec deux trous de fixation cerclés." src="./image11.webp" style="width:3.937007874015748in;height:2.015748031496063in" />

<img alt="Dessin au trait d’une carte nano-SIM insérée dans le logement de la CG17 dans le sens de la flèche." src="./image12.webp" style="width:2.213337707786527in;height:1.3566699475065617in" />

!!! note
    Assurez-vous que la carte SIM est activée. / Assurez-vous que le service
    d’internet mobile est activé si la connexion par le canal IP
    est utilisée. / Si vous ne voulez pas saisir le code PIN dans TrikdisConfig,
    insérez la carte SIM dans un téléphone mobile et désactivez la demande du code PIN.
8. Si vous voulez pouvoir configurer la CG17 à distance, insérez une carte SIM dont la demande de code PIN est désactivée. Envoyez un SMS : **CONNECT 123456 PROTEGUS=ON,APN=INTERNET**

2.  La configuration à distance est décrite au chapitre 5.4 « Configuration à distance ».

3.  Refermez le couvercle supérieur.

### Schémas de raccordement des entrées

La CG17 dispose de quatre entrées IN pour raccorder différents détecteurs du système d’alarme. Modes de raccordement possibles d’un détecteur : NO – contact normalement ouvert ; NC – contact normalement fermé ; EOL – circuit normalement fermé avec une résistance de fin de ligne de 10 kΩ ; EOL_T – circuit normalement fermé avec une résistance de fin de ligne (10 kΩ), avec détection de l’autoprotection et de la coupure de câble.

**Réglages d’usine des zones (entrées)**

| Zone  | Description                                            |
|-------|--------------------------------------------------------|
| 1 IN  | Réglage par défaut « Delay », type de zone EOL, partition 1    |
| 2 I/O | Réglage par défaut « Interior », type de zone EOL, partition 1 |
| 3 I/O | Réglage par défaut « Instant », type de zone EOL, partition 1  |
| 4 I/O | Réglage par défaut « Fire », type de zone EOL, partition 1     |

La modification des réglages des zones et de l’affectation aux partitions est décrite à la section 4.7 « Fenêtre **Zones** ».

Schémas de raccordement possibles :

<img alt="Quatre schémas de raccordement d’une entrée entre les bornes COM et INx : normalement ouvert (NO), normalement fermé (NC), normalement fermé avec une résistance de fin de ligne de 10 kΩ (EOL 10k), et normalement fermé avec détection de l’autoprotection et de la coupure de câble à l’aide de deux résistances de 10 kΩ (EOL_T)." src="./image13.webp" style="width:6.43001312335958in;height:1.4266699475065616in" />

### Schémas de raccordement d’un détecteur de fumée

Affectez à une sortie PGM la fonction « **Fire sensor reset** » (voir, dans la fenêtre « PGM » de TrikdisConfig, [l’onglet « Outputs »](#48-fenetre-pgm)) afin de pouvoir redémarrer le détecteur de fumée après une alarme.

- **Raccordement d’un détecteur de fumée à quatre fils**

<img alt="Schéma de raccordement de la CG17 à une chaîne de détecteurs de fumée à quatre fils. Alimentation : +12 V vers les bornes + des détecteurs et x OUT vers leurs bornes −. Signal : x IN et COM vers les bornes IN des détecteurs ; les bornes OUT de chaque détecteur se prolongent vers le suivant. Une résistance de fin de ligne (EOL) de 10 kΩ est raccordée aux bornes de signal OUT du dernier détecteur." src="./image14.webp" style="width:5.0833431758530185in;height:1.5333366141732283in" />

- **Raccordement d’un détecteur de fumée à deux fils**

1)  avec une zone EOL (ou NC, sans résistance).

<img alt="Schéma de raccordement : les bornes +12 V et R de la CG17 alimentent le module SM1 et une chaîne de détecteurs de fumée ; la sortie de zone de la CG17 est raccordée à la borne -12 V du SM1 et l’entrée de zone de la CG17 à la borne C du relais du SM1, qui est reliée par la borne NC du SM1 et une résistance de fin de ligne de 10 kΩ à la borne COM de la CG17." src="./image15.webp" style="width:5.273344269466317in;height:1.8166699475065617in" />

1)  avec une zone EOL (ou NO, sans résistance).

<img alt="Schéma de raccordement : les bornes +12 V et R de la CG17 alimentent le module SM1 et une chaîne de détecteurs de fumée ; la sortie de zone de la CG17 est raccordée à la borne -12 V du SM1 et l’entrée de zone de la CG17 à la borne C du relais du SM1, qui est reliée par une résistance de fin de ligne de 10 kΩ à un point commun à la borne NO du SM1 et à la borne COM de la CG17." src="./image16.webp" style="width:5.273344269466317in;height:1.710003280839895in" />

\*SM1 : module de compatibilité fabriqué par Trikdis, qui permet de redémarrer à distance un détecteur de fumée à deux fils après le déclenchement d’une alarme.

### Schémas de raccordement d’une sonde de température

- Raccordez les sondes de température selon le schéma ci-dessous. Des sondes de température Maxim®/Dallas® DS18S20, DS18B20 (jusqu’à 8) peuvent être raccordées à la *CG17*.

- Si le câble qui relie la sonde de température mesure plus de 0,5 m, nous recommandons d’utiliser un câble à paires torsadées (UTP4x2x0,5 ou STP4x2x0,5).

<img alt="Schéma de raccordement du câble à quatre fils d’une sonde de température aux bornes +5V, 1 Wire et COM de la CG17, avec les couleurs des fils internes : +Vdd (rouge), DQ (orange) et GND (noir)." src="./image17.webp" style="width:3.0in;height:0.9791666666666666in" />

Couleurs des fils :

**Vdd** : fil rouge, à raccorder à la borne « +5 V » ;

**DQ** : fil jaune, à raccorder à la borne « 1-Wire » ;

**GND** : fil noir, à raccorder à la borne « COM ».

### Schémas de raccordement d’un relais et d’un voyant LED

<img alt="Deux schémas de raccordement côte à côte : à gauche, les bornes +12V et xOUT de la CG17 raccordées aux contacts NC, C et NO d’un relais ; à droite, les bornes +12V et xOUT de la CG17 raccordées à une LED par une résistance de 2k2." src="./image18.webp" style="width:4.4175087489063865in;height:0.8850021872265966in" />

### Schémas de raccordement des lecteurs de clés à contact

Raccordez le lecteur TM17 à la CG17 par le bus de données *RS485*. Le câble du bus de données *RS485* peut mesurer jusqu’à 100 m. Jusqu’à huit lecteurs TM17 peuvent être raccordés à la CG17.

<img alt="Schéma de raccordement des bornes +12V, COM, A RS485 et B RS485 de la CG17 à un lecteur de clés à contact TM17 par des fils rouge, bleu, noir et blanc. Le TM17 comporte six voyants numérotés, un voyant State, un voyant Trouble et un bouton central de contact de la clé." src="./image19.webp" style="width:3.9525076552930885in;height:2.0250043744531934in" />

Raccordez le lecteur de clés iButton à la CG17 par le port « 1 Wire ». Le câble peut mesurer jusqu’à 30 m :

<img alt="Schéma de raccordement des bornes +12V, xOUT, 1 WIRE et COM de la CG17, par deux résistances de 1k, à un lecteur iButton CZ-Dallas (fils marron, vert, jaune, blanc et gris), avec un texte qui précise que la sortie xOUT doit être réglée sur « System State » et que le voyant du lecteur est rouge lorsque l’alarme est activée et jaune lorsqu’elle est désactivée." src="./image20.webp" style="width:4.870009842519685in;height:2.490005468066492in" />

!!! note
    L’association des clés à la CG17 est décrite au chapitre 4.4.1
    « Association des clés électroniques (iButton) ».
### Schéma de raccordement de l’émetteur-récepteur RF-SH de détecteurs sans fil

L’émetteur-récepteur *RF-SH* de détecteurs sans fil est destiné aux dispositifs sans fil de la marque Crow (détecteurs de mouvement, contacts magnétiques, sirène, télécommandes, etc.). Un émetteur-récepteur *RF-SH* peut être raccordé à la *CG17*.

<img alt="Schéma de raccordement des bornes +12V, COM, A RS485 et B RS485 de la CG17 aux bornes correspondantes +DC, -DC, A RS485 et B RS485 d’un module émetteur-récepteur sans fil RF-SH." src="./image21.webp" style="width:2.6875054680664916in;height:1.2050021872265966in" />

### Schémas de raccordement des modules d’extension de la série iO

Si la centrale CG17 doit disposer de plus d’entrées IN ou de sorties OUT, raccordez un module d’extension d’entrées et de sorties TRIKDIS de la série iO, filaire ou sans fil. La configuration de la CG17 pour les modules d’extension est décrite au chapitre 4.5 « Fenêtre **Modules** ». Jusqu’à huit modules d’extension iO-8 peuvent être raccordés à la CG17. Le module iO-8 peut utiliser toutes ses zones ou seulement quelques-unes. Le nombre total de zones de la CG17 est de 12.

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin: 1rem 0;">
  <figure style="margin: 0;">
    <img src="./image22.webp" alt="Schéma de raccordement des bornes +12V, COM, A RS485 et B RS485 de la CG17 aux bornes correspondantes +DC, -DC, A et B d’un module d’extension iO-8." style="width: 100%; height: auto;" />
  </figure>
  <figure style="margin: 0;">
    <img src="./image23.webp" alt="Schéma de raccordement des bornes +12V, COM, A RS485 et B RS485 de la CG17 aux bornes correspondantes +DC, -DC, A RS485 et B RS485 d’un module d’extension iO-WL." style="width: 100%; height: auto;" />
  </figure>
</div>

### Schémas de raccordement du clavier Crow CR-16

Jusqu’à 8 claviers (Crow CR-16 Runner, Crow LCD Runner, Crow Touch Runner ou Crow CR-16 PowerWave) peuvent être raccordés à la *CG17*. Dans *TrikdisConfig*, il faut indiquer que le clavier Crow sera utilisé (voir le chapitre 4.2 « Fenêtre **System Options** »).

<img alt="Schéma de raccordement des bornes +12V, COM, 2 I/O et 1 WIRE de la CG17 aux bornes POS, NEG, CLOCK et DATA d’un clavier Crow, avec la mention de compatibilité avec les claviers Crow CR-16, Crow LCD et Crow Touch." src="./image24.webp" style="width:3.366673228346457in;height:1.19333552055993in" />

### Schémas de raccordement d’une sirène

- Une sirène qui consomme jusqu’à 1 A peut être raccordée à la sortie 5 OUT ou à la sortie 6 OUT.

- Une sirène qui consomme jusqu’à 100 mA peut être raccordée à n’importe quelle sortie OUT.

- La fonction « Siren » doit être affectée à la sortie OUT, et une partition du système d’alarme doit lui être attribuée.

<img alt="Schéma de raccordement d’une sirène aux bornes 6 OUT et +12V de la CG17 par des fils noir et rouge." src="./image25.webp" style="width:2.773338801399825in;height:1.1566688538932632in" />

### Schémas de raccordement des modules d’extension de la série iO

<img alt="Schéma de raccordement de la CG17 à deux modules iO-MOD et à un module d’extension iO par un bus RS485 filaire commun. Un iO-MOD est relié sans fil à un module iO-WL, câblé à un deuxième module d’extension iO et à une sonde de température ; l’autre iO-MOD est relié sans fil à un autre module iO-WL, câblé à un lecteur iButton CZ Dallas." src="./image26.webp" style="width:7.0875in;height:4.36875in" />

**Remarque :**

- Si le câble qui relie la sonde de température mesure plus de 0,5 m, il est recommandé d’utiliser un **câble à paires torsadées (UTP4x2x0,5 ou STP4x2x0,5**).

- Il est possible de raccorder à une même CG17 :

  - jusqu’à quatre modules iO-MOD ;

  - jusqu’à huit modules iO ou (et) iO-WL.

- Les lecteurs de clés iButton et les sondes de température se raccordent à la borne « 1-Wire ».

### Schémas de raccordement de la sonde de niveau de carburant Strela RS485

<img alt="Schéma de raccordement des bornes +12V, COM, A RS485 et B RS485 de la CG17 à une sonde de carburant Strela RS485 par les fils BL (bleu), BN (marron), Y/G (jaune/vert) et B (noir)." src="./image27.webp" style="width:3.6200076552930884in;height:1.2375021872265968in" />

Une sonde de niveau de carburant « Strela RS485 » peut être raccordée à la CG17. Lorsque la sonde de carburant est raccordée, aucun autre module (iO-8, iO, iO-WL, RF-SH, TM17, E485, W485, iO-LORA, iO8-LORA, PB-LORA, REL-LORA) ne doit être raccordé à la CG17.

**Configuration et préparation de la sonde de niveau de carburant pour son fonctionnement avec la *CG17***

Il est obligatoire d’étalonner la sonde de niveau de carburant « **STRELA S485** » (<http://strela-fls.com/products/fuel_level_sensors_strela.html>) avec le logiciel d’étalonnage du fabricant « DUTConfig » (<http://strela-fls.com/programs.html>) et d’indiquer la capacité du réservoir de carburant. À défaut, les mesures de la sonde peuvent être imprécises.

1.  Raccordez la sonde de niveau de carburant à un ordinateur avec un adaptateur de programmation. Appuyez sur le bouton « marron » de l’adaptateur pour que le voyant vert de la section RS-485 UART s’allume.

2.  Lancez le programme « DUTConfig ». Choisissez « **Interface sensor** ».

<img alt="Capture de l’écran de choix du type de sonde du logiciel DUTConfig 3.7.2, avec le bouton « Interface sensor » entouré en rouge et repéré par le numéro 2." src="./image28.webp" style="width:3.4763779527559056in;height:1.641732283464567in" />

3. Réglez le mode d’affichage « **View** » sur « **Standart** ».

2.  Cliquez sur « **Connect** » et patientez.

<img alt="Capture de l’écran de configuration de la sonde du logiciel DUTConfig 3.7.2, avec les paramètres de la sonde et les réglages Omnicomm. Le menu View (réglé sur Standart) et le bouton vert Connect sont repérés par les numéros 3 et 4." src="./image29.webp" style="width:5.917322834645669in;height:2.4015748031496065in" />

5. Lorsque la sonde est connectée à « DUTConfig », la mention « **Connection: on** » apparaît.

    <img alt="Capture de la fenêtre principale du logiciel DUTConfig, avec l’indicateur vert « Connection: on » et le bouton « Edit » entourés en rouge et repérés par les numéros 5 et 6." src="./image30.webp" style="width:6.244094488188976in;height:2.4015748031496065in" />

6.  Cliquez sur le bouton « **Edit** » et étalonnez la sonde avec le réservoir plein, puis avec le réservoir vide.

7.  Étalonnage en conditions réelles : a) le réservoir de carburant est plein et la sonde est dans le réservoir : cliquez sur le bouton « **Full tank** » ; b)** **le réservoir de carburant est vide, la sonde étant retirée du réservoir : cliquez sur le bouton « **Empty tank** »**.**

8.  Cliquez sur le bouton « **OK** » pour enregistrer les valeurs.

    <img alt="Capture du logiciel DUTConfig avec les boutons « Empty tank », « Full tank » et « OK » entourés en rouge et repérés par les numéros 7 et 8." src="./image31.webp" style="width:5.925196850393701in;height:2.4015748031496065in" />

9.  Réglez le mode d’affichage « **View** » sur « **Extended** ».

<img alt="Capture du logiciel DUTConfig avec le menu View ouvert, qui propose « Standart » et « Extended ». « Extended » est entouré en rouge et repéré par le numéro 9." src="./image32.webp" style="width:5.917322834645669in;height:2.393700787401575in" />

10. Remplissez le tableau en fonction de la forme du réservoir de carburant. Méthode simple : réglez 0 % d’immersion sur 0 litre et 100 % d’immersion sur la capacité de votre réservoir (le réservoir de l’exemple a une capacité de 200 l).

11. Une fois le tableau rempli, cliquez sur « **OK** ».

<img alt="Capture de la vue étendue de DUTConfig avec le tableau d’étalonnage du niveau de carburant et le graphique du pourcentage d’immersion en fonction du volume de carburant en litres. Le tableau de données, le bouton OK et le bouton Disconnect sont repérés par les numéros 10, 11 et 12." src="./image33.webp" style="width:5.744094488188976in;height:4.551181102362205in" />

12. Cliquez sur le bouton « **Disconnect** ».

13. Débranchez la sonde de niveau de carburant et raccordez-la à la CG17.

### Schémas de raccordement d’une batterie

Une batterie 12 V peut être raccordée à la CG17. En cas de coupure de l’alimentation secteur (AC), un message d’événement *« AC fault »* est envoyé et la CG17 bascule automatiquement sur la batterie 12 V.

- Lorsque la tension de la batterie descend à 11,5 V, un message d’événement *« Battery low »* est envoyé.

- Lorsque la tension de la batterie descend sous 9,5 V, en l’absence d’alimentation secteur, la CG17 s’éteint.

- Lorsque l’alimentation secteur est rétablie, un message d’événement « **AC restore** » est envoyé et la charge de la batterie démarre automatiquement.

- Lorsque la tension de la batterie remonte à 12,6 V, un message d’événement « **Battery restore***»* est envoyé.

**Raccordement de la batterie :**

- Placez la batterie de secours dans le boîtier.

- Raccordez les fils de la batterie aux bornes d’alimentation de secours BAT+ / BAT– de la *CG17*.

- Vérifiez que le courant de charge de la *CG17* est suffisant pour charger la batterie.

<img alt="Schéma de raccordement des bornes BAT- et BAT+ de la CG17 aux bornes positive et négative d’une batterie 12 V par des fils noir et rouge." src="./image34.webp" style="width:1.9133377077865268in;height:1.360003280839895in" />

### Schémas de raccordement de la CG17 à une centrale d’alarme

La *CG17* fonctionne en mode transmetteur. Les entrées de la *CG17* doivent être réglées sur le type NO ou NC et la définition « 24_hours ». / Les entrées de la *CG17* peuvent être décrites par des SMS que l’utilisateur recevra lorsque les entrées passent en événement ou en rétablissement. / Les sorties PGM de la centrale d’alarme doivent être affectées à des événements précis.

<img alt="Schéma de raccordement des bornes AC/+DC, AC/-DC, 1 IN, 2 I/O, 3 I/O et 4 I/O de la CG17 aux bornes AUX+, AUX-, PGM1, PGM2, PGM3 et PGM4 d’une centrale d’alarme, respectivement." src="./image35.webp" style="width:2.803472222222222in;height:1.4319444444444445in" />

### Mesure de tension continue avec la CG17

La *CG17* permet de mesurer une tension continue. Les quatre entrées 1IN, 2IN, 3IN et 4IN de la *CG17* peuvent être choisies pour des mesures de tension. Elle mesure des tensions de 0 V à 30 V (un dépassement de 30 V endommage la centrale *CG17*). La tension à mesurer doit être raccordée aux bornes « 1IN » et « COM ». « 1IN » : borne positive. « COM » : borne négative.

<img alt="Schéma de raccordement des bornes 1 IN et COM de la CG17 par deux fils aux bornes +U et -U de l’équipement dont la tension est mesurée." src="./image36.webp" style="width:3.38000656167979in;height:0.9000021872265966in" />

Raccordez la CG17 à un ordinateur avec un câble USB Mini-B. Lancez TrikdisConfig. Le logiciel reconnaît automatiquement la CG17 raccordée et ouvre la fenêtre de configuration. Dans la fenêtre « **Sensor** », indiquez « **In1 Voltage** » et indiquez la valeur de tension au-delà de laquelle un message sera généré.

- **Max** : lorsque la tension est supérieure à ce réglage, un message d’événement est généré. Pour qu’un message d’événement soit généré, la case « **High** » doit être cochée.

- **Min** : lorsque la tension est inférieure à ce réglage, un message d’événement est généré. Pour qu’un message d’événement soit généré, la case « **Low** » doit être cochée.

<img alt="Capture de l’onglet Sensors de TrikdisConfig avec un tableau de huit sondes. La sonde 1 est réglée sur « In1 Voltage » et ses champs de valeur Max et Min sont entourés en rouge." src="./image37.webp" style="width:7.086614173228346in;height:2.0826771653543306in" />

La sortie PGM peut être commandée lorsque la tension mesurée est supérieure ou inférieure à une valeur définie. Dans TrikdisConfig, il faut sélectionner la sortie PGM et la régler sur le mode de fonctionnement « **Remote Control** ».

<img alt="Capture de l’onglet PGM Outputs de TrikdisConfig avec un tableau de cinq sorties PGM. La PGM 1 est réglée sur « CG17 5 OUT » et la définition de sortie « Remote Control » est entourée en rouge." src="./image38.webp" style="width:7.086614173228346in;height:1.9133858267716535in" />

Allez à l’onglet « **Set Action** ».

<img alt="Capture de l’onglet PGM Set Action de TrikdisConfig avec un tableau de règles d’action. La ligne 1 est configurée pour PGM1, capteur S1, condition « Higher than set » et valeur 13, entourées en rouge." src="./image39.webp" style="width:7.086614173228346in;height:1.9173228346456692in" />

- **Enable** : active la sortie PGM.

- **PGM No.** : indiquez la sortie PGM que l’entrée « 1IN » commandera.

- **Action** : réglez le mode de fonctionnement de la sortie PGM :
- **PGM OFF** : désactive la sortie PGM.

- **PGM ON** : active la sortie PGM.

- **Pulse OFF** : désactive la sortie PGM pendant la durée de l’impulsion (après réception de la commande, la sortie se désactive pendant la durée de l’impulsion, puis se réactive)**.**

- **Pulse ON** : active la sortie PGM pendant la durée de l’impulsion (après réception de la commande, la sortie s’active pendant la durée de l’impulsion, puis se désactive).
- **Pulse time, s** : réglez la durée de l’impulsion de 0 à 9999 secondes.
- **Factor** : choisissez la source (capteur).

- **Factor No.** : affectez l’entrée de mesure de tension « 1IN ».

- **Start when** : réglez une condition supplémentaire d’activation de la sortie PGM.

- **Set value** : indiquez la tension (V) que la centrale surveillera pour commander la sortie PGM.

### Schéma de raccordement du module Wi-Fi *W485*

Le module *W485* envoie les messages au CTS (centre de télésurveillance) et à *Protegus2* par un routeur Internet Wi-Fi. Lorsque la connexion Wi-Fi est disponible, la *CG17* (firmware à partir de la version 1.13) envoie les messages d’événements par le module *W485*. Lorsque la connexion Wi-Fi est interrompue, la *CG17* envoie les messages par GPRS. Lorsque la connexion Wi-Fi est rétablie, la *CG17* reprend l’envoi des messages par le *W485*. / La configuration du module Wi-Fi *W485* pour son fonctionnement avec la *CG17* est décrite au chapitre 4.5 « Fenêtre **Modules** ». / Une carte SIM n’est pas nécessaire lorsque le *W485* est utilisé avec la centrale *CG17*. / Un module *W485* peut être raccordé à la *CG17*.

<img alt="Schéma de raccordement : une alimentation est raccordée aux bornes d’alimentation AC de la CG17, et les bornes A/B RS485 et +12V/COM de la CG17 sont reliées aux bornes A 485/B 485 et +DC/-DC d’un module W485 situé à 100 mètres au plus." src="./image40.webp" style="width:3.09500656167979in;height:2.4225043744531933in" />

### Schéma de raccordement du module « Ethernet » E485

Le *E485* envoie les messages au CTS (centre de télésurveillance) et à *Protegus2* par une connexion Internet filaire. Lorsque le *E485* est utilisé avec la *CG17* (firmware à partir de la version 1.13), les messages destinés au CTS et à *Protegus* sont envoyés par Internet filaire et l’internet mobile n’est pas utilisé. Si la connexion Internet filaire est interrompue, la *CG17* envoie les messages par l’internet mobile. Lorsque la connexion Internet filaire est rétablie, la *CG17* reprend l’envoi des messages par le *E485*. / La configuration du module Ethernet *E485* pour son fonctionnement avec la *CG17* est décrite au chapitre 4.5 « Fenêtre **Modules** ». / Une carte SIM n’est pas nécessaire lorsque le *E485* est utilisé avec la centrale *CG17*. / Un module *E485* peut être raccordé à la *CG17*.

<img alt="Schéma de raccordement : une alimentation est raccordée aux bornes d’alimentation AC de la CG17, et les bornes A/B RS485 et +12V/COM de la CG17 sont reliées aux bornes A 485/B 485 et +DC/-DC d’un module E485 situé à 100 mètres au plus." src="./image41.webp" style="width:3.09000656167979in;height:2.4225043744531933in" />

### Schéma de raccordement des modules d’extension iO-LORA

Pour la centrale CG17 avec une version de firmware 1.18 ou supérieure.

Raccordez l’émetteur-récepteur RF-LORA à la CG17. Vous pouvez ensuite utiliser les modules iO-LORA, iO8-LORA, PB-LORA et REL-LORA. Un émetteur-récepteur RF-LORA peut être raccordé à la CG17.

<img alt="Schéma de raccordement de la CG17 à un émetteur-récepteur RF-LORA, relié sans fil à un module iO-LORA alimenté par sa propre pile et câblé à un lecteur RFID avec clavier et à une sonde de température. Un bouton de panique PB-LORA distinct et un module iO8-LORA avec sa propre pile figurent comme modules supplémentaires de la série, sans liaison filaire ou sans fil représentée entre eux." src="./image42.webp" style="width:6.76001312335958in;height:5.857512029746282in" />

Lancez TrikdisConfig. Raccordez la CG17 à l’ordinateur par un câble USB Mini-B, ou connectez-vous à distance. Cliquez sur le bouton **Read [F4]** de TrikdisConfig pour afficher les valeurs actuelles des paramètres de fonctionnement de la centrale. Si la fenêtre contextuelle vous le demande, saisissez le code administrateur ou installateur. Dans la liste « **Modules** », sélectionnez le module LORA utilisé. Dans le champ « **Serial No.** », saisissez le numéro de série du module.

<img alt="Capture de l’onglet Modules de TrikdisConfig avec le tableau des modules RS485 : deux lignes sont en surbrillance, un module d’extension iO-LORA de numéro de série 146 et un module d’extension iO8-LORA de numéro de série 197, tous deux dans la partition 1 (Area 1)." src="./image43.webp" style="width:7.086614173228346in;height:1.5433070866141732in" />

Après avoir effectué les modifications, cliquez sur **Write [F5]**. Attendez la fin de la mise à jour. Cliquez sur « **Disconnect** » et débranchez le câble USB Mini-B.

## Paramétrage avec le logiciel *TrikdisConfig*

1.  Téléchargez le logiciel de configuration TrikdisConfig sur [www.trikdis.com/](http://www.trikdis.com/lt) ([lien direct](https://drive.google.com/uc?export=download&id=1yXhcBs9oGJ6_qNTElp77_pmi1miGmpQV)) et installez-le.

2.  Retirez le couvercle de la CG17 avec un tournevis plat, comme indiqué ci-dessous :

<img alt="Trois étapes en dessin au trait : un tournevis plat soulève le côté et le bas du boîtier de la CG17, puis un gros plan indique l’emplacement du port USB Mini-B à l’intérieur." src="./image6.webp" style="width:6.0236220472440944in;height:1.594488188976378in" />

3.  Raccordez la CG17 à un ordinateur avec un câble USB Mini-B.

4.  Lancez le logiciel de configuration TrikdisConfig. Le programme reconnaît automatiquement le dispositif raccordé et ouvre automatiquement la fenêtre de configuration de la CG17.

5.  Cliquez sur le bouton **Read [F4]** pour afficher les paramètres actuels de la CG17. Si une fenêtre contextuelle apparaît, saisissez le code *administrateur* ou *installateur*.

### Description de la barre d’état de TrikdisConfig

Lorsque la CG17 est raccordée au logiciel TrikdisConfig, le programme affiche dans la barre d’état des informations sur le dispositif raccordé :

<img alt="Barre d’état de TrikdisConfig avec le numéro IMEI/Unique ID et les informations de connexion : nom du dispositif CG17_1210, numéro de série 000336, versions du bootloader et du firmware, état de la connexion USB et rôle Administrator." src="./image44.webp" style="width:7.086614173228346in;height:0.562992125984252in" />

#### Barre d’état

| Nom           | Description                                         |
|----------------|-----------------------------------------------------|
| IMEI/Unique ID | Numéro IMEI du dispositif                            |
| Status         | État de fonctionnement                                   |
| Device         | Type de dispositif (doit afficher CG17)                  |
| SN             | Numéro de série du dispositif                              |
| BL             | Version du bootloader                                  |
| FW             | Version du firmware du dispositif                         |
| HW             | Version matérielle du dispositif                          |
| State          | Type de connexion avec le programme (USB ou à distance) |
| Role           | Niveau d’accès (affiché après la saisie d’un code d’accès)  |

!!! note
    Cliquez sur **Read [F4]** pour que le programme lise et affiche les paramètres
    actuellement enregistrés dans le dispositif. / Cliquez sur **Write [F5]** pour enregistrer
    dans le dispositif les paramètres affichés à l’écran. / Cliquez sur
    **Save [F9]** pour enregistrer les paramètres dans un fichier de configuration. Vous pouvez
    charger ensuite les paramètres enregistrés dans d’autres dispositifs, ce qui permet de
    configurer rapidement plusieurs dispositifs avec les mêmes paramètres. / Cliquez sur
    **Open [F8]** et choisissez un fichier de configuration pour consulter des
    paramètres enregistrés précédemment. / Pour revenir aux paramètres d’usine,
    cliquez sur le bouton « **Restore** » en bas à gauche de l’écran.
Lorsque vous cliquez sur le bouton **Read [F4]**, le programme lit et affiche les paramètres actuellement enregistrés dans la CG17. Avec TrikdisConfig, réglez les paramètres souhaités selon les descriptions des fenêtres du programme ci-dessous.

### Fenêtre System Options

**Onglet « System general »**

<img alt="Capture de la fenêtre System Options de TrikdisConfig, onglet System general, avec les réglages généraux (Object ID, nom, période de test, langue, clavier et modem), les champs de la carte SIM et les réglages des partitions comme la durée de la sirène et les temporisations d’entrée et de sortie." src="./image45.webp" style="width:7.086614173228346in;height:4.051181102362205in" />

**Groupe de paramètres « General »**

- Si les événements doivent être envoyés au CTS, saisissez l’« **Object ID** » (nombre hexadécimal de 4 symboles, 0-9, A-F. **N’utilisez pas les Object ID FFFE et FFFF.**) fourni par le CTS.

- **Object name** : nom utilisé dans les SMS d’événements (jusqu’à 20 symboles, lettres et chiffres autorisés).

- **Test period** : lorsque la case est cochée, des messages « **Test** » périodiques sont envoyés à chaque période définie.

- **Areas in test SMS** : les états des partitions choisies sont envoyés dans le message de test.

- **Time set** : choisissez un serveur pour synchroniser l’heure. Si vous choisissez « **IP server** », l’heure est synchronisée avec celle du récepteur IP ; si vous choisissez « **Cellular modem** », l’heure est synchronisée avec celle du serveur de l’opérateur mobile.

- **Clear Events after reset** : tous les messages d’événements non envoyés sont supprimés après un redémarrage.

- **Text language** : choisissez la langue souhaitée ; les caractères spécifiques de cette langue sont alors utilisés dans les SMS.

- Vous pouvez **Suspend event reporting when ...** un certain nombre d’événements identiques (**same events per ... s**) se produisent.

- **Restore event reporting after** : réglez le délai au terme duquel la suspension de la transmission des événements est annulée. Ce délai peut aller de 0 à 999 minutes.

- **Call** : après un événement, la CG17 appelle le ou les utilisateurs autant de fois qu’indiqué. Si l’appel est refusé ou décroché, la CG17 cesse d’appeler. La durée de l’appel est de 20 secondes.

- **Use CROW keypad** : indiquez le type de clavier (**Crow CR-16**, **Crow LCD**, **Crow Touch**) raccordé à la centrale.

- **Modem reboot** : vous pouvez régler le redémarrage du modem à une heure précise.

- **AC failure delay** : en cas de coupure de l’alimentation secteur, une notification de coupure est envoyée après la temporisation indiquée. Lorsque la tension d’alimentation est rétablie, une notification de rétablissement est envoyée après la même temporisation.

**Groupe de paramètres « SIM »**

- Saisissez le code « **SIM card PIN** ».

  - **APN** : nom du point d’accès à l’internet mobile de l’opérateur. Vous devez saisir l’APN si les messages d’événements doivent être envoyés au service cloud Protegus ou au CTS par GPRS.
- Si l’opérateur de la carte SIM l’exige, saisissez le nom d’utilisateur et le mot de passe de l’« **APN** » dans les champs « **Login** » et « **Password** »**.**

**Groupe de paramètres « Area Settings »**

- **Area(-s) number** : définit le nombre de parties indépendantes du système d’alarme.

Si la sirène est raccordée et qu’une sortie OUT (qui doit être affectée à une partition) est réglée sur « *Siren* » :

- **Siren duration** : durée de fonctionnement de la sirène lorsque l’alarme se déclenche. Valeur de 0 à 999 secondes.

- **Siren squak on arm/disarm** : la sirène émet un bref signal sonore à l’armement et deux au désarmement.

- **Entry time** : temps d’entrée par la zone « **Delay** ». Valeur de 0 à 999 secondes.

- **Exit time** : temps de sortie par la zone « **Delay** ». Valeur de 0 à 999 secondes. Lorsque l’alarme est armée avec l’application Protegus2 ou par appel téléphonique, le système ne décompte pas l’« **Exit time** ».

- **Keyswitch** : définit le mode d’armement et de désarmement de l’alarme avec la zone « **Keyswitch** ». Vous pouvez choisir la commande par « **Pulse** » ou par « **Level** ».

- **Tamper mode** : choisissez la réaction (« **Silent** », « **Audible when armed** », « **Always Audible** ») lorsque le système détecte une autoprotection de détecteur. « **Silent** » : les destinataires reçoivent les messages d’événements, mais la sirène ne se déclenche pas ; « **Audible when armed** » : les destinataires reçoivent les messages d’événements, mais la sirène ne se déclenche que si l’autoprotection survient lorsque le système est armé ; « **Always audible** » : les destinataires reçoivent les messages d’événements et la sirène se déclenche même lorsque le système d’alarme est désarmé.

**Onglet « Access »**

<img alt="Capture de la fenêtre System Options de TrikdisConfig, onglet Access, avec les champs des codes d’accès Administrator Code, SMS password et Installer Code, et la liste des interrupteurs de permissions de l’installateur pour les différents menus." src="./image46.webp" style="width:7.086614173228346in;height:3.1023622047244093in" />

**Groupe de paramètres « Access codes »**

- **Administrator Code** : *(code par défaut : 123456)* donne un accès complet à la configuration (le code doit comporter 6 symboles, composés de lettres latines et (ou) de chiffres).

- **SMS password** : *(code par défaut : 123456)* sécurise la commande par SMS. Pour renforcer la sécurité, remplacez-le par un code de 6 symboles que vous seul connaissez.

- **Installer Code** : (*code par défaut : 654321*) donne à l’installateur l’accès à la configuration. Pour garantir la sécurité, remplacez-le par un code de 6 symboles que vous seul connaissez.

!!! note
    Si le *code administrateur* par défaut (123456) est défini, le logiciel ne demande
    pas de le saisir et un clic sur **Read [F4]** affiche
    immédiatement les paramètres actuellement enregistrés dans le dispositif.
**Groupe de paramètres « Installer permissions »**

- Permet de définir les droits de l’installateur.

### Fenêtre Reporting to CMS

<img alt="Capture de la fenêtre Reporting to CMS de TrikdisConfig, avec les réglages des canaux Primary et Backup (type de communication, IP ou domaine, port, protocole, numéro de téléphone, clé de chiffrement) et les réglages généraux : périodes de ping, serveurs DNS et identifiants SIA DC-09." src="./image47.webp" style="width:7.086614173228346in;height:3.515748031496063in" />

La centrale peut envoyer les messages au récepteur du CTS de la société de télésurveillance.

**Groupes de paramètres « Primary channel » et « Backup channel »**

- **Communication type** : choisissez le protocole de communication avec le récepteur (TCP/IP, UDP/IP, SMS).

- **Domain or IP** : saisissez le domaine ou l’adresse IP du récepteur.

- **Port** : saisissez le numéro de port réseau du récepteur.

- **Protocol** : **TRK** pour la transmission des événements vers les récepteurs Trikdis, **SIA DC-09** pour la transmission vers les récepteurs universels.

- **Phone number** : numéro de téléphone du récepteur du CTS capable de recevoir des SMS.

- **Encryption Key** : clé de chiffrement des messages à 6 chiffres, qui doit correspondre à la clé de chiffrement du récepteur du CTS.

**Groupe de paramètres « Settings »**

- **Return to primary after** : délai, en minutes, au terme duquel la CG17 tente de rétablir la connexion avec le « **Primary channel** ».

- **IP Ping period** : période d’envoi des signaux PING pour vérifier la connexion sur le canal GPRS, en secondes. Pour activer ces signaux, cochez la case.

- **SMS PING period** : période d’envoi des signaux PING pour vérifier la connexion sur le canal SMS, en minutes. Pour activer ces signaux, cochez la case.

- **Backup reporting after** : indiquez après combien d’échecs d’envoi de messages par le « **Primary channel** » la transmission bascule sur le « **Backup channel** ».

- **DNS1 – DNS2** : adresses des serveurs DNS.

- **Object ID in SIA DC-09** : indiquez le numéro d’objet.

- **SIA DC-09 receiver No.** : indiquez le numéro du récepteur.

- **SIA DC-09 line No.** : indiquez le numéro de ligne.

**Groupe de paramètres « Backup channel 2 »**

- **Phone number** : numéro de téléphone d’un récepteur du CTS capable de recevoir des SMS (p. ex. : 370xxxxxxxx). Le canal « **Backup SMS** » est utilisé lorsque l’envoi des messages échoue par les canaux « **Primary** » et « **Backup** ». Cette fonction est extrêmement utile, car elle fonctionne même lorsque la connexion IP est interrompue sur le réseau de l’opérateur mobile. Ce canal ne fonctionne que si le mode GPRS est réglé à la fois pour les canaux « **Primary** » et « **Backup** ». Les SMS sont envoyés au centre de réception : 1) dès la première mise sous tension de la CG17 ; et 2) après la perte de la connexion TCP/IP ou UDP/IP sur les canaux « **Primary** » et « **Backup** ».

### Fenêtre Users & Reporting

**Onglet « Users »**

<img alt="Capture de la fenêtre Users & Reporting de TrikdisConfig, onglet Users, avec le tableau des noms d’utilisateurs, numéros de téléphone, codes, partitions et droits d’armement et de désarmement, ainsi que le tableau iButtons et les réglages de l’application cloud." src="./image48.webp" style="width:7.086614173228346in;height:3.736220472440945in" />

**Groupe de paramètres « Users & Reporting to User »**

- **ID** : numéro de l’utilisateur dans la liste.

- **Name** : nom ou e-mail de l’utilisateur. Ces noms sont utilisés dans les SMS d’événements. Un administrateur peut indiquer l’e-mail d’un utilisateur ; l’utilisateur pourra alors se connecter à Protegus2.

- **Tel number** : numéro de téléphone de l’utilisateur. Ce numéro peut commander l’alarme à distance et reçoit les SMS. Les numéros doivent être saisis avec l’indicatif international.

- **Code** : code d’armement et de désarmement de l’alarme attribué à chaque utilisateur.

- **Areas** : partitions que l’utilisateur peut commander. L’« **User ID9** » ne peut commander que la partition 1 ; ce paramètre n’est pas modifiable.

- **A** : cochez la case si vous voulez autoriser l’utilisateur à ARMER l’alarme.

- **D** : cochez la case si vous voulez autoriser l’utilisateur à DÉSARMER l’alarme.

  - Si les cases **PGM** et **REC** ne sont pas cochées, mais que **A** et **D** le sont toutes les deux, lorsque l’utilisateur appelle la CG17, son appel est refusé et l’alarme passe à l’état opposé : elle est armée ou désarmée.

  - Si seule la case **PGM** est cochée, l’utilisateur peut appeler la CG17 et activer ou désactiver une sortie souhaitée par des commandes en tonalités DTMF.

- **REC** : utilisation future.

  - **ACK** : si la case est cochée, la CG17 envoie à l’utilisateur des messages contenant le texte « **SMS answer text** » après chaque commande reçue par SMS.

- **FWD** : cochez cette case si vous voulez transférer à l’utilisateur les SMS reçus d’expéditeurs extérieurs au système (p. ex. solde de la carte SIM, publicités diverses, etc.).

**Groupe de paramètres « Cloud application »**

- **Enable cloud service** : active le « **Protegus service** » pour que la CG17 puisse échanger des données avec l’application Protegus2. Permet aussi la configuration à distance avec TrikdisConfig.

- **Parallel reporting** : active l’envoi des messages en parallèle par le canal *principal* et vers Protegus2.

- **Cloud Access Code** : code à 6 chiffres de connexion à Protegus2.

**Groupe de paramètres « iButtons »**

!!! note
    Plusieurs clés peuvent être affectées à un même utilisateur ! Toutes les clés
    nouvellement enregistrées sont affectées à l’« **User ID9** » (sans nom). Des noms ne peuvent
    être attribués qu’à huit utilisateurs. Les permissions de l’« **User ID9** » se règlent
    avec le groupe de paramètres « **User ID9 permissions** ».
- **ID** : numéro de la clé dans la liste.

- **User** : utilisateur auquel la clé est affectée. Pour affecter une clé à un utilisateur, remplacez « **ID9** » par l’*ID* d’un autre utilisateur du tableau **« Users & Reporting to User »** (p. ex. pour affecter une clé à l’utilisateur n° 3, remplacez « **ID9** » par « **ID3** »).

- **iButton code** : numéro d’identification de la clé *iButton* ou numéro d’identification de la carte RFID.

- **Control** : choisissez l’action que le système doit exécuter après la lecture de la clé (p. ex. par le TM17) : None / Arm / Disarm / Arm & Disarm.

#### Association des clés électroniques (iButton)

1.  Si la liste « iButtons » est vide, la première clé enregistrée est écrite à la première ligne de la liste et devient la « **Master key** ».

2.  Pour activer le mode d’enregistrement des clés à contact, maintenez la « **Master key** » contre le lecteur de clés pendant au moins 10 secondes. Lorsque le mode d’enregistrement est activé, le voyant « *State* » du lecteur de clés TM17 se met à clignoter en vert.

3.  Pour enregistrer les clés des utilisateurs, présentez-les une par une devant le lecteur de clés. 3 signaux sonores du lecteur indiquent que la clé est enregistrée.

4.  Lorsque vous avez fini d’enregistrer les clés électroniques (*iButton*) des utilisateurs, présentez à nouveau la « **Master key** » devant le lecteur de clés pour désactiver le mode d’enregistrement. Lorsque le mode d’enregistrement est désactivé, le voyant « *State* » du lecteur de clés **TM17** cesse de clignoter*.*

5.  Pour supprimer toutes les clés (y compris la clé maître), maintenez la « **Master key** » contre le lecteur pendant au moins 20 secondes.

!!! warning "Important"
    La « Master key » ne doit servir qu’à enregistrer d’autres clés
    à contact !
#### Association des badges RFID (cartes)

On utilise la centrale CG17 avec le module iO-LORA, auquel est raccordé un lecteur RFID avec clavier. Le numéro d’identification de la carte RFID se saisit dans le champ « **iButton code** ».

<img alt="Capture de l’onglet Users de TrikdisConfig avec un utilisateur d’exemple nommé Jonas et un numéro de téléphone saisi, et le tableau iButtons voisin dont le champ « iButton code » est entouré en rouge pour deux entrées." src="./image49.webp" style="width:7.086614173228346in;height:1.7283464566929134in" />

Après avoir effectué les modifications, cliquez sur **Write [F5]**. Attendez la fin de la mise à jour.

**Onglet « SMS answer texts »**

<img alt="Capture de l’onglet SMS answer texts de TrikdisConfig, qui liste les textes de réponse modifiables pour Command done, Wrong password, Wrong data et Wrong command." src="./image50.webp" style="width:7.086614173228346in;height:1.9015748031496063in" />

**Groupe de paramètres « SMS answer texts »**

- Les textes des réponses aux commandes envoyées par SMS peuvent être modifiés dans le champ « **SMS text** ».

### Fenêtre Modules

<img alt="Capture de la fenêtre Modules de TrikdisConfig, onglet RS485 modules, avec une liste déroulante ouverte qui propose les types de modules : module d’extension iO, extension radio iO-WL, lecteur TM17, transmetteur E485, module W485 et plusieurs modules d’extension LORA." src="./image51.webp" style="width:7.086614173228346in;height:3.1968503937007875in" />

**Groupe de paramètres « RS485 modules »**

- **ID** : numéro du module dans la liste.

- **Module** : choisissez dans la liste les modules utilisés (modules iO, iO-WL, TM17, iO-8, RF-SH, FLS, E485, W485, iO-LORA, iO8-LORA, PB-LORA, REL-LORA).

- **Serial No.** : numéro à 6 chiffres obligatoire, qui figure sur les étiquettes du boîtier du module et sur l’emballage.

- **Area** : affectez le module à une partition (le TM17 affiche l’état de la partition à laquelle il est affecté, ainsi que l’état des zones affectées à cette partition).

- **Name** : vous pouvez donner un nom au module.
- **Firmware version** : la version du firmware s’affiche lorsque la CG17 détecte le module raccordé.

#### Fenêtre de paramétrage du module Wi-Fi W485

<img alt="Capture de l’onglet W485 settings de TrikdisConfig, avec les paramètres réseau du transmetteur (mode DHCP, IP statique, masque de sous-réseau, passerelle, nom du réseau Wi-Fi SSID et mot de passe) et les cases à cocher des paramètres SIM." src="./image52.webp" style="width:7.086614173228346in;height:2.6929133858267718in" />

**Groupe de paramètres « Communicator network settings »**

- **DHCP mode** : mode d’enregistrement du module Wi-Fi sur le réseau (manuel ou automatique).

- **Static IP** : adresse IP statique, lorsque le mode d’enregistrement manuel est choisi.

- **Subnet mask** : masque de sous-réseau, lorsque le mode d’enregistrement manuel est choisi.

- **Default gateway** : adresse de la passerelle, lorsque le mode d’enregistrement manuel est choisi.

- **Wifi SSID name** : nom du réseau Wi-Fi auquel le W485 se connecte.

- **Wifi SSID password** : mot de passe du réseau Wi-Fi.

**Groupe de paramètres « SIM parameters »**

- **Disable indication of the absence of a SIM card** : cocher cette case désactive la signalisation de l’absence de carte SIM lorsque la CG17 fonctionne sans SIM.

- **Use dial and SMS when working over internet module** : cocher cette case active l’envoi simultané des notifications par appel, par SMS et par le module Wi-Fi W485 raccordé. Si la case est décochée et qu’un réseau Wi-Fi est disponible, les SMS et les appels ne sont pas utilisés. Si la case est décochée et qu’aucun réseau Wi-Fi n’est disponible, la CG17 peut gérer les appels et les SMS. La CG17 envoie alors des SMS à l’utilisateur.

- **Disable the use of SIM card mobile data** : cocher cette case désactive l’utilisation des données mobiles de la carte SIM. Les données ne sont alors envoyées que par le module W485. Si le réseau Wi-Fi disparaît, la CG17 conserve les données en mémoire. Après le rétablissement du réseau Wi-Fi, la CG17 envoie les données enregistrées par le module Wi-Fi W485***.***

Dans le tableau, vous pouvez affecter des codes Contact ID d’événement et de rétablissement à l’événement de défaut du bus de données RS485. Lorsque la liaison entre le W485 et la CG17 est interrompue ou rétablie, la CG17 envoie un message avec le code CID affecté au CTS et à l’application Protegus2.

!!! note
    Vous devez configurer la CG17 pour qu’elle envoie des messages au CTS et à
    Protegus, voir les chapitres 2.2 « Paramètres de connexion au centre de
    télésurveillance » et 2.1 « Paramètres de connexion à l’application Protegus2 ». / **Une carte SIM n’est pas nécessaire lorsque le *W485* est utilisé avec la
    centrale *CG17* (firmware à partir de la version 1.13).**
#### Fenêtre de paramétrage du module « Ethernet » E485

<img alt="Capture de l’onglet E485 settings de TrikdisConfig, avec les paramètres réseau du transmetteur (mode DHCP, IP statique, masque de sous-réseau, passerelle) et les cases à cocher des paramètres SIM." src="./image53.webp" style="width:7.086614173228346in;height:2.0708661417322833in" />

**Groupe de paramètres « Communicator network settings »**

- **DHCP mode** : mode d’enregistrement du module Ethernet sur le réseau (manuel ou automatique).

- **Static IP** : adresse IP statique, lorsque le mode d’enregistrement manuel est choisi.

- **Subnet mask** : masque de sous-réseau, lorsque le mode d’enregistrement manuel est choisi.

- **Default gateway** : adresse de la passerelle, lorsque le mode d’enregistrement manuel est choisi.

**Groupe de paramètres « SIM parameters »**

- **Disable indication of the absence of a SIM card** : cocher cette case désactive la signalisation de l’absence de SIM lorsque la CG17 fonctionne sans SIM.

- **Use dial and SMS when working over internet module** : cocher cette case active l’envoi simultané des notifications par appel, par SMS et par le module « Ethernet » E485 raccordé. Si la case est décochée et qu’Internet est disponible, les SMS et les appels ne sont pas utilisés. Si la case est décochée et qu’Internet n’est pas disponible, la CG17 peut gérer les appels et les SMS. La CG17 envoie alors des SMS à l’utilisateur.

- **Disable the use of SIM card mobile data** : cocher cette case désactive l’utilisation des données mobiles de la carte SIM. Les données ne sont alors envoyées que par le module E485. Si Internet disparaît, la CG17 conserve les données en mémoire. Après le rétablissement d’Internet, la CG17 envoie les données enregistrées par le module « Ethernet » E485***.***

Dans le tableau, vous pouvez affecter des codes Contact ID d’événement et de rétablissement à l’événement de défaut du bus de données RS485. Lorsque la liaison entre le E485 et la CG17 est interrompue ou rétablie, la CG17 envoie un message avec le code CID affecté au CTS et à l’application Protegus2.

!!! note
    Vous devez configurer la CG17 pour qu’elle envoie des messages au CTS et à
    Protegus2, voir les chapitres 2.2 « Paramètres de connexion au centre de
    télésurveillance » et 2.1 « Paramètres de connexion à l’application Protegus2 ». / **Une carte SIM n’est pas nécessaire lorsque le *E485* est utilisé avec la
    centrale *CG17* (firmware à partir de la version 1.13).**
**Fenêtre de paramétrage « Internal modules »**

<img alt="Capture de l’onglet Internal modules de TrikdisConfig configuré pour un récepteur GPS, avec les champs d’intervalle de transmission des coordonnées, de distance de détection de mouvement, de coefficients de lissage et d’options de transmission des alarmes et des mouvements." src="./image54.webp" style="width:7.086614173228346in;height:2.62992125984252in" />

**Groupe de paramètres « Internal modules »**

- **Module type** : choisissez le module GPS utilisé.

- **Coordinates reporting every \_\_ min, when no movement or every \_\_ sec, when movement or selected zone in alarm** : indiquez les intervalles d’envoi des coordonnées en fonctionnement normal, et lorsqu’un mouvement est détecté ou que la zone est en alarme.

- **Movement detection** : si la case est cochée, l’alarme se déclenche lorsque l’écart entre les coordonnées dépasse la valeur indiquée. Les coordonnées sont alors envoyées plus souvent.

- **Coefficients for smoothness, Slow smooth** : des coordonnées moyennées sont envoyées en l’absence de mouvement (la moyenne porte sur le nombre indiqué de coordonnées : 256 ou une autre valeur indiquée).

- **Coefficients for smoothness, Fast smooth** : des coordonnées moyennées sont envoyées en cas de mouvement ou lorsque la zone est en alarme (la moyenne porte sur le nombre indiqué de coordonnées : 8 ou une autre valeur indiquée).

- **Generate alarm when movement detected** : si la case est cochée, le code d’événement CID est envoyé au CTS, et à l’utilisateur dans Protegus2, lorsqu’un mouvement est détecté.

- **Force movement reporting on zone alarm** : indiquez la zone du système d’alarme à laquelle un détecteur est raccordé. Si le détecteur se déclenche (ce qui est interprété comme une alarme de zone), la CG17 envoie les coordonnées plus souvent.

- **Stop reporting after alarm when no movement for \_\_ min** : indiquez un intervalle de temps (en minutes). Si les coordonnées ne changent pas et qu’aucune alarme de zone ne survient pendant ce temps, l’envoi des coordonnées revient au mode normal.

Les messages contenant les coordonnées sont envoyés au logiciel de surveillance Monas MS.

#### Association d’une sonde de niveau de carburant « STRELA RS485 »

!!! note
    La sonde de niveau de carburant « **Strela RS485** » doit être étalonnée avec le logiciel
    du fabricant « **DUTconfig** » avant d’être utilisée. La sonde de niveau de
    carburant est raccordée à l’ordinateur avec un adaptateur, puis
    étalonnée. Une fois la sonde de niveau de carburant « **Strela RS485** » raccordée
    à la CG17, les autres modules RS485 (iO, iO-WL,
    TM17, iO-8, RH-SH, E485, W485,
    iO-LORA, iO8-LORA, PB-LORA, REL-LORA) deviennent
    inactifs.
**Groupe de paramètres « RS485 modules »**

- **Module** : sélectionnez le module **FLS fuel sensor**.

<img alt="Capture de la fenêtre Modules de TrikdisConfig, onglet RS485 modules, avec l’ID 1 réglé sur le type de module « FLS fuel sensor » et les champs de partition et de nom." src="./image55.webp" style="width:7.086614173228346in;height:1.5511811023622046in" />

Cliquez sur **Write [F5]**. Attendez la fin de l’enregistrement des données. Débranchez le câble USB de la CG17. Attendez environ 1 minute. Rebranchez le câble USB sur la CG17. Cliquez sur **Read [F4]**. Le programme lit et affiche les paramètres actuellement enregistrés dans la CG17. Le « **Serial No.** » et la « **Firmware version** » de la sonde de niveau de carburant « **Strela S485** » apparaissent dans la fenêtre « **Modules** » du programme.

<img alt="Capture de la fenêtre Modules de TrikdisConfig après la lecture des données, avec le numéro de série « 000000 » et la version de firmware « 23012015 » de la sonde de carburant FLS, listés pour l’Expander ID1." src="./image56.webp" style="width:7.141732283464567in;height:1.4015748031496063in" />

Ouvrez la fenêtre « **Sensors** ».

<img alt="Capture de la fenêtre Sensors de TrikdisConfig avec huit emplacements de sondes (type de module, numéro de série, nom, valeurs Max/Min, cases High/Low) et, en dessous, le panneau Fuel sensor settings avec les options de détection de perte de carburant." src="./image57.webp" style="width:7.086614173228346in;height:3.216535433070866in" />

- **Module type** : choisissez « **Fuel level sensor** ».

- **Sensor name** : donnez un nom à la sonde.

- **Max** : saisissez la quantité maximale de carburant (en litres). Lorsque la quantité réelle est supérieure à ce réglage, un message d’événement est généré. Pour que le message soit envoyé, la case « **High** » doit être cochée.

- **Min** : saisissez la quantité minimale de carburant (en litres). Lorsque la quantité réelle est inférieure à ce réglage, un message d’événement est généré. Pour que le message soit envoyé, la case « **Low** » doit être cochée.

**Groupe de paramètres « Fuel sensor settings »**

- **Enable fuel loss detection** : cocher la case active la surveillance du niveau de carburant.

- **Start fuel loss detection when engine started** : si la case est cochée, la surveillance du niveau de carburant commence au démarrage du moteur. Le signal de démarrage du moteur doit être envoyé à l’entrée (zone) de la CG17 choisie dans le réglage suivant.

- **Zone number for engine start** : indiquez le numéro de l’entrée (IN) de la CG17 que le démarrage du moteur active.

- **Fuel consumption rate** : saisissez le débit de consommation de carburant.

L’utilisateur est informé des variations brusques du niveau de carburant par un SMS. Il peut modifier le texte de ce SMS.

<img alt="Capture de la fenêtre System events de TrikdisConfig avec un cadre rouge autour de trois lignes d’événements liés au carburant (Fuel loss alarm, Low fuel level, High fuel level) et de leurs textes SMS d’événement et de rétablissement ainsi que de leurs codes CID." src="./image58.webp" style="width:7.086614173228346in;height:3.074803149606299in" />

Fonctionnement de la sonde de niveau de carburant. La sonde de niveau de carburant **Strela RS485** est raccordée à la CG17 (voir 3.12 « Schémas de raccordement de la sonde de niveau de carburant Strela RS485 »). Les paramètres de mesure sont réglés dans la CG17. La sonde de niveau de carburant démarre les mesures :

1.  Lorsque la case « **Enable fuel loss detection** » est cochée. À la mise sous tension de la CG17, la sonde de niveau de carburant commence à surveiller la consommation de carburant. Les mesures s’arrêtent lorsque la CG17 est mise hors tension.

2.  Lorsque les cases « Enable fuel loss detection » et « Start fuel loss detection when engine started » sont cochées. Il faut aussi indiquer le numéro de l’entrée (IN) qui démarre la surveillance du niveau de carburant lorsqu’elle est activée (moteur démarré). Lorsque l’entrée (IN) est rétablie (moteur arrêté), la surveillance du niveau de carburant s’arrête.

À chaque mise sous tension de la sonde de niveau de carburant, elle mesure le niveau de carburant actuel et le compare au niveau enregistré en mémoire avant sa mise hors tension. Si le niveau actuel est plus bas, la CG17 envoie des messages de perte de carburant à la société de télésurveillance et (ou) aux utilisateurs.

Pendant le fonctionnement, la sonde de niveau de carburant mesure le niveau de carburant à chaque intervalle de temps et le compare au débit de consommation. Si la consommation de carburant sur un intervalle de temps est supérieure au débit de consommation saisi, la CG17 envoie des messages à la société de télésurveillance et (ou) aux utilisateurs.

### Fenêtre Wireless sensors

<img alt="Capture de la fenêtre Wireless sensors de TrikdisConfig avec un tableau d’emplacements de dispositifs dont le Device type est « Disabled », et les colonnes Serial No., Area, User et Key 3/Key 4." src="./image59.webp" style="width:7.086614173228346in;height:1.5433070866141732in" />

La CG17 peut fonctionner avec les détecteurs, sirènes et télécommandes sans fil de la marque Crow, série Shepherd, à l’aide d’un module **RF-SH**.

#### Association de l’émetteur-récepteur RF-SH à la *CG17*

1.  Raccordez l’émetteur-récepteur **RF-SH** à la CG17 selon le schéma de la section **3.7 « Schéma de raccordement de l’émetteur-récepteur RF-SH de détecteurs sans fil »**.

2.  Mettez sous tension.

3.  Raccordez un câble USB Mini-B à la ***CG17*.**

4.  Lancez le programme TrikdisConfig, cliquez sur le bouton **Read [F4]**.

5.  Dans la liste « **Modules** », choisissez « **RF-SH wireless transceiver** ».

6.  Saisissez le numéro de série du dispositif dans le champ « **Serial No** ».

7.  Cliquez sur **Write [F5]**.

8.  Débranchez le câble USB Mini-B.

9.  Attendez 1 minute que la CG17 et le **RF-SH** se connectent l’un à l’autre.

10. Raccordez le câble USB Mini-B à la **CG17**.

11. Cliquez sur **Read [F4]**.

12. La version du firmware du **RF-SH** apparaît dans la fenêtre « **Modules** ».

13. Le module **RF-SH** est maintenant associé à la CG17.

Tous les détecteurs sans fil peuvent être associés en une seule fois.

#### Association des détecteurs sans fil (FW2)

1.  Assurez-vous que l’émetteur-récepteur **RF-SH** est associé à la CG17 (voir le chapitre 4.6.1 ci-dessus).

2.  Mettez sous tension.

3.  Retirez le couvercle de l’émetteur-récepteur **RF-SH**.

4.  Maintenez appuyé le bouton « **LEARN** » du module **RF-SH** jusqu’à ce que le voyant « **LEARN** » se mette à clignoter en vert.

5.  Relâchez le bouton.

6.  Le voyant « **LEARN** » clignotant en vert indique que le **RF-SH** est en mode d’association des détecteurs sans fil.

7.  Insérez une pile dans le détecteur sans fil et attendez que les voyants du détecteur cessent de clignoter.

8.  Appuyez brièvement sur le bouton d’autoprotection du détecteur, puis relâchez-le.

9.  Après le relâchement du bouton d’autoprotection, la signalisation du voyant du détecteur change :

    1.  Le voyant clignote en vert et en rouge : le détecteur a été ajouté au système.

    2.  Le voyant clignote uniquement en vert : l’association du détecteur a échoué. Recommencez la procédure d’enregistrement.

    3.  Le voyant clignote en rouge : la tension de la pile est trop faible (changez la pile).

10. Maintenez appuyé le bouton « **LEARN** » de l’émetteur-récepteur **RF-SH** jusqu’à ce que le voyant « **LEARN** » cesse de clignoter en vert. L’émetteur-récepteur **RF-SH** a quitté le mode d’association.

11. Raccordez un câble USB Mini-B à la CG17.

12. Lancez TrikdisConfig, cliquez sur le bouton **Read [F4]**.

13. La liste des détecteurs sans fil enregistrés apparaît dans la fenêtre « **Wireless sensors** » du programme TrikdisConfig. Les codes à 7 symboles du champ « **Serial No.** » doivent correspondre aux codes des détecteurs inscrits au dos du boîtier ou sur la carte.

14. Les détecteurs doivent être affectés aux zones et aux partitions de la centrale (fenêtre « **Zones** »). Après avoir effectué les modifications, cliquez sur **Write [F5]**.

15. Le détecteur sans fil est maintenant associé au système.

!!! note
    Suppression de détecteurs sans fil de la mémoire de la CG17 :
    
    1.  Raccordez un câble USB Mini-B à la CG17.
    
    2.  Lancez **TrikdisConfig**, cliquez sur le bouton **Read [F4]**.
    
    3.  Dans la fenêtre « **Wireless sensors** » de TrikdisConfig, réglez
        « **Disabled** » dans le champ « **Device type** » de la ligne du
        **détecteur sans fil** que vous voulez supprimer, puis cliquez sur
        **Write [F5]**. Le détecteur sans fil est maintenant supprimé de la
        mémoire de la CG17.
#### Association d’une télécommande sans fil (FW2)

1.  Assurez-vous que l’émetteur-récepteur sans fil RF-SH est associé à la *CG17* (voir le chapitre 4.6.1 ci-dessus).

2.  Mettez sous tension.

3.  Retirez le couvercle de l’émetteur-récepteur RF-SH.

4.  Maintenez appuyé le bouton « LEARN » du module RF-SH jusqu’à ce que le voyant « LEARN » se mette à clignoter en vert.

5.  Relâchez le bouton.

6.  Le voyant « LEARN » clignotant en vert indique que le RF-SH est en mode d’association des dispositifs sans fil.

7.  Appuyez sur les touches 3 et 4 de la télécommande sans fil et maintenez-les appuyées. Un voyant se met à clignoter en jaune. Au bout de quelques secondes, il s’arrête et un voyant vert s’allume brièvement.

<img alt="Dessin au trait d’une télécommande sans fil à quatre touches numérotées : un cadenas ouvert (déverrouillage), un cadenas fermé (verrouillage), une maison marquée « PA » avec une flèche vers le haut, et une étoile marquée « PA » avec une flèche vers le haut." src="./image60.webp" style="width:1.5354330708661417in;height:1.8818897637795275in" />

8. Relâchez les touches 3 et 4. La télécommande sans fil est associée.

2.  Maintenez appuyé le bouton « **LEARN** » de l’émetteur-récepteur **RF-SH** jusqu’à ce que le voyant « **LEARN** » cesse de clignoter en vert. L’émetteur-récepteur **RF-SH** a quitté le mode d’association.

3.  Raccordez un câble USB Mini-B à la CG17.

4.  Lancez TrikdisConfig, cliquez sur **Read [F4]**.

5.  Dans la fenêtre « **Wireless sensors** » du logiciel TrikdisConfig, le texte « **Keyfob** » doit apparaître dans le champ « **Device type** » et le champ « **Serial No.** » doit contenir un code à 7 symboles correspondant au code inscrit au dos de la télécommande.

6.  Dans le champ « **Area** », indiquez la partition du système d’alarme que la télécommande sans fil commandera (armement / désarmement).

7.  Dans le champ « **User** », indiquez le numéro de l’utilisateur.

8.  Vous pouvez affecter des fonctions supplémentaires aux touches 3 et 4 de la télécommande (armement, désarmement de la partition ; alarme silencieuse ; alarme panique).

9.  Après avoir effectué les modifications, cliquez sur **Write [F5]**.

10. La télécommande sans fil est maintenant associée au système.

!!! note
    Rétablissement des paramètres d’usine de la télécommande :
    
    1.  Appuyez en même temps sur les touches 2 et 3 et maintenez-les appuyées jusqu’à ce que le voyant
        se mette à clignoter en vert et en rouge.
    
    2.  Vous pouvez relâcher les touches lorsque le voyant cesse de clignoter. La
        mémoire de la télécommande est effacée.
#### Association d’une sirène sans fil (FW2)

1.  Assurez-vous que l’émetteur-récepteur sans fil **RF-SH** est associé à la CG17 (voir le chapitre 4.6.1 ci-dessus).

2.  Mettez sous tension.

3.  Retirez le couvercle de l’émetteur-récepteur **RF-SH**.

4.  Maintenez appuyé le bouton « **LEARN** » du module **RF-SH** jusqu’à ce que le voyant « **LEARN** » se mette à clignoter en vert.

5.  Relâchez le bouton.

6.  Le voyant « **LEARN** » clignotant en vert indique que le **RF-SH** est en mode d’enregistrement des dispositifs sans fil.

7.  Retirez le couvercle de la sirène.

8.  Raccordez une alimentation à la sirène.

9.  Le flash de la sirène clignote lentement pendant 30 secondes. Lorsque le voyant cesse de clignoter, la sirène est prête à être associée.

10. Maintenez appuyé le bouton « **LEARN** » situé sur la carte de la sirène.

11. Le flash se met à clignoter.

12. Relâchez le bouton. Lorsque le flash cesse de clignoter, la sirène est associée.

13. Maintenez appuyé le bouton « **LEARN** » de l’émetteur-récepteur **RF-SH** jusqu’à ce que le voyant « **LEARN** » cesse de clignoter en vert. Le récepteur **RF-SH** a quitté le mode d’association.

14. Raccordez un câble USB Mini-B à la CG17.

15. Lancez **TrikdisConfig**, cliquez sur **Read [F4]**.

16. Dans la fenêtre « **Wireless sensors** » du logiciel TrikdisConfig, le texte « **Siren** » doit apparaître dans le champ « **Device type** » et le champ « **Serial No.** » doit contenir un code à 7 symboles correspondant au code inscrit sur la carte de la sirène.

17. Saisissez un numéro de partition dans le champ « **Area** » et cliquez sur **Write [F5]**.

18. La sirène sans fil est maintenant entièrement associée au système.

!!! note
    Rétablissement des paramètres d’usine de la sirène sans fil :
    
    1.  Retirez le couvercle de la sirène.
    
    2.  Coupez l’alimentation de la sirène.
    
    3.  Appuyez sur le bouton « **LEARN** » situé sur la carte de la sirène et
        mettez sous tension.
    
    4.  Maintenez le bouton « **LEARN** » appuyé jusqu’à ce que le flash de la sirène clignote 3 fois.
    
    5.  Relâchez le bouton « **LEARN** ». Le flash de la sirène clignote lentement
        pendant encore 30 secondes.
    
    6.  Le flash cesse de clignoter. Les paramètres d’usine de la sirène sans fil
        sont rétablis.
#### Association des détecteurs sans fil (SH)

1.  Assurez-vous que l’émetteur-récepteur **RF-SH** est associé à la CG17 (voir le chapitre 4.6.1 ci-dessus).

2.  Mettez sous tension.

3.  Retirez le couvercle de l’émetteur-récepteur **RF-SH**.

4.  Maintenez appuyé le bouton « **LEARN** » du module **RF-SH** jusqu’à ce que le voyant « **LEARN** » se mette à clignoter en vert.

5.  Relâchez le bouton.

6.  Le voyant « **LEARN** » clignotant en vert indique que le **RF-SH** est en mode d’association des détecteurs sans fil.

7.  Insérez une pile dans le détecteur sans fil et attendez que les voyants du détecteur cessent de clignoter. Lorsque l’association est terminée, le voyant vert du détecteur s’allume pendant 3 secondes, puis s’éteint.

8.  Si l’association échoue, le voyant cesse de clignoter. Retirez la pile, attendez environ 10 secondes et recommencez l’association.

9.  Maintenez appuyé le bouton « **LEARN** » de l’émetteur-récepteur **RF-SH** jusqu’à ce que le voyant « **LEARN** » cesse de clignoter en vert. L’émetteur-récepteur **RF-SH** a quitté le mode d’association.

10. Raccordez un câble USB Mini-B à la CG17.

11. Lancez TrikdisConfig, cliquez sur le bouton **Read [F4]**.

12. La liste des détecteurs sans fil enregistrés apparaît dans la fenêtre « **Wireless sensors** » du programme TrikdisConfig. Les codes à 7 symboles du champ « **Serial No.** » doivent correspondre aux codes des détecteurs inscrits au dos du boîtier ou sur la carte.

13. Les détecteurs doivent être affectés aux zones et aux partitions de la centrale (fenêtre « **Zones** »). Après avoir effectué les modifications, cliquez sur **Write [F5]**.

14. Le détecteur sans fil est maintenant associé au système.

!!! note
    Suppression de détecteurs sans fil de la mémoire de la CG17 :
    
    1.  Raccordez un câble USB Mini-B à la CG17.
    
    2.  Lancez **TrikdisConfig**, cliquez sur le bouton **Read [F4]**.
    
    3.  Dans la fenêtre « **Wireless sensors** » de TrikdisConfig, réglez
        « **Disabled** » dans le champ « **Device type** » de la ligne du
        **détecteur sans fil** que vous voulez supprimer, puis cliquez sur
        **Write [F5]**. Le détecteur sans fil est maintenant supprimé de la
        mémoire de la CG17.
#### Association d’un clavier sans fil (SH)

1.  Assurez-vous que l’émetteur-récepteur sans fil **RF-SH** est associé à la CG17 (voir le chapitre 4.6.1 ci-dessus).

2.  Mettez sous tension.

3.  Retirez le couvercle de l’émetteur-récepteur **RF-SH**.

4.  Maintenez appuyé le bouton « **LEARN** » du module **RF-SH** jusqu’à ce que le voyant « **LEARN** » se mette à clignoter en vert.

5.  Relâchez le bouton.

6.  Le voyant « **LEARN** » clignotant en vert indique que le **RF-SH** est en mode d’association des dispositifs sans fil.

7.  Insérez les piles dans le clavier et attendez que le voyant <img alt="Icône simple en trait représentant le contour d’une maison, pour la fonction « présence » (armement partiel)." src="./image61.webp" style="width:0.25in;height:0.28000109361329834in" /> cesse de clignoter en rouge et en vert. Lorsque l’association est terminée, le voyant <img alt="Icône simple en trait représentant le contour d’une maison, pour la fonction « présence » (armement partiel)." src="./image61.webp" style="width:0.25in;height:0.28000109361329834in" /> s’allume en vert pendant 3 secondes, puis s’éteint.

8.  Maintenez appuyé le bouton « **LEARN** » de l’émetteur-récepteur **RF-SH** jusqu’à ce que le voyant « **LEARN** » cesse de clignoter en vert. Le récepteur **RF-SH** a quitté le mode d’association.

9.  Raccordez un câble USB Mini-B à la CG17.

10. Lancez **TrikdisConfig**, cliquez sur **Read [F4]**.

11. Dans la fenêtre « **Wireless sensors** » du logiciel TrikdisConfig, le texte « **Keypad SH** » doit apparaître dans le champ « **Device type** » et le champ « **Serial No.** » doit contenir un code à 7 symboles correspondant au code inscrit au dos du clavier.

12. Indiquez un numéro de partition dans le champ « **Area** » et saisissez le numéro d’un utilisateur dans le champ « **User** ».

13. Après avoir effectué les modifications, cliquez sur **Write [F5]**.

14. Le clavier sans fil est maintenant associé au système.

!!! note
    Suppression de détecteurs sans fil de la mémoire de la CG17 :
    
    1.  Raccordez un câble USB Mini-B à la CG17.
    
    2.  Lancez **TrikdisConfig**, cliquez sur le bouton **Read [F4]**.
    
    3.  Dans le champ « **Device type** » de la fenêtre TrikdisConfig
        « **Wireless sensors** », au lieu de « **Keypad SH** », réglez
        « **Disabled** » et cliquez sur **Write [F5]**. Le clavier sans fil est
        maintenant supprimé de la mémoire de la CG17.
### Fenêtre Zones

<img alt="Capture de la fenêtre Zones de TrikdisConfig, onglet Zones settings, avec quatre zones et leurs colonnes Name, Input, Area, Definition, Type, cases Bypass/Force/CMS/Prot., Delay et valeurs CID Code." src="./image62.webp" style="width:7.086614173228346in;height:1.7283464566929134in" />

**Onglet « Zones settings »**

- **Zone No** : numéro de la zone dans la liste.

- **Name** : saisissez le nom de la zone.

- **Input** : choisissez une entrée IN de la CG17 ou d’un module externe à affecter à la zone.

- **Area** : affectez la zone à une partition.

- **Definition** : vous pouvez affecter à chaque zone l’une des fonctions suivantes :

  - **Delay** : pour raccorder un contact magnétique de porte d’entrée. Vous pouvez régler les temps d’entrée et de sortie pour ce type de zone.

    Après l’armement de l’alarme, la violation de la zone « Delay » est autorisée pendant le temps de sortie. Si la zone est encore ouverte à la fin du délai, les sorties OUT « Siren » et « Flash » sont activées et les messages d’alarme sont envoyés.

    Lorsque l’alarme est armée, l’ouverture de la zone « Delay » lance le décompte du temps d’entrée, pendant lequel l’alarme doit être désarmée. Si l’alarme n’est toujours pas désarmée à la fin du délai, les sorties OUT « Siren » et « Flash » sont activées et les messages d’alarme sont envoyés.

  - **Interior** : pour raccorder un détecteur de mouvement situé à l’entrée.

    Lorsque l’alarme est armée, si la zone « Interior » est ouverte, les sorties OUT « Siren » et « Flash » sont activées et les messages d’alarme sont envoyés.

    Si l’alarme est armée et que la première zone ouverte est la zone « Delay », la zone « Interior » peut aussi être ouverte pendant le temps d’entrée réglé. Si l’alarme n’est pas désarmée à la fin du temps d’entrée réglé, les sorties OUT « Siren » et « Flash » sont activées et les messages d’alarme sont envoyés.
- **Instant** : pour raccorder des détecteurs de mouvement. Si la zone « Instant » est ouverte lorsque l’alarme est armée, les sorties OUT « Siren » et « Flash » sont activées et un message de déclenchement de l’alarme est envoyé.

- **Fire** : pour raccorder des détecteurs d’incendie. Si cette zone est ouverte, les sorties OUT « Siren » et « Flash » sont immédiatement activées et un message d’événement est envoyé.

  - **Keyswitch** : pour raccorder un clavier ou un autre interrupteur. Si l’interrupteur ouvre cette zone, l’alarme est armée ou désarmée. L’alarme est de nouveau armée à l’issue de l’« **Exit time** » réglé.

  - **24 hours** : pour raccorder des détecteurs de bris de vitre et d’autoprotection. Si cette zone est ouverte, les sorties OUT « Siren » et « Flash » sont immédiatement activées et un message d’événement est envoyé.

  - **Silent** : si l’alarme est armée et que cette zone est ouverte, un message d’événement est immédiatement envoyé, mais les signaux de sortie « Siren » et « Flash » ne sont pas générés.

  - **SIlent 24h** : pour raccorder des boutons de panique. Si cette zone est ouverte, un message d’événement est immédiatement envoyé quel que soit l’état du système d’alarme, mais les signaux de sortie « Siren » et « Flash » ne sont pas générés.
- **Type** : choisissez dans la liste le type de circuit raccordé à l’entrée IN de la zone : NC – normalement fermé, NO – normalement ouvert, EOL – résistance de fin de ligne de 10 kΩ, EOL_T – avec résistance de fin de ligne et surveillance de l’autoprotection.

- **Bypass** : cochez cette case si vous voulez exclure une zone et ignorer son déclenchement.

- **Force** : cochez cette case si vous voulez autoriser l’armement du système d’alarme avec une zone ouverte. Si l’alarme est armée, l’ouverture de la zone en mode « Force » déclenche l’alarme.

- **CMS** : si la case est cochée, les messages d’événements de cette zone sont envoyés au CTS (centre de télésurveillance).

- **Prot.** : si la case est cochée, les messages d’événements de la zone sont envoyés au cloud Protegus.

- **Delay** : temps de réaction de la zone d’entrée IN, en millisecondes.

- **CID code** : codes Contact ID des événements. Le code est réglé automatiquement lorsque vous choisissez une définition de zone.

**Onglet « SMS & Call reporting »**

<img alt="Capture de la fenêtre Zones de TrikdisConfig, onglet SMS & Call reporting, avec un tableau de textes SMS d’événement et de rétablissement des zones, et les cases SMS et Call de « User 2 »." src="./image63.webp" style="width:7.086614173228346in;height:1.8976377952755905in" />

Cette fenêtre ne s’affiche que si au moins un numéro de téléphone d’utilisateur est saisi dans la fenêtre « Users & Reporting ».

- **Zn** : numéro de la zone avec le mot d’identification de l’événement : *« Event »* ou *« Restore »*.

- **SMS text** : description de l’événement de la zone utilisée dans les SMS envoyés aux utilisateurs.

- **SMS/Call** : cochez les modes d’information des utilisateurs sur les événements : SMS et (ou) appels.

### Fenêtre PGM

**Onglet « Outputs »**

<img alt="Capture de la fenêtre PGM de TrikdisConfig, onglet Outputs, avec les sorties PGM, leur borne affectée, leurs partitions, leur définition de sortie (Fire Sensor Reset, Siren, Remote Control), la durée d’impulsion et les cases CMS/Prot." src="./image64.webp" style="width:7.086614173228346in;height:1.8937007874015748in" />

- **PGM No** : numéro de la sortie PGM dans la liste.

- **PGM output** : affectez à une sortie PGM les sorties OUT de la CG17 ou d’un dispositif externe.

- **Areas** : affectez une sortie OUT à une partition.

- **Output definition** : choisissez le mode de fonctionnement de la sortie OUT.
- **Siren** : pour raccorder une sirène.

- **Remote Control** : pour commander des dispositifs externes.

- **Fire sensor reset** : pour réinitialiser un détecteur d’incendie après son déclenchement.

- **System state** : pour raccorder un indicateur d’état du système d’alarme. Par exemple, une LED peut indiquer que l’alarme est armée / désarmée.

- **Flash** : si l’alarme est armée, un signal fixe est généré ; si elle est déclenchée, un signal impulsionnel est généré. Le signal est coupé lorsque l’alarme est arrêtée.

- **Thermostat** : la sortie OUT est commandée en fonction de la température mesurée par la sonde de température réglée.
- **Pulse time, s** : vous pouvez régler la durée d’activation souhaitée de la sortie OUT, de 0 à 9999 secondes.

- **CMS** : si cette case est cochée, les messages d’activation / désactivation de la sortie PGM sont envoyés au centre de télésurveillance (CTS).

- **Prot.** : si la case est cochée, les messages d’activation / désactivation de la sortie PGM sont envoyés au cloud Protegus.

**Onglet « Set Action »**

<img alt="Capture de la fenêtre PGM de TrikdisConfig, onglet Set Action, avec un tableau de règles : case Enable, PGM No., Action (PGM OFF), Pulse Time, Factor (Jamming), Factor No., Start when (Jamming start) et Set value." src="./image65.webp" style="width:7.086614173228346in;height:1.9251968503937007in" />

- **ID** : numéro de la sortie dans la liste.
- **Enable** : active la sortie PGM.

- **PGM No.** : choisissez la sortie PGM OUT à commander lorsque l’événement défini dans les colonnes **Factor**, **Factor No.**, **Start when** et **Set value** se produit.

- **Action** :
- **PGM OFF** : état de la sortie OUT : « Off ».

- **PGM ON** : état de la sortie OUT : « On ».

- **Pulse OFF** : état initial de la sortie OUT : « On ». Après une commande, l’état de la sortie OUT passe à « Off » pendant la « **Pulse time** », puis revient automatiquement à l’état initial « On »**.**

- **Pulse ON** : état initial de la sortie OUT : « Off ». Après une commande, l’état de la sortie OUT passe à « On » pendant la « **Pulse time** », puis revient automatiquement à l’état initial « Off »**.**
- **Pulse time, s** : vous pouvez régler la durée de l’impulsion de 0 à 9999 secondes.
- **Factor/Factor No.** : choisissez l’événement (*Zone, Sensor, Schedule, Jamming*, *Sensor lost*, *iButton, Arm, Disarm, SMS received*) qui active la sortie OUT.

  - Vous pouvez affecter un programme horaire à une sortie pour l’activer à des heures précises. Dans l’onglet « **Scheduler** », vous pouvez préparer 10 programmes horaires.

- **Start when** : vous pouvez régler une condition supplémentaire d’activation de la sortie OUT, selon l’événement « **Factor** ».

- **Set value** : selon la condition choisie dans la colonne « **Factor** » (*SMS received, Sensor*), vous pouvez régler la valeur (texte du SMS entrant, ou valeur de tension ou de température) qui sert à commander la sortie PGM.

Le texte du SMS peut être délimité par des symboles %. Le symbole % sépare le mot-clé de commande de la sortie PGM du reste du texte du SMS.

**%.....%** : la partie du texte du SMS entrant doit correspondre au texte saisi entre les symboles % (exemple : **%sMS%**. Le texte du SMS doit contenir le texte « **sMS** ». Exemple de SMS : **1155sMS332**).

**.....%** : le début du texte du SMS entrant doit correspondre au texte inscrit avant le symbole % (exemple : **sMS%**. Le texte du SMS doit commencer par le texte « **sMS** ». Exemple de SMS : **sMS332**).

**%.....** : la fin du texte du SMS entrant doit correspondre au texte inscrit après le symbole % (exemple : **%sMS**. Le texte du SMS doit se terminer par le texte « **sMS** ». Exemple de SMS : **1155sMS**).

Dans les SMS, les majuscules et les minuscules sont significatives.

**Onglet « Scheduler »**

<img alt="Capture de la fenêtre PGM de TrikdisConfig, onglet Scheduler, avec un tableau de programmes horaires : cases Enable, champs Start time et Stop time, et cases des jours de la semaine de Mon à Sun." src="./image66.webp" style="width:7.086614173228346in;height:1.8937007874015748in" />

- **ID** : numéro du programme horaire dans la liste.

- **Enable** : active le programme horaire.

- **Start time** : réglez l’heure d’activation de la sortie OUT (heure de début du programme horaire).

- **Stop time** : réglez l’heure de désactivation de la sortie OUT (heure de fin du programme horaire).
- **Mon – Sun** : vous pouvez cocher les jours de la semaine où la sortie OUT doit être activée / désactivée.

**Onglet « Thermostat »**

<img alt="Capture de la fenêtre PGM de TrikdisConfig, onglet Thermostat ouvert, avec les lignes de thermostats : numéro de PGM, action, case Active, numéro de sonde et colonnes de température." src="./image67.webp" style="width:7.086614173228346in;height:1.9094488188976377in" />

- **ID** : numéro du thermostat dans la liste.

- **PGM No.** : indiquez le numéro de la sortie PGM que le thermostat commandera.

- **Action** : indiquez le mode de fonctionnement du thermostat : chauffage ou refroidissement.

- **Active** : si la case est cochée, le thermostat fonctionne avec la sonde de température choisie, selon la température réglée.

- **Sensor No** : affectez une sonde de température à un thermostat.

- **Temperature** : réglez la température que le thermostat maintient.

**Onglet « SMS & Call reporting »**

<img alt="Capture de la fenêtre PGM de TrikdisConfig, onglet SMS & Call reporting ouvert, avec un tableau d’événements PGM, les textes SMS et les cases SMS/Call de « User 2 »." src="./image68.webp" style="width:7.086614173228346in;height:1.905511811023622in" />

Cette fenêtre ne s’affiche que si au moins un numéro de téléphone d’utilisateur est saisi dans la fenêtre « Users & Reporting ».

- **PGM** : numéro de la sortie OUT et type d’événement d’activation / désactivation (« Event » : événement d’activation de la sortie OUT ; « Restore » : événement de désactivation de la sortie OUT).

- **SMS text** : nom de l’événement d’activation / désactivation de la sortie OUT utilisé dans les SMS d’événements.

- **User / SMS and Call** : choisissez les utilisateurs à informer par SMS et (ou) par appel téléphonique lorsque la sortie OUT est activée / désactivée.

### Fenêtre Sensors

<img alt="Capture de la fenêtre Sensors de TrikdisConfig avec huit sondes et une liste déroulante Module type ouverte, qui propose notamment Disable, In1-In4 Voltage et Dallas 1W sensor, à côté des colonnes de numéro de série, nom, max/min et high/low." src="./image69.webp" style="width:7.086614173228346in;height:2.090551181102362in" />

- **ID** : numéro de la sonde dans la liste.

- **Module type** : la sonde de température choisie est affectée à l’ID.

- **Serial No.** : numéro de série de la sonde de température lu par la centrale.

- **Sensor name** : donnez un nom à la sonde de température.

- **Max** : lorsque la température est supérieure à ce réglage, un message d’événement est généré. Pour qu’un message d’événement soit généré, la case « **High** » doit être cochée.

- **Min** : lorsque la température est inférieure à ce réglage, un message d’événement est généré. Pour qu’un message d’événement soit généré, la case « **Low** » doit être cochée.

### Fenêtre System events

**Onglet « Events »**

<img alt="Capture de la fenêtre System events de TrikdisConfig, onglet Events ouvert, avec des événements comme RS485 fault, température haute/basse, GSM jamming et AC fault, et les colonnes enable, CMS, protocole, code CID et texte SMS." src="./image70.webp" style="width:7.086614173228346in;height:2.283464566929134in" />

- **ID** : numéro de l’événement dans la liste.

- **Event name** : nom de l’événement.

- **Enable** : active la reconnaissance de l’événement.

- **CMS/Prot.** : les messages de l’événement choisi sont envoyés au CTS et (ou) au cloud Protegus.

- **CID code** : code Contact ID de l’événement.

- **SMS event text** : texte du SMS de l’événement.

- **SMS restore text** : texte du SMS de rétablissement de l’événement.

**Onglet « SMS & Call reporting »**

<img alt="Capture de la fenêtre System events de TrikdisConfig, onglet SMS & Call reporting ouvert, avec des événements comme batterie faible, test périodique, système désarmé/armé et défaut d’un dispositif RS485, et les cases SMS/Call de « User 2 »." src="./image71.webp" style="width:7.086614173228346in;height:2.283464566929134in" />

Cet onglet ne s’affiche que si au moins un numéro de téléphone d’utilisateur est saisi dans la fenêtre « Users & Reporting ».

- **ID** : numéro de l’événement et mot d’identification (*Event*, *Restore*).

- **Event SMS text** : texte utilisé dans les SMS d’événements.

- **User / SMS and Call** : choisissez comment informer les utilisateurs de chaque type d’événement : par SMS et (ou) par appel téléphonique.

### Fenêtre Events Log

<img alt="Capture de la fenêtre Events Log de TrikdisConfig avec la liste des événements journalisés (numéro, horodatage, code CID, définition de l’événement) et les boutons Read Log et Clear Log." src="./image72.webp" style="width:7.086614173228346in;height:2.452755905511811in" />

- Bouton **Read Log** : lit les entrées du journal des événements dans la mémoire du dispositif.

- Bouton **Clear Log** : efface les entrées du journal des événements dans la mémoire du dispositif.

- Le tableau indique l’« **Event No.** », l’heure (« **Time** »), le code « **CID** » et la définition de l’événement (« **Event definition** »). Le « **Events Log** » peut afficher jusqu’à 1000 événements enregistrés dans la mémoire de la CG17.

### Rétablissement des paramètres d’usine

Pour rétablir les paramètres d’usine de la centrale, cliquez sur le bouton « **Restore** » de TrikdisConfig**.**

<img alt="Barre d’état de TrikdisConfig avec le bouton Restore en surbrillance à côté de Default settings, le bouton SET des paramètres du transmetteur avec un numéro IMEI/Unique ID, et les champs d’information du dispositif : Device, SN, BL, FW, HW, State et Role." src="./image73.webp" style="width:7.086614173228346in;height:1.0748031496062993in" />

## Commande à distance

### Commande avec l’application *Protegus2*

Avec Protegus2, les utilisateurs peuvent commander leur système d’alarme à distance. Ils peuvent aussi consulter l’état du système et recevoir les notifications des événements du système.

1.  Téléchargez et lancez l’application Protegus2, ou utilisez la version navigateur [www.protegus.app](https://www.protegus.app).

    <div style="margin: 20px 0; text-align: center;">
      <a href="https://play.google.com/store/apps/details?id=lt.apps.protegus2" target="_blank" style="display: inline-block; margin-right: 10px;">
        <img src="./protegus-android.webp" alt="Badge « Disponible sur Google Play » pour télécharger l’application Protegus2 Android." style="height:50px;">
      </a>
      <a href="https://www.protegus.app" target="_blank" style="display: inline-block; margin-right: 10px;">
        <img src="./protegus-web.webp" alt="Logo Protegus web : une spirale bleue et le texte « protegus web »." style="height:50px;">
      </a>
      <a href="https://apps.apple.com/us/app/protegus-2/id1555450252" target="_blank" style="display: inline-block;">
        <img src="./protegus-ios.webp" alt="Badge « Télécharger dans l’App Store » pour télécharger l’application Protegus2 iOS." style="height:50px;">
      </a>
    </div>

2. Connectez-vous avec votre nom d’utilisateur et votre mot de passe, ou inscrivez-vous et créez un compte.

2.  Touchez **Ajouter un système** (Add new system) et saisissez le code IMEI de la *CG17* dans le champ **Identifiant unique** (Unique ID). Vous trouverez ce numéro sur le dispositif ou sur l’étiquette de l’emballage.

<img alt="Protegus2, écran de scan du QR code, avec une info-bulle qui pointe vers le champ Unique ID/IMEI et explique où trouver le code IMEI, et un cadre rouge qui indique l’emplacement du QR code sur un exemple d’étiquette de produit en dessous." src="./image80.webp" style="width:2.811023622047244in;height:3.8464566929133857in" />

!!! warning "Important"
    Lors de l’ajout de la CG17 à Protegus2 :

    1.  Le service cloud Protegus doit être activé. La procédure d’activation du
        service est décrite au chapitre 4.4 **« Fenêtre Users & Reporting »
        (groupe de paramètres « Cloud application »)** ;

    2.  Une carte SIM activée doit être insérée et son code PIN doit être
        saisi ou désactivé ;

    3.  L’alimentation doit être sous tension (le voyant « **POWER** » doit être vert
        fixe) ;

    4.  La centrale doit être connectée au réseau (le voyant « **NETWORK** » doit être vert
        fixe et clignoter en jaune).

    Si le voyant « **NETWORK** » ou « **DATA** » est jaune fixe, le dispositif ne peut pas
    se connecter au réseau GSM et (ou) à Protegus2.
#### Armement et désarmement du système d’alarme avec Protegus2

1.  Ouvrez l’application *Protegus2* et, dans la fenêtre du système, touchez le bouton « **ARM** ».

2.  Dans le menu, sélectionnez le mode que vous voulez activer et saisissez le code utilisateur.

3.  Lorsque le système change de mode, l’icône « **ARM** » change aussi.

<img alt="Protegus2, écran d’accueil du système CG17, avec un cadre rouge autour du bouton Arm à côté de l’état désarmé de la partition (Area) « 1 »." src="./image81.webp" style="width:2.7559055118110236in;height:2.3897637795275593in" />

#### Ajout d’autres utilisateurs dans Protegus2

Lancez l’application Protegus2 sur votre téléphone. Connectez-vous avec votre nom d’utilisateur et votre mot de passe.

1.  Touchez **Paramètres** (Settings).

<img alt="Protegus2, écran d’accueil du système CG17, avec un cadre rouge autour de l’icône de menu à trois points en haut à droite." src="./image82.webp" style="width:2.7559055118110236in;height:2.3858267716535435in" />

2.  Touchez **Configuration du système** (System configuration).

<img alt="Protegus2, écran d’accueil avec le menu « Edit home screen » ouvert et l’option « System configuration » en surbrillance." src="./image83.webp" style="width:2.7559055118110236in;height:2.3858267716535435in" />

3. Touchez **Utilisateurs** (Users).

<img alt="Protegus2, menu « Configure CG17 » qui liste les options de paramètres, avec « Users » en surbrillance en bas." src="./image84.webp" style="width:2.7559055118110236in;height:4.625984251968504in" />

4. Touchez **Ajouter un nouvel utilisateur** (Add new user).

<img alt="Protegus2, écran Users avec la liste du propriétaire et des administrateurs du dispositif, et le bouton d’ajout d’utilisateur (+) en surbrillance." src="./image85.webp" style="width:2.7559055118110236in;height:3.232283464566929in" />

5. Saisissez l’adresse e-mail ou le nom d’utilisateur.

6.  Saisissez le numéro de téléphone de l’utilisateur.

7.  Saisissez le code.

8.  Cochez la partition que l’utilisateur commandera.

9.  Cochez la sortie PGM que l’utilisateur commandera.

10.  Touchez **Ajouter un utilisateur** (Add user).

<img alt="Protegus2, formulaire « Add new user » avec les champs nom/e-mail, numéro de téléphone et code renseignés, les interrupteurs de permissions, un interrupteur d’accès aux partitions et le bouton « Add user » en surbrillance." src="./image86.webp" style="width:2.7559055118110236in;height:5.574803149606299in" />

11. Le nouvel utilisateur apparaît dans la liste des utilisateurs.

12. Touchez **Retour** (Back) pour revenir à la fenêtre principale.

<img alt="Protegus2, écran Users avec le deuxième administrateur du dispositif nouvellement ajouté dans la liste et la flèche de retour en surbrillance." src="./image87.webp" style="width:2.7559055118110236in;height:3.625984251968504in" />

### Commande par SMS

1.  **Armer ou désarmer le système d’alarme par SMS**

> #### ARM xxxxxx SYS:x
>
> #### DISARM xxxxxx SYS:x

| xxxxxx | mot de passe administrateur à 6 symboles (*par défaut : 123456*) |
|--------------|------------------------------------------------------|
| ***x***      | Numéro de la partition du système d’alarme (1-8)             |

1.  **Changer le mot de passe administrateur**

Pour des raisons de sécurité, changez le mot de passe SMS administrateur par défaut. Envoyez un SMS de ce format :

#### PSW 123456 xxxxxx

| 123456 | Mot de passe administrateur par défaut      |
|--------------|-------------------------------------|
| xxxxxx | Nouveau mot de passe administrateur à 6 symboles |

1.  **Autoriser d’autres utilisateurs à commander le système**

Seuls les numéros de téléphone de la liste des utilisateurs peuvent commander le système par SMS ou par appel téléphonique. Depuis un téléphone administrateur, envoyez des SMS contenant les numéros de téléphone et les noms d’autres personnes pour leur permettre de commander le système :

#### SETN xxxxxx PHONEx=+PHONENR#NAME

| xxxxxx | mot de passe administrateur à 6 symboles |
|----|----|
| ***x*** | Numéro de l’utilisateur dans la liste. (Si vous saisissez 1 comme numéro d’utilisateur, vous transférez vos droits d’administrateur à un autre utilisateur.) |
| PHONENR | Numéro de téléphone de l’utilisateur |
| NAME | Nom de l’utilisateur |

1.  **Réinitialiser les détecteurs de fumée**

Réinitialisez les détecteurs de fumée à distance par SMS :

#### FRS xxxxxx

!!! note
    mot de passe administrateur à 6 chiffres
!!! note
    La sortie OUT à laquelle les détecteurs d’incendie sont raccordés doit avoir le type
    « **Restore fire sensors** ». La sortie « **5 OUT** » a ce type par
    défaut.
#### Liste des commandes SMS

| Commande | Données | Description |
|---------|------|-------------|
| INFO |  | Demande d’informations sur la centrale. La réponse comprend le type de centrale, le numéro IMEI, le numéro de série et la version du firmware. / Ex. : INFO 123456 |
| RESET |  | Redémarre le dispositif. Ex. : RESET 123456 |
| OUTPUTx | ON | Active une sortie, « x » est le numéro de la sortie. Ex. : OUTPUT1 123456 ON |
|  | OFF | Désactive une sortie, « x » est le numéro de la sortie. / Ex. : OUTPUT1 123456 OFF |
| PULSE=ttt | Active une sortie pendant une durée donnée : « x » est le numéro de la sortie OUT et « ttt » un nombre à trois chiffres qui indique la durée de l’impulsion en secondes. |
| PULSE=ttt | Ex. : OUTPUT1 123456 PULSE=002 |
| PSW | New password | Change le mot de passe. Ex. : PSW 123456 654123 |
| TIME | YYYY/MM/DD,12:00:00 | Règle la date et l’heure. Ex. : TIME 123456 2018/01/03,12:23:00 |
| TXTA | Object name | Enregistre un nom d’objet. Ex. : TXTA 123456 House |
| TXTE | Z1= / ........ / Z12= | Personnalise le SMS d’alarme d’une zone : Z1...Z12 – numéro de la zone d’entrée. |
| TXTE | Z1= / ........ / Z12= | Ex. : TXTE 123456 Z1=ALARM in Zone1 |
| TXTR | Z1= / ........ / Z12= | Personnalise le texte de rétablissement d’une zone : Z1...Z12 – numéro de la zone d’entrée. / Ex. : TXTR 123456 Z1=Restore Zone1 |
| RDR | PhoneNR#SMStext | Transfère les SMS vers le numéro indiqué. Le numéro de téléphone doit commencer par le signe « + » et l’indicatif international du pays. |
| RDR | PhoneNR#SMStext | Ex. : RDR 123456 +37061234567#forwarded text |
| ASKI |  | Envoie un SMS avec l’état des entrées IN. Ex. : ASKI 123456 |
| ASKO |  | Envoie un SMS avec l’état des sorties OUT. Ex. : ASKO 123456 |
| ASKT |  | Envoie un SMS avec les valeurs de toutes les sondes de température. / Ex. : ASKT 123456 |
| DISARM | SYS:x | Désarme l’alarme, « x » est le numéro de la partition (1-8). / Ex. : DISARM 123456 SYS:1 |
| ARM | SYS:x | Arme l’alarme, « x » est le numéro de la partition (1-8). Ex. : ARM 123456 SYS:1 |
| FRS |  | Réinitialise la sortie du détecteur d’incendie, si la fonction « Restore fire sensors » est affectée à la sortie OUT. Ex. : FRS 123456 |
| SETN | PhoneX=PhoneNR#Name | Ajoute un numéro de téléphone et un nom d’utilisateur et les affecte à l’utilisateur « x ». « x » est la ligne du numéro de téléphone dans la liste. Le numéro de téléphone doit commencer par le symbole « + » et l’indicatif international du pays. Le numéro de téléphone et le nom d’utilisateur doivent être séparés par le symbole « # ». / Ex. : SETN 123456 PHONE5=+37061234567#JOHN |
|  | PhoneX=DEL | Supprime le numéro de téléphone et le nom de l’utilisateur. / Ex. : SETN 123456 PHONE5=DEL |
| UUSD | *Uusd code# | Envoie un code USSD à l’opérateur. Ex. : UUSD 123456 *245# |
| CONNECT | Protegus=ON | Se connecte au service cloud Protegus. / Ex. : CONNECT 123456 PROTEGUS=ON |
| CONNECT | Protegus=OFF | Se déconnecte du service cloud Protegus. |
| CONNECT | Code=123456 | Ex. : CONNECT 123456 PROTEGUS=OFF |
| CONNECT | IP=0.0.0.0:8000 | Code du service cloud Protegus. Ex. : CONNECT 123456 CODE=123456 |
| CONNECT | IP=0 | Définit l’adresse IP TCP et le port du canal de connexion au serveur principal. |
| CONNECT | ENC=123456 | Ex. : CONNECT 123456 IP=0.0.0.0:8000 |
| CONNECT | APN=Internet | Désactive le canal principal. Ex. : CONNECT 123456 IP=0 |
| CONNECT | USER=user | Clé de chiffrement TRK. Ex. : CONNECT 123456 ENC=123456 |
| CONNECT | PSW=password | Nom de l’APN. Ex. : CONNECT 123456 APN=INTERNET |
| CONNECT |  | Utilisateur de l’APN. Ex. : CONNECT 123456 USER=User |
| CONNECT |  | Mot de passe de l’APN. Ex. : CONNECT 123456 PSW=Password |
| SETHx | Ty=45 | Les réglages concernent le thermostat « x ». « x » est le numéro du thermostat, qui peut être 1, 2, 3, 4. |
| SETHx | Sy=2 | Règle la température du mode « y » (4 modes peuvent être affectés). / Ex. (affecter le premier thermostat au deuxième mode à +45 °C) : / SETH1 123456 T2=45 |
| SETHx | O=1 | Règle le numéro de la sonde de température du mode « y » (4 modes peuvent être affectés) qui sert à la mesure. / Ex. (affecter 2 sondes de température au deuxième thermostat pour le premier mode) : SETH2 123456 S1=2 |
| SETHx | A=2 | Une sortie OUT est affectée au thermostat (elle doit être réglée sur « Remote Control » ou « Thermostat »). / Ex. (affecter la première sortie au premier thermostat) : SETH1 123456 O=1 |
| SETHx | M=C | Indique la sonde de température de fonctionnement du thermostat (parmi les quatre sondes de température de fonctionnement du thermostat indiquées). / Ex. (affecter le premier thermostat à la troisième sonde de température du thermostat) : SETH1 123456 A=3 |
| SETHx |  | Le mode de fonctionnement du thermostat est réglé : C – refroidissement ; H – chauffage. / Ex. (régler le mode refroidissement pour le premier thermostat) : SETH1 123456 M=С |
| SETHx |  | Un seul SMS peut modifier un ou plusieurs réglages. Les réglages sont séparés par des virgules. / Ex. : SETH2 123465 T2=55,S3=5,A=3,O=1,M=H / Pour le deuxième thermostat : deuxième température de +55 °C ; le troisième mode fonctionne selon la sonde de température 5 ; une sonde de température du mode 3 est active ; sortie de commande 1 OUT affectée ; mode de fonctionnement du thermostat : chauffage. |
| ASKH |  | Envoie par SMS les réglages de tous les thermostats. Les informations de base sont : thermostat activé ou non, refroidissement ou chauffage, numéro du mode de thermostat actif et valeurs de toutes les températures réglées. / Ex. : ASKH 123456 |

### Commande par appel téléphonique

!!! note
    Si aucun utilisateur n’a été ajouté au système, le premier qui appelle la
    CG17 devient l’administrateur du système et sera le seul
    à pouvoir commander la CG17 par appel téléphonique et par commandes SMS. / Si
    vous voulez autoriser d’autres utilisateurs à commander le système par appel téléphonique,
    ajoutez-les avec TrikdisConfig ou par commandes SMS.
**Commandes de la CG17 par appel téléphonique**

Commande des sorties OUT par appel téléphonique :

1.  Si le système d’alarme comporte 1 partition ou si l’utilisateur n’a pas le droit de commander les sorties : appelez la CG17 ; la centrale refuse l’appel. Le mode de protection du système d’alarme passe à l’état opposé.

2.  Si l’utilisateur a le droit de commander les sorties OUT et que la sortie OUT est de type « Remote control » (avec TrikdisConfig), ou si le système d’alarme CG17 comporte 2 partitions ou plus : appelez la CG17. La CG17 décroche et vous pouvez composer des commandes avec le clavier du téléphone (voir le tableau ci-dessous).

    **Liste des commandes au clavier du téléphone mobile**

| Touches du clavier | Fonction | Description |
|------------------|----------|-------------|
| [1] | Changer le mode de protection | Fait passer le mode de protection à l’opposé du mode actuel. Ex. : 1 |
| [2][n° de sortie][#][n° d’état][*] | Commande la sortie OUT choisie | Commande une sortie OUT donnée. État : [0] – sortie désactivée ; [1] – sortie activée ; [2] – désactivée pendant la durée de l’impulsion ; [3] – activée pendant la durée de l’impulsion ; (la durée de l’impulsion se règle dans le logiciel TrikdisConfig, tableau « PGM ») [*] – ce symbole indique la fin de la commande. Ex. (activer la sortie 5OUT) : 21#1* Ex. (activer la sortie 6OUT pendant la « Pulse time » définie dans le tableau « PGM » de TrikdisConfig) : 22#3* |
| [6][n° de partition][#] | Arme la partition choisie du système d’alarme | Ex. (armer la partition 2) : 62# |
| [7][n° de partition][#] | Désarme la partition choisie du système d’alarme | Ex. (désarmer la partition 1) : 71# |

### Configuration à distance

!!! warning "Important"
    La configuration à distance ne fonctionne que si :

    1.  Le service « cloud Protegus » est activé. La procédure d’activation du
        service est décrite au chapitre 4.4 « Fenêtre **Users & Reporting** »
        (groupe de paramètres **« Cloud application »**) ;

    2.  Une carte SIM activée est insérée et son code PIN est saisi ou
        désactivé ;

    3.  L’alimentation est sous tension (le voyant « **POWER** » est vert fixe) ;

    4.  La centrale est connectée au réseau (le voyant « **NETWORK** » est vert fixe et
        clignote en jaune).
<img alt="Capture de la fenêtre principale de TrikdisConfig avec le champ « Unique ID » du groupe Remote access et le bouton « Configure » en surbrillance." src="./image88.webp" style="width:7.086614173228346in;height:2.4133858267716537in" />

1.  Téléchargez le logiciel TrikdisConfig sur [www.trikdis.com](http://www.trikdis.com) ([lien direct](https://drive.google.com/uc?export=download&id=1yXhcBs9oGJ6_qNTElp77_pmi1miGmpQV)).

2.  Assurez-vous que la centrale est connectée à Internet et que la connexion avec Protegus est activée.

3.  Lancez le logiciel de configuration TrikdisConfig et, dans le champ « **Unique ID** » du groupe « **Remote Access** », saisissez le numéro IMEI de votre CG17 (ce numéro figure sur les étiquettes au dos du dispositif et sur l’emballage).

4.  Dans le champ « **System Name** », donnez un nom à la CG17 portant cet IMEI. Cliquez sur « **Configure** ».

5.  Cliquez sur le bouton **Read [F4]** : le programme lit les valeurs des paramètres actuellement réglés dans la CG17. Si une fenêtre de saisie du « Administrator code » apparaît, saisissez le code « administrateur » à 6 symboles. Si vous voulez que le programme mémorise le code, cochez la case « **Remember password** » et cliquez sur le bouton **Write [F5]**.

6.  Effectuez les modifications souhaitées des paramètres de la CG17 et cliquez sur **Write [F5]**. Si vous voulez vous déconnecter de la CG17, cliquez sur « **Disconnect** » et quittez le programme TrikdisConfig.

### Commande à distance avec TrikdisConfig

1.  Téléchargez le logiciel de configuration TrikdisConfig sur [www.trikdis.com/](http://www.trikdis.com/lt) ([lien direct](https://drive.google.com/uc?export=download&id=1yXhcBs9oGJ6_qNTElp77_pmi1miGmpQV)) et installez-le.

2.  Assurez-vous que la centrale est connectée à Internet. Le service « cloud Protegus » doit être activé.

3.  Lancez le logiciel de configuration TrikdisConfig et, dans le champ « **Unique ID** » du groupe « Remote Access », saisissez le numéro IMEI de votre CG17 (ce numéro figure sur les étiquettes au dos du dispositif et sur l’emballage).

<img alt="Capture de la fenêtre principale de TrikdisConfig avec le champ « Unique ID » du groupe Remote access et le bouton « Control » en surbrillance." src="./image89.webp" style="width:7.086614173228346in;height:2.405511811023622in" />

4.  Cliquez sur « **Control** »**.**

5.  Saisissez le « **Self-service code** » (code par défaut : 123456) et cliquez sur le bouton « **OK** ».

<img alt="Capture de TrikdisConfig avec la boîte de dialogue « Access » qui demande le self-service code, le champ du code et le bouton « Ok » en surbrillance." src="./image90.webp" style="width:7.086614173228346in;height:2.405511811023622in" />

6. La fenêtre « **Remote control** » s’ouvre. Elle permet de commander les partitions (« **Area** ») de la centrale, de surveiller l’état des zones (« **Zone** »), de commander les sorties PGM (« **PGM outputs** ») et de surveiller la température (« **Temperature** »).

7.  Onglet « **Partitions** ». Appuyez sur le bouton « **Disarm** » (ou « **ARM** »), saisissez le code utilisateur : la partition de la centrale est désarmée (ou armée).

<img alt="Capture de l’onglet Partitions de la fenêtre Remote Control de la CG17, avec les huit partitions, leur état armé/désarmé et les boutons ARM/DISARM." src="./image91.webp" style="width:7.086614173228346in;height:3.688976377952756in" />

8. Onglet « **Zones** ». Cette fenêtre indique l’état des zones. Il est possible d’activer l’exclusion (Bypass) d’une zone.

<img alt="Capture de l’onglet Zones de la fenêtre Remote Control de la CG17, avec huit zones, leur état et les boutons Bypass ; une zone est affichée comme exclue." src="./image92.webp" style="width:7.086614173228346in;height:3.9015748031496065in" />

9. Onglet « **PGM outputs** ». Cette fenêtre permet de commander les sorties PGM réglées sur « **Remote control** ».

<img alt="Capture de l’onglet PGM outputs de la fenêtre Remote Control de la CG17, avec PGM10 (désactivée) et PGM12 (activée), leurs boutons On/Off et leurs champs de durée d’impulsion." src="./image93.webp" style="width:7.086614173228346in;height:3.5039370078740157in" />

10. Onglet « **Temperature** ». Cette fenêtre permet de surveiller les mesures des sondes de température.

<img alt="Capture de l’onglet Temperature de la fenêtre Remote Control de la CG17, avec les mesures de la sonde 3 (25,4 °C) et de la sonde 4 (26,0 °C), toutes deux à l’état normal." src="./image94.webp" style="width:7.086614173228346in;height:3.1338582677165356in" />

## Test de l’installation

Lorsque la configuration et l’installation sont terminées, testez le système :

1.  Vérifiez que l’alimentation est sous tension ;

2.  Vérifiez la connexion au réseau (voyant « **NETWORK** ») : un niveau de signal mobile suffisant est le niveau 5 (vert fixe pendant 4 secondes, puis cinq clignotements jaunes). Un niveau de signal 3G suffisant est le niveau 3 (vert fixe pendant 4 secondes, puis trois clignotements jaunes). Si le voyant rouge « **TROUBLE** » clignote 5 fois, choisissez un autre emplacement pour monter la CG17 ;

3.  Pour tester les entrées de la CG17, activez-les et vérifiez que les messages corrects parviennent aux destinataires ;

4.  Pour tester les sorties de la CG17, activez-les à distance et vérifiez que les messages corrects parviennent aux destinataires et que les sorties s’activent correctement ;

5.  Testez l’alarme pour vous assurer que le centre de télésurveillance reçoit correctement les événements.

## Mise à jour du firmware de la CG17

!!! note
    Après le raccordement de la CG17 à TrikdisConfig, le programme
    propose automatiquement de mettre à jour le firmware si une mise à jour est
    disponible. Une connexion Internet est nécessaire pour cette fonction. / Si
    un logiciel antivirus est installé sur votre ordinateur, il peut bloquer la fonction de
    mise à jour automatique du firmware. Dans ce cas, vous devrez
    reconfigurer votre logiciel antivirus.
Le firmware de la CG17 peut aussi être mis à jour ou modifié manuellement. Tous les paramètres précédents de la CG17 restent inchangés après une mise à jour. Si le firmware est installé manuellement, il peut être remplacé par une version plus récente ou plus ancienne.

Procédez ainsi :

1.  Lancez ***TrikdisConfig**.*

2.  Raccordez la CG17 à un ordinateur avec un câble USB Mini-B ou connectez-vous à la CG17 à distance. Si une version plus récente du firmware est disponible, le programme propose de l’installer.

3.  Ouvrez la fenêtre « **Firmware** ».

    <img alt="Capture de la page Firmware de TrikdisConfig avec les champs d’ouverture d’un fichier de firmware et d’un fichier d’image sonore, les boutons Update et la barre de progression." src="./image95.webp" style="width:7.086614173228346in;height:2.952755905511811in" />

4.  Cliquez sur le bouton « **Open firmware** » et choisissez le fichier de firmware requis.

5.  Cliquez sur le bouton de mise à jour **Update [F12]**.

6.  Attendez la fin de la mise à jour.

## Sommaire

## Consignes de sécurité

Le système d’alarme électronique contre l’intrusion ne doit être installé et entretenu que par du personnel qualifié.

Lisez attentivement ce manuel avant l’installation afin d’éviter les erreurs qui peuvent entraîner un dysfonctionnement, voire endommager l’équipement.

Coupez toujours l’alimentation avant d’effectuer tout raccordement électrique.

<img alt="Symbole d’une poubelle à roulettes barrée, qui indique que le dispositif ne doit pas être jeté avec les déchets ménagers." src="./image2.webp" style="width:0.3937007874015748in;height:0.4448818897637795in" /> Toute modification, transformation ou réparation non autorisée par le fabricant entraîne l’annulation de la garantie.
