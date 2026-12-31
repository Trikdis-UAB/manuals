# Transmetteur Ethernet E16

<div style="text-align: center;">
  <img src="./image1.webp" alt="Face avant du transmetteur Ethernet TRIKDIS E16. Les voyants sont NETWORK, DATA, POWER et TROUBLE ; les bornes sont +DC, -DC, CLK, DATA, I/O 1, I/O 2, I/O 3, COM, A RS485 et B RS485. Étiquette d'alimentation : 10–18 VDC, 0,25 A max." width="400">
</div>


## Description

Le transmetteur Ethernet E16 se raccorde directement aux centrales d’alarme DSC, Paradox, UTC Interlogix (CADDX), Innerrange, Texecom, Honeywell, Crow et Pyronix prises en charge.

Le transmetteur envoie au centre de télésurveillance les informations complètes sur les événements.

Le transmetteur fonctionne aussi avec l’application Protegus2. Avec Protegus2, les utilisateurs commandent leur système d’alarme à distance et reçoivent des notifications sur les événements du système de sécurité. L’application Protegus2 fonctionne avec toutes les centrales d’alarme, quel qu’en soit le fabricant, prises en charge par le transmetteur E16. Le transmetteur peut envoyer les notifications d’événements au centre de télésurveillance et fonctionner avec Protegus2 en même temps.

Pour les centrales d’autres fabricants, utilisez le transmetteur E16T.

### Caractéristiques

Envoie les événements au récepteur du centre de télésurveillance :

- Envoie les événements aux récepteurs logiciels ou matériels TRIKDIS, qui fonctionnent avec tout logiciel de télésurveillance.

- Peut envoyer les messages d’événements aux récepteurs SIA DC-09.

- Peut envoyer les messages d’événements aux récepteurs SUR-GARD. L’annexe contient un tableau de conversion des codes Contact ID en codes SIA.

- Surveille la liaison en envoyant une requête PING au récepteur IP toutes les 30 secondes (ou selon la période définie par l’utilisateur).

- Canal de secours, utilisé en cas de perte de la liaison avec le canal principal.

- Avec les canaux de communication parallèles, les événements peuvent être envoyés à deux récepteurs en même temps.

- Lorsque le service Protegus est activé, les événements sont d’abord remis au centre de télésurveillance, puis seulement envoyés aux utilisateurs de l’application.

**Fonctionne avec l’application Protegus2 :**

- Notifications « *push* » et sonneries spéciales pour signaler les événements.

- Armement/désarmement à distance du système.

- Commande à distance des appareils raccordés (éclairage, portails, ventilation, chauffage, arrosage, etc.).


- Surveillance à distance de la température (avec les modules d’extension iO ou iO-WL).

- Droits différents pour l’administrateur et l’installateur.

**Avertit les utilisateurs :**

- Les utilisateurs peuvent être avertis des événements par l’application Protegus2.

**Sorties et entrées commandables :**

- 3 bornes d’entrée/sortie doubles, configurables en entrée (IN) ou en sortie commandable (OUT).

- Sorties commandées par l’application Protegus2.

- Possibilité d’ajouter des entrées et des sorties commandables avec les modules d’extension iO filaires et sans fil.

**Configuration rapide :**

- Les paramètres peuvent être enregistrés dans un fichier et écrits rapidement dans d’autres transmetteurs.

- Deux niveaux d’accès pour configurer l’appareil : administrateur du centre de télésurveillance et installateur.

- Configuration et mises à jour du firmware à distance.

### Liste des centrales compatibles

| Fabricant | Modèle |
|--------------|-------|
| DSC® | <u>PC585</u>, PC1404, <u>PC1565</u>, <u>PC1616</u>, <u>PC1832</u>, <u>PC1864</u>, PC5020 |
| PARADOX® | <u>SPECTRA SP4000</u>, <u>SP5500</u>, <u>SP6000</u>, <u>SP7000</u>, <u>SP65</u>, <u>SP5500+</u>, <u>SP6000+</u>, <u>SP7000+</u> |
| PARADOX® | <u>MAGELLAN MG5000</u>, <u>MG5050</u>, MG5050E, <u>MG5050+</u> |
| PARADOX® | <u>DIGIPLEX EVO192</u>, <u>EVOHD</u>, NE96, EVO48, EVO96 |
| PARADOX® | SPECTRA 1727, 1728, 1738 |
| PARADOX® | ESPRIT E55, 728ULT, 738ULT |
| UTC Interlogix® | <u>NetworX (Caddx) NX-4v2</u>, <u>NX-6v2</u>, <u>NX-8v2</u>, <u>NX-8E</u> |
| Texecom® | Premier 412, 816, 832, 832+ /​ <u>Premier 24</u>, <u>48</u>, <u>88</u>, <u>168</u> /​ <u>Premier Elite 12</u>, <u>24</u>, <u>48</u>, <u>64</u>, <u>88</u>, <u>168</u> |
| Pyronix® | MATRIX 424, MATRIX 832, MATRIX 832+, MATRIX 6, MATRIX 816 |
| Innerrange® | Inception, Integriti |
| Honeywell® | <u>Ademco Vista-15</u>, <u>Ademco Vista-20</u>, <u>Ademco Vista-48</u> |
| Crow® | Runner 4/​8, Runner 8/​16 |

**<u>Souligné</u>** : centrales commandées directement par le transmetteur E16. Le firmware des centrales PARADOX commandées directement doit être en version V.4 ou supérieure.

\* Raccordez les centrales d’autres fabricants au transmetteur E16T.

### Caractéristiques techniques

| Paramètre | Description |
|-----------|-------------|
| Bornes à double usage [IN/​OUT] | 3, configurables en entrées de type NF ; NO ; NF/RFL ; NO/RFL ; NF/DRFL ; NO/DRFL (2,2 kΩ) ou en sorties de type collecteur ouvert (OC) jusqu’à 0,15 A, 30 VDC max. Extensible avec les modules d’extension de la série iO. |
| Tension d’alimentation | 10-18 V DC |
| Consommation | 100 mA (en veille) Jusqu’à 250 mA (pendant l’envoi de données) |
| Connexion Ethernet | IEEE802.3, 10 Base-T, prise RJ45 |
| Protocoles de transmission | TRK, DC-09_2007, DC-09_2012, TL150 |
| Chiffrement des messages | AES 128 |
| Mémoire | Jusqu’à 60 messages |
| Modification des paramètres | Avec le logiciel TrikdisConfig, à distance ou en local par le port USB Mini-B |
| Conditions d’utilisation | Température de -10 °C à 50 °C, humidité relative jusqu’à 80 % à +20 °C |
| Dimensions du transmetteur | 88 x 62 x 26 mm |
| Poids | 80 g |

### Éléments du transmetteur

1.  Voyants.

2.  Encoche d’ouverture du boîtier (face avant).

3.  Bornier pour les raccordements externes.

4.  Port USB Mini-B pour la programmation du transmetteur.

5.  Prise RJ45 de connexion Ethernet.

<img alt="Transmetteur E16, vue de face à gauche et vue arrière ouverte à droite. À gauche : 1 voyants ; 2 encoche d'ouverture du boîtier (face avant). À droite : 3 bornier pour les raccordements externes ; 4 port USB Mini-B pour la programmation du transmetteur ; 5 prise RJ45 de connexion Ethernet." src="./image4.webp" style="width:4.750009842519685in;height:2.853338801399825in" />

### Fonction des bornes

| Borne | Description |
|----------|-------------|
| +DC | Alimentation +10 V/​+18 V |
| -DC | Alimentation 0 V |
| CLK | Bornes du bus série pour le raccordement direct à la centrale |
| I/​O 1 | 1re borne d’entrée/sortie |
| I/​O 2 | 2e borne d’entrée/sortie |
| I/​O 3 | 3e borne d’entrée/sortie |
| COM | Borne commune (négatif) |
| A RS485 | Contact A du bus RS485 |
| B RS485 | Contact B du bus RS485 |

### Signalisation par voyants

| Voyant | État | Description |
|-----------|--------------|-------------|
| NETWORK | Éteint | Pas de connexion à un réseau informatique |
| NETWORK | Vert fixe | Le transmetteur est connecté à un réseau informatique |
| DATA | Éteint | Aucun événement en attente d’envoi |
| DATA | Vert fixe | Des événements non envoyés sont stockés dans la mémoire tampon |
| DATA | Vert clignotant | (Mode configuration) Transfert de données vers/depuis le transmetteur en cours |
| POWER | Éteint | L’alimentation est coupée ou débranchée |
| POWER | Vert fixe | L’alimentation est présente, avec une tension suffisante |
| POWER | Jaune fixe | La tension d’alimentation est insuffisante (≤ 11,5 V) |
| POWER | Vert fixe et jaune clignotant | (Mode configuration) Le transmetteur est prêt à être configuré |
| POWER | Jaune fixe | (Mode configuration) Pas de connexion avec l’ordinateur |
| TROUBLE | Éteint | Aucun problème de fonctionnement |
| TROUBLE | 1 clignotement rouge | Erreur de connexion au niveau « physique » (erreur d’état de la liaison PHY), vérifiez le câble LAN |
| TROUBLE | 2 clignotements rouges | Erreur DHCP |
| TROUBLE | 3 clignotements rouges | Erreur DNS |
| TROUBLE | 6 clignotements rouges | Pas de connexion avec le récepteur |
| TROUBLE | 7 clignotements rouges | Liaison perdue avec la centrale |
| TROUBLE | Rouge clignotant | (Mode configuration) Défaut de mémoire |
| TROUBLE | Rouge fixe | (Mode configuration) Le firmware est corrompu |

!!! note
    Les lignes marquées « (Mode configuration) » décrivent les voyants lorsque le transmetteur est en mode configuration. Pour vérifier le fonctionnement normal, débranchez d’abord le câble USB.

### Schéma fonctionnel d’utilisation du transmetteur E16

<img alt="Schéma fonctionnel : de la centrale d'alarme au transmetteur Ethernet E16, puis au routeur et à Internet. D'Internet, un chemin mène au serveur Protegus puis à un téléphone équipé de l'application Protegus ; un autre mène à un récepteur puis au logiciel de télésurveillance du centre de télésurveillance de la société de télésurveillance." src="./image5.webp" style="width:7.0875in;height:2.975in" />

!!! note
    Avant de commencer, assurez-vous de disposer des éléments suivants :
    
    1.  Câble USB (type Mini-B) pour la configuration.
    
    2.  Câble d’au moins 4 fils pour raccorder le transmetteur à la centrale.
    
    3.  Câble CRP2.4 pour raccorder le port série d’une centrale Paradox.
    
    4.  Tournevis plat de 2,5 mm.
    
    5.  Manuel d’installation de la centrale concernée.
    
    Commandez les composants nécessaires séparément auprès de votre distributeur local.

## Configuration rapide avec le logiciel *TrikdisConfig* 

1.  Téléchargez le logiciel de configuration **TrikdisConfig** sur [www.trikdis.com](http://www.trikdis.com) ([lien direct](https://drive.google.com/uc?export=download&id=1yXhcBs9oGJ6_qNTElp77_pmi1miGmpQV)) et installez-le.

2.  Ouvrez le boîtier de l’E16 avec un tournevis plat, comme indiqué ci-dessous :

    <img alt="Deux dessins montrent un tournevis plat inséré dans l'encoche d'ouverture du boîtier de l'E16, puis déplacé vers le bas pour libérer le capot avant. Un détail à part indique le connecteur USB Mini-B." src="./image6.webp" style="width:6.876680883639545in;height:1.850003280839895in" />

3.  Raccordez l’E16 à l’ordinateur avec un câble USB Mini-B.

4.  Lancez TrikdisConfig. Le logiciel reconnaît automatiquement le transmetteur raccordé et ouvre une fenêtre de configuration.

5.  Cliquez sur **Read [F4]** pour lire les paramètres du transmetteur. Si le code est demandé, saisissez dans la fenêtre qui s’affiche le code à 6 chiffres de l’administrateur ou de l’installateur.

Cette section décrit les paramètres à définir pour que le transmetteur commence à envoyer des événements au centre de télésurveillance (CMS) et pour que le système de sécurité puisse être commandé avec l’application Protegus2.

### Paramètres de connexion à l’application Protegus2 

**Dans la fenêtre « System settings » :**

<img alt="Fenêtre System settings de TrikdisConfig. Le repère 1 indique Security panel model réglé sur 4. PARADOX SP4000, S ; le repère 2 indique Remote Arm/Disarm coché ; le repère 3 indique Security panel PC download password réglé sur 4477." src="./image7.webp" style="width:7.086614173228346in;height:1.763779527559055in" />

1.  Sélectionnez le **Security panel model** de la centrale qui sera raccordée au transmetteur.

2.  Cochez **Remote Arm/Disarm** si vous voulez que les utilisateurs puissent commander la centrale dans l’application Protegus2 avec le code de leur clavier. Ce paramètre n’apparaît que pour les centrales commandées directement.

3.  Pour la commande directe des centrales Paradox et Texecom, saisissez le **Security panel PC download password**. Il doit correspondre au mot de passe saisi dans la centrale.

!!! note
    Pour que la commande directe de la centrale fonctionne, vous devez modifier les paramètres
    de la centrale. La procédure est décrite au chapitre **4 « Programmation de
    la centrale »**. Vous y trouverez comment modifier le **Security panel PC download/UDL password**.

**Dans la fenêtre « User reporting », onglet « PROTEGUS Cloud » :**

<img alt="Fenêtre User reporting de TrikdisConfig, onglet PROTEGUS Cloud. Les repères indiquent Enable connection coché et le champ PROTEGUS Cloud access Code masqué." src="./image8.webp" style="width:7.082677165354331in;height:1.7677165354330708in" />

4.  Cochez la case **Enable connection** pour activer la connexion à Protegus Cloud.

5.  Modifiez le **Protegus Cloud access Code** de connexion à Protegus2 si vous voulez que les utilisateurs le saisissent pour ajouter le système à l’application Protegus2 (mot de passe par défaut : 123456).

Une fois la configuration terminée, cliquez sur le bouton **Write [F5]** et débranchez le câble USB.

!!! note
    Pour en savoir plus sur les autres paramètres de l’E16 dans
    TrikdisConfig, voir le chapitre **6 « Description des fenêtres de TrikdisConfig »**.

### Paramètres de connexion au centre de télésurveillance 

**Dans la fenêtre « System settings » :**

<img alt="Fenêtre System settings de TrikdisConfig. Le repère 1 indique Object ID réglé sur 1122 ; le repère 2 indique Security panel model réglé sur 4. PARADOX SP4000, S." src="./image9.webp" style="width:7.086614173228346in;height:1.763779527559055in" />

1.  Saisissez le numéro **Object ID** (numéro de compte) fourni par le centre de télésurveillance (4 caractères, 0-9, A-F. **N’utilisez pas les Object ID FFFE et FFFF.**).

2.  Sélectionnez le **Security panel model** de la centrale qui sera raccordée au transmetteur.

**Dans la fenêtre « CMS reporting », réglages du « Primary channel » :**

<img alt="Fenêtre CMS reporting de TrikdisConfig. Primary channel : Communication type IP, Protocol TRK, TRK encryption key masquée, Domain or IP 155.14.178.152, Port 55448, TCP or UDP réglé sur TCP. Primary channel Backup : IP, TRK, clé masquée, Domain or IP 160.12.15.180, Port 44558, TCP. Parallel channel : Communication type Disable." src="./image10.webp" style="width:7.082677165354331in;height:3.5393700787401574in" />

3.  **Communication type** : sélectionnez le mode de connexion **IP**.

4.  **Protocol** : sélectionnez le type de protocole des messages d’événements : **TRK** (vers les récepteurs TRIKDIS), **DC-09_2007** ou **DC-09_2012** (vers les récepteurs universels), **TL150** (vers les récepteurs SUR-GARD).

5.  **TRK encryption key** : saisissez la clé de chiffrement définie dans le récepteur.

6.  **Domain or IP** : saisissez le domaine ou l’adresse IP du récepteur.

7.  **Port** : saisissez le numéro de port réseau du récepteur.

8.  **TCP or UDP** : choisissez le protocole de transmission des événements (**TCP** ou **UDP**).

!!! note
    Si vous avez choisi le protocole **DC-09**, saisissez en plus les numéros d’objet,
    de ligne et de récepteur dans l’onglet **Settings** de la fenêtre **CMS reporting**.

9. (Recommandé) Configurez les réglages **Primary channel Backup**.

10.  (Recommandé) Configurez le **Parallel channel** et ses réglages **Parallel channel Backup**.

Une fois la configuration terminée, cliquez sur **Write [F5]** et débranchez le câble USB.

!!! note
    Pour en savoir plus sur les autres paramètres de l’E16 dans
    TrikdisConfig, voir le chapitre **6 « Description des fenêtres de TrikdisConfig »**.

## Installation et raccordement 

### Schémas de raccordement du transmetteur à une centrale d’alarme 

Raccordez le transmetteur à la centrale en suivant l’un des schémas ci-dessous.

#### DSC

<img class="wiring-diagram" alt="Schéma de raccordement : Keybus de la centrale DSC vers l'E16. RED (+12V) vers +DC, BLK vers -DC, YEL vers CLK, GRN vers DATA." src="./wiring-dsc.webp" width="546" height="481" />

!!! note
    Par le Keybus, le transmetteur reçoit de la centrale l’état général des zones et ne peut pas en connaître le type (incendie, intrusion, fuite d’eau, etc.). Toutes les alarmes sont transmises comme alarme générale, Contact ID E130, et certains centres de télésurveillance traitent ces événements autrement que le type de zone réellement déclenché. L’E16 n’a pas de bornes TIP/RING. Pour transmettre les événements avec les codes Contact ID propres à la centrale (par exemple E110 pour une alarme incendie), utilisez un transmetteur qui se raccorde en même temps au Keybus et aux bornes TIP/RING de la centrale : GT, GT+ ou GET.

#### PARADOX

<img class="wiring-diagram" alt="Schéma de raccordement : port série de la centrale PARADOX vers l'E16 par le câble EX-CRP2.4 (commandé séparément). R (rouge, +12V) vers +DC, B (noir) vers -DC, Y (jaune) vers CLK, G (vert) vers DATA." src="./wiring-paradox.webp" width="650" height="456" />

#### CADDX

<img class="wiring-diagram" alt="Schéma de raccordement : bus clavier de la centrale CADDX vers l'E16. POS (+12V) vers +DC, COM vers -DC, DATA vers DATA ; CLK n'est pas utilisé." src="./wiring-caddx.webp" width="547" height="481" />

#### TEXECOM

<img class="wiring-diagram" alt="Schéma de raccordement : port série de la centrale TEXECOM vers l'E16 par le câble EX-CRP4 (commandé séparément). R (rouge, +12V) vers +DC, B (noir) vers -DC, BL (bleu) vers CLK, W (blanc) vers DATA." src="./wiring-texecom.webp" width="650" height="463" />

#### INNERRANGE INCEPTION

<img class="wiring-diagram" alt="Schéma de raccordement : Inner Range Inception vers l'E16. VOUT + (+12V) vers +DC ; VOUT 0V vers -DC, relié au fil noir du câble USB 993030USB ; fil vert du câble vers CLK et fil blanc vers DATA." src="./wiring-innerrange-inception.webp" width="627" height="467" />

#### INNERRANGE INTEGRITI

<img class="wiring-diagram" alt="Schéma de raccordement : Inner Range Integriti vers l'E16 par le câble INTG-996795. +DET (+13V) vers +DC, Port 0 GND 5 vers -DC, Rx 3 vers CLK, Tx 2 vers DATA." src="./wiring-innerrange-integriti.webp" width="555" height="454" />

#### Crow Runner 4/8, Runner 8/16

<img class="wiring-diagram" alt="Schéma de raccordement : bus clavier de la centrale Crow Runner 4/8 ou Runner 8/16 vers l'E16. POS (+12V) vers +DC, NEG vers -DC, CLK vers CLK, DATA vers DATA." src="./wiring-crow-runner.webp" width="548" height="505" />

#### Pyronix

<img class="wiring-diagram" alt="Schéma de raccordement : bus clavier de la centrale Pyronix vers l'E16. +AUX (+12V) vers +DC, -AUX vers -DC, KD vers DATA ; CLK n'est pas utilisé." src="./wiring-pyronix.webp" width="597" height="504" />

#### Honeywell Vista-20, Vista-48

<img class="wiring-diagram" alt="Schéma de raccordement : bus clavier de la centrale Honeywell Vista-20 ou Vista-48 vers l'E16. Borne 5 (+12V) vers +DC, borne 4 vers -DC, borne 7 vers CLK, borne 6 vers DATA." src="./wiring-honeywell-vista.webp" width="564" height="474" />

### Schéma de raccordement à la zone clé de la centrale 

Suivez ce schéma si la centrale est armée/désarmée par une sortie PGM de l’E16 qui active/désactive la zone clé de la centrale.

!!! note
    Le transmetteur E16 a 3 bornes universelles d’entrée/sortie qui peuvent
    être réglées en mode OUT (PGM). Les sorties (OUT) peuvent commander
    trois partitions du système de sécurité. Si vous voulez commander le système de
    cette façon, dans TrikdisConfig, dans la fenêtre « **System settings** »,
    décochez **Remote Arm/Disarm**. Les applications Protegus2 doivent être
    configurées avec les paramètres décrits au chapitre 5.2 « Paramètres
    supplémentaires pour armer/désarmer le système avec la zone clé de la centrale ».

<img alt="Schéma de raccordement : centrale vers l'E16. Keybus ou port série : RED (+12V) vers +DC, BLK vers -DC, YEL vers CLK, GRN vers DATA. Zones (à clé) : 1re partition vers I/O 1, 2e partition vers I/O 2, 3e partition vers I/O 3." src="./image16.webp" style="width:3.22250656167979in;height:2.720005468066492in" />

### Schémas de raccordement des entrées 

Le transmetteur a 3 bornes universelles d’entrée/sortie qui peuvent être réglées en mode entrée IN. Des circuits NF, NO, NO/RFL, NF/RFL, NO/DRFL, NF/DRFL peuvent être raccordés à la borne d’entrée. Réglage par défaut de l’entrée : NO. Le type d’entrée se modifie dans la fenêtre TrikdisConfig **IN/OUT -> Type.**

Raccordez l’entrée selon le type d’entrée choisi (NO, NF, NF/RFL, NO/RFL, NO/DRFL, NF/DRFL), comme indiqué dans les schémas ci-dessous :

#### Normalement ouvert (NO)

<img class="wiring-diagram" alt="Schéma de raccordement d'entrée : contact normalement ouvert (NO) entre COM et INx. Court-circuit - alarme, ouvert - rétablissement." src="./wiring-input-no.webp" width="296" height="256" />

#### Normalement fermé (NF)

<img class="wiring-diagram" alt="Schéma de raccordement d'entrée : contact normalement fermé (NF) entre COM et INx. Court-circuit - rétablissement, ouvert - alarme." src="./wiring-input-nc.webp" width="311" height="256" />

#### Normalement fermé avec résistance de fin de ligne de 2,2k (RFL 2,2k)

<img class="wiring-diagram" alt="Schéma de raccordement d'entrée : contact NF avec une résistance de fin de ligne de 2,2k en série entre COM et INx (RFL 2,2k). Court-circuit - alarme, ouvert - alarme, 2,2k - rétablissement." src="./wiring-input-nc-eol.webp" width="324" height="356" />

#### Normalement ouvert avec résistance de fin de ligne de 2,2k (RFL 2,2k)

<img class="wiring-diagram" alt="Schéma de raccordement d'entrée : contact NO avec une résistance de fin de ligne de 2,2k en parallèle entre COM et INx (RFL 2,2k). Court-circuit - alarme, ouvert - alarme, 2,2k - rétablissement." src="./wiring-input-no-eol.webp" width="315" height="430" />

#### Normalement ouvert avec résistance de fin de ligne de 2,2k et reconnaissance de l’autoprotection (DRFL)

<img class="wiring-diagram" alt="Schéma de raccordement d'entrée avec reconnaissance de l'autoprotection (DRFL) : entre COM et INx, un contact d'autoprotection et une résistance de 2,2k en série, puis le contact NO avec une seconde résistance de 2,2k à ses bornes. Court-circuit - autoprotection, ouvert - autoprotection, 2,2k - alarme, 3,3k-5,5k - rétablissement." src="./wiring-input-no-deol.webp" width="399" height="442" />

#### Normalement fermé avec résistance de fin de ligne de 2,2k et reconnaissance de l’autoprotection (DRFL)

<img class="wiring-diagram" alt="Schéma de raccordement d'entrée avec reconnaissance de l'autoprotection (DRFL) : entre COM et INx, un contact d'autoprotection et une résistance de 2,2k en série, puis le contact NF avec une seconde résistance de 2,2k à ses bornes. Court-circuit - autoprotection, ouvert - autoprotection, 2,2k - rétablissement, 3,3k-5,5k - alarme." src="./wiring-input-nc-deol.webp" width="398" height="442" />

!!! note
    Si vous devez raccorder davantage d’entrées ou de sorties au transmetteur,
    raccordez un module d’extension de sorties filaire ou sans fil de la série TRIKDIS iO. La méthode de raccordement est décrite dans le manuel du module iO et
    au chapitre **3.6 « Schémas de raccordement des modules d’extension de la série iO »**.

### Raccordement du câble LAN

<img alt="Schéma montrant la fiche d'un câble LAN dirigée vers le transmetteur E16." src="./image18.webp" style="width:2.7975054680664915in;height:2.2525043744531934in" />

### Schémas de raccordement d’un relais 

Avec les contacts d’un relais, vous pouvez commander (activer/désactiver) divers appareils électriques. La borne I/O du transmetteur doit être réglée en mode sortie (OUT).

<img alt="Schéma de raccordement : E16 vers un relais. Bobine : +DC vers une borne de la bobine, I/O x vers l'autre borne. Les bornes de contact du relais sont repérées NC, C et NO." src="./image19.webp" style="width:2.552505468066492in;height:0.9575021872265966in" />

### Schémas de raccordement des modules d’extension de la série iO

Si vous devez raccorder davantage d’entrées ou de sorties au transmetteur, ou si vous voulez raccorder une sonde de température, raccordez un module d’extension de sorties filaire ou sans fil de la série TRIKDIS iO. La configuration des modules d’extension raccordés à l’E16 est décrite au chapitre 6.7 « Fenêtre RS485 modules ».

<img alt="Schéma de raccordement : centrale vers E16, iO, iO-8 et iO-MOD. Alimentation (+12 V) : +AUX vers chaque +DC ; -AUX vers chaque -DC. RS485 : A RS485 de l'E16 vers chaque A (RS485) ; B RS485 vers chaque B (RS485). Sans fil : iO-MOD vers iO-WL, jusqu'à 300 m. Alimentation séparée 12-28 V DC, 0,5 A vers +DC et -DC de l'iO-WL. Sonde DS18B20 ou DS18S20 : Vdd+ vers +5 V, DQ vers 1-Wire, COM vers COM." src="./image20.webp" style="width:7.0875in;height:3.4944444444444445in" />

### Mise sous tension du transmetteur 

Pour démarrer le transmetteur, mettez sous tension l’alimentation de la centrale d’alarme. Les voyants du transmetteur E16 doivent indiquer ceci :

- le voyant « POWER » s’allume en vert lorsque l’alimentation est présente ;

- le voyant « NETWORK » s’allume en vert lorsque le transmetteur est connecté au réseau.

!!! note
    Si vous voyez une autre signalisation des voyants, elle indique un
    défaut. Diagnostiquez-le en suivant le tableau de signalisation des voyants du
    chapitre 1.6 « Signalisation par voyants ». / Si aucun voyant de l’E16
    ne s’allume, vérifiez l’alimentation et les raccordements.

## Programmation de la centrale 

Cette section décrit comment programmer la centrale d’alarme pour que le transmetteur E16 puisse lire les événements de la centrale et la commander à distance.

Pour activer la commande à distance de la centrale, vérifiez que la case **Remote Arm/Disarm** est cochée dans la fenêtre **« System settings »** de TrikdisConfig.

### DSC

Les centrales DSC n’ont pas besoin d’être programmées.

### PARADOX

Les centrales Paradox ne doivent être programmées que pour la commande directe avec Protegus. Vous n’avez pas besoin de programmer les centrales Paradox pour la lecture des événements.

Pour la commande à distance des centrales Paradox, vous devez définir un mot de passe de téléchargement PC. Ce mot de passe doit correspondre à celui défini dans la fenêtre **« System settings »** de TrikdisConfig, lorsque la case **Remote Arm/Disarm** a été cochée.

Pour définir ce mot de passe, avec le clavier raccordé à la centrale d’alarme :

- Pour les séries MAGELLAN et SPECTRA : allez à la case 911 et saisissez le mot de passe de téléchargement PC à 4 chiffres.

- Pour la série DIGIPLEX EVO : allez à la case 3012 et saisissez le mot de passe de téléchargement PC à 4 chiffres.

### TEXECOM

Les centrales Texecom doivent être programmées à la fois pour la lecture des événements et pour la commande à distance.

Vous devez définir le **UDL passcode** de la centrale Texecom. Ce mot de passe doit correspondre à celui défini dans la fenêtre **« System settings »** de TrikdisConfig, lorsque la case **Remote Arm/Disarm** a été cochée.

La centrale d’alarme peut être programmée avec le logiciel de Texecom, Wintex. Saisissez le **UDL passcode** (code à 4 chiffres) dans la fenêtre **Communication Options**, onglet **Options**.

Vous pouvez aussi programmer avec un clavier raccordé à la centrale d’alarme :

1.  Saisissez le code installateur à 4 chiffres et appuyez sur la touche [Menu] pour entrer dans le menu de programmation.

2.  Appuyez aussitôt sur la touche [9].

3.  Appuyez sur [7][6], puis sur [2]. Saisissez le **UDL passcode** à 4 chiffres (il doit correspondre au **PC login password** du transmetteur E16).

4.  Appuyez sur [Yes] et quittez la programmation en appuyant sur [Menu].

### UTC INTERLOGIX (CADDX)

La centrale doit être en version **V2** ou supérieure. Avec le clavier raccordé à la centrale d’alarme :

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

<img alt="Logiciel Innerrange Inception, page Alarm Reporting, groupe 3rd Party Device Configuration : case « Enable 3rd Party Device Reporting » cochée (en surbrillance), « 3rd Party Device Type » réglé sur Trikdis (en surbrillance), « Serial Port » réglé sur « Serial Port 1 (Plugged In, In Use By 3rd Party Device) » (en surbrillance)." src="./image21.webp" style="width:6.625984251968504in;height:3.2125984251968505in" />

1.  **Enable 3rd Party Device Reporting** : cochez cette case.

2.  **3rd Party Device Type** : choisissez « Trikdis ».

3.  **Serial port** : choisissez « Serial Port 1 (Plugged In, In Use By 3rd Party Device) ».

4.  Enregistrez les paramètres et quittez l’application.

La version de la centrale **Innerrange Integriti** doit être **19.1.0.36608** ou supérieure, et celle du logiciel professionnel **19.1.0.15396** ou supérieure.

Dans le programme de configuration de la centrale, indiquez le protocole de communication Trikdis. Format de données : Contact ID. Le port (TTL Port-0) de la centrale auquel le transmetteur E16 est raccordé a pour réglages 19200, 8, N, 1. Enregistrez les paramètres et quittez le programme.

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
        <img src="./protegus-web.webp" alt="Ouvrir l'application web" style="height:50px;">
      </a>
      <a href="https://apps.apple.com/us/app/protegus-2/id1555450252" target="_blank" style="display: inline-block;">
        <img src="./protegus-ios.webp" alt="Télécharger dans l'App Store" style="height:50px;">
      </a>
    </div>

2.  Connectez-vous avec votre nom d’utilisateur et votre mot de passe, ou inscrivez-vous et créez un nouveau compte.

!!! warning "Important"
    Avant d’ajouter l’E16 à Protegus2, vérifiez que :

    1.  « Protegus cloud » est activé. Voir le chapitre 6.4 « Fenêtre User reporting » ;

    2.  l’alimentation est raccordée (le voyant « POWER » est vert) ;

    3.  le transmetteur est enregistré sur le réseau (le voyant « NETWORK » est vert).
3. Touchez **Ajouter un système** (Add new system) et saisissez le numéro « *MAC* » de l’*E16*. Ce numéro figure sur l’appareil et sur l’étiquette de l’emballage. Touchez **Suivant** (Next).

![Application Protegus2, page « Scan QR code » d’ajout d’un système : champ Unique ID/IMEI vide, OR, bouton Scan QR Code, message « Scan the QR code or fill in the text field. » et dessin de l’étiquette du produit avec son code QR en évidence. Boutons : Cancel, Next.](./protegus-app/e16-add-system-qr-phone.webp){ .trik-mob-img }

4. Saisissez le **Nom** (Name) du système. Touchez **Suivant**.

![Application Protegus2, page « Add new system » : Name E16, un cercle Background colour et Time zone Europe/Vilnius. Boutons : Cancel, Next.](./protegus-app/e16-add-system-details-phone.webp){ .trik-mob-img }

### Paramètres supplémentaires pour armer/désarmer le système avec la zone clé de la centrale 

!!! warning "Important"
    La zone de la centrale à laquelle la sortie OUT de l’E16 est raccordée
    doit être réglée en mode zone clé.

Suivez les instructions ci-dessous si la centrale d’alarme est commandée par une sortie PGM de l’E16 qui active/désactive la zone clé de la centrale.

1.  Touchez **Continuer** (Continue).

![Application Protegus2, page « The system is not controlled remotely » : dessin d’un transmetteur à côté d’une personne perplexe, « What do you need to know! » et message indiquant que la sortie doit être raccordée à la borne d’entrée du système de sécurité et Protegus2 configurée pour armer ou désarmer le système. Bouton : Continue.](./protegus-app/e16-add-system-indirect-phone.webp){ .trik-mob-img }

2. Saisissez le **Nom de la partition** (Area name). Activez la commande de la sortie PGM par l’application Protegus2.
3. Sélectionnez **Impulsion** (Pulse) ou **Bistable** (Level), selon la configuration du type de zone clé. Si nécessaire, vous pouvez modifier l’intervalle d’**impulsion**.

4.  Touchez **Enregistrer** (Save).

![Application Protegus2, page « Add new area » : Area number 1, Area name Home, « Autoarm this area when arming area » Not used, « Autodisarm when disarming area » désactivé, « Control with Protegus2 » activé, Assigned Output PGM1, Pulse sélectionné avec Pulse interval in seconds 3, Level non sélectionné. Boutons : Cancel, Save.](./protegus-app/e16-add-system-area-phone.webp){ .trik-mob-img }

5. S’il existe une autre partition dans le système de sécurité, touchez **Cliquez pour ajouter une partition** (Click to add an area). La configuration de la sortie PGM est semblable à celle décrite ci-dessus.

6.  Une fois les réglages terminés, touchez le bouton **Sauter** (Skip).

![Application Protegus2, page « Areas » : partition Home, « Controlled with: PGM1 », avec un bouton de suppression ; en dessous, un bouton plus et « Click to add an area ». Boutons : Skip, Next.](./protegus-app/e16-add-system-area-list-phone.webp){ .trik-mob-img }

### Armement/désarmement du système d’alarme avec Protegus2 

1.  Dans l’écran d’accueil du système (System Home Screen), touchez l’icône d’état **Désactiver** (Disarm).

2.  *Protegus2* reçoit un message indiquant le changement d’état du système de sécurité, et l’icône d’état change.

![Écran d’accueil de l’application Protegus2 pour le système E16 : Online, partition Home avec l’état Unknown et les boutons Arm et Disarm, et un bouton de sortie PGM2.](./protegus-app/e16-add-system-dashboard-phone.webp){ .trik-mob-img }

## Description des fenêtres de TrikdisConfig

### Barre d’état de *TrikdisConfig*

Après avoir raccordé l’E16 et cliqué sur **Read [F4]**, ***TrikdisConfig*** affiche dans la barre d’état les informations sur l’appareil connecté :

<img alt="Barre d'état de TrikdisConfig : champ MAC/Unique ID, Status (reading done), Device (E16_1000), BL 1.00, FW 1.10 et HW 0.01. Elle affiche aussi les champs SN, State, HID et Administrator." src="./image33.webp" style="width:7.070866141732283in;height:0.5905511811023622in" />

| Élément       | Description                                        |
|---------------|----------------------------------------------------|
| MAC/​Unique ID | Numéro MAC de l’appareil                           |
| Status        | État de fonctionnement                             |
| Device        | Type d’appareil (E16 doit s’afficher)              |
| SN            | Numéro de série de l’appareil                      |
| BL            | Version du bootloader                              |
| FW            | Version du firmware de l’appareil                  |
| HW            | Version matérielle de l’appareil                   |
| State         | Mode de connexion au logiciel (par USB ou à distance) |
| Administrator | Niveau d’accès (affiché une fois le code d’accès validé) |

Après un appui sur **Read [F4]**, le logiciel lit et affiche les paramètres enregistrés dans l’***E16*.** Définissez les paramètres nécessaires d’après les descriptions des fenêtres de TrikdisConfig ci-dessous.

### Fenêtre « System settings »

<img alt="Fenêtre System settings de TrikdisConfig. General : Object ID 1122, modèle de centrale « 4. PARADOX SP4000, S » (tronqué dans le champ), Remote Arm/Disarm coché, mot de passe de téléchargement PC de la centrale 4477 et Time réglé sur Cloud application. Access : code administrateur 123456, code installateur 654321, Only an administrator can restore coché et les cinq options Allow installer to change cochées." src="./image34.webp" style="width:7.082677165354331in;height:3.062992125984252in" />

**Groupe de paramètres « General »**

- **Object ID** : si les événements sont envoyés au centre de télésurveillance (CMS), saisissez le numéro de compte fourni par le centre de télésurveillance (nombre hexadécimal de 4 caractères, 0-9, A-F. **N’utilisez pas les Object ID FFFE et FFFF.**).

- Sélectionnez le **Security Panel model** de la centrale qui sera raccordée au transmetteur.

- **Remote Arm/Disarm** : lorsque la case est cochée, l’E16 commande directement la centrale à distance. Ce paramètre n’apparaît que pour les centrales commandées directement. Pour la commande directe des centrales, vous devez modifier les paramètres de la centrale, comme décrit à la section 4 « Programmation de la centrale ».

  - **Security panel PC download password** : pour la commande directe des centrales Paradox et Texecom, vous devez saisir le mot de passe PC/UDL. Il doit correspondre au mot de passe saisi dans la centrale. La procédure pour modifier ce mot de passe est décrite à la section 4 « Programmation de la centrale »*.*

- **Time set** : sélectionnez le serveur utilisé pour la synchronisation de l’heure.

**Groupe de paramètres « Access »**

Lors de la configuration du transmetteur E16, il existe deux niveaux d’accès : administrateur et installateur :

- **Administrator code** : donne accès à tous les champs de configuration (code par défaut : 123456).

- **Installer code** : accès limité à la configuration du transmetteur (code par défaut : 654321).

- **Only an administrator can restore** : si la case est cochée, les paramètres d’usine ne peuvent être rétablis qu’en saisissant le code administrateur.

- **Allow installer to change** : l’administrateur peut préciser quels paramètres l’installateur peut modifier.

### Fenêtre « CMS reporting »

**Onglet « CMS settings »**

<img alt="Fenêtre CMS reporting de TrikdisConfig, onglet CMS settings. Primary channel et Primary channel Backup sont réglés sur Disable ; Parallel channel et Parallel channel Backup sont réglés sur IP avec Protocol TRK. Les quatre groupes de canaux affichent TCP sous TCP or UDP, des clés de chiffrement TRK masquées, et des champs Domain or IP et Port vides." src="./image35.webp" style="width:7.082677165354331in;height:4.019685039370079in" />

Le transmetteur envoie les événements au centre de télésurveillance par une connexion Internet (IP) filaire.

Les événements peuvent être envoyés par plusieurs canaux de communication. Les canaux de communication principal et parallèle peuvent fonctionner simultanément : le transmetteur peut ainsi envoyer les événements à deux récepteurs en même temps. Des canaux de secours peuvent être attribués aux canaux principal et parallèle ; ils sont utilisés lorsque la liaison par le canal principal ou parallèle est interrompue.

La communication est chiffrée et protégée par mot de passe. Un récepteur TRIKDIS est nécessaire pour recevoir les informations d’événements et les transmettre aux logiciels de télésurveillance :

- Pour une connexion par IP : récepteur logiciel IPcom Windows/Linux, récepteur matériel IP/SMS RL14 ou récepteur multicanal RM14.

**Groupe de paramètres « Primary channel »**

- **Communication type** : sélectionnez le mode de connexion au récepteur du centre de télésurveillance (IP).

- **Protocol** : sélectionnez le codage dans lequel les événements doivent être envoyés : **TRK** (vers les récepteurs TRIKDIS), **DC-09_2007** ou **DC-09_2012** (vers les récepteurs universels), **TL150** (vers les récepteurs SUR-GARD).

- **TRK encryption key** : clé de chiffrement des messages à 6 chiffres. La clé écrite dans le transmetteur doit correspondre à celle du récepteur.

- **Domain or IP** : saisissez le domaine ou l’adresse IP du récepteur.

- **Port** : saisissez le numéro de port réseau du récepteur.

- **TCP or UDP** : sélectionnez le protocole (TCP ou UDP) dans lequel les événements doivent être envoyés.

**Groupe de paramètres « Primary channel Backup »**

Activez le mode canal de secours pour envoyer les événements par le canal de secours si la liaison par le canal principal est perdue. Les paramètres du canal de secours sont les mêmes que ceux décrits ci-dessus.

**Groupe de paramètres « Parallel channel »**

Les événements sont transmis par ce canal en parallèle du premier canal. Lorsque le second canal est activé, les événements peuvent être envoyés simultanément à deux récepteurs (par exemple un centre de télésurveillance local et un centre centralisé). Les paramètres du canal parallèle sont les mêmes que ceux décrits ci-dessus.

<img alt="Fenêtre CMS reporting de TrikdisConfig, onglet Settings. Test period est activé à 24 h 0 min ; IP ping period est activé à 0 min 30 s. Receiver and line number indique 00 RR et 0 L ; Backup reporting after est de 2 fails ; Return from Backup after est de 1 min 30 s. DC-09 Settings indique Object ID 123456, line No 1 et receiver No 1." src="./image36.webp" style="width:7.078740157480315in;height:2.3661417322834644in" />

**Onglet « Settings », groupe de paramètres « Settings »**

- **Test period** : période de l’événement TEST qui sert à tester la liaison. Les événements de test sont envoyés sous forme de messages Contact ID et transmis au logiciel de télésurveillance.

- **IP ping period** : période d’envoi des signaux PING internes (heartbeat). Ces messages ne sont envoyés que par le canal IP. Le récepteur ne transmet pas les messages PING au logiciel de télésurveillance, pour éviter de le surcharger. Une notification n’est envoyée au logiciel de télésurveillance que si le récepteur ne reçoit pas les messages PING de l’appareil dans le délai défini.

  Par défaut, la notification *Connexion perdue* est transmise au logiciel de télésurveillance si le récepteur ne reçoit pas de message PING pendant une durée trois fois supérieure à celle définie dans l’appareil. Par exemple, si la période PING est réglée sur 3 minutes, le récepteur transmet la notification *Connexion perdue* s’il ne reçoit pas de message PING dans un délai de 9 minutes.

  Les messages PING maintiennent la session de communication active entre l’appareil et le récepteur. Une session active est nécessaire pour la connexion à distance, la commande et la configuration de l’appareil. Nous recommandons de régler la période PING sur 5 minutes au maximum.

- **Backup reporting after** : nombre de tentatives d’envoi infructueuses par le canal principal (Primary channel). Si l’appareil échoue ce nombre de fois, il se connecte pour transmettre les messages par le canal de secours (Backup channel).

- **Return from backup after** : délai après lequel l’E16 tente de se reconnecter et de transmettre les messages par le canal principal.

**Groupe de paramètres « DC-09 settings »**

Ces paramètres s’affichent lorsque le protocole **DC-09_2007** ou **DC-09_2012** est choisi dans le champ **Protocol** d’un canal de communication, pour l’envoi des événements aux récepteurs universels.

- **Object ID in DC-09** : saisissez le numéro d’objet. <u>Le numéro d’objet saisi dans ce champ est utilisé si le codage DC-09 est choisi</u>. Il est possible de saisir un nombre hexadécimal de 3 à 16 caractères. Ce numéro est fourni par le centre de télésurveillance.

- **DC-09-line No.** : saisissez le numéro de ligne du récepteur.

- **DC-09 receiver No.** : saisissez le numéro du récepteur.

### Fenêtre « User reporting »

**Onglet « PROTEGUS Cloud »**

<img alt="Fenêtre User reporting de TrikdisConfig, onglet PROTEGUS Cloud. Enable connection est coché et le champ PROTEGUS Cloud access Code est rempli." src="./image37.webp" style="width:7.082677165354331in;height:1.7677165354330708in" />

Le service Protegus permet aux utilisateurs de surveiller et de commander le transmetteur à distance. Pour en savoir plus sur le service Protegus, consultez [www.protegus.app](https://www.protegus.app).

**Groupe de paramètres « Protegus Cloud »**

- **Enable connection** : active le service Protegus ; l’E16 peut alors échanger des données avec l’application Protegus2 et être configuré à distance avec ***TrikdisConfig*.**

- **Protegus Cloud access Code** : code à 6 chiffres pour la connexion à l’application Protegus2 (par défaut : 123456).

### Fenêtre « Ethernet settings »

<img alt="Fenêtre Ethernet settings de TrikdisConfig. Use DHCP est coché. Static IP 0.0.0.0, Subnet mask 255.255.255.0, Default gateway 0.0.0.0, DNS 1 8.8.8.8 et DNS 2 8.8.4.4." src="./image38.webp" style="width:7.086614173228346in;height:2.2283464566929134in" />

**Groupe de paramètres « Ethernet settings »**

- **Use DHCP** : cochez la case pour que le transmetteur s’enregistre automatiquement sur le réseau. Si l’enregistrement automatique échoue, vous devrez saisir les paramètres manuellement :
- **Static IP** : adresse IP statique, lorsque le mode d’enregistrement manuel est défini.

- **Subnet mask** : masque de sous-réseau, lorsque le mode d’enregistrement manuel est défini.

- **Default gateway** : adresse de la passerelle, lorsque le mode d’enregistrement manuel est défini.
- **DNS1, DNS2** : (Domain Name System) désigne le serveur qui fournit l’adresse IP d’un domaine. Utilisé lorsqu’un domaine (et non une adresse IP) est saisi dans le champ **Domain or IP** du canal de communication. Le serveur DNS de Google est défini par défaut.

### Fenêtres « IN/OUT »

<img alt="Fenêtre IN/OUT de TrikdisConfig. La borne 1 est Disabled ; la borne 2 est IN avec Type NO ; la borne 3 a son menu Function ouvert avec OUT sélectionné. Les lignes IN2_ALARM et IN2_TAMPER ont la transmission des événements et des rétablissements activée, avec les codes Contact ID 130 et 144, Part. 99 et Zone 002." src="./image39.webp" style="width:7.086614173228346in;height:2.452755905511811in" />

Le transmetteur a 3 bornes universelles (entrée/sortie). Le tableau permet de définir le mode de fonctionnement de la borne (Off, IN, OUT). Pour une entrée, il faut préciser le type de circuit raccordé : NF, NO, NO/RFL, NF/RFL, NO/DRFL, NF/DRFL.

Des détecteurs supplémentaires peuvent être raccordés aux entrées du transmetteur. Lorsque le détecteur se déclenche, le transmetteur envoie un message d’événement. Un code Contact ID est attribué à l’entrée ; il est envoyé au centre de télésurveillance et à Protegus2.

- **Enable** : champs d’événement cochés pour lesquels des messages seront envoyés au centre de télésurveillance et à Protegus2.

- **E/R** : choisissez le type d’événement envoyé lorsque l’entrée est déclenchée : **Event** ou **Restore**.

- **CID** : saisissez le code d’événement ou laissez la valeur par défaut. Le code d’événement saisi est envoyé à Protegus2 et au centre de télésurveillance.

- **Part.** : saisissez le numéro de partition envoyé lors d’un événement interne et lors du rétablissement du système.

- **Zone** : saisissez le numéro de zone envoyé lors d’un événement interne et lors du rétablissement du système.

### Fenêtre « RS485 modules »

**Onglet « Modules list »**

Les modules d’extension de la série iO peuvent être raccordés au transmetteur pour ajouter des entrées, des sorties et des bus série pour sondes de température. Les modules d’extension raccordés doivent être ajoutés au tableau **Modules list**.

<img alt="Fenêtre RS485 modules de TrikdisConfig, onglet Modules list. Le tableau comporte les colonnes ID, Module Type et Serial No. Le menu Module Type est ouvert, avec Expander iO-8 en surbrillance." src="./image40.webp" style="width:7.078740157480315in;height:2.141732283464567in" />

- **Module type** : sélectionnez dans la liste le module raccordé au transmetteur par le bus RS485.

- **Serial No** : saisissez le numéro de série du module (6 chiffres), indiqué sur les étiquettes du boîtier du module et de son emballage.

Allez à **RS485 modules** → **Module.**

**Onglets « Module »**

Après l’ajout du module d’extension au transmetteur comme décrit ci-dessus, un nouvel onglet avec les paramètres de ce module apparaît dans la fenêtre **RS485 modules**. Cet onglet porte un numéro. Les paragraphes ci-dessous décrivent les paramètres des modules d’extension iO-8 et iO.

**Fenêtre des paramètres du module d’extension iO-8**

<img alt="Fenêtre RS485 modules de TrikdisConfig, onglet Module 1 pour l'Expander iO-8. Input Count est 3 et Show Object ID est décoché. BUS_FAULT a le code Contact ID 333 ; INPUT1, INPUT2 et INPUT3 ont le code 130, Part. 91 et les zones 001, 002 et 003. La transmission des événements et des rétablissements est activée pour les quatre lignes ; les entrées affichent Object Input type NO." src="./image41.webp" style="width:7.082677165354331in;height:2.52755905511811in" />

Le module d’extension iO-8 a 8 bornes universelles (entrée/sortie). Jusqu’à quatre modules iO-8 peuvent être raccordés.

- **Input Count** : sélectionnez le nombre de bornes à régler en mode entrée (IN). Les autres bornes deviennent des sorties (OUT).

Les paramètres des sorties commandables se définissent directement dans l’application Protegus2. Vous y attribuez une sortie à l’armement/désarmement du système d’alarme ou à la commande à distance d’appareils.

Dans le tableau, vous pouvez attribuer aux entrées des codes Contact ID d’événement et de rétablissement. Après le déclenchement de l’entrée, le transmetteur envoie un événement avec le code défini au récepteur du centre de télésurveillance et à l’application Protegus2.

**Code Contact ID d’événement :**

- **Enable** : autorise l’envoi d’un message lorsque l’entrée est déclenchée.

- **E/R** : choisissez le type d’événement envoyé lorsque l’entrée est déclenchée : **Event** ou **Restore**.

- **CID** : attribuez un code Contact ID d’événement à l’entrée.

- **Part.** : attribuez la partition à l’entrée. Elle est définie automatiquement : si le n° du module est 1, la partition est 91 ; si le n° du module est 4, la partition est 94.

- **Zone** : définissez le numéro de zone de l’entrée.

**Code Contact ID de rétablissement :**

- **Enable** : autorise l’envoi d’un message lorsque l’entrée est rétablie.

- **E/R** : choisissez le type d’événement envoyé lorsque l’entrée est rétablie : **Restore** ou **Event**.

- **CID** : attribuez le code Contact ID de rétablissement à l’entrée.

- **Part.** : attribuez la partition à l’entrée. Elle est définie automatiquement : si le n° du module est 1, la partition est 91 ; si le n° du module est 4, la partition est 94.

- **Zone** : définissez le numéro de zone de l’entrée.

- **Input type** : sélectionnez le type de l’entrée (NO ou NF).

**Fenêtre des paramètres du module d’extension iO**

<img alt="Fenêtre RS485 modules de TrikdisConfig, onglet Module 1 pour l'Expander iO. Input IN1 type est NO, Max °C(T1) est 30 et Min °C(T2) est 15. Relay control indique If TT1 AND None then OFF for 0 h 0 min 0 s. La transmission des événements et des rétablissements est activée pour INPUT, HIGH_TEMPERATURE, LOW_TEMPERATURE et BUS_FAULT, avec les codes Contact ID 130, 158, 159 et 333. Chaque ligne affiche Part. 91 et Zone 001." src="./image42.webp" style="width:7.086614173228346in;height:3.2283464566929134in" />

Le module d’extension iO a : des bornes pour 1 entrée, 1 sortie (contacts de relais) et un bus série 1-Wire pour le raccordement de sondes de température.

La sortie relais peut être commandée selon des conditions logiques (AND, OR, XOR).

- **Input IN1 type** : définissez le type de l’entrée (NO ou NF).

- **Max <sup>◦</sup>C(T1)** : lorsque la température dépasse cette valeur, un message d’événement est généré. Pour qu’un message d’événement soit généré, il doit être activé dans le tableau.

- **Min <sup>◦</sup>C(T2)** : lorsque la température passe sous cette valeur, un message d’événement est généré. Pour qu’un message d’événement soit généré, il doit être activé dans le tableau.

- **Relay control** : définissez les conditions logiques (AND, OR, XOR) selon lesquelles la sortie relais est commandée.

Dans le tableau, vous pouvez attribuer aux entrées des codes Contact ID d’événement et de rétablissement. Après le déclenchement d’une entrée, le transmetteur envoie un événement avec le code défini au récepteur du centre de télésurveillance et à l’application Protegus2. Procédez comme décrit plus haut pour la **fenêtre des paramètres du module d’extension iO-8**.

### Fenêtre « Event summary » 

Vous pouvez ici activer, désactiver et modifier les messages internes envoyés par votre appareil. Désactiver un message interne ici empêche son envoi, quels que soient les autres paramètres.

<img alt="Fenêtre Event summary de TrikdisConfig. COMMUNICATION événement et rétablissement sont désactivés, code 350. POWER événement et rétablissement sont activés, code 302. Les événements REMOTE_FINISHED, REMOTE_STARTED, START et TEST sont activés avec les codes 412, 411, 700 et 602. La partition affichée (Part.) est 99 et la zone 999." src="./image43.webp" style="width:7.090551181102362in;height:1.9448818897637796in" />

- **COMMUNICATION** : message d’erreur de liaison entre la centrale et l’E16.

- **POWER** : message de tension d’alimentation faible.

- **REMOTE_STARTED** : message de connexion à distance pour configurer l’E16 avec TrikdisConfig.

- **REMOTE_FINISHED** : message de fin de la connexion de configuration à distance avec TrikdisConfig.

- **START** : message de connexion de l’E16 au réseau.

- **TEST** : message de test cyclique.

!!! note
    Pour activer les messages TEST cycliques et régler leur période, allez à **CMS
    reporting -> Settings -> Test period**.

- **Enable** : lorsque la case est cochée, l’envoi des messages est activé.

Vous pouvez modifier le code Contact ID de chaque événement, ainsi que le numéro de zone et de partition.

### Rétablissement des paramètres d’usine

Pour rétablir les paramètres d’usine du transmetteur, cliquez sur le bouton **Restore** dans la fenêtre de TrikdisConfig.

<img alt="Section Default settings de TrikdisConfig avec le bouton Restore entouré en rouge. Le champ MAC/Unique ID et l'état de l'appareil apparaissent en dessous." src="./image44.webp" style="width:7.086614173228346in;height:0.9803149606299213in" />

## Configuration à distance

!!! warning "Important"
    La configuration à distance ne fonctionne que si :

    1.  « Protegus cloud » est activé. La procédure d’activation du cloud est
        décrite à la section 6.4 « Fenêtre User reporting » ;

    2.  l’alimentation est raccordée (le voyant « POWER » est vert) ;

    3.  le transmetteur est enregistré sur le réseau (le voyant « NETWORK » est vert).

1.  Lancez le logiciel de configuration TrikdisConfig.

2.  Dans la section **Remote access**, saisissez le numéro **MAC** du transmetteur. Ce numéro figure sur l’appareil et sur l’étiquette de l’emballage.

<img alt="Section Remote access de TrikdisConfig. Le champ Unique ID et le bouton Configure sont entourés en rouge ; le champ System Name est à côté." src="./image45.webp" style="width:7.0078740157480315in;height:1.0393700787401574in" />

3. (Facultatif) dans le champ **System name**, saisissez le nom voulu pour l’E16 correspondant à cet Unique ID.

4.  Appuyez sur **Configure**.

5.  Dans la nouvelle fenêtre, cliquez sur **Read [F4]**. Si le code est demandé, saisissez le code administrateur ou installateur*.* Pour enregistrer le mot de passe, cochez **Remember password**.

6.  Définissez les paramètres nécessaires et, une fois terminé, cliquez sur **Write [F5]**.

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
    automatiques du firmware. Dans ce cas, vous devrez reconfigurer votre
    antivirus.

Le firmware du transmetteur peut aussi être mis à jour ou changé manuellement. Après une mise à jour, tous les paramètres précédemment définis restent inchangés. Lors de l’écriture manuelle du firmware, il est possible de passer à une version plus récente ou plus ancienne. Pour effectuer la mise à jour :

1.  Lancez ***TrikdisConfig**.*

2.  Raccordez le transmetteur à l’ordinateur par un câble USB, ou connectez-vous au transmetteur à distance.

    - Si une version plus récente du firmware existe, le logiciel propose de télécharger le fichier de cette version.

3.  Sélectionnez la branche de menu **Firmware**.

<img alt="Fenêtre Firmware de TrikdisConfig pour E16_1000. Firmware est sélectionné dans le menu ; le chemin du fichier est vide, Open firmware est disponible, Update (F12) est grisé et la progression est à 0 %." src="./image46.webp" style="width:7.086614173228346in;height:3.1653543307086616in" />

4. Appuyez sur **Open firmware** et sélectionnez le fichier de firmware voulu. Si vous n’avez pas le fichier, les <u>utilisateurs enregistrés</u> peuvent télécharger le fichier de firmware le plus récent sur [www.trikdis.com](http://www.trikdis.com), dans la section de téléchargement du transmetteur E16.

5.  Appuyez sur **Update [F12]**.

6.  Attendez la fin de la mise à jour.

## Exigences de sécurité

Le transmetteur doit être installé et entretenu par du personnel qualifié.

Avant l’installation, lisez attentivement ce manuel afin d’éviter des erreurs pouvant entraîner un dysfonctionnement, voire endommager l’équipement.

Coupez l’alimentation avant d’effectuer tout raccordement électrique.

Les changements, modifications ou réparations non autorisés par le fabricant entraînent la perte de vos droits au titre de la garantie.

<img alt="Symbole de la poubelle à roues barrée (DEEE), indiquant que l'appareil doit être éliminé séparément des déchets ménagers." src="./image2.webp" style="width:0.3937007874015748in;height:0.4448818897637795in" />Respectez la réglementation locale et ne jetez pas votre système d’alarme hors d’usage ni ses composants avec les autres déchets ménagers.

<div style="text-align: center;">
  <img src="./image1.webp" alt="Face avant du transmetteur Ethernet TRIKDIS E16. Les voyants sont NETWORK, DATA, POWER et TROUBLE ; les bornes sont +DC, -DC, CLK, DATA, I/O 1, I/O 2, I/O 3, COM, A RS485 et B RS485. Étiquette d'alimentation : 10–18 VDC, 0,25 A max." width="400">
</div>

## Annexe

Le transmetteur peut fonctionner avec un récepteur SUR-GARD. Il convertit les codes Contact ID reçus de la centrale d’alarme en codes SIA.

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
