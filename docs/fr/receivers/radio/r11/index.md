---
pdf: r11-original.pdf
---

# Récepteurs radio R11 / R11U

<div style="text-align: center;">
  <img src="./image1.webp" alt="Vue de face du récepteur radio TRIKDIS R11 : connecteur d'antenne, voyants NETWORK, DATA et POWER, et bornier latéral." style="width: 100%; max-width: 600px;">
</div>

Les récepteurs radio R11 et R11U font partie du système de protection radio RAS-3. Ils reçoivent et décodent les messages codés transmis par voie radio dans la bande VHF (R11) ou UHF (R11U). Les signaux émis selon le système de codage RAS-3 sont reçus et décodés par ces récepteurs.

## Fonctionnement et principales caractéristiques

Le récepteur R11 (R11U) est un récepteur superhétérodyne à double conversion, avec identification numérique du signal reçu. Le signal reçu et identifié est traité, puis transmis en sortie.

Un microcontrôleur traite les signaux reçus. Il identifie le signal émis et génère un message de forme et de structure définies. Le message est filtré, puis transmis avec les attributs définis par le port série au logiciel de télésurveillance ou à d’autres modules de transmission compatibles. Le récepteur dispose de filtres qui permettent de filtrer les messages selon :

- les sous-systèmes du système de codage ;
- la voie de communication ;
- la séquence des numéros d’abonné ;
- le délai de répétition des messages identiques.

Le récepteur mesure le niveau du signal reçu, enregistre la voie de communication et transmet toutes ces informations dans le signal de sortie.

Le récepteur génère des messages de service et les transmet vers les sorties. Ces messages peuvent être affichés dans le logiciel de télésurveillance ou transmis par un canal de communication.

Le récepteur est équipé d’un port série RS232. Les informations reçues par ce port peuvent être retransmises par voie radio.

## Caractéristiques techniques

1. Le récepteur radio R11 fonctionne dans la bande VHF de 146 à 174 MHz.
2. Le récepteur radio R11U fonctionne dans la bande UHF de 430 à 470 MHz.
3. Les paramètres radioélectriques du récepteur sont conformes aux exigences de la norme EN 300 113.
4. La sensibilité des récepteurs R11 et R11U est au moins de 1 μV, pour 80 % de messages correctement reçus. Les autres paramètres radioélectriques figurent dans le tableau 1.
5. Le récepteur mesure la puissance du signal reçu et lui attribue un niveau. La correspondance entre niveaux et signal figure dans le tableau 2.
6. Les messages reçus sont transmis par le port série RS232 au logiciel de télésurveillance, ou par le bus MCI aux dispositifs de transmission compatibles. Les messages de sortie indiqués dans l’annexe A sont envoyés au logiciel de télésurveillance. La mémoire tampon des messages non envoyés conserve jusqu’à 300 derniers messages. Les paramètres d’échange de données sont définis lors du réglage des paramètres de fonctionnement du récepteur.
7. Le récepteur dispose de deux entrées destinées à l’envoi indépendant de messages. Type d’entrées : NF/NO/RFL = 2,2 kΩ.
8. Les récepteurs R11 et R11U sont alimentés en 12,6 V DC. La plage de tension admissible est de 11 à 15 V. Le courant consommé ne dépasse pas 150 mA.
9. Les récepteurs fonctionnent à une température ambiante de -10 °C à +55 °C et jusqu’à 90 % d’humidité relative à +20 °C.
10. Les dimensions hors tout du module récepteur ne dépassent pas 200 x 110 x 38 mm.
11. Le poids du récepteur est d’au plus 0,2 kg.

**Tableau 1.**

| Paramètre | Valeur |
|-----------|-------|
| Modulation | fréquence à bande étroite |
| Excursion maximale | ±3 kHz |
| Résistance d’entrée du récepteur | 50 Ω |
| Espacement des canaux de communication | 12,5 kHz |
| Erreur maximale de réglage de la fréquence de fonctionnement | ±200 Hz |
| Sélectivité minimale du canal adjacent | 60 dB |
| Sélectivité minimale du canal image | 70 dB |
| Débit de transmission des données sur le canal radio | 2,4 kb/s |

**Tableau 2.**

| Niveau | Tension d’entrée μV | Puissance du signal, dBm | Niveau | Tension d’entrée μV | Puissance du signal, dBm |
|-------|------------------|----------------------|-------|------------------|----------------------|
| 0 | 1 | -107 | 8 | 40 | -75 |
| 1 | 1,585 | -103 | 9 | 63 | -71 |
| 2 | 2,5 | -99 | A | 100 | -67 |
| 3 | 4 | -95 | B | 158 | -63 |
| 4 | 6,3 | -91 | C | 250 | -59 |
| 5 | 10 | -87 | D | 400 | -55 |
| 6 | 16,85 | -83 | E | 630 | -51 |
| 7 | 25 | -79 | F | 1000 | -47 |

> [!NOTE]
> Ces niveaux diffèrent du tableau des niveaux du système RAS-2M !

## Vue d’ensemble et schéma de raccordement

![Extrémité du récepteur R11 : trois voyants, un port USB, un petit bouton RESET et le connecteur d’antenne.](./image4.webp)

| Élément | Description |
|---------|-------------|
| Voyants de fonctionnement | LED d’état en face avant |
| Port d’antenne | Connecteur d’antenne RF |
| Port de sortie RS232 | Sortie des données série |
| Bus MCI | Connecteur du bus MCI |

![Autre extrémité du récepteur R11 : connecteur RS232 et bornier vert du bus MCI.](./image6.webp)

Le port USB et le bouton RESET se trouvent sur la face arrière. \* L’affectation des bornes du bus MCI figure dans le tableau 3.

**Tableau 3.**

| Borne | Fonction |
|----------|---------|
| PGM2 | Réservée pour un usage ultérieur |
| PGM1 | Réservée pour un usage ultérieur |
| IN2 | 2e entrée (coupure secteur) |
| IN1 | 1re entrée (autoprotection) |
| GND | Conducteur commun |
| MCI | Bus MCI |
| GND | Conducteur commun pour le raccordement de l’alimentation |
| +E | Pour le raccordement de la tension d’alimentation +12,6 V |

## Signalisation lumineuse

Les voyants indiquent le fonctionnement du récepteur. Leur signification est donnée dans le tableau 4.

![Gros plan des trois voyants de fonctionnement du récepteur R11, nommés NETWORK, DATA et POWER.](./image7.webp)

**Tableau 4.**

| Voyant | Fonctionnement | Description |
|-----------|-----------|-------------|
| « Network » | Vert clignotant | Réception d’un message par le canal radio |
| « Network » | Jaune fixe | Le niveau de bruit de fond du canal de communication est dépassé |
| « Data » | Vert fixe | Des messages n’ont pas encore été envoyés |
| « Data » | Vert et rouge fixes simultanément | La mémoire tampon de sortie est saturée |
| « Power » | Vert clignotant | La tension d’alimentation est suffisante |
| « Power » | Jaune clignotant | La tension d’alimentation est faible (inférieure à 11,5 V) |
| « Power » | Vert et rouge clignotant alternativement | Le port USB, seul raccordé, sert à la programmation |

## Préparation du récepteur

Marche à suivre :

1. Réglez les paramètres de fonctionnement requis. Les récepteurs radio sont livrés avec les paramètres définis selon les exigences convenues dans la commande ;
2. Installez le récepteur à l’emplacement prévu ;
3. Raccordez l’antenne ;
4. Raccordez l’alimentation et les périphériques (logiciel de télésurveillance ou modules de transmission) ;
5. Vérifiez le fonctionnement du récepteur.

## Réglage des paramètres de fonctionnement

Les paramètres de fonctionnement se règlent avec le logiciel R11config v130226, l’ordinateur et le récepteur étant reliés par un câble USB. Le logiciel et la modification des paramètres sont accessibles aussi bien avec l’alimentation externe activée qu’avec une alimentation par le port USB.

<img alt="Fenêtre About de R11config : version 130226 et bouton OK." src="./image8.webp" style="width:1.6145833333333333in;height:1.2604166666666667in" />

Lancez le logiciel R11config. Dans la fenêtre qui s’ouvre :

1. Saisissez le mot de passe Admin 1234 au clavier de l’ordinateur, puis cliquez sur [Enter]

    ![Fenêtre principale de R11config : champ Password, boutons Device info, Read, Write, Open et Save, et sections Main, Filters, Outputs et Settings. La barre d’état comporte les champs Device, SN, BL ver. et FW ver.](./image10.webp)

    En bas de la fenêtre s’affichent : le type d’équipement **Device**, le numéro de série **SN**, la version du bootloader **BL ver.** et la version du firmware **FW ver.**

    Si le mot de passe est inconnu, le type du récepteur et les versions du logiciel et du firmware s’affichent après un clic sur [Device info].

    <img alt="Fenêtre Setup de R11config : Port COM7, Baud rate 115200, Data bits 8, Stop bits 1, Parity None et Flow control None." src="./image11.webp" style="width:1.2631944444444445in;height:1.301388888888889in" /> <img alt="Fenêtre Main de R11config avant la lecture des paramètres du récepteur. Le bouton Read est disponible ; Repeater Mode est décoché, et les champs Frequency et Transmitter ID sont vides." src="./image12.webp" style="width:3.3020833333333335in;height:2.2395833333333335in" />

    Paramètres du port USB dans la colonne **Settings**.

2. Lisez les paramètres du récepteur en cliquant sur [Read].

3. Réglez (Repeater mode), (Frequency) et (Transmitter ID) dans la rubrique **Main** du logiciel. Avec Account ID, les messages sont attribués selon le numéro d’objet de l’émetteur ; avec Transmitter SN, selon le numéro de série de l’émetteur ; avec Transmitter SN + Account ID, selon les deux numéros.

    <img alt="Fenêtre Main de R11config après la lecture du récepteur : Repeater Mode est décoché, Frequency est DR et Transmitter ID est Account ID." src="./image13.webp" style="width:5.145833333333333in;height:3.4791666666666665in" />

4. Réglez les paramètres de filtrage requis dans la rubrique **Filters** du logiciel.

    <img alt="Fenêtre Filters de R11config : Time filter, Deaf time de 10 s ; RF code RAS-3 et sous-systèmes 0 à 15 cochés. Le premier filtre Account ID va de 0000 à FFFF et le premier filtre Repeater va de 09 à 00." src="./image14.webp" style="width:5.239583333333333in;height:3.5520833333333335in" />

    - **Time filter** – durée de tolérance pour un même message ;
    - **RF code** – cochez la case de réception des messages du système de codage RAS-3 ;
    - **Subsystem** – cochez la case de réception du sous-système voulu ;
    - **Account ID filter** – séquences de numéros d’objet à recevoir ;
    - **Repeater filter** – séquences de numéros de répéteur voulues.

5. Réglez les paramètres de sortie vers le logiciel de télésurveillance ou les modules de transmission dans la rubrique **Reports** du logiciel.

    a) Pour une transmission des messages au logiciel de télésurveillance Monas MS :

    <img alt="Fenêtre Reports de R11config : Output Protocol MONAS-3, Receiver Number 9, Line Number 9, HB time 30 s, RF Noise Max 3 et Event TO 5 min. RS232 est réglé sur Out avec Baud Rate 9600 ; MCI Active est décoché." src="./image15.webp" style="width:5.34375in;height:3.6145833333333335in" />

    Réglez Out Protocol, Receiver Number, Line Number, HB time et Baud Rate pour RS232.

    b) Choisissez les messages de service à envoyer. Cochez-les dans la case **Active**. Saisissez le numéro d’abonné requis, le numéro du récepteur et les codes d’événement. Les codes d’événement recommandés figurent dans l’annexe B.

    <img alt="Fenêtre de modification d'un événement de R11config : le champ Event contient un code, Active est coché et Hex est décoché." src="./image16.webp" style="width:3.3125in;height:0.9479166666666666in" />

    c) Pour une transmission des messages aux modules de transmission (Repeater Mode) :

    <img alt="Fenêtre Reports de R11config : Output Protocol MONAS-3D, Receiver Number 9, Line Number 9 et HB time 30 s. RS232 est sur Off. MCI Active est coché, Self Address est 0 et Baud Rate est 9600 ; la première ligne d'appareil indique Transmitter 1, Address 1, Tx TO 15 et No Dupl. Off." src="./image17.webp" style="width:5.458333333333333in;height:3.6979166666666665in" />

    Réglez Out Protocol, Receiver Number et Line Number, cochez la case **Active** pour activer le bus MCI, puis réglez Baud Rate. Indiquez l’adresse propre (Self Address), dont la valeur numérique doit être inférieure à celle des modules de transmission raccordés.

    d) Indiquez la séquence des modules de transmission, leurs adresses, le délai d’attente de réponse **Ack TO**, le retard d’envoi éventuel **Tx TO** et l’ignorance des messages retransmis **No Dupl**.

    <img alt="Fenêtre des paramètres d'un appareil MCI de R11 : Type Transmitter 1, Address 1, Tx TO 15 et No Dupl. Off." src="./image18.webp" style="width:3.375in;height:1.3958333333333333in" />

    Le retard d’envoi Tx TO sert à retarder le signal émis dans le système radio. Sa valeur numérique est un multiple de 250 ms.

    L’ignorance des messages retransmis No Dupl. est à activer lorsque plusieurs répéteurs radio fonctionnent dans le système et qu’il faut réduire le nombre de messages envoyés sur le canal (problème d’occupation du canal radio).

6. Réglez les paramètres des entrées et les codes d’événement dans la rubrique **Inputs/Outputs** du logiciel.

    <img alt="Fenêtre Inputs/Outputs de R11config : le tableau Inputs montre l'entrée 1 en NC avec Delay 320 ms et l'entrée 2 en NC avec Delay 600000 ms. Les champs Event Code et Restore Code sont renseignés sur les deux lignes." src="./image19.webp" style="width:5.354166666666667in;height:1.21875in" />

    - **Input Type** – indiquez le type d’entrée ;
    - **Delay** – indiquez le temps de réaction de l’entrée ;
    - **Event Code** – code d’événement et numéro d’objet émetteur après activation de l’entrée ;
    - **Restore Code** – code d’événement et numéro d’objet émetteur après rétablissement de l’entrée.

    <img alt="Fenêtre de modification d'une entrée de R11config : Input Type NC et Delay 600000 ms. Event Code et Restore Code sont renseignés ; les deux cases Hex sont décochées." src="./image20.webp" style="width:3.3125in;height:1.59375in" />

7. Dans la rubrique **Settings** du logiciel, vous pouvez saisir de nouvelles fréquences ou supprimer les fréquences existantes.

    <img alt="Fenêtre Settings de R11config : le tableau Radio Frequencies liste DR à 146625000 Hz, DV à 147000000 Hz et DZ à 167000000 Hz, avec les boutons Add et Delete." src="./image21.webp" style="width:5.4375in;height:1.4479166666666667in" />

    Les paramètres du récepteur peuvent être enregistrés dans l’emplacement indiqué sur l’ordinateur en cliquant sur le bouton [Save], puis réutilisés pour régler d’autres récepteurs. Pour les rappeler, cliquez sur [Open] et indiquez l’emplacement des données.

    Cliquez sur [Exit] pour quitter le logiciel de réglage.

## Annexe A — Signal de sortie du récepteur sur le port série RS232

**a) Avec le protocole de sortie Monas3 :**

```
TD1001017_***010532_3D025218_E13002027_120514/153241
```

où :

- `TD` – symbole de début
- `10` – type/sous-type de message (Contact ID)
- `01` – récepteur n° 01
- `01` – ligne n° 01
- `7` – niveau du signal 7
- `**` – numéro de répéteur (réception directe)
- `*` – niveau dans le répéteur (aucun)
- `010532` – émetteur n° 010532
- `3D` – message n° 61 (3D en hexadécimal) de l’objet n° 010532
- `025218` – sous-système 02 / Account ID 5218
- `E13002027` – données Contact ID
- `12` – année 12, `05` – mois 05, `14` – jour 14
- `15` – heure 15, `32` – minute 32, `41` – seconde 41

**b) Avec le protocole de sortie Surgard MLR2-DG :**

```
5011 181234E14401002
```

où :

- `5` – type de message
- `01` – numéro de récepteur
- `1` – numéro de ligne
- `18` – type de protocole
- `1234` – numéro d’objet
- `E` – classificateur CID
- `144` – code d’événement CID
- `01` – numéro de sous-groupe CID
- `002` – emplacement de l’événement CID

## Annexe B — Codes d’événement recommandés pour les messages de service

**Format du code d’événement R11 :**

```
1401FFFF12345601001234********0330199000
```

où `1234` = numéro d’objet (8191), `03` = événement/rétablissement, `301` = code d’événement, `99` = sous-groupe, `000` = emplacement.

| Événement | Code RAS-3D | ECID | Remarque |
|-------|-------------|------|------|
| Power ON | 0330199000 | R301 99 000 | ne pas envoyer |
| Low Battery | 0130299000 | E302 99 000 | envoyer |
| Low Battery Restore | 0330299000 | R302 99 000 | envoyer |
| High RF Noise | 0135599000 | E355 99 000 | envoyer |
| RF Noise Restore | 0335599000 | R355 99 000 | envoyer |
| Cfg. Change | 0362899000 | R628 99 000 | envoyer |
| Time fault | 0170099000 | E700 99 000 | ne pas envoyer |
| Time Set | 0370099000 | R700 99 000 | ne pas envoyer |
| MCI Error | 0171299000 | E712 99 000 | ne pas envoyer |
| MCI Restore | 0371299000 | R712 99 000 | ne pas envoyer |
| RS232 Error | 0171399000 | E713 99 000 | ne pas envoyer |
| RS232 Restore | 0371399000 | R713 99 000 | ne pas envoyer |
| CRC Error | 0130799000 | E307 99 000 | ne pas envoyer |
| Transmitter PING | — | E770 99 00X (X = période PING suivante) | ne pas envoyer |
