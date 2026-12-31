# Centrale d’alarme « FLEXi » SP3

<div style="text-align: center;">
  <img src="./sp3-product.webp" alt="Centrale d'alarme FLEXi SP3" width="400">
</div>

**Questions fréquentes**

??? question "Comment configurer un seul lecteur Wiegand (sans clavier) pour impulser une sortie de porte ?"

    --8<-- "fr/faq/index.md:sp3-wiegand-reader-door-output-body"

    Voir la section complète : [Association des badges RFID (cartes)](#541-association-des-badges-rfid-cartes).

Vous ne trouvez pas votre question ? Contactez [support@trikdis.lt](mailto:support@trikdis.lt).

## Description

**La centrale d’alarme *« FLEXi » SP3*** est l’unité de traitement d’un système d’alarme intrusion et incendie. Selon la révision matérielle, elle intègre un module Wi-Fi, un modem cellulaire 2G/4G et (ou) une connexion LAN filaire. La « FLEXi » SP3 permet de regrouper 64 zones filaires et sans fil dans un système à 8 partitions. Les utilisateurs peuvent changer simplement et à distance le mode de protection des différentes parties des locaux (avec l’application mobile Protegus2, par SMS ou par appel téléphonique) ou avec des dispositifs d’identification personnelle (claviers filaires et sans fil, clés électroniques, cartes RFID, etc.). Chaque événement du système est transmis au centre de télésurveillance (CTS) et au cloud Protegus par Wi-Fi, par le LAN filaire et (ou) par le réseau mobile (si une carte SIM est insérée), selon la révision matérielle.

**Dans quels cas choisir la centrale *« FLEXi » SP3* ?**

- Pour protéger des locaux de petite ou moyenne taille, surveillés par une société de télésurveillance. La « FLEXi » SP3 gère les zones filaires et sans fil. Elle assure la commande à distance et la remontée d’informations du système, aussi bien vers les utilisateurs finaux que vers la société de télésurveillance.

- Pour remplacer une centrale d’alarme intrusion existante. La « FLEXi » SP3 permet de choisir une valeur de résistance différente, celle utilisée avec l’ancienne centrale. Cela fait gagner beaucoup de temps à l’installation, car il n’est pas nécessaire de changer les résistances dans chaque détecteur.

- Lorsque le système d’alarme doit assurer d’autres fonctions que la simple protection des locaux. Par exemple : ouverture des portes et des portails, arrosage de la pelouse, éclairage, chauffage, ventilation, refroidissement, ainsi que de nombreuses autres fonctions de marche et d’arrêt automatiques.

### Caractéristiques

**Transmission des événements au centre de télésurveillance (CTS) de la société de télésurveillance :**

- Transmission des événements par le module Wi-Fi intégré, le modem cellulaire 2G/4G ou la connexion LAN filaire, selon la révision matérielle.

- Modules complémentaires pour transmettre les événements par Ethernet, par ondes radio VHF/UHF ou par Sigfox, selon la priorité choisie.

- N’importe quel CTS peut recevoir les événements, à condition de disposer du logiciel ou du récepteur IP TRIKDIS, ou d’un récepteur IP d’un autre fabricant compatible avec le protocole IP SIA DC-09.

- Conception fondée sur deux décennies d’expérience de la transmission des événements vers les récepteurs principal et de secours du centre de télésurveillance, qui permet aux sociétés de télésurveillance d’offrir le plus haut niveau de protection des locaux.

- Un paramètre permet d’envoyer les événements en priorité au CTS, puis seulement ensuite aux clients.
- Possibilité de transmettre les événements aux CTS de deux sociétés de télésurveillance différentes.

- Grand nombre de canaux de transmission des messages et de multiples réglages de priorité de transmission.

**Transmission des événements à l’utilisateur :**

- Par l’application mobile Protegus2, qui signale les événements du système d’alarme par des notifications push et des notifications sonores spéciales.

- Transmission des événements par SMS vers 8 numéros de téléphone mobile.

- Transmission des événements par messages vocaux préenregistrés (jusqu’à 8 numéros de téléphone mobile. Pour la centrale SP3_12xx avec une version de firmware jusqu’à 1.13 incluse).

- Commande à distance du mode de protection des locaux choisis (armement total, désarmement, armement partiel, armement nuit).

- Commande à distance des équipements raccordés (éclairage, portails automatiques, ventilation, chauffage, arrosage, etc.).
- Mesure de température à distance.

**Entrées et sorties :**

- 10 bornes E/S, chacune configurable en entrée (IN) ou en sortie (OUT). Types d’entrée (IN) : ATZ, EOL, NC, NO. Différentes valeurs de résistances peuvent être utilisées dans les circuits de type EOL et ATZ. Le nombre d’entrées IN peut être porté à 64 avec des claviers et des modules d’extension iO, iO-8, iO8-LORA, iO-LORA et iO-WL.

- La carte dispose de 2 sorties dédiées : la sortie sirène (BELL) et la sortie LED. La sortie BELL commande la sirène et la sortie LED commande des voyants de signalisation. Le nombre de sorties peut être porté à 16 avec des modules d’extension iO, iO-8, iO8-LORA, iO-LORA et iO-WL.

- Sept modes de fonctionnement des sorties. Chaque sortie peut recevoir une logique de fonctionnement, un programme horaire préétabli ou des propriétés particulières, par exemple le mode thermostat.

- Un bus de données à un fil (« 1-Wire ») sert à raccorder des sondes de température (jusqu’à 8), une sonde de température et d’humidité (1) ou un lecteur de clés électroniques (« iButton »).

- Le bus de données GRN-YEL sert à raccorder 8 claviers du même type.

- Le bus de données RS485 relie les modules d’extension de la série iO ; les émetteurs-récepteurs radio RF-SH, RF-LORA, RF-S8 et RF-HW pour détecteurs sans fil ; le module Ethernet E485 ; l’émetteur radio VHF ou UHF T16 ; le module **Sigfox**.

**Commande du système d’alarme**

- Codes de commande de 4 ou 6 chiffres (40 au total), qui peuvent aussi servir de code de contrainte. Dans ce cas, la saisie du code utilisateur désarme l’alarme, mais un message spécial est envoyé au CTS pour indiquer que le désarmement a été effectué sous la contrainte.

- Commande par claviers : SK-LED TouchPad (Protegus SK232LED W), SK-LCD TouchPad (FLEXi SK232LCD), SK LCD Button, SK LED Button ; Paradox K636, K10H(V), K32+LED, K32LED, K32LCD+, K35, TM50, TM70 ; claviers Crow CR16, CR-LCD ; lecteur de clés électroniques (« iButton ») CZ-Dallas ; lecteur de clés électroniques TM17 ; lecteur RFID (Wiegand 26/34).

- Commande à distance par l’application mobile Protegus2, par appel téléphonique ou par SMS.

**Installation simple :**

- Plusieurs tailles de kits de montage « FLEXi » SP3, avec un boîtier métallique blanc décoratif équipé d’un transformateur abaisseur ou d’une alimentation à découpage.

- Les paramètres de fonctionnement par défaut de la « FLEXi » SP3 reposent sur de nombreuses années d’expérience. Ils permettent d’installer le système dans 7 locaux de petite ou moyenne taille sur 10 sans modifier les paramètres par défaut.

- La centrale « FLEXi » SP3 permet de remplacer l’ancienne centrale sans changer les résistances de chaque détecteur filaire.

- Les paramètres peuvent être enregistrés dans un fichier pour être réutilisés plus tard.

- Configuration du dispositif par câble USB ou à distance avec le logiciel TrikdisConfig.

- La connexion à distance avec TrikdisConfig permet non seulement de modifier les paramètres de la « FLEXi » SP3, mais aussi de surveiller le fonctionnement de la centrale.
- Deux niveaux d’accès aux paramètres : installateur et administrateur.

### Caractéristiques techniques

| Paramètre | Description |
|-----------|-------------|
| Tension d’alimentation [AC / DC] | 16 V AC ou 16-24 V DC, 2,5 A |
| Consommation | Jusqu’à 50 mA (veille) / jusqu’à 200 mA (brève, pendant l’envoi) |
| Source d’alimentation de secours [BAT] | Batterie au plomb 12 V, 4 Ah / 7 Ah |
| Courant de charge de la batterie | Jusqu’à 500 mA |
| Tension et courant d’alimentation des dispositifs externes [AUX] | 12 V DC, jusqu’à 1 A |
| Sortie sirène [BELL] | 1 A |
| Sortie [LED] | 0,1 A |
| Sortie PGM | 0,1 A |
| Module Wi-Fi | Intégré dans les révisions matérielles commençant par 1, 2, 3E, 5 ou 8 (p. ex. SP3_1xxx, SP3_8xxx). Les révisions commençant par 3L, 4 ou 6 n’ont pas de Wi-Fi. Les révisions commençant par 3E, 3L, 4 ou 6 ont une connexion LAN filaire |
| Fréquence, protocole et type de chiffrement Wi-Fi | 2,4 GHz, 802.11 b/g/n, WPA, WPA2, WPA mixte |
| Type de configuration du réseau Wi-Fi | DHCP ou manuelle |
| Carte SIM | 1, format NANO |
| Fréquences du modem GSM/GPRS | 850 / 900 / 1800 / 1900 MHz |
| Fréquences du modem 4G « FLEXi » SP3_14E / « FLEXi » SP3_24E / EMEA/Thaïlande | B1/B3/B7/B8/B20/B28 |
| Fréquences du modem 4G « FLEXi » SP3_24S / Amérique latine/Australie/Nouvelle-Zélande | B1/B3/B4/B5/B7/B8/B28 |
| Fréquences du modem 4G « FLEXi » SP3_24A / Amérique du Nord | B2/B4/B12 |
| Destinations de transmission des événements | Récepteurs principal et de secours de 2 sociétés de télésurveillance différentes ; cloud Protegus, applications mobiles Protegus2 iOS/Android ; 8 téléphones mobiles par SMS. Appel de 8 téléphones mobiles : si l’utilisateur décroche, un message vocal annonce ce qui s’est passé (pour la centrale SP3_12xx avec une version de firmware jusqu’à 1.13 incluse). |
| Canaux de transmission des événements | GPRS ou 4G, Wi-Fi, LAN (intégré dans les révisions matérielles commençant par 3E, 3L, 4 ou 6, ou avec le module E485), SMS, appel vocal (jusqu’à 8 numéros de téléphone mobile. Pour la centrale SP3_12xx avec une version de firmware jusqu’à 1.13 incluse), ondes radio VHF/UHF (avec l’émetteur T16) |
| Protocoles de connexion au CTS | TCP / IP ou UDP / IP, ou SMS |
| Codage des événements | Codes Contact ID |
| Chiffrement des messages | TRK AES 128, SIA IP AES 128 |
| Horloge interne | Oui |
| Capacité de la mémoire tampon | 60 événements |
| Capacité du journal des événements | Jusqu’à 1000 événements. Les plus anciennes entrées sont supprimées automatiquement. |
| Codes utilisateur | 40 (codes de 4 ou 6 chiffres) |
| Code de contrainte | Deux méthodes de saisie du code au choix lors de la programmation |
| Bornes à double usage [I/O] | 10 ; fonction IN ou OUT choisie lors de la programmation. En IN, types disponibles : NC, NO, EOL, EOL_T, 3EOL, ATZ, ATZ_T. En OUT, la borne devient une sortie de type collecteur ouvert (OC), jusqu’à 100 mA |
| Nombre de partitions | 8 |
| Nombre de zones | 10 (20 zones avec l’ATZ), extensible à 64 zones avec des modules d’extension |
| Nombre de sorties PGM | 2 (12 si les bornes IO sont configurées en sorties. Extensible à 16 sorties avec des modules d’extension) |
| Nombre maximal de claviers raccordés | 8 |
| Claviers compatibles | SK-LED TouchPad (Protegus SK232 LED W) / SK-LCD TouchPad (FLEXi SK232LCD) / SK LCD Button / SK LED Button / Paradox K636 / Paradox K10H(V) / Paradox K32 LED / Paradox K32+ LED / Paradox K32LCD+ / Paradox K35 / Paradox TM50 / Paradox TM70 / Crow CR16 / Crow CR-LCD |
| Nombre maximal de lecteurs RFID (Wiegand 26/34) | 2 |
| Longueur du bus de données 1-Wire [1 WIRE] | Jusqu’à 30 m |
| Sondes de température compatibles | Maxim®/Dallas® DS18S20, DS18B20 ; série AM2301 |
| Nombre maximal de sondes de température sur le bus 1-Wire | 8 (Dallas) ou 1 (avec une sonde de la série AM2301) |
| Clés électroniques (iButton) compatibles [1 WIRE] | Maxim®/Dallas® DS1990A |
| Nombre maximal de clés électroniques (iButton) | 40 |
| Longueur du bus de données RS485 | Jusqu’à 100 m |
| Nombre maximal de dispositifs sur le bus RS485 | 8 |
| Modules compatibles | iO-8 – module d’extension ; / iO – module d’extension ; / iO-MOD – émetteur-récepteur radio iO-WL ; / iO-WL – module d’extension sans fil ; / RF-SH – récepteur radio pour détecteurs sans fil ; / RF-HW – émetteur-récepteur pour détecteurs sans fil ; / RF-S8 – émetteur-récepteur pour détecteurs sans fil ; / RF-LORA – émetteur-récepteur pour détecteurs sans fil LORA ; / E485 – module de connexion au réseau Ethernet ; / TM17 – lecteur de clés iButton ; / CZ-Dallas – lecteur de clés iButton ; / T16 – émetteur radio VHF ou UHF ; / iO-LORA – module d’extension ; / iO8-LORA – module d’extension ; / PB-LORA – bouton de panique ; / REL-LORA – module relais ; / lecteur RFID. |
| Conditions d’utilisation | Température de -10 °C à +50 °C, humidité relative 80 % à +20 °C, sans condensation. |
| Dimensions de la centrale | 117 x 79 x 25 mm |
| Poids | 0,1 kg |

### Liste des modules compatibles

| **Nom du module** | **Courant** |
|----|----|
| Clavier SK-LED TouchPad (Protegus SK232 LED W) | Min. 60 mA, max. 150 mA |
| Clavier SK-LCD TouchPad (FLEXi SK232LCD) | Min. 25 mA, max. 60 mA |
| Clavier SK LCD Button | Max. 70 mA |
| Clavier SK LED Button | Max. 70 mA |
| Clavier Paradox K636 | Min. 40 mA, max. 70 mA |
| Clavier Paradox K10H(V) | Min. 44 mA, max. 72 mA |
| Clavier Paradox K32 LED | Min. 49 mA, max. 148 mA |
| Clavier Paradox K32+ LED | Min. 49 mA, max. 148 mA |
| Clavier Paradox K32LCD+ | Min. 70 mA, max. 150 mA |
| Clavier Paradox K35 | Min. 30 mA, max. 70 mA |
| Clavier Paradox ТМ50 | Min. 100 mA, max. 230 mA |
| Clavier Paradox ТМ70 | Min. 200 mA, max. 330 mA |
| Clavier Crow CR16 | Min. 40 mA, max. 75 mA |
| Clavier Crow CR-LCD | Min. 40 mA, max. 75 mA |
| Module d’extension iO-8 | Max. 20 mA |
| Module d’extension iO | Max. 50 mA |
| iO-MOD – émetteur-récepteur radio iO-WL | Min. 50 mA, max. 150 mA |
| Module d’extension sans fil iO-WL | Max. 200 mA |
| Émetteur-récepteur RF-SH pour détecteurs sans fil (Crow) | Max. 100 mA |
| Transmetteur Ethernet E485 | Min. 50 mA, max. 150 mA |
| Lecteur de clés iButton TM17 | Max. 50 mA |
| Lecteur de clés iButton CZ-Dallas | Max. 25 mA |
| Émetteur radio T16 (VHF ou UHF) | Min. 100 mA, max. 1,2 A |
| Lecteur RFID (Wiegand 26/34) | Max. 100 mA |
| Émetteur-récepteur RF-LORA pour détecteurs sans fil LORA et modules LORA | Min. 50 mA, max. 150 mA |
| Module d’extension iO-LORA | Max. 50 mA |
| Module d’extension iO8-LORA | Max. 50 mA |
| Bouton de panique PB-LORA | Pile 3 V, CR123A |
| Module relais REL-LORA | Max. 45 mA |
| Émetteur-récepteur RF-S8 pour détecteurs sans fil (S8) | Jusqu’à 100 mA |
| Émetteur-récepteur RF-HW pour détecteurs sans fil (Honeywell) | Jusqu’à 100 mA |

### Fonction des bornes externes

<img alt="Carte FLEXi SP3 : 1. Voyants de connectivité et de fonctionnement ; 2. Bornier d'alimentation de secours ; 3. Bornier d'alimentation principale ; 4. Bornier externe ; 5. Bornier du bus de données 1-WIRE ; 6. Connecteur SMA à visser pour l'antenne Wi-Fi ; 7. Support de carte Nano-SIM ; 8. Connecteur SMA à visser pour l'antenne cellulaire ; 9. Connecteur USB Mini-B pour configurer les paramètres de la centrale." src="./image4.webp" style="width:5.480010936132984in;height:3.826674321959755in" />

1.  Voyants de connectivité et de fonctionnement.
2.  Bornier d’alimentation de secours.
3.  Bornier d’alimentation principale.
4.  Bornier externe.
5.  Bornier du bus de données 1-WIRE.
6.  Connecteur SMA à visser pour l’antenne Wi-Fi.
7.  Support de carte Nano-SIM.
8.  Connecteur SMA à visser pour l’antenne cellulaire.
9.  Connecteur USB Mini-B (USB Type-C sur les cartes SP3_8xx) pour configurer les paramètres de la centrale.

| **Borne** | **Description** |
|----|----|
| Power terminal | Borne d’alimentation (16 V AC ou positif 16-24 V DC) |
| Power terminal | Borne d’alimentation (16 V AC ou négatif 16-24 V DC) |
| BAT+ | Borne positive de l’alimentation de secours 12 V |
| BAT- | Borne négative de l’alimentation de secours 12 V |
| AUX+ | Borne positive 12 V pour l’alimentation des dispositifs externes |
| AUX- | Borne négative commune |
| GRN | Bus de données des claviers |
| YEL | Bus de données des claviers |
| A 485 | Borne A du bus de données *RS485* |
| B 485 | Borne B du bus de données *RS485* |
| IO1 – IO9 | Bornes d’entrée/sortie (réglage par défaut : entrée) |
| IO10 | Borne d’entrée/sortie (réglage par défaut : sortie PGM, Fire Sensor Reset) |
| C | Borne négative commune |
| LED | Sortie PGM (réglage par défaut : System State) |
| +5 V | Borne positive 5 V pour l’alimentation des dispositifs *1-Wire* |
| 1 WIRE | Borne du bus de données *1-Wire* |
| C | Borne négative commune |

### Signalisation par voyants

| Voyant | État | Description |
|---------------|--------------|-------------|
| NET | Vert clignotant | La carte SIM s’enregistre sur le réseau mobile. |
| NET | Vert fixe | La carte SIM est enregistrée sur le réseau mobile. |
| NET | Jaune clignotant | Indique le niveau du signal mobile de 0 à 5. Un niveau de 3 est suffisant. |
| DAT | Éteint | Aucun message d’événement en attente d’envoi. |
| DAT | Vert fixe | Un message est en cours d’envoi. |
| DAT | Jaune fixe | Des messages d’événement non envoyés sont en mémoire tampon. |
| MOD | Vert clignotant | Connexion au réseau Wi-Fi en cours. |
| MOD | Vert fixe | Connecté au réseau Wi-Fi. |
| PWR | Vert clignotant | Aucun problème de fonctionnement. |
| PWR | 1 clignotement rouge | Aucune carte SIM détectée |
| PWR | 2 clignotements rouges | Le code PIN de la carte SIM est incorrect |
| PWR | 3 clignotements rouges | Connexion au réseau mobile impossible |
| PWR | 4 clignotements rouges | Connexion impossible au récepteur du CTS par le canal 1 |
| PWR | 5 clignotements rouges | Connexion impossible au récepteur du CTS par le canal 2 |
| PWR | 6 clignotements rouges | Horloge interne non réglée |
| PWR | 7 clignotements rouges | Tension de l’alimentation de secours insuffisante |
| PWR | 8 clignotements rouges | Absence d’alimentation secteur |
| PWR | 9 clignotements rouges | Connexion impossible au réseau Wi-Fi |

### Versions de firmware de la centrale

| **Révision du firmware** | **Récepteur sans fil** | **Détecteur sans fil** | **Nombre de zones géré** | **Claviers compatibles** | **Modules compatibles** |
|----|----|----|:--:|----|----|
| SP3_xxx0 | RF-SH, RF- LORA | CROW | 32 | Flexi, Paradox, Crow CR Icon/LCD (ST) | iO, iO-8, iO-WL, iO-MO, TM17, E485, T16, SF485, RF-LORA, iO-LORA, iO8-LORA, PB-LORA, REL-LORA, RF-SH |
| SP3_xxx1 | RTX3, RF-LORA | PARADOX | 32 | Flexi, Paradox, Crow CR Icon/LCD (ST) | iO, iO-8, iO-WL, iO-MO, TM17, E485, T16, SF485, RF-LORA, iO-LORA, iO8-LORA, PB-LORA, REL-LORA |
| SP3_xxx2 | RF-HW, RF- LORA | HONEYWELL | 64 | Flexi, Paradox, Crow CR Icon/LCD (ST) | iO, iO-8, iO-WL, iO-MO, TM17, E485, T16, SF485, RF-LORA, iO-LORA, iO8-LORA, PB-LORA, REL-LORA, RF-HW |
| SP3_xxx4 | RF-LORA, RF-S8 | MAXIMUM, S8 | 64 | Flexi, Paradox | iO, iO-8, iO-WL, iO-MO, E485, T16, SF485, RF-LORA, iO-LORA, iO8-LORA, PB-LORA, REL-LORA, RF-S8 |

## Alimentation de la centrale d’alarme

### Alimentation principale

La centrale et l’ensemble du système d’alarme peuvent être alimentés par une source de courant alternatif ou continu. Dans les deux cas, une alimentation de secours – une batterie 12 V – doit être raccordée au système pour garantir une alimentation ininterrompue. Pour répondre aux exigences de la norme EN 50131, la batterie de secours doit pouvoir fonctionner 12 heures pour le degré de sécurité 2, ou 60 heures pour le degré de sécurité 3, après une perte de l’alimentation principale. Tenez compte de la consommation totale des modules supplémentaires raccordés ; la consommation de chaque module figure au chapitre 1.3 « Liste des modules compatibles ».

### Alimentation de secours

En cas de problème d’alimentation par l’alimentation principale, un événement *AC Fault* est généré et la centrale bascule automatiquement sur la batterie de secours 12 V. Si la tension de la batterie descend à 11,5 V, un événement *Low* *Battery* est généré. La batterie est déconnectée si la tension passe sous 9,5 V. Lorsque la tension du réseau secteur est rétablie, un événement *AC Restore* est généré et la charge de la batterie reprend automatiquement. Lorsque la tension de la batterie remonte à 12,6 V, un événement *Battery Restore* est généré.

### Kits de la centrale

#### Centrale *« FLEXi » SP3*

| Désignation                           | Quantité |
|:--------------------------------------|:---------|
| Carte de la centrale « FLEXi » SP3 | 1 pièce  |
| Fil de raccordement de la batterie    | 1 pièce  |
| Résistance 2,2 kΩ                     | 20 pièces |
| Résistance 4,7 kΩ                     | 10 pièces |
| Entretoise plastique (pièces de montage) | 4 pièces |
| Antenne ME301M avec câble de 2,5 m    | 2 pièces |

#### Centrale *« FLEXi » SP3* KIT

| Désignation                                                     | Quantité |
|:----------------------------------------------------------------|:---------|
| Carte de la centrale « FLEXi » SP3, montée dans un boîtier métallique | 1 pièce |
| Boîtier métallique K01 avec transformateur 40 VA                | 1 pièce  |
| Résistance 2,2 kΩ                                               | 20 pièces |
| Résistance 4,7 kΩ                                               | 10 pièces |
| Antenne ME301M avec câble de 2,5 m                              | 2 pièces |
| Fil de raccordement de la batterie                              | 1 pièce  |
| Contact d’autoprotection                                        | 1 pièce  |
| Bornier avec fusible 0,5 A                                      | 1 pièce  |

#### Centrale *« FLEXi » SP3* KITi

| Désignation                                                     | Quantité |
|:----------------------------------------------------------------|:---------|
| Carte de la centrale « FLEXi » SP3, montée dans un boîtier métallique | 1 pièce |
| Boîtier métallique K02 avec alimentation à découpage Mean Well  | 1 pièce  |
| Résistance 2,2 kΩ                                               | 20 pièces |
| Résistance 4,7 kΩ                                               | 10 pièces |
| Antenne ME301M avec câble de 2,5 m                              | 2 pièces |
| Fil de raccordement de la batterie                              | 1 pièce  |
| Contact d’autoprotection                                        | 1 pièce  |
| Bornier avec fusible 3,15 A                                     | 1 pièce  |

!!! note
    Le câble USB (type Mini-B ; type C pour les cartes SP3_8xx) servant à programmer la centrale est vendu séparément.

## Installation du système

### Ordre d’installation recommandé

**Planification du système :**

- Dessinez un plan des locaux et repérez les emplacements du boîtier métallique de la centrale, du ou des claviers, des signalisations et des équipements commandés automatiquement ou à distance par la centrale.

- Après avoir évalué les locaux, les exigences de protection et les caractéristiques des détecteurs possibles, choisissez le nombre de détecteurs à utiliser, leurs types et leurs emplacements.

#### Installation de la centrale dans le boîtier de montage

La carte de la centrale peut être installée dans un boîtier de montage qui comporte déjà un transformateur abaisseur avec un fusible de 500 mA et un emplacement prévu pour une batterie de secours. / Installez la centrale dans le boîtier plastique ou métallique choisi à l’aide des entretoises plastique. Si vous choisissez un boîtier métallique, n’oubliez pas de le relier à la terre lors de l’installation. Le boîtier choisi doit répondre aux exigences des normes EN 60950 et EN 50131.

<img alt="Vues de face et de côté d'une entretoise qui fixe la carte de la SP3 au-dessus du fond du boîtier. Le trou de la carte est coté Ø4 ; le trou du boîtier est coté Ø4,8." src="./image5.webp" style="width:2.6766721347331583in;height:1.810003280839895in" />

**Dimensions de la carte « FLEXi » SP3**

La figure ci-dessous indique les dimensions de la carte et de ses trous de fixation (en millimètres), ainsi que l’emplacement des trous.

<img alt="Dimensions de la carte FLEXi SP3 en millimètres : 116,5 de large et 78,5 de haut. Quatre trous de fixation sont cotés Ø4 mm ; leurs centres sont distants de 93 mm à l'horizontale et de 61 mm à la verticale. Les centres des trous de gauche sont à 5 mm du bord gauche et ceux des trous du bas à 10 mm du bord inférieur." src="./image6.webp" style="width:5.223344269466317in;height:3.9800076552930883in" />

#### Ordre de raccordement des dispositifs

<img alt="Schéma de raccordement : sources d'alimentation vers la FLEXi SP3. 1. Les antennes GSM et Wi-Fi se raccordent à leurs connecteurs ; 2. La carte Nano-SIM se place dans son support ; 3. Les dispositifs se raccordent au bornier externe ; 4. L'alimentation principale se raccorde aux bornes AC/DC : un transformateur ~230 V/16 V, 40 VA, 50 Hz avec un fusible de 500 mA, 250 V sur son alimentation ~230 V, ou une source DC 16–24 V, 2,5 A ; 5. Une batterie de secours 12 V, 7 Ah se raccorde, le positif à BAT+ et le négatif à BAT–." src="./image7.webp" style="width:7.086805555555555in;height:3.292361111111111in" />

1.  Raccordez les antennes GSM et Wi-Fi aux connecteurs d’antenne.

2.  Insérez une carte SIM activée dans le support de carte SIM. La carte SIM n’est pas nécessaire si la centrale se connecte par Wi-Fi ou par le module E485 ; dans ce cas, cochez **Disable indication of the absence of a SIM card** (voir le chapitre 5.3, fenêtre **Reporting to CMS**).

3.  À l’aide des schémas de raccordement fournis et de ceux de chaque dispositif à raccorder, raccordez les contacts magnétiques de portes et de fenêtres, les détecteurs de mouvement, d’incendie et autres, les signalisations, les claviers et les équipements commandés. Raccordez aux bornes de la centrale les contacts d’autoprotection de la porte du boîtier et de l’arrachement du mur.

4.  Raccordez les fils de l’alimentation principale aux bornes AC/DC de la centrale. Mettez l’alimentation principale sous tension. La « FLEXi » SP3 reconnaît les claviers, les modules d’extension et les interfaces correctement raccordés par les bus de données 1-WIRE et YEL/GRN.

5.  Placez une batterie de secours dans le boîtier de montage. Raccordez les bornes de la batterie aux bornes BAT+ / BAT– de la centrale.

!!! note
    La batterie doit se recharger en moins de 72 heures pour que le système d’alarme réponde à la classe de sécurité II, ou en moins de 24 heures pour la classe III.

#### Recommandations pour le paramétrage de la centrale

1.  Pour savoir comment vous connecter à la centrale afin de la configurer, voir le chapitre 5 « Paramétrage ».

2.  Paramètres du système :

    1.  **Partitions.** Pour activer séparément la protection de certains groupes de zones, le système d’alarme peut être divisé en partitions. Voir le chapitre 5.2 (fenêtre **System Options**) pour savoir comment diviser le système et régler les attributs des partitions.

    2.  **Zones.** Voir le chapitre 5.7 (fenêtre **Zones**) pour régler chaque zone selon les caractéristiques des détecteurs et le fonctionnement souhaité de l’alarme après un événement dans cette zone. Si le système d’alarme est divisé en partitions, chaque zone peut être affectée à la partition voulue.

    3.  **Utilisateurs.** Il faut créer des *utilisateurs* du système pour commander le système d’alarme par clavier, par clé iButton ou par appel téléphonique (SMS). Voir le chapitre 5.4 (fenêtre **Users & Reporting**) pour savoir comment créer des *utilisateurs* et leur attribuer des droits.

3.  Envoi des messages :

    1.  **Réglage de l’heure.** L’heure de la centrale doit être réglée pour que les messages reçus portent un horodatage exact. Voir le chapitre 5.2 (fenêtre **System Options**).

    2.  **Activation de l’envoi des événements.** Les paramètres par défaut activent l’envoi pour tous les événements. Lorsqu’un événement se produit, il est envoyé aux destinataires définis par les canaux définis. Voir le chapitre 5.10 (fenêtre **System events**) pour savoir comment désactiver la transmission de certains événements.

    3.  **Paramètres de la carte SIM.** Si les messages doivent être envoyés par les réseaux mobiles, vous devez régler les paramètres de la carte SIM utilisée (voir le chapitre 5.2, fenêtre **System Options**).

    4.  **Transmission au centre de télésurveillance.** L’envoi des événements au centre de télésurveillance est désactivé par défaut. Voir le chapitre 5.3 (fenêtre **Reporting to CMS**) pour savoir comment régler les paramètres d’envoi des messages au CTS.

    5.  **Transmission à l’utilisateur.** La communication avec le cloud Protegus est activée par défaut ; l’envoi des événements par SMS et par appel téléphonique est désactivé. Voir le chapitre 5.10 (fenêtre **System events**) pour savoir comment régler l’envoi des événements vers le téléphone mobile de l’utilisateur.

4.  Commande à distance du système :

    1.  **Accès des utilisateurs.** Le système d’alarme peut être commandé à distance (par appel téléphonique et (ou) par SMS) par les utilisateurs dont les numéros de téléphone sont saisis dans la liste des utilisateurs. Voir le chapitre 5.4 (fenêtre **Users & Reporting**) pour savoir comment saisir les numéros de téléphone.

    2.  **Commande par appel téléphonique.** Un appel téléphonique permet non seulement d’armer ou de désarmer tout ou partie du système, mais aussi de commander (mettre en marche ou arrêter) des équipements raccordés aux sorties PGM. Voir le chapitre 4.4 « Commande par appel téléphonique » pour connaître les paramètres à modifier afin qu’un appel téléphonique puisse changer l’état d’une sortie PGM sur laquelle est raccordé un circuit de commande d’équipement.

    3.  **Commande par SMS.** Avec des SMS, il est possible de modifier certains paramètres de fonctionnement de la centrale, d’armer ou de désarmer tout ou partie des locaux, de commander (mettre en marche ou arrêter) des équipements raccordés aux sorties PGM. Voir la liste des commandes SMS au chapitre 4.3 « Configuration et commande par SMS ».

5.  Compléments :

    1.  **Modification des codes de commande.** Nous recommandons de remplacer les codes de commande de l’alarme et de configuration par défaut de la centrale par des codes que vous seul connaissez.

        - Le code utilisateur **Master** peut être modifié dans la branche **Users & Reporting** du menu du programme.

        - **Le code de commande à distance par SMS** peut être modifié dans la fenêtre **System Options** du menu du programme, dans le champ **SMS Password** de la section **Access**.

        - **Les codes d’accès pour la connexion avec TrikdisConfig** peuvent être modifiés dans la section **Access** de la branche **System Options** du menu du programme.

### Raccordement des détecteurs

La carte de la centrale comporte 10 bornes IO1–IO10 (entrées) pour raccorder les circuits des détecteurs. Le nombre d’entrées peut être porté à 64 avec des modules d’extension d’entrées (***iO, iO8, iO-WL, RF-SH, iO-LORA, iO8-LORA**)*. N’importe quelle borne peut être configurée en entrée et recevoir des attributs de zone : type de circuit (NO, NC, EOL, EOL_T, 3EOL, ATZ, ATZ_T) ; sensibilité aux événements temporaires du circuit ; fonction de la zone (Delay, Instant, Instant Stay, Interior, Interior Stay, Fire, Keyswitch, 24_hour, Silent, Silent 24h), voir le chapitre 5.7 (fenêtre **Zones**). Les modules d’extension iO8 et iO8-LORA gèrent tous les types de résistances de zone (types EOL) de la centrale.

#### Schémas de raccordement des détecteurs

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin: 1rem 0;">
  <figure style="margin: 0;">
    <img src="./image8.webp" alt="Circuit de détecteur normalement ouvert (NO) : un contact NO ouvert relie IOx à C lorsqu'il est actionné." style="width: 100%; height: auto;" />
  </figure>
  <figure style="margin: 0;">
    <img src="./image9.webp" alt="Circuit de détecteur normalement fermé (NC) : un contact NC fermé relie IOx à C." style="width: 100%; height: auto;" />
  </figure>
  <figure style="margin: 0;">
    <img src="./image10.webp" alt="Tableau de résistances avec les colonnes RT, R1 et R2. Les sept lignes sont : 2,2k, 2,2k, 4,7k ; 1k, 1k, 2,2k ; 5,6k, 5,6k, 3,3k ; 5,6k, 3,3k, 5,6k ; 3,3k, 6,8k, 3,3k ; 2,2k, 4,7k, 8,2k ; et 4,7k, 4,7k, 2,2k." style="width: 100%; height: auto;" />
  </figure>
</div>

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin: 1rem 0;">
  <figure style="margin: 0;">
    <img src="./image11.webp" alt="Normalement ouvert avec résistance de fin de ligne (EOL) : entre IOx et C, la résistance R1 est en parallèle avec le contact NO." style="width: 100%; height: auto;" />
  </figure>
  <figure style="margin: 0;">
    <img src="./image12.webp" alt="Normalement fermé avec résistance de fin de ligne (EOL) : le contact NC et la résistance R1 sont en série entre IOx et C." style="width: 100%; height: auto;" />
  </figure>
  <figure style="margin: 0;">
    <img src="./image13.webp" alt="Normalement fermé avec résistance de fin de ligne, avec détection de l'autoprotection et de la coupure de fil (EOL_T) : à partir de IOx, le contact d'autoprotection NC et la résistance RT sont en série ; le contact d'alarme NC et la résistance R1 sont en parallèle entre RT et C." style="width: 100%; height: auto;" />
  </figure>
</div>

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin: 1rem 0;">
  <figure style="margin: 0;">
    <img src="./image14.webp" alt="Normalement fermé sans résistance de fin de ligne (ATZ) : deux circuits de détecteurs sont en série entre IOx et C. La borne 1 du détecteur a un contact NC en parallèle avec R1 ; la borne 2 du détecteur a un contact NC en parallèle avec R2." style="width: 100%; height: auto;" />
  </figure>
  <figure style="margin: 0;">
    <img src="./image15.webp" alt="Normalement fermé avec résistance de fin de ligne, avec détection de l'autoprotection et de la coupure de fil (ATZ_T) : deux circuits de détecteurs sont en série entre IOx et C. La borne 1 du détecteur a un contact d'autoprotection NC en série avec RT, suivi d'un contact NC en parallèle avec R1. La borne 2 du détecteur a un contact d'autoprotection NC en série, suivi d'un contact NC en parallèle avec R2." style="width: 100%; height: auto;" />
  </figure>
</div>

<img alt="Normalement fermé avec résistance de fin de ligne, avec détection de l'autoprotection et de la coupure de fil (3EOL) : entre IOx et C, un contact d'autoprotection NC et RT sont en série avec deux sections. La section Alarm a un contact NC en parallèle avec R1 ; la section Anti-masking a un contact NC en parallèle avec R2." src="./image16.webp" style="width:3.15000656167979in;height:1.6633366141732283in" />

### Raccordement des détecteurs de fumée

Il est possible de raccorder jusqu’à 5 détecteurs d’incendie à deux fils à la « FLEXi » SP3.

Schéma de raccordement de détecteurs de fumée à deux fils aux sorties PGM (LED). Avec ce schéma de raccordement de détecteurs d’incendie, il faut cocher le champ « **LED out as 2Wire fire** » (voir le chapitre 5.2, fenêtre **System options**).

<img alt="Schéma de raccordement : SP3 vers des détecteurs de fumée à deux fils. AUX+ à l'entrée + IN du premier détecteur et LED à son entrée − IN ; les sorties + OUT et − OUT de chaque détecteur se prolongent vers les entrées correspondantes du détecteur suivant. Une résistance de fin de ligne de 2,2 kΩ relie les fils + et − après le dernier détecteur." src="./image17.webp" style="width:4.6266765091863515in;height:1.3666699475065618in" />

Schéma de raccordement de détecteurs de fumée à quatre fils.

Pour raccorder un circuit de détecteurs de fumée à une entrée choisie, la fonction de zone Fire doit être affectée à l’entrée (IOx) (voir le chapitre 5.7, fenêtre **Zones**).

Pour raccorder un circuit de détecteurs de fumée à quatre fils à une sortie PGM choisie (IO10), la fonction Fire Sensor Reset doit être affectée à la sortie (voir le chapitre 5.8, fenêtre **PGM**). Le relais K1 sert à détecter une coupure de câble et le retrait d’un détecteur d’incendie.

<img alt="Schéma de raccordement de détecteurs de fumée à quatre fils et du relais K1. De haut en bas, AUX+, IOx, C et IO10 de la SP3 se raccordent aux bornes +, contact supérieur, contact inférieur et − IN du premier détecteur. Chacune des quatre bornes OUT se prolonge vers la borne IN correspondante du détecteur suivant. Après le dernier détecteur, le contact K1 et la résistance de fin de ligne R1 sont en série entre les lignes IOx et C. La bobine du relais K1 est raccordée entre les lignes AUX+ et IO10." src="./image18.webp" style="width:5.560010936132984in;height:1.4533366141732282in" />

Schéma de raccordement de détecteurs de fumée à deux fils. Le relais K1 sert à détecter une coupure de câble et le retrait d’un détecteur d’incendie.

<img alt="Schéma de raccordement : SP3 vers SM1 et des détecteurs de fumée à deux fils. AUX+ à SM1 +12V et à l'entrée + IN du détecteur ; IO10 à SM1 -12V et à la bobine du relais K1 ; SM1 R à l'entrée - IN du détecteur. Les bornes IN et OUT des détecteurs se prolongent le long du circuit ; la dernière borne + OUT est reliée à K1. Circuit de surveillance : IOx à SM1 C ; C de la SP3 par la résistance de fin de ligne R1 et le contact K1 à SM1 NC." src="./image19.webp" style="width:5.8900120297462815in;height:2.0500043744531933in" />

Ou

<img alt="Schéma de raccordement : autre raccordement de la SP3 à SM1 et à des détecteurs de fumée à deux fils. AUX+ à SM1 +12V et à l'entrée + IN du détecteur ; IO10 à SM1 -12V et à la bobine du relais K1 ; SM1 R à l'entrée - IN du détecteur. Les bornes IN et OUT des détecteurs se prolongent le long du circuit ; la dernière borne + OUT est reliée à K1. Circuit de surveillance : IOx à SM1 C ; résistance de fin de ligne R1 entre SM1 C et NO ; C de la SP3 par le contact K1 à SM1 NO." src="./image20.webp" style="width:5.8900120297462815in;height:2.00667104111986in" />

### Schéma de raccordement d’une sirène

<img alt="Schéma de raccordement : SP3 vers une sirène. BELL + au fil rouge de la sirène ; BELL - au fil noir." src="./image21.webp" style="width:3.096673228346457in;height:1.2166688538932633in" />

<img alt="Schéma de raccordement : SP3 vers la sirène extérieure MR100. BELL + (+12V) à Vdd ; BELL - à S et L ; AUX - à GND ; C et IO9 aux deux bornes SAB. Des cavaliers sont représentés en PL+, PS+, L-, S-, S1 et 4 ; les autres positions sont repérées PL-, PS-, L+, S+, S2, 1 et 16. JPS1 ON : R_SAB = 0 Ω ; JPS1 OFF : R_SAB = 2,2 kΩ." src="./image22.webp" style="width:5.076676509186352in;height:1.8933377077865268in" />

Le schéma montre le raccordement et les réglages de la sirène extérieure **MR100**. Si la centrale doit utiliser une autre méthode de surveillance de la résistance de fin de ligne (réglage d’usine : 2,2 kΩ) du circuit d’autoprotection de la sirène (bornes SAB), il faut fermer les contacts JPS1 et raccorder en série dans le circuit d’autoprotection une résistance de valeur correspondante. Le type de zone **24_hours** est réglé en usine pour l’entrée IO9.

### Schémas de raccordement des claviers et des lecteurs RFID (Wiegand 26/34)

Jusqu’à 8 dispositifs peuvent être raccordés au bus de données des claviers. Le type du clavier raccordé doit être indiqué avec le logiciel TrikdisConfig (voir le chapitre 5.5, fenêtre **Modules**). La centrale reconnaît et associe automatiquement les dispositifs raccordés.

Pour utiliser l’alarme avec les claviers Protegus ou Paradox (codes utilisateur, exclusion, iButton/RFID, appels, SMS et sorties PGM), voir le [guide utilisateur de la SP3 pour les claviers Protegus et Paradox](paradox-user-guide/index.md).

<img alt="Deux schémas de raccordement. SP3 vers clavier : AUX+ (+12V) à RED, AUX- à BLK, GRN à GRN, YEL à YEL ; la borne ZONE du clavier est reliée à AUX- par un contact de zone du clavier. Claviers listés : SK-LED TouchPad, SK-LCD TouchPad, SK LCD Button, SK LED Button, Paradox K636, K10H(V), K32 LED, K32+ LED, K32LCD+, K35, TM50 et TM70. SP3 vers clavier Crow CR16 ou CR-LCD : AUX+ (+12V) à POS, AUX- à NEG, GRN à DATA, YEL à CLOCK." src="./image23.webp" style="width:7.016680883639545in;height:1.7333366141732283in" />

<img alt="Schéma de raccordement : SP3 vers un clavier et un lecteur d'accès Wiegand 26/34. AUX+ (+12V) à RED du clavier et à R, rouge (+U) du lecteur ; AUX- à BLK du clavier et à B, noir (GND) du lecteur ; GRN à GRN du clavier ; YEL à YEL du clavier ; IO1 à G, vert (D0) du lecteur ; IO2 à W, blanc (D1) du lecteur. Claviers listés : SK-LED TouchPad, SK-LCD TouchPad, SK LCD Button, SK LED Button, Paradox K636, K10H(V), K32 LED, K32+ LED, K32LCD+, K35, TM50 et TM70." src="./image24.webp" style="width:4.100008748906387in;height:3.4566732283464567in" />

<img alt="Schéma de raccordement : SP3 vers un clavier Crow CR16 ou CR-LCD et un lecteur d'accès Wiegand 26/34. AUX+ (+12V) à POS du clavier et à R, rouge (+U) du lecteur ; AUX- à NEG du clavier et à B, noir (GND) du lecteur ; GRN à DATA du clavier ; YEL à CLOCK du clavier ; IO1 à G, vert (D0) du lecteur ; IO2 à W, blanc (D1) du lecteur." src="./image25.webp" style="width:4.11334208223972in;height:3.12000656167979in" />

Il est possible de raccorder jusqu’à 2 lecteurs RFID à la centrale. Si 2 lecteurs RFID sont raccordés à la centrale, aucun clavier ne peut être raccordé.

<img alt="Schéma de raccordement : SP3 vers un lecteur d'accès RFID Wiegand 26/34 avec clavier. AUX+ (+12V) à R, fil rouge (+U) ; AUX- à B, fil noir (GND) ; GRN à G, fil vert (D0) ; YEL à W, fil blanc (D1)." src="./image26.webp" style="width:4.090008748906387in;height:1.7633366141732283in" />

<img alt="Schéma de raccordement : SP3 vers deux lecteurs RFID Wiegand 26/34 avec claviers. Lecteur d'entrée : AUX+ (+12V) à R, rouge (+U) ; AUX- à B, noir (GND) ; GRN à G, vert (D0) ; YEL à W, blanc (D1). Lecteur de sortie : AUX+ commun à R et AUX- commun à B ; IO1 à G et IO2 à W." src="./image27.webp" style="width:4.090008748906387in;height:3.2233398950131233in" />

### Schémas de raccordement des lecteurs TM17 et CZ-Dallas

Le lecteur de clés iButton **CZ-Dallas** se raccorde à la « FLEXi » SP3 par le bus de données « *1 Wire* ». La longueur des fils de raccordement au bus de données peut atteindre 30 m :

<img alt="Schéma de raccordement : SP3 vers le lecteur CZ-Dallas. AUX+ par deux résistances de 1k distinctes au fil marron RED LED+ et au fil vert GREEN LED+ ; LED rejoint aussi le fil vert après sa résistance. 1 W au fil blanc ; C au fil jaune LED- et au fil gris. Réglez la sortie LED sur « System state » : le voyant du lecteur est rouge à l'armement et jaune au désarmement." src="./image28.webp" style="width:4.896676509186352in;height:2.7000054680664918in" />

Le lecteur **TM17** se raccorde à la « FLEXi » SP3 par le bus de données *RS485*. La longueur des fils de raccordement au bus de données *RS485* peut atteindre 100 m.

<img alt="Schéma de raccordement : SP3 vers le lecteur TM17. AUX+ (+12V) au fil rouge ; AUX- au fil bleu ; 485 A au fil noir ; 485 B au fil blanc." src="./image29.webp" style="width:3.840007655293088in;height:2.04667104111986in" />

### Schéma de raccordement d’une sonde de température

Les **sondes de température** doivent être raccordées selon le schéma donné. Il est possible de raccorder à la centrale « FLEXi » SP3 des sondes de température Maxim®/Dallas® DS18S20, DS18B20 (jusqu’à 8) ou une sonde d’humidité et de température AM2301 (jusqu’à 1).

Si le fil utilisé pour raccorder une sonde de température dépasse 0,5 mètre, nous recommandons d’utiliser un **câble en paire torsadée (UTP4x2x0,5 ou STP4x2x0,5)**.

La borne +5V de la carte sert à alimenter en 5 V DC les dispositifs raccordés au bus de données 1-Wire. Le courant de sortie maximal est de 0,2 A. La sortie est protégée contre la surcharge. Si le courant maximal admissible est dépassé, l’alimentation est automatiquement coupée. La centrale reconnaît et associe automatiquement les dispositifs raccordés.

<div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; margin: 1rem 0;">
  <figure style="margin: 0;">
    <img src="./image30.webp" alt="Schéma de raccordement : SP3 vers la sonde de température DS18B20. +5V à +Vdd par un fil rouge ; 1 W à DQ par un fil jaune ; C à GND par un fil noir." style="width: 100%; height: auto;" />
  </figure>
  <figure style="margin: 0;">
    <img src="./image31.webp" alt="Schéma de raccordement : SP3 vers la sonde de température et d'humidité AM2301. +5V à +Vdd par un fil rouge ; 1 W à DQ par un fil jaune ; C à GND par un fil noir." style="width: 100%; height: auto;" />
  </figure>
</div>

### Schémas de raccordement d’un relais et d’un voyant LED

Les bornes du relais permettent de commander à distance (mettre en marche ou arrêter) divers appareils électriques. La borne d’entrée/sortie universelle de la centrale doit être configurée en sortie (OUT) et avoir la définition Remote control.

<img alt="Deux schémas de raccordement. Relais : AUX+ et IOx de la SP3 sont raccordés aux bornes de la bobine du relais ; les bornes de contact du relais sont NC, C et NO. Voyant LED : AUX+ de la SP3 est relié à IOx par une résistance de 2k2 et une LED en série." src="./image32.webp" style="width:3.984722222222222in;height:0.9652777777777778in" />

### Schéma de raccordement du transmetteur Ethernet E485

Le module *E485* permet à la centrale d’envoyer et de recevoir des commandes par une connexion Internet filaire. Si un module *E485* est raccordé à la centrale, les événements vers le CTS et vers *Protegus2* sont envoyés par Internet filaire et l’Internet mobile n’est pas utilisé. Si la connexion Internet filaire est perdue, l’Internet mobile est utilisé pour envoyer les événements au CTS. Lorsque la connexion Internet filaire est rétablie, la centrale cesse automatiquement d’utiliser l’Internet mobile et reprend la communication avec le CTS et l’application mobile *Protegus2* par l'*E485*, c’est-à-dire par Internet filaire.

<img alt="Schéma de raccordement : SP3 vers le transmetteur Ethernet E485. AUX+ (+12V) à + DC ; AUX- à - DC ; 485 A à A 485 ; 485 B à B 485. L'E485 se raccorde à un câble LAN ; liaison RS485 jusqu'à 100 m." src="./image33.webp" style="width:3.3033398950131234in;height:1.6066699475065618in" />

Voir le chapitre 5.3 (fenêtre **Reporting to CMS**) pour savoir comment choisir la priorité de connexion (SIM, WiFi, LAN(E485)). La configuration de la « FLEXi » SP3 pour le module Ethernet E485 est décrite au chapitre 5.5 (fenêtre **Modules**).

Si l’E485 est raccordé, la carte SIM n’est pas nécessaire pour la centrale.

### Schéma de raccordement du RF-SH

La version de firmware de la centrale *« FLEXi » SP3* doit être SP3_xxx0_0101.fw (version de firmware 1.01 ou supérieure). Raccordée au récepteur de détecteurs sans fil *RF-SH*, la *« FLEXi » SP3* peut gérer des détecteurs sans fil (jusqu’à 32), des sirènes sans fil (jusqu’à 16), des télécommandes (jusqu’à 42) et des claviers sans fil (jusqu’à 8) de « Crow ».

<img alt="Schéma de raccordement : SP3 vers le RF-SH. AUX+ (+12 V) de la SP3 à +DC du RF-SH, AUX- à -DC, 485 A à A RS 485 et 485 B à B RS485." src="./image34.webp" style="width:2.5466721347331585in;height:1.2500021872265967in" />

### Schéma de raccordement du RTX3

La version de firmware de la centrale *« FLEXi » SP3* doit être SP3_xxx1_0112.fw (version de firmware 1.12 ou supérieure). Raccordée au récepteur de détecteurs sans fil RTX3, la *« FLEXi » SP3* peut gérer des dispositifs sans fil « Paradox » (contacts magnétiques, détecteurs PIR, détecteurs de bris de vitre (G550), détecteurs de fumée (SD360), télécommandes (REM2, REM25), sirènes (SR230, SR250), claviers (K37), module d’extension PGM et zones (2WPGM), répéteur (RPT1)).

Pour le firmware du RTX3, le raccordement et l’enregistrement ou la suppression des dispositifs sans fil Paradox, voir [Utilisation des dispositifs sans fil Paradox avec la FLEXi SP3 (RTX3)](paradox-rtx3/index.md).

<img alt="Schéma de raccordement : SP3 vers le RTX3. AUX+ (+12V) de la SP3 à RED du RTX3, AUX- à BLK, GRN à GRN et YEL à YEL." src="./image35.webp" style="width:2.233337707786527in;height:1.23333552055993in" />

### Schéma de raccordement du RF-HW

La version de firmware de la centrale *« FLEXi » SP3* doit être SP3_xxx2_0114.fw (version de firmware 1.14 ou supérieure). Raccordée au récepteur de détecteurs sans fil *RF-HW*, la *« FLEXi » SP3* est compatible avec les détecteurs, sirènes, claviers et télécommandes sans fil « Honeywell ».

<img alt="Schéma de raccordement : SP3 vers le RF-HW. AUX+ (+12 V) de la SP3 à +DC du RF-HW, AUX- à -DC, 485 A à A 485 et 485 B à B 485." src="./image36.webp" style="width:2.6400054680664917in;height:1.2366688538932633in" />

### Schéma de raccordement du RF-S8

La version de firmware de la centrale *« FLEXi » SP3* doit être SP3_xxx4_0122.fw (version de firmware 1.22 ou supérieure). Raccordée au récepteur de détecteurs sans fil *RF-S8*, la *« FLEXi » SP3* est compatible avec les détecteurs, sirènes et télécommandes sans fil « S8 ».

<img alt="Schéma de raccordement : SP3 vers le RF-S8. AUX+ (+12 V) de la SP3 à +DC du RF-S8, AUX- à -DC, 485 A à A 485 et 485 B à B 485." src="./image37.webp" style="width:2.6400054680664917in;height:1.2200021872265967in" />

### Schéma de raccordement du RF-LORA

La version de firmware de la centrale *« FLEXi » SP3* doit être SP3_xxx4_0122.fw (version de firmware 1.22 ou supérieure). Raccordée au récepteur de détecteurs sans fil *RF-LORA*, la *« FLEXi » SP3* peut gérer des détecteurs sans fil (jusqu’à 32), des sirènes (jusqu’à 16) et des télécommandes (jusqu’à 32) de la société « Maximum ». / La configuration de la « FLEXi » SP3 avec des modules d’extension est décrite à la section 5.5, fenêtre **Modules**.

<img alt="Schéma de raccordement : SP3 vers le RF-LORA. AUX+ (+12 V) de la SP3 à +DC du RF-LORA, AUX- à -DC, 485 A à A 485 et 485 B à B 485." src="./image38.webp" style="width:2.8700054680664917in;height:1.2566688538932633in" />

### Schémas de raccordement des modules d’extension de la série LORA

<img alt="Schéma de raccordement : AUX+ (+12 V), AUX-, 485 A et 485 B de la SP3 sont raccordés respectivement à +DC, -DC, A 485 et B 485 du RF-LORA. Le RF-LORA fonctionne sans fil, jusqu'à 5000 m, avec les iO-LORA, iO-8-LORA, PB-LORA et REL-LORA. L et N du REL-LORA se raccordent à 100–230 V AC ; +DC et -DC de l'iO-8-LORA se raccordent à une alimentation 12–26 V. Le PB-LORA est représenté sans raccordement. +DC et -DC de l'iO-LORA se raccordent à 12 V DC. Ses bornes D0, D1, -DC et +DC se raccordent respectivement aux fils G, W, B et R du lecteur d'accès Wiegand 26/34. Son 1-Wire se raccorde au fil blanc du lecteur CZ-Dallas ; COM se raccorde à son fil gris et à LED- par le fil jaune. La limite de la liaison 1-Wire est de 30 m. C de l'iO-LORA est relié à +DC ; NO est relié par une résistance de 1k à RED LED+ par le fil marron, et NC est relié par une résistance de 1k à Green LED+ par le fil vert. Réglez xOUT sur System State : alarme activée, le lecteur s'éclaire en rouge ; alarme désactivée, il s'éclaire en vert." src="./image39.webp" style="width:7.086805555555555in;height:5.3694444444444445in" />

### Schémas de raccordement des modules d’extension de la série iO

Si la centrale « FLEXi » SP3 doit disposer de davantage d’entrées IN ou de sorties OUT, raccordez un module d’extension d’entrées et de sorties TRIKDIS de la série iO, filaire ou sans fil. La configuration de la « FLEXi » SP3 pour les modules d’extension est décrite au chapitre 5.5 (fenêtre **Modules**).

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin: 1rem 0; max-width: 66%;">
  <figure style="margin: 0;">
    <img src="./image40.webp" alt="Schéma de raccordement : SP3 vers l'iO-8. AUX+ (+12 V) de la SP3 à +DC de l'iO-8, AUX- à -DC, 485 A à A et 485 B à B." style="width: 100%; height: auto;" />
  </figure>
  <figure style="margin: 0;">
    <img src="./image41.webp" alt="Schéma de raccordement : SP3 vers l'iO-WL. AUX+ (+12 V) de la SP3 à +DC de l'iO-WL, AUX- à -DC, 485 A à A RS485 et 485 B à B RS485." style="width: 100%; height: auto;" />
  </figure>
</div>

<img alt="Schéma de raccordement : BAT+ et BAT- de la SP3 sont raccordés à une batterie 12 V. AUX+ et AUX- de la SP3 sont raccordés par des fils rouge et bleu à +DC et -DC de l'iO-MOD et de l'iO filaires ; 485 A et 485 B sont raccordés par des fils noir et blanc à leurs bornes A RS485 et B RS485. Les deux modules iO-MOD représentés sont chacun reliés sans fil à un iO-WL, jusqu'à 300 m. L'iO-WL du haut et l'iO partagent une alimentation 12–28 V sur +DC et -DC ; leurs bornes A RS485 et B RS485 sont reliées en RS485 jusqu'à 300 m. Les bornes +5V, 1-Wire et COM de l'iO du haut sont raccordées à Vdd+, DQ et GND d'une sonde de température DS18B20 ou DS18S20. L'iO-WL du bas dispose d'une alimentation 12–28 V. Son 1-Wire est raccordé au fil blanc du lecteur CZ-Dallas ; COM est raccordé à son fil gris et à LED- par le fil jaune. La limite de la liaison 1-Wire est de 30 m. C de l'iO-WL du bas est relié à +DC ; NO est relié par une résistance de 1k à RED LED+ par le fil marron, et NC est relié par une résistance de 1k à Green LED+ par le fil vert. Réglez xOUT sur System State : alarme activée, le lecteur s'éclaire en rouge ; alarme désactivée, il s'éclaire en vert. Le schéma indique jusqu'à 8 modules d'extension du système et jusqu'à 4 modules iO-MOD." src="./image42.webp" style="width:7.086805555555555in;height:4.539583333333334in" />

### Schémas de raccordement de l’émetteur radio T16

L’émetteur radio T16 sert à transmettre les messages d’événements de la centrale par les réseaux radio TRIKDIS. / L’émetteur peut envoyer ses propres messages d’événements et ceux reçus des centrales d’alarme au CTS (centre de télésurveillance), avec la possibilité de les retransmettre à l’utilisateur final.

<img alt="Schéma de raccordement : SP3 vers le T16. AUX+ (+12 V) de la SP3 à +DC du T16, AUX- à -DC, 485 A à A 485 et 485 B à B 485." src="./image43.webp" style="width:2.27667104111986in;height:1.2566688538932633in" />

### Schémas de raccordement du SF485

Le *SF485* sert de canal secondaire de transmission des événements de la centrale vers le CTS (centre de télésurveillance) ou vers l’application mobile *Protegus2* par le réseau SigFox, lorsque le canal principal est défaillant. Les événements sont transmis au format Contact ID.

<img alt="Schéma de raccordement : SP3 vers le SF485. AUX+ (+12 V) de la SP3 à +DC du SF485, AUX- à -DC, 485 A à A 485 et 485 B à B 485." src="./image44.webp" style="width:2.31667104111986in;height:1.2300021872265967in" />

### Mesure de tension continue avec la « FLEXi » SP3

La *« FLEXi » SP3* peut servir à mesurer une tension continue. Elle mesure des tensions de 0 V à 30 V (un dépassement de 30 V endommage la centrale *« FLEXi » SP3*). La tension à mesurer doit être raccordée aux bornes « IN1 » et « C ». « IN1 » : borne positive. « C » : borne négative.

<img alt="Schéma de raccordement : SP3 vers un équipement dont la tension est mesurée. IN1 de la SP3 est raccordé au +U de l'équipement et C de la SP3 au -U de l'équipement." src="./image45.webp" style="width:3.516674321959755in;height:0.8000010936132983in" />

Raccordez la « FLEXi » SP3 à un ordinateur avec un câble USB Mini-B (cartes SP3_8xx : USB Type-C). Lancez TrikdisConfig. Le logiciel reconnaît automatiquement la « FLEXi » SP3 raccordée et ouvre une fenêtre de configuration. Dans la fenêtre « **Sensor** », indiquez « **In1 Voltage** » et la valeur de tension au-delà de laquelle un message est généré.

- **Max** : lorsque la tension est supérieure à ce réglage, un message d’événement est généré. Pour qu’un message d’événement soit généré, la case « **High** » doit être cochée.

- **Min** : lorsque la tension est inférieure à ce réglage, un message d’événement est généré. Pour qu’un message d’événement soit généré, la case « **Low** » doit être cochée.

<img alt="Fenêtre Sensors de TrikdisConfig. La ligne ID 1, mise en évidence, a pour Module type In1 Voltage, pour Sensor name Sensor 1, Max 15, Min 6, les cases High et Low cochées, et Delay, min 0." src="./image46.webp" style="width:7.086614173228346in;height:2.106299212598425in" />

La sortie PGM peut être commandée lorsque la tension mesurée dépasse une valeur définie ou passe sous une valeur définie. Dans TrikdisConfig, sélectionnez la sortie PGM et réglez-la sur le mode de fonctionnement « **Remote Control** ».

<img alt="Fenêtre PGM de TrikdisConfig, onglet Outputs. La ligne PGM No 3, mise en évidence, a pour Name PGM 3, PGM output SP3 10 I/O, Output definition Remote Control et Pulse Time, s 20." src="./image47.webp" style="width:7.086614173228346in;height:1.9173228346456692in" />

Passez à l’onglet « **Set Action** ».

<img alt="Fenêtre PGM de TrikdisConfig, onglet Set Action. La ligne ID 1, mise en évidence, a pour Enable coché, PGM No. PGM3 - SP3 10 I/O, Action PGM ON, Pulse Time, s 0, Factor Sensor, Factor No. S1, Start when Higher than set et Set value 13." src="./image48.webp" style="width:7.086614173228346in;height:1.9173228346456692in" />

- **Enable** : active la PGM.

- **PGM No.** : indiquez la sortie PGM que l’entrée « **IN1** » doit commander.

- **Action** : définissez le mode de fonctionnement de la sortie PGM :
- **PGM OFF** : désactive la sortie PGM.

- **PGM ON** : active la sortie PGM.

- **Pulse OFF** : désactive la sortie PGM pendant la durée de l’impulsion (après réception de la commande, la sortie se désactive pendant la durée de l’impulsion, puis se réactive).

- **Pulse ON** : active la sortie PGM pendant la durée de l’impulsion (après réception de la commande, la sortie s’active pendant la durée de l’impulsion, puis se désactive).
- **Pulse time, s** : réglez la durée de l’impulsion de 0 à 9999 secondes.
- **Factor** : définissez la sonde.

- **Factor No.** : affectez une entrée de mesure de tension « **IN1** ».

- **Start when** : définissez une condition supplémentaire d’activation de la sortie PGM.

- **Set value** : indiquez la tension (V) que le contrôleur surveille pour commander la sortie PGM.

### Mise sous tension de la centrale

Pour mettre la centrale sous tension, commencez par mettre son alimentation sous tension. Les voyants de la centrale doivent fonctionner ainsi :

- Le voyant PWR doit clignoter en vert : cela indique que la tension d’alimentation est suffisante ;

- Le voyant NET doit être vert fixe et clignoter périodiquement en jaune au moins 3 fois : le vert indique que la carte SIM est correctement enregistrée sur le réseau mobile, et le nombre de clignotements jaunes indique le niveau du signal mobile.

!!! note
    Un niveau de réseau mobile suffisant est de 3 (trois clignotements jaunes du voyant NET). / Si vous voyez moins de clignotements jaunes du voyant NET, le niveau du réseau mobile est insuffisant. Nous recommandons de choisir un autre emplacement pour la centrale, de déplacer l’antenne ou d’utiliser une antenne mobile plus sensible. / Si la signalisation lumineuse est différente, voir le chapitre 1.5 « Signalisation par voyants » pour en connaître la cause. / Si tous les voyants de la « FLEXi » SP3 sont éteints, vérifiez l’alimentation et les raccordements.

## Commande à distance

### Association de la « FLEXi » SP3 au compte *Protegus2* d’un utilisateur

Avec Protegus2, les utilisateurs peuvent commander le système d’alarme à distance. Ils peuvent aussi consulter l’état du système et recevoir les événements du système.

1.  Si vous n’avez pas encore de compte personnel sur le cloud Protegus, ouvrez la page [www.protegus.app](https://www.protegus.app) dans un navigateur web et créez un compte en cliquant sur le lien « *Sign up* ».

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

2.  Cliquez sur le lien reçu par e-mail pour activer votre compte.

3.  Téléchargez et installez l’application mobile Protegus2 sur votre smartphone.
4. Lancez l’application mobile Protegus2 sur votre smartphone et connectez-vous avec votre nom d’utilisateur et votre mot de passe.

!!! warning "Important"
    Lors de l’ajout de la « FLEXi » SP3 à Protegus2 :

    1.  Une carte SIM activée doit être insérée et son code PIN saisi ou désactivé, ou la centrale doit être connectée à un réseau Wi-Fi ;

    2.  Le service cloud Protegus doit être activé. Voir le chapitre 5.4 « Users & Reporting » (onglet **Protegus**) ;

    3.  L’alimentation doit être sous tension (le voyant « PWR » doit clignoter en vert) ;

    4.  La centrale doit être connectée au réseau (le voyant « NET » doit être vert fixe lorsqu’elle est connectée au réseau mobile ; et (ou) le voyant « MOD » doit être vert fixe lorsqu’elle est connectée au réseau Wi-Fi).
5. Touchez **Ajouter un système** (Add new system) et saisissez le numéro « *Unique ID/IMEI* » de la *« FLEXi » SP3* (**ID/IMEI unique**). Vous le trouverez sur l’étiquette de l’emballage. Après avoir saisi l’identifiant, touchez **Suivant** (Next).

<img alt="Protegus2, écran de scan du QR code avec un champ Unique ID/IMEI, un bouton Scan QR code et Next. Une info-bulle indique que l'IMEI se trouve sur l'emballage, sur le contrôleur ou dans TrikdisConfig sous le nom Unique ID." src="./image50.webp" style="width:2.811023622047244in;height:3.8464566929133857in" />

### Armement et désarmement du système avec *Protegus2*

1.  Pour commander le système, ouvrez *Protegus2*.

2.  Dans *Protegus2*, touchez le bouton **Activé** (Armed) (ou **Désactivé** (Disarmed)). Dans la fenêtre qui s’ouvre, saisissez le code utilisateur de la centrale.

3.  Si le programme ne répond pas à vos commandes ou si les vues de la fenêtre du programme sont complètement différentes, allez à  
    **Paramètres** (Settings) → **Configuration du système** (System configuration) → **Système désynchronisé ?** (System out of sync?) et touchez le bouton **Synchroniser** (Sync).

<img alt="Protegus2, écran du système avec deux zones : Sritis 1 est Armed et Sritis 2 est Disarmed. Chaque partition dispose de commandes Arm et Disarm." src="./image51.webp" style="width:2.220472440944882in;height:3.279527559055118in" />

### Configuration et commande par SMS

La centrale d’alarme « FLEXi » SP3 peut être commandée et configurée à distance par SMS.

Structure du SMS : Commande `[espace]` Mot de passe `[espace]` Données

Le mot de passe SMS par défaut de la centrale est **123456**. Pour des raisons de sécurité, nous recommandons de le remplacer par un mot de passe que vous seul connaissez, et de ne pas l’oublier !

#### Liste des commandes SMS

| **Commande** | **Données** | **Description** |
|----|----|----|
| *INFO* |  | Demande d’informations sur la centrale. La réponse comprend le nom de l’objet, l’état des partitions, le numéro IMEI, le niveau du signal mobile, la version du firmware et le numéro de série. Ex. : INFO 123456 |
| *RESET* |  | Redémarre le dispositif. Ex. : RESET 123456 |
| *OUTPUTx* | *ON* | Active une sortie, « x » est le numéro de la sortie. Ex. : OUTPUT1 123456 ON |
|  | *OFF* | Désactive une sortie, « x » est le numéro de la sortie. Ex. : OUTPUT1 123456 OFF |
|  | *PULSE=ttt* | Active une sortie pendant une durée donnée : « x » est le numéro de la sortie OUT et « ttt » un nombre à trois chiffres qui indique la durée de l’impulsion en secondes. / Ex. : OUTPUT1 123456 PULSE=002 |
| *PSW* | *New password* | Change le mot de passe. Ex. : PSW 123456 654123 |
| *TIME* | *YYYY/MM/DD,12:00:00* | Règle la date et l’heure. Ex. : TIME 123456 2025/05/09,10:02:00 |
| *TXTA* | *Object name* | Définit le nom de l’objet. Ex. : TXTA 123456 Namas |
| *RDR* | *PhoneNR#SMStext* | Transfère les SMS vers le numéro indiqué. Le numéro de téléphone doit commencer par le symbole « + » et l’indicatif international du pays. / Ex. : RDR 123456 +37061234567#forwarded text |
| *ASKI* |  | Envoie un SMS avec l’état des entrées IN. Ex. : ASKI 123456 |
| *ASKO* |  | Envoie un SMS avec l’état des sorties OUT. Ex. : ASKO 123456 |
| *ASKA* |  | Envoie un SMS avec l’état des partitions. Ex. : ASKA 123456 |
| *ASKT* |  | Envoie un SMS avec les valeurs de toutes les sondes de température. / Ex. : ASKT 123456 |
| *DISARM* | *SYS:x* | Désarme l’alarme, « x » est le numéro de la partition (1-8). Ex. : DISARM 123456 SYS:1 |
| *ARM* | *SYS:x* | Arme l’alarme, « x » est le numéro de la partition (1-8). Ex. : ARM 123456 SYS:1 |
| *STAY* | *SYS:x* | Arme la partition « x » en armement partiel, « x » est le numéro de la partition (1-8). / Ex. : STAY 123456 SYS:1 |
| *SLEEP* | *SYS:x* | Arme la partition « x » en armement nuit, « x » est le numéro de la partition (1-8). / Ex. : SLEEP 123456 SYS:1 |
| *FRS* |  | Réinitialise la sortie du détecteur d’incendie, si la fonction « Fire sensor reset » est affectée à la sortie OUT. Ex. : FRS 123456 |
| *SETN* | *PhoneX=PhoneNR#Name#email* | Ajoute un numéro de téléphone et un nom d’utilisateur et les affecte à l’utilisateur « x ». « x » est la ligne du numéro de téléphone dans la liste. Le numéro de téléphone doit commencer par le symbole « + » et l’indicatif international du pays. Le numéro de téléphone et le nom d’utilisateur doivent être séparés par le symbole \#. / Ex. : SETN 123456 PHONE5=+37061234567#JOHN#john@peter.com |
|  | *PhoneX=DEL* | Supprime de la liste le numéro de téléphone et le nom d’utilisateur. / Ex. : SETN 123456 PHONE5=DEL |
| *UUSD* | *\*Uusd code#* | Envoie un code USSD à l’opérateur. Ex. : ***UUSD 123456 \*245#*** |
| *CONNECT* | *Protegus=ON* | Se connecte au service cloud Protegus. Ex. : CONNECT 123456 PROTEGUS=ON |
|  | *Protegus=OFF* | Se déconnecte du service cloud Protegus. Ex. : CONNECT 123456 PROTEGUS=OFF |
|  | *Code=123456* | Code du service cloud Protegus. Ex. : CONNECT 123456 CODE=123456 |
|  | *IP=0.0.0.0:8000* | Définit l’adresse IP TCP et le port du canal de connexion au serveur principal. / Ex. : CONNECT 123456 IP=0.0.0.0:8000 |
|  | *IP=0* | Désactive le canal principal. Ex. : CONNECT 123456 IP=0 |
|  | *ENC=123456* | Clé de chiffrement TRK. Ex. : CONNECT 123456 ENC=123456 |
|  | *APN=Internet* | Nom de l’APN. Ex. : CONNECT 123456 APN=INTERNET |
|  | *USER=user* | Utilisateur de l’APN. Ex. : CONNECT 123456 USER=User |
|  | *PSW=password* | Mot de passe de l’APN. Ex. : CONNECT 123456 PSW=Password |

### Commande par appel téléphonique

!!! note
    L’administrateur du système peut commander la « FLEXi » SP3 par SMS et par appel téléphonique. / Pour autoriser d’autres personnes à commander le système par appel téléphonique, saisissez leurs données d’identification avec le logiciel TrikdisConfig ou par commandes SMS. / **<u>La commande par appel téléphonique ne fonctionne pas avec les centrales *SP3_хх7х*. La centrale *SP3_12xx* n’a pas de message vocal avec le firmware 1.14 et supérieur.</u>**

**Commandes de la « FLEXi » SP3 par appel téléphonique**

Commande des sorties OUT et des partitions du système d’alarme par appel téléphonique :

1.  Si l’utilisateur a le droit de commander les sorties OUT et que la sortie OUT est de type « Remote control » (avec TrikdisConfig), ou si le système d’alarme « FLEXi » SP3 est divisé en 1 partition ou plus : appelez le numéro de la carte SIM de la « FLEXi » SP3***. La « FLEXi » SP3*** décroche et vous pouvez composer des commandes avec le clavier numérique du téléphone (voir le tableau ci-dessous).

#### Liste des commandes au clavier du téléphone mobile

| **Touches du clavier** | **Fonction** | **Description** |
|----|----|----|
| *[1][n° de partition][#]* | Arme la partition choisie du système d’alarme | Ex. (armer la partition 2) : 12# |
| *[2][ n° de partition][#]* | Désarme la partition choisie du système d’alarme | Ex. (désarmer la partition 2) : 22# |
| *[3][n° de sortie][#][stay no]* | Commande la sortie OUT choisie | Commande une sortie OUT donnée. / État : / *[0]* : sortie désactivée ; / *[1]* : sortie activée ; / *[2]* : désactivée pendant la durée de l’impulsion ; / *[3]* : activée pendant la durée de l’impulsion ; / (la durée de l’impulsion se règle avec le logiciel TrikdisConfig, dans la fenêtre « PGM ») / Ex. (mettre la sortie 1OUT à l’état « activé ») : 31#1 / Ex. (mettre la sortie 2OUT à l’état « activé » pendant la **Pulse time** définie dans le tableau « PGM » de TrikdisConfig) : 32#3 |
| *[4][#][n° d’enregistrement][#]* | Lance l’enregistrement du fichier sonore choisi | Ex. (lancer l’enregistrement vocal 1) : 4#1# |
| *[5]* | Écoute (1-5) l’enregistrement vocal qui vient d’être fait | Ex. : ***5*** |
| *[6]* | Enregistre l’enregistrement vocal | Ex. : ***6*** |

Un signal sonore accompagne le début et la fin de l’enregistrement du fichier audio. Durée d’enregistrement du fichier audio : 15 s. Un signal sonore accompagne la fin de la lecture audio. L’enregistrement est terminé lorsque vous entendez un bip. Les autres actions ne sont possibles qu’à l’audition du bip.

## Paramétrage <span id="5-setting-parameters-using-trikdisconfig-software"></span>

La plupart des paramètres décrits ci-dessous peuvent être modifiés dans l’application Protegus ou dans TrikdisConfig. Le rôle de chaque paramètre n’est décrit qu’une fois ; lorsqu’une section propose un sélecteur Protegus app | TrikdisConfig, elle donne les étapes pour les deux outils, avec les noms de l’application lorsqu’ils diffèrent. Les paramètres et les actions disponibles dans un seul outil sont signalés ; seul TrikdisConfig permet de rétablir les paramètres d’usine, de mettre à jour le firmware, de régler la transmission par SMS et par appel aux utilisateurs pour les zones, les sorties PGM et les événements, de modifier les textes SMS des événements et de régler le ping SMS.

=== "Protegus app"

    **Avant de configurer dans l’application.** La centrale doit être en ligne et ajoutée à un compte Protegus2 (voir [Association de la « FLEXi » SP3 au compte Protegus2 d’un utilisateur](#41-association-de-la-flexi-sp3-au-compte-protegus2-dun-utilisateur)), et son firmware doit être en version 1.12 ou supérieure : avec un firmware plus ancien, l’application indique que la version n’est pas prise en charge et n’affiche pas de bouton **Lire** (Read). Une centrale qui n’est pas encore en ligne se configure d’abord par USB dans TrikdisConfig. Lorsqu’une centrale est ajoutée dans l’application du téléphone et que l’application ne la trouve pas en ligne, elle propose de configurer le Wi-Fi de la centrale depuis le téléphone, uniquement pour les révisions commençant par 1, 2, 3E ou 52. Les listes de révisions de l’application n’incluent pas encore les cartes SP3_8xx (version SP3_8…, par exemple SP3_8E74), qui remplacent les SP3_1xx. Pour ces cartes, elle masque le groupe **SIM** et **Paramètres du réseau WiFi** (WiFi network parameters), et ne propose pas la configuration du Wi-Fi depuis le téléphone ; réglez donc ces paramètres dans TrikdisConfig.

    1. Ouvrez le système dans l’application Protegus et allez à **Paramètres → Paramètres avancés** (Settings → Advanced settings). La première fois, l’application avertit que de mauvais paramètres peuvent empêcher le système de fonctionner ; confirmez pour continuer.
    2. Touchez **Lire** (Read) pour charger les paramètres de la centrale. Si la centrale n’utilise pas le code administrateur par défaut, l’application demande le code d’accès.
    3. Modifiez les paramètres, puis revenez à **Paramètres avancés** et touchez **Ecrire** (Write) pour les enregistrer dans la centrale.

    Le haut de chaque écran indique la centrale connectée : **Identifiant unique** (Unique ID), la version (**SP3_1E74** : révision 1E74), **Série** (Serial), **Démarrer** (Boot) et **Firmware**.

    ![Protegus app, Paramètres avancés de la FLEXi SP3 : fiche de l’appareil avec Unique ID, SP3_1E74, numéro de série 000123, boot 1.02 et firmware 1.23 ; boutons Read et Write ; entrées de menu System options, Reporting to CMS, Users & Reporting, Modules, Wireless, Zones, PGM, Sensors, System events et Events log.](./protegus-app/sp3-menu-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    1.  Téléchargez le logiciel de configuration TrikdisConfig sur [www.trikdis.com/](http://www.trikdis.com/lt) ([lien direct](https://drive.google.com/uc?export=download&id=1yXhcBs9oGJ6_qNTElp77_pmi1miGmpQV)) et installez-le.

    2.  Raccordez la « FLEXi » SP3 à un ordinateur avec un câble USB Mini-B (cartes SP3_8xx : USB Type-C).

        **Remarque :** si vous raccordez la « FLEXi » SP3 à un ordinateur par câble USB alors qu’elle est sous tension et en fonctionnement, elle cesse d’assurer ses fonctions de centrale et passe en mode de programmation.

    3.  Lancez le logiciel de configuration TrikdisConfig. Le programme reconnaît automatiquement le dispositif raccordé et ouvre automatiquement la fenêtre de configuration de la « FLEXi » SP3.

    4.  Cliquez sur **Read [F4]** pour afficher les paramètres actuels de la « FLEXi » SP3. Si une fenêtre contextuelle apparaît, saisissez le code *administrateur* ou *installateur*.

    5.  Modifiez les paramètres, puis cliquez sur **Write [F5]** pour les enregistrer dans la « FLEXi » SP3.

### Description de la barre d’état de TrikdisConfig

Lorsque la « FLEXi » SP3 est raccordée, TrikdisConfig affiche dans la barre d’état des informations sur le dispositif raccordé.

<img alt="Barre d'état de TrikdisConfig avec le champ IMEI/Unique ID, Status : reading done, les champs du dispositif et du numéro de série, BL : 1.02, FW : 1.23, State : USB et Role : Administrator." src="./image52.webp" style="width:7.086614173228346in;height:0.5905511811023622in" />

| **Nom** | **Description** |
|----|----|
| IMEI/Unique ID | Numéro IMEI du dispositif |
| Status | État de fonctionnement |
| Device | Type de dispositif (doit afficher SP3_xxxx) |
| SN | Numéro de série du dispositif |
| BL | Version du bootloader |
| FW | Version du firmware du dispositif |
| HW | Version matérielle du dispositif |
| State | Type de connexion avec le programme (USB ou à distance) |
| Role | Niveau d’accès (affiché après la saisie d’un code d’accès) |

Lorsque vous cliquez sur le bouton **Read [F4]**, le programme lit et affiche les paramètres actuellement enregistrés dans la « FLEXi » SP3. Avec TrikdisConfig, modifiez les paramètres souhaités selon les descriptions des fenêtres du programme données ci-dessous.

### Fenêtre System options <span id="52-system-options-window"></span>

**Paramètres système généraux** (System general)

=== "Protegus app"

    Ouvrez **Options système → Paramètres système généraux** (System options → System general).

    <span class="trik-mob-pair">
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Protegus app, System options, System general, haut de l'écran : fiche de l'appareil ; groupe General avec Account No. 0001, System name SP3 security77, Test period 1 day(s) 0 h, Start test at 13:30, Clear events after reset activé, Text language Cyrillic alphabet, Suspend event reporting 10 same events per 10 s, Restore event reporting after 1 min, EOL type 2k2+2k2+4k7, Communication path test 1 day(s), LED out for 2Wire fire sensor désactivé, AC failure delay 300 s." src="./protegus-app/sp3-systemoptions-general-1-phone.webp" /><span class="trik-mob-pair__caption">Général</span></span>
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Protegus app, System general, bas de l'écran : groupe SIM avec Preferred carrier vide, SIM card PIN 1234, APN internet, Login, Password et Locked ICCID vides ; groupe Time settings avec les boutons Read time et Set time, Module time N/A, Time zone +2 h 0 min, Update time through GSM modem, Daylight saving time activé." src="./protegus-app/sp3-systemoptions-general-2-phone.webp" /><span class="trik-mob-pair__caption">SIM, Paramètres d’horloge</span></span>
    </span>


    Le **Nom du compte** (System name) accepte jusqu’à 19 caractères dans l’application, et le **Temps de latence après panne AC** (AC failure delay) se trouve dans le groupe Général. Touchez **Régler l’heure** (Set time) pour envoyer immédiatement à la centrale l’heure actuelle du téléphone. Le groupe **SIM** apparaît pour les révisions commençant par 1, 2, 52, 4 ou 6, mais pas 10 ni 20 ; **Opérateur préféré** (Preferred carrier) nécessite un firmware 1.21 ou supérieur. **Partitions en test SMS** (Areas in test SMS) et **Appeler** (Call) ne figurent pas dans l’application.

=== "TrikdisConfig"

    **Onglet « System general »**
    {: .trik-tab-title }

    <img alt="Fenêtre System Options de TrikdisConfig, onglet System general. Les groupes General, SIM et Time settings affichent notamment les champs Object ID, APN réglé sur internet, EOL Type réglé sur 2k2+2k2+4k7, fuseau horaire réglé sur +2 et Power failure delay réglé sur 300 secondes." src="./image53.webp" style="width:7.086614173228346in;height:4.062992125984252in" />

**Groupe de paramètres « General »**

- Si les événements doivent être transmis au CTS, saisissez le <span class="trik-term"><span class="trik-term-app"><strong>N° de compte</strong> (Account No.)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Object ID</strong><span class="trik-term-note">)</span></span></span> (nombre hexadécimal à 4 caractères, 0-9, A-F. **N’utilisez pas FFFE ni FFFF.**) fourni par le CTS.

- <span class="trik-term"><span class="trik-term-app"><strong>Nom du compte</strong> (System name)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Object name</strong><span class="trik-term-note">)</span></span></span> : sera inclus dans les événements envoyés par SMS (jusqu’à 20 caractères dans TrikdisConfig, 19 dans l’application ; lettres et chiffres autorisés).

- **Période de test** (Test period) : les événements de test périodique sont envoyés à chaque période définie, sauf si **Commencer le test à** (Start test at) est défini.

- **Commencer le test à** (Start test at) : heure de la journée à laquelle les événements de test sont envoyés.

- **Partitions en test SMS** (Areas in test SMS) : les modes de protection actuels des partitions indiquées sont inclus dans l’événement de test périodique. *Uniquement dans TrikdisConfig.*

- **Supprimer les événements après la réinitialisation** (Clear Events after reset) : s’il est activé, tous les événements non envoyés en mémoire tampon sont supprimés lors de la réinitialisation de la centrale.

- **Langue du texte** (Text language) : les caractères spécifiques de la langue choisie sont utilisés dans les SMS.

- <span class="trik-term"><span class="trik-term-app"><strong>Suspendre les rapports d’événements</strong> (Suspend event reporting)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Suspend event reporting when ...</strong><span class="trik-term-note">)</span></span></span> : la transmission d’un événement s’arrête lorsque ce même événement se produit le nombre de fois défini dans le nombre de secondes défini.

- <span class="trik-term"><span class="trik-term-app"><strong>Reprendre les rapports d’événements</strong> (Restore event reporting)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Restore event reporting after</strong><span class="trik-term-note">)</span></span></span> : définit le délai au bout duquel la suspension de la transmission des événements est annulée. Ce délai peut aller de 0 à 999 minutes.

- **Appeler** (Call) : lorsqu’un événement se produit, la « FLEXi » SP3 appelle le ou les utilisateurs autant de fois que défini. Si l’appel est rejeté ou décroché, la « FLEXi » SP3 cesse d’appeler. Un appel dure 20 secondes. *Uniquement dans TrikdisConfig.*

- **Type d’EOL** (EOL Type) : indiquez les valeurs des résistances raccordées aux détecteurs (EOL – End Of Line, résistance de fin de ligne. RT + R1 + R2. Résistance RT : autoprotection ; résistance R1 : détecteur n° 1 ; résistance R2 : détecteur n° 2). Les choix sont 2k2+2k2+4k7, 1k+1k+2k2, 5k6+5k6+3k3, 5k6+3k3+5k6, 3k3+6k8+3k3 et 2k2+4k7+8k2, et à partir du firmware 1.19 également 4k7+4k7+2k2.

- **Test du chemin de communication** (Communication path test) : indiquez l’intervalle au bout duquel la centrale vérifie les canaux de communication de secours en envoyant des messages au CTS. Après l’envoi des messages sur les canaux de secours, la centrale revient au canal de communication principal.

- **Sortie LED pour détecteur d’incendie 2Wire** (LED out for 2Wire fire sensor) : activez-la lorsque le détecteur d’incendie à deux fils est raccordé à la sortie LED.

**Groupe de paramètres « SIM »**

- Saisissez le **PIN de la carte SIM** (SIM card PIN). Si le code PIN est désactivé pour cette carte SIM, ne modifiez pas le code par défaut.

  - **APN** : nom du point d’accès Internet mobile de l’opérateur du réseau. Vous devez saisir l’APN si des événements doivent être envoyés au cloud Protegus ou au CTS par Internet mobile.
- Si l’opérateur du réseau GPRS l’exige, saisissez le nom d’utilisateur et le mot de passe de l’APN dans les champs **Identifiant** (Login) et **Mot de passe** (Password).

- **ICCID verrouillé** (Locked ICCID) : saisissez le numéro ICCID de la carte SIM si vous voulez que la centrale ne fonctionne qu’avec cette carte SIM.

- <span class="trik-term"><span class="trik-term-app"><strong>Opérateur préféré</strong> (Preferred carrier)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Preferred operator</strong><span class="trik-term-note">)</span></span></span> : après la saisie du code de l’opérateur de réseau mobile, le transmetteur se connecte uniquement au réseau de l’opérateur choisi. Le code de l’opérateur mobile se compose des codes MCC et MNC. Firmware 1.21 ou supérieur.

**Groupe de paramètres « Time settings »**

Vous pouvez régler l’heure avec le bouton <span class="trik-term"><span class="trik-term-app"><strong>Régler l’heure</strong> (Set time)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Set PC time</strong><span class="trik-term-note">)</span></span></span>. Si **Disabled** est choisi dans <span class="trik-term"><span class="trik-term-app"><strong>Actualiser l’heure</strong> (Update time through)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Time synchronization</strong><span class="trik-term-note">)</span></span></span>, la centrale conserve l’heure réglée avec ce bouton : celle de l’ordinateur dans TrikdisConfig, celle du téléphone dans l’application. Si un modem ou un serveur est choisi dans <span class="trik-term"><span class="trik-term-app"><strong>Actualiser l’heure</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Time synchronization</strong><span class="trik-term-note">)</span></span></span>, la centrale synchronise son heure sur ce modem ou ce serveur.

- <span class="trik-term"><span class="trik-term-app"><strong>Fuseau horaire</strong> (Time zone)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Time zone (Hours)</strong><span class="trik-term-note">)</span></span></span> : indiquez le fuseau horaire de votre pays. Par exemple, si la centrale est installée en Lituanie, saisissez **+2**.

- <span class="trik-term"><span class="trik-term-app"><strong>Actualiser l’heure</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Time set</strong><span class="trik-term-note">)</span></span></span> : indiquez le serveur sur lequel synchroniser l’horloge interne de la ***« FLEXi » SP3**.* La synchronisation a lieu après la mise sous tension de la centrale.

- **Passage à l’heure d’été** (Daylight saving time) : s’il est activé, l’horloge interne de la centrale passe automatiquement à l’heure d’été ou d’hiver.

- <span class="trik-term"><span class="trik-term-app"><strong>Temps de latence après panne AC</strong> (AC failure delay)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Power failure delay</strong><span class="trik-term-note">)</span></span></span> : en cas de défaut de l’alimentation principale, une notification de défaut d’alimentation est envoyée après le délai défini. Lorsque la tension d’alimentation est rétablie, une notification de rétablissement de la tension d’alimentation est envoyée après le délai défini.

**Partitions** (Areas)

=== "Protegus app"

    Ouvrez **Options système → Partitions** (System options → Areas), puis touchez une partition.

    ![Protegus app, System options, Areas : Areas enabled 8, et la liste Area 1 à Area 8.](./protegus-app/sp3-systemoptions-areas-phone.webp){ .trik-mob-img }

    ![Protegus app, écran d’une partition : Area name Area 1, Entry delay 10, Exit delay 45, Bell time 300, Squawk désactivé, Re-ARM désactivé, Force-ARM désactivé, Keyswitch mode Level, Tamper action Always audible.](./protegus-app/sp3-systemoptions-area-phone.webp){ .trik-mob-img }


    Sur les révisions commençant par 4 ou 6, avec un firmware 1.15 ou supérieur, l’application affiche aussi **Activer après** (Arm after), un délai en minutes : le système s’arme de lui-même ce nombre de minutes après avoir été désarmé (avec 2, deux minutes plus tard). 0 signifie qu’il ne s’arme jamais de lui-même.

=== "TrikdisConfig"

    **Onglet « Partitions »**
    {: .trik-tab-title }

    <img alt="Fenêtre System Options de TrikdisConfig, onglet Partitions, avec Partitions enabled réglé sur 8. Le tableau liste les partitions 1 à 8 avec les paramètres Entry, Exit, Bell, Squawk, Re-ARM, Force-ARM, Keyswitch et Tamper." src="./image54.webp" style="width:7.086614173228346in;height:2.8070866141732282in" />

- <span class="trik-term"><span class="trik-term-app"><strong>Partitions activées</strong> (Areas enabled)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Partitions enabled</strong><span class="trik-term-note">)</span></span></span> : saisissez le nombre de parties indépendantes en lesquelles le système d’alarme sera divisé.

- <span class="trik-term"><span class="trik-term-app"><strong>Nom de la partition</strong> (Area name)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Partition name</strong><span class="trik-term-note">)</span></span></span> : saisissez le nom de la partition.

- <span class="trik-term"><span class="trik-term-app"><strong>Temporisation d’entrée</strong> (Entry delay)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Entry</strong><span class="trik-term-note">)</span></span></span> : temps dont dispose l’utilisateur pour entrer par une zone *Delay*, gagner un clavier et désarmer le système d’alarme. Ce temps peut aller de 0 à 999 secondes.

- <span class="trik-term"><span class="trik-term-app"><strong>Temporisation de sortie</strong> (Exit delay)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Exit</strong><span class="trik-term-note">)</span></span></span> : temps dont dispose l’utilisateur pour quitter les locaux par une zone *Delay* après avoir saisi le code d’armement du système d’alarme sur un clavier. Ce temps peut aller de 0 à 999 secondes. Si le système d’alarme est armé à distance, par exemple avec l’application mobile Protegus2, le système ne décompte pas la <span class="trik-term"><span class="trik-term-app"><strong>Temporisation de sortie</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Exit</strong><span class="trik-term-note">)</span></span></span> et s’arme immédiatement.

- <span class="trik-term"><span class="trik-term-app"><strong>Durée de la sirène</strong> (Bell time)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Bell</strong><span class="trik-term-note">)</span></span></span> : durée de fonctionnement de la sirène une fois l’alarme déclenchée. Cette durée peut aller de 0 à 999 secondes.

- **Bip de confirmation** (Squawk) : la sirène émet un bref signal sonore à l’armement de l’alarme et deux à son désarmement.

- **Réarmement** (Re-ARM) : activez-le si vous voulez que le système réarme automatiquement le système d’alarme après un désarmement à distance, lorsque la zone *Delay* n’a pas été violée pendant la temporisation d’entrée définie.

- **Force-ARM** : permet de passer le système en mode de protection (ARM) même si des zones *Stay* sont violées, tant que la zone *Entry* n’est pas violée.

- <span class="trik-term"><span class="trik-term-app"><strong>Mode interrupteur à clé</strong> (Keyswitch mode)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Keyswitch</strong><span class="trik-term-note">)</span></span></span> : choisissez de quelle manière, *Pulse* ou *Level*, une zone Keyswitch doit être déclenchée pour que le système active ou désactive la protection des locaux.

- <span class="trik-term"><span class="trik-term-app"><strong>Action en cas d’autoprotection</strong> (Tamper action)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Tamper</strong><span class="trik-term-note">)</span></span></span> : choisissez le type de réaction (Silent, Audible when armed, Always Audible) lorsque le système détecte une autoprotection d’un détecteur. « Silent » : les destinataires reçoivent les événements, mais la sirène ne se déclenche pas ; « Audible when armed » : les destinataires reçoivent les événements, mais la sirène ne se déclenche que si l’autoprotection survient lorsque le système est armé ; « Always audible » : les destinataires reçoivent les événements et la sirène se déclenche même lorsque le système d’alarme est désarmé.

**Planificateurs** (Schedulers)

=== "Protegus app"

    Ouvrez **Options système → Planificateurs** (System options → Schedulers). Touchez l’heure d’un planificateur pour la modifier, et sa flèche pour ouvrir la partition, l’action, les paramètres de jours fériés et les boutons des jours.

    ![Protegus app, System options, Schedulers, premières lignes de la liste : 22:00, activé, du lundi au vendredi, Arm ; 07:00, activé, du lundi au vendredi, Disarm ; puis des lignes à 00:00, désactivé, Disarm.](./protegus-app/sp3-systemoptions-schedulers-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    **Onglet « Scheduler »**
    {: .trik-tab-title }

    <img alt="Fenêtre System Options de TrikdisConfig, onglet Scheduler. Le tableau de planification comporte les colonnes Enable, Partition, Time, Not Armed, Action, les jours de la semaine, Holiday et Holiday group ; les lignes visibles montrent la partition 1, 00:00, Disarm, Holiday Disabled et le groupe Any." src="./image55.webp" style="width:7.086614173228346in;height:1.921259842519685in" />

Ce tableau permet de définir des scénarios d’armement et de désarmement automatiques du système d’alarme, en choisissant différents jours de la semaine et en tenant compte des jours fériés.

- **Activer** (Enable) : active la planification des armements et désarmements automatiques du système.

- <span class="trik-term"><span class="trik-term-app"><strong>Partition</strong> (Area)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Partition</strong><span class="trik-term-note">)</span></span></span> : la partition concernée par la planification.

- **Heure** (Time) : réglez l’heure à laquelle l’action doit être exécutée.

- <span class="trik-term"><span class="trik-term-app"><strong>Autorisé seulement quand non-activé</strong> (Enabled only when not armed)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Not Armed</strong><span class="trik-term-note">)</span></span></span> : l’action planifiée n’est exécutée que si la centrale n’est pas armée en mode AWAY (armement total). Firmware 1.15 ou supérieur.

- **Action** : définissez le mode de protection (Disarm/Arm/Sleep/Stay) sur lequel le système passe automatiquement à l’heure indiquée.

- **Monday, ... Sunday** : les jours de la semaine pour lesquels le mode de protection et l’heure définis sont valables.

- **Vacances** (Holiday) : définissez le comportement de la planification pendant les jours fériés (Disabled/Ignore on holidays/Additional when holidays/Only holidays). Disabled : aucun jour férié. Ignore on holidays : la planification n’est pas exécutée pendant les jours fériés. Additional when holidays : une action supplémentaire est exécutée pendant les jours fériés. Only holidays : la planification n’est exécutée que pendant les jours fériés.

- **Groupe de jours fériés** (Holiday group) : indiquez un groupe de jours fériés (Any/1/2/3/4) que la planification considère comme des jours fériés. Si « Any » est choisi, la planification fonctionne en mode jours fériés pendant tout jour férié actif.

**Jours fériés** (Holidays)

=== "Protegus app"

    Ouvrez **Options système → Jours fériés** (System options → Holidays). Touchez une date pour la modifier, et la flèche pour ouvrir la ligne et choisir le **Groupe** (Group) de 1 à 4.

    ![Protegus app, System options, Holidays, premières lignes de la liste : 26-12-24 à 26-12-26, activé, Group : 1 ; puis des lignes 00-01-01 à 00-01-01, activé, Group : none.](./protegus-app/sp3-systemoptions-holidays-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    **Onglet « Holidays »**
    {: .trik-tab-title }

    <img alt="Fenêtre System Options de TrikdisConfig, onglet Holidays. Les lignes de jours fériés visibles sont activées, ont des dates de début et de fin identiques au 01.01.2000, et des cases décochées pour les groupes 1 à 4." src="./image56.webp" style="width:7.086614173228346in;height:1.9291338582677164in" />

- **Activer** (Enable) : active le jour férié.

- **Date de début** (Start date) : réglez la date de début du jour férié.

- **Date d’arrêt** (Stop date) : réglez la date de fin du jour férié. Si le jour férié ne dure qu’un jour, cette date doit être identique à la **Date de début**.

- <span class="trik-term"><span class="trik-term-app"><strong>Groupe</strong> (Group)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Group 1, Group 2, Group 3, Group 4</strong><span class="trik-term-note">)</span></span></span> : regroupez les jours fériés en groupes.

**Problèmes système** (System troubles)

=== "Protegus app"

    Ouvrez **Options système → Problèmes système** (System options → System troubles).

    ![Protegus app, System options, System troubles : défauts 1 à 13, de AC Fault à Antimasking Fault, chacun avec un interrupteur Restrict ARM, tous désactivés.](./protegus-app/sp3-systemoptions-troubles-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    **Onglet « System troubles »**
    {: .trik-tab-title }

    <img alt="Fenêtre System Options de TrikdisConfig, onglet System troubles. Un tableau liste les défauts, de AC Fault à Antimasking Fault, chacun avec une case Restrict ARM décochée." src="./image57.webp" style="width:7.086614173228346in;height:2.9881889763779528in" />

Si l’armement est restreint pour un défaut, la centrale ne peut pas être armée tant que ce défaut est présent.

**Accès** (Access)

=== "Protegus app"

    Ouvrez **Options système → Accès** (System options → Access).

    ![Protegus app, System options, Access : Administrator code, SMS code et Installer code, codes masqués ; Installer permissions : Can change Account No. activé ; Area settings et les menus Users & Reporting, Modules, Zones, PGM, Reporting to CMS et System events tous Editable.](./protegus-app/sp3-systemoptions-access-phone.webp){ .trik-mob-img }


    **Peut modifier le n° de compte** (Can change Account No.) est un interrupteur ; **Paramètres de partition** (Area settings) et chaque menu sont **Modifiable** (Editable), **Visible** (en lecture seule) ou **Masqué** (Hidden). L’application affiche le **Code administrateur** (Administrator code) et le **Code SMS** (SMS code) uniquement à l’administrateur. L’autorisation **SIM card** de l’installateur ne se règle que dans TrikdisConfig.

=== "TrikdisConfig"

    **Onglet « Access »**
    {: .trik-tab-title }

    <img alt="Fenêtre System Options de TrikdisConfig, onglet Access. Les codes d'accès comprennent Administrator Code 123456, SMS password et Installer Code ; les permissions de l'installateur montrent Object ID et SIM card cochés, avec Area Settings et les menus visibles réglés sur Editable." src="./image58.webp" style="width:7.086614173228346in;height:3.1102362204724407in" />

**Groupe de paramètres « Access codes »**

- **Code administrateur** (Administrator Code) : *(code par défaut : 123456)* donne un accès complet à la configuration (le code doit comporter 6 caractères ; lettres latines et (ou) chiffres).

- <span class="trik-term"><span class="trik-term-app"><strong>Code SMS</strong> (SMS code)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>SMS password</strong><span class="trik-term-note">)</span></span></span> : *(mot de passe par défaut : 123456)* sert à commander le système en toute sécurité par SMS. Par mesure de sécurité, remplacez-le par un mot de passe de 6 caractères que vous seul connaissez.

- **Code installateur** (Installer Code) : (*code par défaut : 654321*) donne aux installateurs l’accès à la configuration du système. Par mesure de sécurité, remplacez-le par un code de 6 caractères que vous seul connaissez.

!!! note
    Si le *code administrateur* par défaut (123456) est défini, après un appui sur **Read [F4]**, TrikdisConfig affiche immédiatement les paramètres de fonctionnement actuels du dispositif sans demander le code.

**Groupe de paramètres « Installer permissions »**

- Définit ce que l’installateur peut modifier : <span class="trik-term"><span class="trik-term-app"><strong>Peut modifier le n° de compte</strong> (Can change Account No.)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Object ID</strong><span class="trik-term-note">)</span></span></span>, les paramètres **SIM card** (*uniquement dans TrikdisConfig*), et chaque partition ou menu, qui peut être modifiable, en lecture seule ou masqué.

### Fenêtre Reporting to CMS <span id="53-reporting-to-cms-window"></span>

**Rapports** (Reporting)

=== "Protegus app"

    Ouvrez **Rapports au TLS → Rapports** (Reporting to CMS → Reporting). Activez un canal avec son interrupteur **Activé** (Enabled). Le groupe **Canal de secours** (Backup channel) apparaît lorsque le canal principal est activé, et **Canal parallèle de secours** (Parallel backup channel) lorsque le canal parallèle est activé.

    <span class="trik-mob-pair">
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Protegus app, Reporting to CMS, Reporting, haut de l'écran : fiche de l'appareil ; Primary channel enabled, Communication type TCP/IP, Domain or IP receiver.example.com, Port 55555, Protocol SIA DC-09_2012, SIA DCS activé, Enable encryption activé, Encryption key masquée, Key is HEX désactivé." src="./protegus-app/sp3-reporting-1-phone.webp" /><span class="trik-mob-pair__caption">Canal principal</span></span>
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Protegus app, Reporting, bas de l'écran : Backup channel et Parallel channel, tous deux avec Enabled désactivé, Port 0, Protocol TRK et Encryption key masquée." src="./protegus-app/sp3-reporting-2-phone.webp" /><span class="trik-mob-pair__caption">Canaux de secours et parallèle</span></span>
    </span>


    **Type de communication** (Communication type) propose TCP/IP et UDP/IP ; avec le protocole **TL150**, uniquement UDP/IP. **Protocole** (Protocol) propose TRK, SIA DC-09_2012, SIA DC-09_2007, SIA DC-09_IPcom et, à partir du firmware 1.14, TL150. Avec TRK, la **Clé de chiffrement** (Encryption key) comporte 6 caractères. Avec tout autre protocole, l’application affiche **Activer le chiffrement** (Enable encryption), **Clé de chiffrement** et **Clé au format HEX** (Key is HEX) : lorsque le chiffrement est activé, la clé comporte 16 caractères, ou 32 caractères hexadécimaux lorsque **Clé au format HEX** est activé, et une clé plus courte est complétée par des zéros. Avec un protocole SIA DC-09, l’application affiche aussi **SIA DCS** : lorsqu’il est activé, la centrale envoie des messages SIA au CTS. Cela nécessite un récepteur SIA ou IPcom. La transmission par SMS au CTS et les numéros du **Canal de secours 2** (Backup channel 2) ne se règlent que dans TrikdisConfig.

=== "TrikdisConfig"

    **Onglet « Reporting »**
    {: .trik-tab-title }

    <img alt="Fenêtre Reporting to CMS de TrikdisConfig, onglet Reporting. Pour les canaux principal et de secours, Communication type est réglé sur Disabled ; les canaux parallèle et parallèle de secours affichent TCP/IP. Ces quatre panneaux comportent les champs Domain or IP, Port, Protocol, Phone number et Encryption Key. Les panneaux distincts Backup channel 2 et Parallel backup channel 2 n'affichent que des champs Phone number." src="./image59.webp" style="width:7.086614173228346in;height:3.87007874015748in" />

La centrale envoie les événements au centre de télésurveillance par une connexion IP (données mobiles, Wi-Fi ou Ethernet, selon la révision) ou par SMS (réglage uniquement dans TrikdisConfig).

Les événements peuvent être envoyés par plusieurs canaux de communication. Les canaux de communication principal et parallèle peuvent fonctionner simultanément : la centrale peut ainsi envoyer les événements à deux récepteurs en même temps. Des canaux de secours peuvent être affectés au canal principal comme au canal parallèle ; ils sont utilisés lorsque la connexion par le canal principal ou parallèle est interrompue.

Avec le protocole **TRK**, la communication est chiffrée et protégée par mot de passe, et un récepteur TRIKDIS est nécessaire pour recevoir les événements et les transmettre au logiciel de télésurveillance :

• Pour une connexion par IP : récepteur logiciel IPcom Windows/Linux, récepteur matériel IP/SMS RL14 ou récepteur multicanal RM14.

• Pour recevoir des SMS : récepteur matériel IP/SMS RL14, récepteur multicanal RM14 ou récepteur SMS GM14.

La communication par SMS est particulièrement utile comme canal de secours, car elle fonctionne même en l’absence de connexion Internet mobile. Nous ne recommandons pas le SMS comme canal principal.

**Groupes de paramètres « Primary channel » et « Backup channel »**

- **Type de communication** (Communication type) : choisissez un protocole de communication avec le récepteur (TCP/IP, UDP/IP, ou SMS dans TrikdisConfig).

- **Domaine ou IP** (Domain or IP) : saisissez le nom de domaine ou l’adresse IP du récepteur.

- **Port** : saisissez le numéro de port réseau du récepteur.

- **Protocole** (Protocol) : **TRK** pour le transfert de données avec les récepteurs Trikdis, **SIA DC-09** pour les récepteurs IP capables de recevoir les événements transmis selon les protocoles SIA DC-09.

- **Numéro de téléphone** (Phone number) : (uniquement pour les SMS ; *uniquement dans TrikdisConfig*) saisissez le numéro de téléphone d’un récepteur SMS TRIKDIS. Le numéro de téléphone doit commencer par l’indicatif international du pays (p. ex. 370xxxxxxxx).

- **Clé de chiffrement** (Encryption key) : avec **TRK**, clé à 6 chiffres qui doit correspondre à la clé de chiffrement du récepteur du CTS.

Si des paramètres sont définis pour le canal parallèle, les événements sont envoyés simultanément par les deux canaux. Les deux canaux ne peuvent pas être configurés pour le même récepteur. Lorsque le canal parallèle est activé, les événements peuvent être envoyés simultanément à deux récepteurs (p. ex. des centres de télésurveillance local et centralisé).

**Numéro de transmission par SMS « Backup channel 2 » et « Parallel backup channel 2 »** *Uniquement dans TrikdisConfig.*

Les SMS de secours sont envoyés lorsque les événements ne peuvent pas être transmis par les canaux principal, parallèle et de secours. C’est particulièrement utile, car cela fonctionne même en l’absence de connexion IP sur le réseau de l’opérateur mobile.

Ce canal n’est opérationnel que si le mode IP est défini pour le premier canal et son canal de secours.

Des notifications SMS sont envoyées au récepteur SMS du centre de télésurveillance : 1) immédiatement après le premier démarrage de la centrale ; et 2) si la connexion TCP / IP ou UDP / IP est interrompue sur le premier canal et son canal de secours.

- **Numéro de téléphone** (Phone number) : saisissez le numéro de téléphone du récepteur SMS du CTS TRIKDIS (centre de télésurveillance). Le numéro de téléphone doit commencer par l’indicatif du pays (p. ex. 370xxxxxxxx).

**Paramètres** (Settings)

=== "Protegus app"

    Ouvrez **Rapports au TLS → Paramètres** (Reporting to CMS → Settings).

    <span class="trik-mob-pair">
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Protegus app, Reporting to CMS, Settings, haut de l'écran : fiche de l'appareil ; groupe Settings avec Return to primary after 5 min, IP Ping enabled activé, IP Ping period 60 s, Backup reporting after 3 attempts, DNS1 8.8.8.8, DNS2 1.1.1.1, Account No. in SIA DC-09 0001, SIA DC-09 receiver No. 1, SIA DC-09 line No. 1, Local time in SIA désactivé." src="./protegus-app/sp3-reporting-settings-1-phone.webp" /><span class="trik-mob-pair__caption">Paramètres</span></span>
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Protegus app, Settings, bas de l'écran : Reporting mode avec CMS et Protegus2 ayant chacun Main type WiFi, Backup type SIM, Backup type 2 Disabled ; Radio T16 (RS485) désactivé ; Return to main (both channels) 10 min ; WiFi network parameters avec WiFi SSID name Sample-WiFi, mot de passe, DHCP mode activé, Static IP, Subnet mask et Default gateway 0.0.0.0." src="./protegus-app/sp3-reporting-settings-2-phone.webp" /><span class="trik-mob-pair__caption">Mode de rapport, paramètres du réseau WiFi</span></span>
    </span>


    **Ping IP activé** (IP Ping enabled) active le ping. Dans **Mode de rapport** (Reporting mode), les choix dépendent de la révision de la centrale :

    - 10 et 20 : pas de SIM.
    - 3E et 3L : **LAN (ethernet)** à la place de SIM ; la 3E n’a pas de **LAN (RS485)**, et la 3L n’a pas de Wi-Fi.
    - 4 et 6 : **LAN (ethernet)** à la place du Wi-Fi.

    Le nom et le mot de passe du réseau Wi-Fi se trouvent dans **Paramètres du réseau WiFi** (WiFi network parameters) (révisions commençant par 1, 2, 3E ou 5), avec les paramètres DHCP et IP. Les révisions commençant par 3E, 3L, 4 ou 6 disposent d’un groupe **Paramètres LAN** (LAN parameters) avec les paramètres DHCP et IP du réseau filaire, et d’un interrupteur **Indicateur de problèmes LAN** (LAN trouble indication) dans le groupe **Paramètres**. Lorsqu’il est activé, un voyant de la carte de la centrale signale un défaut LAN. L’événement de défaut LAN est envoyé que l’interrupteur soit activé ou non. La **Période de ping SMS** (SMS Ping period) et les **Paramètres SIM** (SIM parameters) ne figurent pas dans l’application.

=== "TrikdisConfig"

    **Onglet « Settings »**
    {: .trik-tab-title }

    <img alt="Fenêtre Reporting to CMS de TrikdisConfig, onglet Settings. Return to Primary after vaut 5 minutes, IP Ping period est activé à 60 secondes, DHCP mode est coché, et CMS comme Protegus utilisent WiFi en Main type et SIM en Backup type." src="./image60.webp" style="width:7.086614173228346in;height:3.8818897637795278in" />

**Groupe de paramètres « Settings »**

- **Retourner au canal principal après** (Return to primary after) : délai, en minutes, au bout duquel la « FLEXi » SP3 tente de rétablir la connexion par le canal *principal*.

- **Période de Ping IP** (IP Ping period) : période d’envoi des signaux PING de vérification de la connexion IP (données mobiles, Wi-Fi ou Ethernet), en secondes. Pour envoyer ces signaux, activez-les.

- **Période de ping SMS** (SMS Ping period) : période d’envoi des signaux PING de vérification de la connectivité du canal SMS, en minutes. Pour envoyer ces signaux, activez-les. *Uniquement dans TrikdisConfig.*

- **Bascule vers la transmission de secours après** (Backup reporting after) : saisissez le nombre de tentatives d’envoi échouées par le canal *principal* avant de basculer sur le canal *de secours*.

- **DNS1, DNS2** : adresses des serveurs DNS.

- <span class="trik-term"><span class="trik-term-app"><strong>N° de compte dans SIA DC-09</strong> (Account No. in SIA DC-09)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Object ID in SIA DC-09</strong><span class="trik-term-note">)</span></span></span> : numéro de compte utilisé dans les messages SIA DC-09.

- **No. de récepteur SIA DC-09** (SIA DC-09 receiver No.) : indiquez le numéro du récepteur.

- <span class="trik-term"><span class="trik-term-app"><strong>No. de ligne SIA DC-09</strong> (SIA DC-09 line No.)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Line No.</strong><span class="trik-term-note">)</span></span></span> : indiquez le numéro de ligne.

- **Heure locale dans SIA** (Local time in SIA) : s’il est activé, les messages envoyés au CTS (centre de télésurveillance) indiquent l’heure réglée dans le module.

!!! warning "Important"
    Quels que soient les paramètres IP, assurez-vous que les adresses DNS correspondent à celles prises en charge par votre fournisseur d’accès à Internet.

**Groupe de paramètres « Reporting mode »**

Ces paramètres définissent comment la centrale communique avec les canaux du CTS et avec Protegus2. Les types de connexion sont indiqués dans l’ordre. Si la centrale n’arrive pas à se connecter avec la connexion **Type principal** (Main type), elle bascule sur le **Type de secours** (Backup type), et ainsi de suite. Si le type de connexion de secours a réussi à transmettre le message au CTS, le type de connexion **Retourner au canal principal** (Return to main) est tenté après l’intervalle de temps défini.

- **Type principal** (Main type) : sélectionnez un type de connexion (SIM, WiFi, <span class="trik-term"><span class="trik-term-app"><strong>LAN (RS485)</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>LAN(E485)</strong><span class="trik-term-note">)</span></span></span>) avec le récepteur du CTS et Protegus2.

- **Type de secours** (Backup type) : sélectionnez un type de connexion (SIM, WiFi, <span class="trik-term"><span class="trik-term-app"><strong>LAN (RS485)</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>LAN(E485)</strong><span class="trik-term-note">)</span></span></span>) avec le récepteur du CTS et Protegus2.

- **Type de secours 2** (Backup type 2) : sélectionnez un type de connexion (SIM, WiFi, <span class="trik-term"><span class="trik-term-app"><strong>LAN (RS485)</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>LAN(E485)</strong><span class="trik-term-note">)</span></span></span>) avec le récepteur du CTS et Protegus2.

- <span class="trik-term"><span class="trik-term-app"><strong>Radio T16 (RS485)</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Radio T16/SF485</strong><span class="trik-term-note">)</span></span></span> : activez-le lorsque l’émetteur T16 sert à transmettre les informations. L’émetteur T16 fonctionne comme canal de connexion de secours si au moins un des autres modes de connexion (SIM, WiFi, <span class="trik-term"><span class="trik-term-app"><strong>LAN (RS485)</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>LAN(E485)</strong><span class="trik-term-note">)</span></span></span>) est utilisé. S’il n’y a pas d’autre mode de connexion, c’est le mode principal. Le T16 ne peut servir qu’à envoyer les événements au CTS.
- <span class="trik-term"><span class="trik-term-app"><strong>Retourner au canal principal (deux canaux)</strong> (Return to main (both channels))</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Return to main (both channel)</strong><span class="trik-term-note">)</span></span></span> : délai, en minutes, au bout duquel la « FLEXi » SP3 tente de rétablir la connexion par le canal *principal* si elle utilisait un canal de secours.

**Groupe de paramètres « Communicator network settings »**

- **Mode DHCP** (DHCP mode) : mode d’enregistrement sur le réseau Wi-Fi (manuel ou automatique). S’il est activé, la centrale « FLEXi » SP3 lit automatiquement les paramètres réseau (masque de sous-réseau, passerelle) et une adresse IP lui est attribuée automatiquement (mode d’enregistrement automatique).

- **IP statique** (Static IP) : adresse IP statique pour le mode d’enregistrement manuel.

- **Masque de sous-réseau** (Subnet mask) : masque de sous-réseau pour le mode d’enregistrement manuel.

- **Passerelle par défaut** (Default gateway) : passerelle pour le mode d’enregistrement manuel.

- **Nom du SSID WiFi** (WiFi SSID name) : nom du réseau Wi-Fi auquel la centrale « FLEXi » SP3 se connecte.

- **WiFi SSID password** : mot de passe du réseau Wi-Fi.

**Groupe de paramètres « SIM parameters »** *Uniquement dans TrikdisConfig.*

- **Disable indication of the absence of a SIM card** : s’il est activé, la centrale « FLEXi » SP3 n’affiche pas d’indication d’absence de carte SIM. Activez-le lorsque la centrale fonctionne sans carte SIM.

- **Use dial and SMS when the working over internet module** : l’activer permet de commander la centrale par appels téléphoniques et par SMS. S’il est désactivé et qu’un réseau Wi-Fi est disponible, les SMS et les appels téléphoniques ne sont pas utilisés. S’il est désactivé et qu’il n’y a pas de réseau Wi-Fi, la « FLEXi » SP3 peut tout de même être commandée par appels téléphoniques et par SMS. La « FLEXi » SP3 envoie des SMS à l’utilisateur.

- **Disable the use of SIM card mobile data** : l’activer désactive l’utilisation des données mobiles de la carte SIM. Les données ne sont alors envoyées que par Wi-Fi. Si un réseau Wi-Fi est temporairement indisponible, la « FLEXi » SP3 conserve les données en mémoire. Lorsque le réseau Wi-Fi est rétabli, la « FLEXi » SP3 envoie les données par Wi-Fi.

<a id="Users_window"></a>

### Fenêtre Users & Reporting <span id="54-users-reporting-window"></span>

**Utilisateurs** (Users)

=== "Protegus app"

    Ouvrez **Utilisateurs & Rapportage → Utilisateurs** (Users & Reporting → Users), puis touchez un utilisateur. Les utilisateurs 1 à 8 sont marqués **A** dans la liste : ce sont ceux qui reçoivent les événements par SMS et par appel ; ils sont donc les seuls à disposer de **Réacheminer les SMS provenant d’un expéditeur inconnu** (Readdress SMS messages from unknown sender).

    ![Protegus app, Users & Reporting, liste Users : 1A John Smith, 2A Emma Jones, 3A Cleaner, 4A à 8A vides sur fond gris, puis les utilisateurs 9 à 13 vides.](./protegus-app/sp3-users-phone.webp){ .trik-mob-img }

    ![Protegus app, utilisateur John Smith avec un bouton Delete : Name John Smith, Phone number +447700900123, Email john.smith@example.com, Keypad code masqué, Tag code 000000000000, Can control areas 1,2, et Can ARM system, Can DISARM system, Can remotely control PGM, User get response messages from module et Readdress SMS messages from unknown sender tous activés.](./protegus-app/sp3-user-phone.webp){ .trik-mob-img }


    Le **Nom** (Name) accepte jusqu’à 18 caractères et le **Code du badge** (Tag code) jusqu’à 12 caractères hexadécimaux. Le **Code du clavier** (Keypad code) comporte 4 chiffres ; avec un firmware 1.24 ou supérieur et **Code utilisateur à 6 chiffres** (6-digit user code) activé dans **Modules → Claviers** (Modules → Keypads), il en comporte 6. Si l’e-mail est déjà utilisé par un autre utilisateur, l’application l’indique. **Supprimer** (Delete) efface le nom, le numéro de téléphone, l’e-mail, le code du clavier, le code du badge et les partitions de l’utilisateur, et désactive **Peut ACTIVER le système**, **Peut DESACTIVER le système** et **Peut contrôler le PGM à distance**. **L’utilisateur obtient des messages de réponse du module** et **Réacheminer les SMS provenant d’un expéditeur inconnu** conservent leurs valeurs : vérifiez-les lorsque vous réutilisez l’emplacement.

=== "TrikdisConfig"

    **Onglet « Users »**
    {: .trik-tab-title }

    <img alt="Fenêtre Users & Reporting de TrikdisConfig, onglet Users. Le tableau Users & Reporting to User comporte les champs Name, Tel number, Email, Code, Tag code et Areas, suivis de cases à cocher d'options de transmission." src="./image61.webp" style="width:7.086614173228346in;height:1.7401574803149606in" />

**Groupe de paramètres « Users & Reporting to User »**

- **Nom** (Name) : nom de l’utilisateur. Ces noms sont utilisés dans les SMS d’événements.

- <span class="trik-term"><span class="trik-term-app"><strong>Numéro de téléphone</strong> (Phone number)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Tel number</strong><span class="trik-term-note">)</span></span></span> : numéro de téléphone de l’utilisateur, qui sert à commander le système d’alarme à distance et auquel sont envoyés les SMS. Les numéros doivent commencer par l’indicatif international du pays. Les 8 premiers numéros de téléphone reçoivent les événements par SMS et par appel téléphonique.

- **E-mail** (Email) : saisissez l’e-mail de l’utilisateur afin de l’inviter sur Protegus2 pour commander le système.

- <span class="trik-term"><span class="trik-term-app"><strong>Code du clavier</strong> (Keypad code)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Code</strong><span class="trik-term-note">)</span></span></span> : code d’armement et de désarmement du système d’alarme attribué à l’utilisateur.

- **Code du badge** (Tag code) : saisissez le numéro d’identification d’une carte RFID, d’un badge RFID ou d’une clé électronique iButton.

- <span class="trik-term"><span class="trik-term-app"><strong>Peut contrôler les partitions</strong> (Can control areas)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Areas</strong><span class="trik-term-note">)</span></span></span> : les partitions que cet utilisateur peut commander.

- <span class="trik-term"><span class="trik-term-app"><strong>Peut ACTIVER le système</strong> (Can ARM system)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>A</strong><span class="trik-term-note">)</span></span></span> : autorise l’utilisateur à armer l’alarme.

- <span class="trik-term"><span class="trik-term-app"><strong>Peut DESACTIVER le système</strong> (Can DISARM system)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>D</strong><span class="trik-term-note">)</span></span></span> : autorise l’utilisateur à désarmer l’alarme.

- <span class="trik-term"><span class="trik-term-app"><strong>Peut contrôler le PGM à distance</strong> (Can remotely control PGM)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>PGM</strong><span class="trik-term-note">)</span></span></span> : s’il est activé, l’utilisateur peut appeler la « FLEXi » SP3 et activer ou désactiver les sorties OUT souhaitées par tonalités DTMF.

- <span class="trik-term"><span class="trik-term-app"><strong>L’utilisateur obtient des messages de réponse du module</strong> (User get response messages from module)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>ACK</strong><span class="trik-term-note">)</span></span></span> : s’il est activé, la « FLEXi » SP3 envoie à l’utilisateur des SMS avec le **SMS answer text** pour confirmer l’exécution des commandes reçues.

- <span class="trik-term"><span class="trik-term-app"><strong>Réacheminer les SMS provenant d’un expéditeur inconnu</strong> (Readdress SMS messages from unknown sender)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>FWD</strong><span class="trik-term-note">)</span></span></span> : s’il est activé, les SMS reçus d’expéditeurs qui ne sont pas utilisateurs du système (p. ex. solde de la carte SIM, messages promotionnels aléatoires, etc.) sont transmis à l’utilisateur.

#### Association des badges RFID (cartes)

=== "Protegus app"

    Saisissez le numéro d’identification du badge RFID (carte) dans le **Code du badge** (Tag code) de l’utilisateur (**Utilisateurs & Rapportage → Utilisateurs**, puis l’utilisateur), puis touchez **Paramètres avancés → Ecrire** (Advanced settings → Write).

=== "TrikdisConfig"

    Vous pouvez ajouter des badges RFID (cartes) en saisissant leurs numéros d’identification dans le champ Tag code de *TrikdisConfig*. Cliquez sur le bouton Write [F5] pour écrire la liste des badges RFID (cartes) dans la centrale.


--8<-- "fr/faq/index.md:sp3-wiegand-reader-door-output"

<img alt="Carte RFID dont le numéro d'identification imprimé est entouré en rouge près du bord inférieur." src="./image62.webp" style="width:2.3833377077865268in;height:1.5166699475065617in" />

#### Association des clés électroniques (iButton)

Association de clés électroniques avec le lecteur TM17.

1.  Si la liste **Tag code** est vide, la première clé ajoutée doit être écrite à la première ligne de la liste et devient la **Master key** (clé maître).

2.  Pour activer le mode d’association des clés à contact, maintenez la **Master key** contre l'« œil » du lecteur de clés pendant au moins 10 secondes. Lorsque le mode d’association est activé, le voyant *State* du lecteur de clés TM17 se met à clignoter en vert.

3.  Pour associer les clés des utilisateurs, présentez-les une par une devant l'« œil » du lecteur de clés. 3 signaux sonores du lecteur indiquent que la clé est associée au système.

4.  Lorsque vous avez fini d’associer les clés électroniques (*iButton*) des utilisateurs, présentez à nouveau la **Master key** devant le lecteur de clés pour désactiver le mode d’association. Lorsque le mode d’association est désactivé, le voyant *State* du lecteur de clés TM17 cesse de clignoter.

5.  Pour supprimer toutes les clés (y compris la clé maître), maintenez la **Master key** contre le lecteur pendant au moins 20 secondes.

Association de clés électroniques avec le lecteur CZ-Dallas.

1.  Si la liste **Tag code** est vide, la première clé ajoutée doit être écrite à la première ligne de la liste et devient la **Master key** (clé maître).

2.  Pour activer le mode d’association des clés à contact, maintenez la **Master key** contre l'« œil » du lecteur de clés pendant au moins 10 secondes.

3.  Pour associer les clés des utilisateurs, présentez-les une par une devant l'« œil » du lecteur de clés.

4.  Lorsque vous avez fini d’associer les clés électroniques (*iButton*) des utilisateurs, présentez à nouveau la **Master key** devant le lecteur de clés pour désactiver le mode d’association.

5.  Pour supprimer toutes les clés (y compris la clé maître), maintenez la **Master key** contre le lecteur pendant au moins 20 secondes.

!!! warning "Important"
    La clé maître sert à associer d’autres clés électroniques. Si vous utilisez la clé maître pour les commandes d’armement et de désarmement, leur exécution est retardée.

**Protegus2**

=== "Protegus app"

    Ouvrez **Utilisateurs & Rapportage → Protegus2** (Users & Reporting → Protegus2).

    ![Protegus app, Users & Reporting, Protegus2 : Enable Protegus2 cloud service activé, Enable parallel reporting activé, Protegus2 cloud access code masqué.](./protegus-app/sp3-users-cloud-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    **Onglet « Protegus »**
    {: .trik-tab-title }

    <img alt="Fenêtre Users & Reporting de TrikdisConfig, onglet Protegus. Dans Cloud application, Enable cloud service et Parallel reporting sont cochés, et Cloud Access Code vaut 123456." src="./image63.webp" style="width:7.086614173228346in;height:1.7401574803149606in" />

**Groupe de paramètres « Cloud application »**

- <span class="trik-term"><span class="trik-term-app"><strong>Activer le service cloud Protegus2</strong> (Enable Protegus2 cloud service)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Enable cloud service</strong><span class="trik-term-note">)</span></span></span> : active le service cloud Protegus ; la « FLEXi » SP3 peut alors échanger des données avec l’application Protegus2 et il devient possible de configurer la centrale à distance avec TrikdisConfig.

- <span class="trik-term"><span class="trik-term-app"><strong>Activer les rapports en parallèle</strong> (Enable parallel reporting)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Parallel reporting</strong><span class="trik-term-note">)</span></span></span> : s’il est activé, les messages sont envoyés simultanément par le canal principal (vers le CTS) et vers Protegus2.

- <span class="trik-term"><span class="trik-term-app"><strong>Code d’accès cloud Protegus2</strong> (Protegus2 cloud access code)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Cloud access code</strong><span class="trik-term-note">)</span></span></span> : code à 6 chiffres pour la connexion à Protegus2 (par défaut : 123456).

**Messages SMS de réponse** (SMS answer texts)

=== "Protegus app"

    Ouvrez **Utilisateurs & Rapportage → Messages SMS de réponse** (Users & Reporting → SMS answer texts), puis touchez une réponse pour modifier son texte.

    ![Protegus app, Users & Reporting, SMS answer texts : Command done, Wrong password, Wrong command et Wrong data, chacun avec le même texte.](./protegus-app/sp3-users-sms-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    **Onglet « SMS answer texts »**
    {: .trik-tab-title }

    <img alt="Fenêtre Users & Reporting de TrikdisConfig, onglet SMS answer texts. Le tableau associe des types de réponse à un texte SMS modifiable, notamment Command done, Wrong password, Wrong data, Wrong command, Zone alarm, Zone restore, Output ON et Output OFF." src="./image64.webp" style="width:7.086614173228346in;height:2.645669291338583in" />

    Modifiez les textes dans la colonne **SMS text**.

**Groupe de paramètres « SMS answer texts »**

- Les textes des réponses aux commandes envoyées par SMS peuvent être modifiés. L’application propose les quatre premières réponses : **Commande exécutée** (Command done), **Mot de passe incorrect** (Wrong password), **Données incorrectes** (Wrong data) et **Commande incorrecte** (Wrong command) ; **Zone alarm**, **Zone restore**, **Output ON** et **Output OFF** ne se règlent que dans TrikdisConfig.

### Fenêtre Modules <span id="55-modules-window"></span>

**Claviers** (Keypads)

=== "Protegus app"

    Ouvrez **Modules → Claviers** (Modules → Keypads). Le groupe **Paramètres du clavier** (Keypad settings) se trouve en haut ; la liste **Claviers** (Keypads) en dessous indique chaque clavier trouvé par la centrale, avec son type et son numéro de série. Touchez un clavier pour choisir les partitions qu’il commande, ou **Supprimer** (Delete) pour le retirer.

    <span class="trik-mob-pair">
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Protegus app, Modules, Keypads, haut de l'écran : fiche de l'appareil ; Keypad settings avec Keypad type Paradox/Protegus, Additional Wiegand on 1IO/2IO désactivé, Duress code type 0 instead of first digit, Quick ARM activé, Incorrect codes until lockout 3 attempts, Lockout timer 1 min, Panic, Medical et Fire alarm type Silent, Low voltage reader (1IO/2IO) désactivé et grisé, Use fingerprint, Do not change charset et Custom entry beep désactivés." src="./protegus-app/sp3-keypads-1-phone.webp" /><span class="trik-mob-pair__caption">Paramètres du clavier</span></span>
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Protegus app, Keypads, bas de l'écran : liste Keypads avec Keypad FLEXi LCD Button 52001A3C et sept emplacements vides 00000000." src="./protegus-app/sp3-keypads-2-phone.webp" /><span class="trik-mob-pair__caption">Liste des claviers</span></span>
    </span>

    ![Protegus app, Keypad FLEXi LCD Button avec un bouton Delete : Serial 52001A3C, Area 1 et Area 2 activées, Areas 3 à 8 désactivées, et un bouton Ok.](./protegus-app/sp3-keypad-phone.webp){ .trik-mob-img }


    Dans l’application, les types de clavier sont **Désactivé** (Disabled), **Paradox/Protegus**, **Lecteur Wiegand** (Wiegand reader) et **Crow CR Icon/LCD (ST)** ; Crow n’est pas proposé sur les révisions finissant par 4 avec un firmware 1.18 ou supérieur. Les interrupteurs de partitions d’un clavier s’affichent lorsque le type de clavier est Crow, ou, sur les révisions finissant par 4 avec un firmware 1.19 ou supérieur, pour les claviers dont le numéro de série commence par 52, 51, 1E ou 1D. **Code utilisateur à 6 chiffres** (6-digit user code) nécessite un firmware 1.24 ou supérieur ; **Lecteur bas voltage (1IO/2IO)** (Low voltage reader (1IO/2IO)), **Utiliser l’empreinte digitale** (Use fingerprint) et **Ne pas modifier le jeu de caractères** (Do not change charset) nécessitent 1.15, et **Bip d’entrée personnalisé** (Custom entry beep) 1.17. **Lecteur bas voltage (1IO/2IO)** ne peut être modifié que si **Wiegand supplémentaire sur 1IO/2IO** (Additional Wiegand on 1IO/2IO) est activé.

=== "TrikdisConfig"

    **Onglet « Keypads »**
    {: .trik-tab-title }

    <img alt="Fenêtre Modules de TrikdisConfig, onglet Keypads. Le tableau des claviers comporte les colonnes Serial, Keypad type, Areas et Remove. Le panneau Keypad parameters affiche Quick ARM coché, Incorrect codes until lockout réglé sur 3 et Lockout timer réglé sur 1 min." src="./image65.webp" style="width:7.086614173228346in;height:3.716535433070866in" />

    Pour supprimer un clavier, vous pouvez aussi saisir des zéros dans **Serial**.

- **Série** (Serial) : numéro de série du clavier, détecté automatiquement par la centrale. Pour supprimer un clavier, utilisez <span class="trik-term"><span class="trik-term-app"><strong>Supprimer</strong> (Delete)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Remove</strong><span class="trik-term-note">)</span></span></span>.

- **Type de clavier** (Keypad type) : type du clavier, détecté automatiquement par la centrale.

- **Partitions** (Areas) : vous pouvez indiquer les partitions que le clavier peut commander (valable uniquement pour les claviers suivants : FLEXi SK LCD, FLEXi SK LED, SK LCD Button, SK LED Button).

- <span class="trik-term"><span class="trik-term-app"><strong>Supprimer</strong> (Delete)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Remove</strong><span class="trik-term-note">)</span></span></span> : un appui sur le bouton retire le clavier de la liste.

<strong>Groupe de paramètres « </strong><span class="trik-term"><span class="trik-term-app"><strong>Paramètres du clavier</strong> (Keypad settings)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Keypad parameters</strong><span class="trik-term-note">)</span></span></span><strong> »</strong>

- **Type de clavier** (Keypad type) : indiquez le type de clavier (Crow CR16, Paradox LED, lecteur Wiegand) raccordé à la centrale (bornes GRN, YEL).

- **Wiegand supplémentaire sur 1IO/2IO** (Additional Wiegand on 1IO/2IO) : activez-le si un lecteur de cartes RFID supplémentaire est raccordé. Un lecteur supplémentaire peut être raccordé aux bornes IO1 et IO2, qui ne peuvent alors pas servir d’entrées ni de sorties.

- <span class="trik-term"><span class="trik-term-app"><strong>Code utilisateur à 6 chiffres</strong> (6-digit user code)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>6 digits user code</strong><span class="trik-term-note">)</span></span></span> : s’il est activé, le code utilisateur saisi au clavier comporte 6 chiffres. Si le code actuel comportait 4 chiffres, les deux premiers chiffres du code actuel sont ajoutés au code utilisateur (1234 devient 123412). Tous les codes utilisateur à 4 chiffres sont modifiés selon cette méthode.

- **Type de code de contrainte** (Duress code type) : choisissez un type de code de contrainte. Si vous êtes contraint d’armer ou de désarmer le système d’alarme et que vous saisissez le code de contrainte, le système s’arme ou se désarme et envoie immédiatement un avertissement silencieux au CTS (centre de télésurveillance).

- **Armement rapide** (Quick ARM) : les touches ARM, STAY, SLEEP permettent d’armer rapidement le système d’alarme sans saisir de code.

- **Codes incorrects avant verrouillage** (Incorrect codes until lockout) : saisissez le nombre de codes incorrects autorisés avant le blocage du clavier.

- **Délai de verrouillage** (Lockout timer) : saisissez la durée de blocage du clavier.

- **Type d’alarme panique** (Panic alarm type) : indiquez le type d’alarme (**Audible** / **Silent** / **Disabled**) déclenché par les touches de fonction **Panic alarm** du clavier. Avec une alarme **Audible**, des messages d’alarme sont envoyés à Protegus2 et au CTS (centre de télésurveillance), et la centrale fait retentir une alarme sonore sur le clavier et active la sirène. Avec une alarme **Silent**, des messages d’alarme sont envoyés à Protegus2 et au CTS, et la centrale désactive les alarmes sonores. Avec Disabled, aucun message d’alarme n’est envoyé à Protegus2 ni au CTS.

- **Type d’alarme médicale** (Medical alarm type) : indiquez le type d’alarme (**Audible** / **Silent** / **Disabled**) déclenché par les touches de fonction **Medical alarm** du clavier. Avec une alarme **Audible**, des messages d’alarme sont envoyés à Protegus2 et au CTS, et la centrale fait retentir une alarme sonore sur le clavier et active la sirène. Avec une alarme **Silent**, des messages d’alarme sont envoyés à Protegus2 et au CTS, et la centrale désactive les alarmes sonores. Avec **Disabled**, aucun message d’alarme n’est envoyé à Protegus2 ni au CTS.

- **Type d’alarme incendie** (Fire alarm type) : indiquez le type d’alarme (**Audible** / **Silent** / **Disabled**) déclenché par les touches de fonction **Fire alarm** du clavier. Avec une alarme **Audible**, des messages d’alarme sont envoyés à Protegus2 et au CTS, et la centrale fait retentir une alarme sonore sur le clavier et active la sirène. Avec une alarme **Silent**, des messages d’alarme sont envoyés à Protegus2 et au CTS, et la centrale désactive les alarmes sonores. Avec **Disabled**, aucun message d’alarme n’est envoyé à Protegus2 ni au CTS.

- **Lecteur bas voltage (1IO/2IO)** (Low voltage reader (1IO/2IO)) : activez-le pour modifier le protocole de communication entre la centrale et le lecteur si le lecteur RFID raccordé ne fonctionne pas.

- **Utiliser l’empreinte digitale** (Use fingerprint) : activez-le si un lecteur d’empreintes digitales au protocole Wiegand 26/34 doit être raccordé.

- **Ne pas modifier le jeu de caractères** (Do not change charset) : activez-le si vous ne voulez pas modifier le codage du texte des noms de zones et de partitions pour le clavier SK-LCD TouchPad.

- **Bip d’entrée personnalisé** (Custom entry beep) : s’il est activé, le bip de temporisation d’entrée du clavier est intermittent.

**Modules RS485** (RS485 modules)

=== "Protegus app"

    Ouvrez **Modules → Modules RS485** (Modules → RS485 modules), puis touchez un module, ou **&lt;Add module&gt;** pour un emplacement libre. Avec un firmware 1.23 ou supérieur, touchez **Mettre à jour** (Update) pour afficher le niveau de signal et la tension d’alimentation de chaque module.

    ![Protegus app, Modules, RS485 modules : bouton Update ; RF-LORA 0A13F7 avec 92 % de signal et 12.1 V ; module d’extension iO-8 0B2C51 avec 78 % et 12 V ; transmetteur E485 0C3D82 avec signal N/A et 12 V ; cinq emplacements libres marqués Add module.](./protegus-app/sp3-rs485-phone.webp){ .trik-mob-img }

    ![Protegus app, Module 2 : Module iO-8 expander, Firmware version 1.10, Serial number 0B2C51, Expander name Garage, et un bouton Ok.](./protegus-app/sp3-rs485-module-phone.webp){ .trik-mob-img }


    Les modules qui peuvent être choisis dépendent de la révision et du firmware de la centrale ; les transmetteurs E485, SF485, RF-S8/S9 et RTC ne peuvent être ajoutés qu’une seule fois chacun. **Partition assignée** (Assigned area) n’est affiché que pour le lecteur TM17.

=== "TrikdisConfig"

    **Onglet « RS485 modules »**
    {: .trik-tab-title }

    <img alt="Fenêtre Modules de TrikdisConfig, onglet RS485 modules. La liste déroulante Module est ouverte et propose notamment iO expander, E485 communicator et RF-LORA transceiver." src="./image66.webp" style="width:7.086614173228346in;height:3.641732283464567in" />

**Groupe de paramètres « RS485 modules »**

- **ID** : numéro du module dans la liste.

- **Module** : choisissez dans la liste le module utilisé (modules iO, iO-WL, TM17, iO-8, RF-SH, E485, T16, SF485, iO-MO, iO-LORA, iO8-LORA, PB-LORA, REL-LORA, RF-LORA, RF-HW, RF-S8).

- <span class="trik-term"><span class="trik-term-app"><strong>Numéro de série</strong> (Serial number)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Serial No.</strong><span class="trik-term-note">)</span></span></span> : numéro de série obligatoire, en hexadécimal (0–9, A–F), indiqué sur les étiquettes du boîtier et de l’emballage du module.

- <span class="trik-term"><span class="trik-term-app"><strong>Partition assignée</strong> (Assigned area)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Area</strong><span class="trik-term-note">)</span></span></span> : affectez le module à une partition (le TM17 affiche l’état de la partition à laquelle il est affecté, ainsi que l’état des zones affectées à cette même partition).

- <span class="trik-term"><span class="trik-term-app"><strong>Nom de l’extension</strong> (Expander name)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Name</strong><span class="trik-term-note">)</span></span></span> : vous pouvez donner un nom au module.

- **Version du firmware** (Firmware version) : lorsque la « FLEXi » SP3 trouve le module raccordé, la version de son firmware s’affiche.

**Paramètres E485** (E485 settings)

=== "Protegus app"

    Dans l’application, les paramètres réseau de l’E485 se trouvent sur l’écran propre au transmetteur E485 : ouvrez **Modules → Modules RS485** et touchez l’E485.

    ![Protegus app, Module 3 : Module E485 communicator, Firmware version 1.02, Serial number 0C3D82, Expander name E485, DHCP mode activé, Static IP, Subnet mask et Default gateway 0.0.0.0, et un bouton Ok.](./protegus-app/sp3-rs485-e485-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    **Onglet « E485 settings »**
    {: .trik-tab-title }

    <img alt="Fenêtre Modules de TrikdisConfig, onglet E485 settings. Sous Communicator network settings, DHCP mode est coché ; Static IP, Subnet mask et Default gateway affichent chacun 0.0.0.0." src="./image67.webp" style="width:7.086614173228346in;height:2.1141732283464565in" />

- **Mode DHCP** (DHCP mode) : mode d’enregistrement sur le réseau LAN (manuel ou automatique). S’il est activé, la centrale « FLEXi » SP3 lit automatiquement les paramètres réseau (masque de sous-réseau, passerelle) et une adresse IP lui est attribuée automatiquement (mode d’enregistrement automatique).

- **IP statique** (Static IP) : adresse IP statique pour le mode d’enregistrement manuel.

- **Masque de sous-réseau** (Subnet mask) : masque de sous-réseau pour le mode d’enregistrement manuel.

- **Passerelle par défaut** (Default gateway) : passerelle pour le mode d’enregistrement manuel.

### Fenêtre Wireless <span id="56-wireless-window"></span>

**Détecteurs sans fil** (Wireless sensors)

=== "Protegus app"

    Ouvrez **Sans fil** (Wireless). La liste indique chaque dispositif sans fil avec sa tension de batterie et son niveau de signal ; touchez un dispositif pour voir ses paramètres. Touchez **Mettre à jour** (Update) pour lire les niveaux actuels de batterie et de signal (pas sur les révisions finissant par 1).

    ![Protegus app, Wireless, Sensors : une note « Settings have been changed press Write to save them. », les boutons Learn et Update, puis 1 Corner Pir 403117 3.05 V 86 %, 2 Magnet 403542 3.10 V 72 %, 3 Smoke 404018 3.00 V 64 %, 4 Remote control 405233 2.95 V 78 %, et les emplacements 5 à 11 Disabled.](./protegus-app/sp3-wireless-phone.webp){ .trik-mob-img }

    ![Protegus app, dispositif Corner Pir : Device Corner Pir, Serial number 403117, RSSI 86 %, Battery 3.05 V, Enable LED activé, Sleep time 10 s, PIR1 sensitivity 10, PIR1 pulses count 3, et un bouton Ok.](./protegus-app/sp3-wireless-device-phone.webp){ .trik-mob-img }


    **Mettre à jour** ne fait que lire ces niveaux. L’application peut alors indiquer que les paramètres ont changé, mais il n’y a rien à écrire. Les paramètres d’un dispositif dépendent de son type. Sur les révisions finissant par 4 avec un firmware 1.19 ou supérieur, l’application affiche aussi **Temps de supervision (min)** (Supervision time (min)), de 30 à 2 880 minutes. Si la centrale n’entend rien d’un détecteur sans fil pendant ce temps, elle envoie l’événement de défaut *RF device lost* (Contact ID 381), et *RF device restore* lorsque le détecteur est de nouveau là.

=== "TrikdisConfig"

    <img alt="Fenêtre Wireless sensors de TrikdisConfig. Le tableau Sensors affiche Device type sur Disabled dans les lignes visibles, avec les colonnes Serial No., Area, User, Key 3, Key 4 et Configure." src="./image68.webp" style="width:7.086614173228346in;height:1.9251968503937007in" />

La « FLEXi » SP3, avec un module RF-LORA raccordé, peut utiliser des détecteurs, des sirènes et des télécommandes sans fil de la société « Maximum ».

#### Enregistrement du récepteur RF-LORA de détecteurs sans fil sur la centrale FLEXi SP3

La centrale « FLEXi » SP3 est équipée du firmware de révision 4 SP3_xxx**4**\_0121.fw (version de firmware 1.21 ou supérieure), qui assure le fonctionnement des détecteurs sans fil « Maximum ». L’émetteur-récepteur sans fil RF-LORA doit être raccordé à la centrale.

=== "Protegus app"

    1.  Mettez l’alimentation de la « FLEXi » SP3 sous tension et attendez 1 minute.
    2.  Dans l’application Protegus, ouvrez **Paramètres → Paramètres avancés** et touchez **Lire**.
    3.  Ouvrez **Modules → Modules RS485**. Si **RF-LORA** figure dans la liste, touchez-le : s’il affiche une **Version du firmware**, il est déjà associé et vous pouvez vous arrêter ici.
    4.  Touchez **&lt;Add module&gt;**, choisissez **RF-LORA** sous **Module**, saisissez le **Numéro de série** du RF-LORA (sur le dispositif et sur l’étiquette de l’emballage) et touchez **Ok**.
    5.  Touchez **Paramètres avancés → Ecrire**.
    6.  Attendez 1 minute que la « FLEXi » SP3 et le RF-LORA s’associent, puis touchez **Lire**.
    7.  Dans **Modules → Modules RS485**, touchez la ligne du RF-LORA : une **Version du firmware** indique qu’il est associé.

=== "TrikdisConfig"

    1. Mettez l’alimentation de la centrale « FLEXi » SP3 sous tension.

    2. Attendez 1 minute.

    3. Lancez ***TrikdisConfig**.*

    4. Raccordez la « FLEXi » SP3 à un ordinateur avec un câble USB Mini-B (cartes SP3_8xx : USB Type-C).

    5. La liste des modules doit afficher « **RF-LORA transceiver** », ainsi que le numéro de série et la version du firmware. Si vous voyez la version du firmware de l’émetteur-récepteur RF-LORA, il est déjà associé : poursuivez à partir de « Le module RF-LORA est maintenant associé ».

        <img alt="Fenêtre Modules de TrikdisConfig, onglet RS485 modules. La ligne en surbrillance affiche RF-LORA transceiver sous Module, un champ Serial No. renseigné et RF-Lora 433 02.39 sous Firmware version." src="./image69.webp" style="width:7.086614173228346in;height:1.562992125984252in" />

    6. Si la liste n’indique pas « **RF-LORA transceiver** », sélectionnez « **RF-LORA transceiver** » dans la liste.

    7. Dans le champ « **Serial No.** », saisissez le numéro de série du module RF-LORA. Ce numéro de série figure sur le dispositif et sur l’étiquette de l’emballage.

        <img alt="Fenêtre Modules de TrikdisConfig, onglet RS485 modules. La ligne RF-LORA transceiver en surbrillance a un champ Serial No. renseigné et un champ Firmware version vide." src="./image70.webp" style="width:7.086614173228346in;height:1.5826771653543308in" />

    8. Cliquez sur **Write [F5]**.

    9. Débranchez le câble USB.

    10. Attendez 1 minute que la « FLEXi » SP3 et le RF-LORA s’associent.

    11. Branchez un câble USB Mini-B (cartes SP3_8xx : USB Type-C) à la « FLEXi » SP3.

    12. Cliquez sur **Read [F4]**.

    13. La version du firmware du RF-LORA apparaît dans la fenêtre « **Modules** ».

        <img alt="Fenêtre Modules de TrikdisConfig, onglet RS485 modules. La ligne en surbrillance affiche RF-LORA transceiver sous Module, un champ Serial No. renseigné et RF-Lora 433 02.39 sous Firmware version." src="./image69.webp" style="width:7.086614173228346in;height:1.562992125984252in" />

    14. Le module RF-LORA est maintenant associé à la « FLEXi » SP3.

    15. Débranchez le câble USB.

    16. Cliquez sur « **Disconnect** ».

        <img alt="Fenêtre Modules de TrikdisConfig, onglet RS485 modules. La ligne RF-LORA transceiver affiche une version de firmware, et le bouton Disconnect est en surbrillance." src="./image71.webp" style="width:7.086614173228346in;height:1.562992125984252in" />

    17. Attendez 1 minute.

#### Association à distance des détecteurs sans fil

=== "Protegus app"

    L’application se connecte toujours à distance : la centrale doit donc être en ligne.

    1.  Insérez les piles dans les détecteurs sans fil. Placez le RF-LORA à au moins 1 m des détecteurs.
    2.  Ouvrez **Sans fil** et touchez **Apprendre** (Learn). L’application affiche **Mode apprentissage** (Learning mode), et le voyant « **DATA/TROUBLE** » du RF-LORA clignote en vert/rouge. Si l’application indique que l’opération a été interrompue, vérifiez que toutes les partitions sont désarmées et que le système n’a aucun défaut, puis réessayez.
    3.  Appuyez sur le bouton « **TAMPER** » du détecteur.

        <img alt="Dessin de l'arrière d'un détecteur sans fil ouvert. Une flèche rouge repérée Tamper désigne le contact d'autoprotection à ressort, en haut à gauche." src="./image76.webp" style="width:1.7733366141732283in;height:2.37667104111986in" />

    4.  Lorsque l’application trouve le détecteur (« Un nouvel appareil a été trouvé » (New device was found)), choisissez une zone libre dans **Sélectionnez la zone** (Select zone) et la définition de la zone dans **Sélectionnez la définition de la zone** (Select zone definition). D’autres dispositifs, comme une sirène ou une télécommande, peuvent demander à la place une sortie, une partition ou un utilisateur.
    5.  Pour ajouter le détecteur suivant, appuyez sur son bouton « **TAMPER** » et choisissez sa zone et sa définition de la même manière.
    6.  Touchez **Arrêter l’apprentissage** (Stop learning), puis **Paramètres avancés → Ecrire**.
    7.  Vérifiez dans **Zones** que les détecteurs sont affectés aux bonnes zones et aux bonnes partitions.

    Pour supprimer un dispositif sans fil, ouvrez-le dans **Sans fil**, réglez **Appareil** (Device) sur **Désactivé** (Disabled), touchez **Ok**, puis **Paramètres avancés → Ecrire**.

=== "TrikdisConfig"

    Avec TrikdisConfig, connectez-vous à distance à la centrale « FLEXi » SP3.

    !!! warning "Important"
        La configuration à distance ne fonctionne que si la « FLEXi » SP3 remplit les conditions suivantes :

        1.  Une carte SIM activée doit être insérée et son code PIN saisi ou désactivé, ou la centrale doit être connectée à un réseau Wi-Fi.

        2.  Si une carte SIM est utilisée, l’Internet mobile doit y être activé.

        3.  Le service cloud Protegus doit être activé.

        4.  L’alimentation doit être sous tension (le voyant « **PWR** » doit clignoter en vert).

        5.  La centrale doit être connectée au réseau (le voyant « **NET** » doit être vert fixe et clignoter en jaune).
    Dans la section « **Remote access** », saisissez le numéro « **IMEI/Unique ID** » de la centrale. Ce numéro figure sur le dispositif et sur l’étiquette de l’emballage.

    <img alt="Section Remote access de TrikdisConfig. Le champ Unique ID et le bouton Configure sont mis en évidence pour la connexion à une centrale." src="./image72.webp" style="width:7.086614173228346in;height:2.141732283464567in" />

    Cliquez sur « **Configure** ».

    Dans la nouvelle fenêtre qui s’ouvre, cliquez sur **Read [F4]**. Si nécessaire, saisissez le code administrateur ou installateur.

    Passez à la fenêtre « **Wireless sensors** ».

    <img alt="Fenêtre Wireless sensors de TrikdisConfig. Le tableau Sensors affiche des dispositifs désactivés, avec les boutons Learn sensors et Update au-dessus." src="./image73.webp" style="width:7.086614173228346in;height:1.7480314960629921in" />

    Cliquez sur le bouton « **Learn sensors** ».

    <img alt="Fenêtre Wireless sensors de TrikdisConfig. Le bouton Learn sensors situé au-dessus du tableau Sensors est mis en évidence." src="./image74.webp" style="width:7.086614173228346in;height:1.7401574803149606in" />

    Tous les détecteurs sans fil peuvent être associés simultanément. Insérez les piles dans les détecteurs sans fil (PIR, contact magnétique, détecteur d’inondation, détecteur de fumée, sirène).

    Lors de l’enregistrement des détecteurs, le module *RF-LORA* doit se trouver à au moins 1 m des détecteurs.

    1. Le voyant « **DATA/TROUBLE** » du module RF-LORA clignote en vert/rouge.

    2. Le module RF-LORA passe en mode d’apprentissage. TrikdisConfig ouvre la fenêtre d’association des détecteurs.

        <img alt="Fenêtre Learning mode de TrikdisConfig. Elle invite à insérer les piles dans le nouveau détecteur et à attendre l'initialisation ; un bouton Stop learning se trouve en dessous." src="./image75.webp" style="width:3.7401574803149606in;height:2.322834645669291in" />

    3. Appuyez sur le bouton « **TAMPER** » du détecteur.

        <img alt="Dessin de l'arrière d'un détecteur sans fil ouvert. Une flèche rouge repérée Tamper désigne le contact d'autoprotection à ressort, en haut à gauche." src="./image76.webp" style="width:1.7733366141732283in;height:2.37667104111986in" />

    4. Sur le module RF-LORA, le voyant « **DATA/TROUBLE** » clignote brièvement en vert (cela indique que le détecteur est enregistré). Après quelques secondes, le voyant « **DATA/TROUBLE** » recommence à clignoter en vert/rouge.

    5. TrikdisConfig ouvre une nouvelle fenêtre dans laquelle vous devez attribuer un « **Zone Number** » et une « **Zone Definition** » au détecteur sans fil.

    6. Cliquez sur « **Save** ».

        <img alt="Fenêtre New device was found de TrikdisConfig pour un détecteur Corner PIR. Les paramètres Zone number 1 et Zone definition Instant sont mis en évidence, suivis du bouton Save en surbrillance." src="./image77.webp" style="width:3.0708661417322833in;height:1.9724409448818898in" />

    7. Le détecteur sans fil est ajouté à la liste des détecteurs.

    8. Pour ajouter le détecteur suivant, appuyez sur le bouton « **TAMPER** » du détecteur et effectuez les réglages décrits ci-dessus.

    9. Cliquez sur « **Stop learning** » pour terminer l’enregistrement des détecteurs sans fil.

        <img alt="La fenêtre Learning mode invite à insérer les piles dans le nouveau détecteur et à attendre l'initialisation. Un message en surbrillance indique : New device was found: ID 1 Corner PIR. Le bouton Stop learning est en surbrillance." src="./image78.webp" style="width:3.7401574803149606in;height:2.645669291338583in" />

    10. Cliquez sur « **Yes** » pour écrire les détecteurs dans la centrale « FLEXi » SP3, ou sur « **No** » si vous voulez ajuster les paramètres au préalable.

        <img alt="La boîte de dialogue Save configuration demande s'il faut enregistrer les nouveaux paramètres dans le module. Le bouton Yes est en surbrillance ; No est également disponible." src="./image79.webp" style="width:2.7559055118110236in;height:1.1614173228346456in" />

    Patientez quelques minutes. Cliquez sur **Read [F4].**

    TrikdisConfig affiche la liste des détecteurs sans fil enregistrés dans la fenêtre « **Wireless sensors** ». Le champ « **Serial No.** » indique le numéro de série.

    <img alt="Fenêtre Wireless sensors de TrikdisConfig, onglet Sensors. Une ligne Corner PIR enregistrée est en surbrillance, avec son champ Serial No. ; le numéro de série est omis." src="./image80.webp" style="width:7.086614173228346in;height:1.5590551181102361in" />

    Vérifiez que les détecteurs sont correctement affectés aux « **Zones** » et aux « **Areas** » de la centrale (fenêtre « **Zones** »).

    <img alt="Fenêtre Zones de TrikdisConfig, onglet Zones settings. La ligne Zone 1 en surbrillance a une Input commençant par Wireless Corner, Area 1, Definition Instant et Type EOL_T." src="./image81.webp" style="width:7.086614173228346in;height:1.736220472440945in" />

    Si vous réglez le « **Type** » de zone sur EOL-T, la surveillance de l’autoprotection du détecteur est activée.

    Après avoir effectué des modifications, appuyez sur **Write [F5]**.

    !!! note
        Pour supprimer des détecteurs sans fil de la mémoire de la « FLEXi » SP3 :

        1.  Lancez ***TrikdisConfig**.*

        2.  Raccordez la « FLEXi » SP3 à un ordinateur avec un câble USB Mini-B (cartes SP3_8xx : USB Type-C) ou connectez-vous à la « FLEXi » SP3 à distance. Cliquez sur le bouton **Read [F4]**.

        3.  Dans la fenêtre TrikdisConfig « **Wireless sensors** », dans la colonne « **Device type** », sélectionnez « **Disabled** » à la place du détecteur sans fil que vous souhaitez supprimer, puis cliquez sur **Write [F5]**. Le détecteur sans fil est alors supprimé de la mémoire de la « FLEXi » SP3.

#### Association des détecteurs sans fil sans accès à distance

Tous les détecteurs sans fil peuvent être associés simultanément. Insérez les piles dans les détecteurs sans fil (PIR, contact magnétique, détecteur d’inondation, détecteur de fumée, sirène). **Lors de l’enregistrement des détecteurs, le module *RF-LORA* doit se trouver à au moins 1 m des détecteurs.**

1. Assurez-vous que l’émetteur-récepteur RF-LORA est enregistré sur la centrale « FLEXi » SP3.

2. Mettez l’alimentation de la centrale « FLEXi » SP3 sous tension.

3. Retirez le couvercle de l’émetteur-récepteur RF-LORA.

4. Maintenez appuyé le bouton « **LEARN** » du module RF-LORA jusqu’à ce que le voyant « **DATA/TROUBLE** » se mette à clignoter en vert/rouge.

5. Relâchez le bouton « **LEARN** ».

6. Le clignotement du voyant « **DATA/TROUBLE** » indique que le RF-LORA est en mode d’enregistrement des dispositifs sans fil.

7. Appuyez sur le bouton « TAMPER » du détecteur.

    <img alt="Dessin de l'arrière d'un détecteur sans fil ouvert. Une flèche rouge repérée Tamper désigne le contact d'autoprotection à ressort, en haut à gauche." src="./image76.webp" style="width:1.7733366141732283in;height:2.37667104111986in" />

8. Sur le module RF-LORA, le voyant « **DATA/TROUBLE** » clignote brièvement en vert (cela indique que le détecteur est enregistré).

9. Après quelques secondes, le voyant « **DATA/TROUBLE** » recommence à clignoter en vert/rouge.

10. Pour ajouter le détecteur suivant, appuyez sur le bouton « **TAMPER** » du détecteur.

11. Pour terminer l’enregistrement des détecteurs sans fil, maintenez appuyé le bouton « **LEARN** » jusqu’à ce que le voyant « **DATA/TROUBLE** » cesse de clignoter en vert/rouge. Relâchez le bouton « **LEARN** ». L’émetteur-récepteur RF-LORA est sorti du mode d’enregistrement.

Vérifiez ensuite le résultat :

=== "Protegus app"

    1. Touchez **Paramètres avancés → Lire** (la centrale doit être en ligne).
    2. Ouvrez **Sans fil** : les dispositifs enregistrés figurent dans la liste.
    3. Vérifiez dans **Zones** que les détecteurs sont affectés aux bonnes zones et aux bonnes partitions.
    4. Après avoir effectué des modifications, touchez **Paramètres avancés → Ecrire**.

=== "TrikdisConfig"

    1. Branchez un câble USB Mini-B (cartes SP3_8xx : USB Type-C) à la « FLEXi » SP3.

    2. Lancez TrikdisConfig. Appuyez sur le bouton **Read [F4]**.

    3. La fenêtre TrikdisConfig « **Wireless sensors** » contient la liste des dispositifs sans fil enregistrés. Dans le champ « **Serial No.** », des numéros de série à 7 chiffres sont inscrits.

        <img alt="Fenêtre Wireless sensors de TrikdisConfig, onglet Sensors. Une ligne Corner PIR enregistrée est en surbrillance, avec son champ Serial No. ; le numéro de série est omis." src="./image80.webp" style="width:7.086614173228346in;height:1.5590551181102361in" />

    4. Vérifiez que les détecteurs sont correctement affectés aux « **Zones** » et aux « **Areas** » de la centrale (fenêtre « **Zones** »).

        <img alt="Fenêtre Zones de TrikdisConfig, onglet Zones settings. La ligne Zone 1 en surbrillance a une Input commençant par Wireless Corner, Area 1, Definition Instant et Type EOL_T." src="./image81.webp" style="width:7.086614173228346in;height:1.736220472440945in" />

    5. Après avoir effectué des modifications, appuyez sur **Write [F5]**.

    6. Les détecteurs sans fil sont enregistrés.


### Fenêtre Zones <span id="57-zones-window"></span>

**Paramètres de zones** (Zones settings)

=== "Protegus app"

    Ouvrez **Zones**, puis touchez une zone. La liste indique chaque zone avec son entrée, ses partitions, sa définition et son type ; une zone sans entrée affiche **Désactivé** (Disabled).

    ![Protegus app, Zones settings de la FLEXi SP3, premières lignes de la liste : Zone 1 SP3 1 I/O, Area 1, Instant, EOL_T ; Zone 2 SP3 2 I/O, Area 1, Interior, EOL ; Zones 3 à 7 SP3 3 à 7 I/O, Area 1, Instant, EOL ; Zones 8 à 10 Disabled ; Zone 11 Wireless Corner Pir ID1, Instant ; Zone 12 Wireless Magnet ID2, Delay ; Zone 13 Wireless Smoke ID3, Fire, toutes NC en Area 1.](./protegus-app/sp3-zones-phone.webp){ .trik-mob-img }

    ![Protegus app, Zone settings de la Zone 1 : Input SP3 1 I/O, Assigned areas Area 1, Definition Instant, Type EOL_T, Enable chime désactivé, Can be bypassed activé, Force ARM désactivé, Report to CMS activé, Report to Protegus2 cloud activé, Reaction time 400 ms, Zone event CID code 130.](./protegus-app/sp3-zone-phone.webp){ .trik-mob-img }


    Dans l’application, les entrées des modules d’extension iO, iO-WL, iO-MO, iO-LORA et PB-LORA ne proposent que les types NO et NC.

=== "TrikdisConfig"

    **Onglet « Zones settings »**
    {: .trik-tab-title }

    <img alt="Fenêtre Zones de TrikdisConfig, onglet Zones settings. Le tableau liste pour chaque zone Name, Input, Area, Definition, Type, les options de transmission, Delay et CID Code ; la Zone 1 utilise SP3 1 I/O, Area 1, Instant et EOL_T." src="./image82.webp" style="width:7.086614173228346in;height:1.9330708661417322in" />

- **Zone No** : numéro de la zone dans la liste.

- <span class="trik-term"><span class="trik-term-app"><strong>Nom de la zone</strong> (Zone name)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Name</strong><span class="trik-term-note">)</span></span></span> : saisissez le nom de la zone.

- **Entrée** (Input) : vous pouvez choisir l’entrée IN de la « FLEXi » SP3 ou d’un module d’extension à affecter à la zone.

- <span class="trik-term"><span class="trik-term-app"><strong>Partitions assignées</strong> (Assigned areas)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Area</strong><span class="trik-term-note">)</span></span></span> : affectez la zone à une partition.

- **Définition** (Definition) : chaque zone peut recevoir l’une de ces fonctions de zone :

  - **Temporisée** (Delay) : pour raccorder un contact magnétique de porte d’entrée. Vous pouvez régler les temporisations d’entrée et de sortie pour ce type de zone.

Après l’armement de l’alarme, la violation de la zone « Delay » est autorisée pendant la temporisation de sortie. Si la zone est toujours violée à la fin de ce délai, les sorties OUT « Siren » et « Flash » sont activées et des événements d’alarme sont envoyés.

Lorsque l’alarme est armée, la violation de la zone « Delay » déclenche le décompte de la temporisation d’entrée, pendant lequel l’alarme doit être désarmée. Si l’alarme n’est toujours pas désarmée à la fin de ce délai, les sorties OUT « Siren » et « Flash » sont activées et des événements d’alarme sont envoyés.

- **Intérieure** (Interior) : pour raccorder un détecteur de mouvement situé à proximité de la porte d’entrée.

Si le système d’alarme est armé et que la zone « Interior » est déclenchée, les signaux des sorties « Siren » et « Flash » sont activés et un événement signalant le déclenchement du système d’alarme est envoyé.

Si le système d’alarme est armé et que la zone « Delay » est déclenchée en premier, la zone « Interior » peut aussi être déclenchée pendant la temporisation d’entrée définie. Si l’alarme n’est pas désarmée pendant la temporisation d’entrée définie, les signaux des sorties « Siren » et « Flash » sont activés et un événement signalant le déclenchement du système d’alarme est envoyé.

- **Intérieure Présence** (Interior Stay) : pour raccorder un détecteur de mouvement situé à proximité de la porte d’entrée.

Si le système d’alarme est armé et que la zone « Interior Stay » est violée, les signaux des sorties « Siren » et « Flash » sont activés et un événement signalant le déclenchement du système d’alarme est envoyé.

Si le système d’alarme est armé et que la zone « Delay » est déclenchée en premier, la zone « Interior Stay » peut aussi être déclenchée pendant la temporisation d’entrée définie. Si l’alarme n’est pas désarmée pendant la temporisation d’entrée définie, les signaux des sorties « Siren » et « Flash » sont activés et un événement signalant le déclenchement du système d’alarme est envoyé.

Lorsque le système d’alarme est armé en mode STAY (armement partiel), les zones « Interior Stay » ne sont pas protégées.

- **Instantanée** (Instant) : pour raccorder des détecteurs de mouvement. Si la zone « Instant » est violée lorsque l’alarme est armée, les sorties OUT « Siren » et « Flash » sont activées et un message signalant le déclenchement de l’alarme est envoyé.

- **Instantanée Présence** (Instant Stay) : pour raccorder des détecteurs de mouvement. Si une zone « Instant Stay » est violée lorsque l’alarme est armée, les sorties OUT « Siren » et « Flash » sont activées et un message signalant le déclenchement de l’alarme est envoyé. Lorsque le système d’alarme est armé en mode STAY (armement partiel), les zones « Instant Stay » ne sont pas protégées.

- **Incendie** (Fire) : pour raccorder des détecteurs d’incendie. Si cette zone est violée, les sorties OUT « Siren » et « Flash » sont activées immédiatement et un événement est envoyé.

  - **Interrupteur à clé** (Keyswitch) : pour raccorder un clavier ou un autre interrupteur. Si l’interrupteur déclenche cette zone, le système d’alarme est armé ou désarmé. L’alarme est armée à l’issue de la temporisation de sortie (**Exit time**) définie.

  - <span class="trik-term"><span class="trik-term-app"><strong>24 heures</strong> (24 hours)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>24_hour</strong><span class="trik-term-note">)</span></span></span> : pour raccorder des détecteurs de bris de vitre et d’autoprotection. Si cette zone est violée, les sorties OUT « Siren » et « Flash » sont activées immédiatement et un événement est envoyé.

  - **Silencieux** (Silent) : si l’alarme est armée et que cette zone est violée, un événement est immédiatement envoyé, mais les signaux des sorties « Siren » et « Flash » ne sont pas générés.

  - **Silencieux 24h** (Silent 24h) : pour raccorder des boutons de panique. Si cette zone est violée, un événement est immédiatement envoyé quel que soit l’état du système d’alarme, mais les signaux des sorties « Siren » et « Flash » ne sont pas générés.
- **Type** : choisissez dans la liste le type de circuit raccordé à l’entrée IN de la zone : NC : normalement fermé ; NO : normalement ouvert ; EOL : avec résistance de fin de ligne ; EOL_T : avec résistance de fin de ligne et surveillance de l’autoprotection ; ATZ : circuit à deux zones normalement fermé avec résistances de fin de ligne, sans surveillance de l’autoprotection (pour utiliser ce type, choisissez la seconde zone ATZ dans la liste des entrées) ; ATZ_T : circuit à deux zones normalement fermé avec résistances de fin de ligne, avec surveillance de l’autoprotection (pour utiliser ce type, choisissez la seconde zone ATZ dans la liste des entrées) ; 3EOL : avec résistance de fin de ligne et surveillance de l’autoprotection (ce réglage s’utilise avec une détection de mouvement dotée de la fonction anti-masquage).

- <span class="trik-term"><span class="trik-term-app"><strong>Activer la sonnerie</strong> (Enable chime)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Chime</strong><span class="trik-term-note">)</span></span></span> : l’activer active la fonction carillon de la zone. Lorsque la zone est activée, le clavier émet un bip.

- <span class="trik-term"><span class="trik-term-app"><strong>Peut être exclue</strong> (Can be bypassed)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Bypass</strong><span class="trik-term-note">)</span></span></span> : permet d’exclure cette zone et de ne pas tenir compte de son déclenchement.

- <span class="trik-term"><span class="trik-term-app"><strong>Activation forcée</strong> (Force ARM)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Force</strong><span class="trik-term-note">)</span></span></span> : permet d’armer le système d’alarme alors que la zone est ouverte. Lorsque l’alarme est armée, les zones ouvertes réglées en mode « Force » sont temporairement déconnectées. Après le rétablissement de la zone, elles sont réactivées et de nouveau surveillées. Une violation de cette zone déclenche une alarme.

- <span class="trik-term"><span class="trik-term-app"><strong>Envoyer le rapport au TLS</strong> (Report to CMS)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>CMS</strong><span class="trik-term-note">)</span></span></span> : s’il est activé, les événements de la zone sont envoyés au centre de télésurveillance (CTS).

- <span class="trik-term"><span class="trik-term-app"><strong>Envoyer le rapport au cloud Protegus2</strong> (Report to Protegus2 cloud)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Prot.</strong><span class="trik-term-note">)</span></span></span> : s’il est activé, les événements de la zone sont envoyés au cloud Protegus.

- <span class="trik-term"><span class="trik-term-app"><strong>Temps de réaction</strong> (Reaction time)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Delay</strong><span class="trik-term-note">)</span></span></span> : temps de réaction de la zone de l’entrée IN, en millisecondes.
- <span class="trik-term"><span class="trik-term-app"><strong>Code CID de l’événement de zone</strong> (Zone event CID code)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>CID code</strong><span class="trik-term-note">)</span></span></span> : codes Contact ID des événements. Ce code est renseigné automatiquement après le choix d’une définition pour la zone.

- **Sound** : indiquez le numéro de l’enregistrement vocal qui est lu à l’utilisateur lorsque la centrale « FLEXi » SP3 l’appelle pendant une alarme (cette fonction est valable pour la centrale SP3_12xx avec une version de firmware jusqu’à 1.13 incluse). *Uniquement dans TrikdisConfig.*

**Onglet « SMS & Call reporting »** *Uniquement dans TrikdisConfig.*

<img alt="Fenêtre Zones de TrikdisConfig, onglet SMS & Call reporting. Un tableau liste les lignes Event et Restore de chaque zone avec des cases SMS et Call sous User 1 ; les cases visibles sont décochées." src="./image83.webp" style="width:7.086614173228346in;height:1.921259842519685in" />

Cet onglet n’est affiché que s’il y a au moins un numéro de téléphone d’utilisateur dans la fenêtre *[« Users & Reporting »](#Users_window)*.

- **Zn** : numéro de la zone avec le mot d’identification de l’événement. Ce peut être *« Event »* ou « Restore ».

- **User / SMS and Call** : choisissez comment les utilisateurs sont informés des événements de chaque zone : par SMS et (ou) par appel téléphonique.

### Fenêtre PGM <span id="58-pgm-window"></span>

**Sorties** (Outputs)

=== "Protegus app"

    Ouvrez **PGM → Sorties** (PGM → Outputs), puis touchez une sortie.

    ![Protegus app, PGM, liste Outputs : 1 PGM 1 BELL, Siren, Area 1 ; 2 PGM 2 LED, System state, Area 1 ; 3 PGM 3 SP3 10 I/O, Fire sensor reset ; 4 Garden lights SP3 9 I/O, Remote control ; 5 Heating SP3 8 I/O, Thermostat ; les autres lignes visibles, PGM 6 à PGM 15, Disabled.](./protegus-app/sp3-outputs-phone.webp){ .trik-mob-img }

    ![Protegus app, sortie Garden lights : Name Garden lights, Output SP3 9 I/O, Definition Remote control, Pulse time 20 s, Report to CMS désactivé, Report to Protegus2 cloud activé, et un bouton Ok.](./protegus-app/sp3-output-phone.webp){ .trik-mob-img }


    **Durée du pulse** (Pulse time) s’affiche pour les sorties **Contrôle à distance** (Remote control). Avec un firmware 1.19 ou supérieur, l’application propose aussi la définition **Réinitialisation incendie (inversée)** (Fire reset (inverted)), qui fonctionne à l’inverse de **Réinitialisation du détecteur d’incendie** (Fire sensor reset).

=== "TrikdisConfig"

    **Onglet « Outputs »**
    {: .trik-tab-title }

    <img alt="Fenêtre PGM de TrikdisConfig, onglet Outputs. PGM 1 utilise BELL avec la définition de sortie Siren ; PGM 2 utilise LED avec System State ; PGM 3 utilise SP3 10 I/O avec Fire Sensor Reset. Chaque ligne visible a un Pulse Time de 20 s." src="./image84.webp" style="width:7.086614173228346in;height:2.094488188976378in" />

- **PGM No** : numéro de la sortie PGM dans la liste.

- **Nom** (Name) : saisissez le nom de la sortie PGM.

- <span class="trik-term"><span class="trik-term-app"><strong>Sortie</strong> (Output)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>PGM output</strong><span class="trik-term-note">)</span></span></span> : affectez à la PGM les sorties OUT de la « FLEXi » SP3 ou d’un dispositif externe.

- <span class="trik-term"><span class="trik-term-app"><strong>Partition(s) assignée(s)</strong> (Assigned area(s))</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Area</strong><span class="trik-term-note">)</span></span></span> : affectez la sortie OUT à une partition.

- <span class="trik-term"><span class="trik-term-app"><strong>Définition</strong> (Definition)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Output definition</strong><span class="trik-term-note">)</span></span></span> : choisissez le mode de fonctionnement de la sortie OUT.
- **Sirène** (Siren) : pour raccorder une sirène.

- **Contrôle à distance** (Remote control) : pour commander des appareils électriques externes.

- <span class="trik-term"><span class="trik-term-app"><strong>Réinitialisation du détecteur d’incendie</strong> (Fire sensor reset)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Fire Sensor Reset</strong><span class="trik-term-note">)</span></span></span> : pour réinitialiser un détecteur d’incendie après son déclenchement.

- <span class="trik-term"><span class="trik-term-app"><strong>État du système</strong> (System state)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>System State</strong><span class="trik-term-note">)</span></span></span> : pour raccorder un indicateur d’état du système d’alarme. Par exemple, une LED peut indiquer si l’alarme est armée ou désarmée.

- **Clignotant** (Flash) : si l’alarme est armée, un signal continu est généré ; si elle est déclenchée, un signal impulsionnel. Le signal est coupé lorsque l’alarme est désarmée.

- **Thermostat** : ce réglage fait fonctionner la sortie PGM en mode thermostat. Une sonde de température doit être raccordée à la « FLEXi » SP3. Le mode thermostat doit être réglé sur la sortie PGM et la température à maintenir doit être indiquée.

- **Buzzer** : pour répéter les signaux sonores d’un clavier.
- <span class="trik-term"><span class="trik-term-app"><strong>Durée du pulse</strong> (Pulse time)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Pulse time, s</strong><span class="trik-term-note">)</span></span></span> : vous pouvez régler la durée d’activation souhaitée de la sortie OUT de 0 à 9999 secondes.

- <span class="trik-term"><span class="trik-term-app"><strong>Envoyer le rapport au TLS</strong> (Report to CMS)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>CMS</strong><span class="trik-term-note">)</span></span></span> : s’il est activé, les événements d’activation et de désactivation de la sortie PGM sont envoyés au centre de télésurveillance (CTS).

- <span class="trik-term"><span class="trik-term-app"><strong>Envoyer le rapport au cloud Protegus2</strong> (Report to Protegus2 cloud)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Prot.</strong><span class="trik-term-note">)</span></span></span> : s’il est activé, les événements d’activation et de désactivation de la sortie PGM sont envoyés au cloud Protegus.

**Définir l’action** (Set action)

=== "Protegus app"

    Ouvrez **PGM → Définir l’action** (PGM → Set action). Chaque ligne comporte un interrupteur qui l’active, la sortie et son action, et la condition en dessous. Touchez une ligne pour définir la condition (**Si**, If) ainsi que la sortie et l’action (**Alors**, Then).

    ![Protegus app, PGM, Set action : Garden lights - SP3 9 I/O ON, If Arm Area 1, activé ; Garden lights - SP3 9 I/O OFF, If Disarm Area 1, activé ; les autres lignes N/A et désactivées.](./protegus-app/sp3-actions-phone.webp){ .trik-mob-img }


    Sous **Si**, la condition précise aussi quand elle s’applique (par exemple alarme ou rétablissement) et une valeur éventuelle. Les actions sont **OFF**, **ON**, **Pulse DESACTIVE** (Pulse OFF), **Pulse ACTIVE** (Pulse ON) et, avec un firmware 1.20 ou supérieur, **Bascule** (Toggle). Les conditions **Perte du secteur** (AC lost), **Batterie faible** (Low battery) et **Autoprotection de zone** (Zone tamper) nécessitent un firmware 1.20 ou supérieur.

=== "TrikdisConfig"

    **Onglet « Set Action »**
    {: .trik-tab-title }

    <img alt="Fenêtre PGM de TrikdisConfig, onglet Set Action. Le tableau comporte les colonnes Enable, PGM No., Action, Pulse Time, Factor, Factor No., Start when et Set value. Les lignes visibles sont désactivées et affichent PGM No. N/A, Action PGM OFF et Factor Arm." src="./image85.webp" style="width:7.086614173228346in;height:2.106299212598425in" />

- **ID** : numéro de la sortie dans la liste.
- **Activer** (Enable) : active l’algorithme de fonctionnement de la PGM.

- <span class="trik-term"><span class="trik-term-app"><strong>Alors</strong> (Then)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>PGM No.</strong><span class="trik-term-note">)</span></span></span> : la sortie OUT qui est commandée lorsque la condition se produit.

- **Action** :
- <span class="trik-term"><span class="trik-term-app"><strong>OFF</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>PGM OFF</strong><span class="trik-term-note">)</span></span></span> : état de la sortie OUT : « désactivée ».

- <span class="trik-term"><span class="trik-term-app"><strong>ON</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>PGM ON</strong><span class="trik-term-note">)</span></span></span> : état de la sortie OUT : « activée ».

- **Pulse OFF** : état initial de la sortie OUT : « activée ». Après la commande, l’état de la sortie OUT devient « désactivée » pendant la **Pulse time**, puis elle revient automatiquement à son état initial « activée ».

- **Pulse ON** : état initial de la sortie OUT : « désactivée ». Après la commande, l’état de la sortie OUT devient « activée » pendant la **Pulse time**, puis elle revient automatiquement à son état initial « désactivée ».

- **Toggle** : lorsque la condition est remplie, la sortie OUT passe à l’état opposé.
- <span class="trik-term"><span class="trik-term-app"><strong>Durée du pulse</strong> (Pulse time)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Pulse time, s</strong><span class="trik-term-note">)</span></span></span> : vous pouvez régler la durée de l’impulsion de 0 à 9999 secondes.

- <span class="trik-term"><span class="trik-term-app"><strong>Si</strong> (If)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Factor/Factor No.</strong><span class="trik-term-note">)</span></span></span> : choisissez l’événement (Zone, Sensor, Jamming, Sensor lost, iButton, Arm, Disarm, SMS received, Zone(follow), Stay, Sleep, AC lost, Low battery, Zone tamper) qui active la sortie OUT.

  - Des programmes horaires peuvent être affectés à une sortie OUT. Le programme indique quand la sortie doit être activée. Jusqu’à 10 programmes différents peuvent être préparés dans <span class="trik-term"><span class="trik-term-app"><strong>Planificateurs</strong> (Schedulers)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Scheduler tab</strong><span class="trik-term-note">)</span></span></span>.

- **Start when** : condition supplémentaire d’activation de la sortie OUT, selon l’événement.

- <span class="trik-term"><span class="trik-term-app"><strong>Valeur</strong> (Value)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Set value</strong><span class="trik-term-note">)</span></span></span> : selon la condition (SMS received, Temperature), une valeur (texte du SMS reçu, tension ou température) peut être indiquée. Si cette valeur est identifiée, l’action est exécutée. Le texte du SMS peut être délimité par des symboles %. Les symboles % servent à isoler, dans l’ensemble du SMS reçu, le mot-clé qui change l’état d’une sortie PGM.

**%.....%** : une partie du texte du SMS reçu doit correspondre au texte saisi entre les symboles % (p. ex. **%hoUSe%**. Le texte du SMS doit contenir le texte « **hoUSe** ». Exemple de SMS : **VacationhoUSe25864**).

**.....%** : le début du SMS reçu doit correspondre au texte saisi avant le symbole % (p. ex. **hoUSe%**. Le SMS doit commencer par le texte **« hoUSe »**. Exemple de SMS : **hoUSeddss**).

**%.....** : la fin du SMS reçu doit correspondre au texte saisi après le symbole %. (p. ex. **%hoUSe**. Le SMS doit se terminer par le texte **« hoUSe »**. Exemple de SMS : **1144hoUSe**).

Le texte du SMS est sensible à la casse.

**Contrôle** (Control)

=== "Protegus app"

    Ouvrez **PGM → Contrôle** (PGM → Control).

    <span class="trik-mob-pair">
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Protegus app, PGM, Control, haut de l'écran : fiche de l'appareil ; Entry/Exit control avec iButton activé, PGM Garden lights - SP3 9 I/O, PGM mode Pulse, Area action Arm/Disarm ; Wiegand 1 et Wiegand 2 avec Enabled et Code désactivés, PGM None, PGM mode Pulse, Area action None." src="./protegus-app/sp3-control-1-phone.webp" /><span class="trik-mob-pair__caption">Contrôle entrée/sortie</span></span>
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Protegus app, Control, bas de l'écran : Paradox keypad control avec Utility key 1 réglée sur Area statuses ; Utility key 2 avec PGM Garden lights - SP3 9 I/O, PGM mode Pulse ; Utility keys 3 à 6 avec PGM None, PGM mode Pulse." src="./protegus-app/sp3-control-2-phone.webp" /><span class="trik-mob-pair__caption">Contrôle par clavier Paradox</span></span>
    </span>


    Avec un clavier Crow, l’application affiche **Contrôle de sortie par clavier Crow** (Crow keypad output control) à la place des touches Paradox.

=== "TrikdisConfig"

    **Onglet « Control »**
    {: .trik-tab-title }

    <img alt="Fenêtre PGM de TrikdisConfig, onglet Control. Entry/Exit control liste les lecteurs iButton, Wiegand 1 (G/Y) et Wiegand 2 (IO). Paradox keypad control affiche Utility key 1 (1+2) réglée sur Area statuses ; les autres touches utilitaires visibles sont réglées sur None et Pulse." src="./image86.webp" style="width:7.086614173228346in;height:2.5118110236220472in" />

**Groupe de paramètres « Entry/Exit control »**

- **Reader** : les lecteurs qui peuvent être raccordés à la centrale sont indiqués.

- <span class="trik-term"><span class="trik-term-app"><strong>Activé</strong> (Enabled)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>En</strong><span class="trik-term-note">)</span></span></span> : permet au lecteur de commander la sortie PGM.

- **Code** : s’il est activé, vous pouvez exécuter une action (activer la sortie PGM ou commander la centrale) avec le code utilisateur.

- **PGM** : indiquez la sortie PGM que le lecteur commande. La sortie PGM doit être réglée en mode **Remote control**.

- **Mode PGM** (PGM mode) : définissez le mode de déclenchement de la sortie PGM (**Pulse** ou **Level**).

- **Action sur la partition** (Area action) : indiquez le changement du mode de protection de la centrale lorsqu’une clé iButton ou une carte RFID est présentée au lecteur.

**Groupe de paramètres « Paradox keypad control »**

- **Touche utilitaire** (Utility key) : un appui maintenu de 3 secondes sur les touches utilitaires déclenche la sortie PGM. La sortie PGM s’active pendant la durée de l’impulsion (si le mode de fonctionnement est **Pulse**) ou le niveau du signal de la sortie PGM change (si le mode de fonctionnement est **Level**).

**Planificateurs** (Schedulers)

=== "Protegus app"

    Ouvrez **PGM → Planificateurs** (PGM → Schedulers). Touchez l’heure d’un programme pour la modifier, son interrupteur pour l’activer, et sa flèche pour choisir les jours. Les jours de début et les jours d’arrêt se choisissent séparément.

    ![Protegus app, PGM, Schedulers : premier programme 19:00 à 23:00, activé, du lundi au dimanche ; les autres programmes visibles 00:00 à 00:00, désactivés, jours None.](./protegus-app/sp3-output-schedulers-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    **Onglet « Scheduler »**
    {: .trik-tab-title }

    <img alt="Fenêtre PGM de TrikdisConfig, onglet Scheduler. Chaque programme comporte les champs Enable, Start time et Stop time avec des cases Monday à Sunday distinctes. Les heures visibles sont 00:00 et les cases sont décochées." src="./image87.webp" style="width:7.086614173228346in;height:2.1141732283464565in" />

- **ID** : numéro du programme dans la liste.

- **Activer** (Enable) : active le programme.

- **Start time** : réglez l’heure d’activation de la sortie OUT (heure de début du programme).

- **Stop time** : réglez l’heure de désactivation de la sortie OUT (heure de fin du programme).
- **Mon – Sun** : vous pouvez cocher les jours de la semaine où la sortie OUT doit être activée ou désactivée.

**Thermostats**

=== "Protegus app"

    Ouvrez **PGM → Thermostats**, puis touchez un thermostat.

    ![Protegus app, PGM, Thermostats : Heating - SP3 8 I/O, Living room - Heat - Temperature 21.50 ; trois lignes None.](./protegus-app/sp3-thermostats-phone.webp){ .trik-mob-img }


    Les autres paramètres d’un thermostat apparaissent lorsque **Actif** (Active) est activé.

=== "TrikdisConfig"

    **Onglet « Thermostat »**
    {: .trik-tab-title }

    <img alt="Fenêtre PGM de TrikdisConfig, onglet Thermostat. Le tableau affiche ID, PGM No., Action, Active, Sensor No. et Temperature. Les thermostats visibles ont PGM No. N/A, Action Heat, aucune sonde active et Temperature 0." src="./image88.webp" style="width:7.086614173228346in;height:3.4173228346456694in" />

- **ID** : numéro du thermostat dans la liste.

- <span class="trik-term"><span class="trik-term-app"><strong>Sortie assignée</strong> (Assigned output)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>PGM No.</strong><span class="trik-term-note">)</span></span></span> : indiquez le numéro de la sortie PGM que le thermostat commande.

- **Action** : définissez le mode de fonctionnement du thermostat : chauffage ou refroidissement.

- **Actif** (Active) : s’il est activé, le thermostat fonctionne avec la sonde de température choisie selon la température définie.

- <span class="trik-term"><span class="trik-term-app"><strong>Capteur assigné</strong> (Assigned sensor)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Sensor No</strong><span class="trik-term-note">)</span></span></span> : affectez une sonde de température au thermostat.

- **Température** (Temperature) : réglez la température que le thermostat maintient.

**Onglet « SMS & Call reporting »** *Uniquement dans TrikdisConfig.*

<img alt="Fenêtre PGM de TrikdisConfig, onglet SMS & Call reporting. PGM 1 Event, PGM 1 Restore et les événements des sorties suivantes comportent des cases SMS et Call pour User 1 ; les cases visibles sont décochées." src="./image89.webp" style="width:7.086614173228346in;height:2.1023622047244093in" />

**Cet onglet n’est affiché que s’il y a au moins un numéro de téléphone d’utilisateur dans la fenêtre** ***[« Users & Reporting »](#Users_window)*.** Ces réglages ne sont possibles que pour les 8 premiers utilisateurs.

- **PGM** : indique le numéro de la sortie OUT et le type d’événement d’activation ou de désactivation (« Event » : événement d’activation de la sortie OUT et « Restore » : événement de désactivation de la sortie OUT).

- **User / SMS and Call** : choisissez les utilisateurs à informer par SMS et (ou) par appel téléphonique lorsque la sortie OUT est activée ou désactivée.

### Fenêtre Sensors <span id="59-sensors-window"></span>

**Capteurs** (Sensors)

=== "Protegus app"

    Ouvrez **Capteurs**. Le **Type de capteur** (Sensor type) se trouve en haut ; touchez un capteur dans la liste pour le régler.

    ![Protegus app, Sensors : Sensor type Dallas 1-Wire ; 1 Living room, Sensor on 1W input ; capteurs 2 à 8 Disabled.](./protegus-app/sp3-sensors-phone.webp){ .trik-mob-img }

    ![Protegus app, Sensor : Name Living room, Module type Sensor on 1W input, Serial No. 28FF6A1B3C160452, Max. temp. 30, Send event when max reached désactivé, Min. temp. 5, Send event when min reached désactivé, Delay 0 min.](./protegus-app/sp3-sensor-phone.webp){ .trik-mob-img }


    **Délai** (Delay) nécessite un firmware 1.15 ou supérieur.

=== "TrikdisConfig"

    <img alt="Fenêtre Sensors de TrikdisConfig. Le tableau des sondes comporte Module type, Serial No., Sensor name, Max, Min, High, Low et Delay. Le menu Sensor type ouvert propose Dallas 1-Wire et Humidity & Temperature (AM23xx series)." src="./image90.webp" style="width:7.086614173228346in;height:2.8622047244094486in" />

- **ID** : numéro de la sonde de température dans la liste.

- **Module type** : choisissez la sonde de température à affecter à l’ID.

- **Serial No.** : numéro de série de la sonde de température raccordée à la centrale.

- <span class="trik-term"><span class="trik-term-app"><strong>Nom</strong> (Name)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Sensor name</strong><span class="trik-term-note">)</span></span></span> : donnez un nom à la sonde de température.

- <span class="trik-term"><span class="trik-term-app"><strong>Temp. max.</strong> (Max. temp.)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Max</strong><span class="trik-term-note">)</span></span></span> : lorsque la valeur mesurée (température, humidité ou tension) est supérieure à ce réglage, un événement est généré. Pour qu’un événement soit généré, l’option <span class="trik-term"><span class="trik-term-app"><strong>Envoyer un événement quand le maximum est atteint</strong> (Send event when max reached)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>High</strong><span class="trik-term-note">)</span></span></span> doit être activée.

- <span class="trik-term"><span class="trik-term-app"><strong>Temp. min.</strong> (Min. temp.)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Min</strong><span class="trik-term-note">)</span></span></span> : lorsque la valeur mesurée est inférieure à ce réglage, un événement est généré. Pour qu’un événement soit généré, l’option <span class="trik-term"><span class="trik-term-app"><strong>Envoyer un événement quand le minimum est atteint</strong> (Send event when min reached)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Low</strong><span class="trik-term-note">)</span></span></span> doit être activée.

- <span class="trik-term"><span class="trik-term-app"><strong>Délai</strong> (Delay)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Delay, min</strong><span class="trik-term-note">)</span></span></span> : un événement est envoyé si la valeur mesurée par la sonde (Max ou Min) est dépassée pendant le délai défini. Le délai est saisi en minutes.

- **Type de capteur** (Sensor type) : choisissez le type de la sonde de température raccordée (Dallas 1Wire : jusqu’à 8 sondes de température de ce type peuvent être raccordées. Si des sondes Dallas sont choisies, elles sont associées automatiquement ; <span class="trik-term"><span class="trik-term-app"><strong>Humidité et température (séries AM23xx)</strong> (Humidity and temperature (AM23xx series))</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Humidity & Temperature</strong><span class="trik-term-note">)</span></span></span> : une sonde de température et d’humidité AM2301 peut être raccordée. Si la sonde Humidity & Temperature est utilisée, elle doit être affectée manuellement dans **Module type**).

### Fenêtre System events <span id="510-system-events-window"></span>

**Événements** (Events)

=== "Protegus app"

    Ouvrez **Événements système** (System events). L’interrupteur de la ligne d’un événement l’active ; touchez la flèche pour ouvrir **Envoyer le rapport au TLS** (Report to CMS), **Envoyer un rapport vers le cloud** (Report to cloud) et **Code CID** (CID code).

    ![Protegus app, System events, premiers événements : Low battery CID code 302, Periodic test 602, Arm/Disarm 401, RS485 fault 333, High temperature 158, Low temperature 159, Temperature sensor lost 380, GSM jamming 344, AC fault 301, Partial ARM 456, tous activés.](./protegus-app/sp3-events-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    **Onglet « Events »**
    {: .trik-tab-title }

    <img alt="Fenêtre System events de TrikdisConfig, onglet Events. Le tableau liste Event name, Enable, CMS, Prot., CID Code, SMS event text et SMS restore text. Les événements visibles comprennent Low Battery, Periodic test, Arm/Disarm, RS485 fault, High temperature et Low temperature." src="./image91.webp" style="width:7.086614173228346in;height:2.468503937007874in" />

- **ID** : numéro de l’événement dans la liste.

- **Nom de l’événement** (Event name) : nom de l’événement.

- **Activer** (Enable) : active la détection de l’événement et la génération de l’événement transmis.

- <span class="trik-term"><span class="trik-term-app"><strong>Envoyer le rapport au TLS / Envoyer un rapport vers le cloud</strong> (Report to CMS / Report to cloud)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>CMS / Prot.</strong><span class="trik-term-note">)</span></span></span> : les événements choisis sont envoyés au CTS et (ou) au cloud Protegus.

- <span class="trik-term"><span class="trik-term-app"><strong>Code CID</strong> (CID code)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>CID Code</strong><span class="trik-term-note">)</span></span></span> : code Contact ID de l’événement.

- **SMS event text** : texte du SMS de l’événement. *Uniquement dans TrikdisConfig.*

- **SMS restore text** : texte du SMS de rétablissement de l’événement. *Uniquement dans TrikdisConfig.*

**Onglet « SMS & Call reporting »** *Uniquement dans TrikdisConfig.*

<img alt="Fenêtre System events de TrikdisConfig, onglet SMS & Call reporting. Les lignes Event et Restore, dont Battery low et Battery restore, comportent des cases SMS et Call pour User 1 ; les cases visibles sont décochées." src="./image92.webp" style="width:7.086614173228346in;height:2.4606299212598426in" />

Cet onglet n’est affiché que s’il y a au moins un numéro de téléphone d’utilisateur dans la fenêtre [*« Users & Reporting »*](#Users_window).

- **ID** : numéro et mot d’identification (*Event*, *Restore*) de l’événement.

- **Event SMS text** : texte utilisé dans les SMS d’événements.

- **User / SMS and Call** : choisissez comment les utilisateurs sont informés de chaque événement : par SMS et (ou) par appel téléphonique.

### Fenêtre Events log <span id="511-events-log-window"></span>

**Journal d’événements** (Events log)

=== "Protegus app"

    Ouvrez **Journal d’événements** et touchez **Lire le journal** (Read log). L’événement le plus récent est en haut, avec son code et son heure. Si la centrale n’utilise pas le code administrateur par défaut, l’application le demande. **Effacer le journal** (Clear log) n’est affiché qu’aux utilisateurs autorisés à modifier les paramètres.

    ![Protegus app, Events log : boutons Read log et Clear log ; événements 8 à 1, du plus récent au plus ancien : System 1 disarmed. User No.1 à 2026-10-07 07:40:55, Periodic test, Input restore. IN3, Alarm in input IN3, System 1 armed. User No.1, AC restore, AC fault, et System 1 disarmed. User No.2 à 2026-10-06 07:45:12.](./protegus-app/sp3-eventlog-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    <img alt="Fenêtre Events Log de TrikdisConfig. Les boutons Read Log et Clear Log se trouvent au-dessus d'un tableau avec les colonnes Event No., Time, CID et Event definition. Les entrées visibles comprennent WiFi trouble, AC fault, SIM trouble et des alarmes d'entrées." src="./image93.webp" style="width:7.086614173228346in;height:2.645669291338583in" />

- Bouton <span class="trik-term"><span class="trik-term-app"><strong>Lire le journal</strong> (Read log)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Read Log</strong><span class="trik-term-note">)</span></span></span> : commande de lecture du journal des événements dans la mémoire du dispositif.

- <span class="trik-term"><span class="trik-term-app"><strong>Effacer le journal</strong> (Clear log)</span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig : </span><strong>Clear Log</strong><span class="trik-term-note">)</span></span></span> : commande d’effacement des entrées du journal des événements dans la mémoire du dispositif.

- Chaque entrée indique son numéro, l’événement, son code et l’heure. Le journal des événements peut afficher jusqu’à 1000 événements enregistrés dans la mémoire de la « FLEXi » SP3.

### Rétablissement des paramètres d’usine

Pour rétablir les paramètres d’usine de la centrale, cliquez sur le bouton **Restore** de TrikdisConfig.

<img alt="Zone Default settings de TrikdisConfig avec le bouton Restore en surbrillance. Le champ IMEI/Unique ID et la barre d'état du dispositif sont visibles ; les identifiants propres au dispositif sont omis." src="./image94.webp" style="width:7.086614173228346in;height:1.1023622047244095in" />

### Configuration à distance

!!! warning "Important"
    La configuration à distance ne fonctionne que si :

    1.  La carte SIM insérée est activée et son code PIN est saisi ou désactivé, ou le dispositif est connecté à un réseau Wi-Fi ;

    2.  Le « cloud Protegus » est activé. La procédure d’activation du cloud est décrite à la section 5.4 « Fenêtre Users & Reporting » ;

    3.  L’alimentation est raccordée (le voyant « **PWR** » clignote en vert) ;

    4.  La centrale est enregistrée sur le réseau (le voyant « **NET** » doit être vert fixe lorsqu’elle est connectée au réseau mobile ; et (ou) le voyant « **MOD** » doit être vert fixe lorsqu’elle est connectée au réseau Wi-Fi).
1.  Lancez le programme de configuration TrikdisConfig.

2.  Dans la section « **Remote access** », saisissez le numéro « **IMEI/Unique ID** » de la centrale. Ce numéro figure sur le dispositif et sur l’étiquette de l’emballage.

<img alt="Section Remote access de TrikdisConfig. Le champ Unique ID et le bouton Configure sont mis en évidence pour la connexion à une centrale." src="./image72.webp" style="width:7.086614173228346in;height:2.141732283464567in" />

3. (Facultatif) Dans le champ « **System name** », saisissez le nom souhaité pour la « FLEXi » SP3 portant cet Unique ID.

2.  Appuyez sur « **Configure** ».

3.  Dans la nouvelle fenêtre qui s’ouvre, cliquez sur **Read [F4]**. Si nécessaire, saisissez le code administrateur ou installateur. Pour enregistrer le mot de passe, sélectionnez « **Remember password** ».

4.  Effectuez les réglages nécessaires puis, une fois terminé, cliquez sur **Write [F5]**.

### Test de fonctionnement de la centrale

Lorsque la configuration et l’installation sont terminées, effectuez un contrôle du système :

1\. Générez un événement :

\- en armant/désarmant le système avec le clavier de la centrale ;

\- en déclenchant l’alarme d’une zone lorsque le système d’alarme est armé.

2\. Assurez-vous que l’événement arrive au CTS (centre de télésurveillance) et (ou) est reçu dans l’application Protegus2.

3\. Pour tester les sorties de la centrale, activez-les à distance et vérifiez leur fonctionnement.

4\. Si la centrale doit être commandée à distance, armez/désarmez le système d’alarme à distance avec l’application Protegus2.

### Mise à jour du firmware

!!! note
    Après le raccordement de la « FLEXi » SP3 à TrikdisConfig, le programme propose automatiquement de mettre à jour le firmware si une mise à jour est disponible. Une connexion Internet est nécessaire pour cette fonction. / Si un logiciel antivirus est installé sur votre ordinateur, il peut bloquer la fonction de mise à jour automatique du firmware. Dans ce cas, vous devrez reconfigurer votre logiciel antivirus.
Le firmware de la « FLEXi » SP3 peut aussi être mis à jour ou modifié manuellement. Tous les paramètres précédents de la « FLEXi » SP3 restent inchangés après une mise à jour. Si le firmware est installé manuellement, il peut être remplacé par une version plus récente ou plus ancienne.

Procédez ainsi :

1.  Lancez ***TrikdisConfig**.*

2.  Raccordez la « FLEXi » SP3 à un ordinateur avec un câble USB Mini-B (cartes SP3_8xx : USB Type-C) ou connectez-vous à la « FLEXi » SP3 à distance. Si une version plus récente du firmware est disponible, le programme propose automatiquement de l’installer.

3.  Ouvrez la fenêtre **Firmware** de TrikdisConfig.

<img alt="Fenêtre Firmware de TrikdisConfig : le champ Open firmware file est vide, avec un bouton Open firmware et un bouton Update (F12) désactivé. La barre de progression indique 0 %." src="./image95.webp" style="width:7.086614173228346in;height:2.940944881889764in" />

4. Cliquez sur le bouton **Open firmware** et choisissez le fichier de firmware requis.

2.  Cliquez sur le bouton **Update [F12]**.

3.  Attendez la fin des mises à jour.

Une fois la configuration terminée, cliquez sur le bouton **Write [F5]** et débranchez le câble USB.

## Garantie et limitation de responsabilité

La centrale bénéficie d’une garantie de 24 mois à compter de la date de vente-achat. Pendant la durée de la garantie, la réparation gratuite est assurée pour les défauts imputables au fabricant.

La garantie est valable si la centrale a été installée par du personnel qualifié conformément aux instructions du présent document et à la réglementation applicable à l’installation du matériel électrique, et utilisée conformément aux instructions du présent document et à la réglementation applicable à la sécurité d’utilisation du matériel électrique.

La centrale doit être retournée en réparation dans l’emballage du fabricant, accompagnée d’un rapport de défaut indiquant la nature de la panne.

À l’expiration de la garantie, la maintenance technique et les réparations de la centrale sont effectuées aux frais de l’acheteur.

La garantie peut prendre fin prématurément si :

- du personnel non autorisé a réparé ou tenté de réparer la centrale ;

- la centrale a été utilisée à une autre fin que celle pour laquelle elle est destinée ;

- la centrale a été stockée et (ou) installée dans des locaux inadaptés, aux conditions climatiques incompatibles ou à l’environnement chimique agressif ;

- la centrale a été endommagée mécaniquement et (ou) intentionnellement ;

- la centrale a été endommagée par un cas de *force majeure* (foudre, etc.).

Le fabricant n’est pas responsable :

- des dysfonctionnements de la centrale si elle est installée ou utilisée en non-conformité avec son manuel ;

- des dysfonctionnements de la centrale si leur cause est une panne ou une perte de connectivité GSM/GPRS/Internet, ou des dysfonctionnements du réseau de l’opérateur ;

- de la restriction ou de l’interruption des services de connectivité GSM/GPRS/Internet de la centrale pour l’acheteur ou l’utilisateur, et n’indemnise pas l’acheteur ou l’utilisateur des dommages matériels ou immatériels qui en résultent ;

- de la restriction ou de l’interruption du service d’alimentation électrique de la centrale pour l’acheteur ou l’utilisateur, et n’indemnise pas l’acheteur ou l’utilisateur des dommages matériels ou immatériels qui en résultent ;

- d’un cambriolage, d’un incendie des locaux ou de toute autre perte subie par l’acheteur ou l’utilisateur de la centrale, et n’indemnise pas l’acheteur ou l’utilisateur des dommages matériels ou immatériels qui en résultent.

## Consignes de sécurité

Lisez attentivement ce manuel avant d’utiliser la centrale.

La centrale « FLEXi » SP3 est un appareil électrique : elle ne doit donc être installée et entretenue que par du personnel qualifié, conformément aux instructions du présent document et à la réglementation applicable à l’installation du matériel électrique.

L’alimentation de la centrale doit être coupée pendant l’installation !

La centrale doit être installée dans un emplacement à accès restreint à l’intérieur des locaux, à distance de sécurité des équipements électroniques sensibles. La centrale n’est pas résistante aux vibrations, aux autres actions mécaniques, à l’humidité ni aux environnements chimiques agressifs. La centrale répond aux exigences applicables à la classe d’environnement II de la norme EN 50131.

!!! warning

    Les boîtiers, transformateurs, batteries et équipements de programmation utilisés doivent répondre aux exigences de sécurité de la norme EN 60950.
    
    Le dispositif est alimenté par un réseau de 230 V, 50 Hz, au travers d’un transformateur abaisseur de classe II qui ramène la tension à 16 -- 18 V, ou par une alimentation 16 -- 24 V DC. Une batterie 12 V d’au moins 7 Ah sert d’alimentation de secours. La consommation dépend de la puissance des dispositifs externes raccordés.
    
    Un disjoncteur de sécurité bipolaire doit être installé dans le circuit d’alimentation pour la protection. L’intervalle entre les contacts d’ouverture doit être d’au moins 3 mm. Le disjoncteur de sécurité doit être installé à un endroit connu des spécialistes qui entretiennent la centrale.
    
    Pour déconnecter la centrale du réseau électrique :
    
    - du réseau secteur : coupez le disjoncteur de sécurité ;
    
    - de la batterie : débranchez les bornes.
