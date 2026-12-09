# Contrôleur de portail GATOR WiFi

<div style="text-align: center;">
  <img src="./image1.webp" alt="Face avant du contrôleur GATOR WiFi avec les voyants NETWORK, DATA et STATUS. Le boîtier porte la mention 9–32 V DC, 0,15 A max. Le bornier du bas est repéré +DC, -DC, 1 I/O, 2 I/O, 3 I/O, 4 I/O, +AUX, NC, C, NO, A RS485 et B RS485 ; NC, C et NO portent la mention 5 OUT." width="400">
</div>


##  Description

Le contrôleur WiFi GATOR WiFi permet de commander à distance un portail automatique (ou un autre équipement électrique).

Le GATOR WiFi se commande avec l’application Protegus2. Le contrôleur reconnaît jusqu’à 1000 utilisateurs (l’adresse e-mail de chaque utilisateur doit être indiquée). Il est possible de définir pour le GATOR WiFi une programmation horaire de commande par utilisateur, ainsi qu’un compteur limitant le nombre de commandes d’un utilisateur donné. Le contrôleur peut envoyer au récepteur du centre de télésurveillance (CMS) et à l’application Protegus2 des messages signalant l’activation et le rétablissement des entrées et des sorties.

### Caractéristiques

**Commande à distance**

- Avec l’application mobile *Protegus2*.

**Messages pour les utilisateurs**

- Envoie les messages d’événements à l’application *Protegus2*.

**Messages pour la société de télésurveillance**

- Envoie les informations d’événements en codes Contact ID aux récepteurs logiciels et matériels TRIKDIS, qui fonctionnent avec tout logiciel de télésurveillance.

- Peut envoyer en même temps les messages d’événements au récepteur de la société de télésurveillance et fonctionner avec l’application *Protegus2*.

- Si la liaison avec le récepteur principal est perdue, les messages sont envoyés automatiquement à un récepteur de secours.

**Entrées et sorties**

- 4 entrées/sorties universelles. Le mode de fonctionnement (entrée NO ; NC ; EOL, ou sortie) est configurable.

- 1 sortie (OUT) : relais.


- Avec un module d’extension iO-LORA, vous pouvez ajouter une entrée et une sortie (contact de relais). Au total, vous pouvez ajouter 8 modules d’extension iO-LORA (jusqu’à 8 entrées et 8 sorties supplémentaires).

**Configuration et installation**

- Installation rapide et simple.

- L’ajout et la suppression d’utilisateurs se font avec l’application Protegus2 (connecté avec les droits d’administrateur) ou avec le logiciel TrikdisConfig.

- L’appareil se configure avec un câble USB Mini-B ou à distance avec le logiciel TrikdisConfig.

- Mise à jour du firmware à distance.

### Caractéristiques techniques 

| Paramètre | Description |
|:---|----|
| Tension d’alimentation | 9-32 V DC |
| Consommation | 150 mA |
| Entrées/​sorties universelles | 4, configurables en entrée IN de type NC, NO, EOL=10 kΩ, ou en sortie OUT (collecteur ouvert (OC) 50 mA) |
| Sortie | 1, relais, 1 A 30 V DC, 0,5 A 125 V AC |
| Connexion au CMS | TCP/​IP ou UDP/​IP par WiFi |
| Protocole de transmission des événements | TRK_TCP ou TRK_UDP |
| Clé de chiffrement | Clé de chiffrement de 6 caractères |
| Fréquence WiFi | 2,4 GHz |
| Protocole WiFi | 802.11 b/​g/​n |
| Mode de sécurité | WPA, WPA2, WPA mixte |
| Type de configuration réseau | DHCP ou configuration réseau manuelle (avec un téléphone ou un ordinateur portable) |
| Mémoire des événements non envoyés | Jusqu’à 60 événements |
| Mémoire du journal des événements | Jusqu’à 5000 événements |
| Utilisateurs qui ont le droit de commande | 1000  |
| Modules pris en charge | iO-LORA : module d’extension (avec l’iO-LORA, un émetteur-récepteur RF-LORA doit être raccordé au GATOR WiFi) |
| Conditions d’utilisation | Température de –10 °C à +50 °C, humidité relative jusqu’à 80 % à +20 °C |
| Dimensions | 88 x 62 x 26 mm |
| Poids | 80 g |

### Éléments du contrôleur 

1.  Voyants lumineux.

2.  Fente d’ouverture du boîtier (face avant).

3.  Port USB Mini-B pour la programmation du contrôleur.

4.  Bornier pour les raccordements externes.

5.  Bouton d’activation du mode de configuration WiFi du module.

<img alt="Vues numérotées du contrôleur GATOR WiFi. Vue de face à gauche : 1 voyants lumineux ; 2 fente d’ouverture du boîtier (face avant). Vue de droite, couvercle retiré : 3 port USB Mini-B pour la programmation du contrôleur ; 4 bornier pour les raccordements externes ; 5 bouton d’activation du mode de configuration WiFi du module." src="./image4.webp" style="width:4.853343175853018in;height:2.8366721347331585in" />

### Rôle des bornes 

| Borne | Description                                    |
|----------|:-----------------------------------------------|
| +DC      | Borne d’alimentation (9-32 V DC positif)            |
| -DC      | Borne d’alimentation (9-32 V DC négatif)            |
| 1 I/​O    | Entrée/sortie (valeur d’usine : entrée, NO)      |
| 2 I/​O    | Entrée/sortie (valeur d’usine : entrée, NO)      |
| 3 I/​O    | Entrée/sortie (valeur d’usine : sortie de type OC) |
| 4 I/​O    | Entrée/sortie (valeur d’usine : sortie de type OC) |
| +AUX     | Borne d’alimentation positive pour appareils externes   |
| NC       | Borne NC du relais                    |
| C        | Borne C du relais                     |
| NO       | Borne NO du relais                    |
| A RS485  | Contact A du bus *RS485*                 |
| B RS485  | Contact B du bus *RS485*                 |

### Signalisation par voyants 

| Voyant | État | Description |
|-----------|--------------|-------------|
| NETWORK | Vert fixe | Connecté au réseau WiFi |
| NETWORK | Vert clignotant | Tentative de connexion au réseau WiFi |
| NETWORK | Jaune clignotant | Niveau du signal de 0 à 5. |
| NETWORK | Clignotement rapide vert et jaune | Mode de configuration WiFi |
| DATA | Vert fixe | Un message est en cours d’envoi |
| DATA | Jaune fixe | Des messages d’événements non envoyés se trouvent dans la mémoire tampon |
| STATUS | Vert clignotant | Aucun problème de fonctionnement |
| STATUS | 1 clignotement rouge | Connexion au réseau WiFi impossible |
| STATUS | 2 clignotements rouges | Signal WiFi faible |
| STATUS | 3 clignotements rouges | Connexion impossible au récepteur IP par le canal principal |
| STATUS | 4 clignotements rouges | Connexion impossible au serveur Protegus2 |
| STATUS | 5 clignotements rouges | Connexion impossible aux deux canaux du récepteur |
| STATUS | 6 clignotements rouges | L’horloge interne du GATOR WiFi n’est pas réglée |
| STATUS | 7 clignotements rouges | Tension d’alimentation insuffisante |

Si la signalisation par voyants ne fonctionne pas, vérifiez l’alimentation et les raccordements.

!!! note
    Avant de commencer l’installation, vérifiez que vous disposez du
    matériel nécessaire :
    
    1.  Un câble USB Mini-B pour la configuration.
    
    2.  Un câble d’au moins 4 fils pour raccorder le contrôleur.
    
    3.  Un tournevis plat de 2,5 mm.
    
    Commandez le matériel nécessaire séparément auprès de votre revendeur local.
### Contenu standard du colis : contrôleur *GATOR WiFi* 

|  \- | Contrôleur GATOR WiFi       | 1 pièce  |
|----:|-----------------------------------|--------|
|  \- | Résistance 10 kΩ                    | 3 pièces |
|  \- | Ruban adhésif double face (5 cm) | 1 pièce  |
|  \- | Vis                             | 2 pièces |

## Schémas de raccordement du contrôleur *GATOR WiFi* 

### Fixation 

1.  Retirez le couvercle supérieur. Retirez la partie enfichable du bornier.

2.  Retirez la carte électronique.

3.  Fixez la base du boîtier à l’endroit voulu avec les vis.

4.  Remettez en place la carte et le bornier.

5.  Refermez le couvercle supérieur.

<img alt="Schémas de fixation. À gauche : une languette de maintien latérale est entourée, avec une flèche vers l’extérieur. À droite : deux trous de vis de la base du boîtier sont entourés." src="./image5.webp" style="width:3.937007874015748in;height:2.0551181102362204in" />

### Schéma de raccordement de l’alimentation 

Raccordez le contrôleur GATOR WiFi avec des fils d’après le schéma ci-dessous.

<img alt="Schéma de raccordement : source d’alimentation DC vers le GATOR WiFi, et 5 OUT vers la commande du portail. Alimentation (9-32 V, 0,2 A) : positif vers +DC, négatif vers -DC. Commande du portail : contacts C et NO de 5 OUT, pouvoir de coupure 1 A / 30 V DC ou 0,5 A / 125 V AC." src="./image6.webp" style="width:3.47500656167979in;height:2.657505468066492in" />

### Schéma de raccordement d’un lecteur RFID (Wiegand 26/34)

La configuration du contrôleur avec un lecteur RFID est décrite au chapitre 5.3, fenêtre « IN/OUT ». Seule la sortie 5 OUT peut être commandée par un lecteur RFID.

Schéma de raccordement d’un lecteur RFID au contrôleur GATOR WiFi.

<img alt="Schéma de raccordement : lecteur RFID avec clavier (Wiegand 26/34) vers le GATOR WiFi. Alimentation (9-16 V, 0,5 A) et lecteur R rouge (+U) vers +DC ; négatif de l’alimentation et B noir (GND) vers -DC. G vert (D0) vers 1 I/O ; W blanc (D1) vers 2 I/O. Bouton de sortie (Exit) entre -DC et 3 I/O. Commande du portail sur C et NO de 5 OUT, pouvoir de coupure 1 A / 30 V DC ou 0,5 A / 125 V AC." src="./image7.webp" style="width:4.362508748906387in;height:3.777507655293088in" />

Dans TrikdisConfig, le champ « **Wiegand reader mode** » doit être coché. Lorsque vous appuyez sur le bouton « **Exit** », la sortie « **5OUT** » du contrôleur est activée pendant la durée d’impulsion définie.

<img alt="TrikdisConfig WP17, fenêtre IN/OUT : Wiegand reader mode est coché. La ligne 5 OUT est réglée sur Output, Pulse, avec une impulsion de 3 secondes." src="./image8.webp" style="width:7.086614173228346in;height:2.3897637795275593in" />

### Schéma de raccordement du module d’extension iO-LORA avec lecteur RFID 

Contrôleur GATOR WiFi en version de firmware 1.21 ou supérieure.

Raccordez l’émetteur-récepteur RF-LORA au contrôleur GATOR WiFi. Vous pouvez ensuite utiliser le module d’extension iO-LORA auquel est raccordé le lecteur RFID (Wiegand 26/34). Le lecteur RFID commande la sortie PGM du module d’extension iO-LORA auquel il est raccordé. Le GATOR WiFi et les huit modules iO-LORA qui lui sont raccordés peuvent commander neuf portails ou portes différents.

<img alt="Schéma de raccordement : GATOR WiFi vers RF-LORA. +DC vers +DC, -DC vers -DC, A RS485 vers A RS485, B RS485 vers B RS485 ; alimentation DC commune 9-16 V, 0,5 A. Le RF-LORA communique sans fil jusqu’à 5000 m avec les iO-LORA. L’iO-LORA 1 (en haut) et l’iO-LORA 8 (en bas) ont chacun une alimentation 9-16 V vers +DC et -DC ; lecteur R rouge (+U) vers +DC, B noir (GND) vers -DC, G vert (D0) vers D0, W blanc (D1) vers D1 ; bouton de sortie (Exit) entre COM et IN ; commande du portail sur C et NO, pouvoir de coupure 2 A / 230 V AC." src="./image9.webp" style="width:6.889763779527559in;height:6.409448818897637in" />

Lancez TrikdisConfig. Raccordez le GATOR WiFi à l’ordinateur par un câble USB Mini-B, ou connectez-vous à distance. Cliquez sur le bouton **Read [F4]** : TrikdisConfig affiche les paramètres actuels du contrôleur. Si le code est demandé, saisissez dans la fenêtre qui s’affiche le code à 6 chiffres de l’administrateur ou de l’installateur. Sélectionnez « **iO-LORA controller** » dans la liste « **Modules** ». Dans le champ « **Serial No.** », saisissez le numéro de série de l’appareil.

<img alt="TrikdisConfig WP17, fenêtre Modules : la ligne 1 indique iO-LORA controller dans Module ; les champs Module et Serial No. sont mis en évidence." src="./image10.webp" style="width:7.086614173228346in;height:1.4173228346456692in" />

Dans la liste « **IN/OUT** », la fonction « **EXIT button** » doit être attribuée à l’entrée « **6 IN** ». Lorsque vous appuyez sur le bouton « **Exit** », la sortie « **7 OUT** » de l’iO-LORA est activée pendant la durée d’impulsion définie.

<img alt="TrikdisConfig WP17, fenêtre IN/OUT : 6 IN est en surbrillance avec Function Exit button, Name IN6 et type NO. 5 OUT et 7 OUT sont des sorties (Output) avec une impulsion (Pulse) de 3 secondes, et Wiegand reader mode est coché." src="./image11.webp" style="width:7.086614173228346in;height:2.6929133858267716in" />

Dans la liste « **Users** », indiquez le numéro du badge RFID, le nom de l’utilisateur, activez le droit de commander la sortie PGM, indiquez la sortie PGM (qui sera commandée par l’utilisateur) et le code. Une fois les paramètres définis, cliquez sur **Write [F5]**. Attendez la fin de la mise à jour des paramètres du contrôleur. Cliquez sur « **Disconnect** » et débranchez le câble USB.

<img alt="TrikdisConfig WP17, fenêtre User list, onglet Users : le champ RFID Code est en surbrillance dans une ligne d’utilisateur. Deux utilisateurs ont la sortie 5 cochée et leurs champs Code sont en surbrillance." src="./image12.webp" style="width:7.086614173228346in;height:1.9015748031496063in" />

Activez la sortie PGM avec le badge RFID ou le code. Appuyez sur le bouton « **Exit** » (la sortie PGM doit s’activer pendant la durée d’impulsion définie).

### Schémas de raccordement des entrées 

Le GATOR WiFi possède quatre bornes **I/O** (entrées/sorties) universelles, utilisables en entrée ou en sortie. Ces entrées fonctionnent en mode NC, NO ou EOL. Raccordez les entrées selon le type défini (NC, NO, EOL), comme le montrent les schémas ci-dessous :

<img alt="Quatre schémas de raccordement : -DC du GATOR WiFi vers xI/O. Normalement ouvert (NO) : contact NO en série. Normalement fermé (NC) : contact NC en série. Normalement fermé avec résistance de fin de ligne (EOL) de 10 kΩ : contact NC et résistance de 10 kΩ en série. Normalement ouvert avec résistance de fin de ligne (EOL) de 10 kΩ : contact NO et résistance de 10 kΩ en parallèle." src="./image13.webp" style="width:6.050012029746282in;height:1.500003280839895in" />

### Schéma de raccordement du relais 

Les contacts du relais permettent de commander à distance (mise en marche/arrêt) différents appareils électriques. La borne xI/O doit être configurée en mode « Output » (sortie).

<img alt="Schéma de raccordement : GATOR WiFi vers un relais. Bobine du relais : +AUX vers une borne de la bobine, xI/O vers l’autre. Les bornes de contact du relais sont repérées NC, C et NO." src="./image14.webp" style="width:2.5450054680664915in;height:0.8875021872265967in" />

### Schéma de raccordement d’une LED 

La borne xI/O doit être configurée en mode « Output » (sortie).

<img alt="Schéma de raccordement : GATOR WiFi vers une LED. +AUX est relié à xI/O par une résistance de 2k2 et la LED en série." src="./image15.webp" style="width:2.0925043744531933in;height:0.7475010936132983in" />

## Commande avec l’application *Protegus2* 

Avec l’application Protegus2, les utilisateurs commandent le contrôleur à distance. Ils voient aussi l’état du système et reçoivent tous les messages d’événements du système.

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

    1.  L’alimentation doit être branchée (le voyant « **STATUS** » doit clignoter
        en vert) ;

    2.  Le contrôleur doit être enregistré sur le réseau (le voyant « **NETWORK** » doit être
        vert fixe et clignoter en jaune).
Sélectionnez **Ajouter un système** (Add new system).

<img alt="Menu de l’application Protegus2 avec l’entrée Add new system mise en évidence." src="./image22.webp" style="width:2.7559055118110236in;height:2.6141732283464565in" />

Saisissez le numéro d’**identifiant unique (MAC)** (Unique ID/MAC) du contrôleur, indiqué sur le produit ou sur l’étiquette de l’emballage. Appuyez sur **Suivant** (Next).

<img alt="Écran Scan QR code de Protegus2. Le champ Unique ID/IMEI, le QR code sur l’étiquette du produit et le bouton Next sont mis en évidence comme moyens d’identifier et d’ajouter l’appareil." src="./image23.webp" style="width:2.7559055118110236in;height:4.9015748031496065in" />

Appuyez sur **Start WiFi configuration WP17**.

<img alt="Écran Check device de Protegus2 : Device is offline. Start WiFi configuration for WP17 est mis en évidence sous les vérifications de l’appareil et le bouton Retry." src="./image24.webp" style="width:2.7559055118110236in;height:4.539370078740157in" />

Avec un tournevis plat, retirez le couvercle du GATOR WiFi. Maintenez le bouton « **PAIR** » enfoncé pendant 3 secondes. Le voyant « **NETWORK** » se met à clignoter rapidement en vert et en jaune. Relâchez le bouton. Le contrôleur GATOR WiFi est entré en mode d’enregistrement sur le réseau WiFi.

<img alt="Écran Scan nearby devices de Protegus2 : Scanning nearby WP17. Il invite à maintenir le bouton de l’appareil enfoncé jusqu’à ce que le voyant NETWORK clignote en vert et en jaune ; une flèche indique l’emplacement du bouton sur le schéma de l’appareil." src="./image25.webp" style="width:2.7559055118110236in;height:4.003937007874016in" />

Attendez que le contrôleur GATOR WiFi (WP17) soit trouvé. Appuyez sur **OK**.

<img alt="Écran Device de Protegus2 : Found WP17, avec le bouton OK mis en évidence." src="./image26.webp" style="width:2.7559055118110236in;height:2.661417322834646in" />

Sélectionnez le réseau WiFi auquel le contrôleur GATOR WiFi sera connecté.

<img alt="Écran WiFi configuration de Protegus2 : le réseau Trikdis2 figure sous WiFi connections, sa ligne est mise en évidence pour la sélection." src="./image27.webp" style="width:2.7559055118110236in;height:2.1023622047244093in" />

Saisissez le mot de passe du réseau WiFi. Appuyez sur **OK**.

<img alt="Écran WiFi configuration de Protegus2 : boîte de dialogue du mot de passe WiFi avec un champ masqué et le bouton OK mis en évidence." src="./image28.webp" style="width:2.7559055118110236in;height:2.559055118110236in" />

Appuyez sur **Connecter** (Connect).

<img alt="Écran Connecting to WP17 de Protegus2 : Connect to device? Il explique que Protegus2 utilisera un réseau WiFi temporaire et met en évidence Connect." src="./image29.webp" style="width:2.7559055118110236in;height:3.6850393700787403in" />

Attendez que le contrôleur se connecte.

<img alt="Écran de connexion de Protegus2 : 00:49 restantes, Waiting for device to come online et Connecting to WP17." src="./image30.webp" style="width:2.7559055118110236in;height:2.5551181102362204in" />

Saisissez le nom du système. Appuyez sur **Suivant**.

<img alt="Écran Add new system de Protegus2 : Name est réglé sur WP17, Time zone indique Europe/Vilnius et Next est mis en évidence." src="./image31.webp" style="width:2.7559055118110236in;height:2.6811023622047245in" />

Appuyez sur **Sauter** (Skip).

<img alt="Écran System added successfully de Protegus2. Il propose Personalize pour modifier les noms par défaut ou l’option Skip, mise en évidence." src="./image32.webp" style="width:2.7559055118110236in;height:3.7755905511811023in" />

Patientez 1 minute. Le contrôleur GATOR WiFi quitte de lui-même le mode d’appairage au bout de quelques minutes (ou maintenez le bouton « **PAIR** » enfoncé pendant 3 secondes jusqu’à ce que le voyant « **NETWORK** » cesse de clignoter rapidement en vert et en jaune).

<img alt="Écran du système WP17 de Protegus2 : état Online et commande Output5. Un bandeau orange indique que le système peut mettre jusqu’à 1 minute pour être pleinement opérationnel." src="./image33.webp" style="width:2.7559055118110236in;height:2.377952755905512in" />

Activez la sortie PGM en appuyant sur l’icône **Sortie 5** (Output5).

<img alt="Écran du système WP17 de Protegus2 : état Online, commande Output5 mise en évidence." src="./image34.webp" style="width:2.7559055118110236in;height:1.9133858267716535in" />

## Ajouter un widget sur votre téléphone 

Le widget de commande du portail peut être placé sur l’écran d’accueil de votre téléphone. Le contrôleur doit être enregistré dans le cloud Protegus2. Connectez-vous à l’application Protegus2 sur votre téléphone. Fermez la fenêtre de Protegus2.

Touchez l’écran et maintenez le doigt appuyé. Une barre de paramètres s’affiche.

1.  Appuyez sur **Widgets**.

<img alt="Écran d’accueil Android en mode édition. Le repère 1 met en évidence Widgets dans la barre de paramètres du bas." src="./image35.webp" style="width:2.7559055118110236in;height:3.02755905511811in" />

Repérez Protegus2 dans la barre de paramètres.

2. Sélectionnez « Protegus2 ».

<img alt="Sélecteur de widgets Android. Le repère 2 met en évidence le groupe de widgets Protegus 2." src="./image36.webp" style="width:2.7559055118110236in;height:3.0708661417322833in" />

3. Appuyez sur **Switch Protegus2**.

<img alt="Sélecteur de widgets Android affichant les widgets Protegus 2. Le repère 3 met en évidence le widget Switch Protegus 2." src="./image37.webp" style="width:2.7559055118110236in;height:3.0708661417322833in" />

4. Sélectionnez la sortie du contrôleur **WP17 Output5**.

5.  Appuyez sur **ADD WIDGET** (ajouter le widget).

<img alt="Écran du widget Protegus : le repère 4 marque la sortie du contrôleur WP17 Output5 ; le repère 5 marque le bouton ADD WIDGET." src="./image38.webp" style="width:2.7559055118110236in;height:2.145669291338583in" />

6. Une icône apparaît sur l’écran du téléphone.

<img alt="Le repère 6 marque le widget bouton marche/arrêt Output5 dans le sélecteur de widgets Protegus 2. En dessous, Switch Protegus 2 est affiché comme widget de 1 x 1." src="./image39.webp" style="width:2.7559055118110236in;height:3.1141732283464565in" />

7. Revenez à l’écran d’accueil. Appuyez sur l’icône.

<img alt="Écran d’accueil du téléphone avec le repère 7 autour du widget gris Output5 (bouton marche/arrêt), à côté de l’icône de l’application Protegus 2." src="./image40.webp" style="width:2.7559055118110236in;height:1.6456692913385826in" />

Un cercle indiquant que la sortie PGM est activée apparaît à l’écran.

<img alt="Écran d’accueil du téléphone avec le widget gris Output5 à côté de l’icône de l’application Protegus 2. Un grand cercle blanc avec un bouton marche/arrêt gris et un petit symbole d’actualisation apparaît en dessous." src="./image41.webp" style="width:2.7559055118110236in;height:2.8818897637795278in" />

8. Lorsque le contrôleur est raccordé à un portail automatique avec indication de l’état du portail, l’icône indique si le portail est ouvert ou fermé.

<img alt="Écran d’accueil du téléphone avec le repère 8 autour du widget Output5, dont le bouton marche/arrêt est vert." src="./image42.webp" style="width:2.7559055118110236in;height:1.5393700787401574in" />

## Définition des paramètres avec le logiciel *TrikdisConfig* 

Avec TrikdisConfig, vous pouvez modifier les paramètres du contrôleur GATOR WiFi d’après les descriptions des fenêtres du logiciel ci-dessous.

1.  Téléchargez le logiciel de configuration TrikdisConfig sur [www.trikdis.com/lt](http://www.trikdis.com/lt) ([lien direct](https://drive.google.com/uc?export=download&id=1yXhcBs9oGJ6_qNTElp77_pmi1miGmpQV)) et installez-le.

2.  À l’aide d’un tournevis plat, retirez le couvercle du GATOR WiFi comme indiqué ci-dessous :

<img alt="Deux schémas montrent un tournevis plat inséré au bord supérieur du couvercle du GATOR WiFi. Sur le schéma de droite, le tournevis se déplace vers le bas ; sur celui de gauche, le couvercle se déplace vers la gauche. Un connecteur USB Mini-B est repéré à côté de l’appareil." src="./image43.webp" style="width:6.881889763779528in;height:1.8503937007874016in" />

1.  Raccordez le GATOR WiFi à un ordinateur avec un câble USB Mini-B.

2.  Lancez le logiciel de configuration TrikdisConfig. Le logiciel reconnaît automatiquement l’appareil raccordé et ouvre automatiquement la fenêtre de configuration du GATOR WiFi.

3.  Cliquez sur **Read [F4]** pour afficher les paramètres actuels du GATOR WiFi. Si le code est demandé, saisissez le code de l’administrateur dans la fenêtre qui s’affiche.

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

Après le raccordement du GATOR WiFi à TrikdisConfig, le logiciel affiche dans la barre d’état des informations sur l’appareil connecté :

<img alt="Barre d’état de TrikdisConfig : champ MAC/Unique ID, Status : reading done, Device : WP17_3001, version du bootloader 1.08, version du firmware 1.21 et State : USB." src="./image44.webp" style="width:7.086614173228346in;height:0.5275590551181102in" />

| Nom           | Description                                               |
|----------------|-----------------------------------------------------------|
| MAC/Unique ID | Numéro MAC de l’appareil                                   |
| State          | État de fonctionnement                                         |
| Device         | Type d’appareil (doit afficher WP17_xxxx)                   |
| SN             | Numéro de série de l’appareil                                    |
| BL             | Version du lanceur (bootloader)                                          |
| FW             | Version du firmware de l’appareil                                 |
| HW             | Version matérielle de l’appareil                                 |
| State          | Type de connexion avec le logiciel (USB ou à distance) |

Lorsque vous cliquez sur **Read [F4]**, le logiciel lit et affiche les paramètres actuellement enregistrés dans le GATOR WiFi. Avec TrikdisConfig, définissez les paramètres nécessaires d’après les descriptions des fenêtres du logiciel ci-dessous.

### Fenêtre « System Options » 

<img alt="Fenêtre System Options de TrikdisConfig. General : Object ID 0001, Time set sur NTP server, Time zone +0, DST region Europe, Administrator Code 123456 et User list language Baltic. Communicator network settings : DHCP mode coché, Static IP 192.168.0.6, Subnet mask 255.255.255.0 et Default gateway 192.168.0.1. Periodical Test : Test Enable décoché, période de test de 1 jour et 0 heure, et Start test at 12:00." src="./image45.webp" style="width:7.086614173228346in;height:4.043307086614173in" />

**Groupe de paramètres « General »**

- **Object ID** : saisissez le numéro de compte (nombre hexadécimal de 4 caractères, 0-9, A-F. **N’utilisez pas les Object ID FFFE et FFFF**).

- **Time set** : choisissez la source de réglage de l’heure.

- **Time zone** : à indiquer lorsque le serveur NTP de synchronisation de l’heure est défini.

- **Daylight saving time** : si la case est cochée, le changement d’heure automatique est activé au printemps et à l’automne.

- **DST region** : sélectionnez la région à laquelle appartient votre pays.

- **Administrator Code** : ce code permet de modifier tous les paramètres du contrôleur.

- **User list language** : choisissez une langue (la liste des utilisateurs peut être saisie avec les caractères de la langue choisie).

**Groupe de paramètres « Periodic test »**

- **Test Enable** : si la case est cochée, l’envoi de messages de test périodiques est activé.

- **Test period** : période d’envoi du message de test.

- **Start test at** : heure de début du test.

- **To mobile application** : si la case est cochée, le message de test est envoyé à Protegus2.

**Groupe de paramètres « Communicator network settings »**

- **DHCP mode** : mode d’enregistrement du contrôleur WiFi sur le réseau (manuel ou automatique).

- **Static IP** : adresse IP statique pour le mode d’enregistrement manuel.

- **Subnet mask** : masque de sous-réseau pour le mode d’enregistrement manuel.

- **Default gateway** : adresse de la passerelle pour le mode d’enregistrement manuel.

- **Wifi SSID name** : saisissez le nom du réseau WiFi auquel le contrôleur GATOR WiFi se connecte.
- **Wifi SSID password** : saisissez le mot de passe du réseau WiFi.

### Fenêtre « IN/OUT » 

**Onglet « IN/OUT »**

<img alt="Onglet IN/OUT de TrikdisConfig : les bornes 1 à 4 sont Disabled ; la borne 5 OUT est nommée Output5, avec Type Pulse, Inactive 0, Delay 400 et No rest. Pulse 3 s. Sous Tag reader settings, Low voltage reader est coché." src="./image46.webp" style="width:7.086614173228346in;height:2.9448818897637796in" />

Fenêtre des paramètres d’entrée/sortie.

**Groupe de paramètres « Input/Output settings »**

- **Terminal** : numéros des bornes d’entrée et de sortie du contrôleur.

- **Function** : type de borne (entrée, sortie, désactivée).

- **Name** : saisissez le nom de l’entrée IN ou de la sortie OUT.

- **Type** : indiquez le type d’entrée (NC, NO, EOL=10kΩ).

- **Inactive** : après sa première activation, l’entrée reste inactive pendant la durée indiquée. Saisissez 0 pour désactiver cette fonction.

- **Delay** : temps de réaction de l’entrée (zone), en ms.

- **CMS** : si la case est cochée, le message est envoyé au centre de télésurveillance (CMS) et à Protegus2.

- **No rest**. : n’envoie pas d’événement de rétablissement.
- **Pulse** : durée pendant laquelle la sortie est activée lorsqu’elle est de type « **Pulse** ».

- **Sched** : attribuez un numéro de programmation horaire pour commander la sortie.

- **Assign IN** : associez une entrée (IN) à la sortie pour connaître l’état réel de l’appareil d’après l’état de l’entrée.

- **Confirm** : indiquez le numéro de l’entrée dont le déclenchement autorise la commande de la sortie (OUT).

- **CTRL by IN** : l’entrée sélectionnée active la sortie.

  **Groupe de paramètres « Tag reader settings »**

- **Wiegand reader mode** : cochez la case si un lecteur RFID (Wiegand 26/34) est raccordé au contrôleur GATOR WiFi.

- **Entry/Exit event with output** : cochez la case pour que des événements d’entrée/sortie soient envoyés lorsque la sortie est commandée par Protegus.

- **Disable reader filter** : cochez la case pour désactiver le filtre interne de l’appareil pour un lecteur qui envoie des impulsions courtes.

- **Low voltage reader** : cochez la case si vous utilisez des lecteurs basse tension.

**Onglet « Scheduler »**

Les sorties peuvent être commandées automatiquement selon une programmation horaire.

<img alt="Onglet Scheduler de IN/OUT dans TrikdisConfig : quatre lignes de programmation. Chacune a Output réglé sur Level, Holiday sur Disabled, Start time et End time à 00:00, et aucun jour de la semaine sélectionné." src="./image47.webp" style="width:7.086614173228346in;height:2.0039370078740157in" />

La sortie OUT peut être activée selon une programmation horaire. Il faut indiquer l’heure et les jours de la semaine, activer la programmation et l’attribuer à la sortie (Output).

- **Name** : saisissez le nom de la programmation.

- **Enable** : active la programmation horaire pendant laquelle le contrôleur commande la sortie.

- **Lock** : cochez la case pour empêcher la commande de la sortie par un autre moyen lorsqu’elle est déclenchée selon la programmation indiquée.

- **MANUAL** : cochez la case pour empêcher la programmation d’activer la sortie au démarrage. La programmation ne commence à s’exécuter que lorsque l’utilisateur active la sortie.

- **Output mode** : indiquez le mode de fonctionnement de la sortie PGM : « **Level** » : la sortie est activée pendant la période indiquée ; « **Pulse** » **:** la sortie est activée au début et à la fin de la programmation pendant la durée d’impulsion définie.

- **Holiday mode** : indiquez comment la programmation horaire doit fonctionner lorsque les jours fériés commencent.

- **Hol** : cochez la case pour utiliser l’horaire des jours fériés lorsqu’ils surviennent.

- **Start time** : indiquez l’heure et les jours de la semaine à partir desquels la sortie est activée.

- **End time** : indiquez l’heure et les jours de la semaine jusqu’auxquels la sortie est activée.

- Si le mode de la sortie PGM est « **Level** » et que seule l’« **End time** » est indiquée dans le tableau « **Scheduler** », la sortie PGM est désactivée à l’heure indiquée si elle était activée. Une programmation de commande de sortie doit être attribuée à une sortie PGM.

  **Onglet « Holidays »**

Saisissez les jours fériés du calendrier pendant lesquels il est possible de définir l’activation supplémentaire de la sortie PGM prévue dans le tableau Scheduler.

<img alt="Onglet Holidays de IN/OUT dans TrikdisConfig : cinq intervalles de jours fériés décochés, chacun avec Start date et Stop date à 01.04.2022. Start time on holidays est 15:25 ; Stop time on holidays est 16:44." src="./image48.webp" style="width:7.086614173228346in;height:1.9291338582677164in" />

- **En.** : cochez la case pour définir un intervalle de jours fériés précis.

- **Start date** : indiquez la date de début des jours fériés.

- **Stop date** : indiquez la date de fin des jours fériés.

- **Start time on holidays** : indiquez l’heure de début des jours fériés.

- **Stop time on holidays** : indiquez l’heure de fin des jours fériés.

### Fenêtre « Modules »

**Onglet « Modules »**

Des modules iO-LORA peuvent être raccordés au contrôleur GATOR WiFi.

En raccordant l’émetteur-récepteur RF-LORA, vous pouvez raccorder au contrôleur GATOR WiFi jusqu’à 8 modules d’extension sans fil iO-LORA. Les lecteurs RFID raccordés aux modules d’extension sans fil iO-LORA peuvent commander jusqu’à 8 portails ou portes supplémentaires (contrôleur GATOR WiFi en version de programme 1.21 ou supérieure). Un module d’extension iO-LORA avec un lecteur RFID ne commande qu’un seul portail ou une seule porte.

<img alt="Fenêtre Modules de TrikdisConfig : huit emplacements de modules d’extension, tous sur Not available. La liste déroulante Module est ouverte et propose Not available et iO-LORA controller." src="./image49.webp" style="width:7.086614173228346in;height:2.547244094488189in" />

- **Modules** : sélectionnez dans la liste le module raccordé au contrôleur de portail.

- **Serial No.** : saisissez le numéro de série du module (6 chiffres), indiqué sur les étiquettes du boîtier du module et de son emballage.

### Fenêtre « IP Reporting »

<img alt="Fenêtre IP Reporting de TrikdisConfig : Primary channel et Backup channel ont Communication type sur Disabled. Settings : Return to Primary after 5 min, IP Ping period 60 s coché et Backup reporting after 3 attempts. Cloud application : Enable cloud service et Parallel reporting sont cochés, avec Cloud Access Code 123456." src="./image50.webp" style="width:7.086614173228346in;height:3.2244094488188977in" />

**Groupe de paramètres « Primary channel »**

Le contrôleur GATOR WiFi peut envoyer des messages au CMS. Pour cela, il faut configurer les canaux de communication avec le récepteur du CMS.

- **Communication type** : choisissez le type de communication (TCP/IP, UDP/IP) avec le récepteur du centre de télésurveillance (CMS).

- **Domain or IP** : saisissez le nom de domaine ou l’adresse IP du récepteur.

- **Port** : saisissez le numéro de port réseau du récepteur.

- **Encryption Key** : clé de chiffrement des messages à 6 chiffres, qui doit correspondre à la clé de chiffrement du récepteur du centre de télésurveillance.

**Groupe de paramètres « Backup channel »**

Les paramètres sont identiques à ceux du canal de communication principal.

**Groupe de paramètres « Settings »**

- **Return to primary after** : délai après lequel le contrôleur tente de rétablir la connexion avec le canal principal.

- **IP Ping period** : active l’envoi du signal PING et définit sa période.

- **Backup reporting after** : nombre de tentatives de connexion au canal principal après lesquelles le contrôleur se connecte automatiquement au canal de secours.

**Groupe de paramètres « Cloud application »**

- **Enable cloud service** : active le service Protegus2. Le GATOR WiFi peut alors échanger des données avec l’application Protegus2 et il devient possible de le configurer à distance avec TrikdisConfig.

- **Parallel reporting** : les messages sont envoyés en même temps au centre de télésurveillance (CMS) et à Protegus. Si cette option n’est pas activée, les messages vers Protegus2 ne sont envoyés qu’après leur envoi au CMS.

- **Cloud Access Code** : code à 6 chiffres pour la connexion à Protegus2 (code par défaut : 123456).

### Fenêtre « User list » 

**Onglet « User list »**

<img alt="Fenêtre User list de TrikdisConfig, onglet Users, avec les boutons Register RFID et Clear users au-dessus d’un tableau comportant E-mail address, RFID Code, Name, En, Schedule, output 5 et More Settings." src="./image51.webp" style="width:7.086614173228346in;height:2.0in" />

- **E-mail address** : indiquez l’adresse e-mail de l’utilisateur.

- **RFID code** : saisissez le numéro d’identification du badge RFID (carte ou porte-clés) de l’utilisateur si un lecteur RFID est raccordé au contrôleur et que l’utilisateur possède un badge RFID.

- **Name** : indiquez le nom de l’utilisateur.

- **En** : si la case est cochée, l’utilisateur est autorisé à commander les sorties OUT.

- **Sched**. : attribuez une programmation horaire (indiquez un numéro de programmation) pendant laquelle l’utilisateur peut commander les sorties OUT.

- **Outputs** : cochez le numéro de la sortie que l’utilisateur commande.

- **Code** : saisissez le code utilisateur du lecteur RFID avec clavier. Lorsqu’un lecteur RFID avec clavier (Wiegand 26/34) est raccordé au contrôleur de portail, l’utilisateur peut recevoir un code de commande à quatre chiffres.

- **More settings** : le bouton « **More settings** » ouvre une fenêtre de paramètres supplémentaires de l’utilisateur.

  **Paramètres de l’utilisateur (numéros de 11 à 1010)**
- Enabled : si la case est cochée, l’utilisateur est autorisé à commander les sorties OUT.

- Name : indiquez le nom de l’utilisateur.

- E-mail address : indiquez l’adresse e-mail de l’utilisateur.

- RFID code : lorsqu’un lecteur RFID avec clavier (Wiegand 26/34) est raccordé au contrôleur, le numéro d’identification du badge RFID (carte ou porte-clés) peut être attribué à l’utilisateur.

- Keypad code : lorsqu’un lecteur RFID avec clavier (Wiegand 26/34) est raccordé au contrôleur, un code utilisateur peut être attribué à l’utilisateur.

- Assign scheduler : attribuez une programmation horaire (indiquez un numéro de programmation) pendant laquelle l’utilisateur peut commander les sorties OUT.

- Valid from : indiquez la date et l’heure à partir desquelles l’utilisateur peut commander le contrôleur.

<img alt="Fenêtre User settings de TrikdisConfig pour l’utilisateur d’ID 11. Enabled est décoché ; Valid from et Valid until indiquent 24.01.2025 et 25.01.2025 à 00:00, cases décochées. Enable counter et Can control outputs OUT5 sont décochés ; Set counter et Current counter valent 0." src="./image52.webp" style="width:4.366141732283465in;height:3.468503937007874in" />

- **Valid until** : indiquez la date et l’heure jusqu’auxquelles l’utilisateur peut commander le contrôleur.

- **Enable counter** : cochez la case pour activer le compteur.

- **Set counter** : indiquez le nombre de fois où l’utilisateur peut commander le contrôleur pendant la période choisie.

- **Current counter** : nombre actuel de commandes.

- **Can control outputs** : cochez le numéro de la sortie que l’utilisateur commande.

- **Can control iO-LORA outputs** : cochez le numéro de la sortie que l’utilisateur commande.

#### Enregistrement d’un badge RFID (carte ou porte-clés) 

Raccordez le lecteur RFID au contrôleur (voir le chapitre 2.3, « Schéma de raccordement d’un lecteur RFID (Wiegand 26/34) »). Mettez le contrôleur sous tension. Branchez le câble USB Mini-B au contrôleur. Dans la fenêtre « IN / OUT » de TrikdisConfig, cochez le champ « **Wiegand reader mode** ».

<img alt="TrikdisConfig WP17, fenêtre IN/OUT : Wiegand reader mode est coché. La ligne 5 OUT est réglée sur Output, Pulse, avec une impulsion de 3 secondes." src="./image8.webp" style="width:7.086614173228346in;height:2.3897637795275593in" />

Cliquez sur « **Register RFID** » dans la fenêtre « **User list** ».

<img alt="Fenêtre User list de TrikdisConfig, onglet Users, avec le bouton Register RFID entouré en rouge." src="./image53.webp" style="width:7.086614173228346in;height:2.0in" />

La fenêtre d’enregistrement des badges RFID (cartes ou porte-clés) s’ouvre.

<img alt="Fenêtre RFID registration mode de TrikdisConfig : le message Add RFID tag/card to reader invite à présenter un badge au lecteur, et un bouton STOP registration est affiché." src="./image54.webp" style="width:2.8346456692913384in;height:2.3858267716535435in" />

Présentez le badge RFID (carte ou porte-clés) au lecteur RFID. Une nouvelle fenêtre s’ouvre lorsque le lecteur a lu le badge. Saisissez le nom de l’utilisateur dans « **Enter user name** » et sélectionnez « **User can control PGM Output 5** ». Cliquez sur le bouton « **ADD** ». / Répétez ces étapes pour ajouter d’autres badges RFID.

<img alt="Fenêtre RFID registration mode de TrikdisConfig : une carte ou un badge a été détecté et le champ Enter user name est renseigné. User can control PGM Output 5 est coché et le bouton ADD est entouré en rouge." src="./image55.webp" style="width:2.8346456692913384in;height:2.4173228346456694in" />

Lorsque tous les badges RFID sont enregistrés, cliquez sur le bouton « **STOP registration** ». / Cliquez sur le bouton **Write [F5]** pour enregistrer la liste des badges RFID dans le contrôleur.

<img alt="Fenêtre RFID registration mode de TrikdisConfig : User added s’affiche et le bouton STOP registration est mis en évidence." src="./image56.webp" style="width:2.8346456692913384in;height:2.34251968503937in" />

<img alt="TrikdisConfig WP17, User list, onglet Users. Une ligne d’utilisateur est entourée, avec les champs RFID Code et Name renseignés, En. coché et la sortie 5 cochée. Le bouton Write (F5) est visible." src="./image57.webp" style="width:7.086614173228346in;height:2.0354330708661417in" />

Vous pouvez aussi enregistrer des badges RFID (cartes ou porte-clés) dans TrikdisConfig en saisissant leur numéro d’identification dans le champ « **RFID code** ». Donnez un nom à l’utilisateur (« **Name** »), cochez la case « **En.** » et renseignez le champ des sorties commandées (« **Outputs** »). Cliquez sur le bouton **Write [F5]** pour enregistrer la liste des badges RFID dans le contrôleur.

**Onglet « Scheduler »**

<img alt="TrikdisConfig WP17, User list, onglet Scheduler. Quatre programmations ont une case Enable, des champs Start time et Stop time à 00:00 et des cases de jours de la semaine pour chaque heure." src="./image58.webp" style="width:7.086614173228346in;height:2.0in" />

Une programmation horaire peut être créée pour l’utilisateur, avec l’heure et les jours de la semaine où il peut commander la sortie.

- **Name** : saisissez un nom pour la programmation.

- **Enable** : active la programmation horaire pendant laquelle l’utilisateur peut commander les sorties du contrôleur.

- **Start time** : indiquez l’heure et les jours de la semaine à partir desquels l’utilisateur peut commander les sorties du contrôleur.

- **Stop time** : indiquez l’heure et les jours de la semaine jusqu’auxquels l’utilisateur peut commander les sorties du contrôleur.

**Onglet « Black list »**

<img alt="TrikdisConfig WP17, User list, onglet Black list. Un tableau vide comporte une colonne E-mail/RFID code." src="./image59.webp" style="width:7.086614173228346in;height:1.720472440944882in" />

La liste noire (« **Black list** ») contient les adresses e-mail et les numéros d’identification des badges RFID (cartes) des utilisateurs qui n’ont pas le droit de commander le GATOR WiFi.

Il est facile d’ajouter des utilisateurs à la liste noire directement depuis le journal des événements (« **Events Log** »). Dans l’« **Events Log** », faites un clic droit sur le « **Name** » ou sur le numéro d’identification du badge RFID, puis choisissez « **Add to Black List** ».

### Fenêtre « Events Log » 

<img alt="Fenêtre Events Log de TrikdisConfig WP17. Les boutons Read Log et Clear Log sont au-dessus d’un tableau avec les colonnes Event No., Name / E-mail, User code, Time et Event definition. Les événements visibles comprennent Output ON et Output OFF pour OUT 5." src="./image60.webp" style="width:7.086614173228346in;height:1.9645669291338583in" />

Cliquez sur le bouton « **Read Log** ». Le journal des événements est lu dans la mémoire du contrôleur. Le journal des événements (« **Events log** ») renseigne sur les actions du contrôleur et sur ses événements internes.

### Rétablir les paramètres d’usine 

Raccordez le GATOR WiFi à votre ordinateur avec un câble USB Mini-B. Pour rétablir les paramètres d’usine du contrôleur GATOR WiFi, cliquez sur le bouton « **Restore** » dans la fenêtre de TrikdisConfig.

<img alt="Section Default settings de TrikdisConfig avec le bouton Restore entouré. L’étiquette MAC/Unique ID et sa valeur apparaissent en dessous, avec les informations d’état de l’appareil en bas." src="./image61.webp" style="width:7.086614173228346in;height:0.8700787401574803in" />

## Configuration à distance 

!!! warning "Important"
    La configuration à distance ne fonctionne que si :

    1.  Le service Protegus2 est activé. L’activation du service est
        décrite au chapitre 5.5, fenêtre « IP Reporting » ;

    2.  Le contrôleur est connecté au réseau (le voyant « **NETWORK** » est vert fixe et
        clignote en jaune).
1.  Téléchargez le logiciel TrikdisConfig sur [www.trikdis.com](http://www.trikdis.com) ([lien direct](https://drive.google.com/uc?export=download&id=1yXhcBs9oGJ6_qNTElp77_pmi1miGmpQV)).

2.  Vérifiez que le contrôleur est connecté à Internet et que la connexion à Protegus2 est activée***.***

3.  Lancez le logiciel de configuration TrikdisConfig et, dans le champ « **Unique ID** » de la section « **Remote access** », saisissez le numéro « **MAC** » de votre contrôleur (le numéro MAC figure sur les étiquettes situées sous le boîtier de l’appareil et sur l’emballage).

<img alt="Section Remote access de TrikdisConfig : le champ Unique ID, vide, et le bouton Configure sont entourés ; un champ System Name se trouve entre les deux." src="./image62.webp" style="width:7.086614173228346in;height:2.090551181102362in" />

4. Dans le champ « **System Name** », vous pouvez donner le nom de votre choix à ce contrôleur. Cliquez sur « **Configure** ».

2.  La fenêtre de configuration du contrôleur s’ouvre. Cliquez sur le bouton **Read [F4]** pour que le logiciel lise les paramètres actuels du contrôleur. Si une fenêtre de saisie du *code administrateur* s’ouvre, saisissez le code administrateur à six caractères. Pour que le logiciel mémorise le code, cochez la case « **Remember password** » et cliquez sur le bouton **Write [F5]**.

3.  Définissez les paramètres voulus pour le contrôleur, puis cliquez sur **Write [F5]**. Pour vous déconnecter du contrôleur, cliquez sur « **Disconnect** » et quittez TrikdisConfig.

## Test du contrôleur GATOR WiFi 

Une fois la configuration et l’installation terminées, testez le système :

1.  Vérifiez que l’alimentation est branchée ;

2.  Vérifiez la connexion au réseau (le voyant « **NETWORK** » doit être vert fixe et clignoter en jaune) ;

3.  Pour tester les entrées du GATOR WiFi, déclenchez-les et vérifiez que les destinataires reçoivent les messages corrects ;

4.  Pour tester les sorties du GATOR WiFi, activez-les à distance et vérifiez que les destinataires reçoivent les messages corrects et que les sorties s’activent correctement.

## Mise à jour manuelle du firmware 

!!! note
    Lorsque le GATOR WiFi est connecté à TrikdisConfig, le
    logiciel propose de mettre à jour le firmware de l’appareil si une mise à jour
    est disponible. La mise à jour nécessite une connexion Internet. / Si
    un antivirus est installé sur votre ordinateur, il peut bloquer la
    fonction de mise à jour automatique du firmware. Dans ce cas, vous
    devez reconfigurer votre antivirus.
Le firmware du GATOR WiFi peut aussi être mis à jour et changé manuellement. Tous les paramètres précédents du GATOR WiFi sont conservés après la mise à jour. Lors d’une écriture manuelle, le firmware peut être remplacé par une version plus ancienne ou plus récente. Procédez comme suit :

1.  Lancez ***TrikdisConfig**.*

2.  Raccordez le GATOR WiFi à un ordinateur avec un câble USB Mini-B, ou connectez-vous à distance au GATOR WiFi. Si une version plus récente du firmware est disponible, le logiciel propose de l’installer.

3.  Choisissez la branche de menu « **Firmware** ».

4.  Cliquez sur le bouton « **Open firmware** » et choisissez le fichier de firmware voulu.

    <img alt="TrikdisConfig WP17, fenêtre Firmware : le champ Open firmware file est vide, avec les boutons Open firmware et Start update (F12) et une barre de progression à 0 %." src="./image63.webp" style="width:7.086614173228346in;height:2.4763779527559056in" />

5.  Cliquez sur le bouton **Start update [F12]**.

6.  Attendez la fin de la mise à jour.

## Consignes de sécurité

Le contrôleur doit être installé et entretenu uniquement par du personnel qualifié.

Lisez attentivement cette notice avant l’installation afin d’éviter les erreurs pouvant entraîner un dysfonctionnement, voire un endommagement de l’équipement.

Coupez toujours l’alimentation avant d’effectuer un raccordement électrique.

Toute modification, transformation ou réparation non autorisée par le fabricant entraîne l’annulation de la garantie.

<img alt="Symbole de la poubelle barrée (DEEE) : l’appareil doit être éliminé séparément des déchets ménagers." src="./image2.webp" style="width:0.3937007874015748in;height:0.4448818897637795in" />Respectez la réglementation locale sur le tri des déchets et ne jetez pas cet équipement ni ses composants avec les autres déchets ménagers.
