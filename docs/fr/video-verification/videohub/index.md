# VideoHub, concentrateur de vérification vidéo par IA

<div style="text-align: center;">
  <img src="./videohub-product.webp" alt="VideoHub : un boîtier en aluminium argenté avec un port Ethernet et quatre ports USB en façade." width="400">
</div>

**VideoHub** relie les caméras IP existantes d’un site au cloud Protegus et à un centre de télésurveillance.
Il analyse les flux des caméras directement sur l’appareil, reconnaît les **personnes** et les **véhicules** (« cars »), et n’envoie une
alarme que lorsque l’un d’eux apparaît là où il ne devrait pas. Chaque alarme est accompagnée d’une image et d’un court
clip : l’opérateur peut décider à partir de l’événement lui-même, sans ouvrir le NVR du site.

> [!IMPORTANT]
> VideoHub est en phase pilote (« early bird »). Cette page décrit le firmware **1.04** et
> l’application Protegus actuelle ; elle sera mise à jour au fil du pilote. Questions : [support@trikdis.lt](mailto:support@trikdis.lt).

## À propos de VideoHub

### Fonctionnement

1. VideoHub lit la vidéo de chaque caméra en RTSP sur le réseau local.
2. Son IA intégrée recherche les personnes et les véhicules dans l’image de chaque caméra. Les masques, les zones d’alarme et
   l’état d’armement déterminent quelles détections deviennent des alarmes.
3. Une alarme est envoyée au cloud Protegus avec une image recadrée de l’objet, l’image complète de la caméra, un
   court aperçu et un clip vidéo.
4. En parallèle, l’alarme peut être transmise au récepteur du centre de télésurveillance via SIA DC-09, avec un
   lien vers l’image et le clip dans les données supplémentaires de l’événement.

La vidéo est analysée sur l’appareil. Seules les alarmes, avec leurs images et leurs clips, quittent le site ; les
flux des caméras, non. La vue en direct, lorsque quelqu’un l’ouvre dans l’application, est une connexion directe
entre l’application et VideoHub. Les images et les clips sont stockés sur les serveurs Protegus de la région du site.

### Modèles

| Modèle | Caméras |
|---|---|
| VideoHub 8 | jusqu’à 8 |
| VideoHub 16 | jusqu’à 16 |

Dans la boîte : VideoHub, bloc d’alimentation, câble LAN.

### Contenu d’une alarme

| Élément | Description | Où il est conservé |
|---|---|---|
| Image recadrée | L’objet détecté, découpé dans l’image | Cloud Protegus |
| Image complète | L’image entière de la caméra, avec l’objet repéré | Cloud Protegus |
| Aperçu | Un court clip en basse résolution, rapide à ouvrir avec une connexion faible | Cloud Protegus |
| Vidéo | Le clip MP4 haute résolution (H.264, jusqu’à 1080p), d’environ 3 à 30 secondes selon le mouvement | 24 heures dans le cloud ; sur VideoHub pendant le nombre de jours défini dans **High resolution recording retention** (3 par défaut) |

Une fois la copie cloud de la vidéo supprimée, l’application la récupère sur VideoHub lorsque quelqu’un
l’ouvre, ce qui prend quelques secondes. Après la durée de conservation, seuls les images et l’aperçu
restent disponibles.

Le centre de télésurveillance reçoit, dans les données supplémentaires DC-09, un lien vers une image recadrée de 304 × 304.

## Préparer l’installation

### Réseau

- VideoHub a besoin d’un accès à Internet par son câble LAN ou en Wi-Fi. Une adresse IP fixe, une redirection de ports
  ou des modifications du routeur ne sont pas nécessaires sur la plupart des réseaux. Si VideoHub ne se connecte pas
  sur un réseau avec un pare-feu strict, contactez le support.
- VideoHub et les caméras doivent être sur le même réseau local.
- **Raccordez VideoHub et les caméras par câble.** En Wi-Fi, VideoHub ne peut recevoir qu’environ 8 flux de
  caméras au maximum.

### Caméras

- Toute caméra IP ou tout NVR qui fournit un flux **RTSP**. Dahua, Hikvision, Uniview, Reolink et
  Axis disposent de chemins de flux prêts à l’emploi dans l’application ; les autres marques s’ajoutent avec leur propre chemin.
- **La caméra doit envoyer du H.264.** Le H.265 n’est pas pris en charge, ni pour la détection ni pour la vue en direct. Réglez
  l’encodage de la caméra sur H.264 dans ses propres paramètres.
- Utilisez le **flux secondaire** (sub-stream) de la caméra pour la détection et son **flux principal** pour la vue en direct
  et les clips vidéo. La détection fonctionne jusqu’à 1280 × 720 et 10 images par seconde ; un flux haute résolution
  ne fait donc qu’ajouter de la charge.
- Le mot de passe de la caméra ne doit contenir **que des lettres et des chiffres** (A–Z, a–z, 0–9). S’il contient d’autres caractères,
  modifiez-le dans la caméra avant de l’ajouter.
- Les caméras uniquement cloud, sans flux RTSP, ne peuvent pas être utilisées.

### Emplacement

Installez VideoHub dans un endroit ventilé, pas dans une armoire fermée à côté d’autres sources de chaleur. Lors d’un
essai de 46 heures avec 8 caméras à une température ambiante de 23–25 °C, l’appareil a atteint 60 °C au maximum,
soit environ 20 °C en dessous du seuil où il ralentit. Des températures ambiantes plus élevées n’ont pas encore été testées.

### Firmware

Utilisez le firmware **1.04 ou plus récent**. Avec un firmware plus ancien, les alarmes ne s’affichent pas correctement. Les zones d’alarme
demandent la version 1.03, et le réglage de conservation la version 1.05. Pour la mise à jour : [Mise à jour du firmware](#9-mise-a-jour-du-firmware).

### Qui ajoute VideoHub à Protegus

Un centre de télésurveillance ajoute VideoHub à son **compte entreprise Protegus**, afin que ses opérateurs voient les
événements dans la page **Événements vidéo** (Video events) de l’entreprise et que les images ne soient pas floutées. Un VideoHub qui n’est pas
lié à une entreprise affiche des images floutées au personnel de l’entreprise.

## Raccorder VideoHub

### Raccordement par câble

1. Raccordez le port LAN de VideoHub au routeur avec le câble LAN.
2. Branchez le bloc d’alimentation.
3. Patientez environ 1 minute le temps que VideoHub démarre.

Avec DHCP sur le réseau, VideoHub ne nécessite aucune autre configuration et peut être
[ajouté à Protegus](#4-ajouter-videohub-a-protegus).

### Raccordement en Wi-Fi (configuration Bluetooth)

À utiliser lorsqu’il n’y a pas de câble sur le lieu d’installation, ou pour définir une adresse IP fixe. Il faut
l’application Protegus sur un téléphone équipé du Bluetooth, ou un navigateur d’ordinateur avec Web Bluetooth (Chrome ou
Edge).

1. Commencez à ajouter le système comme dans [Ajouter VideoHub à Protegus](#4-ajouter-videohub-a-protegus). Lorsque
   VideoHub n’est pas en ligne, l’application affiche **L’appareil est déconnecté** (Device is offline) avec **Start Bluetooth
   configuration**. Appuyez dessus.
2. Mettez VideoHub en mode de configuration Bluetooth : **appuyez 3 fois sur le bouton ON/OFF.** Le voyant PWR/ACT
   clignote en rouge tandis que le vert reste allumé.

    ![Application Protegus, page « Bluetooth Configuration » : « Scanning nearby VideoHub », l’instruction d’appuyer 3 fois sur le bouton ON/OFF jusqu’à ce que le voyant PWR/ACT clignote en rouge pendant que le vert est allumé, un schéma du bouton ON/OFF et du voyant PWR/ACT, et les boutons Cancel et Connect.](./protegus-app/vh-add-system-ble-phone.webp){ .trik-mob-img }

3. Appuyez sur **Connecter** (Connect) et sélectionnez le VideoHub. Son nom Bluetooth est `VideoHub-` suivi d’une partie de
   son identifiant unique (Unique ID).
4. Dans **Configuration réseau** (Network Configuration), activez **WiFi**, saisissez le **Nom du réseau WiFi** (WiFi network name) et le **Mot de passe du WiFi**
   (WiFi password), puis enregistrez. Pour utiliser une adresse fixe, désactivez **DHCP** et saisissez l’adresse IP,
   le masque de sous-réseau et la passerelle.
5. L’application affiche chaque étape : **WiFi connecté**, **Vérification de la connexion au serveur…**, **Serveur
   accessible**, **Configuration terminée**. Elle poursuit ensuite l’ajout du système.

| Message | Que faire |
|---|---|
| WiFi network not found | Vérifiez le nom du réseau et que VideoHub est à portée. |
| Mot de passe WiFi incorrect | Saisissez de nouveau le mot de passe. |
| Échec de l’obtention de l’adresse IP | Le réseau n’a attribué aucune adresse. Vérifiez le DHCP du routeur, ou définissez une adresse fixe. |
| Server not reachable | Le réseau n’a pas d’accès à Internet, ou il bloque VideoHub. Essayez un autre réseau ou le câble. |
| The connected device’s Unique ID doesn’t match the one entered | Vous êtes connecté à un autre VideoHub. Vérifiez l’identifiant unique. |

## Ajouter VideoHub à Protegus

Vidéo : [VideoHub – Add To Protegus 2](https://youtu.be/wnKhMq9gwRY) (TRIKDIS, YouTube, en anglais).

1. Ouvrez l’application Protegus, ou [web.protegus.app](https://web.protegus.app) sur un ordinateur, et connectez-vous
   avec le compte entreprise.
2. Appuyez sur **+** (Ajouter un système). Scannez le code QR de VideoHub, ou saisissez son **identifiant unique** (Unique ID).
3. Si votre entreprise dispose de modèles de configuration d’appareil, sélectionnez-en un. Le modèle écrit dans VideoHub les paramètres
   du centre de télésurveillance (récepteur, ligne, compte et protocole).
4. Saisissez le nom du système et le fuseau horaire, puis terminez.

VideoHub apparaît dans la liste des systèmes comme un système distinct.

### Associer VideoHub à un système d’alarme

Lorsque le site dispose d’un système d’alarme TRIKDIS dans Protegus (une centrale FLEXi, ou une centrale équipée d’un
transmetteur TRIKDIS), associez-lui VideoHub. Les caméras apparaissent alors dans ce système, et la
partition vidéo peut s’armer et se désarmer en même temps que la partition d’alarme.

1. Ouvrez le système d’alarme et allez dans **Paramètres** (Settings) → **Caméras** (Cameras).
2. Appuyez sur **+**, puis sur **Associer le VideoHub au système** (Pair VideoHub to system).
3. Saisissez l’identifiant unique de VideoHub et terminez l’ajout comme ci-dessus. L’application le lie au système d’alarme
   (**Association…**).

Pour lier l’état d’armement, ouvrez la partition de VideoHub (**Paramètres** → **Partitions** → la partition) et réglez :

| Paramètre | Valeur |
|---|---|
| **Autoarm this area when arming area** | la partition du système d’alarme |
| **Autodisarm when disarming area** | activé, pour que la détection s’arrête lorsque la partition d’alarme est désarmée |

Réglez ensuite le **Mode de détection** (Detection mode) des caméras sur **Suivre l’état de la partition vidéo** ([Options de détection](#61-options-de-detection)).

Pour dissocier, ouvrez la liste **Caméras** du système d’alarme et appuyez sur **×** à côté du VideoHub.

## Ajouter des caméras

Ouvrez le système VideoHub et allez dans **Paramètres** → **Caméras**.

![Application Protegus, page « Cameras » d’un VideoHub : les caméras Backyard et Street, un avertissement sur Street et le bandeau « No motion masks configured for one or more cameras » ; le bouton plus avec « 2 of 16 ».](./protegus-app/vh-camera-list-phone.webp){ .trik-mob-img }

### Détecter les caméras sur le réseau

1. Appuyez sur **+** → **Détecter les caméras locales** (Detect local cameras). VideoHub analyse son réseau (**Détection des caméras en cours…**).
2. Les caméras trouvées sont listées, les nouvelles étant marquées **(new)**. Sélectionnez-en une.
3. Saisissez le nom d’utilisateur et le mot de passe de la caméra, choisissez sa marque et son canal dans **Flux des caméras** (Camera streams), puis
   enregistrez.

Si la caméra n’est pas trouvée, ajoutez-la manuellement.

### Ajouter une caméra manuellement

1. Appuyez sur **+** → **Ajouter caméra** (Add camera).
2. Renseignez :

    | Paramètre | Que saisir |
    |---|---|
    | **Nom de la caméra** (Camera name) | Un nom que l’opérateur reconnaîtra, par exemple « Portail ». |
    | **Protocole** (Protocol) | `rtsp` |
    | **Adresse IP de la caméra** (Camera IP address) | L’adresse de la caméra (ou du NVR) sur le réseau local. |
    | **Port** | Port RTSP, généralement 554. |
    | **Nom d’utilisateur de la caméra**, **Mot de passe utilisateur de la caméra** (Camera user name, Camera user password) | L’identifiant de connexion de la caméra. Lettres et chiffres uniquement. |
    | **Chemin du flux en direct** (Live stream path) | Choisissez dans **Flux des caméras** (ci-dessous), ou saisissez-le. |

    Vous pouvez aussi coller le lien RTSP complet de la caméra, avec son identifiant de connexion, dans le champ d’adresse : les
    autres champs se remplissent à partir de ce lien.

3. Réglez les [options de détection](#61-options-de-detection) et enregistrez.
4. Rouvrez la caméra et définissez les [masques et la zone d’alarme](#62-masques-et-zone-dalarme). Ils ne peuvent
   être tracés qu’une fois la caméra enregistrée.

### Chemins de flux

Appuyez sur le champ du chemin de flux pour ouvrir **Flux des caméras**. Choisissez la marque de la caméra et, pour un NVR,
le canal (1–16). Les deux chemins sont renseignés :

![Application Protegus, fenêtre « Camera streams » : Dahua sélectionné parmi Hikvision, Dahua, Uniview, Reolink, Axis et Other/Generic RTSP ; Stream channel 1 ; l’avertissement « H.265 video format is not supported. Please make sure you set the camera to use H.264 format. » ; Live stream path /cam/realmonitor?channel=1&subtype=0 et Detection stream path /cam/realmonitor?channel=1&subtype=1.](./protegus-app/vh-popup-camera-streams-desktop.webp)

| Marque | Chemin du flux en direct | Chemin du flux de détection |
|---|---|---|
| Hikvision | `/Streaming/Channels/101` (canal 1) | `/Streaming/Channels/102` |
| Dahua | `/cam/realmonitor?channel=1&subtype=0` | `/cam/realmonitor?channel=1&subtype=1` |
| Uniview | `/unicast/c1/s0/live` | `/unicast/c1/s1/live` |
| Reolink | `/h264Preview_01_main` | `/h264Preview_01_sub` |
| Axis | `/axis-media/media.amp` | `/axis-media/media.amp?streamprofile=low` |
| Other/Generic RTSP | `/stream1` | `/stream2` |

Pour une autre marque, cherchez le chemin RTSP dans le manuel de la caméra et saisissez-le. Un chemin commence par `/` ;
ne collez pas le lien `rtsp://` complet dans le champ du chemin.

**Un NVR** est détecté comme un seul appareil. Ajoutez une caméra par canal du NVR : même adresse et mêmes identifiants,
canal différent.

## Configurer la détection

La détection se règle caméra par caméra, dans les paramètres de la caméra (**Paramètres** → **Caméras** → la caméra).
Consacrez l’essentiel du temps aux masques et à la zone d’alarme : lors des pilotes, la plupart des fausses alarmes provenaient
d’éléments immobiles.

### Options de détection

![Application Protegus, paramètres de la caméra Backyard : adresse 192.168.1.101, port 554, utilisateur admin, Live stream path et Live view resolution 1920x1080 ; Detection options déployées avec FPS 5 FPS, Resolution Auto, Detection mode « Follow video area state », Detect people et Detect cars cochés, Improve contrast désactivé, Merge simultaneous detections into one activé, Motion sensitivity Medium, Min object size Small, Detection stream path, Motion masks 1 et Alarm area « Zones: 1 ».](./protegus-app/vh-popup-camera-edit-desktop.webp)

| Paramètre | Fonction | Valeurs |
|---|---|---|
| **Mode de détection** (Detection mode) | Quand la caméra déclenche des alarmes. | **OFF** : jamais. **Activé** : toujours (24 heures). **Suivre l’état de la partition vidéo** : uniquement lorsque la partition de VideoHub est armée. |
| **Détecter les personnes**, **Détecter les véhicules** (Detect people, Detect cars) | Quels objets déclenchent une alarme. | activé / désactivé pour chacun |
| **Sensibilité** (Motion sensitivity) | Le mouvement minimal qui déclenche une analyse. Diminuez-la s’il y a trop d’alarmes. | Très faible, Faible, Moyenne, Élevée, Très élevée |
| **Taille min. de l’objet** (Min object size) | Les objets plus petits que cette taille dans l’image sont ignorés. Augmentez-la pour ignorer les mouvements lointains. | Très petite, Petite, Moyenne, Grande, Très grande |
| **IPS** (FPS) | Nombre d’images par seconde analysées. 3–5 suffisent pour la plupart des scènes. | Automatique, 2, 3, 4, 5, 7, 10 |
| **Résolution** (Resolution) | Résolution utilisée pour la détection. | Automatique, 640x360, 960x540, 1280x720 |
| **Chemin du flux de détection** (Detection stream path) | Le flux secondaire de la caméra, utilisé pour la détection. | chemin |
| **Améliorer le contraste** (Improve contrast) | Renforce le contraste avant la détection, pour les scènes sombres ou voilées. | activé / désactivé |
| **Fusionner les détections simultanées en une seule** (Merge simultaneous detections into one) | Plusieurs objets détectés au même moment donnent une seule alarme au lieu de plusieurs. | activé / désactivé |
| **Résolution de la vue en direct** (Live view resolution) | Résolution de la vue en direct. | Automatique, 960x540, 1280x720, 1920x1080 |

### Masques et zone d’alarme

Ouvrez **Masques de mouvement** (Motion masks) (ou **Alarm area**) dans les paramètres de la caméra. VideoHub prend une nouvelle image
de la caméra (**Demande de capture…**) et vous dessinez dessus.

![Application Protegus, fenêtre « Motion masks and alarm area » sur une image réelle de la caméra Backyard : un masque de mouvement rouge sur un objet au premier plan à droite, et une zone de détection jaune sur la cour où se trouvent une personne et une voiture stationnée ; la carte Alarm area indique « Alarms only inside zones below », Detection zone 1, Loitering: 10, avec des icônes de voiture et de personne.](./protegus-app/vh-popup-camera-masks-zones-desktop.webp)

- **Masque de mouvement** (zone d’exclusion) : une partie de l’image qui est ignorée. Utilisez-le pour tout ce qui bouge ou ressemble
  à une personne ou à un véhicule sans en être un : une route à l’extérieur du site, des arbres, un drapeau, l’horloge affichée par la caméra,
  une place de stationnement où une voiture est toujours garée. **Ajouter un masque**, puis cliquez sur les coins
  de la zone dans l’image.
- **Zone de détection** (zone obligatoire ; l’ensemble s’affiche sous **Alarm area**) : dès qu’au moins une zone existe, seuls les objets
  **à l’intérieur** d’une zone déclenchent une alarme (**Alarms only inside zones below**). Sans zone, l’image
  entière est utilisée.
- Pour chaque zone, vous pouvez choisir **quels objets** la déclenchent (personnes, véhicules, ou les deux ; aucune sélection
  signifie tout ce que la caméra détecte), ainsi qu’une **Loitering time (s)** (durée de présence) : l’objet doit rester dans la zone
  ce temps avant l’alarme (1–3600 s ; désactivée par défaut).

> [!WARNING]
> Si une zone exclut un type d’objet que la caméra détecte, l’application avertit, par exemple *Cars are not
> selected in any zone - cars will not be detected* (aucune zone ne sélectionne les véhicules : ils ne seront pas détectés). Vérifiez ce point avant de quitter le site.

**Ce qui a causé le plus de fausses alarmes lors des pilotes, et la solution :**

| Constat | Solution |
|---|---|
| Une veste sur un mur, vue en infrarouge la nuit, détectée comme une personne | Masquez-la, ou laissez-la en dehors de la zone d’alarme. |
| Une voiture stationnée détectée en boucle | Masquez la place de stationnement, ou utilisez une zone d’alarme avec une durée de présence. |
| Un trafic dense en journée dans un bureau | Mode de détection **Suivre l’état de la partition vidéo**, pour que les alarmes ne surviennent que lorsque le site est armé. |

L’application signale par un avertissement une caméra sans masques : *Aucun masque de mouvement configuré pour cette caméra.*

## Transmission au centre de télésurveillance

Les paramètres du centre de télésurveillance se trouvent dans les **Paramètres avancés** (Advanced settings) de VideoHub → **Communication** →
**Transmission télésurveillance** (CMS Reporting) (voir [Paramètres dans l’application Protegus](#13-parametres-dans-lapplication-protegus)). Un modèle de configuration
d’appareil peut les renseigner lors de l’ajout de VideoHub.

1. Dans **Canal principal** (Primary channel), activez le canal et saisissez le **Domaine ou IP** et le **Port** du récepteur.
2. Choisissez le **Protocole** : **SIA DC-09_2012** pour un récepteur tiers, **SIA DC-09_IPcom** ou
   **TRK8** pour un récepteur TRIKDIS IPcom.
3. Pour DC-09, activez **Activer le chiffrement** et saisissez la **Clé de chiffrement** de 16 caractères
   utilisée par le récepteur.
4. Réglez **Ping réseau (IP)** et **Test périodique** selon les exigences du centre de télésurveillance.
5. Saisissez le compte dans **Options système** → **N° de compte**, ainsi que le **Numéro** et la
   **Ligne** du récepteur dans la carte **Récepteur**.
6. Appuyez sur **Écrire** (Write).

Utilisez **Canal de secours** pour une deuxième adresse de récepteur, et **Canal parallèle** pour transmettre à un
second centre de télésurveillance en même temps.

### Numéros de zone

Chaque caméra transmet au centre de télésurveillance avec son propre numéro de zone : la **Video zone base**
(Paramètres avancés → **Caméras**, 900 par défaut) plus l’ID de la caméra : avec la valeur par défaut, la caméra 1 est la zone 901.
Choisissez une base qui ne chevauche pas les numéros de zone d’une centrale d’alarme qui transmet sur le même
compte.

## Consulter les alarmes

### Dans l’application Protegus

<span class="trik-mob-pair"><span class="trik-mob-pair__item">![Application Protegus, écran d’accueil d’un système VideoHub : la partition Video, Ready to arm, Disarmed, les boutons Sleep, Arm, Disarm et Stay, et les boutons des caméras Backyard et Street avec leurs dernières détections.](./protegus-app/vh-home-phone.webp){ .trik-mob-img }</span><span class="trik-mob-pair__item">![Application Protegus, alarme vidéo de la caméra Backyard, onglet Cropped : une personne repérée « PERSON | 75% », le nom du système et l’heure de l’événement, et les onglets Cropped, Snapshot, Preview et Video.](./protegus-app/vh-event-details-phone.webp){ .trik-mob-img }</span></span>

- **Écran d’accueil** : chaque caméra affiche l’image de sa dernière alarme (ou une image en direct, si cela est réglé dans le paramètre
  **Home screen button snapshot** de la caméra). Appuyez dessus pour ouvrir la **vue en direct**.
- **Événements** : les alarmes vidéo apparaissent dans la liste des événements du système avec une image. En ouvrir une affiche les
  onglets **Recadrée** (**Détails** pour le personnel de l’entreprise), **Capture** (image complète), **Aperçu** et
  **Vidéo**. La
  vidéo se charge à l’ouverture de l’onglet.
- **Les notifications push** contiennent l’image : l’utilisateur voit ce qui s’est passé avant d’ouvrir l’application.

La vue en direct est une connexion directe (poste à poste) entre l’application et VideoHub. Sur un réseau qui
bloque ce type de connexion (pare-feu d’entreprise stricts), elle peut ne pas s’ouvrir.

### Dans le compte entreprise Protegus (opérateurs)

![Compte entreprise Protegus, page Video : « Video events » avec la recherche et « Show reviewed events », trois alarmes non examinées du système Sample system, caméras Backyard et Street, chacune avec une image recadrée de la voiture ou de la personne détectée et son heure.](./protegus-app/vh-operator-video-events-desktop.webp)

Le menu **Vidéo** (Video) ouvre **Événements vidéo** (Video events), qui liste toutes les alarmes vidéo des systèmes de l’entreprise, les plus récentes en premier. Chaque
carte affiche l’image recadrée, le système, la caméra et l’heure ; le survol lit l’aperçu.

- Les nouvelles alarmes sont marquées **Non examiné** (Unreviewed). Ouvrez l’alarme et appuyez sur **Marquer comme examiné** (Mark as reviewed) ; cochez **Examiner tous les événements de la même caméra** (Review
  all events for same camera) pour traiter d’un coup une rafale d’une même caméra.

    ![Compte entreprise Protegus, alarme vidéo de la caméra Backyard, onglet Details : nom du système, nom de la caméra et heure de l’événement, l’image recadrée avec « PERSON | 75% », une zone Notes, la case « Review all events for same camera » et le bouton « Mark as reviewed ».](./protegus-app/vh-operator-event-details-desktop.webp)

- **Afficher les événements examinés** (Show reviewed events) affiche ou masque ceux qui ont déjà été traités.
- Recherchez par nom de système, numéro de compte, identifiant unique, adresse, utilisateur, installateur ou étiquette.
- Les opérateurs peuvent ajouter des notes à une alarme ; une icône sur la carte indique qu’elle comporte des notes.

## Mise à jour du firmware

1. Ouvrez le système VideoHub et allez dans **Paramètres** → **Informations système** (System information).
2. Sous **Firmware**, l’application affiche le **Firmware actuel** (Current firmware) et **Mise à jour du firmware disponible** si une
   version plus récente existe.
3. Appuyez sur **Mettre à jour** (Update) à côté de la version. La barre de progression indique la mise à jour ; VideoHub redémarre une fois
   celle-ci terminée.

| Message | Signification |
|---|---|
| Échec de la connexion FTP | VideoHub n’a pas pu télécharger le fichier. Vérifiez sa connexion Internet et réessayez. |
| Fichier firmware corrompu | Le téléchargement a été endommagé. Réessayez. |
| Cette version de firmware est plus ancienne que la version minimale prise en charge. | Choisissez une version plus récente. |
| Erreur interne de l’appareil | Contactez le support. |

## Liste de contrôle de mise en service

Avant de quitter le site :

1. Le firmware est en version 1.04 ou plus récente.
2. Chaque caméra affiche une image en vue en direct.
3. Chaque caméra a des masques pour les objets statiques et, si utile, une zone d’alarme.
4. Parcourez le champ de chaque caméra, de jour et, pour les caméras infrarouges, dans l’obscurité. Une alarme arrive
   dans l’application et au centre de télésurveillance, avec son image et son clip.
5. Armez et désarmez la partition : les alarmes n’arrivent que lorsqu’elles le doivent (**Suivre l’état de la partition vidéo**).
6. Le centre de télésurveillance a reçu l’événement de test et ouvert le lien de l’image.

## Dépannage

| Constat | Cause possible | Que faire |
|---|---|---|
| **L’appareil est déconnecté** à l’ajout | Pas d’Internet, ou identifiant unique erroné | Vérifiez l’identifiant unique et les voyants, puis le câble ; ou utilisez la [configuration Bluetooth](#32-raccordement-en-wi-fi-configuration-bluetooth). |
| **Aucune caméra trouvée** | Caméra sur un autre réseau, ou RTSP désactivé | Vérifiez que la caméra est sur le réseau de VideoHub et que le RTSP est activé ; ajoutez-la manuellement. |
| *Cette URL n’est pas valide* | Un lien entier collé dans le champ du chemin, ou un port erroné | Saisissez uniquement le chemin, commençant par `/`. |
| *Les caractères spéciaux ne sont pas autorisés* | Le mot de passe de la caméra contient des symboles | Remplacez le mot de passe dans la caméra par des lettres et des chiffres. |
| La vue en direct reste noire | La caméra envoie du H.265, ou le réseau bloque les connexions directes | Réglez la caméra sur H.264. Essayez depuis un autre réseau. |
| **Une erreur s’est produite lors du téléchargement de la capture.** | VideoHub ne peut pas lire la caméra | Vérifiez l’adresse, l’identifiant de connexion et le chemin de flux de la caméra. |
| Trop d’alarmes | Pas de masques, sensibilité trop élevée, détection toujours active | Voir [Masques et zone d’alarme](#62-masques-et-zone-dalarme) et le tableau qui s’y trouve. |
| Aucune alarme | Mode de détection OFF, partition désarmée avec Suivre l’état de la partition vidéo, ou une zone exclut l’objet | Vérifiez le mode de détection, l’état de la partition et les objets de la zone. |
| Alarmes dans l’application mais pas au centre de télésurveillance | Transmission télésurveillance désactivée ou erronée | Vérifiez le canal, le compte, le numéro de récepteur et la clé de chiffrement. |
| **Une erreur s’est produite lors du téléchargement de la vidéo.** | Le clip n’est plus sur VideoHub, ou VideoHub est hors ligne | Les clips ne sont conservés que pendant la durée de conservation ; les images restent. |

## Limites connues

- **Aucune alarme pour l’instant lorsqu’une caméra cesse d’envoyer de la vidéo** (câble coupé, caméra éteinte).
- Personnes et véhicules uniquement ; pas de détection d’incendie ni de fumée.
- Testé avec 8 caméras en 1080p. La configuration à 16 caméras est en cours de test.
- La vue en direct nécessite un réseau qui autorise les connexions directes.
- La reconnaissance de plaques (LPR) n’est pas encore disponible pour les installateurs.

## Paramètres dans l’application Protegus

Ce sont les **Paramètres avancés** de VideoHub (le configurateur). Ouvrez le système, puis **Paramètres**
→ **Paramètres avancés**, et appuyez sur **Lire** (Read). Modifiez ce qu’il faut, puis appuyez sur **Écrire** (Write). Le code d’accès de configuration
par défaut est `12345678`.

Le menu latéral propose aussi **Télécharger les paramètres** (Download settings) (enregistrer la configuration dans un fichier) et **Envoyer les
paramètres** (Upload settings) (la charger dans un autre VideoHub ; le fichier est vérifié avant d’être appliqué).

### Options système

![Application Protegus, configurateur VideoHub, page System Options : carte Object avec Object Name « Sample system », Account ID 1234 et Module ID ; carte Access & Permissions avec Cloud access code, Full access et Limited access.](./protegus-app/vh-systemoptions-desktop-content.webp)

#### Objet

| Paramètre | Fonction | Valeurs |
|---|---|---|
| **Nom du compte** (Object Name) | Le nom du site enregistré dans VideoHub. | jusqu’à 31 caractères |
| **N° de compte** (Account ID) | Numéro de compte transmis au centre de télésurveillance. | hexadécimal, jusqu’à 8 caractères |
| **ID du module** (Module ID) | L’identifiant de VideoHub. | hexadécimal, jusqu’à 10 caractères |

#### Accès et autorisations

| Paramètre | Fonction | Valeurs |
|---|---|---|
| **Code d’accès au cloud** (Cloud access code) | Code d’accès pour la configuration via le cloud Protegus. | jusqu’à 6 caractères |
| **Administrateur** (Full access) | Code de configuration avec accès complet. | jusqu’à 8 caractères ; par défaut `12345678` |
| **Installateur** (Limited access) | Code de configuration avec accès limité. | jusqu’à 8 caractères |

### Communication : réseaux

![Application Protegus, configurateur VideoHub, page Networks : carte WiFi avec Enabled désactivé, et carte Ethernet 1 avec DHCP activé.](./protegus-app/vh-communication-connection-desktop-content.webp)

Une carte par réseau : **Ethernet 1**, **Ethernet 2** (si le modèle en dispose) et **WiFi**.

| Paramètre | Fonction | Valeurs |
|---|---|---|
| **Activé** (Enabled) (WiFi uniquement) | Utilise le Wi-Fi. | activé / désactivé |
| **SSID**, **Mot de passe** (Password) (WiFi uniquement) | Le réseau Wi-Fi et son mot de passe. | jusqu’à 40 / 55 caractères |
| **DHCP** | Obtient l’adresse auprès du réseau. Désactivez-le pour définir l’**Adresse IP**, le **Masque de sous-réseau**, l’**Adresse de la passerelle** et le **DNS**. | activé / désactivé |

### Communication : transmission télésurveillance

![Application Protegus, configurateur VideoHub, page CMS Reporting : Primary channel activé, Domain or IP 203.0.113.10, Port 55000, Protocol SIA DC-09_2012, Encryption key, Enable encryption activé, Switch to backup after 3 attempts, Network (IP) Ping activé avec une période de 180 secondes, Periodic test désactivé, Backup channel ; Parallel channel désactivé ; carte Receiver avec Number 1 et Line 1.](./protegus-app/vh-communication-cmsreporting-desktop-content.webp)

Deux cartes, **Canal principal** et **Canal parallèle**, chacune avec un **Canal de secours** facultatif.

| Paramètre | Fonction | Valeurs |
|---|---|---|
| Interrupteur du canal | Active le canal. | activé / désactivé |
| **Domaine ou IP** (Domain or IP), **Port** | L’adresse du récepteur. | jusqu’à 36 caractères ; 0–65535 |
| **Protocole** (Protocol) | Format des messages. | TRK8, SIA DC-09_2012, SIA DC-09_IPcom (toujours chiffré) |
| **Activer le chiffrement**, **Clé de chiffrement** (Enable encryption, Encryption key) | Chiffrement DC-09. | 16 caractères |
| **Basculer vers le secours après** (Switch to backup after) | Nombre de tentatives échouées avant l’utilisation du canal de secours. | tentatives |
| **Revenir au canal principal après** (Switch back to primary after) (secours) | Quand revenir au canal principal. | minutes |
| **Ping réseau (IP)** (Network (IP) Ping) | Vérification de la connexion avec le récepteur. | 30–86400 secondes |
| **Test périodique** (Periodic test) | Événement de test périodique. | 1–10080 minutes |
| **Numéro**, **Ligne** (carte Récepteur) (Number, Line) | Numéro et ligne du récepteur attribués par le centre de télésurveillance. | hexadécimal, jusqu’à 6 caractères |

### Partitions et zones : partitions

![Application Protegus, configurateur VideoHub, page Areas (Partitions) : partition 01 « Video », état Disarmed, avec Refresh status et « + Add areas ».](./protegus-app/vh-areas-desktop-content.webp)

La liste des partitions de VideoHub, avec leur état. **Ajouter des partitions** (Add areas) en active d’autres, et **Nom de la partition** (Area name)
renomme l’une d’elles. Les liens d’armement se règlent dans les paramètres de partition de l’application : voir
[Associer VideoHub à un système d’alarme](#41-associer-videohub-a-un-systeme-dalarme).

### Appareils et interfaces : caméras

![Application Protegus, configurateur VideoHub, page Cameras : Video zone base 900 et un tableau de deux caméras, 1 Backyard à 192.168.1.101 et 2 Street à 192.168.1.102, port 554, toutes deux Enabled, chacune avec Edit ; bouton « + Add ».](./protegus-app/vh-cameras-desktop-content.webp)

| Paramètre | Fonction | Valeurs |
|---|---|---|
| **Video zone base** | S’ajoute à l’ID de la caméra pour former le numéro de zone transmis au centre de télésurveillance. | 1–990 ; 900 par défaut |
| **High resolution recording retention (days)** | Durée pendant laquelle VideoHub conserve les clips en pleine résolution. | 1–30 ; 3 par défaut ; firmware 1.05 |

Le tableau liste les caméras avec **ID**, **Nom**, **Adresse IP de la caméra**, **Port** et état.
**+ Ajouter** → **Ajouter caméra** en ajoute une ; **Modifier** ouvre les mêmes paramètres de caméra décrits dans
[Ajouter des caméras](#5-ajouter-des-cameras) et [Configurer la détection](#6-configurer-la-detection).
