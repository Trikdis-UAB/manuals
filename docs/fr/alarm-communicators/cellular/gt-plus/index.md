# Transmetteur cellulaire GT+

<div style="text-align: center;">
  <img src="./image1.webp" alt="Photo du transmetteur cellulaire GT+ : face avant avec les voyants d’état NETWORK, DATA, POWER, TROUBLE et BAND, le logo TRIKDIS et le bornier à vis repéré +12/24 VDC, -12/24 VDC, TIP, RING, CLK, DATA, 1 I/O, 2 I/O, A 485, B 485." width="400">
</div>

## Description

Le transmetteur sert à envoyer les messages d’événements de la centrale d’alarme au centre de télésurveillance (CMS) et à l’application Protegus2.

Le transmetteur cellulaire GT+ se raccorde directement aux centrales DSC, Paradox, UTC Interlogix (CADDX), Texecom, Innerrange et Honeywell. Il peut aussi se raccorder au transmetteur téléphonique d’une centrale (compatible avec le protocole Contact ID transmis par tonalités DTMF ou SIA FSK).

Le transmetteur envoie au centre de télésurveillance les informations complètes sur les événements.

Le transmetteur fonctionne aussi avec l’application Protegus2. Avec Protegus2, les utilisateurs commandent leur système d’alarme à distance et reçoivent des notifications sur les événements du système de sécurité. L’application Protegus2 est compatible avec toutes les centrales d’alarme, quel qu’en soit le fabricant, prises en charge par le transmetteur GT+. Le transmetteur peut envoyer les notifications d’événements au centre de télésurveillance et fonctionner avec Protegus2 en même temps.

### Caractéristiques

**Se raccorde au bus série ou au Keybus de la centrale, ou à la ligne téléphonique (TIP/RING).**

Les centrales DSC peuvent être raccordées en même temps au Keybus et aux bornes TIP/RING de la centrale. Le Keybus sert à la commande et à l’état de la centrale, et les événements sont transmis avec les codes Contact ID ou SIA propres à la centrale.

Envoie les événements au récepteur du centre de télésurveillance :

- Envoie les événements aux récepteurs logiciels ou matériels TRIKDIS, qui fonctionnent avec tout logiciel de télésurveillance.

- Peut envoyer les messages d’événements aux récepteurs SIA DC-09.

- Peut envoyer les messages d’événements aux récepteurs SUR-GARD. L’annexe contient un tableau de conversion des codes Contact ID en codes SIA.

- Surveille la liaison par interrogation (polling) du récepteur IP toutes les 30 secondes (ou selon la période définie par l’utilisateur).

- Canal de secours, utilisé en cas de perte de la liaison avec le canal principal.

- Avec des canaux de communication parallèles, les événements peuvent être envoyés à deux récepteurs en même temps.

- Lorsque le service *Protegus* est activé, les événements sont d’abord remis au centre de télésurveillance, puis seulement envoyés aux utilisateurs de l’application.

**Fonctionne avec l’application Protegus2 :**

- Notifications « *push* » et sonneries spéciales pour signaler les événements.

- Armement/désarmement à distance du système.

- Commande à distance des appareils raccordés (éclairage, portails, ventilation, chauffage, arrosage, etc.).

- Droits différents pour l’administrateur, l’installateur et l’utilisateur.

**Avertit les utilisateurs :**

- Les utilisateurs peuvent être avertis des événements par l’application Protegus2, par SMS et par appel.

**Sorties et entrées commandables :**

- 2 bornes d’entrée/sortie doubles, configurables en entrée (IN) ou en sortie commandable (OUT).

- Sorties commandées par l’application Protegus2 et par SMS.

- Ajout d’entrées et de sorties commandables supplémentaires avec les modules d’extension iO-8.

**Configuration rapide :**

- Les paramètres peuvent être enregistrés dans un fichier et écrits rapidement dans d’autres transmetteurs.

- Deux niveaux d’accès pour configurer l’appareil : administrateur du centre de télésurveillance et installateur.

- Configuration et mises à jour du firmware à distance.

### Liste des centrales compatibles

| Fabricant | Modèle |
|--------------|-------|
| DSC® | <u>PC585</u>, <u>PC1404</u>, <u>PC1565</u>, <u>PC1616</u>, <u>PC1832</u>, <u>PC1864</u>, PC5020 |
| PARADOX® | <u>SPECTRA SP4000</u>, <u>SP5500</u>, <u>SP6000</u>, <u>SP7000</u>, <u>SP65</u>, <u>SP5500+</u>, <u>SP6000+</u>, <u>SP7000+</u> |
| PARADOX® | <u>MAGELLAN MG5000</u>, <u>MG5050</u>, <u>MG5050E</u>, <u>MG5075</u>, <u>MG5050+</u> |
| PARADOX® | <u>DIGIPLEX</u> EVO48, <u>EVO192</u>, <u>EVOHD</u>, <u>EVOHD+</u> |
| PARADOX® | SPECTRA 1727, 1728, 1738 |
| PARADOX® | ESPRIT E55 |
| UTC Interlogix® | <u>NetworX (Caddx) NX-4v2</u>, <u>NX-6v2</u>, <u>NX-8v2</u>, <u>NX-8e</u> |
| Texecom® | <u>Premier 24</u>, <u>48</u>, <u>88</u>, <u>168</u>, <u>640</u> /​ <u>Premier Elite 12</u>, <u>24</u>, <u>48</u>, <u>64</u>, <u>88</u>, <u>168</u>, <u>640</u> |
| Innerrange® | Inception, Integriti |
| Honeywell® | <u>Ademco Vista-15</u>, <u>Ademco Vista-20</u>, <u>Ademco Vista-48</u> |

**<u>Souligné</u>** : centrales commandées directement par le GT+. Le firmware des centrales de sécurité PARADOX commandées directement doit être en version V.4 ou supérieure.

Les centrales DSC peuvent être raccordées au Keybus seul, ou au Keybus et aux bornes TIP/RING en même temps (voir 3.2.1).

\* Les centrales d’autres fabricants se raccordent au transmetteur GT+ par les bornes TIP/RING de la centrale (compatible avec le protocole Contact ID transmis par tonalités DTMF ou SIA FSK).

### Modèles de transmetteur

Ce manuel concerne les transmetteurs 4G.

### Caractéristiques techniques

| Paramètre | Description |
|-----------|-------------|
| Raccordement à la centrale | Bus série, Keybus ou TIP RING |
| Bornes à double usage [IN/​OUT] | 2, configurables en entrées de type NF ; NO ; NF/​RFL ; NO/​RFL ; NF/​DRFL ; NO/​DRFL (2,2 kΩ) ou en sorties de type collecteur ouvert (OC) jusqu’à 0,15 A, 30 VDC max. Extensible avec des modules d’extension iO-8. |
| Modem EG915U-EU /​ (Europe) | LTE FDD : B1/​B3/​B5/​B7/​B8/​B20/​B28 |
| Modem EG915U-EU /​ (Europe) | GSM : B2/​B3/​B5/​B8 |
| Modem EG915U-LA /​ (Amérique latine) | LTE FDD : B2/​B3/​B4/​B5/​B7/​B8/​B28/​B66 |
| Modem EG915U-LA /​ (Amérique latine) | GSM : B2/​B3/​B5/​B8 |
| Modem BG95-M5 (Cat M1) | LTE-FDD : B1/​B2/​B3/​B4/​B5/​B8/​B12/​B13/​B18/​B19/​B20/​B25/​B26/​B27/​B28/​B66/​B85 |
| Modem BG95-M5 (Cat M1) | EGPRS : 850/​900/​1800/​1900 MHz |
| Tension d’alimentation | 10-32 V DC |
| Consommation | Jusqu’à 100 mA (en veille) /​ Jusqu’à 200 mA (pendant l’envoi de données) |
| Protocoles de transmission | TRK8, DC-09_2007, DC-09_2012, TL150 |
| Chiffrement des messages | AES 128 |
| Modification des paramètres | Avec le logiciel TrikdisConfig, à distance ou en local par le port USB-C |
| Conditions d’utilisation | Température de -10 °C à 50 °C, humidité relative jusqu’à 80 % à +20 °C |
| Dimensions du transmetteur | 92 x 62 x 26 mm |
| Poids | 80 g |

### Éléments du transmetteur

1.  Connecteur SMA de l’antenne cellulaire

2.  Voyants

3.  Encoche d’ouverture du boîtier (face avant)

4.  Bornier pour les raccordements externes

5.  Port USB-C pour la programmation du transmetteur

6.  Bouton « RESET »

7.  Logement de la carte SIM

<img alt="Éléments du transmetteur GT+ avec repères numérotés. À gauche, le boîtier fermé : 1 connecteur SMA de l’antenne cellulaire, 2 voyants, 3 encoche d’ouverture du boîtier. À droite, le boîtier ouvert avec la carte électronique : 4 bornier pour les raccordements externes, 5 port USB-C de programmation, 6 bouton RESET, 7 logement de la carte SIM." src="./image4.webp" style="width:4.630009842519685in;height:3.11000656167979in" />

### Fonction des bornes

| Borne | Description |
|----------|-------------|
| +12 /​ 24 VDC | Alimentation +10 V/​+32 V DC |
| -12 /​ 24 VDC | Alimentation 0 V DC |
| TIP | Borne à raccorder à la borne TIP de la centrale d’alarme |
| RING | Borne à raccorder à la borne RING de la centrale d’alarme |
| CLK | Bornes du bus série pour le raccordement direct à la centrale |
| 1 I/​O | 1re borne d’entrée/sortie (réglage par défaut : IN, circuit NO) |
| 2 I/​O | 2e borne d’entrée/sortie (réglage par défaut : IN, circuit NO) |
| A 485 | Contact A du bus RS485 |
| B 485 | Contact B du bus RS485 |

### Signalisation par voyants

| Voyant | État | Description |
|-----------|--------------|-------------|
| NETWORK | Éteint | Pas de connexion au réseau mobile |
| NETWORK | Jaune clignotant | Connexion au réseau mobile en cours |
| NETWORK | Vert fixe avec clignotements jaunes | Le transmetteur est connecté au réseau mobile. / Niveau de signal cellulaire suffisant : niveau 3 en 4G (trois clignotements jaunes) |
| DATA | Éteint | Aucun événement en attente d’envoi |
| DATA | Vert fixe | Des événements non envoyés sont stockés dans la mémoire tampon |
| DATA | Vert clignotant | (Mode configuration) Transfert de données vers/depuis le transmetteur en cours |
| POWER | Éteint | L’alimentation est coupée ou débranchée |
| POWER | Vert fixe | L’alimentation est présente, avec une tension suffisante |
| POWER | Jaune fixe | La tension d’alimentation est insuffisante (≤ 11,5 V) |
| POWER | Vert fixe et jaune clignotant | (Mode configuration) Le transmetteur est prêt à être configuré |
| POWER | Jaune fixe | (Mode configuration) Pas de connexion avec l’ordinateur |
| TROUBLE | Éteint | Aucun problème de fonctionnement |
| TROUBLE | 1 clignotement rouge | Carte SIM introuvable |
| TROUBLE | 2 clignotements rouges | Problème de code PIN de la carte SIM (code PIN incorrect) |
| TROUBLE | 3 clignotements rouges | Problème de programmation (pas d’APN) |
| TROUBLE | 4 clignotements rouges | Problème d’enregistrement sur le réseau mobile |
| TROUBLE | 5 clignotements rouges | Problème d’enregistrement sur le réseau GPRS/UMTS |
| TROUBLE | 6 clignotements rouges | Pas de connexion avec le récepteur |
| TROUBLE | 7 clignotements rouges | Liaison perdue avec la centrale |
| TROUBLE | 8 clignotements rouges | Le numéro ICCID saisi ne correspond pas au numéro ICCID de la carte SIM |
| TROUBLE | Rouge clignotant | (Mode configuration) Défaut de mémoire |
| TROUBLE | Rouge fixe | (Mode configuration) Le firmware est corrompu |
| BAND | 1 clignotement vert | Aucun |
| BAND | 2 clignotements verts | GSM |
| BAND | 3 clignotements verts | GPRS |
| BAND | 4 clignotements verts | EDGE |
| BAND | 5 clignotements verts | HSDPA, HSUPA, HSPA+, WCDMA |
| BAND | 6 clignotements verts | LTE TDD, LTE FDD |

!!! note
    Les lignes marquées « (Mode configuration) » décrivent les voyants lorsque le transmetteur est en mode configuration. Pour vérifier le fonctionnement normal, débranchez d’abord le câble USB.

### Schéma fonctionnel d’utilisation du transmetteur *GT+*

<img alt="Schéma fonctionnel d’utilisation du GT+ : de la centrale d’alarme au transmetteur LTE. Le transmetteur envoie par GSM des appels et des SMS vers un téléphone équipé de l’application Protegus, et par LTE vers Internet. D’Internet, le serveur Protegus joint le même téléphone, et une liaison bidirectionnelle mène au récepteur du centre de télésurveillance de la société de télésurveillance, qui alimente le logiciel de télésurveillance Monas MS." src="./image5.webp" style="width:7.0875in;height:3.0104166666666665in" />

!!! note
    Avant de commencer, assurez-vous de disposer des éléments suivants :

    1.  Câble USB-C pour la configuration.

    2.  Câble d’au moins 4 fils pour raccorder le transmetteur à la centrale.

    3.  Câble CRP2.4 pour raccorder le port série d’une centrale Paradox.

    4.  Tournevis plat de 2,5 mm.

    5.  Antenne cellulaire à gain suffisant si la couverture réseau est
        faible à l’endroit de l’installation.

    6.  Carte SIM activée (la demande de code PIN peut être désactivée).

    7.  Manuel d’installation de la centrale concernée.

    Commandez les composants nécessaires séparément auprès de votre distributeur local.
## Configuration rapide avec le logiciel *TrikdisConfig* 

1.  Téléchargez le logiciel de configuration **TrikdisConfig** sur [www.trikdis.com](http://www.trikdis.com) ([lien direct](https://drive.google.com/uc?export=download&id=1yXhcBs9oGJ6_qNTElp77_pmi1miGmpQV)) et installez-le.

2.  Ouvrez le boîtier du GT+ avec un tournevis plat, comme indiqué ci-dessous :

    <img alt="Dessin au trait montrant comment ouvrir le boîtier du GT avec un tournevis plat : l’introduire dans la jointure supérieure près de l’antenne et faire levier vers l’extérieur, puis l’introduire dans la jointure inférieure et faire levier vers le bas. Une vue de détail montre l’emplacement du port USB-C sur le bord de la carte électronique." src="./image6.webp" style="width:6.543346456692913in;height:1.7866699475065617in" />

3.  À l’aide d’un câble USB-C, raccordez le GT+ à l’ordinateur.

4.  Lancez TrikdisConfig. Le logiciel reconnaît automatiquement le transmetteur raccordé et ouvre une fenêtre de configuration.

5.  Cliquez sur **Read [F4]** pour lire les paramètres du transmetteur. Si le code est demandé, saisissez dans la fenêtre qui s’affiche le code à 6 chiffres de l’administrateur ou de l’installateur.

Les paragraphes ci-dessous décrivent les paramètres à régler pour que le transmetteur commence à envoyer les événements au centre de télésurveillance et pour que le système de sécurité puisse être commandé avec l’application Protegus2.

### Paramètres de connexion à l’application Protegus2

**Dans la fenêtre Panel settings :**

<img alt="Fenêtre « Panel settings » de TrikdisConfig : le champ Communication protocol (TLC) est mis en évidence, réglé sur 2. AUTO." src="./image7.webp" style="width:7.086614173228346in;height:1.5866141732283465in" />

1.  Si le transmetteur est raccordé aux bornes TIP/RING de la centrale, choisissez le réglage **AUTO**.

<img alt="Fenêtre « Panel settings » de TrikdisConfig, section Serial Bus : Security panel model est mis en évidence, réglé sur 5. PARADOX SP/MG se... ; la case Remote Arm/Disarm est mise en évidence et cochée ; le champ Security panel PC download password est mis en évidence, réglé sur 1234. Communication protocol (TLC) affiche 1. DISABLED." src="./image8.webp" style="width:7.086614173228346in;height:1.984251968503937in" />

Le transmetteur est raccordé au Keybus ou au bus série de la centrale.

2. Sélectionnez le **Security panel model** correspondant à la centrale qui sera raccordée au transmetteur.

2.  Cochez **Remote Arm/Disarm** si vous voulez que les utilisateurs puissent commander la centrale dans l’application Protegus2 avec leur code de clavier. Ce paramètre n’apparaît que pour les centrales commandées directement.

3.  Pour la commande directe des centrales Paradox et Texecom, saisissez le **Security panel PC download password**. Il doit correspondre au mot de passe saisi dans la centrale.

Lorsqu’une centrale DSC est raccordée à la fois au Keybus et aux bornes TIP/RING, réglez **Communication protocol** sur **AUTO** et sélectionnez le modèle de la centrale DSC dans **Security panel model**. Cochez **Remote Arm/Disarm** pour commander la centrale depuis Protegus2. Voir 3.2.1.2.

!!! note
    Pour que la commande directe de la centrale fonctionne, vous devrez modifier les paramètres de la centrale. La procédure est décrite au chapitre 4 « Programmation de la centrale ». Vous y trouverez la procédure pour modifier le mot de passe de téléchargement PC/UDL.
**Dans la fenêtre User reporting, onglet PROTEGUS Cloud :**

<img alt="Fenêtre « User reporting » de TrikdisConfig, onglet PROTEGUS Cloud : la case Enable connection est mise en évidence et cochée, et le champ PROTEGUS Cloud access Code est mis en évidence, réglé sur 123456." src="./image9.webp" style="width:7.086614173228346in;height:1.9566929133858268in" />

5. Cochez la case **Enable connection** pour activer la connexion au Protegus Cloud.

6.  Modifiez le **PROTEGUS Cloud access Code** de connexion à Protegus2 si vous voulez que les utilisateurs doivent le saisir lors de l’ajout du système dans l’application Protegus2 (mot de passe par défaut : 123456). Important : si vous modifiez le code dans TrikdisConfig, vous devez aussi le modifier dans l’application Protegus2.

**Dans la fenêtre SIM card :**

<img alt="Fenêtre « Network settings » de TrikdisConfig, onglet SIM1 : SIM card PIN est mis en évidence, réglé sur 1111 ; APN est mis en évidence, réglé sur internet ; les champs DNS 1 et DNS 2, vides, sont mis en évidence." src="./image10.webp" style="width:7.086614173228346in;height:3.0393700787401574in" />

7. Saisissez le code **SIM card PIN**.

8.  Modifiez le nom de l’**APN**. L’**APN** se trouve sur le site de l’opérateur de la carte SIM (« internet » est universel et fonctionne sur les réseaux de nombreux opérateurs).

9.  Le serveur DNS de Google est défini par défaut. **Quels que soient les paramètres IP, vérifiez que les adresses DNS correspondent à celles prises en charge par votre fournisseur d’accès.**

10.  Le serveur DNS de Google est défini par défaut. **Quels que soient les paramètres IP, vérifiez que les adresses DNS correspondent à celles prises en charge par votre fournisseur d’accès.**

Une fois la configuration terminée, cliquez sur le bouton **Write [F5]** et débranchez le câble USB.

!!! note
    Pour en savoir plus sur les autres paramètres du GT+ dans
    TrikdisConfig, voir le chapitre 6 « Description des fenêtres de TrikdisConfig ».
### Paramètres de connexion au centre de télésurveillance

**Dans la fenêtre System settings :**

<img alt="Fenêtre « System settings » de TrikdisConfig : le champ Object ID est mis en évidence, réglé sur 561234. Visibles aussi : Module ID 0123456789, Administrator code 123456, Installer code 654321 et Only an administrator can restore coché." src="./image11.webp" style="width:7.086614173228346in;height:1.5866141732283465in" />

1.  Saisissez le numéro **Object ID** (numéro de compte) fourni par le centre de télésurveillance (6 caractères, 0-9, A-F. **N’utilisez pas les Object ID FFFE et FFFF**).

<img alt="Fenêtre « Panel settings » de TrikdisConfig : le champ Communication protocol (TLC) est mis en évidence, réglé sur 2. AUTO." src="./image12.webp" style="width:7.086614173228346in;height:1.5866141732283465in" />

2.  Si le transmetteur est raccordé aux bornes TIP/RING de la centrale, choisissez le réglage **AUTO**.

<img alt="Fenêtre « Panel settings » de TrikdisConfig, section Serial Bus : le champ Security panel model est mis en évidence, réglé sur 5. PARADOX SP/MG se... Communication protocol (TLC) affiche 1. DISABLED." src="./image13.webp" style="width:7.086614173228346in;height:1.984251968503937in" />

3. Le transmetteur est raccordé au Keybus ou au bus série de la centrale. Sélectionnez le **Security panel model** correspondant à la centrale qui sera raccordée au transmetteur.

**Dans la fenêtre CMS reporting, réglages du groupe Primary channel :**

<img alt="Fenêtre « CMS reporting » de TrikdisConfig, onglet CMS settings, Primary channel : les champs Communication type (Disable), Protocol, Encryption key (1234567890ABCDEF), Domain or IP, Port et TCP or UDP (TCP) sont mis en évidence. Le groupe Primary channel Backup en dessous, avec les mêmes champs, est également mis en évidence." src="./image14.webp" style="width:7.086614173228346in;height:3.3464566929133857in" />

4. **Communication type** : sélectionnez le mode de connexion **IP**.

5.  **Protocol** : sélectionnez le type de protocole des messages d’événements : **TRK8** (vers les récepteurs TRIKDIS), **DC-09_2007** ou **DC-09_2012** (vers les récepteurs universels), **TL150** (vers les récepteurs SUR-GARD).

6.  **Encryption key** : saisissez la clé de chiffrement définie dans le récepteur.

7.  **Domain or IP** : saisissez le domaine ou l’adresse IP du récepteur.

8.  **Port** : saisissez le numéro de port réseau du récepteur.

9.  **TCP or UDP** : choisissez le protocole de transmission des événements (**TCP** ou **UDP**).

10.  (Recommandé) Configurez les paramètres du groupe **Primary channel Backup**.

**Dans la fenêtre SIM card :**

<img alt="Fenêtre « Network settings » de TrikdisConfig, onglet SIM1 : SIM card PIN est mis en évidence, réglé sur 1111 ; APN est mis en évidence, réglé sur internet ; les champs DNS 1 et DNS 2, vides, sont mis en évidence." src="./image15.webp" style="width:7.086614173228346in;height:3.031496062992126in" />

11. Saisissez le code **SIM card PIN**.

12. Modifiez le nom de l’**APN**. L’**APN** se trouve sur le site de l’opérateur de la carte SIM (« internet » est universel et fonctionne sur les réseaux de nombreux opérateurs).

13. Le serveur DNS de Google est défini par défaut. **Quels que soient les paramètres IP, vérifiez que les adresses DNS correspondent à celles prises en charge par votre fournisseur d’accès.**

14. Le serveur DNS de Google est défini par défaut. **Quels que soient les paramètres IP, vérifiez que les adresses DNS correspondent à celles prises en charge par votre fournisseur d’accès.**

Une fois la configuration terminée, cliquez sur **Write [F5]** et débranchez le câble USB.

!!! note
    Pour en savoir plus sur les autres paramètres du GT+ dans
    TrikdisConfig, voir le chapitre 6 « Description des fenêtres de TrikdisConfig ».
## Installation et raccordement

### Procédure d’installation

1.  Retirez le capot supérieur et extrayez le bornier.

2.  Insérez la carte SIM dans son logement.

3.  Retirez la carte électronique de la partie inférieure du boîtier.

4.  Fixez la partie inférieure à un endroit adapté avec des vis.

5.  Remettez la carte électronique dans le boîtier, puis enfichez le bornier.

6.  Vissez l’antenne cellulaire.

7.  Refermez le capot supérieur.

<img alt="Dessin au trait : à gauche, la carte électronique en cours de dégagement du boîtier, avec une languette entourée près du connecteur d’antenne et une flèche indiquant le sens de dégagement ; à droite, le fond du boîtier vide avec deux plots de vis de fixation entourés." src="./image16.webp" style="width:3.937007874015748in;height:2.015748031496063in" />

<img alt="Dessin au trait du logement SIM de la carte électronique, avec une flèche indiquant l’insertion d’une carte nano-SIM dans le logement." src="./image17.webp" style="width:2.2913385826771653in;height:0.984251968503937in" />

!!! note
    Vérifiez que la carte SIM est activée. / Vérifiez que le service
    Internet mobile (données mobiles) est activé si la connexion se fait par le canal IP. / Pour éviter
    de saisir le code PIN dans TrikdisConfig, insérez la carte SIM dans
    votre téléphone mobile et désactivez la demande de code PIN.
### Schémas de raccordement du transmetteur à une centrale d’alarme

Raccordez le transmetteur à la centrale en suivant l’un des schémas ci-dessous.

<!-- terminal-label-note -->

!!! note "Remarque"
    Dans les schémas ci-dessous, **+DC** et **−DC** sont les bornes repérées **+12/24 VDC** et **−12/24 VDC** sur le transmetteur, et **A RS485** / **B RS485** sont les bornes repérées **A 485** / **B 485**.

#### DSC

##### Keybus

<img class="wiring-diagram" alt="Schéma de raccordement : Keybus de la centrale DSC vers le GT+. RED vers +DC, BLK vers -DC, YEL vers CLK, GRN vers DATA." src="./wiring-dsc.webp" width="545" height="480" />

!!! note
    Avec le Keybus seul, le transmetteur reçoit de la centrale l’état général des zones et ne peut pas en connaître le type (incendie, intrusion, fuite d’eau, etc.). Toutes les alarmes sont transmises comme alarme générale, Contact ID E130, et certains centres de télésurveillance traitent ces événements autrement que le type de zone réellement déclenché. Pour transmettre les événements avec les codes Contact ID ou SIA propres à la centrale (par exemple E110 pour une alarme incendie), raccordez aussi les bornes TIP/RING, voir 3.2.1.2.

    Un détecteur de fumée 2 fils sur la borne PGM2 de la centrale (option 04 de PGM2) est transmis en Contact ID E140, alarme générale, et non en alarme incendie E111. Pour le transmettre comme incendie, raccordez aussi les bornes TIP/RING.

    Un détecteur de fumée 2 fils sur la borne PGM2 de la centrale (option 04 de PGM2) est transmis en Contact ID E140, alarme générale, et non en alarme incendie E111. Pour le transmettre comme incendie, raccordez aussi les bornes TIP/RING.

##### Keybus et TIP/RING

<img class="wiring-diagram" alt="Schéma de raccordement : centrale DSC vers le GT+. Keybus : RED vers +DC (+12V), BLK vers -DC, YEL vers CLK, GRN vers DATA. Bornes du transmetteur téléphonique : TIP de la centrale vers TIP du GT+, RING de la centrale vers RING du GT+." src="./wiring-dsc-tip-ring.webp" width="650" height="513" />

Le Keybus sert à la commande et à l’état de la centrale : armement/désarmement à distance, états des partitions et des zones. Les événements sont transmis par le transmetteur téléphonique de la centrale raccordé aux bornes TIP/RING, donc avec les codes Contact ID ou SIA propres à la centrale. Les événements du Keybus ne sont pas envoyés une seconde fois tant que TIP/RING est utilisé.

Lorsque vous raccordez le transmetteur au Keybus et aux bornes TIP/RING de la centrale, vous devez définir les paramètres suivants du transmetteur GT+ dans la fenêtre **Panel settings** :

1.  Réglez **Communication protocol** sur **AUTO**.

2.  Sélectionnez le modèle de centrale DSC dans **Security panel model**.

3.  Cochez **Remote Arm/Disarm** si vous voulez que les utilisateurs puissent commander la centrale avec l’application Protegus2.

Le transmetteur téléphonique de la centrale DSC doit être programmé pour envoyer les événements, comme décrit au chapitre 4.1.1 « DSC ».

#### PARADOX

##### Port série

<img class="wiring-diagram" alt="Schéma de raccordement : port série de la centrale PARADOX vers le GT+ par le câble EX-CRP2.4 (commandé séparément). Fil rouge vers +DC, noir vers -DC, jaune vers CLK, vert vers DATA." src="./wiring-paradox.webp" width="650" height="481" />

##### Bus clavier et TIP/RING (SP/SP+/MG/MG+)

<img class="wiring-diagram" alt="Schéma de raccordement : centrale PARADOX SP, SP+, MG ou MG+ vers le GT+. Bus clavier : +AUX vers +DC (+12V), -AUX vers -DC, GRN vers DATA, YEL vers CLK. Bornes du transmetteur téléphonique : TIP de la centrale vers TIP du GT+, RING de la centrale vers RING du GT+." src="./image23.webp" width="650" height="544" />

Ce raccordement utilise le bus clavier de la centrale à la place de son port série, ce qui évite l’achat du déverrouillage payant du port série Paradox.

!!! note
    Ce raccordement nécessite le firmware 1.21 ou supérieur du transmetteur.

Lorsque vous raccordez le transmetteur au bus clavier et aux bornes TIP/RING de la centrale, vous devez définir les paramètres suivants du transmetteur GT+ :

1.  Sélectionnez **AUTO**.

2.  Sélectionnez le modèle de centrale **7. Paradox SP+/MG+ series KeyBus**.

3.  Cochez **Remote Arm/Disarm** si vous voulez que les utilisateurs puissent commander la centrale avec l’application Protegus2 en utilisant le code de leur propre clavier.

4.  Pour commander directement la centrale d’alarme, saisissez le **Security panel PC download password**. Il doit correspondre au mot de passe saisi dans la centrale d’alarme.

<img alt="Fenêtre « Panel settings » de TrikdisConfig : Communication protocol (TLC) est mis en évidence, réglé sur 2. AUTO ; Security panel model est mis en évidence, réglé sur 7. PARADOX SP+/MG+... ; la case Remote Arm/Disarm est mise en évidence et cochée ; le champ Security panel PC download password est mis en évidence, réglé sur 1234." src="./image24.webp" style="width:7.086614173228346in;height:1.9724409448818898in" />

La centrale Paradox doit être programmée pour transmettre les événements au centre de télésurveillance et pour la commande à distance depuis l’application Protegus2, comme décrit au chapitre 4.1.2 « PARADOX ».

#### CADDX

<img class="wiring-diagram" alt="Schéma de raccordement : bus clavier de la centrale CADDX vers le GT+. POS vers +DC, COM vers -DC, DATA vers DATA (TIP, RING et CLK ne sont pas raccordés)." src="./wiring-caddx.webp" width="535" height="479" />

#### TEXECOM

<img class="wiring-diagram" alt="Schéma de raccordement : port série de la centrale TEXECOM vers le GT+ par le câble EX-CRP4 (commandé séparément). Fil rouge vers +DC, noir vers -DC, bleu vers CLK, blanc vers DATA." src="./wiring-texecom.webp" width="661" height="479" />

#### INNERRANGE INCEPTION

<img class="wiring-diagram" alt="Schéma de raccordement : Inner Range Inception vers le GT+. VOUT + (+12V) vers +DC et VOUT 0V vers -DC ; depuis le port USB de la centrale par le câble Inner Range 993030USB : fil noir vers la ligne 0V/-DC, fil vert vers CLK, fil blanc vers DATA." src="./wiring-innerrange-inception.webp" width="634" height="478" />

#### INNERRANGE INTEGRITI

<img class="wiring-diagram" alt="Schéma de raccordement : Inner Range Integriti Port 0 vers le GT+ par le câble Inner Range INTG-996795. +DET (+13V) vers +DC, GND 5 vers -DC, Rx 3 vers CLK, Tx 2 vers DATA." src="./wiring-innerrange-integriti.webp" width="563" height="459" />

#### Honeywell Vista-15, Vista-20, Vista-48

<img class="wiring-diagram" alt="Schéma de raccordement : bus clavier de la centrale Honeywell Vista-15, Vista-20, Vista-48 vers le GT+. Borne 5 vers +DC (+12V), borne 4 vers -DC, borne 7 vers CLK, borne 6 vers DATA." src="./wiring-honeywell-vista.webp" width="575" height="479" />

#### Centrale (transmetteur téléphonique, TIP/RING)

<img class="wiring-diagram" alt="Schéma de raccordement : centrale quelconque vers le GT+ par son transmetteur téléphonique. +AUX vers +DC (+12V), -AUX vers -DC, TIP vers TIP, RING vers RING (bornes du transmetteur téléphonique)." src="./wiring-control-panel-tip-ring.webp" width="747" height="479" />

### Schéma de raccordement à la zone clé de la centrale

Suivez ce schéma si la centrale est armée/désarmée par une sortie PGM du GT+ qui active/désactive la zone clé de la centrale.

!!! note
    Le transmetteur GT+ a 2 bornes universelles d’entrée/sortie qui peuvent
    être réglées en mode OUT (PGM). Les sorties (OUT) peuvent commander
    deux partitions du système de sécurité. Si vous voulez commander le système de
    cette façon, dans TrikdisConfig, dans la fenêtre **System settings**,
    décochez **Remote Arm/Disarm**. Les applications Protegus2 doivent être
    configurées avec les paramètres décrits au chapitre 5.2 « Paramètres
    supplémentaires pour armer/désarmer le système avec la zone clé de la centrale ».

<img alt="Schéma de raccordement : bornes de la centrale vers le GT+, armement par les zones clés. Keybus ou port série : RED (+12V) vers +DC, BLK vers -DC, YEL vers CLK, GRN vers DATA. Zones (à clé) : 1re partition vers 1 I/O, 2e partition vers 2 I/O. Les bornes TIP, RING, A RS485 et B RS485 du GT+ ne sont pas raccordées." src="./image25.webp" style="width:3.813340988626422in;height:2.28667104111986in" />

Le transmetteur est raccordé au transmetteur téléphonique (bornes TIP/RING) de la centrale. / Armement/désarmement de la centrale par la zone clé.

<img alt="Schéma de raccordement : centrale vers le GT+, armement par les zones clés. Alimentation : +AUX (+12 V) vers +DC, -AUX vers -DC. Bornes du transmetteur téléphonique : TIP vers TIP, RING vers RING. Zone (à clé) : 1re partition vers 1 I/O, 2e partition vers 2 I/O. Les bornes CLK, DATA, A RS485 et B RS485 du GT+ ne sont pas raccordées." src="./image26.webp" style="width:3.806674321959755in;height:2.533338801399825in" />

### Schémas de raccordement des entrées

Le transmetteur a 2 bornes universelles d’entrée/sortie qui peuvent être réglées en mode entrée IN. Des circuits NO, NF, NO/RFL, NF/RFL, NO/DRFL, NF/DRFL peuvent être raccordés à la borne d’entrée. Réglage par défaut : entrée **1** **I/O** – NO ; entrée **2** **I/O** – NO. Le type d’entrée se modifie dans la fenêtre TrikdisConfig **IN/OUT -> Type.**

Raccordez l’entrée selon le type d’entrée choisi (NO, NF, NO/RFL, NF/RFL, NO/DRFL, NF/DRFL), comme indiqué dans les schémas ci-dessous :

<img alt="Six schémas de raccordement d’entrée, chacun de COM vers INx. NO : court-circuit - alarme, ouvert - rétablissement. NF : court-circuit - rétablissement, ouvert - alarme. NF avec une résistance de fin de ligne de 2,2k en série (RFL 2,2k) : court-circuit - alarme, ouvert - alarme, 2,2k - rétablissement. NO avec une résistance de fin de ligne de 2,2k en parallèle : court-circuit - alarme, ouvert - alarme, 2,2k - rétablissement. NO avec reconnaissance de l’autoprotection (DRFL) : un contact d’autoprotection et une résistance de 2,2k en série, puis le contact NO avec une seconde résistance de 2,2k en parallèle ; court-circuit - autoprotection, ouvert - autoprotection, 2,2k - alarme, 3,3k-5,5k - rétablissement. NF avec reconnaissance de l’autoprotection (DRFL) : le même montage avec un contact NF ; court-circuit - autoprotection, ouvert - autoprotection, 2,2k - rétablissement, 3,3k-5,5k - alarme." src="./image27.webp" style="width:5.169291338582677in;height:4.003937007874016in" />

!!! note
    Si vous devez raccorder davantage d’entrées ou de sorties au transmetteur,
    raccordez le module d’extension TRIKDIS iO-8. Le mode de raccordement est décrit
    dans le [manuel de l’iO-8](../../../expanders/io-8/index.md) et au chapitre 3.6 « Schémas de raccordement des
    modules d’extension iO-8 ».
### Schémas de raccordement d’un relais

Avec les contacts d’un relais, vous pouvez commander (activer/désactiver) divers appareils électriques. La borne I/O du transmetteur doit être réglée en mode sortie (OUT).

<img alt="Schéma de raccordement : bornes +DC et x I/O du GT+ vers la bobine d’un relais ; les contacts secs du relais sont repérés NF, C et NO." src="./image28.webp" style="width:2.3300043744531935in;height:0.9100021872265966in" />

### Schémas de raccordement des modules d’extension iO-8

Si vous devez raccorder davantage d’entrées ou de sorties au transmetteur, raccordez le module d’extension TRIKDIS *iO-8*. La configuration des modules d’extension raccordés au *GT+* est décrite au chapitre 6.8 « Fenêtre RS485 modules ».

<img alt="Schéma de raccordement : centrale vers le GT+ et le module d’extension iO-8. Alimentation (+12 V) : +AUX de la centrale vers +DC du GT+ et +DC de l’iO-8, -AUX de la centrale vers -DC du GT+ et -DC de l’iO-8. Bus RS485 : A RS485 du GT+ vers A (RS485) de l’iO-8, B RS485 du GT+ vers B (RS485) de l’iO-8." src="./image29.webp" style="width:3.6475076552930883in;height:2.0725043744531932in" />

### Mise sous tension du transmetteur

Pour démarrer le transmetteur, mettez sous tension l’alimentation de la centrale d’alarme. Les voyants du transmetteur GT+ doivent indiquer ceci :

- le voyant « POWER » s’allume en vert lorsque l’alimentation est présente ;

- le voyant « NETWORK » s’allume en vert et clignote en jaune lorsque le transmetteur est enregistré sur le réseau mobile.

!!! note
    Un niveau de signal 4G suffisant correspond au niveau trois (trois
    clignotements jaunes du voyant « NETWORK »). / Si vous comptez moins de clignotements jaunes du voyant « NETWORK », le niveau du signal réseau est insuffisant. Nous
    recommandons de choisir un autre emplacement pour installer le transmetteur, ou d’utiliser une
    antenne cellulaire plus sensible. / Si vous voyez une autre
    signalisation des voyants, elle indique un défaut. Diagnostiquez-le en suivant le
    tableau de signalisation des voyants du chapitre 1.7 « Signalisation par
    voyants ». / Si aucun voyant du GT+ ne s’allume,
    vérifiez l’alimentation et les raccordements.
## Programmation de la centrale

### Programmation des centrales lorsque le transmetteur est raccordé au Keybus ou au bus série

Cette section décrit comment programmer la centrale d’alarme pour que le transmetteur GT+ puisse lire les événements de la centrale et la commander à distance.

Pour activer la commande à distance de la centrale, vérifiez que la case **Remote Arm/Disarm** est cochée dans la fenêtre TrikdisConfig **Panel settings**.

#### DSC

**Keybus.** Les centrales DSC n’ont pas besoin d’être programmées.

**Keybus et TIP/RING.** Programmez le transmetteur téléphonique de la centrale pour qu’il envoie les événements. Le tableau concerne la **DSC PowerSeries PC1616** (**PC1832, PC1864**). Avec le clavier raccordé à la centrale, entrez en programmation : [\*][8][code installateur], puis saisissez le numéro de section.

| Section | Valeur |
|---------|-------|
| [301] Premier numéro de téléphone | N’importe quel numéro de plus de quatre chiffres, sans D au début (par exemple 5555555). D fait attendre la tonalité à la centrale ; sans D, le numéro est composé plus vite. Le transmetteur répond à tous les appels |
| [310] Numéro de compte du système | Numéro de compte à quatre chiffres suivi de FF (par exemple 1234FF). Utilisez HEX A à la place de chaque chiffre 0 |
| [311] Numéro de compte de la partition 1 | Numéro de compte à quatre chiffres. Utilisez HEX A à la place de chaque chiffre 0 |
| [350] Format du transmetteur | 03 (Contact ID) pour le numéro de téléphone 1 |
| [351]–[376] Directions d’appel du transmetteur | Activez les groupes d’événements nécessaires pour le numéro de téléphone 1 : Alarme/Rétablissement, Ouverture/Fermeture, Autoprotection alarme/rétablissement, Maintenance du système, Transmissions de test. Vérifiez en particulier Ouverture/Fermeture : sur certaines centrales DSC, cette option est désactivée par défaut |
| [380] Première option du transmetteur | Option 1 sur ON (transmetteur activé). Option 3 sur OFF (numérotation DTMF) |
| [381] Deuxième option du transmetteur | Option 7 sur OFF (les codes de transmission Contact ID sont générés automatiquement) |
| [320]–[349] Codes de transmission | Toute valeur autre que 00 pour les événements à transmettre |
| [015] Troisième option du système | Option 7 sur OFF (surveillance de la ligne téléphonique, TLM, désactivée) |

!!! note
    Désactivez la surveillance de la ligne téléphonique. Si la TLM reste activée, la centrale peut afficher un défaut de ligne téléphonique. Le délai du défaut TLM se règle dans la section [377].

!!! note
    Les numéros de section ci-dessus concernent les PC1616, PC1832 et PC1864 (guide d’installation v4.x). Les autres modèles DSC peuvent utiliser d’autres numéros de section ; consultez le manuel de programmation de la centrale.

#### PARADOX

Les centrales Paradox ne doivent être programmées que pour la commande directe avec Protegus2. Vous n’avez pas besoin de programmer les centrales Paradox pour la lecture des événements.

Pour la commande à distance des centrales Paradox, vous devez définir un mot de passe de téléchargement PC. Ce mot de passe doit correspondre à celui défini dans la fenêtre TrikdisConfig **Panel settings**, lorsque la case **Remote Arm/Disarm** a été cochée.

Pour définir ce mot de passe, avec le clavier raccordé à la centrale d’alarme :

- Pour les séries MAGELLAN et SPECTRA : allez à la case 911 et saisissez le mot de passe de téléchargement PC à 4 chiffres.

- Pour la série DIGIPLEX EVO : allez à la case 3012 et saisissez le mot de passe de téléchargement PC à 4 chiffres.

**Bus clavier et TIP/RING (SP/SP+/MG/MG+).** La centrale doit aussi être programmée pour transmettre les événements au centre de télésurveillance et pour la commande à distance depuis l’application Protegus2 :

| **Case** |     **Données**     | **Case** | **Données** |
|:--------:|:----------------:|:--------:|:--------:|
|   801    | \*\*\*\*\*\*\*\* |   815    |  123456  |
|   811    |       1111       |   911    |   1234   |
|   812    |       2222       |          |          |

#### TEXECOM

Les centrales Texecom doivent être programmées à la fois pour la lecture des événements et pour la commande à distance.

Vous devez définir le **UDL passcode** de la centrale Texecom. Ce mot de passe doit correspondre à celui défini dans la fenêtre TrikdisConfig **Panel settings**, lorsque la case **Remote Arm/Disarm** a été cochée.

La centrale peut être programmée avec le logiciel Texecom Wintex. Saisissez le **UDL passcode** (code à 4 chiffres) dans la fenêtre **Communication Options**, onglet **Options**.

Vous pouvez aussi programmer avec un clavier raccordé à la centrale d’alarme :

1.  Saisissez le code installateur à 4 chiffres et appuyez sur la touche [Menu] pour entrer dans le menu de programmation.

2.  Appuyez aussitôt sur la touche [9].

3.  Appuyez sur [7][6], puis sur [2]. Saisissez le **UDL passcode** à 4 chiffres (le **UDL passcode** doit correspondre au **PC login password** du transmetteur GT+).

4.  Appuyez sur [Yes] et quittez la programmation en appuyant sur [Menu].

#### UTC INTERLOGIX (CADDX)

Avec le clavier raccordé à la centrale d’alarme :

1.  Appuyez sur [\*][8] et saisissez le code installateur (par défaut : 9713).

2.  Saisissez le numéro d’appareil attribué au transmetteur raccordé (par défaut : 0).

3.  Définissez les paramètres ci-dessous pour chaque ligne. Saisissez successivement la position, le numéro de segment et le réglage voulu. Une pression sur [\*] (astérisque) vous ramène au champ de saisie local.

| Position | Segment | Réglage |
|----------|---------|---------|
| 23 | 3 | 12345678 |
| 37 (facultatif) | 3 | 12345678 |
| 37 (facultatif) | 4 | 1234567* |
| 90 | 3 | 12345678 |
| 93 | 3 | 12345678 |
| 96 | 3 | 12345678 |
| 99 | 3 | 12345678 |
| 102 | 3 | 12345678 |
| 105 | 3 | 12345678 |
| 108 | 3 | 12345678 |

Une fois tous les champs listés programmés, appuyez deux fois sur [Exit] pour quitter la programmation.

#### INNERRANGE

La version de la centrale **Innerrange Inception** doit être **2.3.0.3507-r0** ou supérieure.

La centrale doit être connectée à Internet. Connectez-vous à **Innerrange Inception** en saisissant : <https://skytunnel.com.au/inception/SERIALNUMBER>, où SERIALNUMBER est le numéro du contrôleur, inscrit sur le boîtier de la centrale.

Ouvrez **Configuration > General > Alarm Reporting**. Dans le groupe de paramètres **3rd Party Device Configuration**, vous devez saisir :

<img alt="Logiciel Innerrange Inception, page Alarm Reporting, groupe 3rd Party Device Configuration : la case Enable 3rd Party Device Reporting est cochée (en évidence), 3rd Party Device Type est réglé sur Trikdis (en évidence), Serial Port est réglé sur Serial Port 1 (Plugged In, In Use By 3rd Party Device) (en évidence)." src="./image30.webp" style="width:6.625984251968504in;height:3.2125984251968505in" />

1.  **Enable 3rd Party Device Reporting** : cochez cette case.

2.  **3rd Party Device Type** : choisissez « Trikdis ».

3.  **Serial port** : choisissez « Serial Port 1 (Plugged In, In Use By 3rd Party Device) ».

4.  Enregistrez les paramètres et quittez l’application.

#### HONEYWELL ADEMCO VISTA

Suivez ces étapes pour les centrales **Honeywell Ademco Vista-20** et **Honeywell Ademco Vista-48**. **Le firmware de la centrale doit être en version V5.3 ou supérieure.** Avec un clavier raccordé à la centrale :

1.  Entrez en programmation. Saisissez le code installateur [4][1][1][2] puis [8][0][0] . Autre méthode : mettez la centrale sous tension. Dans les 50 secondes qui suivent la mise sous tension, appuyez en même temps sur les touches [\*] et [#] (cette méthode s’utilise lorsque la programmation a été quittée par [\*][9][8] sur le clavier).

2.  Activez l’envoi des événements Contact ID par LRR. Appuyez sur [\*][2][9][1][\*] sur le clavier.

3.  Si vous utilisez la fonction **Remote Arm/Disarm**, autorisez l’utilisation de la 2e adresse AUI. Sur le clavier, appuyez sur [\*][1][8][9][1][\*] .

Quittez la programmation. Sur le clavier, appuyez sur [\*][9][9]

### Programmation des centrales lorsque le transmetteur est raccordé aux bornes TIP/RING de la centrale

Pour que la centrale envoie des événements par son transmetteur téléphonique, celui-ci doit être activé et correctement paramétré. En suivant le manuel de programmation de la centrale, configurez le transmetteur téléphonique de la centrale :

1.  Activez le transmetteur téléphonique RTC de la centrale.

2.  Saisissez le numéro de téléphone du récepteur du centre de télésurveillance (vous pouvez utiliser n’importe quel numéro de plus de 4 chiffres. Le GT+ décroche et répond lorsque la centrale appelle n’importe quel numéro de téléphone).

3.  Choisissez le mode DTMF.

4.  Sélectionnez le protocole de communication Contact ID.

5.  Saisissez le numéro de compte à 4 chiffres de la centrale.

La zone de la centrale à laquelle la sortie OUT du GT+ est raccordée doit être réglée en zone clé pour armer/désarmer la centrale à distance.

!!! note
    La zone clé peut être à impulsion (momentanée) ou bistable. Par défaut,
    la sortie commandable OUT du GT+ est réglée en mode impulsion de 3 secondes. Vous
    pouvez modifier la durée de l’impulsion ou passer en mode bistable dans les paramètres de Protegus2.
    Voir le chapitre 5.2 « Paramètres supplémentaires pour armer/désarmer le système
    avec la zone clé de la centrale ».

#### Programmation du transmetteur téléphonique Honeywell Vista

Avec le clavier de la centrale, saisissez ces sections et réglez-les comme décrit :

- \*41 : saisir le numéro de téléphone du récepteur du centre de télésurveillance ;

- \*43 : saisir le numéro de compte de la centrale ;

- \*47 : régler la numérotation vocale (Tone dial) sur [1] et saisir le nombre de tentatives d’appel ;

- \*48 : conserver le réglage par défaut, \*48 doit être réglé sur 7 ;

- \*49 : Split/Dual message. \*49 doit être réglé sur 5 ;

- \*50 : temporisation d’envoi des événements d’alarme intrusion (facultatif). La valeur par défaut est [2,0]. Avec cette valeur, la transmission du message d’événement est retardée de 30 secondes. Si vous voulez que le message soit envoyé immédiatement, réglez [0,0].

#### Réglages spéciaux pour la centrale Honeywell Vista 48

Pour utiliser le transmetteur GT+ avec une centrale Honeywell Vista 48, réglez les sections suivantes comme décrit :

| **Section** | **Données** | **Section** | **Données** | **Section** | **Données** |
|:--:|----|:--:|:--:|:--:|:--:|
| \*41 | 1111 (numéro de téléphone du récepteur) | \*60 | 1 | \*69 | 1 |
| \*42 | 1111 | \*61 | 1 | \*70 | 1 |
| \*43 | 1234 (numéro de compte de la centrale) | \*62 | 1 | \*71 | 1 |
| \*44 | 1234 | \*63 | 1 | \*72 | 1 |
| \*45 | 1111 | \*64 | 1 | \*73 | 1 |
| \*47 | 1 | \*65 | 1 | \*74 | 1 |
| \*48 | 7 | \*66 | 1 | \*75 | 1 |
| \*50 | 1 | \*67 | 1 | \*76 | 1 |
| \*59 | 0 | \*68 | 1 |  |  |

Une fois tous les réglages nécessaires effectués, quittez la programmation. Saisissez [\*][9][9] sur le clavier.

#### UTC INTERLOGIX(CADDX)

Programmation de la centrale **Interlogix NX-4V2** (**NX-6V2, NX-8V2**) lorsque le transmetteur est raccordé aux bornes TIP/RING de la centrale.

|  | Saisie au clavier | Description |
|--|--------------|-------------|
|  | *89713 | Entrer en programmation |
|  | 0# |  |
| Emplacement 0 | 0# |  |
| Emplacement 0 | 1*2*3*4*# |  |
| Emplacement 1 | 1# |  |
| Emplacement 1 | 1*2*3*4*# |  |
| Emplacement 2 | 2# |  |
| Emplacement 2 | 1*# |  |
| Emplacement 4 | 4# | Tous les voyants de zones sont allumés (segment 1) |
| Emplacement 4 | 12345678* | Tous les voyants de zones sont allumés (segment 2) |
| Emplacement 4 | 12345678*# |  |
| Emplacement 23 | 23# | Tous les voyants de zones sont allumés (segment 3) |
| Emplacement 23 | ** | Tous les voyants de zones sont allumés (segment 3) |
| Emplacement 23 | 12345678*# | Tous les voyants de zones sont allumés (segment 3) |
| Emplacement 37 | 37# | Tous les voyants de zones sont allumés (segment 3) |
| Emplacement 37 | ** | Tous les voyants de zones sont allumés (segment 4) |
| Emplacement 37 | 12345678* |  |
| Emplacement 37 | 12345678*# |  |
|  | EXIT EXIT | Quitter la programmation |

## Commande à distance

### Ajout du système de sécurité à l’application Protegus2

Avec Protegus2, les utilisateurs peuvent commander leur système d’alarme à distance. Ils voient l’état du système et reçoivent des notifications sur les événements du système.

1.  Téléchargez et lancez l’application Protegus2, ou utilisez la version navigateur : [<u>web.protegus.app</u>](https://web.protegus.app).

    <div style="margin: 20px 0; text-align: left;">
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

2.  Connectez-vous avec votre nom d’utilisateur et votre mot de passe, ou inscrivez-vous et créez un nouveau compte.

!!! warning "Important"
    Avant d’ajouter le GT+ à Protegus2, vérifiez que :

    1.  la carte SIM insérée est activée et que son code PIN est saisi ou désactivé ;

    2.  « Protegus cloud » est activé. Voir le chapitre **6.5 « Fenêtre User reporting »** ;

    3.  l’alimentation est raccordée (le voyant « POWER » est vert) ;

    4.  le transmetteur est enregistré sur le réseau (le voyant « NETWORK » est vert et clignote en jaune).
3. Touchez **Ajouter un système** (Add new system) et saisissez le numéro *ID unique/IMEI* (IMEI/Unique ID) du GT+. Ce numéro figure sur l’appareil et sur l’étiquette de l’emballage. Touchez **Suivant** (Next).

![Application Protegus2, page « Scan QR code » d’ajout d’un système : champ Unique ID/IMEI vide, OR, bouton Scan QR Code, message « Scan the QR code or fill in the text field. » et dessin de l’étiquette du produit avec son code QR en évidence. Boutons : Cancel, Next.](./protegus-app/gt-plus-add-system-qr-phone.webp){ .trik-mob-img }

4. Saisissez le **Nom** (Name) du système. Touchez **Suivant**.

![Application Protegus2, page « Add new system » : Name GT+, un cercle Background colour et Time zone Europe/Vilnius. Boutons : Cancel, Next.](./protegus-app/gt-plus-add-system-details-phone.webp){ .trik-mob-img }

### Paramètres supplémentaires pour armer/désarmer le système avec la zone clé de la centrale

!!! warning "Important"
    La zone de la centrale à laquelle la sortie OUT du GT+ est raccordée
    doit être réglée en mode zone clé.

1.  Touchez **Continuer** (Continue).

![Application Protegus2, page « The system is not controlled remotely » : dessin d’un transmetteur à côté d’une personne perplexe, « What do you need to know! » et message indiquant que la sortie doit être raccordée à la borne d’entrée du système de sécurité et Protegus2 configurée pour armer ou désarmer le système. Bouton : Continue.](./protegus-app/gt-plus-add-system-indirect-phone.webp){ .trik-mob-img }

2. Saisissez le **Nom de la partition** (Area name). Activez la commande de la sortie PGM par l’application Protegus2.
3. Sélectionnez **Impulsion** (Pulse) ou **Bistable** (Level), selon la configuration du type de zone clé. Si nécessaire, vous pouvez modifier l’intervalle d'**impulsion**.

4.  Touchez **Enregistrer** (Save).

![Application Protegus2, page « Add new area » : Area number 1, Area name Home, « Autoarm this area when arming area » Not used, « Autodisarm when disarming area » désactivé, « Control with Protegus2 » activé, Assigned Output PGM1, Pulse sélectionné avec Pulse interval in seconds 3, Level non sélectionné. Boutons : Cancel, Save.](./protegus-app/gt-plus-add-system-area-phone.webp){ .trik-mob-img }

5. S’il existe une autre partition dans le système de sécurité, touchez **Cliquez pour ajouter une partition** (Click to add an area). La configuration de la sortie PGM est semblable à celle décrite ci-dessus.

6.  Une fois les réglages terminés, touchez le bouton **Sauter** (Skip).

![Application Protegus2, page « Areas » : partition Home, « Controlled with: PGM1 », avec un bouton de suppression ; en dessous, un bouton plus et « Click to add an area ». Boutons : Skip, Next.](./protegus-app/gt-plus-add-system-area-list-phone.webp){ .trik-mob-img }

### Armement/désarmement du système d’alarme avec Protegus2

1.  Dans l’écran d’accueil du système (System Home Screen), touchez l’icône d’état **Désactiver** (Disarm).

2.  *Protegus2* reçoit un message indiquant le changement d’état du système de sécurité, et l’icône d’état change.

![Application Protegus2, écran d’accueil du système GT+ : Online, partition Home avec l’état Unknown et les boutons Arm et Disarm, et un bouton de sortie PGM2.](./protegus-app/gt-plus-add-system-dashboard-phone.webp){ .trik-mob-img }

### Commande par SMS

Vous pouvez commander le transmetteur à distance par SMS.

Structure du message : Mot de passe `[espace]` Commande `[espace]` Données

Comme mot de passe, utilisez le **Administrator code** pour les commandes *INFO, RESET, OUTPUTx*, et le **Installer code** pour les commandes *INFO, OUTPUTx*.

#### Liste des commandes SMS

| Commande | Données | Description |
|---------|------|-------------|
| INFO |  | Demande d’informations sur l’appareil. La réponse contient : le type de transmetteur, le numéro IMEI, le numéro de série et la version du firmware. Ex. : 123456 INFO |
| RESET |  | Redémarre l’appareil. Ex. : 123456 RESET |
| OUTPUTx | ON | Active une sortie. x est le numéro de la sortie (1, 2). Ex. : 123456 OUTPUT1 ON |
| OUTPUTx | OFF | Désactive une sortie. x est le numéro de la sortie (1, 2). Ex. : 123456 OUTPUT1 OFF |
| OUTPUTx | PULSE=tttt | Active la sortie en mode impulsion, pendant la durée indiquée (en secondes). / « tttt » est la durée de l’impulsion en secondes, écrite sur quatre chiffres. / Ex. : 123456 OUTPUT2 PULSE=0002 |

Vous pouvez limiter les numéros de téléphone dont le transmetteur accepte les commandes. Voir le chapitre 6.5 « Fenêtre User reporting », onglet **Control by SMS**.

## Description des fenêtres de TrikdisConfig

### Description de la barre d’état de *TrikdisConfig*

Après avoir raccordé le GT+ et cliqué sur **Read [F4]**, ***TrikdisConfig*** affiche dans la barre d’état les informations sur l’appareil connecté :

<img alt="Barre d’état de TrikdisConfig après la lecture de l’appareil : IMEI/Unique ID, Status (reading done), Device (GT+_M150), SN, BL, FW, HW, State et niveau d’accès (Administrator), expliqués dans le tableau ci-dessous." src="./image43.webp" style="width:7.086614173228346in;height:0.6062992125984252in" />

| Élément | Description |
|--------|-------------|
| IMEI/​Unique ID | Numéro IMEI de l’appareil |
| Status | État de fonctionnement |
| Device | Type d’appareil (GT+ doit s’afficher) |
| SN | Numéro de série de l’appareil |
| BL | Version du bootloader |
| FW | Version du firmware de l’appareil |
| HW | Version matérielle de l’appareil |
| State | Mode de connexion au logiciel (par USB ou à distance) |
| Administrator | Niveau d’accès (affiché une fois le code d’accès validé) |

Après un appui sur **Read [F4]**, le logiciel lit et affiche les paramètres enregistrés dans le ***GT+*.** Définissez les paramètres nécessaires d’après les descriptions des fenêtres de TrikdisConfig ci-dessous.

### Fenêtre « System settings »

<img alt="Fenêtre « System settings » de TrikdisConfig (GT+_M150). Groupe General : Object ID 561234, Module ID 0123456789, Time set First channel. Groupe Access : Administrator code 123456, Installer code 654321, Only an administrator can restore coché ; Allow installer to change coché pour Account number, CMS reporting, User reporting, SIM card, Event summary." src="./image44.webp" style="width:7.086614173228346in;height:2.767716535433071in" />

**Groupe de paramètres General**

- **Object ID** : si les événements sont envoyés au centre de télésurveillance, saisissez le numéro de compte fourni par le centre de télésurveillance (nombre hexadécimal de 6 caractères, 0-9, A-F. **N’utilisez pas les Object ID FFFE et FFFF**).

- **Module ID** : saisissez le numéro d’identification du module.

- **Time set** : sélectionnez le serveur à utiliser pour la synchronisation de l’heure.

Groupe de paramètres « Access »

Lors de la configuration du transmetteur GT+, il existe deux niveaux d’accès : administrateur et installateur :

- **Administrator code** (application : **Code administrateur**) : donne accès à tous les champs de configuration (code par défaut : 123456).

- **Installer code** (application : **Code installateur**) : accès limité pour configurer le transmetteur (code par défaut : 654321).

- **Only an administrator can restore** : si la case est cochée, les paramètres d’usine ne peuvent être rétablis qu’en saisissant le code administrateur.

- **Allow installer to change** : l’administrateur peut préciser les paramètres que l’installateur peut modifier.

### Fenêtre « Panel settings »

**Groupe de paramètres TLC**

<img alt="Fenêtre « Panel settings » de TrikdisConfig (GT+_M150). Groupe TLC : la liste Communication protocol est ouverte et affiche 1. DISABLED (sélectionné), 2. AUTO, 3. MANUAL. Groupe Serial Bus : Event coding protocol CID, Security panel model 1. DISABLED, cases Remote Arm/Disarm et Event grisées. En dessous : Use security panel account ID décoché, Wait acknowledgment from CMS décoché, Dial tone frequency 425 Hz activé." src="./image45.webp" style="width:7.086614173228346in;height:3.4606299212598426in" />

Lorsque le transmetteur est raccordé aux bornes TIP/RING de la centrale, les paramètres suivants doivent être définis.

- **Communication protocol** : active/désactive l’interface DTMF de ligne téléphonique du transmetteur.

- **Use security panel account ID** : l’identifiant de compte est défini dans la centrale et transmis au GT+.

- **Wait acknowledgment from CMS** : après la réception correcte d’un message, le centre de télésurveillance envoie un signal d’acquittement « kiss-off » au transmetteur. Si le transmetteur ne reçoit pas la tonalité « kiss-off » dans le délai, il retransmet le message.

- **Dial tone frequency** : fréquence à laquelle le GT+ communique avec le transmetteur téléphonique de la centrale.

**Groupe de paramètres Serial Bus**

<img alt="Fenêtre « Panel settings » de TrikdisConfig (GT+_M150). TLC : Communication protocol 1. DISABLED. Serial Bus : Event coding protocol CID, Security panel model 5. PARADOX SP/MG se... (nom tronqué par la largeur du champ), Remote Arm/Disarm coché, Event coché, Security panel PC download password 1234." src="./image46.webp" style="width:7.086614173228346in;height:1.952755905511811in" />

Lorsque le transmetteur est raccordé au Keybus ou au bus série de la centrale, les paramètres suivants doivent être définis.

- **Event coding protocol** : indiquez le protocole de transmission des données.

- Sélectionnez le **Security panel type** de la centrale qui sera raccordée au transmetteur.

- **Remote Arm/Disarm** : lorsque la case est cochée, le GT+ commande directement la centrale à distance. Ce paramètre n’apparaît que pour les centrales commandées directement. Pour la commande directe des centrales, vous devez modifier les paramètres de la centrale, comme décrit à la section 4 « Programmation de la centrale ».

  - **PC download password** : pour la commande directe des centrales Paradox et Texecom, vous devez saisir le mot de passe PC/UDL. Il doit correspondre au mot de passe saisi dans la centrale. La procédure pour modifier ce mot de passe est décrite à la section 4 « Programmation de la centrale »*.*

### Fenêtre « CMS reporting »

**Onglet CMS settings**

<img alt="Fenêtre « CMS reporting » de TrikdisConfig, onglet CMS settings (GT+_M150). Primary channel : Communication type Disable, Encryption key 1234567890ABCDEF, TCP or UDP réglé sur TCP, Domain/IP et Port vides. Primary channel Backup : même disposition, Communication type Disable, Encryption key 1234567890ABCDEF, TCP or UDP TCP. Parallel channel : Communication type Disable." src="./image47.webp" style="width:7.086614173228346in;height:3.322834645669291in" />

Le transmetteur envoie les événements au centre de télésurveillance par Internet cellulaire (IP).

Les événements peuvent être envoyés par plusieurs canaux de communication. Les canaux de communication principal et parallèle peuvent fonctionner simultanément : le transmetteur peut ainsi envoyer les événements à deux récepteurs en même temps. Des canaux de secours peuvent être attribués aux canaux principal et parallèle ; ils sont utilisés lorsque la liaison par le canal principal ou parallèle est interrompue.

La communication est chiffrée et protégée par mot de passe. Un récepteur TRIKDIS est nécessaire pour recevoir les informations d’événements et les transmettre aux logiciels de télésurveillance :

- **Pour une connexion par IP** : récepteur logiciel IPcom Windows/Linux, récepteur matériel IP/SMS RL14 ou récepteur multicanal RM14.

**Groupe de paramètres Primary channel**

- **Communication type** : sélectionnez le mode de communication avec le récepteur du centre de télésurveillance (**IP**).

- **Protocol** : sélectionnez le codage dans lequel les événements doivent être envoyés : **TRK8** (vers les récepteurs TRIKDIS), **DC-09_2007** ou **DC-09_2012** (vers les récepteurs universels), **TL150** (vers les récepteurs SUR-GARD).

- **Encryption key** : clé de chiffrement des messages. La clé écrite dans le transmetteur doit correspondre à celle du récepteur.

- **Domain or IP** (application : **Domaine ou IP**) : saisissez le domaine ou l’adresse IP du récepteur.

- **Port** : saisissez le numéro de port réseau du récepteur.

- **TCP or UDP** (application : **TCP ou UDP**) : sélectionnez le protocole (TCP ou UDP) dans lequel les événements doivent être envoyés.

Groupe de paramètres « Parallel channel »

Les événements sont transmis par ce canal en parallèle du premier canal. Lorsque le second canal est activé, les événements peuvent être envoyés simultanément à deux récepteurs (par exemple un centre de télésurveillance local et un centre centralisé). Les paramètres du canal parallèle sont les mêmes que ceux décrits ci-dessus.

Groupe de paramètres « Primary channel Backup »

Activez le mode canal de secours pour envoyer les événements par le canal de secours si la liaison par le canal principal est perdue. Les paramètres du canal de secours sont les mêmes que ceux décrits ci-dessus.

<img alt="Fenêtre « CMS reporting » de TrikdisConfig, onglet Settings (GT+_M150) : Test period 24 h 0 min (activé), IP ping period 0 min 30 s (champs grisés), Backup reporting after 2 fails, Return from Backup after 1 min 30 s, Line No. 1, Receiver No. 1." src="./image48.webp" style="width:7.086614173228346in;height:2.5511811023622046in" />

**Onglet Settings, groupe de paramètres Settings**

- **Test period** (application : **Période de test**) : période de l’événement TEST qui sert à tester la liaison. Les événements de test sont envoyés sous forme de messages Contact ID et transmis au logiciel de télésurveillance.

- **IP ping period** (application : **Période de ping IP**) : période d’envoi des signaux PING internes (heartbeat). Ces messages ne sont envoyés que par le canal IP. Le récepteur ne transmet pas les messages PING au logiciel de télésurveillance, pour éviter de le surcharger. Une notification n’est envoyée au logiciel de télésurveillance que si le récepteur ne reçoit pas les messages PING de l’appareil dans le délai défini.

  Par défaut, la notification *Connexion perdue* est transmise au logiciel de télésurveillance si le récepteur ne reçoit pas de message PING pendant une durée trois fois supérieure à celle définie dans l’appareil. Par exemple, si la période PING est réglée sur 3 minutes, le récepteur transmet la notification *Connexion perdue* s’il ne reçoit pas de message PING dans un délai de 9 minutes.

  Les messages PING maintiennent la session de communication active entre l’appareil et le récepteur. Une session active est nécessaire pour la connexion à distance, la commande et la configuration de l’appareil. Nous recommandons de régler la période PING sur 5 minutes au maximum.

- **Backup reporting after** : nombre de tentatives d’envoi infructueuses par le canal **Primary**. Si l’appareil échoue ce nombre de fois, il se connecte pour transmettre les messages par le canal **Backup**.

- **Return from backup after** : délai après lequel le GT+ tente de se reconnecter et de transmettre les messages par le canal principal.

Les paramètres suivants s’affichent lorsque le protocole **DC-09_2007** ou **DC-09_2012** est défini dans le champ **Protocol** du canal de communication, pour l’envoi des événements aux récepteurs universels.

- **Line No.** : saisissez le numéro de ligne du récepteur.

- **Receiver No.** (application : **No. de receveur**) : saisissez le numéro du récepteur.

### Fenêtre « User reporting »

**Onglet PROTEGUS cloud**

<img alt="Fenêtre « User reporting » de TrikdisConfig, onglet PROTEGUS Cloud (GT+_M150) : Enable connection coché, PROTEGUS Cloud access Code 123456, Parallel reporting décoché." src="./image49.webp" style="width:7.086614173228346in;height:1.9488188976377954in" />

Le service Protegus permet aux utilisateurs de surveiller et de commander le transmetteur à distance. Pour en savoir plus sur le service Protegus, consultez [www.protegus.app](http://www.protegus.app).

**Groupe de paramètres Protegus Cloud**

- **Enable connection** : active le service Protegus ; le GT+ peut alors échanger des données avec l’application Protegus2 et être configuré à distance avec ***TrikdisConfig*.**

- **Protegus Cloud access Code** : code à 6 chiffres pour la connexion à l’application Protegus2 (par défaut : 123456).

- **Parallel reporting** : cochez la case pour que les messages soient envoyés simultanément par le canal principal (vers le centre de télésurveillance) et vers Protegus2.

**Onglet SMS & Call Reporting**

<img alt="Fenêtre « User reporting » de TrikdisConfig, onglet SMS & Call Reporting (GT+_M150) : Object name Account Name, SMS language ENGLISH. Tableaux Tel numbers, Area name (01 Area 1, 02 Area 2), User name (001 User 1, 002 User 2), Zone name (001 Zone 1, 002 Zone 2), et liste d’événements CID, par exemple E100 MEDICAL PANIC ALARM, E110 FIRE PANIC ALARM, E120 PANIC ALARM, E121 DURESS ALARM, E130 (texte ALARM répété), avec des cases SMS/Call pour Tel 1-4." src="./image50.webp" style="width:7.086614173228346in;height:4.043307086614173in" />

Les notifications des événements du système peuvent être envoyées aux téléphones mobiles des utilisateurs par SMS ou par appel téléphonique.

- **Object name** : nom du système auquel le transmetteur est raccordé. Chaque notification par SMS indique le nom de l’objet.

- **SMS language** : choisissez la langue des SMS (les SMS peuvent contenir les caractères propres à la langue).

- **Tel numbers for SMS/Call reporting** : saisissez jusqu’à 4 numéros de téléphone d’utilisateurs qui recevront les SMS ou les appels d’événements. Les numéros de téléphone doivent commencer par l’indicatif du pays, par exemple +370xxxxxxxx, 00370xxxxxxxx ou 370xxxxxxxx.

- **Area name, User name, Zone name tables** : chaque partition, utilisateur et zone peut avoir un nom qui sera utilisé dans les SMS d’événements. Saisissez le numéro de la partition, de l’utilisateur ou de la zone dans le tableau correspondant, puis le nom à côté du numéro.

- **CID event table** : vous pouvez choisir quels numéros de téléphone reçoivent les SMS ou les appels signalant les événements de la liste.

Vous pouvez modifier les textes des SMS des événements par défaut, modifier les codes Contact ID (CID) et saisir de nouveaux événements avec leur description.

**Onglet Control by SMS**

<img alt="Fenêtre « User reporting » de TrikdisConfig, onglet Control by SMS (GT+_M150) : tableau Reply text (Command done devient Command OK, Wrong password devient Wrong Access Code, Wrong command devient Wrong Command, Wrong data devient Wrong Data) et liste Tel numbers for control by SMS vide pour Tel 1-4." src="./image51.webp" style="width:7.086614173228346in;height:1.9448818897637796in" />

Vous pouvez envoyer une commande SMS au transmetteur GT+ pour activer une sortie ou obtenir des informations sur le transmetteur. Les commandes figurent au chapitre 5.4 « Commande par SMS ».

- **Reply text** : texte du SMS que l’utilisateur reçoit après l’envoi d’une commande SMS. Le texte du SMS peut être modifié.

- **Tel numbers for control by SMS** : vous pouvez saisir les numéros de téléphone dont le transmetteur accepte les commandes.

!!! note
    Si aucun numéro de téléphone n’est saisi, l’appareil accepte les commandes de n’importe quel
    numéro. Dans tous les cas, la sécurité est assurée par l’obligation de
    saisir le mot de passe de l’administrateur ou de l’installateur dans la commande SMS.
### Fenêtre « Network settings » 

!!! warning "Important"
    1\. Vérifiez que la carte SIM est activée et fonctionne avant de
    l’utiliser. / 2. Si la connexion Internet mobile sert à envoyer les événements
    par le canal IP ou vers Protegus2, vérifiez que le service de données
    mobiles est activé.
<img alt="Fenêtre « Network settings » de TrikdisConfig, onglet SIM1 (GT+_M150) : SIM card PIN 1111, APN internet, avec les champs Login, Password, SIM ICCID, DNS 1, DNS 2 et Preferred operator vides, et Hard ICCID lock décoché." src="./image52.webp" style="width:7.086614173228346in;height:3.02755905511811in" />

**Groupe de paramètres SIM card**

- **SIM card PIN** (application : **PIN de la carte SIM**) : saisissez le code PIN de la carte SIM. Ce code peut être désactivé en insérant la carte SIM dans un téléphone mobile et en désactivant la demande. Si vous avez désactivé la demande de code PIN, laissez la valeur par défaut dans ce champ.

- **APN** : saisissez l’APN (Access Point Name). Il est nécessaire pour connecter le transmetteur à Internet. L’APN se trouve sur le site de l’opérateur de la carte SIM (« internet » est universel et fonctionne sur les réseaux de nombreux opérateurs).

- **Login, Password** (application : **Identifiant**, **Mot de passe**) : si nécessaire, saisissez le nom d’utilisateur (identifiant) et le mot de passe de connexion à Internet.

- **SIM ICCID** : saisissez le numéro ICCID de la carte SIM si vous voulez que le transmetteur ne fonctionne qu’avec cette carte SIM.

- **DNS1, DNS2** : serveur DNS (Domain Name System) qui indique l’adresse IP d’un domaine. Il est utilisé lorsqu’un domaine (et non une adresse IP) est saisi dans le champ **Domain or IP** du canal de communication. Le serveur DNS de Google est défini par défaut. **Quels que soient les paramètres IP, vérifiez que les adresses DNS correspondent à celles prises en charge par votre fournisseur d’accès.**
- **Preferred operator** : après la saisie du code de l’opérateur de réseau mobile, le transmetteur ne se connecte qu’au réseau de l’opérateur choisi. Le code de l’opérateur mobile se compose des codes MCC et MNC.

- **Hard ICCID lock** : si vous cochez cette case et redémarrez le transmetteur, il est strictement lié au code ICCID indiqué de la carte SIM.

Onglet « Connection Type »

<img alt="Fenêtre « Network settings » de TrikdisConfig, onglet Connection Type (GT+_M150) : Connection Type LTE CAT-M1, Select all coché, avec les bandes LTE B1, B2, B3, B4, B5, B8, B12, B13, B18, B19, B20, B25, B26, B27, B28, B66 et B85 toutes cochées." src="./image53.webp" style="width:7.086614173228346in;height:3.5236220472440944in" />

Ces paramètres s’appliquent aux transmetteurs équipés d’un modem CAT-M1. Vous pouvez indiquer les fréquences sur lesquelles le modem du transmetteur fonctionne.

### Fenêtres « IN/OUT »

<img alt="Fenêtre « IN/OUT » de TrikdisConfig (GT+_M150) : Terminal 1 Function OUT ; Terminal 2 Function IN, Type NO. Tableau Contact ID : événement IN2_ALARM CID 130 SIA BA, rétablissement CID 130 SIA BH ; événement IN2_TAMPER CID 144 SIA TA, rétablissement CID 144 SIA TR ; Partition 99 et Zone 002 pour les deux." src="./image54.webp" style="width:7.086614173228346in;height:2.452755905511811in" />

Le transmetteur a 2 bornes universelles (entrée / sortie). Le tableau permet de régler le mode de fonctionnement de la borne (Off, IN, OUT). Pour une entrée, il faut indiquer le type de circuit raccordé : NF, NO, NO / RFL, NF / RFL, NO / DRFL, NF / DRFL.

Des capteurs supplémentaires peuvent être raccordés aux entrées du transmetteur. Lorsque le capteur se déclenche, le transmetteur envoie un message d’événement. Un code Contact ID est attribué à l’entrée ; il est envoyé au centre de télésurveillance et à Protegus2.

- **Enable** : les champs d’événement cochés sont ceux dont les messages sont envoyés au centre de télésurveillance et à Protegus2.

- **E/R** : choisissez le type d’événement envoyé lorsque l’entrée se déclenche : **Event** ou **Restore**.

- **CID** : saisissez le code d’événement ou laissez la valeur par défaut. Une fois l’événement saisi, son code est envoyé à Protegus2 et au centre de télésurveillance.

- **SIA** : saisissez le code d’événement ou laissez la valeur par défaut. Une fois l’événement saisi, son code est envoyé à Protegus2 et au centre de télésurveillance.

- **Part.** : saisissez le numéro de la partition qui sera envoyé lorsqu’un événement interne se produit et lorsque le système est rétabli.

- **Zone** : saisissez le numéro de la zone qui sera envoyé lorsqu’un événement interne se produit et lorsque le système est rétabli.

### Fenêtre « RS485 modules »

**Onglet Modules list**

Des modules d’extension iO-8 peuvent être raccordés au transmetteur pour ajouter des entrées et des sorties. Les modules raccordés doivent être ajoutés au tableau **Modules list**.

<img alt="Fenêtre « RS485 modules » de TrikdisConfig, onglet Modules list (GT+_M150) : module ID 1 à 3 réglés sur Not Available ; liste du module ID 4 ouverte, avec les options Not Available et Expander iO-8." src="./image55.webp" style="width:7.086614173228346in;height:1.9606299212598426in" />

- **Module type** : sélectionnez dans la liste le module raccordé au transmetteur par le bus RS485.

- **Serial No** : saisissez le numéro de série du module (6 chiffres), indiqué sur les étiquettes du boîtier du module et de son emballage.

Après avoir sélectionné le module raccordé et saisi son numéro de série, allez à **RS485 modules** → **Module.**

**Onglets Module1**

Après l’ajout du module d’extension au transmetteur comme décrit ci-dessus, un nouvel onglet portant les paramètres de ce module apparaît dans la fenêtre **RS485 modules**. Un numéro est attribué à l’onglet. Les paramètres du module d’extension iO-8 sont décrits ci-dessous.

**Fenêtre des paramètres du module d’extension iO-8**

<img alt="Fenêtre « RS485 modules » de TrikdisConfig, onglet Module 1 : paramètres du module d’extension iO-8 (GT+_M150). Serial No 23, Input Count 3, Show Object ID décoché. Tableau Contact ID : BUS_FAULT CID 333 SIA ET/ER ; INPUT1 CID 130 SIA BA/BH Zone 001 ; INPUT2 Zone 002 ; INPUT3 Zone 003 ; Partition 91 pour toutes." src="./image56.webp" style="width:7.086614173228346in;height:2.562992125984252in" />

Le module d’extension iO-8 a 8 bornes universelles (entrée/sortie). Jusqu’à quatre modules iO-8 peuvent être raccordés au transmetteur.

- **Input count** : sélectionnez le nombre de bornes à régler en mode entrée (IN). Les autres bornes deviennent des sorties (OUT).

Les paramètres des sorties commandables se règlent directement dans l’application Protegus2. Vous pouvez y attribuer une sortie à l’armement/désarmement du système d’alarme ou à la commande à distance d’appareils.

Dans le tableau, vous pouvez attribuer aux entrées des codes d’événement et de rétablissement Contact ID. Lorsqu’une entrée se déclenche, le transmetteur envoie un événement avec le code défini au récepteur du centre de télésurveillance et à l’application Protegus2.

**Code d’événement Contact ID :**

- **Enable** : autorise l’envoi du message lorsque l’entrée se déclenche.

- **E/R** : choisissez le type d’événement envoyé lorsque l’entrée se déclenche : **Event** ou **Restore**.

- **CID** : attribuez un code d’événement Contact ID à l’entrée.

- **SIA** : attribuez un code d’événement SIA à l’entrée.

- **Part.** : attribuez la partition à l’entrée. Elle est définie automatiquement : si le n° du module est 1, la partition est 91 ; si le n° du module est 4, la partition est 94.

- **Zone** : définissez le numéro de zone de l’entrée.

**Code de rétablissement Contact ID :**

- **Enable** : autorise l’envoi du message lorsque l’entrée est rétablie.

- **E/R** : choisissez le type d’événement envoyé lorsque l’entrée est rétablie : **Restore** ou **Event**.

- **CID** : attribuez le code de rétablissement Contact ID à l’entrée.

- **SIA** : attribuez un code d’événement SIA à l’entrée.

- **Part.** : attribuez la partition à l’entrée. Elle est définie automatiquement : si le n° du module est 1, la partition est 91 ; si le n° du module est 4, la partition est 94.

- **Zone** : définissez le numéro de zone de l’entrée.

- **Object ID** : vous pouvez attribuer à l’entrée (IN) un Object ID différent de celui du transmetteur GT+.

- **Input type** : sélectionnez le type de l’entrée (NO, NF ou RFL).

### Fenêtre « Event summary »

Cette fenêtre permet d’activer, de désactiver et de modifier les messages internes envoyés par votre appareil. Si vous désactivez un message interne dans cette fenêtre, il n’est pas envoyé, quels que soient les autres paramètres.

<img alt="Fenêtre « Event summary » de TrikdisConfig (GT+_M150) : événement COMMUNICATION CID 350 SIA YC, rétablissement CID 350 SIA YK ; POWER événement CID 302 SIA YT, rétablissement CID 302 SIA YR ; REMOTE_FINISHED CID 412 SIA RS ; REMOTE_STARTED CID 411 SIA RB ; START CID 700 SIA RR ; TEST CID 602 SIA RP ; Partition 99 et Zone 999 pour tous." src="./image57.webp" style="width:7.086614173228346in;height:2.1377952755905514in" />

Dans cette fenêtre, vous pouvez activer, désactiver ou modifier les messages d’événements internes envoyés par l’appareil. Si vous désactivez un événement interne dans cette fenêtre, il n’est pas envoyé, quels que soient les autres paramètres.

- **COMMUNICATION** : message d’erreur de communication entre la centrale et le GT+.

- **POWER** : message de tension d’alimentation faible.

- **REMOTE_FINISHED** : message de fin de la connexion de configuration à distance avec TrikdisConfig.

- **REMOTE_STARTED** : message de connexion à distance pour configurer le GT+ avec TrikdisConfig.

- **TEST** : message de test cyclique.

!!! note
    Pour activer les messages TEST cycliques et régler leur période, allez à **CMS
    reporting -> Settings -> Test period**.
- **Enable** : si la case est cochée, l’envoi des messages est activé.

Vous pouvez modifier le code Contact ID de chaque événement, ainsi que le numéro de zone et de partition.

### Rétablissement des paramètres d’usine

Pour rétablir les paramètres d’usine du transmetteur, cliquez sur le bouton **Restore** dans la fenêtre TrikdisConfig.

<img alt="Fenêtre TrikdisConfig avec le bouton Restore mis en évidence dans le groupe Default settings, pour rétablir les paramètres d’usine." src="./image58.webp" style="width:7.086614173228346in;height:0.9488188976377953in" />

Autre méthode pour rétablir les paramètres d’usine.

Le transmetteur est sous tension. Maintenez enfoncé le bouton « RESET » sur la carte électronique du transmetteur. Maintenez le bouton « RESET » enfoncé pendant 10 secondes, jusqu’à ce que les voyants (« NETWORK », « POWER », « TROUBLE ») s’éteignent et que le voyant « POWER » s’allume. Relâchez le bouton « RESET ». Les paramètres d’usine du transmetteur sont rétablis.

## Configuration à distance

!!! warning "Important"
    La configuration à distance ne fonctionne que si :

    1.  la carte SIM insérée est activée et que son code PIN est saisi ou désactivé ;

    2.  « Protegus cloud » est activé. La procédure pour activer le cloud est
        décrite à la section 6.5 « Fenêtre User reporting » ;

    3.  l’alimentation est raccordée (le voyant « POWER » est vert) ;

    4.  le transmetteur est enregistré sur le réseau (le voyant « NETWORK » est vert et clignote en jaune).
1.  Lancez le logiciel de configuration TrikdisConfig.

2.  Dans la section **Remote access**, saisissez le numéro **IMEI/Unique ID** du transmetteur. Ce numéro figure sur l’appareil et sur l’étiquette de l’emballage.

<img alt="Fenêtre principale de TrikdisConfig avant la connexion d’un appareil : groupe USB configuration avec la liste Configuration program et le bouton OK ; groupe Remote access avec la ligne Choose module montrant le champ Unique ID en évidence et la liste System Name, ainsi que le bouton Configure en évidence et un bouton Control." src="./image59.webp" style="width:7.086614173228346in;height:2.267716535433071in" />

3. (Facultatif) dans le champ **System name**, saisissez le nom voulu pour le GT+ portant cet Unique ID.

2.  Appuyez sur **Configure**.

3.  Dans la nouvelle fenêtre, cliquez sur **Read [F4]**. Si le code est demandé, saisissez le code de l’administrateur ou de l’installateur*.* Pour enregistrer le mot de passe, cochez **Remember password**.

4.  Définissez les paramètres nécessaires et, une fois terminé, cliquez sur **Write [F5]**.

## Test du fonctionnement du transmetteur

Une fois la configuration et l’installation terminées, effectuez un contrôle du système :

1.  Générez un événement :

    - en armant/désarmant le système avec le clavier de la centrale ;

    - en déclenchant l’alarme d’une zone lorsque le système de sécurité est armé.

2.  Vérifiez que l’événement arrive au centre de télésurveillance et/ou est reçu dans l’application Protegus2.

3.  Pour tester l’entrée du transmetteur, déclenchez-la et vérifiez que vous recevez l’événement correct.

4.  Pour tester les sorties du transmetteur, activez-les à distance et vérifiez leur fonctionnement.

5.  Si la centrale est commandée à distance, armez/désarmez le système de sécurité à distance avec l’application Protegus2.

6.  Si une centrale DSC est raccordée au Keybus et aux bornes TIP/RING, armez le système et déclenchez l’alarme d’une zone incendie. Le centre de télésurveillance doit recevoir l’événement avec le code Contact ID du type de zone (par exemple E110), et non comme alarme générale E130.

## Mise à jour du firmware

!!! note
    Lorsque le transmetteur est connecté à TrikdisConfig, le logiciel
    propose automatiquement de mettre à jour le firmware de l’appareil si des mises à jour
    sont disponibles. Les mises à jour nécessitent une connexion Internet. Un antivirus,
    un pare-feu ou des paramètres d’accès Internet restrictifs peuvent bloquer les mises à jour
    automatiques du firmware. Dans ce cas, vous devrez reconfigurer votre
    antivirus.
Le firmware du transmetteur peut aussi être mis à jour ou changé manuellement. Après une mise à jour, tous les paramètres précédemment définis restent inchangés. Lors de l’écriture manuelle du firmware, il est possible de passer à une version plus récente ou plus ancienne. Pour effectuer la mise à jour :

1.  Lancez ***TrikdisConfig**.*

2.  Raccordez le transmetteur à l’ordinateur par un câble USB, ou connectez-vous au transmetteur à distance.

    - Si une version plus récente du firmware existe, le logiciel propose de télécharger le fichier de cette version.

3.  Dans TrikdisConfig, sélectionnez **Firmware**.

<img alt="Fenêtre « Firmware » de TrikdisConfig (GT+_M150) : champ Open vide, bouton Open firmware, bouton Update (F12) grisé et barre de progression à 0 %." src="./image60.webp" style="width:7.086614173228346in;height:2.5078740157480315in" />

4. Appuyez sur **Open firmware** et sélectionnez le fichier de firmware voulu.

2.  Appuyez sur **Update [F12]**.

3.  Attendez la fin de la mise à jour.

## Exigences de sécurité

Le transmetteur doit être installé et entretenu par du personnel qualifié.

Avant l’installation, lisez attentivement ce manuel afin d’éviter des erreurs pouvant entraîner un dysfonctionnement, voire endommager l’équipement.

Coupez l’alimentation avant d’effectuer tout raccordement électrique.

Les changements, modifications ou réparations non autorisés par le fabricant entraînent la perte de vos droits au titre de la garantie.

<img alt="Symbole de la poubelle à roues barrée (DEEE), indiquant que l'appareil doit être éliminé séparément des déchets ménagers." src="./image2.webp" style="width:0.3937007874015748in;height:0.4448818897637795in" />Respectez la réglementation locale et ne jetez pas votre système d’alarme hors d’usage ni ses composants avec les autres déchets ménagers.

## Annexe

Le transmetteur convertit les codes Contact ID reçus de la centrale d’alarme en codes SIA.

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
| Plus de défaut système (143) | R143 | "ER" |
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
| Plus de défaut système (300) | R300 | "YQ" |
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
