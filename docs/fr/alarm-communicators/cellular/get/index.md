# Transmetteur cellulaire GET

<div style="text-align: center;">
  <img src="./image1.webp" alt="Photo de la face avant du transmetteur GET : logo TRIKDIS, connecteur d'antenne en haut, voyants NETWORK LTE, NETWORK LAN, DATA, POWER, TROUBLE et INTERFACE, et bornes à vis +12 VDC, -12 VDC, CLK, DATA, 1 I/O, 2 I/O, COM, A 485, B 485, avec des borniers LAN et TIP, RING séparés." width="400">
</div>

## Description 

Le transmetteur sert à envoyer les messages d’événements de la centrale d’alarme au centre de télésurveillance (CMS) et à l’application Protegus2.

Le transmetteur cellulaire/Ethernet GET se raccorde directement aux centrales DSC, Paradox, UTC Interlogix (CADDX), Texecom, Innerrange et Honeywell. Il peut aussi se raccorder au transmetteur téléphonique d’une centrale (compatible avec le protocole Contact ID transmis par tonalités DTMF ou SIA FSK).

Le transmetteur envoie au centre de télésurveillance les informations complètes sur les événements.

Le transmetteur fonctionne avec l’application Protegus2. Avec Protegus2, les utilisateurs commandent leur système d’alarme à distance et reçoivent des notifications sur les événements du système de sécurité. L’application Protegus2 fonctionne avec toutes les centrales d’alarme, quel qu’en soit le fabricant, auxquelles le transmetteur GET est raccordé. Le transmetteur peut envoyer les notifications d’événements au centre de télésurveillance et fonctionner avec Protegus2 en même temps.

### Caractéristiques

**Se raccorde au bus série ou au Keybus de la centrale, ou à la ligne téléphonique (TIP/RING).**

Les centrales DSC peuvent être raccordées en même temps au Keybus et aux bornes TIP/RING de la centrale. Le Keybus sert à la commande et à l’état de la centrale, et les événements sont transmis avec les codes Contact ID ou SIA propres à la centrale.

Envoie les événements au récepteur du centre de télésurveillance :

- Envoie les événements aux récepteurs logiciels ou matériels *TRIKDIS*, qui fonctionnent avec tout logiciel de télésurveillance.

- Peut envoyer les messages d’événements aux récepteurs SIA DC-09.

- Peut envoyer les messages d’événements aux récepteurs SUR-GARD. L’annexe contient un tableau de conversion des codes Contact ID en codes SIA.

- Surveille la liaison en envoyant une requête PING au récepteur IP toutes les 30 secondes (ou selon la période définie par l’utilisateur).

- Canal de secours, utilisé en cas de perte de la liaison avec le canal principal.

- Avec le canal de communication parallèle, les événements peuvent être envoyés à deux récepteurs en même temps.

- Lorsque le service *Protegus2* est activé, les événements sont d’abord remis au centre de télésurveillance, puis seulement envoyés aux utilisateurs de l’application.

**Fonctionne avec l’application Protegus2 :**

- Notifications « *push* » et sonneries spéciales pour signaler les événements.

- Armement/désarmement à distance du système.

- Commande à distance des appareils raccordés (éclairage, portails, ventilation, chauffage, arrosage, etc.).

- Droits différents pour l’administrateur, l’installateur et l’utilisateur.

**Avertit les utilisateurs :**

- Les utilisateurs peuvent être avertis des événements par l’application Protegus2.

**Sorties et entrées commandables :**

- 2 bornes d’entrée/sortie doubles, configurables en entrée (IN) ou en sortie commandable (OUT).

- Sorties commandées par l’application Protegus2.

**Configuration rapide :**

- Les paramètres peuvent être enregistrés dans un fichier et écrits rapidement dans d’autres transmetteurs.

- Deux niveaux d’accès pour configurer l’appareil : administrateur du centre de télésurveillance et installateur.

- Configuration et mises à jour du firmware à distance.

### Liste des centrales compatibles 

| Fabricant | Modèle |
|--------------|-------|
| DSC® | <u>PC585</u>, <u>PC1404</u>, <u>PC1565</u>, <u>PC1616</u>, <u>PC1832</u>, <u>PC1864</u>, <u>PC5020</u> |
| PARADOX® | <u>SPECTRA SP4000</u>, <u>SP5500</u>, <u>SP6000</u>, <u>SP7000</u>, <u>SP65</u>, <u>SP5500+</u>, <u>SP6000+</u>, <u>SP7000+</u> |
| PARADOX® | <u>MAGELLAN MG5000</u>, <u>MG5050</u>, <u>MG5050E</u>, <u>MG5050+</u>, <u>MG5075</u> |
| PARADOX® | <u>DIGIPLEX</u> EVO48, <u>EVO192</u>, <u>EVOHD</u>, <u>EVOHD+</u> |
| PARADOX® | SPECTRA 1727, 1728, 1738 |
| PARADOX® | ESPRIT E55 |
| UTC Interlogix® | <u>NetworX (Caddx) NX-4v2</u>, <u>NX-6v2</u>, <u>NX-8v2</u>, <u>NX-8e</u> |
| Texecom® | <u>Premier 24</u>, <u>48</u>, <u>88</u>, <u>168</u>, <u>640</u> /​ <u>Premier Elite 12</u>, <u>24</u>, <u>48</u>, <u>64</u>, <u>88</u>, <u>168</u>, <u>640</u> |
| Innerrange® | Inception, Integriti |
| Honeywell® | <u>Ademco Vista-15</u>, <u>Ademco Vista-20</u>, <u>Ademco Vista-48</u> |

**<u>Souligné</u>** : centrales commandées directement par le transmetteur***.*** Le firmware des centrales PARADOX commandées directement doit être en version V.4 ou supérieure.

Les centrales DSC peuvent être raccordées au Keybus seul, ou au Keybus et aux bornes TIP/RING en même temps (voir 3.3.1).

\* Raccordez les centrales d’autres fabricants au transmetteur GET par les bornes TIP RING de la centrale.

### Modèles de transmetteur 

Ce manuel concerne les transmetteurs LTE.

### Caractéristiques techniques 

| Paramètre | Description |
|-----------|-------------|
| Connectivité réseau | LTE /​ Ethernet |
| Raccordement à la centrale | Bus série, Keybus ou TIP RING |
| Bornes à double usage [IN/​OUT] | 2, configurables en entrées de type NF ; NO ; NF/RFL ; NO/RFL ; NF/DRFL ; NO/DRFL (2,2 kΩ) ou en sorties de type collecteur ouvert (OC) jusqu’à 0,15 A, 30 VDC max. |
| Modem EG915U-EU /​ (Europe) | LTE FDD : B1/​B3/​B5/​B7/​B8/​B20/​B28 |
| Modem EG915U-EU /​ (Europe) | GSM : B2/​B3/​B5/​B8 |
| Modem EG915U-LA /​ (Amérique latine) | LTE FDD : B2/​B3/​B4/​B5/​B7/​B8/​B28/​B66 |
| Modem EG915U-LA /​ (Amérique latine) | GSM : B2/​B3/​B5/​B8 |
| Modem BG95-M5 (Cat M1) | LTE-FDD : B1/​B2/​B3/​B4/​B5/​B8/​B12/​B13/​B18/​B19/​B20/​B25/​B26/​B27/​B28/​B66/​B85 |
| Modem BG95-M5 (Cat M1) | EGPRS : 850/​900/​1800/​1900 MHz |
| Tension d’alimentation | 10-18 V DC |
| Consommation | Jusqu’à 100 mA (en veille) /​ Jusqu’à 300 mA (pendant l’envoi de données) |
| Protocoles de transmission | TRK8, DC-09_2007, DC-09_2012, TL150 |
| Chiffrement des messages | AES 128 |
| Capacité de la mémoire tampon | 60 événements |
| Modification des paramètres | Avec le logiciel TrikdisConfig, à distance ou en local par le port USB-C |
| Conditions d’utilisation | Température de -10 °C à 50 °C, humidité relative jusqu’à 80 % à +20 °C |
| Dimensions du transmetteur | 113 x 70 x 25 mm |
| Poids | 110 g |

### Éléments du transmetteur 

1.  Connecteur SMA de l’antenne cellulaire

2.  Voyants

3.  Encoche d’ouverture du boîtier (face avant)

4.  Bornier pour les raccordements externes

5.  Bouton « RESET ».

6.  Logement de la carte SIM2

7.  Logement de la carte SIM1

8.  Port USB-C pour la programmation du transmetteur

9.  Prise RJ45 de connexion Ethernet

<img alt="Éléments du transmetteur GET avec repères numérotés. À gauche, le boîtier fermé : 1 connecteur SMA de l'antenne cellulaire, 2 voyants, 3 encoche d'ouverture du boîtier. À droite, le boîtier ouvert avec la carte électronique : 4 bornier pour les raccordements externes, 5 bouton RESET, 6 logement de la carte SIM2, 7 logement de la carte SIM1, 8 port USB-C de programmation, 9 prise Ethernet RJ45." src="./image4.webp" style="width:4.926676509186351in;height:3.24000656167979in" />

### Fonction des bornes 

| Borne | Description |
|----------|-------------|
| +12 VDC | Alimentation +10 V/​+18 V DC |
| -12 VDC | Alimentation 0 V DC |
| CLK | Bornes du bus série pour le raccordement direct à la centrale |
| I/​O 1 | 1re borne d’entrée/sortie (réglage par défaut : OUT) |
| I/​O 2 | 2e borne d’entrée/sortie (réglage par défaut : OUT) |
| COM | Borne commune (négatif) |
| A 485 | Non utilisée |
| LAN | Prise RJ45 de connexion Ethernet |
| TIP | Borne à raccorder à la borne TIP de la centrale |
| RING | Borne à raccorder à la borne RING de la centrale |

### Signalisation par voyants 

| Voyant | État | Description |
|-----------|--------------|-------------|
| NETWORK LTE | Éteint | Pas de connexion au réseau mobile |
| NETWORK LTE | Jaune clignotant | Connexion au réseau mobile en cours |
| NETWORK LTE | Vert fixe avec clignotements jaunes | Le transmetteur est connecté au réseau mobile. / Niveau de signal cellulaire suffisant : niveau 3 en 4G (trois clignotements jaunes) |
| NETWORK LAN | Éteint | Pas de connexion à un réseau informatique |
| NETWORK LAN | Vert fixe | Le transmetteur est connecté à un réseau informatique |
| DATA | Éteint | Aucun événement en attente d’envoi |
| DATA | Vert fixe | Des événements non envoyés sont stockés dans la mémoire tampon |
| DATA | Vert clignotant | (Mode configuration) Transfert de données vers/depuis le transmetteur en cours |
| POWER | Éteint | L’alimentation est coupée ou débranchée |
| POWER | Vert fixe | L’alimentation est présente, avec une tension suffisante |
| POWER | Jaune fixe | La tension d’alimentation est insuffisante (≤ 11,5 V) |
| POWER | Vert fixe et jaune clignotant | (Mode configuration) Le transmetteur est prêt à être configuré |
| POWER | Jaune fixe | (Mode configuration) Pas de connexion avec l’ordinateur |
| TROUBLE | Éteint | Aucun problème de fonctionnement |
| TROUBLE | 1 clignotement orange ou rouge | Erreur de connexion au niveau « physique » (erreur d’état de la liaison PHY), vérifiez le câble LAN |
| TROUBLE | 2 clignotements orange ou rouge | Erreur de la carte SIM1 |
| TROUBLE | 3 clignotements orange ou rouge | Erreur de la carte SIM2 |
| TROUBLE | 7 clignotements orange ou rouge | Liaison perdue avec la centrale (bus série) |
| INTERFACE | - | Non utilisé |

!!! note
    Le voyant TROUBLE est orange sur les premiers GET et rouge sur les appareils de fabrication plus récente. Le nombre de clignotements a la même signification dans les deux cas.

    Les lignes marquées « (Mode configuration) » décrivent les voyants lorsque le transmetteur est en mode configuration. Pour vérifier le fonctionnement normal, débranchez d’abord le câble USB.

### Schéma fonctionnel d’utilisation du transmetteur GET 

<img alt="Schéma fonctionnel d'utilisation du GET : de la centrale d'alarme au transmetteur LTE (GET). Le transmetteur accède à Internet de deux façons : par LTE ou par un routeur. D'Internet, le serveur Protegus joint un téléphone équipé de l'application Protegus, et une liaison bidirectionnelle mène au récepteur du centre de télésurveillance de la société de télésurveillance, qui alimente le logiciel de télésurveillance Monas MS." src="./image5.webp" style="width:7.0875in;height:2.9in" />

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
## Configuration rapide

Cette section décrit les paramètres à définir pour que le transmetteur commence à envoyer des événements au centre de télésurveillance (CMS) et pour que le système de sécurité puisse être commandé avec l’application Protegus2.

Vous pouvez définir ces paramètres dans l’application Protegus ou dans TrikdisConfig. Chaque section ci-dessous donne les étapes pour les deux.

=== "Protegus app"

    Le transmetteur doit être en ligne et ajouté à votre compte Protegus (voir [Ajout du système de sécurité à l’application Protegus2](#51-ajout-du-systeme-de-securite-a-lapplication-protegus2)). S’il ne peut pas encore se connecter, par exemple parce que la carte SIM demande un code PIN ou un autre APN, définissez d’abord ces paramètres avec TrikdisConfig.

    1.  Dans l’application Protegus, ouvrez le système et allez à **Paramètres → Paramètres avancés** (Settings → Advanced settings).

    2.  La première fois, l’application affiche **Procéder avec prudence** (Proceed with Caution). Touchez **Accepter les risques et continuer** (Accept the risk and continue). Cochez **Ne plus afficher ce message.** (Do not show this again.) pour ne plus voir cet écran.

        ![Application Protegus, Paramètres avancés : avertissement « Proceed with Caution » indiquant que ces paramètres sont réservés aux professionnels, avec la case « Do not show this again. » et le bouton « Accept the risk and continue ».](./protegus-app/get-advanced-intro-phone.webp){ .trik-mob-img }

    3.  L’application lit les paramètres du transmetteur. Si elle demande le **Code d’accès service** (Service Access code), saisissez le code d’accès Protegus Cloud du transmetteur (par défaut 123456).

    4.  Modifiez les paramètres décrits ci-dessous, puis touchez **Écrire** (Write) pour les enregistrer dans le transmetteur.

    !!! note
        L’application Protegus prend en charge le firmware GET 1.08 ou supérieur.

=== "TrikdisConfig"

    1.  Téléchargez le logiciel de configuration **TrikdisConfig** sur [www.trikdis.com](http://www.trikdis.com) ([lien direct](https://drive.google.com/uc?export=download&id=1yXhcBs9oGJ6_qNTElp77_pmi1miGmpQV)) et installez-le.

    2.  Ouvrez le boîtier du transmetteur avec un tournevis plat, comme indiqué ci-dessous :

        <img alt="Dessin au trait montrant comment ouvrir le boîtier du transmetteur avec un tournevis plat : l'insérer dans la jointure supérieure près de l'antenne et faire levier vers l'extérieur, puis l'insérer dans la jointure inférieure et faire levier vers le bas. Un détail indique l'emplacement du port USB-C au bord de la carte." src="./image6.webp" style="width:6.543346456692913in;height:1.7866699475065616in" />

    3.  Raccordez le transmetteur à l’ordinateur avec un câble USB-C.

    4.  Lancez TrikdisConfig. Le logiciel reconnaît automatiquement le transmetteur raccordé et ouvre une fenêtre de configuration.

    5.  Cliquez sur **Read [F4]** pour lire les paramètres du transmetteur. Si le code est demandé, saisissez dans la fenêtre qui s’affiche le code à 6 chiffres de l’administrateur ou de l’installateur.

### Paramètres de connexion à l’application Protegus2 

=== "Protegus app"

    Dans l’application Protegus, ouvrez **Paramètres → Paramètres avancés** et définissez :

    1.  **Paramètres du panneau → TLF** (Panel settings → TLF) (transmetteur raccordé aux bornes TIP/RING de la centrale) : réglez **Modèle de panneau de sécurité** (Security panel model) sur **AUTO**.

    2.  **Paramètres du panneau → Bus Série** (Panel settings → Serial Bus) (transmetteur raccordé au Keybus ou au bus série) : sélectionnez le **Modèle de panneau de sécurité**.

    3.  Sur le même écran, activez **Armement/désarmement à distance** (Remote Arm/Disarm) si les utilisateurs doivent commander la centrale dans l’application Protegus avec le code de leur clavier. Ce paramètre n’apparaît que pour les centrales commandées directement.

    4.  Pour la commande directe des centrales Paradox, saisissez le **Mot de passe de téléchargement PC** (PC download password) ; pour les centrales Texecom, le code UDL. Il doit correspondre au mot de passe saisi dans la centrale.

    5.  **Rapports utilisateurs → Cloud** (User reporting → Cloud) : activez **Activé** (Enabled), et modifiez le **Code d’accès cloud** (Cloud access code) si vous voulez que les utilisateurs le saisissent pour ajouter le système à l’application Protegus (par défaut 123456).

    6.  **Paramètres réseau → LAN** (Network settings → LAN) (transmetteur raccordé à un réseau LAN) : activez **Utiliser le DHCP** (Use DHCP).

    7.  **Paramètres réseau → SIM** et **SIM2** (pour chaque carte SIM insérée) : saisissez le **PIN de la carte SIM** (SIM card PIN) et l'**APN**. Vérifiez que **DNS1** et **DNS2** correspondent à ceux pris en charge par votre fournisseur d’accès.

    8.  **Transmission vers la télésurveillance → CMS settings → Mode de rapport** (Reporting to CMS → CMS settings → Reporting mode) : réglez **Main type**, **Backup type** et **Backup type 2**, c’est-à-dire l’ordre dans lequel le transmetteur utilise **LAN**, **SIM** (SIM1) et **SIM2**.

    9.  Touchez **Écrire**.

    Lorsqu’une centrale DSC est raccordée à la fois au Keybus et aux bornes TIP/RING, réglez **Paramètres du panneau → TLF → Modèle de panneau de sécurité** sur **AUTO** et sélectionnez le modèle de centrale DSC sous **Paramètres du panneau → Bus Série**. Activez **Armement/désarmement à distance** pour commander la centrale depuis l’application Protegus. Voir 3.3.1.2.

    !!! note
        Pour que la commande directe de la centrale fonctionne, vous devrez modifier les paramètres de la centrale. La procédure est décrite au chapitre 4.1 « Programmation des centrales lorsque le transmetteur est raccordé au Keybus ou au bus série ».

=== "TrikdisConfig"

    Dans TrikdisConfig, définissez :

    **Dans la fenêtre Panel settings :**

    <img alt="Logiciel TrikdisConfig, fenêtre Panel settings, section TLC. Le menu déroulant Communication protocol (en surbrillance, repère 1) est réglé sur « 2. AUTO »." src="./image7.webp" style="width:7.086614173228346in;height:1.5984251968503937in" />

    1.  Si le transmetteur est raccordé aux bornes TIP/RING de la centrale, choisissez le réglage **AUTO**.

    <img alt="Logiciel TrikdisConfig, fenêtre Panel settings, section Serial Bus, trois champs en surbrillance : Security panel model (2) réglé sur « 6. PARADOX SP+/MG+ », case Remote Arm/Disarm (3) cochée, Security panel PC download password (4) réglé sur 1234." src="./image8.webp" style="width:7.086614173228346in;height:2.0118110236220472in" />

    Le transmetteur est raccordé au Keybus ou au bus série de la centrale.

    2. Sélectionnez le **Security panel model** de la centrale qui sera raccordée au transmetteur.

    2.  Cochez **Remote Arm/Disarm** si vous voulez que les utilisateurs puissent commander la centrale dans l’application Protegus2 avec le code de leur clavier. Ce paramètre n’apparaît que pour les centrales commandées directement.

    3.  Pour la commande directe des centrales Paradox et Texecom, saisissez le **Security panel PC download password**. Il doit correspondre au mot de passe saisi dans la centrale.

    Lorsqu’une centrale DSC est raccordée à la fois au Keybus et aux bornes TIP/RING, réglez **Communication protocol** sur **AUTO** et sélectionnez le modèle de centrale DSC dans **Security panel model**. Cochez **Remote Arm/Disarm** pour commander la centrale depuis Protegus2. Voir 3.3.1.2.

    !!! note
        Pour que la commande directe de la centrale fonctionne, vous devrez modifier les paramètres
        de la centrale. La procédure est décrite au chapitre 4.1 « Programmation des
        centrales lorsque le transmetteur est raccordé au Keybus ou au bus
        série ». Vous y trouverez aussi comment modifier le
        **PC download/UDL password**.
    **Dans la fenêtre User reporting, onglet PROTEGUS Cloud :**

    <img alt="Logiciel TrikdisConfig, fenêtre User reporting, onglet PROTEGUS Cloud, deux champs en surbrillance : case Enable connection (5) cochée, PROTEGUS Cloud access Code (6) réglé sur 123456." src="./image9.webp" style="width:7.086614173228346in;height:1.9606299212598426in" />

    5. Cochez la case **Enable connection** pour la connexion à Protegus Cloud.

    6.  Modifiez le **PROTEGUS Cloud access Code** de connexion à Protegus2 si vous voulez que les utilisateurs le saisissent pour ajouter le système à l’application Protegus2 (mot de passe par défaut : 123456).

    **Dans la fenêtre Network settings :**

    <img alt="Logiciel TrikdisConfig, fenêtre Network settings, onglet LAN, paramètres Ethernet. La case Use DHCP (en surbrillance, repère 7) est cochée." src="./image10.webp" style="width:7.086614173228346in;height:1.8070866141732282in" />

    Ces paramètres sont à définir si le transmetteur est raccordé à un réseau LAN.

    7. Cochez **Use DHCP** pour que le transmetteur lise automatiquement les paramètres du réseau informatique (masque de sous-réseau, passerelle) et se voie attribuer une adresse IP.

    <img alt="Logiciel TrikdisConfig, fenêtre Network settings, onglet SIM1, quatre champs en surbrillance : SIM card PIN (8) réglé sur 1111, APN (9) réglé sur « internet », DNS 1 (10) et DNS 2 (11) laissés vides." src="./image11.webp" style="width:7.086614173228346in;height:2.9173228346456694in" />

    Ces paramètres sont à définir si une carte SIM (ou deux cartes SIM) est insérée dans le transmetteur.

    8. Saisissez le code **SIM card PIN**.

    9.  Modifiez le nom de l'**APN**. L'**APN** se trouve sur le site de l’opérateur de la carte SIM (« internet » est universel et fonctionne sur les réseaux de nombreux opérateurs).

    10.  **DNS1, DNS2** : le serveur DNS de Google est défini par défaut. **Quels que soient les réglages IP, vérifiez que les adresses DNS correspondent à celles prises en charge par votre fournisseur d’accès.**

    **Dans la fenêtre CMS reporting :**

    <img alt="Logiciel TrikdisConfig, fenêtre CMS reporting, onglet Settings, section Reporting mode (en surbrillance, repère 12) : Main type LAN, Backup type SIM1, Backup type 2 Disable." src="./image12.webp" style="width:7.086614173228346in;height:2.562992125984252in" />

    12. Le groupe d’options **Reporting mode** définit l’ordre des canaux de communication, c’est-à-dire la façon dont le transmetteur envoie les messages au centre de télésurveillance et à Protegus2. Les types de connexion sont indiqués dans l’ordre. Si le transmetteur n’arrive pas à se connecter avec le type **Main type**, il bascule sur **Backup type**, et ainsi de suite. Si le type de connexion de secours a réussi à transmettre le message au centre de télésurveillance, le retour au type de connexion principal est tenté après l’intervalle de temps défini.

    Une fois la configuration terminée, cliquez sur le bouton **Write [F5]** et débranchez le câble USB.

!!! note
    Pour la description de tous les paramètres du GET, voir [Paramètres du transmetteur](#6-parametres-du-transmetteur).

### Paramètres de connexion au centre de télésurveillance 

=== "Protegus app"

    Dans l’application Protegus, ouvrez **Paramètres → Paramètres avancés** et définissez :

    1.  **Options système → Paramètres système généraux** (System options → System general) : saisissez le **N° de compte** (Account No.) fourni par le centre de télésurveillance (0-9, A-F ; **n’utilisez pas FFFE ni FFFF**). Sur la version matérielle x1x1 avec le firmware 1.31 ou supérieur, le numéro de compte se règle par canal : **Transmission vers la télésurveillance → CMS settings → Canal principal → N° de compte principal** (Reporting to CMS → CMS settings → Primary channel → Primary Account no.). Vous le reconnaissez à l’écran : si **Paramètres système généraux** n’affiche que **Heure définie** (Time set), utilisez le réglage du canal.

    2.  **Paramètres du panneau → TLF** (raccordement TIP/RING) : réglez **Modèle de panneau de sécurité** sur **AUTO**. Ou **Paramètres du panneau → Bus Série** (raccordement au Keybus ou au bus série) : sélectionnez le **Modèle de panneau de sécurité**.

    3.  **Transmission vers la télésurveillance → CMS settings → Canal principal** : activez **Activé**, puis définissez :
        - **Type de communication** (Communication type) : **IP**.
        - **Domaine ou IP** (Domain or IP) et **Port** du récepteur.
        - **TCP ou UDP** (TCP or UDP).
        - **Protocole** (Protocol) : **TRK8** (vers les récepteurs TRIKDIS), **DC-09_2007** ou **DC-09_2012** (vers les récepteurs universels), **TL150** (vers les récepteurs SUR-GARD).
        - La clé de chiffrement définie dans le récepteur : **TRK encryption key** pour les protocoles TRK ; pour DC-09, activez **Activer la clé de chiffrement** (Enable encryption key) et saisissez la **Clé de chiffrement DC-09** (DC-09 encryption key).

    4.  (Recommandé) Définissez de la même façon le **Canal de secours** (Backup channel).

    5.  **Transmission vers la télésurveillance → CMS settings → Mode de rapport** : réglez **Main type**, **Backup type** et **Backup type 2**.

    6.  **Paramètres réseau → LAN** (raccordement LAN) : activez **Utiliser le DHCP**. **Paramètres réseau → SIM** et **SIM2** (pour chaque carte SIM) : saisissez le **PIN de la carte SIM** et l'**APN**, et vérifiez **DNS1** et **DNS2**.

    7.  Touchez **Écrire**.

=== "TrikdisConfig"

    Dans TrikdisConfig, définissez :

    **Dans la fenêtre System settings :**

    <img alt="Logiciel TrikdisConfig, fenêtre System settings. Le champ Object ID (en surbrillance, repère 1) est réglé sur 561234. Également visibles : Module ID 0123456789, Administrator code 123456, Installer code 654321." src="./image13.webp" style="width:7.086614173228346in;height:1.4173228346456692in" />

    1.  Saisissez le numéro **Object ID** (numéro de compte) fourni par le centre de télésurveillance (caractères 0-9, A-F. **N’utilisez pas les Object ID FFFE et FFFF**).

    **Dans la fenêtre Panel settings :**

    <img alt="Logiciel TrikdisConfig, fenêtre Panel settings, section TLC. Le menu déroulant Communication protocol (en surbrillance, repère 2) est réglé sur « 2. AUTO »." src="./image14.webp" style="width:7.086614173228346in;height:1.5866141732283465in" />

    2. Si le transmetteur est raccordé aux bornes TIP/RING de la centrale, choisissez le réglage **AUTO**.

    <img alt="Logiciel TrikdisConfig, fenêtre Panel settings, section Serial Bus. Le menu déroulant Security panel model (en surbrillance, repère 3) est réglé sur « 6. PARADOX SP+/MG+ »." src="./image15.webp" style="width:7.086614173228346in;height:1.9763779527559056in" />

    3. Sélectionnez le **Security panel model** de la centrale qui sera raccordée au transmetteur.

    **Dans la fenêtre CMS reporting, réglages du groupe Primary channel :**

    <img alt="Logiciel TrikdisConfig, fenêtre CMS reporting, onglet CMS settings. Les champs du groupe Primary channel sont en surbrillance et numérotés de 4 à 9 : Communication type (Disable), Protocol, Encryption key (0123456789ABCDEF), Domain or IP, Port, TCP or UDP (TCP). Le groupe Primary channel Backup est en surbrillance (repère 10). Parallel channel et Parallel channel Backup affichent Communication type IP, Protocol TRK8, la même clé de chiffrement et TCP." src="./image16.webp" style="width:7.086614173228346in;height:3.3976377952755907in" />

    La capture d’écran montre la fenêtre avant la configuration : le **Primary channel** est encore désactivé.

    4. **Communication type** : sélectionnez le mode de connexion **IP**.

    2.  **Protocol** : sélectionnez le type de protocole des messages d’événements : **TRK8** (vers les récepteurs TRIKDIS), **DC-09_2007** ou **DC-09_2012** (vers les récepteurs universels), **TL150** (vers les récepteurs SUR-GARD).

    3.  **Encryption key** : saisissez la clé de chiffrement définie dans le récepteur.

    4.  **Domain or IP** : saisissez le domaine ou l’adresse IP du récepteur.

    5.  **Port** : saisissez le numéro de port réseau du récepteur.

    6.  **TCP or UDP** : choisissez le protocole de transmission des événements (**TCP** ou **UDP**).

    7.  (Recommandé) Configurez les réglages **Primary channel Backup**.

    <img alt="Logiciel TrikdisConfig, fenêtre CMS reporting, onglet Settings, section Reporting mode (en surbrillance, repère 11) : Main type LAN, Backup type SIM1, Backup type 2 Disable." src="./image17.webp" style="width:7.086614173228346in;height:2.5511811023622046in" />

    11. Le groupe d’options **Reporting mode** définit l’ordre des canaux de communication, c’est-à-dire la façon dont le transmetteur envoie les messages au centre de télésurveillance et à Protegus2. Les types de connexion sont indiqués dans l’ordre. Si le transmetteur n’arrive pas à se connecter avec le type **Main type**, il bascule sur **Backup type**, et ainsi de suite. Si le type de connexion de secours a réussi à transmettre le message au centre de télésurveillance, le retour au type de connexion principal est tenté après l’intervalle de temps défini.

    **Dans la fenêtre Network settings :**

    <img alt="Logiciel TrikdisConfig, fenêtre Network settings, onglet LAN, paramètres Ethernet. La case Use DHCP (en surbrillance, repère 12) est cochée." src="./image18.webp" style="width:7.086614173228346in;height:1.7913385826771653in" />

    Ces paramètres sont à définir si le transmetteur est raccordé à un réseau LAN.

    12. Cochez **Use DHCP** pour que le transmetteur lise automatiquement les paramètres du réseau informatique (masque de sous-réseau, passerelle) et se voie attribuer une adresse IP.

    <img alt="Logiciel TrikdisConfig, fenêtre Network settings, onglet SIM, quatre champs en surbrillance : SIM card PIN (13) réglé sur 1111, APN (14) réglé sur « internet », DNS 1 (15) et DNS 2 (16) laissés vides." src="./image19.webp" style="width:7.086614173228346in;height:2.858267716535433in" />

    Si une carte SIM (ou deux cartes SIM) est insérée dans le transmetteur, définissez les paramètres suivants.

    13. Saisissez le code **SIM card PIN**.

    14. Modifiez le nom de l'**APN**. L'**APN** se trouve sur le site de l’opérateur de la carte SIM (« internet » est universel et fonctionne sur les réseaux de nombreux opérateurs).

    15. **DNS1, DNS2** : le serveur DNS de Google est défini par défaut. **Quels que soient les réglages IP, vérifiez que les adresses DNS correspondent à celles prises en charge par votre fournisseur d’accès.**

    Une fois la configuration terminée, cliquez sur **Write [F5]** et débranchez le câble USB.

!!! note
    Pour la description de tous les paramètres du GET, voir [Paramètres du transmetteur](#6-parametres-du-transmetteur).

## Installation et raccordement 

### Procédure d’installation 

1.  Retirez le capot supérieur et extrayez le bornier.

2.  Insérez la carte SIM dans son logement.

3.  Retirez la carte électronique de la partie inférieure du boîtier.

4.  Fixez la partie inférieure à un endroit adapté avec des vis.

5.  Remettez la carte électronique dans le boîtier, puis enfichez le bornier.

6.  Vissez l’antenne cellulaire.

7.  Refermez le capot supérieur.

8.  Si le réseau LAN sert à transmettre les événements au centre de télésurveillance, raccordez un câble LAN au transmetteur.

<img alt="Dessin au trait : à gauche, la carte électronique en cours de dégagement du boîtier, avec une languette entourée près du connecteur d'antenne et une flèche indiquant le sens de dégagement ; à droite, le fond du boîtier vide avec deux plots de fixation à vis entourés." src="./image20.webp" style="width:3.937007874015748in;height:2.015748031496063in" />

<img alt="Vue de dessus de la carte du transmetteur GET montrant l'emplacement des logements de carte SIM : SIM1 près du centre et SIM2 au bord gauche, chacun avec une flèche indiquant le sens d'insertion de la carte." src="./image21.webp" style="width:2.5366721347331584in;height:1.4066699475065616in" />

!!! note
    Une ou deux cartes SIM peuvent être insérées dans le transmetteur. / Vérifiez
    que la carte SIM est activée. / Vérifiez que le service Internet mobile
    (données mobiles) est activé si la connexion se fait par le canal IP. / Pour éviter
    de saisir le code PIN dans TrikdisConfig, insérez la carte SIM dans
    votre téléphone mobile et désactivez la demande de code PIN.
### Installation dans le boîtier de la centrale d’alarme intrusion 

Le transmetteur GET doit être installé à l’intérieur du boîtier de la centrale d’alarme intrusion, protégé par une autoprotection à l’ouverture du couvercle. Il se fixe sur la face arrière interne du boîtier avec le ruban adhésif acrylique double face de qualité industrielle fourni. Le ruban doit être appliqué sur une surface propre et sèche, avec une pression ferme, pour garantir une bonne adhérence.

Si le boîtier de la centrale ne permet pas une installation sûre comme décrite ci-dessus, le transmetteur peut être installé dans un boîtier séparé muni d’une autoprotection.

### Schémas de raccordement du transmetteur à une centrale d’alarme 

Raccordez le transmetteur à la centrale en suivant l’un des schémas ci-dessous.

<!-- terminal-label-note -->

!!! note "Remarque"
    Dans les schémas ci-dessous, **+DC** et **−DC** sont les bornes repérées **+12 VDC** et **−12 VDC** sur le transmetteur, et **A RS485** / **B RS485** sont les bornes repérées **A 485** / **B 485**.

#### DSC

##### Keybus

<img class="wiring-diagram" alt="Schéma de raccordement : Keybus de la centrale DSC vers le GET. RED vers +DC (+12V), BLK vers -DC, YEL vers CLK, GRN vers DATA." src="./wiring-dsc.webp" width="503" height="516" />

!!! note
    Avec le Keybus seul, le transmetteur reçoit de la centrale l’état général des zones et ne peut pas en connaître le type (incendie, intrusion, fuite d’eau, etc.). Toutes les alarmes sont transmises comme alarme générale, Contact ID E130, et certains centres de télésurveillance traitent ces événements autrement que le type de zone réellement déclenché. Pour transmettre les événements avec les codes Contact ID ou SIA propres à la centrale (par exemple E110 pour une alarme incendie), raccordez aussi les bornes TIP/RING, voir 3.3.1.2.

##### Keybus et TIP/RING

<img class="wiring-diagram" alt="Schéma de raccordement : centrale DSC vers le GET. Keybus : RED vers +DC (+12V), BLK vers -DC, YEL vers CLK, GRN vers DATA. Bornes du transmetteur téléphonique : TIP de la centrale vers TIP du GET, RING de la centrale vers RING du GET." src="./wiring-dsc-tip-ring.webp" width="650" height="547" />

Le Keybus sert à la commande et à l’état de la centrale : armement/désarmement à distance, états des partitions et des zones. Les événements sont transmis par le transmetteur téléphonique de la centrale raccordé aux bornes TIP/RING, donc avec les codes Contact ID ou SIA propres à la centrale. Les événements du Keybus ne sont pas envoyés une seconde fois tant que TIP/RING est utilisé.

Lorsque vous raccordez le transmetteur au Keybus et aux bornes TIP/RING de la centrale, vous devez définir les paramètres suivants du transmetteur GET dans la fenêtre **Panel settings** :

1.  Réglez **Communication protocol** sur **AUTO**.

2.  Sélectionnez le modèle de centrale DSC dans **Security panel model**.

3.  Cochez **Remote Arm/Disarm** si vous voulez que les utilisateurs puissent commander la centrale avec l’application Protegus2.

Le transmetteur téléphonique de la centrale DSC doit être programmé pour envoyer les événements, comme décrit au chapitre 4.1.1 « DSC ».

#### PARADOX

##### Port série

<img class="wiring-diagram" alt="Schéma de raccordement : port série de la centrale PARADOX vers le GET par le câble EX-CRP2.4 (commandé séparément). R (rouge, +12V) vers +DC, B (noir) vers -DC, Y (jaune) vers CLK, G (vert) vers DATA." src="./wiring-paradox.webp" width="655" height="516" />

##### Bus clavier et TIP/RING (SP/SP+/MG/MG+)

<img class="wiring-diagram" alt="Schéma de raccordement : centrale PARADOX SP, SP+, MG ou MG+ vers le GET. Bus clavier : +AUX (+12V) vers +DC, -AUX vers -DC, GRN vers DATA, YEL vers CLK. Transmetteur téléphonique : TIP de la centrale vers TIP du GET, RING de la centrale vers RING du GET." src="./image26.webp" width="650" height="585" />

Ce raccordement utilise le bus clavier de la centrale à la place de son port série, ce qui évite l’achat du déverrouillage payant du port série Paradox.

!!! note
    Ce raccordement nécessite le firmware 1.21 ou supérieur du transmetteur.


Lorsque vous raccordez le transmetteur au bus clavier et aux bornes TIP/RING de la centrale, vous devez définir les paramètres suivants du transmetteur GET :

1.  Sélectionnez **AUTO**.

2.  Sélectionnez le modèle de centrale **7. Paradox SP+/MG+ series KeyBus**.

3.  Cochez **Remote Arm/Disarm** si vous voulez que les utilisateurs puissent commander la centrale avec l’application Protegus2 en utilisant le code de leur propre clavier.

4.  Pour commander directement la centrale d’alarme, saisissez le **Security panel PC download password**. Il doit correspondre au mot de passe saisi dans la centrale d’alarme.

<img alt="Logiciel TrikdisConfig, fenêtre Panel settings, quatre champs en surbrillance : Communication protocol (1) réglé sur « 2. AUTO », Security panel model (2) réglé sur « 7. PARADOX SP+/MG+ », case Remote Arm/Disarm (3) cochée, Security panel PC download password (4) réglé sur 1234." src="./image27.webp" style="width:7.086614173228346in;height:2.0196850393700787in" />

La centrale Paradox doit être programmée pour transmettre les événements au centre de télésurveillance et pour la commande à distance depuis l’application Protegus2, comme décrit au chapitre 4.1.2 « PARADOX ».

#### CADDX

<img class="wiring-diagram" alt="Schéma de raccordement : bus clavier de la centrale CADDX vers le GET. POS vers +DC (+12V), COM vers -DC, DATA vers DATA ; CLK n'est pas utilisé." src="./wiring-caddx.webp" width="492" height="511" />

#### TEXECOM

<img class="wiring-diagram" alt="Schéma de raccordement : port série de la centrale TEXECOM vers le GET par le câble EX-CRP4 (commandé séparément). R (rouge, +12V) vers +DC, B (noir) vers -DC, BL (bleu) vers CLK, W (blanc) vers DATA." src="./wiring-texecom.webp" width="668" height="520" />

#### INNERRANGE INCEPTION

<img class="wiring-diagram" alt="Schéma de raccordement : Inner Range Inception vers le GET. VOUT + (+12V) vers +DC et VOUT 0V vers -DC ; depuis le port USB de la centrale par le câble Inner Range 993030USB : fil noir vers la ligne 0V/-DC, fil vert vers CLK, fil blanc vers DATA." src="./wiring-innerrange-inception.webp" width="784" height="621" />

#### INNERRANGE INTEGRITI

<img class="wiring-diagram" alt="Schéma de raccordement : Inner Range Integriti Port 0 vers le GET par le câble Inner Range INTG-996795. +DET (+13V) vers +DC, GND 5 vers -DC, Rx 3 vers CLK, Tx 2 vers DATA." src="./wiring-innerrange-integriti.webp" width="692" height="620" />

#### Honeywell Vista-15, Vista-20, Vista-48

<img class="wiring-diagram" alt="Schéma de raccordement : bus clavier de la centrale Honeywell Vista-15, Vista-20, Vista-48 vers le GET. Borne 4 vers -DC, borne 5 vers +DC (+12V), borne 6 vers DATA, borne 7 vers CLK." src="./wiring-honeywell-vista.webp" width="540" height="499" />

#### Centrale (transmetteur téléphonique, TIP/RING)

<img class="wiring-diagram" alt="Schéma de raccordement : centrale vers le GET par son transmetteur téléphonique. +AUX vers +DC (+12 V), -AUX vers -DC ; bornes du transmetteur téléphonique : TIP de la centrale vers TIP du GET, RING de la centrale vers RING du GET." src="./wiring-control-panel-tip-ring.webp" width="572" height="566" />

### Schéma de raccordement du transmetteur à la zone clé de la centrale 

Suivez ce schéma si la centrale est armée/désarmée par une sortie PGM du transmetteur qui active/désactive la zone clé de la centrale.

!!! note
    Le transmetteur GET a 2 bornes universelles d’entrée/sortie qui peuvent
    être réglées en mode OUT (PGM). Les sorties (OUT) peuvent commander
    deux partitions du système de sécurité. Si vous voulez commander le système de
    cette façon, dans TrikdisConfig, dans la fenêtre **Panel settings**,
    décochez **Remote Arm/Disarm**. Les applications Protegus2 doivent être
    configurées avec les paramètres décrits au chapitre 5.2 « Paramètres
    supplémentaires pour armer/désarmer le système avec la zone clé de la centrale ».
Le transmetteur est raccordé au Keybus ou au bus série de la centrale. / Armement/désarmement de la centrale par la zone clé.

<img alt="Schéma de raccordement : centrale vers le GET, armement par les zones clés. Keybus ou port série : RED (+12V) vers +DC, BLK vers -DC, YEL vers CLK, GRN vers DATA. Zone (à clé) : 1re partition vers I/O 1, 2e partition vers I/O 2. Les bornes COM, RS485, TIP et RING du GET ne sont pas raccordées." src="./image28.webp" style="width:3.313339895013123in;height:2.4466721347331584in" />

Le transmetteur est raccordé au transmetteur téléphonique (bornes TIP/RING) de la centrale. / Armement/désarmement de la centrale par la zone clé.

<img alt="Schéma de raccordement : centrale vers le GET, armement par les zones clés. Alimentation : +AUX (+12 V) vers +DC, -AUX vers -DC. Bornes du transmetteur téléphonique : TIP vers TIP, RING vers RING. Zone (à clé) : 1re partition vers I/O 1, 2e partition vers I/O 2. Les bornes CLK, DATA, COM et RS485 du GET ne sont pas raccordées." src="./image29.webp" style="width:3.46000656167979in;height:2.903338801399825in" />

### Schémas de raccordement des entrées 

Le transmetteur a 2 bornes universelles d’entrée/sortie qui peuvent être réglées en mode entrée IN. Des circuits NF, NO, NO/RFL, NF/RFL, NO/DRFL, NF/DRFL peuvent être raccordés à la borne d’entrée. Le type d’entrée se modifie dans TrikdisConfig, fenêtre **IN/OUT → Type**, ou dans l’application Protegus sous **Paramètres avancés → IN/OUT**, borne **1** ou **2 → Type** (Advanced settings → IN/OUT, terminal 1 or 2 → Type).

Raccordez l’entrée selon le type d’entrée choisi (NO, NF, NF/RFL, NO/RFL, NO/DRFL, NF/DRFL), comme indiqué dans les schémas ci-dessous :

<img alt="Six schémas de raccordement d'entrée, chacun de COM vers INx. NO : court-circuit - alarme, ouvert - rétablissement. NF : court-circuit - rétablissement, ouvert - alarme. NF avec une résistance de fin de ligne de 2,2k en série (RFL 2,2k) : court-circuit - alarme, ouvert - alarme, 2,2k - rétablissement. NO avec une résistance de fin de ligne de 2,2k en parallèle : court-circuit - alarme, ouvert - alarme, 2,2k - rétablissement. NO avec reconnaissance de l'autoprotection (DRFL) : un contact d'autoprotection et une résistance de 2,2k en série, puis le contact NO avec une seconde résistance de 2,2k à ses bornes ; court-circuit - autoprotection, ouvert - autoprotection, 2,2k - alarme, 3,3k-5,5k - rétablissement. NF avec reconnaissance de l'autoprotection (DRFL) : le même montage avec un contact NF ; court-circuit - autoprotection, ouvert - autoprotection, 2,2k - rétablissement, 3,3k-5,5k - alarme." src="./image30.webp" style="width:5.169291338582677in;height:4.003937007874016in" />

### Schémas de raccordement d’un relais 

Avec les contacts d’un relais, vous pouvez commander (activer/désactiver) divers appareils électriques. La borne I/O du transmetteur doit être réglée en mode sortie (OUT).

<img alt="Schéma de raccordement : GET vers un relais. Bobine : +DC vers une borne de la bobine du relais, I/O x vers l'autre borne. Contacts de commutation du relais (pour l'appareil raccordé) : NF, C, NO." src="./image31.webp" style="width:2.1133377077865267in;height:0.92333552055993in" />

### Mise sous tension du transmetteur 

Pour démarrer le transmetteur, mettez sous tension l’alimentation de la centrale d’alarme. Les voyants du transmetteur GET doivent indiquer ceci :

- le voyant « POWER » s’allume en vert lorsque l’alimentation est présente ;

- le voyant « NETWORK LTE » s’allume en vert et clignote en jaune lorsque le transmetteur est enregistré sur le réseau mobile.

!!! note
    Un niveau de signal LTE suffisant correspond au niveau trois (trois
    clignotements jaunes du voyant « NETWORK LTE »). / Si vous comptez moins de clignotements jaunes du voyant « NETWORK
    LTE », le niveau du signal réseau est insuffisant. Nous
    recommandons de choisir un autre emplacement pour installer le transmetteur, ou d’utiliser une
    antenne cellulaire plus sensible. / Si vous voyez une autre
    signalisation des voyants, elle indique un défaut. Diagnostiquez-le en suivant le
    tableau de signalisation des voyants du chapitre 1.7 « Signalisation par
    voyants ». / Si aucun voyant du GET ne s’allume,
    vérifiez l’alimentation et les raccordements.
## Programmation de la centrale 

### Programmation des centrales lorsque le transmetteur est raccordé au Keybus ou au bus série 

Cette section décrit comment programmer la centrale d’alarme pour que le transmetteur GET puisse lire les événements de la centrale et la commander à distance.

Pour activer la commande à distance de la centrale, vérifiez que la case **Remote Arm/Disarm** est cochée dans la fenêtre **Panel settings** de TrikdisConfig.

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

Pour la commande à distance des centrales Paradox, vous devez définir un mot de passe de téléchargement PC. Ce mot de passe doit correspondre à celui défini dans la fenêtre **Panel settings** de TrikdisConfig, lorsque la case **Remote Arm/Disarm** a été cochée.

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

Vous devez définir le **UDL passcode** de la centrale Texecom. Ce mot de passe doit correspondre à celui défini dans la fenêtre **Panel settings** de TrikdisConfig, lorsque la case **Remote Arm/Disarm** a été cochée.

La centrale d’alarme peut être programmée avec le logiciel de Texecom, Wintex. Saisissez le **UDL passcode** (code à 4 chiffres) dans la fenêtre **Communication Options**, onglet **Options**.

Vous pouvez aussi programmer avec un clavier raccordé à la centrale d’alarme :

1.  Saisissez le code installateur à 4 chiffres et appuyez sur la touche [Menu] pour entrer dans le menu de programmation.

2.  Appuyez aussitôt sur la touche [9].

3.  Appuyez sur [7][6], puis sur [2]. Saisissez le **UDL passcode** à 4 chiffres (il doit correspondre au **PC login password** du transmetteur GET).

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

<img alt="Logiciel Innerrange Inception, page Alarm Reporting, groupe 3rd Party Device Configuration : case « Enable 3rd Party Device Reporting » cochée (en surbrillance), « 3rd Party Device Type » réglé sur Trikdis (en surbrillance), « Serial Port » réglé sur « Serial Port 1 (Plugged In, In Use By 3rd Party Device) » (en surbrillance)." src="./image32.webp" style="width:6.625984251968504in;height:3.2125984251968505in" />

1.  **Enable 3rd Party Device Reporting** : cochez cette case.

2.  **3rd Party Device Type** : choisissez « Trikdis ».

3.  **Serial port** : choisissez « Serial Port 1 (Plugged In, In Use By 3rd Party Device) ».

4.  Enregistrez les paramètres et quittez l’application.

#### HONEYWELL ADEMCO VISTA

Suivez ces étapes pour les centrales **Honeywell Ademco Vista-20** et **Honeywell Ademco Vista-48**. **Le firmware de la centrale doit être en version V5.3 ou supérieure.** Avec un clavier raccordé à la centrale :

1.  Entrez en programmation. Saisissez le code installateur [4][1][1][2] puis [8][0][0] . Autre méthode : mettez la centrale sous tension. Dans les 50 secondes qui suivent la mise sous tension, appuyez en même temps sur les touches [\*] et [#] (cette méthode s’utilise lorsque la programmation a été quittée par [\*][9][8] sur le clavier).

2.  Activez l’envoi des événements Contact ID par LRR. Appuyez sur [\*][2][9][1][#] sur le clavier.

3.  Si vous utilisez la fonction « Remote Arm/Disarm », autorisez l’utilisation de la 2e adresse AUI. Sur le clavier, appuyez sur [\*][1][8][9][1][1][#] .

Quittez la programmation. Sur le clavier, appuyez sur [\*][9][9].

### Programmation des centrales lorsque le transmetteur est raccordé aux bornes TIP/RING de la centrale 

Pour que la centrale envoie des événements par son transmetteur téléphonique, celui-ci doit être activé et correctement paramétré. En suivant le manuel de programmation de la centrale, configurez le transmetteur téléphonique de la centrale :

1.  Activez le transmetteur téléphonique RTC de la centrale.

2.  Saisissez le numéro de téléphone du récepteur du centre de télésurveillance (vous pouvez utiliser n’importe quel numéro de plus de 4 chiffres. Le transmetteur GET décroche et répond quand la centrale appelle n’importe quel numéro).

3.  Choisissez le mode DTMF.

4.  Sélectionnez le protocole de communication Contact ID.

5.  Saisissez le numéro de compte à 4 chiffres de la centrale.

La zone de la centrale à laquelle la sortie OUT du GET est raccordée doit être réglée en zone clé pour armer/désarmer la centrale à distance.

!!! note
    La zone clé peut être à impulsion (momentanée) ou bistable. Par défaut,
    la sortie commandable OUT du GET est réglée en mode impulsion de 3 secondes. Vous
    pouvez modifier la durée de l’impulsion ou passer en mode bistable dans les paramètres de Protegus2.
    Voir le chapitre **5**.2 « Paramètres supplémentaires pour armer/désarmer le
    système avec la zone clé de la centrale ».
#### PROGRAMMATION DU TRANSMETTEUR TÉLÉPHONIQUE HONEYWELL VISTA 

Avec le clavier de la centrale, saisissez ces sections et réglez-les comme décrit :

- \*41 : saisir le numéro de téléphone du récepteur du centre de télésurveillance ;

- \*43 : saisir le numéro de compte de la centrale ;

- \*47 : régler la numérotation vocale (Tone dial) sur [1] et saisir le nombre de tentatives d’appel ;

- \*48 : conserver le réglage par défaut, \*48 doit être réglé sur 7 ;

- \*49 : Split/Dual message. \*49 doit être réglé sur 5 ;

- \*50 : temporisation d’envoi des événements d’alarme intrusion (facultatif). La valeur par défaut est [2,0]. Avec cette valeur, la transmission du message d’événement est retardée de 30 secondes. Si vous voulez que le message soit envoyé immédiatement, réglez [0,0].

Une fois tous les réglages nécessaires effectués, quittez la programmation. Saisissez \*99 sur le clavier.

#### RÉGLAGES SPÉCIAUX POUR LA CENTRALE HONEYWELL VISTA 48 

Pour utiliser le transmetteur GET avec une centrale Honeywell Vista 48, réglez les sections suivantes comme décrit :

| Section | Données                             | Section | Données | Section | Données |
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

Une fois tous les réglages nécessaires effectués, quittez la programmation. Saisissez \*99 sur le clavier.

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
    Avant d’ajouter le transmetteur GET à Protegus2, vérifiez que :

    1.  la carte SIM insérée est activée et que son code PIN est saisi ou désactivé ;

    2.  ou qu’un câble LAN est raccordé ;

    3.  « Protegus cloud » est activé. Voir [Rapports utilisateurs](#65-rapports-utilisateurs) ;

    4.  l’alimentation est raccordée (le voyant « POWER » est vert) ;

    5.  le transmetteur est enregistré sur le réseau (le voyant « NETWORK LTE » est vert et clignote en jaune).
3. Touchez **Ajouter un système** (Add new system) et saisissez le numéro *ID unique/IMEI* (IMEI/Unique ID) du GET. Ce numéro figure sur l’appareil et sur l’étiquette de l’emballage. Touchez **Suivant** (Next).

![Application Protegus2, page « Scan QR code » d’ajout d’un système : champ Unique ID/IMEI vide, OR, bouton Scan QR Code, message « Scan the QR code or fill in the text field. » et dessin de l’étiquette du produit avec son code QR en évidence. Boutons : Cancel, Next.](./protegus-app/get-add-system-qr-phone.webp){ .trik-mob-img }

4. Saisissez le **Nom** (Name) du système. Touchez **Suivant**.

![Application Protegus2, page « Add new system » : Name GET, un cercle Background colour et Time zone Europe/Vilnius. Boutons : Cancel, Next.](./protegus-app/get-add-system-details-phone.webp){ .trik-mob-img }

### Paramètres supplémentaires pour armer/désarmer le système avec la zone clé de la centrale 

!!! warning "Important"
    La zone de la centrale à laquelle la sortie OUT du GET est raccordée
    doit être réglée en mode zone clé.
Suivez les instructions ci-dessous si la centrale d’alarme est commandée par une sortie PGM du GET qui active/désactive la zone clé de la centrale.

1.  Touchez **Continuer** (Continue).

![Application Protegus2, page « The system is not controlled remotely » : dessin d’un transmetteur à côté d’une personne perplexe, « What do you need to know! » et message indiquant que la sortie doit être raccordée à la borne d’entrée du système de sécurité et Protegus2 configurée pour armer ou désarmer le système. Bouton : Continue.](./protegus-app/get-add-system-indirect-phone.webp){ .trik-mob-img }

2. Saisissez le **Nom de la partition** (Area name). Activez la commande de la sortie PGM par l’application Protegus2.
3. Sélectionnez **Impulsion** (Pulse) ou **Bistable** (Level), selon la configuration du type de zone clé. Si nécessaire, vous pouvez modifier l’intervalle d'**impulsion**.

4.  Touchez **Enregistrer** (Save).

![Application Protegus2, page « Add new area » : Area number 1, Area name Home, « Autoarm this area when arming area » Not used, « Autodisarm when disarming area » désactivé, « Control with Protegus2 » activé, Assigned Output PGM1, Pulse sélectionné avec Pulse interval in seconds 3, Level non sélectionné. Boutons : Cancel, Save.](./protegus-app/get-add-system-area-phone.webp){ .trik-mob-img }

5. S’il existe une autre partition dans le système de sécurité, touchez **Cliquez pour ajouter une partition** (Click to add an area). La configuration de la sortie PGM est semblable à celle décrite ci-dessus.

6.  Une fois les réglages terminés, touchez le bouton **Sauter** (Skip).

![Application Protegus2, page « Areas » : partition Home, « Controlled with: PGM1 », avec un bouton de suppression ; en dessous, un bouton plus et « Click to add an area ». Boutons : Skip, Next.](./protegus-app/get-add-system-area-list-phone.webp){ .trik-mob-img }

### Armement/désarmement du système d’alarme avec Protegus2 

1.  Dans l’écran d’accueil du système (System Home Screen), touchez l’icône d’état **Désactiver** (Disarm).

2.  *Protegus2* reçoit un message indiquant le changement d’état du système de sécurité, et l’icône d’état change.

![Écran d’accueil de l’application Protegus2 pour le système GET : Online, partition Home avec l’état Unknown et les boutons Arm et Disarm, et un bouton de sortie PGM2.](./protegus-app/get-add-system-dashboard-phone.webp){ .trik-mob-img }

## Paramètres du transmetteur

La plupart des paramètres du GET décrits ci-dessous peuvent être modifiés dans l’application Protegus ou dans TrikdisConfig ; les paramètres et actions disponibles dans un seul outil sont signalés. Chaque paramètre n’est décrit qu’une fois ; chaque section indique où le trouver dans chaque outil. Les noms entre parenthèses, précédés de « application : », sont les libellés de l’application Protegus lorsqu’ils diffèrent de ceux de TrikdisConfig.

### Connexion au transmetteur

=== "Protegus app"

    Ouvrez le système dans l’application Protegus et allez à **Paramètres → Paramètres avancés** (Settings → Advanced settings) (voir [Configuration rapide](#2-configuration-rapide)). Le haut de chaque écran indique l’appareil connecté : **Identifiant unique** (Unique ID) (IMEI), **Série** (Serial), **Firmware** et version **Boot**.

    Les paramètres sont regroupés dans le menu sous **Options système** (System options), **Paramètres du panneau** (Panel settings), **Transmission vers la télésurveillance** (Reporting to CMS), **Rapports utilisateurs** (User reporting), **Paramètres réseau** (Network settings), **IN/OUT** et **Événements du système** (System events). Après avoir modifié des paramètres, touchez **Écrire** (Write) pour les enregistrer dans le transmetteur. **Lire** (Read) recharge les paramètres actuels du transmetteur.

    ![Application Protegus, menu Paramètres avancés du GET : carte de l’appareil avec Unique ID, numéro de série, version du boot 1.03 et firmware 1.35 ; boutons Read et Write ; éléments de menu System options, Panel settings, Reporting to CMS, User reporting, Network settings, IN/OUT et System events.](./protegus-app/get-menu-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    Après avoir raccordé le transmetteur GET et cliqué sur **Read [F4]**, ***TrikdisConfig*** affiche dans la barre d’état les informations sur l’appareil connecté :

    <img alt="Barre d'état de TrikdisConfig après la lecture de l'appareil : IMEI/Unique ID, Status (reading done), Device (GET_S170), SN, BL, FW, HW, State et niveau d'accès (Administrator), expliqués dans le tableau ci-dessous." src="./image45.webp" style="width:7.086614173228346in;height:0.6062992125984252in" />

    | Élément | Description |
    |--------|-------------|
    | IMEI/​Unique ID | Numéro IMEI de l’appareil |
    | Status | État de fonctionnement |
    | Device | Type d’appareil (GET doit s’afficher) |
    | SN | Numéro de série de l’appareil |
    | BL | Version du bootloader |
    | FW | Version du firmware de l’appareil |
    | HW | Version matérielle de l’appareil |
    | State | Mode de connexion au logiciel (par USB ou à distance) |
    | Administrator | Niveau d’accès (affiché une fois le code d’accès validé) |

    Après un appui sur **Read [F4]**, le logiciel lit et affiche les paramètres enregistrés dans le ***GET*.** Définissez les paramètres nécessaires d’après les descriptions des fenêtres de TrikdisConfig ci-dessous.

### Paramètres système

=== "Protegus app"

    Dans l’application Protegus : **Paramètres avancés → Options système → Paramètres système généraux** (System options → System general) (numéros de compte, heure) et **Options système → Accès** (System options → Access) (codes et droits de l’installateur).

    L’emplacement du **N° de compte** (Account No.) et du **N° de compte de l’appareil** (Device account No.) dépend de la version matérielle et du firmware. Sur la version matérielle x1x1 avec le firmware 1.31 ou supérieur, ils se trouvent dans **Transmission vers la télésurveillance → CMS settings → Canal principal** (Reporting to CMS → CMS settings → Primary channel) (**N° de compte principal**, Primary Account no. ; **N° de compte parallèle**, Parallel Account no., sur le canal parallèle) et dans **Transmission vers la télésurveillance → Paramètres** (Reporting to CMS → Settings) (**N° de compte de l’appareil**), et **Paramètres système généraux** n’affiche que **Heure définie** (Time set). Sinon, ils se trouvent dans **Paramètres système généraux**.

    <span class="trik-mob-pair">
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Application Protegus, Options système, Paramètres système généraux sur un GET de version matérielle x1x1 avec le firmware 1.35 : seulement Time set (First channel) ; les numéros de compte se trouvent dans les paramètres CMS." src="./protegus-app/get-systemoptions-general-x1x1-phone.webp" /><span class="trik-mob-pair__caption">Version matérielle x1x1</span></span>
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Application Protegus, Options système, Paramètres système généraux sur un GET de version matérielle x1x0 : Account No. 561234, Device account No. 0123456789, Time set First channel." src="./protegus-app/get-systemoptions-general-x1x0-phone.webp" /><span class="trik-mob-pair__caption">Version matérielle x1x0</span></span>
    </span>

    ![Application Protegus, Options système, Accès : Administrator code et Installer code (masqués), Only an administrator can restore activé, et sous Allow installer to change : Account number, CMS reporting, User reporting, SIM card et Event summary, tous activés.](./protegus-app/get-systemoptions-access-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    Dans TrikdisConfig, ouvrez la fenêtre **System settings**.

    <img alt="Fenêtre « System settings » de TrikdisConfig. Groupe General : Object ID 561234, Module ID 0123456789, Time set First channel. Groupe Access : Administrator code 123456, Installer code 654321, Only an administrator can restore coché ; Allow installer to change : Account number, CMS reporting, User reporting, SIM card et Event summary tous cochés." src="./image46.webp" style="width:7.086614173228346in;height:2.767716535433071in" />

**Groupe de paramètres General**

- **Object ID** (application : **N° de compte**) : si les événements sont envoyés au centre de télésurveillance, saisissez le numéro de compte fourni par le centre de télésurveillance (nombre hexadécimal de 6 caractères, 0-9, A-F. **N’utilisez pas les Object ID FFFE et FFFF**).

- **Module ID** (application : **N° de compte de l’appareil**) : saisissez le numéro d’identification du module.

- **Time set** (application : **Heure définie**) : sélectionnez le serveur à utiliser pour la synchronisation de l’heure.

**Groupe de paramètres Access**

Lors de la configuration du transmetteur GET, il existe deux niveaux d’accès : administrateur et installateur :

- **Administrator code** (application : **Code administrateur**) : donne accès à tous les champs de configuration (code par défaut : 123456).

- **Installer code** (application : **Code installateur**) : accès limité pour configurer le transmetteur (code par défaut : 654321).

- **Only an administrator can restore** : si la case est cochée, les paramètres d’usine ne peuvent être rétablis qu’en saisissant le code administrateur.

- **Allow installer to change** (application : **Autoriser l’installateur à modifier**) : l’administrateur peut préciser les paramètres que l’installateur peut modifier : **Account number**, **CMS reporting**, **User reporting**, **SIM card** et **Event summary**.

!!! note "Accès installateur dans l'application Protegus"
    Lorsque le transmetteur est ouvert avec le code installateur, l’application Protegus masque **Code administrateur** et **Seul administrateur peut restaurer**, et affiche en lecture seule les paramètres que l’administrateur n’a pas autorisés. Dans l’application, l’autorisation **Carte SIM** couvre aussi les paramètres **LAN**, et lorsque les numéros de compte se trouvent dans les paramètres CMS (voir ci-dessus), ils suivent l’autorisation **Rapports au TLS**.

### Paramètres de la centrale

=== "Protegus app"

    Dans l’application Protegus : **Paramètres avancés → Paramètres du panneau → TLF** (Advanced settings → Panel settings → TLF) (raccordement TIP/RING) et **Paramètres du panneau → Bus Série** (Panel settings → Serial Bus) (raccordement au Keybus ou au bus série).

    ![Application Protegus, Paramètres du panneau, TLF : Security panel model 2. AUTO, First HSK tone Dual Tone, Second HSK tone SIA FSK, Use security panel account ID désactivé, Wait acknowledgment from CMS désactivé, Dial tone enabled activé, Dial tone frequency 425 Hz.](./protegus-app/get-panel-tlf-phone.webp){ .trik-mob-img }

    ![Application Protegus, Paramètres du panneau, Serial Bus : Protocol CID, Security panel model 6. PARADOX SP+/MG+, Remote Arm/Disarm activé, Event activé mais grisé, PC download password (masqué).](./protegus-app/get-panel-serial-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    Dans TrikdisConfig, ouvrez la fenêtre **Panel settings**.

    <img alt="Fenêtre « Panel settings » de TrikdisConfig. Groupe TLC : Communication protocol 2. AUTO, First HSK tone Dual Tone, Second HSK tone SIA FSK, Use security panel account ID décoché, Wait acknowledgment from CMS décoché, Dial tone frequency activé à 425 Hz. Groupe Serial Bus (grisé) : Event coding protocol CID, Security panel model 1. DISABLED." src="./image47.webp" style="width:7.086614173228346in;height:4.043307086614173in" />

    <img alt="Fenêtre « Panel settings » de TrikdisConfig. Groupe TLC : Communication protocol 1. DISABLED. Groupe Serial Bus : Event coding protocol CID, Security panel model 6. PARADOX SP+/MG+, Remote Arm/Disarm coché, Event coché, Security panel PC download password 1234." src="./image48.webp" style="width:7.086614173228346in;height:1.952755905511811in" />

**Groupe de paramètres TLC**

Le transmetteur est raccordé aux bornes TIP RING du transmetteur téléphonique de la centrale.

- **Communication protocol** (application : **Modèle de panneau de sécurité**) : active/désactive l’interface DTMF de ligne téléphonique du transmetteur.

- **First HSK tone / Second HSK tone** (application : **Premier ton** / **Second ton**) : tonalité de prise de contact (handshake) de la centrale.

- **Use security panel account ID** (application : **Utiliser l’identifiant de compte du panneau de sécurité**) : si la case est cochée, le transmetteur n’envoie pas la valeur du champ **Object ID**, mais le numéro d’objet saisi dans la centrale.

- **Wait acknowledgment from CMS** : si la case est cochée, après l’envoi de chaque message d’événement, le transmetteur attend la confirmation du récepteur IP que le message a bien été reçu. Si le transmetteur ne reçoit pas de confirmation, il ne génère pas de signal « kiss-off ». Si le signal de fin de communication n’est pas reçu, le transmetteur téléphonique de la centrale répète le message d’événement.

- **Dial tone frequency** (application : **Fréquence de la tonalité**) : fréquence à laquelle le transmetteur communique avec la centrale par son transmetteur téléphonique.

    Dans l’application Protegus, l’écran **TLF** comporte aussi **Tonalité activée** (Dial tone enabled), qui active ou désactive la tonalité ; **Fréquence de la tonalité** ne peut être modifiée que lorsque la tonalité est activée.

**Groupe de paramètres Serial Bus**

Le transmetteur est raccordé à la centrale par un bus série.

- **Event coding protocol** (application : **Protocole**) : sélectionnez le protocole de transmission des événements (CID ou SIA).

- **Security panel model** (application : **Modèle de panneau de sécurité**) : sélectionnez le modèle de centrale qui sera raccordée au transmetteur.

- **Remote Arm/Disarm** (application : **Armement/désarmement à distance**) : lorsque la case est cochée, le GET commande directement la centrale à distance. Ce paramètre n’apparaît que pour les centrales commandées directement. Pour la commande directe des centrales, vous devez modifier les paramètres de la centrale, comme décrit à la section 4.1 « Programmation des centrales lorsque le transmetteur est raccordé au Keybus ou au bus série ».

- **Event** (application : **Événement**) : cochez la case pour que le transmetteur envoie les événements au centre de télésurveillance et à Protegus2. Dans l’application Protegus, ce commutateur est affiché mais ne peut pas être modifié.

- **Security panel PC download password** (application : **Mot de passe de téléchargement PC** ; pour Texecom, le code UDL) : pour la commande directe des centrales Paradox et Texecom, vous devez saisir le mot de passe PC/UDL. Il doit correspondre au mot de passe saisi dans la centrale. La procédure pour modifier ce mot de passe est décrite à la section 4.1 « Programmation des centrales lorsque le transmetteur est raccordé au bus clavier ou au bus série »*.*

### Transmission vers le centre de télésurveillance (CMS reporting)

Les événements peuvent être envoyés par plusieurs canaux de communication. Les canaux de communication principal et parallèle peuvent fonctionner simultanément : le transmetteur peut ainsi envoyer les événements à deux récepteurs en même temps. Des canaux de secours peuvent être attribués aux canaux principal et parallèle ; ils sont utilisés lorsque la liaison par le canal principal ou parallèle est interrompue.

La communication est chiffrée et protégée par mot de passe. Avec les protocoles TRK, un récepteur TRIKDIS est nécessaire pour recevoir les informations d’événements et les transmettre aux logiciels de télésurveillance (DC-09 et TL150 sont destinés aux récepteurs universels et SUR-GARD, voir **Protocol** ci-dessous) :

- **Pour une connexion par IP** : récepteur logiciel IPcom Windows/Linux, récepteur matériel IP/SMS RL14 ou récepteur multicanal RM14.

#### Canaux de réception

=== "Protegus app"

    Dans l’application Protegus : **Paramètres avancés → Transmission vers la télésurveillance → CMS settings** (Advanced settings → Reporting to CMS → CMS settings), puis **Canal principal** (Primary channel), **Canal de secours** (Backup channel) ou **Canal parallèle** (Parallel channel) (**Parallel primary channel**, **Parallel backup channel**). Activez **Activé** (Enabled) pour afficher les paramètres du canal.

    ![Application Protegus, Reporting to CMS, CMS settings : Primary channel, Backup channel, Parallel channel et Reporting mode.](./protegus-app/get-reporting-cms-phone.webp){ .trik-mob-img }

    <span class="trik-mob-pair">
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Application Protegus, Primary channel sur un GET de version matérielle x1x1 : Enabled activé, Primary Account no. 561234, Communication type IP, Domain or IP receiver.example.com, Port 55555, TCP or UDP TCP/IP ; Protocol TRK8 avec TRK encryption key (masquée)." src="./protegus-app/get-reporting-cms-primary-x1x1-phone.webp" /><span class="trik-mob-pair__caption">Version matérielle x1x1</span></span>
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Application Protegus, Primary channel sur un GET de version matérielle x1x0 : Enabled activé, Communication type IP, Domain or IP receiver.example.com, Port 55555, TCP or UDP TCP/IP ; Protocol TRK8 avec TRK encryption key (masquée)." src="./protegus-app/get-reporting-cms-primary-x1x0-phone.webp" /><span class="trik-mob-pair__caption">Version matérielle x1x0</span></span>
    </span>

=== "TrikdisConfig"

    Dans TrikdisConfig, ouvrez la fenêtre **CMS reporting**, onglet **CMS settings**.

    <img alt="Fenêtre « CMS reporting » de TrikdisConfig, onglet CMS settings. Primary channel : Communication type Disable (Protocol et Domain/IP vides) ; Primary channel Backup : Disable. Parallel channel : Communication type IP, Protocol TRK8, Encryption key 0123456789ABCDEF, TCP or UDP TCP ; Parallel channel Backup : IP, Protocol TRK8, Encryption key 0123456789ABCDEF, TCP or UDP TCP." src="./image49.webp" style="width:7.086614173228346in;height:3.3976377952755907in" />

**Groupe de paramètres Primary channel**

- **Communication type** (application : **Type de communication**) : sélectionnez le mode de communication avec le récepteur du centre de télésurveillance (**IP**).

- **Protocol** (application : **Protocole**) : sélectionnez le codage dans lequel les événements doivent être envoyés : **TRK8** (vers les récepteurs TRIKDIS), **DC-09_2007** ou **DC-09_2012** (vers les récepteurs universels), **TL150** (vers les récepteurs SUR-GARD).

- **Encryption key** (application : **TRK encryption key** ; pour les protocoles DC-09, **Activer la clé de chiffrement** et **Clé de chiffrement DC-09**, avec **HEX** pour une clé en hexadécimal) : clé de chiffrement des messages. La clé écrite dans le transmetteur doit correspondre à celle du récepteur. Dans l’application Protegus, la clé TRK compte jusqu’à 6 caractères et la clé DC-09 jusqu’à 16 (32 en HEX).

- **Domain or IP** (application : **Domaine ou IP**) : saisissez le domaine ou l’adresse IP du récepteur.

- **Port** : saisissez le numéro de port réseau du récepteur.

- **TCP or UDP** (application : **TCP ou UDP**) : sélectionnez le protocole (TCP ou UDP) dans lequel les événements doivent être envoyés.

**Groupe de paramètres Primary channel Backup**

Activez le mode canal de secours pour envoyer les événements par le canal de secours si la liaison par le canal principal est perdue. Les paramètres du canal de secours sont les mêmes que ceux décrits ci-dessus.

**Groupe de paramètres Parallel channel**

Les événements sont transmis par ce canal en parallèle du canal principal. Lorsque le second canal est activé, les événements peuvent être envoyés simultanément à deux récepteurs (par exemple un centre de télésurveillance local et un centre centralisé). Les paramètres du canal parallèle sont les mêmes que ceux décrits ci-dessus.

#### Test, ping et mode de transmission

=== "Protegus app"

    Dans l’application Protegus : **Paramètres avancés → Transmission vers la télésurveillance → Paramètres** (Advanced settings → Reporting to CMS → Settings) (test, ping, temporisations du canal de secours, numéros de récepteur et de ligne) et **Transmission vers la télésurveillance → CMS settings → Mode de rapport** (Reporting to CMS → CMS settings → Reporting mode) (ordre des connexions).

    <span class="trik-mob-pair">
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Application Protegus, Reporting to CMS, Settings sur un GET de version matérielle x1x1 : Enable test activé, Test period 24 h 0 min, Enable ping activé, IP ping period 3 min 0 s, Backup reporting after 3 attempts, Return from Backup after 1 min 0 s, Device account No. 0123456789, Receiver No. 01, Line No. 1." src="./protegus-app/get-reporting-settings-x1x1-phone.webp" /><span class="trik-mob-pair__caption">Version matérielle x1x1</span></span>
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Application Protegus, Reporting to CMS, Settings sur un GET de version matérielle x1x0 : Enable test activé, Test period 24 h 0 min, Enable ping activé, IP ping period 3 min 0 s, Backup reporting after 3 attempts, Return from Backup after 1 min 0 s, Receiver No. 01, Line No. 1." src="./protegus-app/get-reporting-settings-x1x0-phone.webp" /><span class="trik-mob-pair__caption">Version matérielle x1x0</span></span>
    </span>

    ![Application Protegus, CMS settings, Reporting mode : Main type LAN, Backup type SIM, Backup type 2 Disabled, Communication path test 1 day(s) 0 h.](./protegus-app/get-reporting-cms-reportingmode-phone.webp){ .trik-mob-img }

    L’application a un commutateur pour chaque période : **Activer le test** (Enable test) pour **Période de test** (Test period) et **Activer le ping** (Enable ping) pour **Période de ping IP** (IP ping period). Pour activer **Test du chemin de communication** (Communication path test), touchez ce réglage, puis activez **Activé** (Enabled). Dans **Mode de rapport**, les types de connexion s’appellent **LAN**, **SIM** (SIM1) et **SIM2**.

=== "TrikdisConfig"

    Dans TrikdisConfig, ouvrez la fenêtre **CMS reporting**, onglet **Settings**.

    <img alt="Fenêtre « CMS reporting » de TrikdisConfig, onglet Settings. Groupe Settings : Test period 24 h 0 min, IP ping period 0 min 30 s, Backup reporting after 2 fails, Return from Backup after 1 min 30 s, Line No. 1, Receiver No. 1. Groupe Reporting mode : Main type LAN, Backup type SIM1, Backup type 2 Disable, Communication path test Disabled." src="./image50.webp" style="width:7.086614173228346in;height:2.562992125984252in" />

**Groupe de paramètres Settings**

- **Test period** (application : **Période de test**) : période de l’événement TEST qui sert à tester la liaison. Les événements de test sont envoyés sous forme de messages Contact ID et transmis au logiciel de télésurveillance.

- **IP ping period** (application : **Période de ping IP**) : période d’envoi des signaux PING internes (heartbeat). Ces messages ne sont envoyés que par le canal IP. Le récepteur ne transmet pas les messages PING au logiciel de télésurveillance, pour éviter de le surcharger. Une notification n’est envoyée au logiciel de télésurveillance que si le récepteur ne reçoit pas les messages PING de l’appareil dans le délai défini.

  Par défaut, la notification *Connexion perdue* est transmise au logiciel de télésurveillance si le récepteur ne reçoit pas de message PING pendant une durée trois fois supérieure à celle définie dans l’appareil. Par exemple, si la période PING est réglée sur 3 minutes, le récepteur transmet la notification *Connexion perdue* s’il ne reçoit pas de message PING dans un délai de 9 minutes.

  Les messages PING maintiennent la session de communication active entre l’appareil et le récepteur. Une session active est nécessaire pour la connexion à distance, la commande et la configuration de l’appareil. Nous recommandons de régler la période PING sur 5 minutes au maximum.

- **Backup reporting after** (application : **Bascule vers la transmission de secours après**) : nombre de tentatives d’envoi infructueuses par le canal **Primary**. Si l’appareil échoue ce nombre de fois, il se connecte pour transmettre les messages par le canal **Backup**.

- **Return from backup after** (application : **Retour depuis la transmission de secours après**) : délai après lequel le transmetteur GET tente de se reconnecter et de transmettre les messages par le canal principal.

- **Line No.** (application : **N° de ligne**) : saisissez le numéro de ligne du récepteur.

- **Receiver No.** (application : **No. de receveur**) : saisissez le numéro du récepteur.

**Groupe de paramètres Reporting mode**

Ce groupe définit comment le transmetteur communique avec les canaux du centre de télésurveillance et avec Protegus2. Les types de connexion sont indiqués dans l’ordre. Si le transmetteur n’arrive pas à se connecter avec le type **Main type**, il bascule sur **Backup type**, et ainsi de suite. Si le type de connexion de secours a réussi à transmettre le message au centre de télésurveillance, le retour au type de connexion principal est tenté après l’intervalle de temps défini.

- **Main type** (application : **Type principal**) : sélectionnez un type de connexion (LAN, SIM1, SIM2) avec le récepteur du centre de télésurveillance et Protegus2.

- **Backup type** (application : **Type de secours**) : sélectionnez un type de connexion (LAN, SIM1, SIM2) avec le récepteur du centre de télésurveillance et Protegus2.

- **Backup type 2** : sélectionnez un type de connexion (LAN, SIM1, SIM2) avec le récepteur du centre de télésurveillance et Protegus2.

- **Communication path test** (application : **Test du chemin de communication**) : indiquez la période pendant laquelle les types de connexion sélectionnés doivent être testés (LAN, SIM1, SIM2).

<span id="_Ref526770803"></span>

### Rapports utilisateurs

Le service Protegus2 permet aux utilisateurs de surveiller et de commander le transmetteur à distance. Pour en savoir plus sur le service Protegus2, consultez [web.protegus.app](https://web.protegus.app).

=== "Protegus app"

    Dans l’application Protegus : **Paramètres avancés → Rapports utilisateurs → Cloud** (Advanced settings → User reporting → Cloud).

    ![Application Protegus, User reporting, Cloud : Enabled activé, Parallel reporting désactivé, Cloud access code (masqué).](./protegus-app/get-userreporting-cloud-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    Dans TrikdisConfig, ouvrez la fenêtre **User reporting**, onglet **PROTEGUS cloud**.

    <img alt="Fenêtre « User reporting » de TrikdisConfig, onglet PROTEGUS Cloud : Enable connection coché, PROTEGUS Cloud access Code 123456, Parallel reporting décoché." src="./image51.webp" style="width:7.086614173228346in;height:1.9448818897637796in" />

**Groupe de paramètres Protegus Cloud**

- **Enable connection** (application : **Activé**) : active le service Protegus2 ; le transmetteur GET peut alors échanger des données avec l’application Protegus2 et être configuré à distance avec ***TrikdisConfig*.**

- **Protegus Cloud access Code** (application : **Code d’accès cloud**) : code à 6 chiffres pour la connexion à l’application Protegus2 (par défaut : 123456).

- **Parallel reporting** (affiché dans l’application lorsque le firmware le prend en charge) : autorise l’envoi parallèle des rapports par le *canal principal* et vers Protegus2. Les rapports ne sont envoyés à Protegus2 et aux utilisateurs qu’après avoir été envoyés à la société de télésurveillance.

### Paramètres réseau

#### LAN

**Ces paramètres sont à définir si le transmetteur est raccordé à un réseau LAN.**

=== "Protegus app"

    Dans l’application Protegus : **Paramètres avancés → Paramètres réseau → LAN** (Advanced settings → Network settings → LAN). **IP statique** (Static IP), **Masque de sous-réseau** (Subnet mask), **Passerelle par défaut** (Default gateway), **DNS1** et **DNS2** ne peuvent être modifiés que lorsque **Utiliser le DHCP** (Use DHCP) est désactivé.

    ![Application Protegus, Network settings, LAN (écran Ethernet) : Use DHCP activé ; Static IP 192.168.1.100, Subnet mask 255.255.255.0, Default gateway 192.168.1.1, DNS1 8.8.8.8 et DNS2 8.8.4.4 grisés.](./protegus-app/get-network-lan-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    Dans TrikdisConfig, ouvrez la fenêtre **Network settings**, onglet **LAN**.

    <img alt="Fenêtre « Network settings » de TrikdisConfig, onglet LAN, paramètres Ethernet : Use DHCP coché, Static IP 0.0.0.0, Subnet mask 255.255.255.0, Default gateway 0.0.0.0, DNS 1 8.8.8.8, DNS 2 8.8.4.4." src="./image52.webp" style="width:7.086614173228346in;height:2.3188976377952755in" />

**Groupe de paramètres Ethernet settings**

- **Use DHCP** : cochez la case pour que le transmetteur s’enregistre automatiquement sur le réseau. Si l’enregistrement automatique échoue, vous devrez saisir les paramètres manuellement :
- **Static IP** (application : **IP statique**) : adresse IP statique, lorsque le mode d’enregistrement manuel est défini.

- **Subnet mask** (application : **Masque de sous-réseau**) : masque de sous-réseau, lorsque le mode d’enregistrement manuel est défini.

- **Default gateway** (application : **Passerelle par défaut**) : adresse de la passerelle, lorsque le mode d’enregistrement manuel est défini.
- **DNS1, DNS2** : (Domain Name System) désigne le serveur qui fournit l’adresse IP d’un domaine. Utilisé lorsqu’un domaine (et non une adresse IP) est saisi dans le champ **Domain or IP** du canal de communication. Le serveur DNS de Google est défini par défaut. **Quels que soient les réglages IP, vérifiez que les adresses DNS correspondent à celles prises en charge par votre fournisseur d’accès.**

#### SIM1 et SIM2

**Ces paramètres sont à définir pour chaque carte SIM insérée dans le transmetteur.** Les logements SIM1 et SIM2 ont les mêmes paramètres.

!!! warning "Important"
    1. Vérifiez que la carte SIM est activée et fonctionne avant de l’utiliser.
    2. Vérifiez que le service de données mobiles est activé.

=== "Protegus app"

    Dans l’application Protegus : **Paramètres avancés → Paramètres réseau → SIM** (Advanced settings → Network settings → SIM) (SIM1) ou **SIM2**.

    ![Application Protegus, Network settings, SIM (écran de la carte SIM) : SIM card PIN, APN internet, Login, Password, SIM ICCID, DNS1, DNS2, et Forbid connection when roaming detected désactivé.](./protegus-app/get-network-sim-phone.webp){ .trik-mob-img }

    L’application Protegus n’affiche pas **Preferred operator** pour le GET ; cet écran comporte à la place un commutateur **Interdire la connection quand le roaming est détecté** (Forbid connection when roaming detected). Sur la révision matérielle M15 avec le firmware 1.17 ou supérieur, l’écran **SIM** comporte aussi **Génération** (Generation) et **Bandes** (Bands), qui limitent la technologie de réseau mobile et les bandes de fréquences utilisées par le transmetteur.

=== "TrikdisConfig"

    Dans TrikdisConfig, ouvrez la fenêtre **Network settings**, onglet **SIM1** ou **SIM2**.

    <img alt="Fenêtre « Network settings » de TrikdisConfig, onglet SIM1, groupe SIM card : SIM card PIN 1111, APN internet ; Login, Password, SIM ICCID, DNS 1, DNS 2 et Preferred operator laissés vides." src="./image53.webp" style="width:7.086614173228346in;height:2.877952755905512in" />

    <img alt="Fenêtre « Network settings » de TrikdisConfig, onglet SIM2, groupe SIM card : SIM card PIN 1111, APN internet ; Login, Password, SIM ICCID, DNS 1, DNS 2 et Preferred operator laissés vides." src="./image54.webp" style="width:7.086614173228346in;height:2.874015748031496in" />

**Groupe de paramètres SIM card**

- **SIM card PIN** (application : **PIN de la carte SIM**) : saisissez le code PIN de la carte SIM. Ce code peut être désactivé en insérant la carte SIM dans un téléphone mobile et en désactivant la demande. Si vous avez désactivé la demande de code PIN, laissez la valeur par défaut dans ce champ.

- **APN** : saisissez l’APN (Access Point Name). Il est nécessaire pour connecter le transmetteur à Internet. L’APN se trouve sur le site de l’opérateur de la carte SIM (« internet » est universel et fonctionne sur les réseaux de nombreux opérateurs).

- **Login, Password** (application : **Identifiant**, **Mot de passe**) : si nécessaire, saisissez le nom d’utilisateur (identifiant) et le mot de passe de connexion à Internet.

- **SIM ICCID** : saisissez le numéro ICCID de la carte SIM si vous voulez que le transmetteur ne fonctionne qu’avec cette carte SIM.

- **DNS1, DNS2** : (Domain Name System) désigne le serveur qui fournit l’adresse IP d’un domaine. Utilisé lorsqu’un domaine (et non une adresse IP) est saisi dans le champ Domain or IP du canal de communication. Le serveur DNS de Google est défini par défaut. **Quels que soient les réglages IP, vérifiez que les adresses DNS correspondent à celles prises en charge par votre fournisseur d’accès.**
- **Preferred operator** : après la saisie du code de l’opérateur de réseau mobile, le transmetteur ne se connecte qu’au réseau de l’opérateur sélectionné. Le code de l’opérateur mobile se compose des codes MCC et MNC. *Uniquement dans TrikdisConfig.*

### IN/OUT

Le transmetteur a 2 bornes universelles (entrée/sortie). Le tableau permet de définir le mode de fonctionnement de la borne (Disabled, IN, OUT). Pour une entrée, il faut préciser le type de circuit raccordé : NF, NO, NO/RFL, NF/RFL, NO/DRFL, NF/DRFL.

Des détecteurs supplémentaires peuvent être raccordés aux entrées du transmetteur. Lorsque le détecteur se déclenche, le transmetteur envoie un message d’événement. Un code Contact ID (SIA) est attribué à l’entrée ; il est envoyé au centre de télésurveillance et à Protegus2.

=== "Protegus app"

    Dans l’application Protegus : **Paramètres avancés → IN/OUT** (Advanced settings → IN/OUT), puis sélectionnez la borne **1** ou **2**. Définissez la **Fonction** (Function) (**Désactivé**, **IN**, **OUT**) et, pour une entrée, le **Type**. Les sections **Alarme** (Alarm) et **Autoprotection** (Tamper) contiennent les messages d’événement et de rétablissement envoyés lorsque l’entrée est déclenchée.

    ![Application Protegus, IN/OUT, borne 1 : Function IN, Type NO ; événement Alarm : Enabled activé, Classificator Event, CID code 130, Sia code BA, Partition number 99, Zone number 001.](./protegus-app/get-inout-terminal-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    Dans TrikdisConfig, ouvrez la fenêtre **IN/OUT**.

    <img alt="Fenêtre « IN/OUT » de TrikdisConfig. Tableau des bornes : Terminal 1 Function IN Type NO, Terminal 2 Function OUT. Tableau des événements : IN1_ALARM activé, Event CID 130 SIA BA Part 99 Zone 001, Restore CID 130 SIA BH Part 99 Zone 001 ; IN1_TAMPER activé, Event CID 144 SIA TA Part 99 Zone 001, Restore CID 144 SIA TR Part 99 Zone 001." src="./image55.webp" style="width:7.086614173228346in;height:2.4488188976377954in" />

- **Enable** (application : **Activé**) : champs d’événement cochés pour lesquels des messages seront envoyés au centre de télésurveillance et à Protegus2.

- **E/R** (application : **Classificateur**) : choisissez le type d’événement envoyé lorsque l’entrée est déclenchée : **Event** ou **Restore**.

- **CID** (application : **Code CID**) : saisissez le code d’événement ou laissez la valeur par défaut. Le code d’événement saisi est envoyé à Protegus2 et au centre de télésurveillance.

- **SIA** (application : **Sia code**) : saisissez le code d’événement ou laissez la valeur par défaut. Le code d’événement saisi est envoyé à Protegus2 et au centre de télésurveillance.

- **Part.** (application : **Numéro de partition**) : saisissez le numéro de partition envoyé lors d’un événement interne et lors du rétablissement du système.

- **Zone** (application : **Numéro de zone**) : saisissez le numéro de zone envoyé lors d’un événement interne et lors du rétablissement du système.

### Récapitulatif des événements

Vous pouvez ici activer, désactiver et modifier les messages internes envoyés par votre appareil. Désactiver un message interne ici empêche son envoi, quels que soient les autres paramètres.

=== "Protegus app"

    Dans l’application Protegus : **Paramètres avancés → Événements du système** (Advanced settings → System events). Les événements sont listés sous **Événement** (Event) et **Rétablissement** (Restore) ; sélectionnez-en un pour le modifier.

    ![Application Protegus, System events. Liste Event, tous activés : COMMUNICATION E350, LAN_FAILURE E358, POWER E302, REMOTE_FINISHED E412, REMOTE_STARTED E411, SIM1_FAILURE E358, SIM2_FAILURE E358, TEST E602. Liste Restore : COMMUNICATION R350, LAN_FAILURE R358, POWER R302, SIM1_FAILURE R358, SIM2_FAILURE R358.](./protegus-app/get-events-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    Dans TrikdisConfig, ouvrez la fenêtre **Event summary**.

    <img alt="Fenêtre « Event summary » de TrikdisConfig listant les codes Contact ID/SIA par défaut des événements et des rétablissements (partition 99) : COMMUNICATION événement 350 YC / rétablissement 350 YK, zone 999 ; LAN_FAILURE événement 358 YC / rétablissement 358 YK, zone 903 ; POWER événement 302 YT / rétablissement 302 YR, zone 999 ; REMOTE_FINISHED événement 412 RS, zone 999, sans rétablissement ; REMOTE_STARTED événement 411 RB, zone 999, sans rétablissement ; SIM1_FAILURE événement 358 YC / rétablissement 358 YK, zone 901 ; SIM2_FAILURE événement 358 YC / rétablissement 358 YK, zone 905 ; TEST événement 602 RP, zone 999, sans rétablissement." src="./image56.webp" style="width:7.086614173228346in;height:2.1338582677165356in" />

- **COMMUNICATION** : message d’erreur de liaison entre la centrale et le transmetteur.

- **LAN_FAILURE** : message de défaut de communication LAN.

- **POWER** : message de tension d’alimentation faible.

- **REMOTE_FINISHED** : message de fin de la connexion de configuration à distance avec TrikdisConfig.

- **REMOTE_STARTED** : message de connexion à distance pour configurer le GET avec TrikdisConfig.

- **SIM1_FAILURE** : message de défaut de communication mobile.

- **SIM2_FAILURE** : message de défaut de communication mobile.

- **TEST** : message de test cyclique.

!!! note
    Pour activer les messages TEST cycliques et régler leur période, voir **Test period** dans [Test, ping et mode de transmission](#642-test-ping-et-mode-de-transmission).
- **Enable** (application : **Activé**) : lorsque la case est cochée, l’envoi des messages est activé.

Vous pouvez modifier le code Contact ID (SIA) de chaque événement, ainsi que le numéro de zone et de partition.

### Rétablissement des paramètres d’usine

L’application Protegus ne permet pas de rétablir les paramètres d’usine. Utilisez TrikdisConfig ou le bouton RESET.

Pour rétablir les paramètres d’usine du transmetteur, cliquez sur le bouton **Restore** dans la fenêtre de TrikdisConfig.

<img alt="Fenêtre de TrikdisConfig avec le bouton Restore en surbrillance dans le groupe Default settings, utilisé pour rétablir les paramètres d'usine." src="./image57.webp" style="width:7.086614173228346in;height:0.9645669291338582in" />

Autre méthode pour rétablir les paramètres d’usine.

Le transmetteur est sous tension. Maintenez enfoncé le bouton « RESET » sur la carte électronique du transmetteur. Maintenez le bouton « RESET » enfoncé pendant 10 secondes, jusqu’à ce que les voyants (« NETWORK », « POWER », « TROUBLE ») s’éteignent et que le voyant « POWER » s’allume. Relâchez le bouton « RESET ». Les paramètres d’usine du transmetteur sont rétablis.

## Configuration à distance 

!!! warning "Important"
    La configuration à distance ne fonctionne que si :

    1.  la carte SIM insérée est activée et son code PIN est saisi ou désactivé ;

    2.  ou si un câble LAN est raccordé ;

    3.  « Protegus cloud » est activé. La procédure d’activation du cloud est
        décrite à la section 6.5 « Fenêtre User reporting » ;

    4.  l’alimentation est raccordée (le voyant « POWER » est vert) ;

    5.  le transmetteur est enregistré sur le réseau mobile (le voyant « NETWORK LTE » est vert
        et clignote en jaune).
1.  Lancez le logiciel de configuration TrikdisConfig.

2.  Dans la section **Remote access**, saisissez le numéro **IMEI/Unique ID** du transmetteur. Ce numéro figure sur l’appareil et sur l’étiquette de l’emballage.

<img alt="Fenêtre principale de TrikdisConfig, onglet Open (F8) actif. Groupe USB configuration avec une liste Configuration program et le bouton OK. En dessous, le groupe Remote access avec le champ Unique ID et le bouton Configure, tous deux en surbrillance, à côté d'un champ System Name et d'un bouton Control." src="./image58.webp" style="width:7.086614173228346in;height:2.8346456692913384in" />

3. (Facultatif) dans le champ **System name**, saisissez le nom voulu pour le transmetteur correspondant à cet Unique ID.

2.  Appuyez sur **Configure**.

3.  Dans la nouvelle fenêtre, cliquez sur **Read [F4]**. Si le code est demandé, saisissez le code administrateur ou installateur*.* Pour enregistrer le mot de passe, cochez **Remember password**.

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

3.  Sélectionnez la branche de menu **Firmware**.

<img alt="Fenêtre « Firmware » de TrikdisConfig avec un champ Open et un bouton Open firmware pour sélectionner un fichier de firmware, un bouton Update (F12) et une barre de progression à 0 %." src="./image59.webp" style="width:7.086614173228346in;height:2.543307086614173in" />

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
