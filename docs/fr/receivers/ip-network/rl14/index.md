---
pdf: rl14-original.pdf
---

# Récepteur IP/SMS RL14

<div style="text-align: center;">
  <img src="./image1.webp" alt="Vue de face du récepteur IP TRIKDIS RL14, au format rack." style="width: 100%; max-width: 700px;">
</div>

## Consignes de sécurité

Le récepteur IP/SMS RL14 est un appareil électrique : son installation est réservée à des spécialistes qualifiés, qui doivent suivre le présent manuel.

Le récepteur IP/SMS RL14 doit être utilisé conformément au présent manuel.

## Garantie

Conformément au manuel d’utilisation du récepteur et à la réglementation générale relative à l’installation des équipements électriques, le fabricant accorde une garantie de 24 mois sur le produit installé et utilisé. La garantie prend effet à la date du contrat de vente et d’achat du produit, c’est-à-dire à la date d’émission de la facture ou du ticket de caisse.

## À propos du récepteur

Le récepteur IP/SMS RL14 est destiné aux centres de télésurveillance. Il reçoit les messages envoyés par les transmetteurs Trikdis en protocoles TCP/UDP ou par SMS. Après traitement des messages reçus, il transmet les données au logiciel de télésurveillance par le réseau local (LAN) ou par le port RS232.

## Fonctionnalités du récepteur

Le récepteur intègre un ordinateur industriel qui exécute le logiciel IPcom v4 sous le système d’exploitation Linux. Le logiciel IPcom v4 traite le trafic de messages reçu 1) par la carte réseau du récepteur, 2) par le récepteur SMS intégré, 3) par l’entrée RS232 du récepteur.

La carte réseau reçoit les messages envoyés en protocoles TCP/UDP. Le récepteur SMS reçoit les messages envoyés en codes Contact ID. Le port RS232 reçoit les codes Contact ID en protocole Sugard MRL-DG.

Les fonctionnalités du récepteur sont définies par la licence, qui détermine les paramètres du logiciel IPcomControl v4. Les paramètres du récepteur se définissent dans IPcomControl v4, qui doit être installé sur un ordinateur sous MS Windows situé dans le même réseau que le récepteur.

Plusieurs canaux de réception et plusieurs ports de transmission vers le logiciel de télésurveillance sont disponibles. Les fonctionnalités et les caractéristiques physiques de ces canaux et ports se définissent lors de la configuration du récepteur.

**Réception des messages :**

| Reçoit les messages en protocoles TCP/IP ou UDP/IP envoyés par les transmetteurs GPRS TRIKDIS G10, G10C, G10T, G10D via les canaux GPRS et/ou SMS. / **Remarque :** pour recevoir des messages par le canal SMS, une carte SIM de format standard d’un opérateur mobile au choix doit être insérée dans le logement de carte SIM du récepteur SMS intégré. |
|----|
| Reçoit les messages en protocoles TCP/IP ou UDP/IP envoyés par les transmetteurs Ethernet TRIKDIS E10, E10C, E10T via les réseaux Internet filaires. |
| Reçoit les messages en protocoles TCP/IP ou UDP/IP envoyés par les transmetteurs GPRS TRIKDIS G10F, FireCom via les canaux GPRS et/ou SMS. / **Remarque :** pour recevoir des messages par le canal SMS, une carte SIM de format standard d’un opérateur mobile au choix doit être insérée dans le logement de carte SIM du récepteur SMS intégré. |
| Reçoit les messages en protocoles TCP/IP ou UDP/IP envoyés par les centrales TRIKDIS CG3 et SP131 via les canaux GPRS et/ou SMS. / **Remarque :** pour recevoir des messages par le canal SMS, une carte SIM de format standard d’un opérateur mobile au choix doit être insérée dans le logement de carte SIM du récepteur SMS intégré. |
| Reçoit les messages en protocoles UDP/IP envoyés par les répéteurs TRIKDIS RR-GSM et R-IP12. |
| Reçoit les messages envoyés par des récepteurs d’autres fabricants raccordés à l’entrée RS232. |

## Caractéristiques techniques

| Paramètre | Description |
|-----------|-------------|
| Nombre de transmetteurs IP | Illimité |
| Nombre de canaux de réception | La licence initiale autorise deux canaux |
| Protocoles de communication | TCP/UPD TRK-3, TRK-6, TRK-7 |
| Port physique de la carte réseau | RJ-45 (FastEthernet 10/100) |
| Modem du récepteur SMS intégré | GSM 850/ 900/ 1800/ 1900 MHz |
| Type de carte SIM du récepteur SMS intégré | Standard, non fournie avec le récepteur |
| Fonction des ports RS232 | Configurable en ENTRÉE ou en SORTIE pour le transfert des données |
| Nombre de ports RS232 | 3 |
| Protocoles de sortie des données | Surgard MLR2-DG, Monas3 |
| Type physique des ports RS232 | Connecteur mâle DB9 |
| Configuration et supervision du fonctionnement | Ordinateur situé dans le même réseau, sous MS Windows 32/64 bits Win7, Win8, Win8.1, Win10, avec le logiciel IPcomControl v4 |
| Nombre de postes de travail | La licence initiale permet d’ajouter 2 postes de travail |
| Alimentation principale | Secteur 100 – 240 V (50 / 60 Hz) CA. / Courant alternatif (max.) : 0,75 A/115 V CA, 0,5 A/230 V CA |
| Puissance | Jusqu’à 60 W |
| Alimentation de secours | 12 V, capacité de 18 Ah ou plus. Courant de charge jusqu’à 900 mA. |
| Température de fonctionnement | De 0 °C à +55 °C |
| Dimensions | 19" 1U (450 x 50 x 320 mm) |
| Poids | 2,1 kg |

## Équipement fourni

|                                                  |       |
|--------------------------------------------------|-------|
| Récepteur IP/SMS RL14                             | 1 pièce |
| Antenne cellulaire de 2,5 m avec base magnétique     | 1 pièce |
| Câble d’alimentation de 1,5 m                  | 1 pièce |
| Câble COM de type modem nul (Null Modem) de 1,8 m (f/f)     | 1 pièce |
| Câble LAN de 5 m                    | 1 pièce |
| CD avec le logiciel IPcomControl v4 et le manuel d’utilisation | 1 pièce |

## Éléments du récepteur

### Face avant et voyants

![Face avant du RL14 avec les voyants Power, Status et Event sur la droite.](./image5.webp)

**Voyants**

| Voyant | Description |
|--------|-------------|
| Power | Vert lorsque l’alimentation est sous tension. |
| Status | Vert lorsque la connexion physique et la connexion de protocole entre le récepteur et le logiciel de télésurveillance sont actives. / Rouge lorsque la connexion physique et la connexion de protocole entre le récepteur et le logiciel de télésurveillance sont perdues. / Jaune lorsque la connexion physique et la connexion de protocole avec le logiciel de télésurveillance sont actives sur certains ports déclarés et activés, mais perdues sur les autres. / Éteint lorsque le port du récepteur n’est pas activé ou n’est pas déclaré. |
| Event | Bleu lorsqu’un message est en cours de transmission au logiciel de télésurveillance. |

### Face arrière et éléments du panneau arrière

![Panneau arrière du RL14 : connecteur d’antenne, ports HDMI et USB, prise LAN, bouton Reset, ports série COM1 à COM3, connecteur BAT, borne de mise à la terre, entrée d’alimentation secteur avec interrupteur.](./image6.webp)

| Élément | Description |
|---------|-------------|
| LAN | Connecteur RJ45 de la carte réseau. |
| COM1 | 1er port série RS232, configuré en entrée ou en sortie de données (connecteur mâle DB9). |
| COM2 | 2e port série RS232, configuré en entrée ou en sortie de données (connecteur mâle DB9). |
| COM3 | 3e port série RS232, configuré en entrée ou en sortie de données (connecteur mâle DB9). |
| Reset | Micro-interrupteur qui rétablit les adresses Internet par défaut de la carte réseau du récepteur lorsqu’on le maintient enfoncé pendant plus de 5 secondes. |
| Antenna | Connecteur femelle de type SMA pour l’antenne cellulaire du récepteur SMS intégré. |
| HDMI | Connecteur HDMI pour écran. |
| USB | Connexion USB. |
| <img alt="Symbole de la terre de protection." src="./image7.webp" style="width:0.19791666666666666in;height:0.17708333333333334in" /> | Connecteur du circuit de mise à la terre du récepteur. |
| \- BAT + | Connecteur débrochable pour la batterie de secours (au moins 18 Ah, 12 V). L’état de la batterie peut être contrôlé en l’absence de problème d’alimentation. Courant de charge de la batterie : 900 mA. |
| 100-240VAC | Connecteur du câble d’alimentation et interrupteur O/I. |

## Préparation du récepteur

> [!WARNING]
> Le récepteur ne s’arrête complètement que 2 minutes après la mise hors tension !

1. L’alimentation doit être coupée pendant la préparation du récepteur, c’est-à-dire que 1) le câble d’alimentation du récepteur doit être débranché du secteur et 2) le connecteur BAT du récepteur, auquel est raccordée la batterie de secours, doit être débranché.

2. Insérez une carte SIM de format standard, déjà activée, de l’opérateur mobile choisi dans le logement de carte SIM du récepteur, afin de recevoir les SMS envoyés par les transmetteurs Trikdis.

3. Posez le récepteur sur une surface horizontale, propre et stable, dévissez les vis de fixation et retirez le capot supérieur. Insérez la carte SIM dans le logement de carte SIM du récepteur SMS. Remettez en place les capots latéral et supérieur (voir l’illustration ci-dessous). Revissez le capot supérieur.

    *[Schéma du logement de carte SIM : image non disponible dans la version numérique ; voir le manuel imprimé]*

4. Fixez le récepteur dans une baie serveur 19".

5. Vissez l’antenne cellulaire.

6. Préparez le réseau local selon le schéma de principe ci-dessous :

    ![Schéma réseau : le WAN alimente un routeur LAN à adresse IP statique, relié au LAN. Des liaisons bidirectionnelles relient le LAN à un PC IPcomControl, au RL14 et au logiciel de télésurveillance. Les SMS et un flux de données tiers vers le port RS232 entrent dans le RL14 ; une flèche RS232 part du RL14 vers le logiciel de télésurveillance. Le schéma indique des messages transmis via GPRS et Internet en TCP/IP ou UDP/IP.](./image9.webp)

7. Installez le logiciel *IPcomControl v4* (voir *Configuration du récepteur*) sur l’ordinateur qui servira à configurer le récepteur RL14.

8. Modifiez l’adresse IP de l’ordinateur qui servira à configurer le récepteur RL14 pour qu’elle corresponde à celle exigée par le fabricant du récepteur (voir le point A de la section *Configuration du récepteur*).

9. Raccordez le récepteur RL14 à l’ordinateur de configuration à l’aide du câble LAN.

10. Insérez le connecteur du câble d’alimentation dans la prise d’alimentation 110-220 V du récepteur, puis branchez le câble sur une prise secteur.

11. Mettez le récepteur sous tension, c’est-à-dire placez l’interrupteur O/I sur I. Le voyant bleu Power indique la présence de l’alimentation. Un signal sonore indique que le récepteur est prêt à être configuré.

12. Configurez les paramètres du récepteur RL14 **dans l’ordre suivant** :

    1. Définissez les paramètres de la carte réseau du récepteur pour qu’il fonctionne dans le réseau local prévu (voir la section *Connexion à un nouveau récepteur*) ;
    2. Ajoutez et décrivez les ports par lesquels le trafic de messages est dirigé vers le logiciel de télésurveillance (voir l’onglet *Outputs* dans la section *Configuration du récepteur*) ;
    3. Ajoutez et décrivez les ports par lesquels le trafic de messages sera reçu (voir les onglets *COM settings* et *Receivers* dans la section *Configuration du récepteur*) ;
    4. Ajoutez et décrivez les récepteurs programmables qui dirigeront le trafic de messages traité, par les ports, vers le logiciel de télésurveillance (voir l’onglet *Receiver* dans la section *Configuration du récepteur*) ;
    5. Ajoutez et décrivez les utilisateurs autorisés à se connecter et à effectuer les tâches qui leur sont attribuées pendant l’exploitation du récepteur (voir l’onglet *Users* dans la section *Configuration du récepteur*).

13. Une fois les paramètres souhaités définis, débranchez le câble LAN du récepteur et de l’ordinateur (si celui-ci n’appartient pas au réseau local).

14. Raccordez le récepteur RL14 à l’ordinateur sur lequel fonctionne le logiciel de télésurveillance.

    Si les messages sont transmis au logiciel de télésurveillance par le port RS232, utilisez le câble RS232 fourni pour raccorder la sortie COM choisie du récepteur à l’ordinateur du logiciel de télésurveillance.

    Si les messages sont transmis au logiciel de télésurveillance par le réseau local, raccordez le récepteur au réseau local du serveur qui exécute le logiciel de télésurveillance, par le connecteur LAN de la carte réseau du récepteur.

## Configuration du récepteur

Les paramètres de fonctionnement du récepteur RL14 se définissent et se modifient avec le logiciel *IPcomControl v4*, sur un ordinateur sous MS Windows situé dans le même réseau local. Le logiciel se trouve sur le CD fourni ou sur [www.trikdis.com](http://www.trikdis.com). Installez le logiciel *IPcomControl v4* sur l’ordinateur.

### Connexion à un nouveau récepteur et définition des adresses LAN

Adresses par défaut de la carte réseau :

| Adresse IP  | 192.168.100.3   |
|-------------|-----------------|
| Port        | 55000           |
| Masque de sous-réseau | 255.255.255.0   |
| Passerelle  | 192.168.100.254 |

Pour rétablir les paramètres par défaut, reportez-vous au chapitre *Rétablissement des paramètres par défaut*.

1. Pour configurer le récepteur, l’ordinateur et le récepteur doivent se trouver dans le même réseau. Modifiez les adresses de la carte réseau de l’ordinateur de configuration pour qu’elles correspondent à celles indiquées dans le tableau.

    ![Fenêtre Propriétés de Protocole Internet version 4 (TCP/IPv4) de Windows, avec l’option Utiliser l’adresse IP suivante sélectionnée : adresse IP 192.168.100.2, masque de sous-réseau 255.255.255.0, passerelle par défaut 192.168.100.254. L’option Utiliser l’adresse de serveur DNS suivante est sélectionnée, mais les deux champs DNS sont vides.](./image10.webp)

2. Raccordez le récepteur à l’ordinateur de configuration à l’aide d’un câble LAN.

3. Mettez le récepteur sous tension et attendez quelques secondes qu’un signal sonore indique que le récepteur est allumé.

4. Lancez IPcomControl v4. Saisissez l’adresse IP par défaut de la carte réseau du récepteur, puis cliquez sur OK.

    ![Boîte de dialogue Enter IP d’IPcomControl avec l’adresse IP 192.168.1.58 et les boutons OK et Cancel.](./image11.webp)

5. Lorsque le logiciel le demande, saisissez le nom d’utilisateur (*administrator*) et le mot de passe (*admin*). Cliquez sur Login.

    ![Boîte de dialogue Login d’IPcomControl avec les champs User name et Password vides et un bouton Login.](./image12.webp)

6. Sélectionnez l’onglet **Configure** d’IPcomControl v4. Cliquez sur **Get**. Saisissez les valeurs du réseau local dans les champs *Primary* IP, Subnet et Gateway pour connecter le récepteur au réseau. Cliquez sur **Set**.

    ![Onglet Configure d’IPcomControl avec les commandes Read, Write, Get et Set. Sous Network cards, Primary IP est 192.168.1.58, Subnet est 255.255.255.0 et Gateway est 192.168.1.254.](./image18.webp)

7. Le récepteur doit redémarrer automatiquement. Le logiciel IPcomControl v4 se ferme automatiquement. Le récepteur est prêt à fonctionner sur le réseau local.

8. Débranchez du récepteur le câble LAN de configuration et branchez à sa place le câble du réseau local dont les adresses viennent d’être définies.

9. Rétablissez les adresses de la carte réseau de l’ordinateur qui a servi à configurer le récepteur. L’ordinateur peut de nouveau fonctionner dans les réseaux qu’il utilisait auparavant.

### Connexion à un récepteur en service sur le réseau local

Un récepteur en service sur le réseau local se configure avec le logiciel IPcomControl v4 installé sur un ordinateur 32/64 bits sous MS Windows Win7/8/8.1/10. Plusieurs ordinateurs équipés d’IPcomControl v4 peuvent être connectés simultanément au récepteur. Le nombre de connexions est limité par la licence, que l’on peut consulter en cliquant sur **Help** dans le logiciel IPcomControl v4.

1. Lancez le logiciel IPcomControl v4. Lorsque le logiciel le demande, saisissez l’adresse IP de la carte réseau du récepteur sur le réseau local, p. ex. 195.15.184.138, puis cliquez sur OK.

    ![Boîte de dialogue Enter IP d’IPcomControl avec l’adresse IP 192.168.1.58 et les boutons OK et Cancel.](./image11.webp)

2. Lorsque le logiciel le demande, saisissez le nom d’utilisateur (*administrator*) et le mot de passe (*admin*). Cliquez sur Login.

    ![Boîte de dialogue Login d’IPcomControl avec les champs User name et Password vides et un bouton Login.](./image12.webp)

3. Dans la fenêtre ouverte du logiciel IPcomControl v4, cliquez sur Read <img alt="Read" src="./image14.webp" style="width:0.3020833333333333in;height:0.28125in" />.

    ![Onglet Events d’IPcomControl avec un bouton Read, les cases Show incoming events et Show incoming pings, et les filtres Receiver, Line nr., Object ID, Input et Output. L’affichage des événements est vide.](./image16.webp)

    | Élément de l’interface | Description |
    |------------|-------------|
    | Modem / GSM modem status | État (hors ligne / en ligne) de la connexion physique et programmable du modem SMS GM15 du récepteur Offline (événement du récepteur **E/R 753**). GSM : état de la connexion du modem SMS GM15 au réseau GSM (événement du récepteur **E/R 751**). |
    | Nombre d’onglets du logiciel | Peut varier selon les droits accordés par l’administrateur du récepteur. |
    | Redémarrage automatique et manuel | Redémarrage automatique et manuel (événement **R 313**). |
    | Version du logiciel | Version du logiciel du récepteur. |

## Description des onglets

### Onglet Configure : serveur distant, signaux sonores et horloge

![Onglet Configure d’IPcomControl avec les commandes Read, Write, Get et Set. Sous Network cards, Primary IP est 192.168.1.58, Subnet est 255.255.255.0 et Gateway est 192.168.1.254.](./image18.webp)

Permet de configurer l’adresse IP du serveur distant servant au test du canal de communication, les signaux sonores du récepteur et l’horloge.

### Onglet Events : liste des événements du récepteur

![Onglet Events d’IPcomControl avec une case Enabled, un nom (Event name) et un code (Event code) pour chaque événement du récepteur. Les lignes cochées comprennent Lost GPRS connection avec le code E 762 98 000 et Restored GPRS connection avec le code R 762 98 000, suivies des événements GSM, WAN, système et sorties.](./image20.webp)

À l’apparition d’un événement de la liste de la fenêtre, un message est constitué et envoyé au logiciel de télésurveillance. La transmission des événements inutiles peut être désactivée en décochant la case.

La configuration du récepteur permet de modifier le code d’événement, le numéro de partition et la zone. Pour certains messages, l’identification du canal de sortie est définie automatiquement. Pour la liste détaillée des messages d’événement et leurs conditions de génération, reportez-vous à la section *Messages d’événement du récepteur*.

### Onglet General : contrôle des communications GPRS et GSM

![Onglet General d’IPcomControl. GPRS ping time et GSM ont chacun un Multiplier de 3 et une Tolerance de 20 s. Message count for signal restore est de 2 msg pour GPRS et de 1 msg pour le modem GSM. Les paramètres généraux de perte/rétablissement indiquent 10 objets par 1 seconde, et Module time est défini tous les 7 jours.](./image22.webp)

### Onglet COM settings : mode de fonctionnement des ports COM

![Onglet COM Settings d’IPcomControl avec COM0 en Output à 9600 bauds et COM1 à COM3 en Input à 9600 bauds. COM1 indique 8 bits de données ; COM2 et COM3 en indiquent 5. Les quatre lignes indiquent 1 bit d’arrêt, Parity None et Flow control None.](./image24.webp)

Nom du port :

- **COM0** : port de données du récepteur SMS intégré. Le mode de fonctionnement doit être réglé sur « Trikdis ».
- **COM1…COM3** : ports RS232 du récepteur.
- **Card_1…Card_4** : emplacements de cartes du récepteur.

### Onglet SMPP settings : SMS via TCP/IP

![Onglet SMPP Settings d’IPcomControl sans récepteur SMPP dans la liste. Le tableau comporte les colonnes Receiver name, IP, Port, Username, SMPP password et Receiver status ; la case Auto refresh every 5 seconds n’est pas cochée.](./image26.webp)

SMPP : protocole de transmission de SMS par communication TCP/IP, qui permet de recevoir par le réseau local, à la place du modem SMS intégré, les SMS envoyés par les transmetteurs Trikdis.

### Onglet Receivers : ajout et configuration des récepteurs

![Onglet Receivers d’IPcomControl avec les lignes de récepteur IPCom et Default. IPCom a le Receiver number 3 et le Line number 1 ; sa ligne indique Protocol Off, Port 0, COM Input Off, SMPP Input Off et Output Default_COM (2). Default a le Receiver number 2.](./image28.webp)

Tous les événements de l’onglet « Events » sont reçus du canal IPcom choisi et redirigés vers le port de sortie choisi. Pour recevoir en protocoles TCP/UDP les messages envoyés depuis un site surveillé, un canal de réception distinct doit être créé. Le flux de données reçu par ce canal est redirigé vers le port de sortie choisi.

Paramètres de redirection du flux de données :

- **Line number** : numéro de ligne
- **Protocol** : protocole de transfert du flux de données
- **Port** : port d’entrée
- **COM input** : port d’entrée physique
- **SMPP input** : paramètres du serveur SMPP
- **Encryption password** : clé de chiffrement à six chiffres pour le flux de données entrant
- **Output** : port de sortie du flux de données, dont les paramètres sont définis dans l’onglet « Output »

### Onglet Outputs : transmission des messages au logiciel de télésurveillance

![Onglet Outputs d’IPComControl. La sortie Default_COM utilise COM, l’IP 127.0.0.1, le port 8780 et le port COM COM0 ; Heartbeat enabled est coché, Heartbeat interval est de 30 s, Mode est Surgard, Identifier est 2, Buffer size est 1024 et Enabled est coché.](./image30.webp)

Paramètres de sortie pour l’envoi des messages au logiciel de télésurveillance :

- **Name** : nom du port
- **Output type** : type de connexion avec le logiciel de télésurveillance : TCP ou COM
- **IP** : adresse IP du centre de télésurveillance
- **Port / COM port** : numéro du port de sortie
- **Heartbeat enabled** : active l’interrogation périodique du logiciel de télésurveillance
- **Heartbeat interval** : période d’interrogation
- **Mode** : protocole des messages
- **Identificator** : numéro d’identification du canal. Il permet d’identifier le canal en cas de perte de la connexion avec celui-ci.
- **Buffer size** : taille de la mémoire tampon des messages
- **Enable** : active le fonctionnement du canal créé.

### Onglet Filter : filtrage des messages

![Onglet Filter d’IPComControl. Raw data indique l’IP 127.0.0.1 et le port 37519, avec Started non coché et Standard messages coché ; le tableau Filter settings est vide, et Not filtered indique Tunneling coché, Receiver no. 0 et Line no. 0.](./image31.webp)

Dans l’onglet *Filter*, vous pouvez définir une adresse IP vers laquelle tous les messages reçus sont aussi dirigés.

L’adresse IP et le numéro de port vers lesquels tous les messages reçus seront envoyés se saisissent dans le champ *Raw data*. Les messages sont envoyés à l’adresse IP indiquée sans traitement lorsque la case [Started] est cochée. Les messages sont convertis selon le protocole Contact ID lorsque la case [Standard messages] est cochée.

Les paramètres de filtrage des messages se définissent dans le champ *Filter settings*. Cliquez sur *Add filter* pour ouvrir l’onglet *Filter settings*. Définissez les règles de transmission des messages au logiciel de télésurveillance :

- Saisissez le numéro de réseau dans le champ *Network*. Seuls les messages dont le numéro de récepteur et le numéro de réseau correspondent seront filtrés ;
- Saisissez la durée de tolérance pour un même signal (ou des signaux répétés) dans le champ *Time* ;
- Saisissez le numéro de récepteur affiché dans le message traité dans le champ *Receiver no* ;
- Saisissez le numéro de ligne du récepteur affiché dans le message traité dans le champ *Line no* ;
- Cochez la case *Convert* pour modifier la structure des messages filtrés ;
- Cochez la case *Tunneling* pour conserver la structure des messages filtrés ;
- Saisissez dans le champ *Events one per line* les codes d’événement spéciaux servant à ignorer les messages retransmis dans le système RAS-2M ;
- Cliquez sur OK pour valider les valeurs saisies ;
- Plusieurs filtres différents peuvent être définis et utilisés.

Si la case *Tunneling* est cochée dans le champ *Not filtered*, les messages sont transmis au logiciel de télésurveillance avec les numéros de récepteur et de ligne indiqués dans l’onglet *General*. Si la case *Tunneling* n’est pas cochée, les messages sont transmis avec les numéros de récepteur et de ligne indiqués.

### Onglet Users : droits des utilisateurs

![Onglet Users d’IPComControl. Le tableau des droits montre un compte administrator avec Settings, Device info, Remote configuration, consultation des événements, exclusion de zone, état des PGM, armement/désarmement et réinitialisation incendie activés ; Assigned receivers est All.](./image33.webp)

Paramètres des droits des utilisateurs :

- **User name** : nom de l’utilisateur
- **Password** : mot de passe de l’utilisateur
- **Settings** : droit de configurer le logiciel IPcom du récepteur.
- **Device info** : droit de consulter les informations du récepteur sur les sites.
- **Remote configuration** : droit de configurer à distance le transmetteur et de mettre à jour son firmware.
- **View events and objects** : droit d’ouvrir les onglets Data et Objects du logiciel IPcomControl v4.
- **Set zone bypass** : droit d’envoyer des commandes à la centrale Trikdis installée sur un site surveillé pour activer ou désactiver l’exclusion d’une zone donnée.
- **Set PGM status** : droit de modifier à distance l’état de la sortie PGM du transmetteur.
- **Arm/Disarm system** : droit d’envoyer des commandes à la centrale Trikdis installée sur un site surveillé pour armer ou désarmer le système d’alarme.
- **Perform Fire reset** : droit d’envoyer des commandes à la centrale Trikdis installée sur un site surveillé pour réinitialiser automatiquement le fonctionnement du détecteur de fumée raccordé.
- **Assigned receivers** : récepteurs auxquels s’appliquent les droits de l’utilisateur

Options de droits : **Enable** / **Disable** / **Read only**.

### Onglet Data : messages reçus

Les messages reçus s’affichent dans l’onglet Data. Cliquez sur **Clear** pour supprimer toutes les entrées.

![Onglet Data d’IPComControl. Show incoming events et Show incoming pings ne sont pas cochées ; les filtres receiver, line, Object ID, input et output se trouvent au-dessus d’une liste de messages reçus horodatés, avec un bouton Clear au-dessus.](./image37.webp)

### Onglet Object : liste des sites enregistrés

La liste des sites enregistrés s’affiche dans l’onglet Object. Elle contient :

![Onglet Object d’IPComControl. La liste des sites enregistrés comporte les colonnes Receiver name, ID, Status, Level, IP, détails des pings GPRS et GSM, Type, Device version et IMEI/MAC ; exemples d’état : Connection lost et Waiting for GPRS message.](./image35.webp)

- **ID** : numéro du site ;
- **Status** : état de la connexion ;
- **Level** : niveau du signal GSM ;
- **IP** : adresse du transmetteur ;
- **GPRS last ping** : date et heure du dernier message IP ;
- **GPRS ping interval** : période de contrôle de la connexion des messages du canal IP ;
- **Phone** : numéro d’abonnement de la carte SIM du transmetteur ;
- **GSM last ping** : date et heure du dernier message reçu par GSM ;
- **GSM ping interval** : période de contrôle de la connexion des messages de la liaison GSM ;
- **Type** : type de transmetteur ;
- **Device version** : version du logiciel du transmetteur ;
- **IMEI/MAC** : IMEI ou adresse MAC du transmetteur.

Utilisez la fonction **Search** pour trouver la ligne d’un site donné. La fonction **Remove object** supprime la ligne sélectionnée de la liste. **Refresh list every: …… seconds** définit la période d’actualisation de la liste. Cliquez sur **Export to CSV file** pour créer, dans un fichier CSV, la liste des sites enregistrés (transmetteurs).

## Rétablissement des paramètres par défaut

Pour rétablir les adresses IP par défaut de la carte réseau du récepteur, maintenez enfoncé le bouton RESET jusqu’à ce qu’un signal sonore retentisse.

## Messages d’événement du récepteur

Le récepteur génère un message et l’envoie au logiciel de télésurveillance pour chacun de ses événements. Les messages sont envoyés avec les numéros de récepteur et de ligne définis et les numéros d’identification de site :

1. Reçu de l’appareil du site, si l’événement est lié au site.
2. 0000, si l’événement est lié à des fonctions générales.

| Code d’événement CID | Nom de l’événement / Numéro d’Object ID | Numéro de zone | Conditions de génération du message d’événement |
|----------------|-------------------------------|-------------|------------------------------------------|
| E301 | AC Power loss / 0000 Receiver ID | 000 | Coupure de l’alimentation secteur |
| R301 | AC Power restore / 0000 Receiver ID | 000 | Alimentation secteur rétablie |
| R305 | System started / 0000 Receiver ID | 000 | Système démarré |
| E308 | System shutdown / 0000 Receiver ID | 000 | Arrêt du système |
| E311 | Battery missing / 0000 Receiver ID | 000 | Batterie absente |
| R311 | Battery connected / 0000 Receiver ID | 000 | Batterie raccordée |
| R313 | System rebooted / 0000 Receiver ID | ☑ | Appui sur RESET ou redémarrage logiciel |
| E330 | System peripheral trouble / Transmission module ID | Nombre de modules répéteurs | Défaut de périphérique |
| E350 | Connection trouble / Transmission module ID | 000 | Défaut de connexion |
| R350 | Connection restore / Transmission module ID | 000 | Connexion rétablie |
| E350 | Output connection trouble / 0000 Receiver ID | ☑ | Défaut de connexion de sortie |
| R350 | Output connection restore / 0000 Receiver ID | ☑ | Connexion de sortie rétablie |
| E704 | Massive connection lost / 0000 Receiver ID | ☑ | Perte massive de connexions |
| E712 | Receiver i/o error / 0000 Receiver ID | ☑ | Erreur d’entrée/sortie |
| R712 | Receiver i/o restored / 0000 Receiver ID | ☑ | Entrée/sortie rétablie |
| E713 | Receiver no heart beat / 0000 Receiver ID | ☑ | Absence de heartbeat |
| R713 | Receiver heart beat restored / 0000 Receiver ID | ☑ | Heartbeat rétabli |
| E714 | Receiver card unplugged / 0000 Receiver ID | ☑ | Carte débranchée |
| R714 | Receiver card plugged in / 0000 Receiver ID | ☑ | Carte branchée |
| E732 | WAN ping timeout / 0000 Receiver ID | ☒ | Délai de ping WAN dépassé |
| R732 | WAN ping restored / 0000 Receiver ID | ☒ | Ping WAN rétabli |
| E733 | WAN cable disconnected / 0000 Receiver ID | 000 | Câble WAN débranché |
| R733 | WAN cable connected / 0000 Receiver ID | 000 | Câble WAN branché |
| E751 | GSM connection is offline / 0000 Receiver ID | 000 | GSM hors ligne |
| R751 | GSM connection is online / 0000 Receiver ID | 000 | GSM en ligne |
| E752 | Lost GSM connection | | |
| R752 | Restored GSM connection | | |
| E753 | Cellular modem no response / 0000 Receiver ID | 000 | Le modem ne répond pas |
| R753 | Cellular modem responded / 0000 Receiver ID | 000 | Le modem répond |
| R754 | Massive GSM connection restore / 0000 Receiver ID | 000 | Rétablissement massif du GSM |
| R755 | GSM receiver mode / Transmission module ID | ☑ | Mode récepteur GSM |
| E762 | Lost GPRS connection / Transmission module ID | ☑ | Connexion GPRS perdue |
| R762 | Restored GPRS connection / Transmission module ID | ☑ | Connexion GPRS rétablie |
| R764 | Massive GPRS connection restore / 0000 Receiver ID | 000 | Rétablissement massif du GPRS |

## Activation de la licence

Les paramètres de la licence initiale peuvent être modifiés (étendus) en installant une nouvelle licence. Allez dans *Options → Activate product*, parcourez les dossiers et sélectionnez le fichier de licence au format `.lic`.

![Fenêtre Activate product. L’étape 1 comporte Company name, Device type et les commandes Save ; l’étape 2 accepte un code de licence ou un fichier de licence sélectionné avec Browse, puis propose Apply.](./image38.webp)

Pour installer la nouvelle licence, cliquez sur le bouton **Apply**.
