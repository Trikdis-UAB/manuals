# Transmetteur Ethernet E16T

<div style="text-align: center;">
  <img src="./image1.webp" alt="Face avant du transmetteur TRIKDIS E16T, avec les voyants NETWORK, DATA, POWER, TROUBLE et LINE. Les bornes du bas sont repérées + DC, - DC, TIP, RING, T-1 / IN1, R-1 / IN2, OUT, COM, A 485 et B 485 ; l'étiquette d'alimentation indique 10-18 V, 0,5 A max." width="400">
</div>


## Description

Le transmetteur E16T complète les centrales d’alarme équipées d’un transmetteur téléphonique : il envoie et gère les événements par une connexion Internet filaire.

Le transmetteur peut envoyer au récepteur du centre de télésurveillance (CMS) les informations complètes sur les événements.

Le transmetteur fonctionne avec les applications Protegus. Avec Protegus, les utilisateurs commandent leur système d’alarme à distance et reçoivent des notifications sur les événements. L’application Protegus fonctionne avec tous les systèmes de sécurité d’autres fabricants auxquels l’E16T est raccordé. Le transmetteur peut envoyer les messages au centre de télésurveillance et fonctionner avec Protegus en même temps.

L’E16T est raccordé par 2 fils au transmetteur téléphonique de la centrale pour recevoir les messages d’événements transmis par tonalités DTMF avec le protocole Contact ID.

### Caractéristiques

**Se raccorde au transmetteur téléphonique de la centrale :**

- Le transmetteur peut être raccordé au transmetteur téléphonique de la centrale par 2 ou 4 fils.

- Avec un raccordement par 4 fils, la ligne téléphonique entre la centrale et le transmetteur est surveillée.

Envoie les événements au récepteur du centre de télésurveillance :

- Envoie les événements aux récepteurs logiciels ou matériels TRIKDIS, qui fonctionnent avec tout logiciel de télésurveillance.

- Peut envoyer les messages d’événements aux récepteurs SIA DC-09.

- Surveille la liaison en interrogeant le récepteur IP toutes les 30 secondes (ou selon la période définie par l’utilisateur).

- Canal de secours, utilisé en cas de perte de la liaison avec le canal principal.

- Lorsque le service Protegus est activé, les événements sont d’abord remis au centre de télésurveillance, puis seulement envoyés aux utilisateurs de l’application.

<img alt="Face avant du transmetteur TRIKDIS E16T, avec les voyants NETWORK, DATA, POWER, TROUBLE et LINE. Les bornes du bas sont repérées + DC, - DC, TIP, RING, T-1 / IN1, R-1 / IN2, OUT, COM, A 485 et B 485 ; l'étiquette d'alimentation indique 10-18 V, 0,5 A max." src="./image1.webp" style="width:2.3622047244094486in;height:3.232283464566929in" />

**Fonctionne avec l’application Protegus :**

- Notifications « *push* » et sonores spéciales pour signaler les événements.

- Armement/désarmement du système à distance.

- Commande à distance des appareils raccordés (éclairage, portails, ventilation, chauffage, arrosage, etc.).

- Droits d’utilisation différents pour l’administrateur, l’installateur et l’utilisateur.

**Avertit les utilisateurs :**

- Les utilisateurs peuvent être avertis des événements par l’application Protegus.

**Sorties et entrées commandables :**

- 1 sortie, commandée par :

  - l’application Protegus.

- 2 entrées, type au choix : NF ; NO ; RFL.

**Configuration rapide :**

- Les paramètres peuvent être enregistrés dans un fichier et écrits rapidement dans d’autres transmetteurs.

- Deux niveaux d’accès pour configurer l’appareil : administrateur du centre de télésurveillance et installateur.

- Configuration et mises à jour du firmware à distance.

### Caractéristiques techniques

| Paramètre | Description |
|:---|----|
| Tension d’alimentation | 10-18 V DC |
| Consommation | Jusqu’à 0,5 A |
| Connexion Ethernet | IEEE802.3, 10 Base-T, prise RJ45 |
| Contenu du paquet de données | Codes au format Contact ID |
| Mémoire | Jusqu’à 100 messages |
| Entrées | 2, type NF/​NO/​RFL 2,2 kΩ |
| Sortie | 1 de type OC, tension commutée jusqu’à 30 V et courant jusqu’à 0,15 A |
| Conditions d’utilisation | Température de -10 °C à 50 °C, humidité relative jusqu’à 80 % à +20 °C |
| Dimensions | 88 x 62 x 25 mm |
| Poids | 80 g |

### Éléments du transmetteur

1.  Voyants.

2.  Encoche d’ouverture du boîtier (face avant).

3.  Bornier pour les raccordements externes.

4.  Port USB Mini-B pour la programmation du transmetteur.

5.  Prise RJ45 de connexion Ethernet.


### Fonction des bornes

| Borne | Description |
|----|----|
| +DC | Borne d’alimentation (positif 10-18 V DC) |
| -DC | Borne d’alimentation (négatif 10-18 V DC) |
| TIP | Borne à raccorder à la borne TIP de la centrale d’alarme |
| RING | Borne à raccorder à la borne RING de la centrale d’alarme |
| T-1 /​ IN1 | Borne de surveillance de la ligne téléphonique ou borne d’entrée, type au choix : NF ;​ NO ;​ RFL |
| R-1 /​ IN2 | Borne de surveillance de la ligne téléphonique ou borne d’entrée, type au choix : NF ;​ NO ;​ RFL |
| OUT | Borne de sortie (type OC), courant jusqu’à 0,15 A |
| COM | Borne commune (négatif) |
| A 485 | Contact A du bus *RS485* |
| B 485 | Contact B du bus *RS485* |

### Signalisation par voyants

| Voyant | État | Description |
|-----------|--------------|-------------|
| NETWORK | Vert fixe | Le transmetteur est connecté à Internet |
| NETWORK | Éteint | Pas de connexion au réseau local |
| DATA | Jaune fixe | Des événements non envoyés sont stockés dans la mémoire tampon |
| DATA | Vert clignotant | Des messages sont envoyés par la centrale d’alarme |
| POWER | Vert clignotant | L’alimentation est présente, avec une tension suffisante |
| POWER | Jaune clignotant | La tension d’alimentation est insuffisante (≤ 11,5 V) |
| TROUBLE | Rouge fixe | Problème de connexion au réseau local |
| TROUBLE | Éteint | Aucun problème de fonctionnement |
| LINE | Vert fixe | La centrale a décroché la ligne |

### Schéma fonctionnel d’utilisation du transmetteur E16T

<img alt="Schéma fonctionnel : de la centrale d'alarme au transmetteur Ethernet E16T, puis au routeur et à Internet. D'Internet, un chemin mène au serveur Protegus puis à un téléphone équipé de l'application Protegus ; un autre mène à un récepteur puis au logiciel de télésurveillance du centre de télésurveillance de la société de télésurveillance." src="./image4.webp" style="width:7.086805555555555in;height:2.975in" />

!!! note
    Avant de commencer, assurez-vous de disposer des éléments suivants :
    
    1.  Câble USB (type Mini-B) pour la configuration.
    
    2.  Câble Ethernet « CAT-5 » (100 m maximum).
    
    3.  Câble d’au moins 4 fils pour raccorder le transmetteur à la centrale d’alarme.
    
    4.  Tournevis plat.
    
    5.  Manuel d’installation de la centrale à laquelle le transmetteur TRIKDIS sera raccordé.
    
    Commandez les composants manquants séparément auprès de votre distributeur local.

## Configuration rapide avec le logiciel *TrikdisConfig*

1.  Téléchargez le logiciel de configuration **TrikdisConfig** sur [www.trikdis.com](http://www.trikdis.com) ([lien direct](https://drive.google.com/uc?export=download&id=1yXhcBs9oGJ6_qNTElp77_pmi1miGmpQV)) et installez-le.

2.  Ouvrez le boîtier de l’E16T avec un tournevis plat, comme indiqué ci-dessous :

<img alt="Deux dessins montrent un tournevis plat inséré dans la petite encoche du bord supérieur du capot de l'E16T. Le premier dessin comporte une flèche dirigée vers la gauche, le second une flèche dirigée vers le bas à côté du tournevis. Un détail à part indique le connecteur USB Mini-B." src="./image5.webp" style="width:5.503937007874016in;height:1.4803149606299213in" />

3.  Raccordez l’E16T à l’ordinateur avec un câble USB Mini-B.

4.  Lancez TrikdisConfig. Le logiciel reconnaît automatiquement le transmetteur raccordé et ouvre une fenêtre de configuration.

5.  Cliquez sur **Read [F4]** pour lire les paramètres du transmetteur. Si le code est demandé, saisissez dans la fenêtre qui s’affiche le code à 6 chiffres de l’administrateur ou de l’installateur.

Cette section décrit les paramètres à définir pour que le transmetteur commence à envoyer des événements au centre de télésurveillance et pour que la centrale d’alarme puisse être commandée avec l’application Protegus.

### Paramètres de connexion à l’application Protegus

**Dans la fenêtre « System Settings » :**

<img alt="Fenêtre System settings de TrikdisConfig pour l'E16T. Le repère 1 indique Security panel model réglé sur INTERFACE DTMF." src="./image6.webp" style="width:7.090551181102362in;height:1.8937007874015748in" />

1.  Sélectionnez le **Security panel model** de la centrale qui sera raccordée au transmetteur.

**Dans la fenêtre « Reporting », onglet « Protegus Service » :**

<img alt="Fenêtre Reporting de TrikdisConfig pour l'E16T, onglet PROTEGUS service. Le repère 2 indique la case Enable connection cochée ; le repère 3 indique le champ Service code masqué." src="./image7.webp" style="width:7.082677165354331in;height:1.779527559055118in" />

2.  Cochez la case **Enable connection** du service Protegus.

3.  Modifiez le **Service code** de connexion à Protegus si vous voulez que les utilisateurs le saisissent pour ajouter le système dans l’application Protegus (code d’usine : 123456).

Une fois la configuration terminée, cliquez sur le bouton **Write [F5]** et débranchez le câble USB.

!!! note
    Pour en savoir plus sur les autres paramètres de l’E16T dans
    TrikdisConfig, voir le chapitre 7 « Description des fenêtres de TrikdisConfig ».

### Paramètres de connexion au centre de télésurveillance

**Dans la fenêtre « System settings » :**

<img alt="Fenêtre System settings de TrikdisConfig pour l'E16T. Le repère 1 indique Account number E102 ; le repère 2 indique Security panel model INTERFACE DTMF." src="./image8.webp" style="width:7.078740157480315in;height:1.8818897637795275in" />

1.  Saisissez le **Account number** (numéro de compte) fourni par le centre de télésurveillance (4 caractères, 0-9, A-F. **N’utilisez pas les Object ID FFFE et FFFF.**).

2.  Sélectionnez le **Security panel model** de la centrale qui sera raccordée au transmetteur.

**Dans la fenêtre « Reporting », réglages du canal « Primary » :**

<img alt="Fenêtre Reporting de TrikdisConfig pour l'E16T, onglet CMS Reporting. Les repères 3 à 8 indiquent, pour Primary : Enable coché, Remote Host 0.0.0.0, Remote Port 0, TCP or UDP réglé sur TCP, PING Time coché à 30 et une Encryption key masquée. Le repère 9 regroupe les réglages Backup : Enable coché, Remote Host 0.0.0.0, Remote Port 0, TCP, PING Time décoché à 30 et une Encryption key masquée. Les repères 10 à 14 indiquent TCP protocol TRK03, Encryption enabled décoché, une clé de chiffrement DC-09 remplie de zéros, et les champs DC-09 receiver No. et DC-09 line No. vides." src="./image9.webp" style="width:7.082677165354331in;height:4.059055118110236in" />

3.  **Enable** : active le canal de communication principal.

4.  **Remote Host** : saisissez l’adresse IP du récepteur.

5.  **Remote Port** : saisissez le numéro de port réseau du récepteur.

6.  **TCP or UDP** : choisissez le protocole de transmission des événements (**TCP** ou **UDP**).

7.  **PING Time** : période d’envoi du signal PING.

8.  **Encryption key** : saisissez la clé de chiffrement définie dans le récepteur.

9.  (Recommandé) Configurez les réglages du canal **Backup**.

10. **TCP protocol** : sélectionnez le protocole de codage utilisé : TRK (pour les récepteurs TRIKDIS), DC-09_2007 ou DC-09_2012 (pour les récepteurs universels).

11. **Encription enabled** : si le protocole TCP SIA DC09_2012 est sélectionné, le chiffrement peut être activé.

12. **DC-09 encryption key** : saisissez la clé de chiffrement définie dans le récepteur.

13. **DC-09 receiver No.** : saisissez le numéro du récepteur.

14. **DC-09 line No.** : saisissez le numéro de ligne du récepteur.

!!! note
    Si vous avez choisi le codage DC-09 pour la transmission des messages, saisissez en plus
    les numéros d’objet, de ligne et de récepteur dans la fenêtre « Reporting », onglet
    « Settings ».

**Dans la fenêtre « Reporting », onglet « Protegus Service » :**

<img alt="Fenêtre Reporting de TrikdisConfig pour l'E16T, onglet PROTEGUS service. Le repère 15 indique la case Enable connection cochée ; le repère 16 indique le champ Service code masqué." src="./image10.webp" style="width:7.082677165354331in;height:1.7677165354330708in" />

15. Cochez la case **Enable connection** pour activer la connexion à PROTEGUS Cloud.

16. Vous pouvez modifier le **Service code** de connexion à Protegus si vous voulez que les utilisateurs le saisissent pour ajouter le système dans l’application Protegus (mot de passe par défaut : 123456).

Une fois la configuration terminée, cliquez sur le bouton **Write [F5]** et débranchez le câble USB.

!!! note
    Pour en savoir plus sur les autres paramètres de l’E16T dans
    TrikdisConfig, voir le chapitre 7 « Description des fenêtres de TrikdisConfig ».

## Installation et raccordement

### Schémas de raccordement du transmetteur à une centrale d’alarme

Raccordez le transmetteur à la centrale en suivant les schémas ci-dessous.

<img alt="Schéma de raccordement : centrale vers E16T. Alimentation : AUX+ vers + DC, AUX- vers - DC. Téléphone : RING vers RING, TIP vers TIP. Zone repérée « keyswitch » : ZNx vers OUT, type de sortie repéré « Remote control ». Un câble LAN est raccordé à l'E16T." src="./image11.webp" style="width:4.409448818897638in;height:2.547244094488189in" />

<img alt="Schéma de raccordement : SP231 vers E16T. Alimentation : AUX+ vers + DC, AUX- vers - DC. Liaison RS485, jusqu'à 100 m : A 485 vers A RS485, B 485 vers B RS485. Un câble LAN est raccordé à l'E16T." src="./image12.webp" style="width:4.283464566929134in;height:2.5551181102362204in" />

### Schémas de raccordement des entrées

Le transmetteur a deux bornes d’entrée (IN1, IN2) pour raccorder des circuits de type NO, NF, RFL. Réglage par défaut des entrées : NO. Le type d’entrée se modifie dans la fenêtre TrikdisConfig **Event summary**.

Raccordez l’entrée selon le type d’entrée choisi (NO, NF, RFL), comme indiqué dans les schémas ci-dessous :

#### Normalement ouvert (NO)

<img class="wiring-diagram" alt="Schéma de raccordement d'entrée : contact normalement ouvert (NO) entre COM et INx." src="./wiring-input-no.webp" width="265" height="231" />

#### Normalement fermé (NF)

<img class="wiring-diagram" alt="Schéma de raccordement d'entrée : contact normalement fermé (NF) entre COM et INx." src="./wiring-input-nc.webp" width="267" height="231" />

#### Normalement fermé avec résistance de fin de ligne de 2,2k (RFL 2,2k)

<img class="wiring-diagram" alt="Schéma de raccordement d'entrée : contact NF avec une résistance de fin de ligne de 2,2k en série entre COM et INx (RFL 2,2k)." src="./wiring-input-nc-eol.webp" width="304" height="282" />

#### Normalement ouvert avec résistance de fin de ligne de 2,2k (RFL 2,2k)

<img class="wiring-diagram" alt="Schéma de raccordement d'entrée : contact NO avec une résistance de fin de ligne de 2,2k en parallèle entre COM et INx (RFL 2,2k)." src="./wiring-input-no-eol.webp" width="265" height="339" />

### Raccordement du câble LAN

<img alt="Schéma de raccordement : câble LAN vers E16T. Une flèche montre la fiche LAN entrant dans la prise latérale du transmetteur." src="./image14.webp" style="width:2.8346456692913384in;height:2.3622047244094486in" />

### Schémas de raccordement d’un relais et d’une LED

#### Relais

<img class="wiring-diagram" alt="Schéma de raccordement : E16T vers un relais. +DC et OUT vers les deux bornes de la bobine du relais ; les bornes de contact du relais sont repérées NC, C et NO." src="./wiring-relay.webp" width="657" height="251" />

#### LED

<img class="wiring-diagram" alt="Schéma de raccordement : E16T vers une LED. +DC vers la LED à travers une résistance de 2k2, et la LED vers OUT." src="./wiring-led.webp" width="538" height="206" />

## Programmation de la centrale

Pour que la centrale d’alarme envoie les événements par le transmetteur téléphonique, celui-ci doit être activé et correctement configuré. Programmez le transmetteur téléphonique de la centrale selon le guide de programmation de la centrale :

1.  Activez le transmetteur téléphonique RTC de la centrale.

2.  Si le transmetteur est raccordé à la ligne téléphonique, saisissez le numéro de téléphone 1234. S’il est raccordé aux bornes RING / TIP de la centrale, saisissez un numéro quelconque d’au moins 2 chiffres.

3.  Choisissez le mode DTMF.

4.  Sélectionnez le protocole de communication Contact ID.

5.  Saisissez le numéro de compte à 4 chiffres de la centrale.

### Programmation du transmetteur téléphonique d’une centrale Honeywell Vista

Avec le clavier de la centrale, entrez dans ces sections et réglez-les comme indiqué :

- \*41 : saisissez le numéro de téléphone du récepteur du centre de télésurveillance ;

- \*43 : saisissez le numéro de compte de la centrale ;

- \*47 : réglez la numérotation par tonalités (Tone dial) sur [1] et saisissez le nombre de tentatives d’appel ;

- \*48 : gardez le réglage par défaut ; \*48 doit être réglé sur 7 ;

- \*49 : message fractionné/double (Split/Dual). \*49 doit être réglé sur 5 ;

- \*50 : temporisation d’envoi des événements d’alarme intrusion (facultatif). Valeur par défaut : [2,0]. Avec cette valeur, la transmission du message d’événement est retardée de 30 secondes. Pour que le message soit envoyé immédiatement, réglez [0,0].

**Quitter le mode programmation**

Quand tous les réglages nécessaires sont faits, vous devez quitter le mode programmation. Saisissez \*99 sur le clavier.

#### Réglages particuliers pour la centrale Honeywell Vista 48

Si vous utilisez le transmetteur E16T avec une centrale Honeywell Vista 48, réglez les sections suivantes comme indiqué :

| Section | Données                          | Section | Données | Section | Données |
|:-------:|:---------------------------------|:-------:|:----:|:-------:|:----:|
|  \*41   | 1111 (numéro de téléphone du récepteur) |  \*60   |  1   |  \*69   |  1   |
|  \*42   | 1111                             |  \*61   |  1   |  \*70   |  1   |
|  \*43   | 1234 (numéro de compte de la centrale) |  \*62   |  1   |  \*71   |  1   |
|  \*44   | 1234                             |  \*63   |  1   |  \*72   |  1   |
|  \*45   | 1111                             |  \*64   |  1   |  \*73   |  1   |
|  \*47   | 1                                |  \*65   |  1   |  \*74   |  1   |
|  \*48   | 7                                |  \*66   |  1   |  \*75   |  1   |
|  \*50   | 1                                |  \*67   |  1   |  \*76   |  1   |
|  \*59   | 0                                |  \*68   |  1   |         |      |

Quand tous les réglages nécessaires sont faits, vous devez quitter le mode programmation. Saisissez \*99 sur le clavier.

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
    Avant d’ajouter l’E16T à Protegus2, vérifiez que :

    1.  « Protegus cloud » est activé. Voir le chapitre 6.4 « Fenêtre User reporting » ;

    2.  l’alimentation est raccordée (le voyant « POWER » est vert) ;

    3.  le transmetteur est enregistré sur le réseau (le voyant « NETWORK » est vert).
3. Touchez **Ajouter un système** (Add new system) et saisissez le numéro « *MAC* » de l’*E16T*. Ce numéro figure sur l’appareil et sur l’étiquette de l’emballage. Touchez **Suivant** (Next).

![Application Protegus2, page « Scan QR code » d’ajout d’un système : champ Unique ID/IMEI vide, OR, bouton Scan QR Code, message « Scan the QR code or fill in the text field. » et dessin de l’étiquette du produit avec son code QR en évidence. Boutons : Cancel, Next.](./protegus-app/e16t-add-system-qr-phone.webp){ .trik-mob-img }

4.  Saisissez le **Nom** (Name) du système. Touchez **Suivant**.

![Application Protegus2, page « Add new system » : Name E16T, un cercle Background colour et Time zone Europe/Vilnius. Boutons : Cancel, Next.](./protegus-app/e16t-add-system-details-phone.webp){ .trik-mob-img }

### Paramètres supplémentaires pour armer/désarmer le système avec la zone clé de la centrale

!!! warning "Important"
    La zone de la centrale à laquelle la sortie OUT de l’E16T est raccordée
    doit être réglée en mode zone clé.

Suivez les instructions ci-dessous si la centrale d’alarme est commandée par une sortie PGM de l’E16T qui active/désactive la zone clé de la centrale.

1.  Touchez **Continuer** (Continue).

![Application Protegus2, page « The system is not controlled remotely » : dessin d’un transmetteur à côté d’une personne perplexe, « What do you need to know! » et message indiquant que la sortie doit être raccordée à la borne d’entrée du système de sécurité et Protegus2 configurée pour armer ou désarmer le système. Bouton : Continue.](./protegus-app/e16t-add-system-indirect-phone.webp){ .trik-mob-img }

2. Saisissez le **Nom de la partition** (Area name). Activez la commande de la sortie PGM par l’application Protegus2.
3. Sélectionnez **Impulsion** (Pulse) ou **Bistable** (Level), selon la configuration du type de zone clé. Si nécessaire, vous pouvez modifier l’intervalle d’**impulsion**.

4.  Touchez **Enregistrer** (Save).

![Application Protegus2, page « Add new area » : Area number 1, Area name Home, « Autoarm this area when arming area » Not used, « Autodisarm when disarming area » désactivé, « Control with Protegus2 » activé, Assigned Output PGM1, Pulse sélectionné avec Pulse interval in seconds 3, Level non sélectionné. Boutons : Cancel, Save.](./protegus-app/e16t-add-system-area-phone.webp){ .trik-mob-img }

5. S’il existe une autre partition dans le système de sécurité, touchez **Cliquez pour ajouter une partition** (Click to add an area). La configuration de la sortie PGM est semblable à celle décrite ci-dessus.

6.  Une fois les réglages terminés, touchez le bouton **Sauter** (Skip).

![Application Protegus2, page « Areas » : partition Home, « Controlled with: PGM1 », avec un bouton de suppression ; en dessous, un bouton plus et « Click to add an area ». Boutons : Skip, Next.](./protegus-app/e16t-add-system-area-list-phone.webp){ .trik-mob-img }

### Armement/désarmement du système d’alarme avec Protegus2

1.  Dans l’écran d’accueil du système (System Home Screen), touchez l’icône d’état **Désactiver** (Disarm).

2.  *Protegus2* reçoit un message indiquant le changement d’état du système de sécurité, et l’icône d’état change.

![Écran d’accueil de l’application Protegus2 pour le système E16T : Online, partition Home avec l’état Unknown et les boutons Arm et Disarm.](./protegus-app/e16t-add-system-dashboard-phone.webp){ .trik-mob-img }

## Configuration à distance

!!! warning "Important"
    La configuration à distance ne fonctionne que si l’**E16T** remplit ces conditions :

    1.  Le **service** Protegus est activé. La procédure d’activation du service est
        décrite à la section 7.3 « Fenêtre Reporting » ;

    2.  l’alimentation est raccordée (le voyant POWER clignote en vert) ;

    3.  l’E16T est connecté à Internet (câble LAN raccordé). Le voyant
        « NETWORK » est vert lorsque la connexion est établie.

1.  Téléchargez TrikdisConfig sur [www.trikdis.com](http://www.trikdis.com) ([lien direct](https://drive.google.com/uc?export=download&id=1yXhcBs9oGJ6_qNTElp77_pmi1miGmpQV)).

2.  Vérifiez que le transmetteur E16T est connecté à Internet et que le service Protegus est activé.

3.  Lancez le logiciel de configuration TrikdisConfig. Dans la section **Remote Access**, saisissez dans le champ **Unique ID** l’adresse MAC de l’E16T (l’adresse MAC figure sur les étiquettes collées sous le transmetteur et sur l’emballage).

<img alt="Section Remote access de TrikdisConfig. Le champ Unique ID et le bouton Configure sont entourés en rouge ; un champ System Name et un bouton Control sont aussi affichés." src="./image27.webp" style="width:6.917322834645669in;height:0.952755905511811in" />

4. (Facultatif) Dans le champ **System name**, saisissez le nom voulu pour l’E16T correspondant à cet Unique ID. Appuyez sur **Configure.**

5.  La fenêtre de configuration du transmetteur s’ouvre. Cliquez sur le bouton **Read [F4]** pour lire les paramètres enregistrés dans l’E16T. Si la fenêtre de saisie du code administrateur (*Administrator Code*) s’ouvre, saisissez le code administrateur à six chiffres. Pour que le logiciel mémorise le code, cochez la case **Remember Password**.

6.  Définissez les paramètres nécessaires et, une fois terminé, cliquez sur **Write [F5].**

## Description des fenêtres de TrikdisConfig

### Barre d’état de *TrikdisConfig*

Après avoir raccordé l’E16T et cliqué sur **Read [F4]**, ***TrikdisConfig*** affiche dans la barre d’état les informations sur l’appareil connecté :

<img alt="Barre d'état de TrikdisConfig pour un E16T. Elle affiche le champ Unique ID, Status : done, Device : E16T, et les champs SN, BL, FW, HW, State et Admin role." src="./image28.webp" style="width:6.925196850393701in;height:0.6220472440944882in" />

| Élément   | Description                                        |
|-----------|----------------------------------------------------|
| Unique ID | Numéro MAC de l’appareil                           |
| Status    | État de fonctionnement                             |
| Device    | Type d’appareil (E16T doit s’afficher)             |
| SN        | Numéro de série de l’appareil                      |
| BL        | Version du bootloader                              |
| FW        | Version du firmware de l’appareil                  |
| HW        | Version matérielle de l’appareil                   |
| Status    | Mode de connexion au logiciel (par USB ou à distance) |
| Admin     | Niveau d’accès (affiché une fois le code d’accès validé) |

Après un appui sur **Read [F4]**, le logiciel lit et affiche les paramètres enregistrés dans l’***E16T*.** Définissez les paramètres nécessaires d’après les descriptions des fenêtres de TrikdisConfig ci-dessous.

### Fenêtre « System settings »

<img alt="Fenêtre System settings de TrikdisConfig pour l'E16T. General : Account number E102, Test period activé à 1440 min et Security panel model INTERFACE DTMF. Ethernet settings : DHCP coché, IP 192.168.1.118, masque 255.255.255.0, passerelle 0.0.0.0 et serveurs DNS 8.8.8.8 et 8.8.4.4. Access : codes administrateur et installateur masqués, seul Reporting est coché dans les autorisations de l'installateur. Output : OUT type Remote Control, OUT mode Level et Pulse Time 10 s." src="./image29.webp" style="width:6.937007874015748in;height:4.05511811023622in" />

**Groupe de paramètres « General »**

- **Account number** : si les événements sont envoyés au centre de télésurveillance (CMS), saisissez le numéro de compte fourni par le centre de télésurveillance (nombre hexadécimal de 4 caractères, 0-9, A-F. **N’utilisez pas les Object ID FFFE et FFFF.**).

- **Use security panel account ID** : si la case est cochée, le transmetteur envoie les événements avec l’identifiant de compte saisi dans la centrale, et non la valeur définie dans le champ **Account number**.

- **Test period** : des messages de test périodiques sont envoyés selon l’intervalle défini dans ce champ.

- **Security panel model** : active/désactive l’interface téléphonique DTMF du transmetteur.

**Groupe de paramètres « Ethernet settings »**

- **Internal MAC** : code d’identification unique du transmetteur.

- Cochez **Use DHCP** pour que le transmetteur s’enregistre automatiquement sur le réseau.

  - Si l’enregistrement automatique échoue, saisissez manuellement l’adresse IP (**Internal IP address**), le masque de sous-réseau (**Mask**), l’adresse de la passerelle (**Gateway**) et le service **DNS**.

**Groupe de paramètres « Access »**

Lors de la configuration du transmetteur E16T, il existe deux niveaux d’accès (administrateur et installateur) :

- **Administrator code** : donne accès à tous les champs de configuration (code par défaut : 123456).

- **Installer code** : accès limité à la configuration pour l’installateur (code par défaut : 654321).

- **Allow installer to change** : l’administrateur peut préciser quels paramètres l’installateur peut modifier.

  - Account number ;

  - Reporting ;

  - Ethernet settings ;

  - Event summary.

!!! note
    Les codes administrateur et installateur doivent comporter six chiffres ou des
    caractères latins.

**Groupe de paramètres « Output »**

- **OUT type** : choisissez dans la liste le type de fonctionnement de la sortie (Disabled, LAN OK, Communication Trouble, Remote Control).

- **Inverted** : cochez la case si la fonction de la sortie doit être inversée.

- **OUT mode :**

  - **Pulse** : l’état dure le temps indiqué dans le champ **Pulse Time** (durée de l’impulsion en secondes).

  - **Level** : l’état change et reste le même jusqu’à la commande suivante.

- **Pulse time** : saisissez la durée de l’impulsion, en secondes. La sortie OUT est activée pendant la durée définie lorsque le mode de sortie est Pulse.

### Fenêtres « Reporting »

**Onglet « CMS Reporting »**

<img alt="Fenêtre Reporting de TrikdisConfig pour l'E16T, onglet CMS Reporting. Primary et Backup sont activés ; chacun affiche Remote Host 0.0.0.0, Remote Port 0, TCP et une clé de chiffrement masquée. PING Time de Primary est activé à 30 ; PING Time de Backup est décoché. Settings affiche TCP protocol TRK03 et MCI slave address 1. Dans SIA IP settings, Encryption enabled et Use time stamp sont décochés." src="./image30.webp" style="width:6.940944881889764in;height:4.051181102362205in" />

Le transmetteur envoie les messages au centre de télésurveillance par une connexion Internet (IP) filaire.

Les messages peuvent être envoyés par le canal principal ou par le canal de secours. Le canal de communication de secours est utilisé lorsque le canal de communication principal est interrompu.

Les messages vers le centre de télésurveillance sont transmis chiffrés et protégés par mot de passe. Pour recevoir les messages et les transmettre au logiciel de télésurveillance, un récepteur TRIKDIS est nécessaire :

- Pour une connexion par IP : récepteur logiciel IPcom Windows/Linux, récepteur matériel IP/SMS RL14 ou récepteur multicanal RM14.

**Groupe de paramètres « Primary »**

- **Enable** : si la case est cochée, le canal principal d’envoi des messages d’événements au centre de télésurveillance (CMS) est activé.

- **Remote Host** : saisissez le domaine ou l’adresse IP du récepteur.

- **Remote Port** : saisissez le numéro de port réseau du récepteur.

- **TCP or UDP** : sélectionnez le protocole (TCP ou UDP) dans lequel les événements doivent être envoyés.

- **PING Time** : activez et réglez le temps entre les signaux, en minutes (nécessaire au contrôle de la communication).

- **Encryption key** : clé de chiffrement des messages à 6 chiffres. La clé écrite dans le transmetteur doit correspondre à celle du récepteur.

**Groupe de paramètres « Backup »**

Activez le mode canal de secours pour envoyer les événements par le canal de secours si la liaison par le canal principal est perdue. Les paramètres du canal de secours sont les mêmes que ceux décrits ci-dessus.

**Groupe de paramètres « Settings »**

- **TCP protocol** : sélectionnez le protocole dans lequel les événements doivent être envoyés.

**Groupe de paramètres « SIA IP settings »**

Ces paramètres sont modifiables lorsque le codage DC-09_2007 ou DC-09_2012 pour récepteurs universels est sélectionné dans le champ TCP protocol.

- **Encryption enabled** : si le protocole TCP DC09_2012 est sélectionné, le chiffrement peut être activé.

- **DC09-2012 encryption key** : indique la clé de chiffrement.

- **DC09-2012 receiver No.** : indique le numéro du récepteur.

- **DC-09 line No.** : indiquez le numéro de ligne du récepteur.

- **Use time stamp** : l’heure est incluse dans le message si la case est cochée.

<img alt="Fenêtre Reporting de TrikdisConfig pour l'E16T, onglet PROTEGUS service. Enable connection est coché et le champ Service code est masqué." src="./image31.webp" style="width:6.940944881889764in;height:1.7716535433070866in" />

**Onglet « Protegus service », groupe de paramètres « Protegus service »**

- **Enable connection** : active le service Protegus ; l’E16T peut alors échanger des données avec l’application Protegus et être configuré à distance avec ***TrikdisConfig*.**

- **Service code** : code à 6 chiffres pour la connexion à l’application Protegus (par défaut : 123456). Si le Service code est modifié, vous devrez le saisir en ajoutant le transmetteur dans Protegus.

### Fenêtres « Event Summary »

<img alt="Fenêtre Event Summary de TrikdisConfig pour l'E16T. Les entrées IN 1 et IN 2 ont chacune Contact ID 132 et Type NO, avec Zone No. 001 et 002 ; Alarm et Restore sont cochés pour les deux. Les événements internes listés (Transmission of the message failed, Periodic test report, System reset, Low Battery et Battery Restore) ont les Contact ID 350, 602, 305, 302 et 302. Leurs cases Enable sont décochées. Les quatre premières lignes sont réglées sur Event ; Battery Restore est réglé sur Restore." src="./image32.webp" style="width:6.940944881889764in;height:4.051181102362205in" />

Cette fenêtre permet d’activer, de désactiver et de modifier les messages internes et les messages d’entrée de l’appareil. Un message interne désactivé dans cette fenêtre n’est pas envoyé, quels que soient les autres réglages.

Des détecteurs supplémentaires peuvent être raccordés aux entrées du transmetteur. Lorsque le détecteur se déclenche, le transmetteur envoie une notification d’événement. Un code Contact ID est attribué à l’entrée ; il est envoyé au centre de télésurveillance et à Protegus.

Les codes Contact ID des événements qui seront envoyés au centre de télésurveillance et à Protegus lorsque l’événement se produit sont indiqués en cochant la case.

**Groupe de paramètres « Input description »**

- **Partition** : saisissez le numéro de partition.

- **Contact ID** : saisissez le code d’événement ou laissez la valeur par défaut. À l’apparition de l’événement, le code est envoyé à Protegus et au centre de télésurveillance.

- **Zone No.** : saisissez le numéro de zone ; il est envoyé dans les messages.

- **Type** : sélectionnez le type d’entrée (NO, NC, EOL).

- **Enable / Alarm** : sélectionnez **Alarm** pour recevoir un message lorsque l’événement se produit.

- **Enable / Restore** : sélectionnez **Restore** pour recevoir un message lorsque la ligne d’entrée est rétablie.

**Groupe de paramètres « Internal event description »**

- **En** : champs d’événement cochés pour lesquels des messages seront envoyés au centre de télésurveillance et à Protegus.

- **E/R** : choisissez le type d’événement envoyé lorsque l’entrée se déclenche : **Event** ou **Restore**.

- **Contact ID** : saisissez le code d’événement ou laissez la valeur par défaut. À l’apparition de l’événement, le code est envoyé à Protegus et au centre de télésurveillance.

- **Partition** : saisissez le numéro de partition envoyé lorsqu’un événement interne se produit et lorsque le système est rétabli.

- **Zone** : saisissez le numéro de zone envoyé lorsqu’un événement interne se produit et lorsque le système est rétabli.

### Rétablissement des paramètres d’usine

Pour rétablir les paramètres d’usine du transmetteur, cliquez sur le bouton **Restore** dans la fenêtre de TrikdisConfig.

<img alt="Section Default settings de TrikdisConfig. Le bouton Restore est entouré en rouge au-dessus du champ Unique ID." src="./image33.webp" style="width:6.937007874015748in;height:1.062992125984252in" />

## Test du fonctionnement du transmetteur

Une fois la configuration et l’installation terminées, effectuez un contrôle du système :

1.  Vérifiez que l’alimentation est présente.

2.  Vérifiez la connexion au réseau (le voyant NETWORK est vert).

3.  Générez un événement :

    - en armant/désarmant le système avec le clavier de la centrale ;

    - en déclenchant l’alarme d’une zone lorsque le système de sécurité est armé.

4.  Vérifiez que l’événement arrive au centre de télésurveillance et/ou est reçu dans l’application Protegus.

5.  Pour tester les entrées du transmetteur, déclenchez-les et vérifiez que vous recevez l’événement correct.

6.  Pour tester la sortie du transmetteur, activez-la à distance et vérifiez son fonctionnement.

7.  Si la centrale est commandée à distance, armez/désarmez le système de sécurité à distance avec l’application Protegus.

## Mise à jour manuelle du firmware

!!! note
    Lorsque le transmetteur E16T est connecté à TrikdisConfig,
    le logiciel propose automatiquement de mettre à jour le firmware de l’appareil si des mises à jour
    sont disponibles. Les mises à jour nécessitent une connexion Internet. Un antivirus,
    un pare-feu ou des paramètres d’accès Internet restrictifs peuvent bloquer les mises à jour
    automatiques du firmware.

Le firmware de l’E16T peut aussi être mis à jour ou changé manuellement. Après une mise à jour, tous les paramètres précédemment définis restent inchangés. Lors de l’écriture manuelle du firmware, il est possible de passer à une version plus récente ou plus ancienne. Pour effectuer la mise à jour :

1.  Lancez ***TrikdisConfig**.*

2.  Raccordez l’E16T à l’ordinateur par un câble USB Mini-B, ou connectez-vous au transmetteur E16T à distance.

    - Si une version plus récente du firmware existe, le logiciel propose de télécharger le fichier de cette version.

3.  Sélectionnez la branche de menu **Firmware**.

4.  Appuyez sur **Open firmware** et sélectionnez le fichier de firmware voulu. Si vous n’avez pas le fichier, les <u>utilisateurs enregistrés</u> peuvent télécharger le fichier de firmware le plus récent sur [www.trikdis.com](http://www.trikdis.com), dans la section de téléchargement du transmetteur E16T.

    <img alt="Fenêtre Firmware de TrikdisConfig pour l'E16T. Elle affiche le champ du fichier de firmware (Open firmware file), le bouton Open firmware, la case Preserve settings cochée, le bouton Update (F12) et une barre de progression à 0 %." src="./image34.webp" style="width:6.937007874015748in;height:3.0866141732283463in" />

5.  Appuyez sur **Update [F12]**.

6.  Attendez la fin de la mise à jour.

## Exigences de sécurité

Le transmetteur Ethernet doit être installé et entretenu par du personnel qualifié.

Avant l’installation, lisez attentivement ce manuel afin d’éviter des erreurs pouvant entraîner un dysfonctionnement, voire endommager l’équipement.

Coupez l’alimentation avant d’effectuer tout raccordement électrique.

Les changements, modifications ou réparations non autorisés par le fabricant entraînent la perte de vos droits au titre de la garantie.

<img alt="Symbole de la poubelle à roues barrée (DEEE), indiquant que l'appareil doit être éliminé séparément des déchets ménagers." src="./image2.webp" style="width:0.3937007874015748in;height:0.4448818897637795in" />Respectez la réglementation locale et ne jetez pas votre système d’alarme hors d’usage ni ses composants avec les autres déchets ménagers.
