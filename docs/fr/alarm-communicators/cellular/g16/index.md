# Transmetteur cellulaire G16

<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 200px)); justify-content: center; align-items: end; gap: 1.5rem; margin: 1rem 0;">
  <figure style="margin: 0;">
    <img src="./image1.webp" alt="Transmetteur cellulaire G16 (2G)" style="width: 100%; height: auto;" />
    <figcaption style="font-size: 0.9em; text-align: center; margin-top: 0.5rem;">2G</figcaption>
  </figure>
  <figure style="margin: 0;">
    <img src="./image2.webp" alt="Transmetteur cellulaire G16 (3G/4G)" style="width: 100%; height: auto;" />
    <figcaption style="font-size: 0.9em; text-align: center; margin-top: 0.5rem;">3G, 4G</figcaption>
  </figure>
</div>

## Description 

Le transmetteur cellulaire G16 se raccorde directement aux centrales d’alarme DSC, Paradox, UTC Interlogix (CADDX), Innerrange, Texecom, Honeywell, Crow et Pyronix prises en charge.

Le transmetteur envoie au centre de télésurveillance les informations complètes sur les événements.

Le transmetteur fonctionne aussi avec l’application Protegus2. Avec Protegus2, les utilisateurs commandent leur système d’alarme à distance et reçoivent des notifications sur les événements du système de sécurité. L’application Protegus2 fonctionne avec toutes les centrales d’alarme, quel qu’en soit le fabricant, prises en charge par le transmetteur G16. Le transmetteur peut envoyer les notifications d’événements au centre de télésurveillance et fonctionner avec Protegus2 en même temps.

Le transmetteur G16 se raccorde directement aux centrales DSC®, Paradox®, UTC Interlogix® (CADDX), Innerrange®, Texecom®, Honeywell®, Crow® et Pyronix®. Pour les centrales d’autres fabricants, utilisez le transmetteur G16T.

### Caractéristiques

Envoie les événements au récepteur du centre de télésurveillance :

- Envoie les événements aux récepteurs logiciels ou matériels TRIKDIS, qui fonctionnent avec tout logiciel de télésurveillance.

- Peut envoyer les messages d’événements aux récepteurs SIA DC-09.

- Peut envoyer les messages d’événements aux récepteurs SUR-GARD. L’annexe contient un tableau de conversion des codes Contact ID en codes SIA.

- Surveille la liaison en envoyant une requête PING au récepteur IP toutes les 30 secondes (ou selon la période définie par l’utilisateur).

- Canal de secours, utilisé en cas de perte de la liaison avec le canal principal.

- Les événements peuvent être transmis au centre de télésurveillance par SMS. Le SMS est envoyé même si la connexion de données ne fonctionne plus sur le réseau de l’opérateur mobile.

- Avec les canaux de communication parallèles, les événements peuvent être envoyés à deux récepteurs en même temps.

- Lorsque le service *Protegus* est activé, les événements sont d’abord remis au centre de télésurveillance, puis seulement envoyés aux utilisateurs de l’application.

**Fonctionne avec l’application Protegus2 :**

- Notifications « *push* » et sonneries spéciales pour signaler les événements.

- Armement/désarmement à distance du système.

- Commande à distance des appareils raccordés (éclairage, portails, ventilation, chauffage, arrosage, etc.).

- Droits différents pour l’administrateur, l’installateur et l’utilisateur.

- Les utilisateurs peuvent aussi être avertis des événements par SMS et par appels téléphoniques.

**Avertit les utilisateurs :**

- Les utilisateurs peuvent être avertis des événements non seulement par l’application Protegus2, mais aussi par SMS et par appel.

**Sorties et entrées commandables :**

- 3 bornes d’entrée/sortie doubles, configurables en entrée (IN) ou en sortie commandable (OUT).

- Sorties commandées par l’application Protegus2 et par SMS.

- Entrées et sorties commandables supplémentaires avec des modules d’extension iO-8. **(uniquement pour les transmetteurs 3G/4G)**.

**Configuration rapide :**

- Les paramètres peuvent être enregistrés dans un fichier et écrits rapidement dans d’autres transmetteurs.

- Deux niveaux d’accès pour configurer l’appareil : administrateur du centre de télésurveillance et installateur.

- Configuration et mises à jour du firmware à distance.

### Liste des centrales compatibles

| Fabricant | Modèle |
|--------------|-------|
| DSC® | <u>PC585</u>, <u>PC1404</u>, <u>PC1565</u>, <u>PC1616</u>, <u>PC1832</u>, <u>PC1864</u>, PC5015, PC5020 |
| PARADOX® | <u>SPECTRA SP4000</u>, <u>SP5500</u>, <u>SP6000</u>, <u>SP7000</u>, <u>SP65</u>, <u>SP5500+</u>, <u>SP6000+</u>, <u>SP7000+</u> |
| PARADOX® | <u>MAGELLAN MG5000</u>, <u>MG5050</u>, MG5050E, <u>MG5050+</u> |
| PARADOX® | <u>DIGIPLEX EVO192</u>, <u>EVOHD</u>, NE96, EVO48, EVO96 |
| PARADOX® | SPECTRA 1727, 1728, 1738 |
| PARADOX® | ESPRIT E55, 728ULT, 738ULT |
| UTC Interlogix® | <u>NetworX (Caddx) NX-4v2</u>, <u>NX-6v2</u>, <u>NX-8v2</u>, <u>NX-8e</u> |
| Texecom® | Premier 412, 816, 832, 832+ /​ <u>Premier 24</u>, <u>48</u>, <u>88</u>, <u>168</u> /​ <u>Premier Elite 12</u>, <u>24</u>, <u>48</u>, <u>64</u>, <u>88</u>, <u>168</u> |
| Pyronix® | MATRIX 424, MATRIX 832, MATRIX 832+, MATRIX 6, MATRIX 816 |
| Innerrange® | Inception, Integriti |
| Honeywell® | <u>Ademco Vista-15</u>, <u>Ademco Vista-20</u>, <u>Ademco Vista-48</u> |
| Crow® | Runner 4/​8, Runner 8/​16 |

**<u>Souligné</u>** : centrales commandées directement par le G16. Le firmware des centrales PARADOX commandées directement doit être V.4 ou supérieur.

\*Raccordez les centrales d’autres fabricants au transmetteur G16T.

### Modèles de transmetteur 

Ce manuel concerne les transmetteurs 2G/3G/4G.

### Caractéristiques techniques

| Paramètre | Description |
|-----------|-------------|
| Bornes à double fonction [IN/​OUT] | 3, configurables en entrées de type NF ; NO ; NF/​RFL ; NO/​RFL ; NF/​DRFL ; NO/​DRFL (2,2 kΩ) ou en sorties de type collecteur ouvert (OC), courant jusqu’à 0,15 A, 30 V DC max. Extensible avec des modules d’extension iO-8 (uniquement pour les transmetteurs 3G/​4G) |
| LTE FDD | B1/​B2/​B3/​B4/​B5/​B7/​B8/​B12/​B13/​B18/​B19/​B20/​B25/​B26/​B28 |
| LTE TDD | B38/​B39/​B40/​B41 |
| UMTS | B1/​B2/​B4/​B5/​B6/​B8/​B19 |
| GSM | 850/​900/​1800/​1900 MHz |
| Tension d’alimentation | 10-18 V DC |
| Consommation | 60-100 mA (en veille) /​ Jusqu’à 500 mA (pendant l’envoi de données) |
| Protocoles de transmission | TRK, DC-09_2007, DC-09_2012, TL150 |
| Chiffrement des messages | AES 128 |
| Modification des paramètres | Avec le logiciel TrikdisConfig, à distance ou en local par le port USB Mini-B /​ À distance par SMS |
| Conditions d’utilisation | Température de -10 °C à 50 °C, humidité relative jusqu’à 80 % à +20 °C |
| Dimensions du transmetteur | 92 x 62 x 26 mm |
| Poids | 80 g |

### Éléments du transmetteur 

**Transmetteur cellulaire G16 (2G)**

<img alt="Éléments du transmetteur G16 (2G) avec repères numérotés. À gauche, le boîtier fermé : 1 connecteur SMA de l’antenne cellulaire, 2 voyants, 3 encoche d’ouverture du boîtier (face avant). À droite, le boîtier ouvert avec la carte électronique : 4 bornier pour les raccordements externes, 5 port USB Mini-B pour la programmation du transmetteur, 6 logement de la carte SIM." src="./image5.webp" style="width:4.7933431758530185in;height:3.19000656167979in" />

**Transmetteur cellulaire G16 (3G/4G)**

<img alt="Éléments du transmetteur G16 (3G/4G) avec repères numérotés. À gauche, le boîtier fermé : 1 connecteur SMA de l’antenne cellulaire, 2 voyants, 3 encoche d’ouverture du boîtier (face avant). À droite, le boîtier ouvert avec la carte électronique : 4 bornier pour les raccordements externes, 5 port USB Mini-B pour la programmation du transmetteur, 6 logement de la carte SIM." src="./image6.webp" style="width:4.44334208223972in;height:3.11000656167979in" />

1.  Connecteur SMA de l’antenne cellulaire

2.  Voyants

3.  Encoche d’ouverture du boîtier (face avant)

4.  Bornier pour les raccordements externes

5.  Port USB Mini-B pour la programmation du transmetteur

6.  Logement de la carte SIM

### Fonction des bornes 

| Borne | Description |
|----------|-------------|
| +DC | Alimentation +10 V/​+18 V |
| -DC | Alimentation 0 V |
| CLK | Bornes du bus série pour le raccordement direct à la centrale |
| I/​O 1 | 1re borne d’entrée/sortie (réglage par défaut : OFF) |
| I/​O 2 | 2e borne d’entrée/sortie (réglage par défaut : IN, circuit NO) |
| I/​O 3 | 3e borne d’entrée/sortie (réglage par défaut : OUT) |
| COM | Borne commune (négatif) |
| A 485 | Contact A du bus RS485 (uniquement pour les transmetteurs 3G/​4G) |
| B 485 | Contact B du bus RS485 (uniquement pour les transmetteurs 3G/​4G) |

### Signalisation par voyants 

| Voyant | État du voyant | Description |
|-----------|--------------|-------------|
| NETWORK | Éteint | Pas de connexion au réseau mobile |
| NETWORK | Jaune clignotant | Connexion au réseau mobile en cours |
| NETWORK | Vert fixe avec clignotements jaunes | Le transmetteur est connecté au réseau mobile. / Un niveau de signal cellulaire suffisant correspond au niveau 5 en 2G (cinq clignotements jaunes) et au niveau 3 en 3G/4G (trois clignotements jaunes) |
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
| TROUBLE | 5 clignotements rouges | Problème d’enregistrement sur le réseau de données mobiles (GPRS/UMTS) |
| TROUBLE | 6 clignotements rouges | Pas de connexion avec le récepteur |
| TROUBLE | 7 clignotements rouges | Liaison perdue avec la centrale |
| TROUBLE | Rouge clignotant | (Mode configuration) Défaut de mémoire |
| TROUBLE | Rouge fixe | (Mode configuration) Le firmware est corrompu |
| BAND / (uniquement pour les transmetteurs 3G/4G) | 1 clignotement vert | Aucun |
| BAND / (uniquement pour les transmetteurs 3G/4G) | 2 clignotements verts | GSM |
| BAND / (uniquement pour les transmetteurs 3G/4G) | 3 clignotements verts | GPRS |
| BAND / (uniquement pour les transmetteurs 3G/4G) | 4 clignotements verts | EDGE |
| BAND / (uniquement pour les transmetteurs 3G/4G) | 5 clignotements verts | HSDPA, HSUPA, HSPA+, WCDMA |
| BAND / (uniquement pour les transmetteurs 3G/4G) | 6 clignotements verts | LTE TDD, LTE FDD |

!!! note
    Les lignes marquées « (Mode configuration) » décrivent les voyants lorsque le transmetteur est en mode configuration. Pour vérifier le fonctionnement normal, débranchez d’abord le câble USB.

### Schéma fonctionnel d’utilisation du transmetteur G16 

<img alt="Schéma fonctionnel d’utilisation du G16 : de la centrale d’alarme au transmetteur 2G/3G/LTE. Le transmetteur envoie, par GSM, des appels et des SMS vers un téléphone équipé du logiciel Protegus ; par GPRS, vers Internet, d’où le serveur Protegus joint ce même téléphone et une liaison bidirectionnelle mène au récepteur ; et par GSM directement vers le récepteur. Le récepteur, au centre de télésurveillance de la société de télésurveillance, alimente le logiciel de télésurveillance Monas MS." src="./image7.webp" style="width:7.0875in;height:2.970138888888889in" />

!!! note
    Avant de commencer, assurez-vous de disposer des éléments suivants :
    
    1.  Câble USB (type Mini-B) pour la configuration.
    
    2.  Câble d’au moins 4 fils pour raccorder le transmetteur à la centrale.
    
    3.  Câble CRP2.4 pour le raccordement au port série de la centrale Paradox.
    
    4.  Tournevis plat de 2,5 mm.
    
    5.  Antenne cellulaire à gain suffisant si la couverture réseau est
        faible à l’endroit de l’installation.
    
    6.  Carte SIM activée (la demande de code PIN peut être désactivée).
    
    7.  Manuel d’installation de la centrale concernée.
    
    Commandez les composants nécessaires séparément auprès de votre distributeur local.
## Configuration rapide avec le logiciel *TrikdisConfig* 

1.  Téléchargez le logiciel de configuration **TrikdisConfig** sur [www.trikdis.com](http://www.trikdis.com) ([lien direct](https://drive.google.com/uc?export=download&id=1yXhcBs9oGJ6_qNTElp77_pmi1miGmpQV)) et installez-le.

2.  Ouvrez le boîtier du G16 avec un tournevis plat, comme indiqué ci-dessous :

    <img alt="Trois dessins au trait montrant comment ouvrir le boîtier du G16 avec un tournevis plat : faire levier sur la languette du capot avant, puis sur le verrou latéral, et un détail du connecteur USB Mini-B interne." src="./image8.webp" style="width:6.7204724409448815in;height:1.779527559055118in" />

3.  Raccordez le G16 à l’ordinateur avec un câble USB Mini-B.

4.  Lancez TrikdisConfig. Le logiciel reconnaît automatiquement le transmetteur raccordé et ouvre une fenêtre de configuration.

5.  Cliquez sur **Read [F4]** pour lire les paramètres du transmetteur. Si le code est demandé, saisissez dans la fenêtre qui s’affiche le code à 6 chiffres de l’administrateur ou de l’installateur.

Les paramètres à définir pour que le transmetteur commence à envoyer des événements au centre de télésurveillance et pour que le système de sécurité puisse être commandé avec l’application Protegus2 sont décrits ci-dessous.

### Paramètres de connexion à l’application Protegus2 

**Dans la fenêtre « System settings » :**

<img alt="Fenêtre System settings de TrikdisConfig, avec repères numérotés. 1 liste déroulante du modèle de centrale (Security panel model) : « 5. PARADOX SP4000, S... ». 2 case Remote Arm/Disarm, cochée. 3 champ du mot de passe de téléchargement PC de la centrale (Security panel PC download password) : 0000. Sont aussi visibles : Object ID 1111, Administrator code 123456, Installer code 654321." src="./image9.webp" style="width:7.086614173228346in;height:1.7834645669291338in" />

1.  Sélectionnez le **Panel type** (type de centrale) qui sera raccordé au transmetteur.

2.  Cochez **Remote Arm/Disarm** si vous voulez que les utilisateurs puissent commander la centrale dans l’application Protegus2 avec leur code de clavier. Ce paramètre n’apparaît que pour les centrales commandées directement.

3.  Pour la commande directe des centrales Paradox et Texecom, saisissez le **Security panel PC download password**. Il doit être identique au mot de passe saisi dans la centrale.

!!! note
    Pour que la commande directe de la centrale fonctionne, vous devez modifier
    les paramètres de la centrale. La marche à suivre est décrite au chapitre 4
    « Programmation de la centrale ». Vous y trouverez comment
    modifier le mot de passe de téléchargement PC/UDL.
**Dans la fenêtre « User reporting », onglet « PROTEGUS Cloud » :**

<img alt="Fenêtre User reporting de TrikdisConfig, onglet PROTEGUS Cloud, avec repères numérotés. 4 case Enable connection, cochée. 5 champ PROTEGUS Cloud access Code, valeur masquée." src="./image10.webp" style="width:7.086614173228346in;height:1.779527559055118in" />

4.  Cochez la case **Enable connection** pour activer la connexion à Protegus Cloud.

5.  Vous pouvez modifier le **PROTEGUS Cloud access Code** de connexion à Protegus2 si vous voulez que les utilisateurs doivent le saisir lors de l’ajout du système à l’application Protegus2 (mot de passe par défaut : 123456).

**Dans la fenêtre « SIM card » :**

<img alt="Fenêtre SIM card de TrikdisConfig, avec repères numérotés. 6 champ SIM card PIN, valeur masquée. 7 champ APN : internet." src="./image11.webp" style="width:7.086614173228346in;height:2.3346456692913384in" />

6.  Saisissez le code **SIM card PIN**.

7.  Modifiez le nom de l’**APN**. L’**APN** se trouve sur le site de l’opérateur de la carte SIM (« internet » est universel et fonctionne sur les réseaux de nombreux opérateurs).

Une fois la configuration terminée, cliquez sur le bouton **Write [F5]** et débranchez le câble USB.

!!! note
    Pour plus d’informations sur les autres paramètres du G16 dans
    TrikdisConfig, voir le chapitre
    **[6](#6-description-des-fenetres-de-trikdisconfig) « [Description des fenêtres de TrikdisConfig](#6-description-des-fenetres-de-trikdisconfig) »**.
### Paramètres de connexion au centre de télésurveillance 

**Dans la fenêtre « System settings » :**

<img alt="Fenêtre System settings de TrikdisConfig, avec repères numérotés. 1 champ Object ID : 1111. 2 liste déroulante du modèle de centrale (Security panel model) : « 5. PARADOX SP4000, S... ». Sont aussi visibles : Remote Arm/Disarm coché, Security panel PC download password 0000, Administrator code 123456, Installer code 654321." src="./image12.webp" style="width:7.086614173228346in;height:1.7834645669291338in" />

1.  Saisissez le numéro **Object ID** (numéro de compte) fourni par le centre de télésurveillance (4 caractères, 0-9, A-F. **N’utilisez pas les Object ID FFFE et FFFF**).

2.  Sélectionnez le **Security panel model** (modèle de centrale) qui sera raccordé au transmetteur.

**Dans la fenêtre « CMS reporting », réglages du « Primary channel » :**

<img alt="Fenêtre CMS reporting de TrikdisConfig, onglet CMS settings, avec repères numérotés. Primary channel : 3 Communication type IP, 4 Protocol TRK, 5 TRK encryption key (masquée), 6 Domain or IP (vide), 7 Port (vide), 8 TCP or UDP : TCP. 9 groupe Backup du Primary channel, mêmes champs (IP, TRK, clé masquée, domaine et port vides, TCP). 10 champ Backup SMS reporting number, vide. Parallel channel, Communication type : Disable." src="./image13.webp" style="width:7.086614173228346in;height:3.8464566929133857in" />

3.  **Communication type** : sélectionnez le mode de connexion **IP** (nous déconseillons le SMS comme canal principal).

4.  **Protocol** : sélectionnez le type de protocole des messages d’événements : **TRK** (vers les récepteurs TRIKDIS), **DC-09_2007** ou **DC-09_2012** (vers les récepteurs universels), **TL150** (vers les récepteurs SUR-GARD).

5.  **TRK encryption key** : saisissez la clé de chiffrement définie dans le récepteur.

6.  **Domain or IP** : saisissez le domaine ou l’adresse IP du récepteur.

7.  **Port** : saisissez le numéro de port réseau du récepteur.

8.  **TCP or UDP** : choisissez le protocole de transmission des événements (**TCP** ou **UDP**).

!!! note
    Pour une communication avec le centre de télésurveillance par **SMS**, il suffit de définir la clé de chiffrement (**Encryption key**) et le numéro de téléphone (**Phone number**). Les SMS ne peuvent être reçus que par les récepteurs TRIKDIS : récepteur IP/SMS RL14, récepteur multicanal
    RM14 et récepteur SMS GM14. / Si vous avez sélectionné le protocole
    **DC-09**, saisissez en plus les numéros d’objet, de ligne et de récepteur dans l’onglet
    **Settings** de la fenêtre **CMS reporting**.
9.  (Recommandé) Configurez les réglages **Primary channel Backup**.

10. (Recommandé) Saisissez le **Backup SMS reporting number**.

**Dans la fenêtre « SIM card » :**

<img alt="Fenêtre SIM card de TrikdisConfig, avec repères numérotés. 11 champ SIM card PIN, valeur masquée. 12 champ APN : internet. La case Forbid connection when roaming detected est cochée." src="./image14.webp" style="width:7.086614173228346in;height:2.322834645669291in" />

11. Saisissez le code **SIM card PIN**.

12. Modifiez le nom de l’**APN**. L’**APN** se trouve sur le site de l’opérateur de la carte SIM (« internet » est universel et fonctionne sur les réseaux de nombreux opérateurs).

Une fois la configuration terminée, cliquez sur **Write [F5]** et débranchez le câble USB.

!!! note
    Pour plus d’informations sur les autres paramètres du G16 dans
    TrikdisConfig, voir le chapitre
    **[6](#6-description-des-fenetres-de-trikdisconfig) « [Description des fenêtres de TrikdisConfig](#6-description-des-fenetres-de-trikdisconfig) »**.
## Installation et raccordement 

### Procédure d’installation 

1.  Retirez le capot supérieur et extrayez le bornier.

2.  Insérez la carte SIM dans son logement.

3.  Retirez la carte électronique de la partie inférieure du boîtier.

4.  Fixez la partie inférieure à un endroit adapté avec des vis.

5.  Remettez la carte électronique dans le boîtier, puis enfichez le bornier.

6.  Vissez l’antenne cellulaire.

7.  Refermez le capot supérieur.

<img alt="Dessin au trait : à gauche, la carte électronique dans le boîtier, avec un verrou entouré sur son bord gauche et une flèche vers la gauche indiquant le sens de dégagement ; à droite, le fond du boîtier vide avec deux trous de fixation à vis entourés." src="./image15.webp" style="width:3.937007874015748in;height:2.015748031496063in" />

<img alt="Dessin au trait du logement de carte SIM de la carte électronique, avec une flèche indiquant l’insertion d’une carte nano-SIM dans le logement." src="./image16.webp" style="width:2.2913385826771653in;height:0.984251968503937in" />

!!! note
    Vérifiez que la carte SIM est activée. / Vérifiez que le service Internet mobile
    (données mobiles) est activé en cas de connexion par le canal IP. / Pour éviter de saisir le code PIN dans
    TrikdisConfig, insérez la carte SIM dans votre téléphone mobile et désactivez
    la demande de code PIN.
### Schémas de raccordement du transmetteur à la centrale d’alarme 

Raccordez le transmetteur à la centrale en suivant l’un des schémas ci-dessous.

1.  **Schémas de raccordement aux centrales d’alarme :**

#### DSC

<img class="wiring-diagram" alt="Schéma de raccordement : Keybus de la centrale DSC vers le G16. RED vers +DC (+12 V), BLK vers -DC, YEL vers CLK, GRN vers DATA. Les bornes I/O 1 à 3, COM, A 485 et B 485 du G16 ne sont pas raccordées." src="./wiring-dsc.webp" width="546" height="475" />

!!! note
    Par le Keybus, le transmetteur reçoit de la centrale l’état général des zones et ne peut pas en connaître le type (incendie, intrusion, fuite d’eau, etc.). Toutes les alarmes sont transmises comme une alarme générale, Contact ID E130, et certains centres de télésurveillance traitent ces événements autrement que le type de zone réellement déclenché. Le G16 n’a pas de bornes TIP/RING. Pour transmettre les événements avec les codes Contact ID propres à la centrale (par exemple E110 pour une alarme incendie), utilisez un transmetteur qui se raccorde à la fois au Keybus et aux bornes TIP/RING de la centrale : GT, GT+ ou GET.

#### PARADOX

<img class="wiring-diagram" alt="Schéma de raccordement : port série de la centrale PARADOX vers le G16 par le câble EX-CRP2.4 (commandé séparément). R (rouge) vers +DC (+12 V), B (noir) vers -DC, Y (jaune) vers CLK, G (vert) vers DATA. Les bornes I/O 1 à 3, COM, A 485 et B 485 du G16 ne sont pas raccordées." src="./wiring-paradox.webp" width="651" height="475" />

#### CADDX

<img class="wiring-diagram" alt="Schéma de raccordement : bus clavier de la centrale CADDX vers le G16. POS vers +DC (+12 V), COM vers -DC, DATA vers DATA ; CLK n’est pas utilisée." src="./wiring-caddx.webp" width="535" height="473" />

#### TEXECOM

<img class="wiring-diagram" alt="Schéma de raccordement : port série de la centrale TEXECOM vers le G16 par le câble EX-CRP4 (commandé séparément). R (rouge) vers +DC (+12 V), B (noir) vers -DC, BL (bleu) vers CLK, W (blanc) vers DATA." src="./wiring-texecom.webp" width="662" height="482" />

#### INNERRANGE INCEPTION

<img class="wiring-diagram" alt="Schéma de raccordement : Inner Range Inception vers le G16. VOUT + (+12 V) vers +DC et VOUT 0V vers -DC ; depuis le port USB de la centrale, par le câble Inner Range 993030USB : fil noir vers la ligne 0V/-DC, fil vert vers CLK, fil blanc vers DATA." src="./wiring-innerrange-inception.webp" width="635" height="470" />

#### INNERRANGE INTEGRITI

<img class="wiring-diagram" alt="Schéma de raccordement : port 0 de l’Inner Range Integriti vers le G16 par le câble Inner Range INTG-996795. +DET (+13 V) vers +DC, GND 5 vers -DC, Rx 3 vers CLK, Tx 2 vers DATA." src="./wiring-innerrange-integriti.webp" width="565" height="456" />

#### Crow Runner 4/8, Runner 8/16

<img class="wiring-diagram" alt="Schéma de raccordement : bus clavier de la centrale Crow Runner 4/8, Runner 8/16 vers le G16. POS vers +DC (+12 V), NEG vers -DC, CLK vers CLK, DATA vers DATA." src="./wiring-crow-runner.webp" width="572" height="498" />

#### Pyronix

<img class="wiring-diagram" alt="Schéma de raccordement : bus clavier de la centrale Pyronix vers le G16. +AUX vers +DC (+12 V), -AUX vers -DC, KD vers DATA ; CLK n’est pas utilisée." src="./wiring-pyronix.webp" width="582" height="498" />

#### Honeywell Vista-15, Vista-20, Vista-48

<img class="wiring-diagram" alt="Schéma de raccordement : centrale Honeywell Vista-15, Vista-20, Vista-48 vers le G16. Bus clavier : borne 5 de la centrale vers +DC (+12 V), borne 4 vers -DC, borne 7 vers CLK, borne 6 vers DATA. Les bornes I/O 1 à 3, COM, A 485 et B 485 du G16 ne sont pas raccordées." src="./wiring-honeywell-vista.webp" width="572" height="475" />

### Schéma de raccordement à la zone clé de la centrale 

Suivez ce schéma si la centrale est armée/désarmée par une sortie PGM du G16 qui active/désactive la zone clé de la centrale.

!!! note
    Le transmetteur G16 a 3 bornes d’entrée/sortie universelles qui peuvent
    être réglées en mode OUT (PGM). Les sorties (OUT) peuvent commander
    trois partitions du système de sécurité. Si vous voulez commander le système de cette
    manière, décochez **Remote Arm/Disarm** dans TrikdisConfig, fenêtre
    « **System settings** ». Les applications Protegus2 doivent être
    configurées avec les paramètres décrits au chapitre 5.2 « Paramètres
    supplémentaires pour armer/désarmer le système avec la zone clé de la
    centrale ».
<img alt="Schéma de raccordement : centrale vers G16, armement par les zones clés. Keybus ou série : RED (+12 V) vers +DC, BLK vers -DC, YEL vers CLK, GRN vers DATA. Zones (à clé) : 1re partition vers I/O 1, 2e partition vers I/O 2, 3e partition vers I/O 3. COM, A 485 et B 485 du G16 ne sont pas raccordées." src="./image22.webp" style="width:3.716674321959755in;height:2.30667104111986in" />

### Schémas de raccordement des entrées 

Le transmetteur a 3 bornes d’entrée/sortie universelles qui peuvent être réglées en mode entrée (IN). Des circuits NF, NO, NO/RFL, NF/RFL, NO/DRFL, NF/DRFL peuvent être raccordés à la borne d’entrée. Réglage par défaut de l’entrée **I/O 2** : NO. Le type d’entrée se modifie dans la fenêtre TrikdisConfig **IN/OUT -> Type.**

Raccordez l’entrée selon le type d’entrée choisi (NO, NF, NF/RFL, NO/RFL, NO/DRFL, NF/DRFL), comme indiqué dans les schémas ci-dessous :

#### Normalement ouvert (NO)

<img class="wiring-diagram" alt="Schéma de raccordement d’une entrée : contact normalement ouvert (NO) entre COM et INx. Court-circuit - alarme, ouvert - rétablissement." src="./wiring-input-no.webp" width="296" height="256" />

#### Normalement fermé (NF)

<img class="wiring-diagram" alt="Schéma de raccordement d’une entrée : contact normalement fermé (NF) entre COM et INx. Court-circuit - rétablissement, ouvert - alarme." src="./wiring-input-nc.webp" width="311" height="256" />

#### Normalement fermé avec résistance de fin de ligne de 2,2 kΩ (NF/RFL 2,2k)

<img class="wiring-diagram" alt="Schéma de raccordement d’une entrée : contact NF avec une résistance de fin de ligne de 2,2k en série entre COM et INx (RFL 2,2k). Court-circuit - alarme, ouvert - alarme, 2,2k - rétablissement." src="./wiring-input-nc-eol.webp" width="324" height="356" />

#### Normalement ouvert avec résistance de fin de ligne de 2,2 kΩ (NO/RFL 2,2k)

<img class="wiring-diagram" alt="Schéma de raccordement d’une entrée : contact NO avec une résistance de fin de ligne de 2,2k en parallèle entre COM et INx (RFL 2,2k). Court-circuit - alarme, ouvert - alarme, 2,2k - rétablissement." src="./wiring-input-no-eol.webp" width="315" height="430" />

#### Normalement ouvert avec résistance de fin de ligne de 2,2 kΩ et reconnaissance de l’autoprotection (NO/DRFL)

<img class="wiring-diagram" alt="Schéma de raccordement d’une entrée avec reconnaissance de l’autoprotection (NO/DRFL) : entre COM et INx, un contact d’autoprotection et une résistance de 2,2k en série, puis le contact NO avec une seconde résistance de 2,2k à ses bornes. Court-circuit - autoprotection, ouvert - autoprotection, 2,2k - alarme, 3,3k-5,5k - rétablissement." src="./wiring-input-no-deol.webp" width="399" height="442" />

#### Normalement fermé avec résistance de fin de ligne de 2,2 kΩ et reconnaissance de l’autoprotection (NF/DRFL)

<img class="wiring-diagram" alt="Schéma de raccordement d’une entrée avec reconnaissance de l’autoprotection (NF/DRFL) : entre COM et INx, un contact d’autoprotection et une résistance de 2,2k en série, puis le contact NF avec une seconde résistance de 2,2k à ses bornes. Court-circuit - autoprotection, ouvert - autoprotection, 2,2k - rétablissement, 3,3k-5,5k - alarme." src="./wiring-input-nc-deol.webp" width="398" height="442" />

!!! note
    Si vous devez raccorder davantage d’entrées ou de sorties au transmetteur,
    raccordez le module d’extension TRIKDIS iO-8. Le raccordement est décrit
    dans le manuel de l’iO-8 et au chapitre 3.6 « Schémas de raccordement des
    modules d’extension iO-8 ». **(uniquement pour les transmetteurs 3G/4G)**
### Schémas de raccordement d’un relais 

Avec les contacts d’un relais, vous pouvez commander (activer/désactiver) divers appareils électriques. La borne E/S du transmetteur doit être réglée en mode sortie (OUT).

<img alt="Schéma de raccordement : G16 vers un relais. +DC vers une borne de la bobine du relais, I/O x vers l’autre borne de la bobine. Les contacts propres du relais (NC, C, NO) sont représentés, sans autre raccordement dans ce schéma." src="./image24.webp" style="width:2.4975054680664917in;height:0.9100021872265966in" />

### Schémas de raccordement des modules d’extension iO-8 (uniquement pour les transmetteurs 3G/4G) 

Si vous devez raccorder davantage d’entrées ou de sorties au transmetteur, raccordez le module d’extension TRIKDIS *iO-8*. La configuration des modules d’extension raccordés au *G16* est décrite au chapitre 6.7 « Fenêtre RS485 modules ».

<img alt="Schéma de raccordement : centrale vers G16 vers module d’extension iO-8. +AUX et -AUX (+12 V) de la centrale vers +DC et -DC du G16 ; les mêmes lignes +12 V et 0 V continuent, par des points de jonction, vers +DC et -DC de l’iO-8. A RS485 du G16 vers A (RS485) de l’iO-8, B RS485 du G16 vers B (RS485) de l’iO-8." src="./image25.webp" style="width:3.56750656167979in;height:2.0600043744531935in" />

### Schéma de raccordement du module WiFi *W485* (uniquement pour les transmetteurs 3G/4G)

Le module *W485* envoie les messages au centre de télésurveillance et à *Protegus2* par un routeur Internet WiFi. Lorsque la connexion WiFi est disponible, le *G16* envoie les messages d’événements par le module *W485*. Lorsque la connexion WiFi est interrompue, le *G16* envoie les messages par GPRS. Lorsque la connexion WiFi est rétablie, le *G16* reprend l’envoi par le *W485*. / La configuration du module WiFi *W485* pour fonctionner avec le *G16* est décrite au chapitre 6.7 « Fenêtre RS485 modules ». / Insérez une carte SIM dans le transmetteur *G16* pour que le *W485* fonctionne.

<img alt="Schéma de raccordement : alimentation et G16 vers le module WiFi W485. Alimentation (12 V DC, 0,5 A) : +12 V vers +DC du G16, 0 V vers -DC du G16 ; les mêmes lignes continuent, par des points de jonction, vers +DC et -DC du W485. Liaison RS485 (jusqu’à 100 m) : A 485 du G16 vers A 485 du W485, B 485 du G16 vers B 485 du W485." src="./image26.webp" style="width:2.96000656167979in;height:2.07667104111986in" />

### Schéma de raccordement du module Ethernet *E485* (uniquement pour les transmetteurs 3G/4G)

Le module *E485* envoie les messages au centre de télésurveillance et à *Protegus2* par une connexion Internet filaire. Avec le *E485* sur le *G16*, les messages vers le centre de télésurveillance et vers *Protegus2* passent par Internet filaire et Internet mobile n’est pas utilisé. Si la connexion Internet filaire est interrompue, le *G16* envoie les messages par Internet mobile. Lorsque la connexion Internet filaire est rétablie, le *G16* reprend l’envoi par le *E485*. / La configuration du module Ethernet *E485* pour fonctionner avec le *G16* est décrite au chapitre 6.7 « Fenêtre RS485 modules ». / Insérez une carte SIM dans le transmetteur *G16* pour que le *E485* fonctionne.

<img alt="Schéma de raccordement : alimentation et G16 vers le module Ethernet E485. Alimentation (12 V DC, 0,5 A) : +12 V vers +DC du G16, 0 V vers -DC du G16 ; les mêmes lignes continuent, par des points de jonction, vers +DC et -DC du E485. Liaison RS485 (jusqu’à 100 m) : A 485 du G16 vers A 485 du E485, B 485 du G16 vers B 485 du E485." src="./image27.webp" style="width:2.9766732283464568in;height:2.07667104111986in" />

### Mise sous tension du transmetteur 

Pour démarrer le transmetteur, mettez sous tension l’alimentation de la centrale d’alarme. Les voyants du transmetteur G16 doivent indiquer ceci :

- le voyant « POWER » s’allume en vert lorsque l’alimentation est présente ;

- le voyant « NETWORK » s’allume en vert et clignote en jaune lorsque le transmetteur est enregistré sur le réseau.

!!! note
    Un niveau de signal cellulaire 2G suffisant correspond au niveau cinq (cinq clignotements jaunes du voyant « NETWORK »). Un niveau de signal 3G/4G suffisant
    correspond au niveau trois (trois clignotements jaunes du voyant « NETWORK »). / Si
    vous comptez moins de clignotements jaunes du voyant « NETWORK », le niveau du signal réseau
    est insuffisant. Nous recommandons de choisir un autre emplacement pour installer le
    transmetteur, ou d’utiliser une antenne cellulaire plus sensible. / Si vous voyez
    une autre signalisation des voyants, elle indique un défaut. Diagnostiquez-le en suivant
    le tableau de signalisation des voyants du chapitre
    [1.7](#17-signalisation-par-voyants) « [Signalisation par
    voyants](#17-signalisation-par-voyants) ». / Si aucun voyant du G16 ne s’allume,
    vérifiez l’alimentation et les raccordements.
## Programmation de la centrale 

Cette section décrit comment programmer la centrale d’alarme pour que le transmetteur G16 puisse lire les événements de la centrale et la commander à distance.

Pour activer la commande à distance de la centrale, vérifiez que la case **Remote Arm/Disarm** est cochée dans la fenêtre TrikdisConfig **« System settings »**.

### DSC

Les centrales DSC n’ont pas besoin d’être programmées.

### PARADOX

Les centrales Paradox ne doivent être programmées que pour la commande directe avec Protegus. Vous n’avez pas besoin de programmer les centrales Paradox pour la lecture des événements.

Pour la commande à distance des centrales Paradox, vous devez définir un mot de passe de téléchargement PC. Ce mot de passe doit correspondre à celui défini dans la fenêtre TrikdisConfig **« System settings »**, lorsque la case **Remote Arm/Disarm** a été cochée.

Pour définir ce mot de passe, avec le clavier raccordé à la centrale d’alarme :

- Pour les séries MAGELLAN et SPECTRA : allez à la case 911 et saisissez le mot de passe de téléchargement PC à 4 chiffres.

- Pour la série DIGIPLEX EVO : allez à la case 3012 et saisissez le mot de passe de téléchargement PC à 4 chiffres.

### TEXECOM

Les centrales Texecom doivent être programmées à la fois pour la lecture des événements et pour la commande à distance.

Vous devez définir le **UDL** **passcode** de la centrale Texecom. Ce mot de passe doit correspondre à celui défini dans la fenêtre TrikdisConfig **« System settings »**, lorsque la case **Remote Arm/Disarm** a été cochée.

La centrale d’alarme peut être programmée avec le logiciel de Texecom, Wintex. Saisissez le **UDL passcode** (code à 4 chiffres) dans la fenêtre **Communication Options**, onglet **Options**.

Vous pouvez aussi programmer avec un clavier raccordé à la centrale d’alarme :

1.  Saisissez le code installateur à 4 chiffres et appuyez sur la touche [Menu] pour entrer dans le menu de programmation.

2.  Appuyez aussitôt sur la touche [9].

3.  Appuyez sur [7][6], puis sur [2]. Saisissez le **UDL** **passcode** à 4 chiffres (le **UDL passcode** doit correspondre au **PC login password** du transmetteur G16).

4.  Appuyez sur [Yes] et quittez la programmation en appuyant sur [Menu].

### UTC INTERLOGIX (CADDX)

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

### INNERRANGE

La version de la centrale **Innerrange Inception** doit être **2.3.0.3507-r0** ou supérieure.

La centrale doit être connectée à Internet. Connectez-vous à **Innerrange Inception** en saisissant : <https://skytunnel.com.au/inception/SERIALNUMBER>, où SERIALNUMBER est le numéro du contrôleur, inscrit sur le boîtier de la centrale.

Ouvrez **Configuration > General > Alarm Reporting**. Dans le groupe de paramètres **3rd Party Device Configuration**, vous devez saisir :

<img alt="Paramètres de transmission des alarmes d’Innerrange Inception" src="./image28.webp" style="width:6.625984251968504in;height:3.2125984251968505in" />

1.  **Enable 3rd Party Device Reporting** : cochez cette case.

2.  **3rd Party Device Type** : choisissez « Trikdis ».

3.  **Serial port** : choisissez « Serial Port 1 (Plugged In, In Use By 3rd Party Device) ».

4.  Enregistrez les paramètres et quittez l’application.

### Honeywell Ademco Vista

Suivez ces étapes pour les centrales **Honeywell Ademco Vista-20** et **Honeywell Ademco Vista-48**. **Le firmware de la centrale doit être en version V5.3 ou supérieure.** Avec un clavier raccordé à la centrale :

1.  Entrez en programmation. Saisissez le code installateur [4][1][1][2] puis [8][0][0] . Autre méthode : mettez la centrale sous tension. Dans les 50 secondes qui suivent la mise sous tension, appuyez en même temps sur les touches [\*] et [#] (cette méthode s’utilise lorsque la programmation a été quittée par [\*][9][8] sur le clavier).

2.  Activez l’envoi des événements Contact ID par LRR. Appuyez sur [\*][2][9][1][#] sur le clavier.

3.  Si vous utilisez la fonction « Remote Arm/Disarm », autorisez l’utilisation de la 2e adresse AUI. Sur le clavier, appuyez sur [\*][1][8][9][1][1][#] .

Quittez la programmation. Sur le clavier, appuyez sur [\*][9][9].

**Crow**

Les centrales Crow Runner 4/8 et Runner 8/16 n’ont pas besoin d’être programmées.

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
    Avant d’ajouter le G16 à Protegus2, vérifiez que :

    1.  la carte SIM insérée est activée et que son code PIN est saisi ou désactivé ;

    2.  « Protegus cloud » est activé. Voir le chapitre
        **[6.4](#64-fenetre-user-reporting) [Fenêtre « User reporting »](#64-fenetre-user-reporting)** ;

    3.  l’alimentation est raccordée (le voyant « POWER » est vert) ;

    4.  le transmetteur est enregistré sur le réseau (le voyant « NETWORK » est vert et
        clignote en jaune).
3.  Touchez **Ajouter un système** (Add new system) et saisissez le numéro *ID unique/IMEI* (IMEI/Unique ID) du *G16*. Ce numéro figure sur l’appareil et sur l’étiquette de l’emballage. Touchez **Suivant** (Next).

![Application Protegus2, page « Scan QR code » d’ajout d’un système : champ Unique ID/IMEI vide, OR, bouton Scan QR Code, message « Scan the QR code or fill in the text field. » et dessin de l’étiquette du produit avec son code QR en évidence. Boutons : Cancel, Next.](./protegus-app/g16-add-system-qr-phone.webp){ .trik-mob-img }

4.  Saisissez le **Nom** (Name) du système. Touchez **Suivant**.

![Application Protegus2, page « Add new system » : Name G16, un cercle Background colour et Time zone Europe/Vilnius. Boutons : Cancel, Next.](./protegus-app/g16-add-system-details-phone.webp){ .trik-mob-img }

### Paramètres supplémentaires pour armer/désarmer le système avec la zone clé de la centrale 

!!! warning "Important"
    La zone de la centrale à laquelle la sortie OUT du G16 est raccordée
    doit être réglée en mode zone clé.
Suivez les instructions ci-dessous si la centrale d’alarme est commandée par une sortie PGM du G16 qui active/désactive la zone clé de la centrale.

1.  Touchez **Continuer** (Continue).

![Application Protegus2, page « The system is not controlled remotely » : dessin d’un transmetteur à côté d’une personne perplexe, « What do you need to know! » et message indiquant que la sortie doit être raccordée à la borne d’entrée du système de sécurité et Protegus2 configurée pour armer ou désarmer le système. Bouton : Continue.](./protegus-app/g16-add-system-indirect-phone.webp){ .trik-mob-img }

2.  Saisissez le **Nom de la partition** (Area name). Activez la commande de la sortie PGM par l’application Protegus2.
3.  Sélectionnez **Impulsion** (Pulse) ou **Bistable** (Level), selon la configuration du type de zone clé. Si nécessaire, vous pouvez modifier l’intervalle d’**impulsion**.

4.  Touchez **Enregistrer** (Save).

![Application Protegus2, page « Add new area » : Area number 1, Area name Home, « Autoarm this area when arming area » Not used, « Autodisarm when disarming area » désactivé, « Control with Protegus2 » activé, Assigned Output PGM1, Pulse sélectionné avec Pulse interval in seconds 3, Level non sélectionné. Boutons : Cancel, Save.](./protegus-app/g16-add-system-area-phone.webp){ .trik-mob-img }

5.  S’il existe une autre partition dans le système de sécurité, touchez **Cliquez pour ajouter une partition** (Click to add an area). La configuration de la sortie PGM est semblable à celle décrite ci-dessus.

6.  Une fois les réglages terminés, touchez le bouton **Sauter** (Skip).

![Application Protegus2, page « Areas » : partition Home, « Controlled with: PGM1 », avec un bouton de suppression ; en dessous, un bouton plus et « Click to add an area ». Boutons : Skip, Next.](./protegus-app/g16-add-system-area-list-phone.webp){ .trik-mob-img }

### Armement/désarmement du système d’alarme avec Protegus2 

1.  Dans l’écran d’accueil du système (System Home Screen), touchez l’icône d’état **Désactiver** (Disarm).

2.  *Protegus2* reçoit un message indiquant le changement d’état du système de sécurité, et l’icône d’état change.

![Écran d’accueil de l’application Protegus2 pour le système G16 : Online, partition Home avec l’état Unknown et les boutons Arm et Disarm, et un bouton de la sortie PGM2.](./protegus-app/g16-add-system-dashboard-phone.webp){ .trik-mob-img }

### Configuration et commande par SMS 

Vous pouvez configurer et commander le transmetteur à distance par SMS.

Structure du message : Mot de passe `[space]` Commande `[space]` Données

Comme mot de passe, utilisez le **code administrateur** pour les commandes *INFO, RESET, OUTPUTx, CONNECT*, et le **code installateur** pour les commandes *INFO, RESET, OUTPUTx*.

#### Liste des commandes SMS

| Commande | Données | Description |
|---------|------|-------------|
| INFO |  | Demande d’informations sur l’appareil. La réponse indique : le type de transmetteur, le numéro IMEI, le numéro de série et la version du firmware. P. ex. : 123456 INFO |
| RESET |  | Redémarre l’appareil. P. ex. : 123456 RESET |
| OUTPUTx | ON | Active une sortie. x est le numéro de la sortie (1, 2 ou 3). P. ex. : 123456 OUTPUT1 ON |
| OUTPUTx | OFF | Désactive une sortie. x est le numéro de la sortie (1, 2 ou 3). P. ex. : 123456 OUTPUT1 OFF |
| OUTPUTx | PULSE=tttt | Active la sortie en mode impulsion, pendant l’intervalle de temps indiqué (en secondes). / « tttt » est la durée de l’impulsion en secondes, exprimée sur quatre chiffres. / P. ex. : 123456 OUTPUT2 PULSE=0002 |
| CONNECT | Protegus=ON | Active l’accès au service Protegus. P. ex. : 123456 CONNECT PROTEGUS=ON |
| CONNECT | Protegus=OFF | Désactive l’accès au service Protegus. P. ex. : 123456 CONNECT PROTEGUS=OFF |
| CONNECT | IP=0.0.0.0:8000 | Définit l’adresse IP et le numéro de port du canal principal. / P. ex. : 123456 CONNECT IP=192.120.120.255:8000 |
| CONNECT | ENC=123456 | Définit la clé de chiffrement TRK. P. ex. : 123456 CONNECT ENC=123456 |
| CONNECT | APN=Internet | Définit le nom de l’APN. P. ex. : 123456 CONNECT APN=INTERNET |
| CONNECT | USER=user | Définit l’utilisateur de l’APN. P. ex. : 123456 CONNECT USER=User |
| CONNECT | PASS=password | Définit le mot de passe de l’APN. P. ex. : 123456 CONNECT PASS=Password |
| CONNECT | CP= | Sélectionne la centrale d’alarme dans une liste. |
| CONNECT | DIR= | P. ex. (affecter au G16 la centrale Paradox SP6000, qui porte le numéro 4 dans la liste) : 123456 CONNECT CP=4 |
| CONNECT |  | Mot de passe de commande directe à 4 chiffres, ou OFF pour la désactiver. / P. ex. (saisir le mot de passe de commande directe à 4 chiffres 1122) : 123456 CONNECT DIR=1122 |

Vous pouvez restreindre les numéros de téléphone dont le transmetteur accepte les commandes. Voir le chapitre 6.4 Fenêtre « User reporting », onglet « Control by SMS ».

## Description des fenêtres de TrikdisConfig 

### Barre d’état de *TrikdisConfig* 

Après avoir raccordé le G16 et cliqué sur **Read [F4]**, ***TrikdisConfig*** affiche dans la barre d’état les informations sur l’appareil connecté :

<img alt="Barre d’état de TrikdisConfig après un clic sur Read : champ IMEI/Unique ID, Status « reading done », Device G16_U110, champ Serial No., BL 1.00, FW 1.03, HW 0.00, State HID, niveau d’accès Administrator." src="./image40.webp" style="width:7.086614173228346in;height:0.6417322834645669in" />

| Élément        | Description                                        |
|----------------|----------------------------------------------------|
| IMEI/​Unique ID | Numéro IMEI de l’appareil                          |
| Status         | État de fonctionnement                             |
| Device         | Type d’appareil (G16 doit s’afficher)              |
| SN             | Numéro de série de l’appareil                      |
| BL             | Version du bootloader                              |
| FW             | Version du firmware de l’appareil                  |
| HW             | Version matérielle de l’appareil                   |
| State          | Mode de connexion au logiciel (par USB ou à distance) |
| Administrator  | Niveau d’accès (affiché une fois le code d’accès validé) |

Après un appui sur **Read [F4]**, le logiciel lit et affiche les paramètres enregistrés dans le ***G16*.** Définissez les paramètres nécessaires d’après les descriptions des fenêtres de TrikdisConfig ci-dessous.

### Fenêtre « System settings » 

<img alt="Fenêtre System settings de TrikdisConfig. Groupe General : Object ID 1111, Security panel model « 5. PARADOX SP4000, S... », Remote Arm/Disarm coché, Security panel PC download password 0000, Time set Cloud application. Groupe Access : Administrator code 123456, Installer code 654321, Only an administrator can restore coché, et Allow installer to change coché pour Account number, CMS reporting, User reporting, SIM card, Event summary." src="./image41.webp" style="width:7.086614173228346in;height:3.090551181102362in" />

**Groupe de paramètres « General »**

- **Object ID** : si les événements sont envoyés au centre de télésurveillance, saisissez le numéro de compte fourni par le centre de télésurveillance (nombre hexadécimal de 4 caractères, 0-9, A-F. **N’utilisez pas les Object ID FFFE et FFFF**).

- Sélectionnez le **Security panel type** (type de centrale) qui sera raccordé au transmetteur.

- **Remote Arm/Disarm** : si la case est cochée, le G16 commande directement la centrale à distance. Ce paramètre n’est visible que pour les centrales commandées directement. Pour la commande directe des centrales, vous devez modifier les paramètres de la centrale, comme décrit à la section 4 « Programmation de la centrale ».

  - **Security panel PC download password** : pour la commande directe des centrales Paradox et Texecom, saisissez le mot de passe PC/UDL. Il doit être identique au mot de passe saisi dans la centrale. La marche à suivre pour modifier ce mot de passe est décrite à la section 4 « Programmation de la centrale »*.*

- **Time set** : sélectionnez le serveur à utiliser pour la synchronisation de l’heure.

Groupe de paramètres « Access »

Pour la configuration du transmetteur G16, il existe deux niveaux d’accès : administrateur et installateur :

- **Administrator code** : donne accès à tous les champs de configuration (code par défaut : 123456).

- **Installer code** : accès limité pour la configuration du transmetteur (code par défaut : 654321).

- **Only an administrator can restore** : si la case est cochée, les paramètres d’usine ne peuvent être rétablis qu’en saisissant le code administrateur.

- **Allow installer to change** : l’administrateur peut préciser les paramètres que l’installateur peut modifier.

### Fenêtre « CMS reporting » 

**Onglet « CMS settings »**

<img alt="Fenêtre CMS reporting de TrikdisConfig, onglet CMS settings. Le Primary channel et le Parallel channel (chacun avec un groupe Backup) sont tous deux réglés sur Communication type IP, Protocol TRK, TCP or UDP TCP, avec TRK encryption key masquée et les champs Domain or IP, Port et Phone number vides ; le champ Backup SMS reporting number est vide pour les deux." src="./image42.webp" style="width:7.086614173228346in;height:4.078740157480315in" />

Le transmetteur envoie les événements au centre de télésurveillance par Internet mobile (IP) ou par SMS.

Les événements peuvent être envoyés par plusieurs canaux de communication. Les canaux de communication principal et parallèle peuvent fonctionner simultanément ; le transmetteur peut ainsi envoyer les événements à deux récepteurs en même temps. Des canaux de secours peuvent être affectés au canal principal comme au canal parallèle ; ils sont utilisés lorsque la liaison par le canal principal ou parallèle est interrompue.

La communication est chiffrée et protégée par mot de passe. Un récepteur TRIKDIS est nécessaire pour recevoir les informations d’événements et les transmettre aux logiciels de télésurveillance :

- Pour une connexion par IP : récepteur logiciel IPcom Windows/Linux, récepteur matériel IP/SMS RL14 ou récepteur multicanal RM14.

- Pour recevoir des SMS : récepteur matériel IP/SMS RL14, récepteur multicanal RM14 ou récepteur SMS GM14.

La communication par SMS est particulièrement utile comme canal de secours, car elle fonctionne même en l’absence de connexion Internet mobile. Nous déconseillons le SMS comme canal principal.

**Groupe de paramètres « Primary channel »**

- **Communication type** : sélectionnez la méthode de connexion au récepteur du centre de télésurveillance : **IP** ou **SMS**.

- **Protocol** : sélectionnez le codage dans lequel les événements doivent être envoyés : **TRK** (vers les récepteurs TRIKDIS), **DC-09_2007** ou **DC-09_2012** (vers les récepteurs universels), **TL150** (vers les récepteurs SUR-GARD).

- **TRK encryption key** : clé de chiffrement des messages à 6 chiffres. La clé écrite dans le transmetteur doit correspondre à celle du récepteur.

- **Domain or IP** : saisissez le domaine ou l’adresse IP du récepteur.

- **Port** : saisissez le numéro de port réseau du récepteur.

- **TCP or UDP** : sélectionnez le protocole (TCP ou UDP) dans lequel les événements doivent être envoyés.

- **Phone number** (uniquement pour les SMS) : saisissez le numéro de téléphone d’un récepteur SMS TRIKDIS. Le numéro de téléphone doit commencer par l’indicatif du pays (p. ex. 370xxxxxxxx).

Groupe de paramètres « Primary channel Backup »

Activez le mode canal de secours pour envoyer les événements par le canal de secours en cas de perte de la liaison par le canal principal. Les réglages du canal de secours sont les mêmes que ceux décrits ci-dessus.

Groupe de paramètres « Parallel channel »

Par ce canal, les événements sont transmis en parallèle du canal principal. Lorsque le second canal est activé, les événements peuvent être envoyés simultanément à deux récepteurs (p. ex. un centre de télésurveillance local et un centre centralisé). Les réglages du canal parallèle sont les mêmes que ceux décrits ci-dessus.

Backup SMS reporting number

Les SMS de secours sont envoyés lorsque les événements ne peuvent pas être transmis par les canaux principal, parallèle et de secours. Ce canal est particulièrement utile car il fonctionne même en l’absence de connexion IP sur le réseau de l’opérateur mobile.

Ce canal n’est opérationnel que si le mode IP est défini pour le premier canal et son canal de secours.

Les notifications SMS sont envoyées au récepteur SMS du centre de télésurveillance : 1) immédiatement, la première fois que le transmetteur se met en marche ; et 2) si la liaison TCP/IP ou UDP/IP est interrompue sur le premier canal et son canal de secours.

- **Backup SMS reporting number** : saisissez le numéro de téléphone du récepteur SMS TRIKDIS du centre de télésurveillance. Le numéro de téléphone doit commencer par l’indicatif du pays (p. ex. 370xxxxxxxx).

**Onglet « Settings »**

<img alt="Fenêtre CMS reporting de TrikdisConfig, onglet Settings. Groupe Settings : Test period 24 h 0 min (activé), IP ping period 0 min 30 s (activé), Backup reporting after 2 fails, Return from Backup after 1 min 30 s, DNS 1 et DNS 2 vides. Groupe DC-09 Settings : Object ID in DC-09 123456, DC-09 line No 1, DC-09 receiver No. 1." src="./image43.webp" style="width:7.086614173228346in;height:2.6496062992125986in" />

**Groupe de paramètres « Settings »**

- **Test period** : période de l’événement TEST pour tester la liaison. Les événements de test sont envoyés sous forme de messages Contact ID et transmis au logiciel de télésurveillance.

- **IP ping period** : période d’envoi des signaux de présence PING internes. Ces messages ne sont envoyés que par le canal IP. Le récepteur ne transmet pas les messages PING au logiciel de télésurveillance, pour ne pas le surcharger. Une notification n’est envoyée au logiciel de télésurveillance que si le récepteur ne reçoit pas les messages PING de l’appareil dans le délai défini.

  Par défaut, le récepteur envoie une notification « *Connection lost* » au logiciel de télésurveillance si le message PING n’est pas reçu pendant une durée trois fois supérieure à celle définie dans l’appareil. P. ex. si la période PING est réglée sur 3 minutes, le récepteur envoie la notification *« Connection lost »* si le message PING n’est pas reçu dans les 9 minutes.

  Les signaux PING maintiennent la session de communication active entre l’appareil et le récepteur. Une session active est nécessaire pour pouvoir configurer et commander l’appareil à distance. Nous recommandons de régler la période PING sur 5 minutes au maximum.

- **Backup reporting after** : nombre de tentatives d’envoi infructueuses du message par le canal principal (**Primary channel**). Si l’appareil échoue ce nombre de fois, il se connecte pour transmettre les messages par le canal de secours (**Backup channel**).

- **Return from backup after** : délai au bout duquel le G16 tente de se reconnecter et de transmettre les messages par le canal principal.

- **DNS1, DNS2** : serveur DNS (Domain Name System) qui indique l’adresse IP d’un domaine. Il est utilisé lorsqu’un domaine (et non une adresse IP) est défini dans le champ **Domain or IP** du canal de communication. Le serveur DNS de Google est défini par défaut.

Groupe de paramètres « DC-09 settings »

Ces paramètres s’affichent lorsque le protocole **DC-09_2007** ou **DC-09_2012** est défini dans le champ **Protocol** du canal de communication pour l’envoi des événements aux récepteurs universels.

- **Object ID in DC-09** : saisissez le numéro d’objet. <u>Le numéro d’objet saisi dans ce champ est utilisé si le codage DC-09 est sélectionné</u>. Un nombre hexadécimal de 3 à 16 caractères peut être saisi. Ce numéro est fourni par le centre de télésurveillance.

- **DC-09-line No**. : saisissez le numéro de ligne du récepteur.

- **DC-09 receiver No.** : saisissez le numéro du récepteur.

### Fenêtre « User reporting » 

**Onglet « PROTEGUS cloud »**

<img alt="Fenêtre User reporting de TrikdisConfig, onglet PROTEGUS Cloud : case « Enable connection » cochée, champ PROTEGUS Cloud access Code masqué." src="./image44.webp" style="width:7.086614173228346in;height:1.779527559055118in" />

Le service Protegus permet aux utilisateurs de surveiller et de commander le transmetteur à distance. Pour plus d’informations sur le service Protegus, rendez-vous sur [www.protegus.app](https://www.protegus.app).

**Groupe de paramètres « Protegus Cloud »**

- **Enable connection** : active le service Protegus ; le G16 peut alors échanger des données avec l’application Protegus2 et être configuré à distance avec ***TrikdisConfig*.**

- **Protegus Cloud access Code** : code à 6 chiffres de connexion à l’application Protegus2 (par défaut : 123456).

**Onglet « SMS & Call Reporting »**

<img alt="Fenêtre User reporting de TrikdisConfig, onglet SMS & Call Reporting : Object name « Account Name », SMS language « ESTONIAN », Tel 1 for SMS/Call reporting +3706123456. Les tableaux Area, User et Zone name listent les entrées 01/001 « Area 1 »/« User 1 »/« Zone 1 », 02/002 « Area 2 »/« User 2 »/« Zone 2 ». Le tableau des événements CID liste les textes SMS de E100 MEDICAL PANIC ALARM, E110 FIRE PANIC ALARM, E120 PANIC ALARM, E121 DURESS ALARM, E130 ALARM!!! ALARM!!! ALARM!!! ALARM!!!, chacun avec des cases SMS/Call pour Tel 1 à 4." src="./image45.webp" style="width:7.086614173228346in;height:3.854330708661417in" />

Les notifications sur les événements du système peuvent être transmises aux téléphones mobiles des utilisateurs par SMS ou par appel téléphonique.

- **Object name** : nom du système auquel le transmetteur est raccordé. Chaque notification SMS comporte le nom de l’objet.

- **SMS language** : choisissez la langue des SMS (les SMS peuvent être envoyés avec les caractères propres à chaque langue).

- **Tel numbers for SMS/Call reporting** : saisissez jusqu’à 4 numéros de téléphone d’utilisateurs qui recevront les SMS ou les appels d’événements. Les numéros de téléphone doivent commencer par l’indicatif du pays, par exemple +370xxxxxxxx, 00370xxxxxxxx ou 370xxxxxxxx.

- **Area name, User name, Zone name tables** : chaque partition, utilisateur et zone peut avoir un nom qui sera utilisé dans les SMS d’événements. Saisissez le numéro de la partition, de l’utilisateur ou de la zone dans le tableau correspondant, puis le nom en regard du numéro.

- **CID event table** : vous pouvez modifier les numéros de téléphone qui reçoivent un SMS ou un appel pour les événements de la liste.

  Vous pouvez modifier les textes des SMS des événements par défaut, modifier les codes Contact ID (CID) et saisir de nouveaux événements avec leur description.

**Onglet « Control by SMS »**

<img alt="Fenêtre User reporting de TrikdisConfig, onglet Control by SMS. Tableau Reply text : Command done affiche « Command OK », Wrong password affiche « Wrong Access Code », Wrong command affiche « Wrong Command », Wrong data affiche « Wrong Data ». Les champs Tel numbers for control by SMS (Tel 1 à 4) sont vides." src="./image46.webp" style="width:7.086614173228346in;height:1.984251968503937in" />

Vous pouvez envoyer au transmetteur des commandes SMS qui pilotent les fonctions de base de l’appareil. Les commandes se trouvent au chapitre [5.4](#54-configuration-et-commande-par-sms) « [Configuration et commande par SMS](#54-configuration-et-commande-par-sms) ».

- **Reply text** : texte du SMS que l’utilisateur reçoit après l’envoi d’une commande SMS. Ce texte peut être modifié.

- **Tel numbers for control by SMS** : vous pouvez saisir les numéros de téléphone dont le transmetteur accepte les commandes.

!!! note
    Si aucun numéro de téléphone n’est saisi, l’appareil accepte les commandes de n’importe quel
    numéro. Dans tous les cas, la sécurité est garantie par l’obligation de saisir le mot de passe administrateur ou installateur
    dans la commande SMS.
### Fenêtre « SIM card » 

!!! warning "Important"
    1\. Vérifiez que la carte SIM est activée et fonctionne avant de
    l’utiliser. / 2. Si la connexion Internet mobile sert à envoyer les événements
    par le canal IP ou à Protegus2, vérifiez que le service de données mobiles
    est activé.
<img alt="Fenêtre SIM card de TrikdisConfig : champ SIM card PIN masqué, APN « internet », champs Login et Password vides, case « Forbid connection when roaming detected » cochée." src="./image47.webp" style="width:7.086614173228346in;height:2.3346456692913384in" />

**Groupe de paramètres « SIM card »**

- **SIM card PIN** : saisissez le code PIN de la carte SIM. Ce code peut être désactivé en insérant la carte SIM dans un téléphone mobile et en désactivant la demande. Si vous avez désactivé la demande de code PIN de la carte SIM, laissez la valeur par défaut dans ce champ.

- **APN** : saisissez l’APN (Access Point Name). Il est nécessaire pour connecter le transmetteur à Internet. L’APN se trouve sur le site de l’opérateur de la carte SIM (« internet » est universel et fonctionne sur les réseaux de nombreux opérateurs).

- **Login, Password** : si nécessaire, saisissez le nom d’utilisateur (login) et le mot de passe de connexion à Internet.
- **Forbid connection when roaming detected** : vous pouvez utiliser cette fonction lorsque le système de sécurité est installé près d’une frontière. Elle empêche le transmetteur de fonctionner sur le réseau mobile de l’autre pays.

### Fenêtres « IN/OUT » 

<img alt="Fenêtre IN/OUT de TrikdisConfig. Tableau Terminal Function : borne 1 Disabled, borne 2 IN (type NO), borne 3 OUT. Tableau Contact ID : événement IN2_ALARM CID 130 (Part. 99, Zone 002) avec le code de rétablissement correspondant 130, et événement IN2_TAMPER CID 144 avec le code de rétablissement correspondant 144, tous deux Part. 99, Zone 002, tous activés." src="./image48.webp" style="width:7.086614173228346in;height:2.456692913385827in" />

Le transmetteur a 3 bornes universelles (entrée/sortie). Le tableau permet de définir le mode de fonctionnement de la borne (Off, IN, OUT). Pour une entrée, il faut indiquer le type de circuit raccordé : NC, NO, NO/EOL, NC/EOL, NO/DEOL, NC/DEOL.

Des capteurs supplémentaires peuvent être raccordés aux entrées du transmetteur. Lorsque le capteur se déclenche, le transmetteur envoie un message d’événement. Un code Contact ID est affecté à l’entrée ; il est envoyé au centre de télésurveillance et à Protegus2.

- **Enable** : cochez les champs d’événement dont les messages sont envoyés au centre de télésurveillance et à Protegus2.

- **E/R** : choisissez le type d’événement envoyé lorsque l’entrée est déclenchée : **Event** ou **Restore**.

- **CID** : saisissez le code d’événement ou laissez la valeur par défaut. Le code d’événement saisi est envoyé à Protegus2 et au centre de télésurveillance.

- **Part**. : saisissez le numéro de la partition qui sera envoyé lors d’un événement interne et du rétablissement du système.

- **Zone** : saisissez le numéro de la zone qui sera envoyé lors d’un événement interne et du rétablissement du système.

### Fenêtre « RS485 modules » (uniquement pour les transmetteurs 3G/4G) 

**Onglet « Modules list »**

Des modules d’extension iO-8 peuvent être raccordés au transmetteur pour ajouter des entrées et des sorties. Les modules raccordés doivent être ajoutés au tableau **Modules list**.

<img alt="Fenêtre RS485 modules de TrikdisConfig, onglet Modules list : la liste déroulante Module Type du module d’ID 1 est ouverte et propose Not Available, Expander iO-8, W17u/W485, E485, à côté d’une colonne Serial No." src="./image49.webp" style="width:7.086614173228346in;height:1.952755905511811in" />

- **Module type** : sélectionnez dans la liste le module raccordé au transmetteur par le bus RS485.

- **Serial No** : saisissez le numéro de série du module (6 chiffres), indiqué sur les étiquettes du boîtier et de l’emballage du module.

Après avoir sélectionné le module raccordé et saisi son numéro de série, allez à **RS485 modules** → **Module.**

**Onglets « Module »**

Une fois le module d’extension ajouté au transmetteur comme décrit ci-dessus, un nouvel onglet avec les paramètres de ce module apparaît dans la fenêtre **RS485 modules**. Un numéro est attribué à l’onglet. Les paramètres des modules d’extension iO-8, du module WiFi W485 et du module « Ethernet » E485 sont décrits ci-dessous.

**Fenêtre des paramètres du module d’extension iO-8 (uniquement pour les transmetteurs 3G/4G)**

<img alt="Fenêtre RS485 modules de TrikdisConfig, onglet Module 1 : Expander iO-8, champ Serial No, Input Count 3, « Show Object ID » décoché. Le tableau Contact ID liste les événements BUS_FAULT, INPUT1, INPUT2, INPUT3 (CID 333, 130, 130, 130 ; zones 001 à 003), chacun activé avec les codes de rétablissement correspondants, Input type NO." src="./image50.webp" style="width:7.086614173228346in;height:2.5354330708661417in" />

Le module d’extension iO-8 a 8 bornes universelles (entrée/sortie). Jusqu’à quatre modules iO-8 peuvent être raccordés.

- **Input count** : sélectionnez le nombre de bornes à régler en mode entrée (IN). Les autres bornes deviennent des sorties (OUT).

Les paramètres des sorties commandables se définissent directement dans l’application Protegus2. Vous pouvez y affecter une sortie à l’armement/désarmement du système d’alarme ou à la commande à distance d’appareils.

Dans le tableau, des codes d’événement et de rétablissement Contact ID peuvent être affectés aux entrées. Après le déclenchement d’une entrée, le transmetteur envoie un événement avec le code d’événement défini au récepteur du centre de télésurveillance, à l’application Protegus2 et par SMS (au numéro de téléphone de l’utilisateur).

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

- **Object ID** : une entrée (IN) peut recevoir un Object ID différent de l’Object ID du transmetteur G16.

- **Input type** : sélectionnez le type de l’entrée (NO ou NC).

Pour que les clients reçoivent des SMS ou des appels lors du déclenchement des entrées, saisissez dans le tableau de l’onglet **« SMS & Call Reporting »** le code d’événement Contact ID affecté à l’entrée.

#### Fenêtre des paramètres du module WiFi W485 (uniquement pour les transmetteurs 3G/4G)

<img alt="Fenêtre RS485 modules de TrikdisConfig, onglet Module 1 : W17u/W485, champ Serial No, DHCP mode DHCP, Static IP 192.168.1.27, Subnet mask 255.255.255.0, Default gateway 192.168.1.254, Wifi SSID name TRIKDIS, champ Wifi SSID password. Le tableau Contact ID montre l’événement BUS_FAULT et son rétablissement, CID 333, Part. 91, Zone 001, tous deux activés." src="./image51.webp" style="width:7.086614173228346in;height:3.1653543307086616in" />

- **DHCP mode** : mode d’enregistrement du module WiFi sur le réseau (DHCP ou Static).

- **Static IP** : adresse IP statique, lorsque le mode d’enregistrement manuel est défini.

- **Subnet mask** : masque de sous-réseau, lorsque le mode d’enregistrement manuel est défini.

- **Default gateway** : adresse de la passerelle, lorsque le mode d’enregistrement manuel est défini.

- **Wifi SSID name** : nom du réseau WiFi auquel le W485 se connecte.

- **Wifi SSID password** : mot de passe du réseau WiFi.

Dans le tableau, vous pouvez affecter des codes d’événement et de rétablissement Contact ID à l’événement de défaut du bus de données RS485. Lorsque la liaison entre le W485 et le G16 est interrompue ou rétablie, le G16 envoie au centre de télésurveillance et à l’application Protegus2 un message avec le code CID affecté.

!!! note
    Vous devez configurer le G16 pour qu’il envoie des messages au centre de télésurveillance et à
    Protegus2, voir les chapitres 2.2 « Paramètres de connexion au centre de
    télésurveillance » et 2.1 « Paramètres de connexion à l’application
    Protegus2 ». / **Insérez une carte SIM dans le transmetteur *G16* pour que le *W485*
    fonctionne.**
#### Fenêtre des paramètres du module « Ethernet » E485 (uniquement pour les transmetteurs 3G/4G)

<img alt="Fenêtre RS485 modules de TrikdisConfig, onglet Module 1 : E485, champ Serial No, DHCP mode DHCP, Static IP 192.168.1.27, Subnet mask 255.255.255.0, Default gateway 192.168.1.254. Le tableau Contact ID montre l’événement BUS_FAULT et son rétablissement, CID 333, Part. 91, Zone 001, tous deux activés." src="./image52.webp" style="width:7.086614173228346in;height:3.145669291338583in" />

- **DHCP mode** : mode d’enregistrement du module Ethernet sur le réseau (DHCP ou Static).

- **Static IP** : adresse IP statique, lorsque le mode d’enregistrement manuel est défini.

- **Subnet mask** : masque de sous-réseau, lorsque le mode d’enregistrement manuel est défini.

- **Default gateway** : adresse de la passerelle, lorsque le mode d’enregistrement manuel est défini.

Dans le tableau, vous pouvez affecter des codes d’événement et de rétablissement Contact ID à l’événement de défaut du bus de données RS485. Lorsque la liaison entre le E485 et le G16 est interrompue ou rétablie, le G16 envoie au centre de télésurveillance et à l’application Protegus2 un message avec le code CID affecté.

!!! note
    Vous devez configurer le G16 pour qu’il envoie des messages au centre de télésurveillance et à
    Protegus2, voir les chapitres 2.2 « Paramètres de connexion au centre de
    télésurveillance » et 2.1 « Paramètres de connexion à l’application
    Protegus2 ». / **Insérez une carte SIM dans le transmetteur *G16* pour que le *E485*
    fonctionne.**
### Fenêtre « Event summary » 

Cette fenêtre permet d’activer, de désactiver et de modifier les messages internes envoyés par votre appareil. Un message interne désactivé dans cette fenêtre n’est plus envoyé, quels que soient les autres réglages.

<img alt="Fenêtre Event summary de TrikdisConfig : le tableau liste COMMUNICATION (CID 350, désactivé), POWER (CID 302, activé avec rétablissement), REMOTE_FINISHED (CID 412, événement seul), REMOTE_STARTED (CID 411, événement seul), START (CID 700, événement seul), TEST (CID 602, événement seul) ; toutes les lignes indiquent Part. 99, Zone 999." src="./image53.webp" style="width:7.086614173228346in;height:1.968503937007874in" />

Dans cette fenêtre, vous pouvez activer, désactiver ou modifier les messages d’événements internes envoyés par l’appareil. Un événement interne désactivé dans cette fenêtre n’est plus envoyé, quels que soient les autres réglages.

- **COMMUNICATION** : message d’erreur de liaison entre la centrale et le G16.

- **POWER** : message de tension d’alimentation faible.

- **REMOTE_FINISHED** : message de déconnexion de la configuration à distance avec TrikdisConfig.

- **REMOTE_STARTED** : message de connexion à distance pour configurer le G16 avec TrikdisConfig.

- **START** : message de connexion du G16 au réseau.

- **TEST** : message de test cyclique.

!!! note
    Pour activer les messages TEST cycliques et définir leur période, allez à **CMS
    reporting -> Settings -> Test period**.
- **Enable** : lorsque la case est cochée, l’envoi des messages est activé.

Vous pouvez modifier le code Contact ID de chaque événement, ainsi que le numéro de zone et de partition.

### Rétablissement des paramètres d’usine 

Pour rétablir les paramètres d’usine du transmetteur, cliquez sur le bouton **Restore** dans la fenêtre de TrikdisConfig.

<img alt="Détail de la fenêtre TrikdisConfig, en surbrillance : le bouton Restore du groupe « Default settings ». En dessous, la barre d’état : champ IMEI/Unique ID, Status « reading done », Device G16_U110, BL 1.00, FW 1.03, HW 0.00, State HID, niveau d’accès Administrator." src="./image54.webp" style="width:7.086614173228346in;height:1.0118110236220472in" />

## Configuration à distance 

!!! warning "Important"
    La configuration à distance ne fonctionne que si :

    1.  la carte SIM insérée est activée et son code PIN est saisi ou désactivé ;

    2.  « Protegus cloud » est activé. La procédure d’activation du cloud est
        décrite à la section [6.4](#64-fenetre-user-reporting) [Fenêtre « User reporting »](#64-fenetre-user-reporting) ;

    3.  l’alimentation est raccordée (le voyant « POWER » est vert) ;

    4.  le transmetteur est enregistré sur le réseau (le voyant « NETWORK » est vert et
        clignote en jaune).
1.  Lancez le logiciel de configuration TrikdisConfig.

2.  Dans la section **Remote access**, saisissez le numéro **IMEI/Unique ID** du transmetteur. Ce numéro figure sur l’appareil et sur l’étiquette de l’emballage.

<img alt="Fenêtre de démarrage de TrikdisConfig : groupe USB configuration avec la liste Configuration program et le bouton OK ; en dessous, groupe Remote access avec le champ Unique ID et le bouton Configure en surbrillance, à côté du champ System Name et d’un bouton Control." src="./image55.webp" style="width:7.086614173228346in;height:2.874015748031496in" />

3.  (Facultatif) Dans le champ **System name**, saisissez le nom voulu pour le G16 correspondant à cet Unique ID.

4.  Appuyez sur **Configure**.

5.  Dans la nouvelle fenêtre, cliquez sur **Read [F4]**. Si le code est demandé, saisissez le code administrateur ou installateur*.* Pour enregistrer le mot de passe, cochez **« Remember password »**.

6.  Définissez les paramètres nécessaires et, une fois terminé, cliquez sur **Write [F5].**

## Test du fonctionnement du transmetteur

Une fois la configuration et l’installation terminées, effectuez un contrôle du système :

1.  Générez un événement :

- en armant/désarmant le système avec le clavier de la centrale ;

- en déclenchant l’alarme d’une zone lorsque le système de sécurité est armé.

2.  Vérifiez que l’événement arrive au centre de télésurveillance et/ou est reçu dans l’application Protegus2.

3.  Pour tester l’entrée du transmetteur, déclenchez-la et vérifiez que vous recevez l’événement correct.

4.  Pour tester les sorties du transmetteur, activez-les à distance et vérifiez leur fonctionnement.

5.  Si la centrale est commandée à distance, armez/désarmez le système de sécurité à distance avec l’application Protegus2.

## Mise à jour du firmware 

!!! note
    Lorsque le transmetteur est connecté à TrikdisConfig, le logiciel
    propose automatiquement de mettre à jour le firmware de l’appareil si des mises à jour
    sont disponibles. Les mises à jour nécessitent une connexion Internet. Un antivirus,
    un pare-feu ou des paramètres d’accès Internet restrictifs peuvent bloquer les mises à jour
    automatiques du firmware. Dans ce cas, vous devrez reconfigurer
    votre antivirus.
Le firmware du transmetteur peut aussi être mis à jour ou changé manuellement. Après une mise à jour, tous les paramètres précédemment définis restent inchangés. Lors de l’écriture manuelle du firmware, il est possible de passer à une version plus récente ou plus ancienne. Pour effectuer la mise à jour :

1.  Lancez ***TrikdisConfig**.*

2.  Raccordez le transmetteur à l’ordinateur par un câble USB, ou connectez-vous au transmetteur à distance.

    - Si une version plus récente du firmware existe, le logiciel propose de télécharger le fichier de cette version.

3.  Sélectionnez la branche de menu **Firmware**.

<img alt="Fenêtre Firmware de TrikdisConfig : champ Open vide, bouton Open firmware, bouton Update (F12) grisé, barre de progression à 0 %." src="./image56.webp" style="width:7.086614173228346in;height:3.188976377952756in" />

4.  Appuyez sur **Open firmware** et sélectionnez le fichier de firmware voulu. Si vous n’avez pas le fichier, le dernier fichier de firmware peut être téléchargé par les <u>utilisateurs enregistrés</u> sur [www.trikdis.com](http://www.trikdis.com) , dans la section de téléchargement du transmetteur G16.

5.  Appuyez sur **Update [F12]**.

6.  Attendez la fin de la mise à jour.

## Exigences de sécurité

Le transmetteur doit être installé et entretenu par du personnel qualifié.

Avant l’installation, lisez attentivement ce manuel afin d’éviter des erreurs pouvant entraîner un dysfonctionnement, voire endommager l’équipement.

Coupez l’alimentation avant d’effectuer tout raccordement électrique.

Les changements, modifications ou réparations non autorisés par le fabricant entraînent la perte de vos droits au titre de la garantie.

<img alt="Symbole de la poubelle à roues barrée (DEEE), indiquant que l’appareil doit être éliminé séparément des déchets ménagers." src="./image3.webp" style="width:0.3937007874015748in;height:0.4448818897637795in" />Respectez la réglementation locale et ne jetez pas votre système d’alarme hors d’usage ni ses composants avec les autres déchets ménagers.

## Annexe

Le transmetteur peut fonctionner avec un récepteur SUR-GARD. Le transmetteur convertit les codes Contact ID reçus de la centrale d’alarme en codes SIA.

**Tableau de conversion des codes Contact ID en codes SIA**

| **Événement système** | **Code de rapport CID** | **Code de rapport SIA** |
| ---- | :--: | :--: |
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
