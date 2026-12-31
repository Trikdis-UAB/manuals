# Transmetteur cellulaire G16T

<div style="text-align: center;">
  <img src="./image1.webp" alt="Photo du transmetteur TRIKDIS G16T, vue en biais. Connecteur SMA d’antenne sur le dessus ; voyants NETWORK, DATA, POWER, TROUBLE ; tension nominale « 10-18 V 0.5 A Max » ; bornier repéré +DC, -DC, TIP, RING, T-1/IN1, R-1/IN2, OUT, COM, A 485, B 485." width="400">
</div>

## Description 

Le transmetteur cellulaire G16T se raccorde à toute centrale d’alarme équipée d’un transmetteur téléphonique (ligne téléphonique) et compatible avec le protocole Contact ID transmis par tonalités DTMF.

Le transmetteur envoie au récepteur du centre de télésurveillance de la société de télésurveillance les informations complètes sur les événements.

Le transmetteur fonctionne avec l’application *Protegus*. Les utilisateurs commandent leur système d’alarme à distance et reçoivent des notifications sur les événements. L’application *Protegus* fonctionne avec toutes les centrales d’alarme, quel qu’en soit le fabricant, auxquelles le transmetteur est raccordé. Le transmetteur peut envoyer les notifications d’événements au centre de télésurveillance et fonctionner avec Protegus en même temps.

Les transmetteurs cellulaires G16T sont certifiés au plus haut niveau de sécurité, le grade 4 de la norme EN 50131.

### Caractéristiques

**Se raccorde au transmetteur téléphonique de la centrale :**

- Le transmetteur se raccorde au transmetteur téléphonique de la centrale avec 2 ou 4 fils.

- Avec un raccordement à 4 fils, la ligne téléphonique entre la centrale et le transmetteur est supervisée.

Envoie les événements au récepteur du centre de télésurveillance :

- Envoie les événements aux récepteurs logiciels ou matériels TRIKDIS, qui fonctionnent avec tout logiciel de télésurveillance.

- Peut envoyer les messages d’événements aux récepteurs SIA DC-09.

- Peut envoyer les messages d’événements aux récepteurs SUR-GARD. L’annexe contient un tableau de conversion des codes Contact ID en codes SIA.

- Surveille la liaison en envoyant une requête PING au récepteur IP toutes les 30 secondes (ou selon la période définie par l’utilisateur).

- Canal de secours, utilisé en cas de perte de la liaison avec le canal principal.

- Les événements peuvent être transmis au centre de télésurveillance par SMS. Le SMS est envoyé même si la connexion de données ne fonctionne plus sur le réseau de l’opérateur mobile.

- Avec les canaux de communication parallèles, les événements peuvent être envoyés à deux récepteurs en même temps.

- Lorsque le service *Protegus* est activé, les événements sont d’abord remis au centre de télésurveillance, puis seulement envoyés aux utilisateurs de l’application.


**Fonctionne avec l’application Protegus :**

- Notifications « *push* » et sonneries spéciales pour signaler les événements.

- Armement/désarmement à distance du système.

- Commande à distance des appareils raccordés (éclairage, portails, ventilation, chauffage, arrosage, etc.).

- Surveillance à distance de la température (avec les modules d’extension iO ou iO-WL).

- Droits différents pour l’administrateur, l’installateur et l’utilisateur.

- Les utilisateurs peuvent aussi être avertis des événements par SMS et par appels téléphoniques.

**Avertit les utilisateurs :**

- Les utilisateurs peuvent être avertis des événements non seulement par l’application Protegus, mais aussi par SMS et par appel.

**Sorties et entrées commandables :**

- 1 sortie, commandée par :

  - l’application Protegus ;

  - un SMS.

    - 2 entrées, de type configurable : NF ; NO ; NF/RFL ; NO/RFL ; NF/DRFL ; NO/DRFL.

    - Entrées et sorties commandables supplémentaires avec des modules d’extension iO filaires et sans fil.

**Configuration rapide :**

- Les paramètres peuvent être enregistrés dans un fichier et écrits rapidement dans d’autres transmetteurs.

- Deux niveaux d’accès pour configurer l’appareil : administrateur du centre de télésurveillance et installateur.

- Configuration et mises à jour du firmware à distance.

### Modèles de transmetteur 

Ce manuel concerne les modèles G16T suivants :

- G16T_321x : version 3, modem 2G, 1 carte SIM.

- G16T_331x : version 3, modem 3G, 1 carte SIM.

- G16T_341x : version 3, modem 4G, 1 carte SIM.

- G16_3M10 : version 3, 1 carte SIM, modem LTE CatM1 et EGPRS.

### Caractéristiques techniques 

| Paramètre | Description |
|----|----|
| Raccordement à la centrale | Transmetteur téléphonique (contacts TIP RING) |
| Entrées | 2 entrées de type configurable, NF ; NO ; NF/​RFL ; NO/​RFL ; NF/​DRFL ; NO/​DRFL /​ Extensible avec les modules d’extension de la série iO |
| Sortie | 1, de type OC, jusqu’à 0,15 A, 30 V max /​ Extensible avec les modules d’extension de la série iO |
| Fréquences du modem 2G | 850 /​ 900 /​ 1800 /​ 1900 MHz |
| Fréquences du modem 3G | 800 /​ 850 /​ 900 /​ 1900 /​ 2100 MHz |
| Fréquences du modem 4G | Selon la région |
| Tension d’alimentation | 10-18 V DC |
| Consommation | 60-100 mA (en veille) /​ Jusqu’à 250 mA (pendant l’envoi de données) |
| Protocoles de transmission | TRK, DC-09_2007, DC-09_2012, TL150 |
| Chiffrement des messages | AES 128 |
| Modification des paramètres | Avec le logiciel TrikdisConfig, à distance ou en local par le port USB Mini-B /​ À distance par SMS |
| Conditions d’utilisation | Température de -10 °C à 50 °C, humidité relative jusqu’à 80 % à +20 °C |
| Dimensions du transmetteur | 92 x 62 x 26 mm |
| Poids | 80 g |

### Éléments du transmetteur 

1.  Connecteur SMA de l’antenne cellulaire

2.  Voyants

3.  Encoche d’ouverture du boîtier (face avant)

4.  Bornier pour les raccordements externes

5.  Port USB Mini-B pour la programmation du transmetteur

6.  Logement de la carte SIM

<img alt="Éléments du transmetteur G16T avec repères numérotés. À gauche, le boîtier fermé : 1 connecteur SMA de l’antenne cellulaire, 2 voyants (NETWORK, DATA, POWER, TROUBLE), 3 encoche d’ouverture du boîtier (face avant). À droite, le boîtier ouvert avec la carte électronique : 4 bornier pour les raccordements externes, 5 port USB Mini-B pour la programmation du transmetteur, 6 logement de la carte SIM." src="./image4.webp" style="width:4.052083333333333in;height:2.516023622047244in" />

### Fonction des bornes 

| Borne | Description |
|----|----|
| +DC | Alimentation +10 V/​+18 V |
| -DC | Alimentation 0 V |
| TIP | Borne à raccorder à la borne TIP de la centrale d’alarme |
| RING | Borne à raccorder à la borne RING de la centrale d’alarme |
| T-1 /​ IN1 | Borne de supervision de la ligne téléphonique ou borne d’entrée, de type configurable : NF ; NO ; NF/​RFL ; NO/​RFL ; NF/​DRFL ; NO/​DRFL |
| R-1 /​ IN2 | Borne de supervision de la ligne téléphonique ou borne d’entrée, de type configurable : NF ; NO ; NF/​RFL ; NO/​RFL ; NF/​DRFL ; NO/​DRFL |
| OUT | Borne de sortie (type OC), courant jusqu’à 0,15 A |
| COM | Borne commune (négatif) |
| A 485 | Contact A du bus *RS485* |
| B 485 | Contact B du bus *RS485* |

### Signalisation par voyants 

#### NETWORK

| État du voyant | Description |
| --- | --- |
| Éteint | Pas de connexion au réseau mobile. |
| Jaune clignotant | Connexion au réseau mobile en cours. |
| Vert fixe avec clignotements jaunes | Le transmetteur est connecté au réseau mobile. Un niveau de signal cellulaire suffisant correspond au niveau 5 en 2G (cinq clignotements jaunes) et au niveau 3 en 3G/4G (trois clignotements jaunes). |

#### DATA

| État du voyant | Description |
| --- | --- |
| Éteint | Aucun événement en attente d’envoi. |
| Vert fixe | Des événements non envoyés sont stockés dans la mémoire tampon. |
| Vert clignotant | *(Mode configuration)* Transfert de données vers/depuis le transmetteur en cours. |

#### POWER

| État du voyant | Description |
| --- | --- |
| Éteint | L’alimentation est coupée ou débranchée. |
| Vert fixe | L’alimentation est présente, avec une tension suffisante. |
| Jaune fixe | La tension d’alimentation est insuffisante (≤ 11,5 V). |
| Vert fixe et jaune clignotant | *(Mode configuration)* Le transmetteur est prêt à être configuré. |
| Jaune fixe (mode configuration) | *(Mode configuration)* Pas de connexion avec l’ordinateur. |

#### TROUBLE

| État du voyant | Description |
| --- | --- |
| Éteint | Aucun problème de fonctionnement. |
| 1 clignotement rouge | Carte SIM introuvable. |
| 2 clignotements rouges | Problème de code PIN de la carte SIM (code PIN incorrect). |
| 3 clignotements rouges | Problème de programmation (pas d’APN). |
| 4 clignotements rouges | Problème d’enregistrement sur le réseau mobile. |
| 5 clignotements rouges | Problème d’enregistrement sur le réseau de données mobiles. |
| 6 clignotements rouges | Pas de connexion avec le récepteur. |
| 7 clignotements rouges | Liaison perdue avec la centrale. |
| Rouge clignotant | *(Mode configuration)* Défaut de mémoire. |
| Rouge fixe | *(Mode configuration)* Le firmware est corrompu. |

!!! note
    Les lignes marquées « (Mode configuration) » s’appliquent tant que le transmetteur est raccordé à un ordinateur par un câble USB. Débranchez le câble USB avant de vérifier les voyants ou la connexion.

### Schéma fonctionnel d’utilisation du transmetteur G16T 

<img alt="Schéma fonctionnel d’utilisation du G16T : de la centrale d’alarme au transmetteur 2G/3G/LTE. Le transmetteur envoie, par GSM, des appels et des SMS vers un téléphone équipé du logiciel Protegus ; par GPRS, vers Internet, d’où le serveur Protegus joint ce même téléphone et une liaison bidirectionnelle mène au récepteur ; et par GSM directement vers le récepteur. Le récepteur, au centre de télésurveillance de la société de télésurveillance, alimente le logiciel de télésurveillance Monas MS." src="./image5.webp" style="width:7.0875in;height:2.970138888888889in" />

!!! note
    Avant de commencer, assurez-vous de disposer des éléments suivants :
    
    1.  Câble USB (type Mini-B) pour la configuration.
    
    2.  Câble d’au moins 4 fils pour raccorder le transmetteur à la centrale.
    
    3.  Tournevis plat de 2,5 mm.
    
    4.  Antenne cellulaire à gain suffisant si la couverture réseau est
        faible à l’endroit de l’installation.
    
    5.  Carte Nano-SIM activée (la demande de code PIN peut être désactivée).
    
    6.  Manuel d’installation de la centrale concernée.
    
    Commandez les composants nécessaires séparément auprès de votre distributeur local.
## Configuration rapide avec le logiciel *TrikdisConfig* 

1.  Téléchargez le logiciel de configuration TrikdisConfig sur [www.trikdis.com](http://www.trikdis.com) ([lien direct](https://drive.google.com/uc?export=download&id=1yXhcBs9oGJ6_qNTElp77_pmi1miGmpQV)) et installez-le.

2.  Ouvrez le boîtier du G16T avec un tournevis plat, comme indiqué ci-dessous :

<img alt="Trois dessins au trait montrant comment ouvrir le boîtier du G16 avec un tournevis plat : faire levier sur la languette du capot avant, puis sur le verrou latéral, et un détail du connecteur USB Mini-B interne." src="./image6.webp" style="width:6.7204724409448815in;height:1.779527559055118in" />

3.  Raccordez le G16T à l’ordinateur avec un câble USB Mini-B.

2.  Lancez TrikdisConfig. Le logiciel reconnaît automatiquement le transmetteur raccordé et ouvre une fenêtre de configuration.

3.  Cliquez sur **Read [F4]** pour lire les paramètres du transmetteur. Si le code est demandé, saisissez dans la fenêtre qui s’affiche le code à 6 chiffres de l’administrateur ou de l’installateur.

Les paramètres à définir pour que le transmetteur commence à envoyer des événements au centre de télésurveillance et pour que la centrale d’alarme puisse être commandée avec l’application Protegus sont décrits ci-dessous.

### Paramètres de connexion à l’application Protegus 

**Dans la fenêtre « User reporting », onglet « PROTEGUS Cloud » :**

<img alt="Fenêtre User reporting de TrikdisConfig 1.66.35 (G16T_3210), onglet PROTEGUS Cloud, avec repères numérotés : 1 case Enable connection (cochée), 2 champ PROTEGUS Cloud access Code (masqué, 6 caractères)." src="./image7.webp" style="width:7.082677165354331in;height:1.7913385826771653in" />

1.  Cochez la case **Enable connection** pour activer la connexion à Protegus Cloud.

2.  Vous pouvez modifier le **Protegus Cloud access Code** de connexion à Protegus si vous voulez que les utilisateurs doivent le saisir lors de l’ajout du système à l’application Protegus (mot de passe par défaut : 123456).

**Dans la fenêtre « SIM card » :**

<img alt="Fenêtre SIM card de TrikdisConfig, avec repères numérotés : 3 champ SIM card PIN (masqué), 4 champ APN indiquant internet." src="./image8.webp" style="width:7.082677165354331in;height:2.062992125984252in" />

3. Saisissez le code **SIM** **card** **PIN**.

2.  Modifiez le nom de l’**APN**. L’**APN** se trouve sur le site de l’opérateur de la carte SIM (« internet » est universel et fonctionne sur les réseaux de nombreux opérateurs).

Une fois la configuration terminée, cliquez sur le bouton **Write [F5]** et débranchez le câble USB.

!!! note
    Pour plus d’informations sur les autres paramètres du G16T dans
    TrikdisConfig, voir le chapitre **6 Description des fenêtres de TrikdisConfig**.
!!! warning "Important"
    N’oubliez pas d’activer le transmetteur téléphonique de la centrale d’alarme et de le
    configurer correctement, afin que la centrale envoie les événements. La
    programmation de la centrale est décrite au chapitre **4 Programmation de la centrale**.
### Paramètres de connexion au centre de télésurveillance 

**Dans la fenêtre « System settings » :**

<img alt="Fenêtre System settings de TrikdisConfig, groupe General, avec le repère 1 sur le champ Object ID, de valeur 1111." src="./image9.webp" style="width:7.078740157480315in;height:2.0866141732283463in" />

1.  Saisissez le numéro **Object ID** (numéro de compte) fourni par le centre de télésurveillance (4 caractères, 0-9, A-F. **N’utilisez pas les Object ID FFFE et FFFF**).

**Dans la fenêtre « CMS reporting », réglages du « Primary channel » :**

<img alt="Fenêtre CMS reporting de TrikdisConfig, onglet CMS settings, colonne Primary channel, avec repères numérotés : 2 Communication type (IP), 3 Protocol (TRK), 4 TRK encryption key (masquée), 5 Domain or IP (vide), 6 Port (vide), 7 TCP or UDP (TCP), 8 une accolade sur tout le groupe Primary channel Backup (réglé sur Disable, avec ses champs Protocol, TRK encryption key masquée, Domain or IP, Port, TCP or UDP), 9 Backup SMS reporting number (vide). La colonne Parallel channel est visible à droite, sans repère." src="./image10.webp" style="width:7.078740157480315in;height:3.858267716535433in" />

2. **Communication type** : sélectionnez le mode de connexion **IP** (nous déconseillons le SMS comme canal principal).

2.  **Protocol** : sélectionnez le type de protocole des messages d’événements : **TRK** (vers les récepteurs TRIKDIS), **DC-09_2007** ou **DC-09_2012** (vers les récepteurs universels), **TL150** (vers les récepteurs SUR-GARD).

3.  **TRK encryption key** : saisissez la clé de chiffrement définie dans le récepteur.

4.  **Domain or IP** : saisissez le domaine ou l’adresse IP du récepteur.

5.  **Port** : saisissez le numéro de port réseau du récepteur.

6.  **TCP or UDP** : choisissez le protocole de transmission des événements (**TCP** ou **UDP**).

!!! note
    Pour une communication avec le centre de télésurveillance par **SMS**, il suffit de définir la clé de chiffrement (**Encryption key**) et le numéro de téléphone (**Phone number**). Les SMS ne peuvent être reçus que par les récepteurs TRIKDIS : récepteur IP/SMS RL14, récepteur multicanal
    RM14 et récepteur SMS GM14. / Si vous avez sélectionné le protocole
    **DC-09**, saisissez en plus les numéros d’objet, de ligne et de récepteur dans l’onglet
    **Settings** de la fenêtre **CMS reporting**.
8. (Recommandé) Configurez les réglages **Primary channel Backup**.

9.  (Recommandé) Saisissez le **Backup SMS reporting number.**

**Dans la fenêtre « SIM card » :**

<img alt="Fenêtre SIM card de TrikdisConfig, avec repères numérotés : 10 champ SIM card PIN (masqué), 11 champ APN indiquant internet." src="./image11.webp" style="width:7.082677165354331in;height:2.043307086614173in" />

10. Saisissez le code **SIM card PIN**.

11. Modifiez le nom de l’**APN**. L’**APN** se trouve sur le site de l’opérateur de la carte SIM (« internet » est universel et fonctionne sur les réseaux de nombreux opérateurs).

Une fois la configuration terminée, cliquez sur **Write [F5]** et débranchez le câble USB.

!!! note
    Pour plus d’informations sur les autres paramètres du G16T dans
    TrikdisConfig, voir le chapitre **6 Description des fenêtres de TrikdisConfig**.
!!! warning "Important"
    N’oubliez pas d’activer le transmetteur téléphonique de la centrale d’alarme et de le
    configurer correctement, afin que la centrale envoie les événements. La
    programmation de la centrale est décrite au chapitre **4 Programmation de la centrale**.
## Installation et raccordement 

### Procédure d’installation 

1.  Retirez le capot supérieur et extrayez le bornier.

2.  Retirez la carte électronique.

3.  Fixez la partie inférieure à un endroit adapté avec des vis.

4.  Remettez la carte électronique dans le boîtier, puis enfichez le bornier.

5.  Vissez l’antenne cellulaire.

6.  Insérez la carte nano-SIM.

7.  Refermez le capot supérieur.

<img alt="Dessin au trait : à gauche, la carte électronique dans le boîtier, avec un verrou entouré sur son bord gauche et une flèche vers la gauche indiquant le sens de dégagement ; à droite, le fond du boîtier vide avec deux trous de fixation à vis entourés." src="./image12.webp" style="width:3.937007874015748in;height:2.015748031496063in" />

<img alt="Dessin au trait du logement de carte SIM de la carte électronique, avec une flèche indiquant l’insertion d’une carte nano-SIM dans le logement." src="./image13.webp" style="width:2.2913385826771653in;height:0.984251968503937in" />

!!! note
    Vérifiez que la carte SIM est activée. / Vérifiez que le service Internet mobile
    (données mobiles) est activé si l’application Protegus ou la connexion IP avec
    le centre de télésurveillance est utilisée. / Pour éviter de saisir le code PIN dans
    TrikdisConfig, insérez la carte SIM dans votre téléphone mobile et désactivez
    la demande de code PIN.
### Schémas de raccordement du transmetteur à la centrale d’alarme 

Raccordez le transmetteur à la centrale en suivant l’un des schémas ci-dessous.

#### Sans supervision de la ligne téléphonique

<img class="wiring-diagram" alt="Schéma de raccordement : centrale d’alarme vers G16T sans supervision de la ligne téléphonique. +AUX de la centrale vers +DC du G16T, -AUX vers -DC, TIP vers TIP, RING vers RING. Les bornes OUT, COM, A RS485, B RS485 du G16T ne sont pas raccordées." src="./wiring-tip-ring.webp" width="602" height="600" />

#### Avec supervision de la ligne téléphonique

<img class="wiring-diagram" alt="Schéma de raccordement : centrale d’alarme vers G16T avec supervision de la ligne téléphonique. +AUX de la centrale vers +DC du G16T, -AUX vers -DC, TIP vers TIP, RING vers RING, T-1 vers T1/IN1, R-1 vers R1/IN2. Les bornes OUT, COM, A RS485, B RS485 du G16T ne sont pas raccordées." src="./wiring-tip-ring-supervised.webp" width="602" height="600" />

### Schémas de raccordement à la zone clé de la centrale 

#### Sans supervision de la ligne téléphonique

<img class="wiring-diagram" alt="Schéma de raccordement : armement/désarmement de la centrale par sa zone clé, sans supervision de la ligne téléphonique. +AUX de la centrale vers +DC du G16T, -AUX vers -DC, TIP vers TIP, RING vers RING, et la zone clé de la centrale vers OUT du G16T. COM, A RS485, B RS485 ne sont pas raccordées." src="./wiring-keyswitch.webp" width="602" height="599" />

#### Avec supervision de la ligne téléphonique

<img class="wiring-diagram" alt="Schéma de raccordement : armement/désarmement de la centrale par sa zone clé, avec supervision de la ligne téléphonique. +AUX de la centrale vers +DC du G16T, -AUX vers -DC, TIP vers TIP, RING vers RING, T-1 vers T1/IN1, R-1 vers R1/IN2, et la zone clé de la centrale vers OUT du G16T. COM, A RS485, B RS485 ne sont pas raccordées." src="./wiring-keyswitch-supervised.webp" width="603" height="599" />

Suivez ces schémas si la centrale est armée/désarmée par la sortie PGM du G16T qui active/désactive la zone clé de la centrale.

!!! note
    Le transmetteur G16T a une sortie programmable OUT, qui peut
    commander une partition du système d’alarme. Dans la fenêtre
    « System settings » de TrikdisConfig, le mode de la sortie OUT1 doit être réglé sur **Remote control**
    (réglage par défaut).
### Schémas de raccordement des entrées 

Le transmetteur a deux bornes d’entrée (IN1, IN2) pour raccorder des circuits de type NO, NF, NO/RFL, NF/RFL, NO/DRFL, NF/DRFL. Réglage par défaut des entrées : NO. Le type d’entrée se modifie dans TrikdisConfig, fenêtre **System settings -> Input IN1-IN2 type**.

Raccordez l’entrée selon le type d’entrée choisi (NO, NF, NO/RFL, NF/RFL, NO/DRFL, NF/DRFL), comme indiqué dans les schémas ci-dessous :

#### Normalement ouvert (NO)

<img class="wiring-diagram" alt="Schéma de raccordement d’une entrée : contact normalement ouvert (NO) entre COM et INx. Court-circuit - alarme, ouvert - rétablissement." src="./wiring-input-no.webp" width="299" height="259" />

#### Normalement fermé (NF)

<img class="wiring-diagram" alt="Schéma de raccordement d’une entrée : contact normalement fermé (NF) entre COM et INx. Court-circuit - rétablissement, ouvert - alarme." src="./wiring-input-nc.webp" width="314" height="259" />

#### Normalement fermé avec résistance de fin de ligne de 10 kΩ (NF/RFL)

<img class="wiring-diagram" alt="Schéma de raccordement d’une entrée : contact NF avec une résistance de fin de ligne de 10k en série entre COM et INx (NF/RFL). Court-circuit - alarme, ouvert - alarme, 10k - rétablissement." src="./wiring-input-nc-eol.webp" width="327" height="359" />

#### Normalement ouvert avec résistance de fin de ligne de 10 kΩ (NO/RFL)

<img class="wiring-diagram" alt="Schéma de raccordement d’une entrée : contact NO avec une résistance de fin de ligne de 10k en parallèle entre COM et INx (NO/RFL). Court-circuit - alarme, ouvert - alarme, 10k - rétablissement." src="./wiring-input-no-eol.webp" width="313" height="436" />

#### Normalement ouvert avec résistance de fin de ligne de 10 kΩ et reconnaissance de l’autoprotection (NO/DRFL)

<img class="wiring-diagram" alt="Schéma de raccordement d’une entrée avec reconnaissance de l’autoprotection (NO/DRFL) : entre COM et INx, un contact d’autoprotection et une résistance de 10k en série, puis le contact NO avec une seconde résistance de 10k à ses bornes. Court-circuit - autoprotection, ouvert - autoprotection, 10k - alarme, 12k-25k - rétablissement." src="./wiring-input-no-deol.webp" width="398" height="447" />

#### Normalement fermé avec résistance de fin de ligne de 10 kΩ et reconnaissance de l’autoprotection (NF/DRFL)

<img class="wiring-diagram" alt="Schéma de raccordement d’une entrée avec reconnaissance de l’autoprotection (NF/DRFL) : entre COM et INx, un contact d’autoprotection et une résistance de 10k en série, puis le contact NF avec une seconde résistance de 10k à ses bornes. Court-circuit - autoprotection, ouvert - autoprotection, 10k - rétablissement, 15k-25k - alarme." src="./wiring-input-nc-deol.webp" width="403" height="447" />

!!! note
    Si vous devez raccorder davantage d’entrées ou de sorties au transmetteur, ou
    si vous voulez raccorder une sonde de température, raccordez un module d’extension
    de sorties TRIKDIS de la série iO, filaire ou sans fil.
### Schémas de raccordement d’un relais 

Avec les contacts d’un relais, vous pouvez commander (activer/désactiver) divers appareils électriques.

<img alt="Schéma de raccordement : +DC du G16T vers une borne de la bobine du relais, OUT vers l’autre borne de la bobine. Les contacts NF, C et NO du relais sont représentés en légende, sans autre raccordement." src="./image18.webp" style="width:2.6377952755905514in;height:0.9488188976377953in" />

### Schémas de raccordement des modules d’extension de la série iO 

Si vous devez raccorder davantage d’entrées ou de sorties au transmetteur, ou si vous voulez raccorder une sonde de température, raccordez un module d’extension de sorties TRIKDIS de la série iO, filaire ou sans fil.

<img alt="Schéma de raccordement : G16T avec des modules d’extension iO, iO-MOD et iO-8 sur un même bus, alimentés par la centrale. Alimentation : +AUX (+12 V) de la centrale vers +DC et -AUX de la centrale vers -DC du G16T, de l’iO, de l’iO-MOD et de l’iO-8. RS485 : A RS485 du G16T vers A (RS485) de l’iO, de l’iO-MOD et de l’iO-8, et B RS485 vers B (RS485) de chacun. Un module iO-WL est relié par liaison sans fil, jusqu’à 300 m ; ses +DC et -DC vont à une alimentation 12-28 V DC, 0,5 A, et ses +5 V, 1-Wire et COM vont à Vdd+, DQ et COM d’une sonde de température DS18B20 ou DS18S20." src="./image19.webp" style="width:7.0875in;height:3.48125in" />

### Schéma de raccordement du module WiFi *W485* 

Le module *W485* envoie les messages au centre de télésurveillance et à Protegus par un routeur Internet WiFi. Lorsque la connexion WiFi est disponible, le *G16T* envoie les messages d’événements par le module *W485*. Lorsque la connexion WiFi est interrompue, le *G16T* envoie les messages par GPRS. Lorsque la connexion WiFi est rétablie, le *G16T* reprend l’envoi par le *W485*. / La configuration du module WiFi *W485* pour fonctionner avec le *G16T* est décrite à la section 6.6 « Fenêtre RS485 modules ». / Insérez une carte SIM dans le transmetteur *G16T* pour que le *E485* fonctionne.

<img alt="Schéma de raccordement : alimentation externe (12 V DC, 0,5 A) vers +DC et -DC du G16T, partagée par des points de jonction vers +DC et -DC du W485. Liaison RS485 (jusqu’à 100 m) : A 485 du G16T vers A 485 du W485, B 485 du G16T vers B 485 du W485." src="./image20.webp" style="width:2.9325054680664917in;height:2.1975043744531932in" />

### Schéma de raccordement du module Ethernet *E485* 

Le module *E485* envoie les messages au centre de télésurveillance et à Protegus par une connexion Internet filaire. Avec le *E485* sur le *G16T*, les messages vers le centre de télésurveillance et vers *Protegus* passent par Internet filaire et Internet mobile n’est pas utilisé. Si la connexion Internet filaire est interrompue, le *G16T* envoie les messages par Internet mobile. Lorsque la connexion Internet filaire est rétablie, le *G16T* reprend l’envoi par le *E485*. / La configuration du module Ethernet *E485* pour fonctionner avec le *G16T* est décrite à la section 6.6 « Fenêtre RS485 modules ». / Insérez une carte SIM dans le transmetteur *G16T* pour que le *E485* fonctionne.

<img alt="Schéma de raccordement : alimentation externe (12 V DC, 0,5 A) vers +DC et -DC du G16T, partagée par des points de jonction vers +DC et -DC du E485. Liaison RS485 (jusqu’à 100 m) : A 485 du G16T vers A 485 du E485, B 485 du G16T vers B 485 du E485." src="./image21.webp" style="width:2.9600054680664916in;height:2.2300043744531934in" />

### Mise sous tension du transmetteur 

Pour démarrer le transmetteur, mettez sous tension l’alimentation de la centrale d’alarme. Les voyants du transmetteur G16T doivent indiquer ceci :

- le voyant « POWER » s’allume en vert lorsque l’alimentation est présente ;

- le voyant « NETWORK » s’allume en vert et clignote en jaune lorsque le transmetteur est enregistré sur le réseau.

!!! note
    Un niveau de signal cellulaire 2G suffisant correspond au niveau cinq (cinq clignotements jaunes du voyant « NETWORK »). Un niveau de signal 3G/4G suffisant
    correspond au niveau trois (trois clignotements jaunes du voyant « NETWORK »). / Si
    vous comptez moins de clignotements jaunes du voyant « NETWORK », le niveau du signal réseau
    est insuffisant. Nous recommandons de choisir un autre emplacement pour installer le
    transmetteur, ou d’utiliser une antenne cellulaire plus sensible. / Si vous voyez
    une autre signalisation des voyants, elle indique un défaut. Diagnostiquez-le en suivant
    le tableau de signalisation des voyants du chapitre **1.6 « Signalisation par voyants ».** / Si aucun voyant du G16T ne s’allume,
    vérifiez l’alimentation et les raccordements.
## Programmation de la centrale 

Pour que la centrale envoie les événements par son transmetteur téléphonique, celui-ci doit être activé et correctement configuré. En suivant le manuel de programmation de la centrale, configurez son transmetteur téléphonique :

1.  Activez le transmetteur téléphonique RTC de la centrale.

2.  Saisissez le numéro de téléphone du récepteur du centre de télésurveillance (vous pouvez utiliser n’importe quel numéro de plus de 2 chiffres. Le G16T décroche et répond quand la centrale appelle n’importe quel numéro de téléphone).

3.  Choisissez le mode DTMF.

4.  Sélectionnez le protocole de communication Contact ID.

5.  Saisissez le numéro de compte à 4 chiffres de la centrale.

La zone de la centrale à laquelle la sortie OUT du G16T est raccordée doit être réglée en zone clé pour armer/désarmer la centrale à distance.

!!! note
    La zone clé peut être impulsionnelle ou bistable. Par défaut, la
    sortie commandable OUT du G16T est réglée en mode impulsion de 3 secondes. Vous
    pouvez modifier la durée de l’impulsion ou passer en mode bistable dans les
    paramètres Protegus. Voir le chapitre **5.2 Paramètres supplémentaires pour
    armer/désarmer le système avec la zone clé de la centrale**.
### Programmation du transmetteur téléphonique Honeywell Vista 

À l’aide du clavier de la centrale, saisissez ces sections et réglez-les comme indiqué :

- \*41 : saisissez le numéro de téléphone du récepteur du centre de télésurveillance ;

- \*43 : saisissez le numéro de compte de la centrale ;

- \*47 : réglez Tone dial sur [1] et saisissez le nombre de tentatives d’appel ;

- \*48 : utilisez le réglage par défaut, \*48 doit être réglé sur 7 ;

- \*49 : message Split/Dual. \*49 doit être réglé sur 5 ;

- \*50 : temporisation d’envoi des événements d’alarme intrusion (facultatif). La valeur par défaut est [2,0]. Avec elle, la transmission du message d’événement est retardée de 30 secondes. Pour que le message soit envoyé immédiatement, réglez [0,0].

### Réglages spéciaux pour la centrale Honeywell Vista 48 

Pour utiliser le transmetteur G16T avec une centrale Honeywell Vista 48, réglez les sections suivantes comme indiqué :

| Section | Données                          | Section | Données | Section | Données |
|:-------:|----------------------------------|:-------:|:----:|:-------:|:----:|
|  \*41   | 1111 (numéro de téléphone du récepteur) |  \*60   |  1   |  \*69   |  1   |
|  \*42   | 1111                             |  \*61   |  1   |  \*70   |  1   |
|  \*43   | 1234 (numéro de compte de la centrale)      |  \*62   |  1   |  \*71   |  1   |
|  \*44   | 1234                             |  \*63   |  1   |  \*72   |  1   |
|  \*45   | 1111                             |  \*64   |  1   |  \*73   |  1   |
|  \*47   | 1                                |  \*65   |  1   |  \*74   |  1   |
|  \*48   | 7                                |  \*66   |  1   |  \*75   |  1   |
|  \*50   | 1                                |  \*67   |  1   |  \*76   |  1   |
|  \*59   | 0                                |  \*68   |  1   |         |      |

Une fois tous les réglages nécessaires effectués, il faut quitter le mode programmation. Saisissez \*99 au clavier.

## Commande à distance 

### Ajout du système de sécurité à l’application Protegus2 

Avec Protegus2, les utilisateurs peuvent commander leur système d’alarme à distance. Ils voient l’état du système et reçoivent des notifications sur les événements du système.

1.  Téléchargez et lancez l’application Protegus2, ou utilisez la version navigateur : [www.protegus.app](https://www.protegus.app).

    <div style="margin: 20px 0; text-align: center;">
      <a href="https://play.google.com/store/apps/details?id=lt.apps.protegus2" target="_blank" style="display: inline-block; margin-right: 10px;">
        <img src="./protegus-android.webp" alt="Disponible sur Google Play" style="height:50px;">
      </a>
      <a href="https://www.protegus.app" target="_blank" style="display: inline-block; margin-right: 10px;">
        <img src="./protegus-web.webp" alt="Ouvrir l’application web" style="height:50px;">
      </a>
      <a href="https://apps.apple.com/us/app/protegus-2/id1555450252" target="_blank" style="display: inline-block;">
        <img src="./protegus-ios.webp" alt="Télécharger dans l’App Store" style="height:50px;">
      </a>
    </div>


2.  Connectez-vous avec votre nom d’utilisateur et votre mot de passe, ou inscrivez-vous et créez un nouveau compte.

!!! warning "Important"
    Avant d’ajouter le G16T à Protegus2, vérifiez que :

    1.  la carte SIM insérée est activée et que son code PIN est saisi ou désactivé ;

    2.  « Protegus cloud » est activé. Voir le chapitre
        **[6.4](#64-fenetre-user-reporting) [Fenêtre « User reporting »](#64-fenetre-user-reporting)** ;

    3.  l’alimentation est raccordée (le voyant « POWER » est vert) ;

    4.  le transmetteur est enregistré sur le réseau (le voyant « NETWORK » est vert et
        clignote en jaune).
3. Touchez **Ajouter un système** (Add new system) et saisissez le numéro *ID unique/IMEI* (IMEI/Unique ID) du *G16T*. Ce numéro figure sur l’appareil et sur l’étiquette de l’emballage. Touchez **Suivant** (Next).

![Application Protegus2, page « Scan QR code » d’ajout d’un système : champ Unique ID/IMEI vide, OR, bouton Scan QR Code, message « Scan the QR code or fill in the text field. » et dessin de l’étiquette du produit avec son code QR en évidence. Boutons : Cancel, Next.](./protegus-app/g16t-add-system-qr-phone.webp){ .trik-mob-img }

4. Saisissez le **Nom** (Name) du système. Touchez **Suivant**.

![Application Protegus2, page « Add new system » : Name G16T, un cercle Background colour et Time zone Europe/Vilnius. Boutons : Cancel, Next.](./protegus-app/g16t-add-system-details-phone.webp){ .trik-mob-img }

### Paramètres supplémentaires pour armer/désarmer le système avec la zone clé de la centrale 

!!! warning "Important"
    La zone de la centrale à laquelle la sortie OUT du G16T est raccordée
    doit être réglée en mode zone clé.
Suivez les instructions ci-dessous si la centrale d’alarme est commandée par une sortie PGM du G16T qui active/désactive la zone clé de la centrale.

1.  Touchez **Continuer** (Continue).

![Application Protegus2, page « The system is not controlled remotely » : dessin d’un transmetteur à côté d’une personne perplexe, « What do you need to know! » et message indiquant que la sortie doit être raccordée à la borne d’entrée du système de sécurité et Protegus2 configurée pour armer ou désarmer le système. Bouton : Continue.](./protegus-app/g16t-add-system-indirect-phone.webp){ .trik-mob-img }

2. Saisissez le **Nom de la partition** (Area name). Activez la commande de la sortie PGM par l’application Protegus2.
3. Sélectionnez **Impulsion** (Pulse) ou **Bistable** (Level), selon la configuration du type de zone clé. Si nécessaire, vous pouvez modifier l’intervalle d’**impulsion**.

4.  Touchez **Enregistrer** (Save).

![Application Protegus2, page « Add new area » : Area number 1, Area name Home, « Autoarm this area when arming area » Not used, « Autodisarm when disarming area » désactivé, « Control with Protegus2 » activé, Assigned Output PGM1, Pulse sélectionné avec Pulse interval in seconds 3, Level non sélectionné. Boutons : Cancel, Save.](./protegus-app/g16t-add-system-area-phone.webp){ .trik-mob-img }

5. S’il existe une autre partition dans le système de sécurité, touchez **Cliquez pour ajouter une partition** (Click to add an area). La configuration de la sortie PGM est semblable à celle décrite ci-dessus.

6.  Une fois les réglages terminés, touchez le bouton **Sauter** (Skip).

![Application Protegus2, page « Areas » : partition Home, « Controlled with: PGM1 », avec un bouton de suppression ; en dessous, un bouton plus et « Click to add an area ». Boutons : Skip, Next.](./protegus-app/g16t-add-system-area-list-phone.webp){ .trik-mob-img }

### Armement/désarmement du système d’alarme avec Protegus2 

1.  Dans l’écran d’accueil du système (System Home Screen), touchez l’icône d’état **Désactiver** (Disarm).

2.  *Protegus2* reçoit un message indiquant le changement d’état du système de sécurité, et l’icône d’état change.

![Écran d’accueil de l’application Protegus2 pour le système G16T : Online, partition Home avec l’état Unknown et les boutons Arm et Disarm.](./protegus-app/g16t-add-system-dashboard-phone.webp){ .trik-mob-img }

### Configuration et commande par SMS 

Vous pouvez configurer et commander le transmetteur à distance par SMS.

Structure du message : Mot de passe `[space]` Commande `[space]` Données

Comme mot de passe, utilisez le **code administrateur** pour les commandes *INFO, RESET, OUTPUT1, CONNECT*, et le **code installateur** pour les commandes *INFO, RESET, OUTPUT1*.

#### Liste des commandes SMS

| Commande | Données | Description |
|---------|------|-------------|
| INFO |  | Demande d’informations sur l’appareil. La réponse indique : le type de transmetteur, le numéro IMEI, le numéro de série et la version du firmware. P. ex. : 123456 INFO |
| RESET |  | Redémarre l’appareil. P. ex. : 123456 RESET |
| OUTPUT1 | ON | Active OUTPUT1. P. ex. : 123456 OUTPUT1 ON |
| OUTPUT1 | OFF | Désactive OUTPUT1. P. ex. : 123456 OUTPUT1 OFF |
| OUTPUT1 | PULSE=tttt | Active la sortie en mode impulsion, pendant l’intervalle de temps indiqué (en secondes). / « tttt » est la durée de l’impulsion en secondes, exprimée sur quatre chiffres. / P. ex. : 123456 OUTPUT2 PULSE=0002 |
| CONNECT | Protegus=ON | Active l’accès au service Protegus. P. ex. : 123456 CONNECT PROTEGUS=ON |
| CONNECT | Protegus=OFF | Désactive l’accès au service Protegus. P. ex. : 123456 CONNECT PROTEGUS=OFF |
| CONNECT | IP=0.0.0.0:8000 | Définit l’adresse IP et le numéro de port du canal principal. / P. ex. : 123456 CONNECT IP=192.120.120.255:8000 |
| CONNECT | ENC=123456 | Définit la clé de chiffrement TRK. P. ex. : 123456 CONNECT ENC=123456 |
| CONNECT | APN=Internet | Définit le nom de l’APN. P. ex. : 123456 CONNECT APN=INTERNET |
| CONNECT | USER=user | Définit l’utilisateur de l’APN. P. ex. : 123456 CONNECT USER=User |
| CONNECT | PASS=password | Définit le mot de passe de l’APN. P. ex. : 123456 CONNECT PASS=Password |
| CONNECT | CP= | Désactive l’interface de ligne téléphonique (1 : désactivée ; 2 : activée). / P. ex. : 123456 CONNECT CP=2 |

Vous pouvez restreindre les numéros de téléphone dont le transmetteur accepte les commandes. Voir le chapitre **6.4 Fenêtre « User reporting »**, **onglet « Control by SMS »**.

## Description des fenêtres de TrikdisConfig 

### Barre d’état de *TrikdisConfig* 

Après avoir raccordé le G16T et cliqué sur **Read [F4]**, ***TrikdisConfig*** affiche dans la barre d’état les informations sur l’appareil connecté :

<img alt="Barre d’état de TrikdisConfig affichée après un clic sur Read F4 : champ IMEI/Unique ID, Status (reading done), Device G16T_3210, champ SN, BL 1.06, FW 1.41, HW 0.01, State HID, niveau d’accès Administrator." src="./image31.webp" style="width:7.066929133858268in;height:0.6259842519685039in" />

| Élément        | Description                                        |
|----------------|----------------------------------------------------|
| IMEI/​Unique ID | Numéro IMEI de l’appareil                          |
| Status         | État de fonctionnement                             |
| Device         | Type d’appareil (G16T doit s’afficher)             |
| SN             | Numéro de série de l’appareil                      |
| BL             | Version du bootloader                              |
| FW             | Version du firmware de l’appareil                  |
| HW             | Version matérielle de l’appareil                   |
| State          | Mode de connexion au logiciel (par USB ou à distance) |
| Administrator  | Niveau d’accès (affiché une fois le code d’accès validé) |

Après un appui sur **Read [F4]**, le logiciel lit et affiche les paramètres enregistrés dans le ***G16T*.** Définissez les paramètres nécessaires d’après les descriptions des fenêtres de TrikdisConfig ci-dessous.

###  Fenêtre « System settings » 

<img alt="Fenêtre System settings de TrikdisConfig. Groupe General : Object ID 1111, Security panel model 2. INTERFACE DTMF, Dial tone frequency 425 Hz activé, Line supervision décoché, Input IN1-IN2 type NO, Output OUT1 mode Remote control, Time set Cloud application. Groupe Access : Administrator code 123456, Installer code 654321, Only an administrator can restore coché, Allow installer to change activé pour Account number, CMS reporting, User reporting, SIM card, Event summary." src="./image32.webp" style="width:7.082677165354331in;height:3.0669291338582676in" />

**Groupe de paramètres « General »**

- **Object ID** : si les événements sont envoyés au centre de télésurveillance, saisissez le numéro de compte fourni par le centre de télésurveillance (nombre hexadécimal de 4 caractères, 0-9, A-F. **N’utilisez pas les Object ID FFFE et FFFF**).

- **Use security panel account ID** : si la case est cochée, le transmetteur envoie les événements avec le numéro de compte saisi dans la centrale à la place de la valeur du champ **Object ID**.

- **Wait acknowledgment from CMS** : si la case est cochée, après l’envoi de chaque événement le transmetteur attend l’accusé de réception du récepteur IP indiquant qu’il a bien reçu le message d’événement. Si le transmetteur ne reçoit pas l’accusé de réception, il ne génère pas le signal de fin de communication (« kiss-off »). Faute de « kiss-off », le transmetteur téléphonique de la centrale retransmet le message d’événement à plusieurs reprises.

- **Security panel model** : active/désactive l’interface téléphonique DTMF du transmetteur.

- **Dial tone frequency** : fréquence à laquelle le G16T communique avec le transmetteur téléphonique de la centrale.

- **Line supervision** : si cette case est cochée, la liaison téléphonique entre le transmetteur et la centrale est supervisée. Pour que la supervision fonctionne, le transmetteur téléphonique de la centrale doit être raccordé au G16T avec 4 fils (voir le chapitre **3.2 Schémas de raccordement du transmetteur à la centrale d’alarme**).

- **Input IN1-IN2 type** : sélectionnez le type d’entrée dans la liste (NO, NC, NO/EOL, NC/EOL, NO/DEOL, NC/DEOL).

- **Output OUT1 mode** : sélectionnez le mode de fonctionnement de la sortie dans la liste.

- **Time set** : sélectionnez le serveur à utiliser pour la synchronisation de l’heure.

**Groupe de paramètres « Access »**

- **Administrator code** : donne accès à tous les champs de configuration (code par défaut : 123456).

- **Installer code** : permet de modifier uniquement les champs autorisés par l’administrateur (code par défaut : 654321).

- **Only an administrator can restore** : si la case est cochée, les paramètres d’usine ne peuvent être rétablis qu’en saisissant le code administrateur.

- **Allow installer to change** : l’administrateur peut préciser les paramètres que l’installateur peut modifier.

###  Fenêtre « CMS reporting » 

**Onglet « CMS settings »**

<img alt="Fenêtre CMS reporting de TrikdisConfig, onglet CMS settings. Primary channel : Communication type IP, Protocol TRK, TCP or UDP TCP, Primary channel Backup désactivé. Parallel channel : Communication type IP, Protocol TRK, TCP or UDP TCP, Parallel channel Backup réglé sur IP avec Protocol TRK, TCP or UDP TCP." src="./image33.webp" style="width:7.082677165354331in;height:4.05511811023622in" />

Le transmetteur envoie les événements au centre de télésurveillance par Internet mobile (IP) ou par SMS.

Les événements peuvent être envoyés par plusieurs canaux de communication. Les canaux de communication principal et parallèle peuvent fonctionner simultanément ; le transmetteur peut ainsi envoyer les événements à deux récepteurs en même temps. Des canaux de secours peuvent être affectés au canal principal comme au canal parallèle ; ils sont utilisés lorsque la liaison par le canal principal ou parallèle est interrompue.

La communication est chiffrée et protégée par mot de passe. Un récepteur TRIKDIS est nécessaire pour recevoir les informations d’événements et les transmettre au logiciel de télésurveillance :

- Pour une connexion par IP : récepteur logiciel IPcom Windows/Linux, récepteur matériel IP/SMS RL14 ou récepteur multicanal RM14.

- Pour recevoir des SMS : récepteur matériel IP/SMS RL14, récepteur multicanal RM14 ou récepteur SMS GM14.

La communication par SMS est particulièrement utile comme canal de secours, car elle fonctionne même en l’absence de connexion Internet mobile. Nous déconseillons le SMS comme canal principal.

**Groupe de paramètres « Primary channel »**

- **Communication type** : sélectionnez la méthode de connexion au récepteur du centre de télésurveillance (IP ou SMS).

- **Protocol** : sélectionnez le codage dans lequel les événements doivent être envoyés : **TRK** (vers les récepteurs TRIKDIS), **SIA DC-09** (vers les récepteurs qui reçoivent des événements codés au format SIA DC-09), **TL150** (vers les récepteurs SUR-GARD).
- **TRK encryption key** : clé de chiffrement des messages à 6 chiffres. La clé écrite dans le transmetteur doit correspondre à celle du récepteur.
- **Domain or IP** : saisissez le domaine ou l’adresse IP du récepteur.

- **Port** : saisissez le numéro de port réseau du récepteur.
- **TCP or UDP** : sélectionnez le protocole (TCP ou UDP) dans lequel les événements doivent être envoyés.
- **Phone number** (uniquement pour les SMS) : saisissez le numéro de téléphone d’un récepteur SMS TRIKDIS. Le numéro de téléphone doit commencer par l’indicatif du pays (p. ex. 370xxxxxxxx).

**Groupe de paramètres « Primary channel Backup »**

Activez le mode canal de secours pour envoyer les événements par le canal de secours en cas de perte de la liaison par le canal principal. Les réglages du canal de secours sont les mêmes que ceux décrits ci-dessus.

**Groupe de paramètres « Parallel channel »**

Par ce canal, les événements sont transmis en parallèle du canal principal. Lorsque le second canal est activé, les événements peuvent être envoyés simultanément à deux récepteurs (p. ex. un centre de télésurveillance local et un centre centralisé). Les réglages du canal parallèle sont les mêmes que ceux décrits ci-dessus.

**Backup SMS reporting number**

Les SMS de secours sont envoyés lorsque les événements ne peuvent pas être transmis par les canaux principal, parallèle et de secours. Ce canal est particulièrement utile car il fonctionne même en l’absence de connexion IP sur le réseau de l’opérateur mobile.

Ce canal n’est opérationnel que si le mode IP est défini pour le canal principal et son canal de secours.

Les notifications SMS sont envoyées au récepteur SMS du centre de télésurveillance : 1) immédiatement, la première fois que le transmetteur se met en marche ; et 2) si la liaison TCP/IP ou UDP/IP est interrompue sur le premier canal et son canal de secours.

- **Backup SMS reporting number** : saisissez le numéro de téléphone du récepteur SMS TRIKDIS. Le numéro de téléphone doit commencer par l’indicatif du pays (p. ex. 370xxxxxxxx).

**Onglet « Settings »**

<img alt="Fenêtre CMS reporting de TrikdisConfig, onglet Settings. Groupe Settings : Test period 24 h 0 min activé, IP ping period 0 min 30 s activé, Receiver and line number 00 RR 0 L, Backup reporting after 2 fails, Return from Backup after 1 min 30 s. Groupe DC-09 Settings : Object ID in DC-09 123456, DC-09 line No 1, DC-09 receiver No. 1." src="./image34.webp" style="width:7.082677165354331in;height:2.8622047244094486in" />

**Groupe de paramètres « Settings »**

- **Test period** : période de l’événement TEST pour tester la liaison. Les événements de test sont envoyés sous forme de messages Contact ID et transmis au logiciel de télésurveillance.

- **IP ping period** : période d’envoi des signaux de présence PING internes. Ces messages ne sont envoyés que par le canal IP. Le récepteur ne transmet pas les messages PING au logiciel de télésurveillance, pour ne pas le surcharger. Une notification n’est envoyée au logiciel de télésurveillance que si le récepteur ne reçoit pas les messages PING de l’appareil dans le délai défini.

Par défaut, le récepteur envoie une notification « *Connection lost* » au logiciel de télésurveillance si le message PING n’est pas reçu pendant une durée trois fois supérieure à celle définie dans le transmetteur. P. ex. si la période PING est réglée sur 3 minutes, le récepteur envoie la notification *« Connection lost »* si le message PING n’est pas reçu dans les 9 minutes.

Les signaux PING maintiennent la session de communication active entre l’appareil et le récepteur. Une session active est nécessaire pour pouvoir configurer et commander le transmetteur à distance. Nous recommandons de régler la période PING sur 5 minutes au maximum.

- **Backup reporting after** : nombre de tentatives d’envoi infructueuses du message par le canal principal (**Primary channel**). Si l’appareil échoue ce nombre de fois, il se connecte pour transmettre les messages par le canal de secours (**Backup channel**).

- **Return from backup after** : délai au bout duquel le G16T tente de se reconnecter et de transmettre les messages par le canal principal.

- **DNS1, DNS2** : serveur DNS (Domain Name System) qui indique l’adresse IP d’un domaine. Il est utilisé lorsqu’un domaine (et non une adresse IP) est défini dans le champ **Domain or IP** du canal de communication. Le serveur DNS de Google est défini par défaut.

**Groupe de paramètres « DC-09 settings »**

Ces paramètres s’affichent lorsque le protocole **DC-09_2007** ou **DC-09_2012** est défini dans le champ **Protocol** du canal de communication pour l’envoi des événements.

- **DC-09** **obj. No.** : saisissez le numéro d’objet. <u>Le numéro d’objet saisi dans ce champ est utilisé si le codage DC-09 est sélectionné</u>. Un nombre hexadécimal de 3 à 16 caractères peut être saisi. Ce numéro est fourni par le centre de télésurveillance.

- **DC-09-line No**. : saisissez le numéro de ligne du récepteur.

- **DC-09 receiver No.** : saisissez le numéro du récepteur.

###  Fenêtre « User reporting » 

**Onglet « PROTEGUS Cloud »**

<img alt="Fenêtre User reporting de TrikdisConfig, onglet PROTEGUS Cloud. Case Enable connection cochée, champ PROTEGUS Cloud access Code rempli avec un code masqué à 6 chiffres." src="./image35.webp" style="width:7.082677165354331in;height:1.7677165354330708in" />

Le service Protegus permet aux utilisateurs de surveiller et de commander le transmetteur à distance. Pour plus d’informations sur le service Protegus, rendez-vous sur [www.protegus.app](https://www.protegus.app).

**Groupe de paramètres « Protegus Cloud »**

- **Enable connection** : active le service Protegus ; le G16T peut alors échanger des données avec l’application Protegus et être configuré à distance avec ***TrikdisConfig*.**

- **Protegus Cloud access Code** : code à 6 chiffres de connexion à l’application Protegus (par défaut : 123456).

**Onglet « SMS & Call Reporting »**

<img alt="Fenêtre User reporting de TrikdisConfig, onglet SMS & Call Reporting. Object name Account Name, SMS language LITHUANIAN. Tel 1 number +37060123456, Tel 2-4 vides. Area names 01 Area 1, 02 Area 2. User names 001 User 1, 002 User 2. Zone names 001 Zone 1, 002 Zone 2. Tableau des événements CID avec cases SMS/Call par téléphone, dont E100 MEDICAL PANIC ALARM, E110 FIRE PANIC ALARM, E120 PANIC ALARM, E121 DURESS ALARM, E130 ALARM, E301 AC Power failure on control panel." src="./image36.webp" style="width:7.082677165354331in;height:3.8661417322834644in" />

Les notifications sur les événements du système peuvent être transmises aux téléphones mobiles des utilisateurs par SMS ou par appel téléphonique.

- **Object name** : nom du système auquel le transmetteur est raccordé. Chaque notification SMS comporte le nom de l’objet.

- **SMS language** : choisissez la langue des SMS (les SMS peuvent être envoyés avec les caractères propres à chaque langue).

- **Tel numbers for SMS/Call reporting table** : saisissez jusqu’à 4 numéros de téléphone d’utilisateurs qui recevront les SMS ou les appels d’événements. Les numéros de téléphone doivent commencer par l’indicatif du pays, par exemple +370xxxxxxxx, 00370xxxxxxxx ou 370xxxxxxxx.

- **Area name, User name, Zone name tables** : chaque partition, utilisateur et zone peut avoir un nom qui sera utilisé dans les SMS d’événements. Saisissez le numéro de la partition, de l’utilisateur ou de la zone dans le tableau correspondant, puis le nom en regard du numéro.

- **CID event table** : vous pouvez modifier les numéros de téléphone qui reçoivent un SMS ou un appel pour les événements de la liste.

Vous pouvez modifier les textes des SMS des événements par défaut, modifier les codes Contact ID (CID) et saisir de nouveaux événements avec leur description.

**Onglet « Control by SMS »**

<img alt="Fenêtre User reporting de TrikdisConfig, onglet Control by SMS. Tableau Reply text : Command done affiche Command OK, Wrong password affiche Wrong Access Code, Wrong command affiche Wrong Command, Wrong data affiche Wrong Data. Tel numbers for control by SMS : Tel 1 à Tel 4, tous vides." src="./image37.webp" style="width:7.086614173228346in;height:1.952755905511811in" />

Vous pouvez envoyer au transmetteur des commandes SMS qui commandent la sortie ou modifient les paramètres. Les commandes se trouvent au chapitre **5.4 Configuration et commande par SMS**.

- **Reply text** : texte du SMS que l’utilisateur reçoit après l’envoi d’une commande SMS. Ce texte peut être modifié.

- **Tel numbers for remote control by SMS** : vous pouvez saisir les numéros de téléphone dont le transmetteur accepte les commandes.

!!! note
    Si aucun numéro de téléphone n’est saisi, l’appareil accepte les commandes de n’importe quel
    numéro. Dans tous les cas, la sécurité est garantie par l’obligation de saisir le mot de passe administrateur ou installateur
    dans la commande SMS.
### Fenêtre « SIM card » 

!!! warning "Important"
    1\. Vérifiez que la carte SIM est activée et fonctionne avant de
    l’utiliser. / 2. Si la connexion Internet mobile sert à envoyer les événements
    par le canal IP au récepteur du centre de télésurveillance ou à Protegus,
    vérifiez que le service de données mobiles est activé.
<img alt="Fenêtre SIM card de TrikdisConfig. Champ SIM card PIN masqué, APN réglé sur internet, champs Login et Password vides, case Forbid connection when roaming detected cochée." src="./image38.webp" style="width:7.082677165354331in;height:2.295275590551181in" />

**Groupe de paramètres « SIM card »**

- **SIM card PIN** : saisissez le code PIN de la carte SIM. Ce code peut être désactivé en insérant la carte SIM dans un téléphone mobile et en désactivant la demande. Si vous avez désactivé la demande de code PIN de la carte SIM, laissez la valeur par défaut dans ce champ.

- **APN** : saisissez l’APN (Access Point Name). Il est nécessaire pour connecter le transmetteur à Internet. L’APN se trouve sur le site de l’opérateur de la carte SIM (« internet » est universel et fonctionne sur les réseaux de nombreux opérateurs).

- **Login, Password** : si nécessaire, saisissez le nom d’utilisateur (login) et le mot de passe de connexion à Internet.

- **Forbid connection when roaming detected** : vous pouvez utiliser cette fonction lorsque le système de sécurité est installé près d’une frontière. Elle empêche le transmetteur de fonctionner sur le réseau mobile de l’autre pays.

### Fenêtre « RS485 modules » 

**Onglet « Modules list »**

Des modules d’extension de la série **iO** peuvent être raccordés au transmetteur pour ajouter des entrées, des sorties et des bus série pour les sondes de température. Les modules raccordés doivent être ajoutés au tableau **Modules list**.

<img alt="Fenêtre RS485 modules de TrikdisConfig, onglet Modules list, avec la liste déroulante Module Type ouverte : Not Available, Expander IO, Expander IO-WL, Expander IO-LO, Expander LO-MOD, Expander iO-8, W17u/W485, E485." src="./image39.webp" style="width:7.078740157480315in;height:2.3661417322834644in" />

- **Module type** : sélectionnez dans la liste le module raccordé au transmetteur par le bus RS485.

- **Serial No** : saisissez le numéro de série du module (6 chiffres), indiqué sur les étiquettes du boîtier et de l’emballage du module.

Après avoir sélectionné le module raccordé et saisi son numéro de série, appuyez sur le bouton **Write [F5]**. Une fois la modification écrite, débranchez le câble USB Mini-B du transmetteur. Attendez une minute (le transmetteur doit enregistrer le module raccordé). Branchez le câble USB Mini-B au transmetteur. Cliquez sur le bouton **Read [F4]**. Allez à **RS485 modules** → **Module.**

**Onglets « Module »**

Une fois le module d’extension ajouté au transmetteur comme décrit ci-dessus, un nouvel onglet avec les paramètres de ce module apparaît dans la fenêtre **RS485 modules**. Un numéro est attribué à l’onglet. Les paramètres des modules d’extension **iO-8** et de la série **iO**, du module WiFi W485 et du module « Ethernet » E485 sont décrits ci-dessous.

**Fenêtre des paramètres du module d’extension iO-8**

<img alt="Fenêtre RS485 modules de TrikdisConfig, onglet Module 1, paramètres du module Expander iO-8. Champ Serial No, Input Count réglé sur 3, Show Object ID décoché. Tableau des événements : BUS_FAULT CID 333, INPUT1 CID 130 type NO, INPUT2 CID 130, INPUT3 CID 130, tous en partition 91 avec les zones 001-003, chacun avec son code de rétablissement correspondant." src="./image40.webp" style="width:7.082677165354331in;height:2.5393700787401574in" />

Le module d’extension iO-8 a 8 bornes universelles (entrée/sortie). Jusqu’à quatre modules iO-8 peuvent être raccordés.

- **Input Count** : sélectionnez le nombre de bornes à régler en mode entrée (IN). Les autres bornes deviennent des sorties (OUT).

Les sorties se configurent directement dans l’application Protegus.

Dans le tableau, des codes d’événement et de rétablissement Contact ID peuvent être affectés aux entrées. Après le déclenchement d’une entrée, le transmetteur envoie un événement avec le code d’événement défini au récepteur du centre de télésurveillance et à l’application Protegus.

**Code d’événement Contact ID :**

- **Enable** : autorise la transmission d’un message lorsque l’entrée est déclenchée.

- **E/R** : choisissez le type d’événement envoyé lorsque l’entrée est déclenchée : **Event** ou **Restore**.

- **CID** : affectez un code d’événement Contact ID à l’entrée.

- **Part.** : affectez une partition à l’entrée. Elle est définie automatiquement : si le n° du module est 1, la partition est 91 ; si le n° du module est 4, la partition est 94.

- **Zone** : définissez le numéro de zone de l’entrée.

****Code de rétablissement Contact ID** :**

- **Enable** : autorise la transmission d’un message lorsque l’entrée est rétablie.

- **E/R** : choisissez le type d’événement envoyé lorsque l’entrée est rétablie : **Restore** ou **Event**.

- **CID** : affectez un code de rétablissement Contact ID à l’entrée.

- **Part.** : affectez une partition à l’entrée. Elle est définie automatiquement : si le n° du module est 1, la partition est 91 ; si le n° du module est 4, la partition est 94.

- **Zone** : définissez le numéro de zone de l’entrée.

- **Object ID** : une entrée (IN) peut recevoir un Object ID différent de l’Object ID du transmetteur G16T.

- **Input type** : sélectionnez le type de l’entrée (NO ou NC).

Pour que les clients reçoivent des SMS ou des appels lors du déclenchement des entrées, saisissez dans le tableau de l’onglet **« SMS & Call Reporting »** le code d’événement Contact ID affecté à l’entrée.

**Fenêtre des paramètres du module d’extension iO**

<img alt="Fenêtre RS485 modules de TrikdisConfig, onglet Module 1, paramètres du module Expander iO. Champ Serial No, Input IN1 type NO, Max C(T1) 30, Min C(T2) 15. Tableau des événements : INPUT CID 130, HIGH_TEMPERATURE CID 158, LOW_TEMPERATURE CID 159, BUS_FAULT CID 333, tous en partition 91 zone 001 avec leurs codes de rétablissement correspondants." src="./image41.webp" style="width:7.082677165354331in;height:3.220472440944882in" />

Le module d’extension iO a : des bornes pour 1 entrée, 1 sortie (contacts de relais) et un bus série 1-Wire pour raccorder des sondes de température.

La sortie relais peut être commandée selon des conditions logiques (IF, THEN).

- **Input IN1 type** : définissez le type d’entrée (NO ou NC).

- **Max <sup>◦</sup>C(T1)** : lorsque la température dépasse ce réglage, un message d’événement est généré. Pour qu’un message d’événement soit généré, il doit être activé dans le tableau.

- **Min <sup>◦</sup>C(T2)** : lorsque la température passe sous ce réglage, un message d’événement est généré. Pour qu’un message d’événement soit généré, il doit être activé dans le tableau.

Dans le tableau, des codes d’événement et de rétablissement Contact ID peuvent être affectés aux entrées. Après le déclenchement d’une entrée, le transmetteur envoie un événement avec le code d’événement défini au récepteur du centre de télésurveillance et à l’application Protegus. Réglez-les comme décrit à la page précédente, dans **Fenêtre des paramètres du module d’extension iO-8**.

**Fenêtre des paramètres du module WiFi W485**

<img alt="Fenêtre RS485 modules de TrikdisConfig, onglet Module 1, paramètres du module W17u/W485. Champ Serial No, DHCP mode DHCP, Static IP 192.168.1.27, Subnet mask 255.255.255.0, Default gateway 192.168.1.254, Wifi SSID name TRIKDIS, champ Wifi SSID password rempli. Tableau des événements : BUS_FAULT CID 333, partition 91, zone 001, avec son code de rétablissement correspondant." src="./image42.webp" style="width:7.078740157480315in;height:3.125984251968504in" />

- **DHCP mode** : mode d’enregistrement du module WiFi sur le réseau (manuel ou automatique).

- **Static IP** : adresse IP statique, lorsque le mode d’enregistrement manuel est défini.

- **Subnet mask** : masque de sous-réseau, lorsque le mode d’enregistrement manuel est défini.

- **Default gateway** : adresse de la passerelle, lorsque le mode d’enregistrement manuel est défini.

- **Wifi SSID name** : nom du réseau WiFi auquel le W485 se connecte.

- **Wifi SSID password** : mot de passe du réseau WiFi.

Dans le tableau, vous pouvez affecter des codes d’événement et de rétablissement Contact ID à l’événement de défaut du bus de données RS485. Lorsque la liaison entre le W485 et le G16T est interrompue ou rétablie, le G16T envoie au centre de télésurveillance et à l’application Protegus un message avec le code CID affecté.

!!! note
    Vous devez configurer le G16T pour qu’il envoie des messages au centre de télésurveillance et à
    Protegus, voir les chapitres 2.2 « Paramètres de connexion au centre de
    télésurveillance » et 2.1 « Paramètres de connexion à l’application
    Protegus ». / **Insérez une carte SIM dans le transmetteur *G16T* pour que le *W485*
    fonctionne.**
**Fenêtre des paramètres du module « Ethernet » E485**

<img alt="Fenêtre RS485 modules de TrikdisConfig, onglet Module 1, paramètres du module E485. Champ Serial No, DHCP mode DHCP, Static IP 192.168.1.27, Subnet mask 255.255.255.0, Default gateway 192.168.1.254. Tableau des événements : BUS_FAULT CID 333, partition 91, zone 001, avec son code de rétablissement correspondant." src="./image43.webp" style="width:7.078740157480315in;height:3.122047244094488in" />

- **DHCP mode** : mode d’enregistrement du module Ethernet sur le réseau (manuel ou automatique).

- **Static IP** : adresse IP statique, lorsque le mode d’enregistrement manuel est défini.

- **Subnet mask** : masque de sous-réseau, lorsque le mode d’enregistrement manuel est défini.

- **Default gateway** : adresse de la passerelle, lorsque le mode d’enregistrement manuel est défini.

Dans le tableau, vous pouvez affecter des codes d’événement et de rétablissement Contact ID à l’événement de défaut du bus de données RS485. Lorsque la liaison entre le E485 et le G16T est interrompue ou rétablie, le G16T envoie au centre de télésurveillance et à l’application Protegus un message avec le code CID affecté.

!!! note
    Vous devez configurer le G16T pour qu’il envoie des messages au centre de télésurveillance et à
    Protegus, voir les chapitres 2.2 « Paramètres de connexion au centre de
    télésurveillance » et 2.1 « Paramètres de connexion à l’application
    Protegus ». / **Insérez une carte SIM dans le transmetteur *G16T* pour que le *W485*
    fonctionne.**
### Fenêtre « Event summary » 

<img alt="Fenêtre Event summary de TrikdisConfig, avec la liste des événements internes, leurs cases d’activation et leurs codes Contact ID : COMMUNICATION CID 350 (désactivé), IN1_ALARM CID 130, IN1_TAMPER CID 144, IN2_ALARM CID 130, IN2_TAMPER CID 144, PING CID 760, POWER CID 302, REMOTE_FINISHED CID 412, REMOTE_STARTED CID 411, START CID 700, TEST CID 602 ; partition 99, zone 999 sauf les événements IN1/IN2 en zone 001/002." src="./image44.webp" style="width:7.082677165354331in;height:2.5551181102362204in" />

Dans cette fenêtre, vous pouvez activer, désactiver ou modifier les messages d’événements internes envoyés par l’appareil. Un événement interne désactivé dans cette fenêtre n’est plus envoyé, quels que soient les autres réglages.

- **COMMUNICATION** : message d’erreur de liaison entre la centrale et le G16T, lorsque la supervision de ligne est activée.

- **IN_ALARM** : message de déclenchement du circuit d’entrée (IN).

- **IN_TAMPER** : message de déclenchement de l’autoprotection du circuit d’entrée (IN).

- **PING** : signal de présence PING.

- **POWER** : message de tension d’alimentation faible.

- **REMOTE_STARTED** : message de connexion à distance pour configurer le G16T avec TrikdisConfig.

- **REMOTE_FINISHED** : message de déconnexion de la configuration à distance avec TrikdisConfig.

- **START** : message de connexion du G16T au réseau.

- **TEST** : message de test cyclique.

!!! note
    Pour activer les messages TEST cycliques et définir leur période, allez à **CMS
    reporting -> Settings -> Test period**.
- **Enable** : lorsque la case est cochée, l’envoi des messages est activé.

Vous pouvez modifier le code Contact ID de chaque événement, ainsi que le numéro de zone et de partition.

### Rétablissement des paramètres d’usine 

Pour rétablir les paramètres d’usine du transmetteur, cliquez sur le bouton **Restore** dans la fenêtre de TrikdisConfig.

<img alt="Barre d’état de TrikdisConfig avec le bouton Restore, sous Default settings, en surbrillance en rouge. En dessous : champ IMEI/Unique ID, Status reading done, Device G16T_3210, champ SN, BL 1.06, FW 1.41, HW 0.01, State HID, niveau d’accès Administrator." src="./image45.webp" style="width:7.086614173228346in;height:0.9960629921259843in" />

## Configuration à distance 

1.  Lancez le logiciel de configuration TrikdisConfig.

!!! note
    La configuration à distance ne fonctionne que si :
    
    1.  la carte SIM insérée est activée et son code PIN est saisi ou désactivé ;
    
    2.  « Protegus cloud » est activé. La procédure d’activation du cloud est
        décrite à la section **6.4 Fenêtre « User reporting »** ;
    
    3.  l’alimentation est raccordée (le voyant « POWER » est vert) ;
    
    4.  le transmetteur est enregistré sur le réseau (le voyant « NETWORK » est vert et
        clignote en jaune).
2. Dans le champ **Remote access**, saisissez le numéro **IMEI/Unique ID** du transmetteur. Ce numéro figure sur l’appareil et sur l’étiquette de l’emballage.

<img alt="Panneau Remote access de TrikdisConfig, ligne Choose module, avec le champ Unique ID et le bouton Configure tous deux en surbrillance en rouge ; la liste System Name et le bouton Control sont aussi visibles." src="./image46.webp" style="width:6.618110236220472in;height:1.0118110236220472in" />

3. (Facultatif) Dans le champ **System name**, saisissez le nom voulu pour le G16T correspondant à cet Unique ID.

2.  Appuyez sur **Configure**.

3.  Dans la nouvelle fenêtre, cliquez sur **Read [F4]**. Si le code est demandé, saisissez le code administrateur ou installateur*.*

4.  Définissez les paramètres nécessaires et, une fois terminé, cliquez sur **Write [F5].**

## Test du fonctionnement du transmetteur 

Une fois la configuration et l’installation terminées, effectuez un contrôle du système :

1.  Générez un événement :

- en armant/désarmant le système avec le clavier de la centrale ;

- en déclenchant l’alarme d’une zone lorsque le système de sécurité est armé.

2.  Vérifiez que l’événement arrive au centre de télésurveillance et/ou est reçu dans l’application Protegus.

3.  Pour tester les entrées du transmetteur, déclenchez-les et vérifiez que vous recevez l’événement correct.

4.  Pour tester les sorties du transmetteur, activez-les à distance et vérifiez leur fonctionnement.

5.  Si la centrale est commandée à distance, armez/désarmez le système de sécurité à distance avec l’application Protegus.

## Mise à jour manuelle du firmware 

!!! note
    Lorsque le transmetteur est connecté à TrikdisConfig, le logiciel
    propose automatiquement de mettre à jour le firmware de l’appareil si des mises à jour
    sont disponibles. Les mises à jour nécessitent une connexion Internet. Un antivirus,
    un pare-feu ou des paramètres d’accès Internet restrictifs peuvent bloquer les mises à jour
    automatiques du firmware.
Le firmware du G16T peut aussi être mis à jour ou changé manuellement. Après une mise à jour, tous les paramètres précédemment définis restent inchangés. Lors de l’écriture manuelle du firmware, il est possible de passer à une version plus récente ou plus ancienne. Pour effectuer la mise à jour :

1.  Lancez ***TrikdisConfig**.*

2.  Raccordez le G16T à l’ordinateur par un câble USB Mini-B, ou connectez-vous au transmetteur G16T à distance.

- Si une version plus récente du firmware existe, le logiciel propose de télécharger le fichier de cette version.

3.  Sélectionnez la branche de menu **Firmware**.

2.  Appuyez sur **Open firmware** et sélectionnez le fichier de firmware voulu. Si vous n’avez pas le fichier, le dernier fichier de firmware peut être téléchargé par les <u>utilisateurs enregistrés</u> sur [www.trikdis.com](http://www.trikdis.com) , dans la section de téléchargement du transmetteur G16T.

3.  Appuyez sur **Update [F12].**

    <img alt="Fenêtre Firmware de TrikdisConfig. Champ Open vide, bouton Open firmware, bouton Update F12 grisé, barre de progression à 0 %." src="./image47.webp" style="width:7.086614173228346in;height:3.161417322834646in" />

4.  Attendez la fin de la mise à jour.

5.  Cliquez sur **OK** dans la fenêtre qui s’affiche.

## Exigences de sécurité

Le transmetteur doit être installé et entretenu par du personnel qualifié.

Avant l’installation, lisez attentivement ce manuel afin d’éviter des erreurs pouvant entraîner un dysfonctionnement, voire endommager l’équipement.

Coupez l’alimentation avant d’effectuer tout raccordement électrique.

Les changements, modifications ou réparations non autorisés par le fabricant entraînent la perte de vos droits au titre de la garantie.

<img alt="Symbole de la poubelle à roues barrée (DEEE), indiquant que l’appareil doit être éliminé séparément des déchets ménagers." src="./image2.webp" style="width:0.3937007874015748in;height:0.4448818897637795in" />Respectez la réglementation locale et ne jetez pas votre système d’alarme hors d’usage ni ses composants avec les autres déchets ménagers.


## Annexe 

Le transmetteur peut fonctionner avec un récepteur SUR-GARD. Le transmetteur convertit les codes Contact ID reçus de la centrale d’alarme en codes SIA.

**Tableau de conversion des codes Contact ID en codes SIA**

| **Événement système** | **Code de rapport CID** | **Code de rapport SIA** |
|----|:--:|:--:|
| Alarme médicale | E100 | "MA" |
| Urgence personnelle | E101 | "QA" |
| Incendie dans la zone : <z> | E110 | "FA" |
| Écoulement d’eau détecté dans la zone : <z> | E113 | "SA" |
| Alarme incendie manuelle dans la zone : <z> | E115 | "FA" |
| Panique dans la zone : <z> | E120 | "PA" |
| Alarme agression par l’utilisateur : <v> | E121 | "HA" |
| Alarme panique dans la zone : <z> | E122 | "PA" |
| Alarme panique dans la zone : <z> | E123 | "PA" |
| Alarme agression dans la zone : <z> | E124 | "HA" |
| Alarme agression dans la zone : <z> | E125 | "HA" |
| Alarme active dans la zone : <z> | E130 | "BA" |
| Alarme active dans la zone : <z> | E131 | "BA" |
| Alarme active dans la zone : <z> | E132 | "BA" |
| Alarme active dans la zone : <z> | E133 | "BA" |
| Alarme active dans la zone : <z> | E134 | "BA" |
| Alarme active dans la zone : <z> | E135 | "BA" |
| Autoprotection active dans la zone : <z> | E137 | "TA" |
| Intrusion confirmée dans la zone : <z> | E139 | "BV" |
| Alarme active dans la zone : <z> | E140 | "UA" |
| Défaut système (143) | E143 | "ET" |
| Autoprotection active dans la zone : <z> | E144 | "TA" |
| Autoprotection active dans la zone : <z> | E145 | "TA" |
| Alarme active dans la zone : <z> | E146 | "BA" |
| Alarme active dans la zone : <z> | E150 | "UA" |
| Gaz détecté dans la zone : <z> | E151 | "GA" |
| Fuite d’eau détectée dans la zone : <z> | E154 | "WA" |
| Bris d’opercule détecté dans la zone : <z> | E155 | "BA" |
| Température élevée au capteur : <n> | E158 | "KA" |
| Température basse au capteur : <n> | E159 | "ZA" |
| Monoxyde de carbone détecté dans la zone : <z> | E162 | "GA" |
| Défaut incendie dans la zone : <z> | E200 | "FS" |
| Alarme surveillée | E220 | "BA" |
| Défaut système (300) | E300 | "YP" |
| Coupure secteur | E301 | "AT" |
| Batterie faible | E302 | "YT" |
| Défaut système (304) | E304 | "YF" |
| Réinitialisation du système dans la zone : <z> | E305 | "RR" |
| Programmation de la centrale modifiée | E306 | "YG" |
| Arrêt du système | E308 | "RR" |
| Défaut de batterie (309) | E309 | "YT" |
| Défaut de masse | E310 | "US" |
| Défaut de batterie (311) | E311 | "YM" |
| Surintensité de l’alimentation (312) | E312 | "YP" |
| Réinitialisation installateur par l’utilisateur : <v> (313) | E313 | "RR" |
| Défaut sirène/relais | E320 | "RC" |
| Défaut système (321) | E321 | "YA" |
| Défaut système (330) | E330 | "ET" |
| Défaut système (332) | E332 | "ET" |
| Défaut système (333) | E333 | "ET" |
| Défaut système (336) | E336 | "VT" |
| Défaut système (338) | E338 | "ET" |
| Défaut système (341) | E341 | "ET" |
| Défaut système (342) | E342 | "ET" |
| Défaut système (343) | E343 | "ET" |
| Défaut système (344) | E344 | "XQ" |
| Défaut de communication du système (350) | E350 | "YC" |
| Défaut de communication du système (351) | E351 | "LT" |
| Défaut de communication du système (352) | E352 | "LT" |
| Défaut système (353) | E353 | "YC" |
| Défaut de communication du système (354) | E354 | "YC" |
| Défaut système (355) | E355 | "UT" |
| Défaut incendie dans la zone : <z> | E373 | "FT" |
| Défaut dans la zone : <z> | E374 | "EE" |
| Défaut dans la zone : <z> | E378 | "BG" |
| Défaut dans la zone : <z> | E380 | "UT" |
| Défaut de la zone sans fil : <z> | E381 | "US" |
| Défaut du module sans fil (382) | E382 | "UY" |
| Autoprotection active dans la zone : <z> | E383 | "TA" |
| Batterie faible dans la zone sans fil : <z> | E384 | "XT" |
| Défaut dans la zone : <z> (389) | E389 | "ET" |
| Défaut dans la zone : <z> (391) | E391 | "NA" |
| Défaut dans la zone : <z> (393) | E393 | "NC" |
| Système désarmé par l’utilisateur <v> | E400 | "OP" |
| Système désarmé par l’utilisateur <v> | E401 | "OP" |
| Désarmement automatique | E403 | "OA" |
| Désarmement différé par l’utilisateur <v> | E405 | "OR" |
| Alarme annulée par l’utilisateur : <v> | E406 | "BC" |
| Désarmement à distance par l’utilisateur <v> | E407 | "OP" |
| Désarmement rapide | E408 | "OP" |
| Désarmement à distance | E409 | "OS" |
| Demande de rappel émise par le centre de télésurveillance | E411 | "RB" |
| Téléchargement de données réussi | E412 | "RS" |
| Accès en entrée refusé à l’utilisateur <v> | E421 | "JA" |
| Entrée par l’utilisateur <v> | E422 | "DG" |
| Accès forcé, zone <z> | E423 | "DF" |
| Accès en sortie refusé à l’utilisateur <v> | E424 | "DD" |
| Sortie par l’utilisateur <v> | E425 | "DR" |
| Désarmement trop tôt par l’utilisateur <v> | E451 | "OK" |
| Armement trop tard par l’utilisateur <v> | E452 | "OJ" |
| Échec du désarmement par l’utilisateur <v> | E453 | "CT" |
| Échec de l’armement par l’utilisateur <v> | E454 | "CI" |
| Échec de l’armement automatique | E455 | "CI" |
| Armement partiel par l’utilisateur : <v> | E456 | "CG" |
| Violation de sortie par l’utilisateur : <v> | E457 | "EE" |
| Système désarmé après alarme par l’utilisateur : <v> | E458 | "OR" |
| Armement récent par l’utilisateur <v> | E459 | "CR" |
| Code erroné saisi | E461 | "JA" |
| Heure d’armement automatique prolongée par l’utilisateur : <v> | E464 | "CE" |
| Appareil désactivé (501) | E501 | "RL" |
| Appareil désactivé (520) | E520 | "RO" |
| Détecteur sans fil désactivé dans la zone : <z> (552) | E552 | "YS" |
| Zone <z> exclue | E570 | "UB" |
| Zone <z> exclue | E571 | "FB" |
| Zone <z> exclue | E572 | "MB" |
| Zone <z> exclue | E573 | "BB" |
| Exclusion de groupe par l’utilisateur : <v> | E574 | "CG" |
| Zone <z> exclue | E576 | "UB" |
| Exclusion de la zone <z> annulée | E577 | "UB" |
| Exclusion de zone de ventilation | E579 | "UB" |
| Test de marche activé par l’utilisateur : <v> | E607 | "TS" |
| Rapport de test manuel | E601 | "RX" |
| Rapport de test cyclique | E602 | "RP" |
| Événement système (605) | E605 | "JL" |
| Événement système (606) | E606 | "LF" |
| Rapport de test cyclique avec défaut | E608 | "RY" |
| Événement système (622) | E622 | "JL" |
| Événement système (623) | E623 | "JL" |
| Date/heure réinitialisée par l’utilisateur <v> | E625 | "JT" |
| Date/heure inexacte | E626 | "JT" |
| Programmation du système démarrée | E627 | "LB" |
| Programmation du système terminée | E628 | "LS" |
| Événement système (631) | E631 | "JS" |
| Événement système (632) | E632 | "JS" |
| Système non actif (654) | E654 | "CD" |
| Alarme médicale rétablie | R100 | "MH" |
| Urgence personnelle rétablie | R101 | "QH" |
| Plus d’alarme incendie dans la zone : <z> | R110 | "FH" |
| Plus d’alarme d’écoulement d’eau dans la zone : <z> | R113 | "SH" |
| Alarme panique rétablie dans la zone : <z> | R120 | "PH" |
| Alarme agression annulée par l’utilisateur : <v> | R121 | "HH" |
| Alarme panique rétablie dans la zone : <z> | R122 | "PH" |
| Alarme panique rétablie dans la zone : <z> | R123 | "PH" |
| Alarme agression rétablie dans la zone : <z> | R124 | "HH" |
| Alarme agression rétablie dans la zone : <z> | R125 | "HH" |
| Plus d’alarme dans la zone : <z> | R130 | "BH" |
| Plus d’alarme dans la zone : <z> | R131 | "BH" |
| Plus d’alarme dans la zone : <z> | R132 | "BH" |
| Plus d’alarme dans la zone : <z> | R133 | "BH" |
| Plus d’alarme dans la zone : <z> | R134 | "BH" |
| Plus d’alarme dans la zone : <z> | R135 | "BH" |
| Plus d’autoprotection dans la zone : <z> | R137 | "TA" |
| Plus d’alarme dans la zone : <z> | R140 | "UH" |
| Plus de défaut système (143) | R143 | "UR" |
| Plus d’autoprotection dans la zone : <z> | R144 | "TR" |
| Plus d’autoprotection dans la zone : <z> | R145 | "TR" |
| Plus d’alarme dans la zone : <z> | R146 | "BH" |
| Plus d’alarme dans la zone : <z> | R150 | "UH" |
| Plus d’alarme gaz dans la zone : <z> | R151 | "GH" |
| Plus d’alarme de fuite d’eau dans la zone : <z> | R154 | "WH" |
| Bris d’opercule rétabli dans la zone : <z> | R155 | "BH" |
| Température normalisée au capteur : <n> | R158 | "KH" |
| Température normalisée au capteur : <n> | R159 | "ZH" |
| Plus d’alarme monoxyde de carbone dans la zone : <z> | R162 | "GH" |
| Plus de défaut incendie dans la zone : <z> | R200 | "FV" |
| Rétablissement de l’alarme surveillée | R220 | "BH" |
| Plus de défaut système (300) | R300 | "YA" |
| Secteur rétabli | R301 | "AR" |
| Batterie OK | R302 | "YR" |
| Plus de défaut système (304) | R304 | "YG" |
| Réinitialisation du système rétablie dans la zone : <z> | R305 | "RR" |
| Plus de défaut de batterie (309) | R309 | "YR" |
| Défaut de masse rétabli | R310 | "UR" |
| Plus de défaut de batterie (311) | R311 | "YR" |
| Surintensité de l’alimentation rétablie (312) | R312 | "YQ" |
| Plus de défaut sirène/relais | R320 | "RO" |
| Plus de défaut système (321) | R321 | "YH" |
| Plus de défaut système (330) | R330 | "ER" |
| Plus de défaut système (332) | R332 | "ER" |
| Plus de défaut système (333) | R333 | "ER" |
| Plus de défaut système (336) | R336 | "VR" |
| Plus de défaut système (338) | R338 | "ER" |
| Plus de défaut système (341) | R341 | "ER" |
| Plus de défaut système (342) | R342 | "ER" |
| Plus de défaut système (344) | R344 | "XH" |
| Plus de défaut de communication du système (350) | R350 | "YK" |
| Plus de défaut de communication du système (351) | R351 | "LR" |
| Plus de défaut de communication du système (352) | R352 | "LR" |
| Plus de défaut système (353) | R353 | "YK" |
| Plus de défaut de communication du système (354) | R354 | "YK" |
| Plus de défaut système (355) | R355 | "UJ" |
| Défaut incendie rétabli dans la zone : <z> | R373 | "FJ" |
| Plus de défaut dans la zone : <z> | R374 | "EA" |
| Plus de défaut dans la zone : <z> | R380 | "UJ" |
| Plus de défaut de la zone sans fil : <z> | R381 | "UR" |
| Plus de défaut du module sans fil (382) | R382 | "BR" |
| Plus d’autoprotection dans la zone : <z> | R383 | "TR" |
| Batterie OK dans la zone sans fil : <z> | R384 | "XR" |
| Plus de défaut dans la zone : <z> (391) | R391 | "NS" |
| Plus de défaut dans la zone : <z> (393) | R393 | "NS" |
| Système armé par l’utilisateur <v> | R400 | "CL" |
| Système armé par l’utilisateur <v> | R401 | "CL" |
| Armement automatique | R403 | "CA" |
| Armement à distance par l’utilisateur <v> | R407 | "CL" |
| Armement rapide | R408 | "CL" |
| Armement à distance | R409 | “CS” |
| Armement partiel par l’utilisateur <v> | R441 | "CG" |
| Armement trop tôt par l’utilisateur <v> | R451 | “CK” |
| Désarmement trop tard par l’utilisateur <v> | R452 | “CJ” |
| Échec du désarmement par l’utilisateur <v> | R454 | “CI” |
| Armement partiel par l’utilisateur : <v> | R456 | "CG" |
| Désarmement récent par l’utilisateur <v> | R459 | “CR” |
| Appareil activé (501) | R501 | "RG" |
| Appareil activé (520) | R520 | "RC" |
| Détecteur sans fil activé dans la zone : <z> (552) | R552 | "YK" |
| Exclusion de la zone <z> annulée | R570 | "UU" |
| Exclusion de la zone <z> annulée | R571 | "FU" |
| Exclusion de la zone <z> annulée | R572 | "MU" |
| Exclusion de la zone <z> annulée | R573 | "BU" |
| Exclusion de groupe annulée par l’utilisateur : <v> | R574 | "CF" |
| Exclusion de la zone <z> annulée | R576 | "UU" |
| Exclusion de la zone <z> annulée | R577 | "UU" |
| Exclusion de zone de ventilation annulée | R579 | "UU" |
| Test de marche désactivé par l’utilisateur <v> | R607 | "TE" |
| Date/heure réinitialisée par l’utilisateur <v> | R625 | "JT" |
| Système actif (654) | R654 | "CD" |
