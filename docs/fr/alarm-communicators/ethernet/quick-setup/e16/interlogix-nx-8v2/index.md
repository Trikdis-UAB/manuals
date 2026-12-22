# Configuration rapide de l’Interlogix NX-8v2 avec l’E16

Raccordement et configuration en quelques étapes pour relier le transmetteur E16 aux centrales Interlogix NX-8v2, configurer l’E16 pour la transmission par IP, puis enregistrer le système dans Protegus2. Utilisez cette page avec le manuel complet de l’E16 pour tous les autres paramètres.

!!! caution "Attention"
    L’installation et la maintenance sont réservées à un personnel qualifié. Mettez hors tension avant de raccorder. Toute modification non autorisée annule la garantie.

## Prérequis

- Transmetteur E16 raccordé au réseau local (LAN) et câble USB Mini-B disponible pour la configuration.
- Centrale Interlogix NX-8v2 avec accès au clavier.
- Object ID (numéro de compte) du centre de télésurveillance (CMS), si les événements lui sont transmis.
- Compte Protegus2 et **MAC / Unique ID** du transmetteur.

## Configuration rapide avec le logiciel *TrikdisConfig*

1. Téléchargez **TrikdisConfig** sur [www.trikdis.com](http://www.trikdis.com) ([lien direct](https://drive.google.com/uc?export=download&id=1yXhcBs9oGJ6_qNTElp77_pmi1miGmpQV)) et installez-le.
2. Ouvrez le boîtier de l’E16 avec un tournevis plat.

![Ouverture du boîtier de l’E16 avec un tournevis plat ; le connecteur USB Mini-B est indiqué](../../../../e16/image6.webp)

3. Raccordez l’E16 à l’ordinateur avec un câble USB Mini-B.
4. Lancez **TrikdisConfig**. Le logiciel reconnaît le transmetteur et ouvre la fenêtre de configuration.
5. Cliquez sur **Read [F4]** pour charger les paramètres actuels. Si le logiciel le demande, saisissez le code administrateur ou le code installateur à 6 chiffres.

Réalisez la sous-section qui correspond à l’installation :

- **Application Protegus2** si les utilisateurs commandent le système à distance.
- **Centre de télésurveillance** si le transmetteur transmet les événements à un centre de télésurveillance.
- Réalisez les deux sous-sections si le transmetteur doit fonctionner à la fois avec le centre de télésurveillance et avec Protegus2.

### Paramètres de connexion à l’application Protegus2

**Dans la fenêtre « System settings » :**

![Fenêtre System settings de TrikdisConfig : Security panel model (1), Remote Arm/Disarm (2) et Security panel PC download password (3) sont entourés](../../../../e16/image7.webp)

1. Sélectionnez le **Security panel model** (modèle de centrale) qui sera raccordé au transmetteur.
2. Cochez **Remote Arm/Disarm** si les utilisateurs doivent commander la centrale dans Protegus2 avec leur code clavier.
3. Pour la commande directe des centrales Paradox et Texecom, saisissez le **Security panel PC download password** (mot de passe de téléchargement PC de la centrale). Il doit être identique à celui réglé dans la centrale.

!!! note "Remarque"
    Pour que la commande directe fonctionne, la centrale doit aussi être programmée comme décrit dans la section de programmation de la centrale, plus bas.

**Dans la fenêtre « User reporting », onglet « PROTEGUS Cloud » :**

![Fenêtre User reporting de TrikdisConfig, onglet PROTEGUS Cloud : la case Enable connection (4) et le champ PROTEGUS Cloud access Code (5) sont entourés](../../../../e16/image8.webp)

4. Cochez **Enable connection** pour activer la connexion au Protegus Cloud.
5. Modifiez le **PROTEGUS Cloud access Code** (code d’accès au Protegus Cloud) si les utilisateurs doivent le saisir lors de l’ajout du système dans Protegus2.

Une fois la configuration terminée, cliquez sur **Write [F5]** et débranchez le câble USB.

### Paramètres de connexion au centre de télésurveillance

**Dans la fenêtre « System settings » :**

![Fenêtre System settings de TrikdisConfig : Object ID (1) et Security panel model (2) sont entourés](../../../../e16/image9.webp)

1. Saisissez l’**Object ID** (numéro de compte) fourni par le centre de télésurveillance.
2. Sélectionnez le **Security panel model** (modèle de centrale) qui sera raccordé au transmetteur.

**Dans la fenêtre « CMS reporting », réglages du « Primary channel » :**

![Fenêtre CMS reporting de TrikdisConfig, Primary channel : Communication type (3), Protocol (4), TRK encryption key (5), Domain or IP (6), Port (7) et TCP or UDP (8) sont entourés, ainsi que le groupe Primary channel Backup (9)](../../../../e16/image10.webp)

3. Réglez **Communication type** sur **IP**.
4. Sélectionnez le protocole exigé par le récepteur : **TRK**, **DC-09_2007**, **DC-09_2012** ou **TL150**.
5. Saisissez la clé de chiffrement du récepteur si le protocole sélectionné l’exige.
6. Saisissez le **Domain or IP** (domaine ou adresse IP) et le **Port** du récepteur.
7. Sélectionnez **TCP** ou **UDP**.
8. Configurez les canaux de secours et parallèle si l’installation exige de la redondance.

!!! note "Remarque"
    Si vous sélectionnez un protocole **DC-09**, saisissez aussi les numéros d’objet, de ligne et de récepteur dans l’onglet **Settings** de la fenêtre **CMS reporting**.

Une fois la configuration terminée, cliquez sur **Write [F5]** et débranchez le câble USB.

## Raccordement

Raccordez la centrale à l’E16 d’après le schéma ci-dessous :

| Borne de l’E16 | Centrale Interlogix | Remarques |
| --- | --- | --- |
| `+DC` | `POS` | Alimentation de la centrale |
| `-DC` | `COM` | Masse de la centrale |
| `DATA` | `DATA` | Données du bus clavier |

<img alt="Schéma de raccordement : les bornes +DC, -DC et DATA de l’E16 sont reliées aux bornes POS, COM et DATA de la centrale Interlogix" src="../images/caddx.webp" style="width:5.2in;max-width:100%;height:auto;" />

## Programmation de la centrale avec un clavier LCD

Avec le clavier de la centrale, saisissez ces emplacements et réglez-les comme indiqué :

| Affichage du clavier LCD | Saisie au clavier | Action |
| --- | --- | --- |
| System ready | `*89713` | Accéder à la programmation |
| Enter device address | `0#` | Accéder au menu de programmation de la centrale |
| Enter location | `4#` | Accéder à **Phone1 events reported** (événements transmis par le téléphone 1) |
| Loc#4 Seg#1 | `12345678*` | Activer toutes les options, puis enregistrer |
| Loc#4 Seg#2 | `12345678*` | Activer toutes les options, puis enregistrer |
| Enter location | `23#` | Accéder à **Partition features** (fonctions de la partition) |
| Loc#23 Seg#1 | `**` | Passer au segment 3 |
| Loc#23 Seg#3 | `12345678*#` | Activer toutes les options, puis enregistrer |
| Enter location | `37#` | Accéder à **Siren and system supervision** (sirène et supervision du système) |
| Loc#37 Seg#1 | `**` | Passer au segment 3 |
| Loc#37 Seg#3 | `12345678*` | Activer toutes les options, puis enregistrer |
| Loc#37 Seg#4 | `12345678*#` | Activer toutes les options, puis enregistrer |
| Enter location | `90#` | Accéder à **Partition 2 features** (fonctions de la partition 2) |
| Loc#90 Seg#1 | `**` | Passer au segment 3 |
| Loc#90 Seg#3 | `12345678*#` | Activer toutes les options, puis enregistrer |
| Enter location | `93#` | Accéder à **Partition 3 features** (fonctions de la partition 3) |
| Loc#93 Seg#1 | `**` | Passer au segment 3 |
| Loc#93 Seg#3 | `12345678*#` | Activer toutes les options, puis enregistrer |
| Enter location | `96#` | Accéder à **Partition 4 features** (fonctions de la partition 4) |
| Loc#96 Seg#1 | `**` | Passer au segment 3 |
| Loc#96 Seg#3 | `12345678*#` | Activer toutes les options, puis enregistrer |
| Enter location | `99#` | Accéder à **Partition 5 features** (fonctions de la partition 5) |
| Loc#99 Seg#1 | `**` | Passer au segment 3 |
| Loc#99 Seg#3 | `12345678*#` | Activer toutes les options, puis enregistrer |
| Enter location | `102#` | Accéder à **Partition 6 features** (fonctions de la partition 6) |
| Loc#102 Seg#1 | `**` | Passer au segment 3 |
| Loc#102 Seg#3 | `12345678*#` | Activer toutes les options, puis enregistrer |
| Enter location | `105#` | Accéder à **Partition 7 features** (fonctions de la partition 7) |
| Loc#105 Seg#1 | `**` | Passer au segment 3 |
| Loc#105 Seg#3 | `12345678*#` | Activer toutes les options, puis enregistrer |
| Enter location | `108#` | Accéder à **Partition 8 features** (fonctions de la partition 8) |
| Loc#108 Seg#1 | `**` | Passer au segment 3 |
| Loc#108 Seg#3 | `12345678*#` | Activer toutes les options, puis enregistrer |
| Enter location | `EXIT EXIT` | Quitter la programmation |

## Programmation de la centrale avec un clavier à LED

Utilisez les mêmes emplacements et les mêmes valeurs que ci-dessus :

| État du clavier à LED | Saisie au clavier | Action |
| --- | --- | --- |
| Ready and Power LEDs on | `*89713` | Accéder à la programmation |
| Service LED blinks | `0#` | Accéder au menu de programmation de la centrale |
| Service LED blinks, Armed LED on | `4#` | Accéder à **Phone1 events reported** (événements transmis par le téléphone 1) |
| All zone LEDs on | `12345678*` | Activer toutes les options, puis enregistrer |
| All zone LEDs on | `12345678*` | Activer toutes les options, puis enregistrer |
| Service LED blinks, Armed LED on | `23#` | Accéder à **Partition features** (fonctions de la partition) |
| Service LED blinks, Ready LED on | `**` | Passer au segment 3 |
| Service LED blinks, Ready LED on | `12345678*#` | Activer toutes les options, puis enregistrer |
| Service LED blinks, Armed LED on | `37#` | Accéder à **Siren and system supervision** (sirène et supervision du système) |
| Service LED blinks, Ready LED on | `**` | Passer au segment 3 |
| Service LED blinks, Ready LED on | `12345678*` | Activer toutes les options, puis enregistrer |
| Service LED blinks, Ready LED on | `12345678*#` | Activer toutes les options, puis enregistrer |
| Service LED blinks, Armed LED on | `90#` | Accéder à **Partition 2 features** (fonctions de la partition 2) |
| Service LED blinks, Ready LED on | `**` | Passer au segment 3 |
| Service LED blinks, Ready LED on | `12345678*#` | Activer toutes les options, puis enregistrer |
| Service LED blinks, Armed LED on | `93#` | Accéder à **Partition 3 features** (fonctions de la partition 3) |
| Service LED blinks, Ready LED on | `**` | Passer au segment 3 |
| Service LED blinks, Ready LED on | `12345678*#` | Activer toutes les options, puis enregistrer |
| Service LED blinks, Armed LED on | `96#` | Accéder à **Partition 4 features** (fonctions de la partition 4) |
| Service LED blinks, Ready LED on | `**` | Passer au segment 3 |
| Service LED blinks, Ready LED on | `12345678*#` | Activer toutes les options, puis enregistrer |
| Service LED blinks, Armed LED on | `99#` | Accéder à **Partition 5 features** (fonctions de la partition 5) |
| Service LED blinks, Ready LED on | `**` | Passer au segment 3 |
| Service LED blinks, Ready LED on | `12345678*#` | Activer toutes les options, puis enregistrer |
| Service LED blinks, Armed LED on | `102#` | Accéder à **Partition 6 features** (fonctions de la partition 6) |
| Service LED blinks, Ready LED on | `**` | Passer au segment 3 |
| Service LED blinks, Ready LED on | `12345678*#` | Activer toutes les options, puis enregistrer |
| Service LED blinks, Armed LED on | `105#` | Accéder à **Partition 7 features** (fonctions de la partition 7) |
| Service LED blinks, Ready LED on | `**` | Passer au segment 3 |
| Service LED blinks, Ready LED on | `12345678*#` | Activer toutes les options, puis enregistrer |
| Service LED blinks, Armed LED on | `108#` | Accéder à **Partition 8 features** (fonctions de la partition 8) |
| Service LED blinks, Ready LED on | `**` | Passer au segment 3 |
| Service LED blinks, Ready LED on | `12345678*#` | Activer toutes les options, puis enregistrer |
| Service LED blinks, Armed LED on | `EXIT EXIT` | Quitter la programmation |

## Ajouter le système dans Protegus2

1. Ouvrez [Protegus2](https://www.protegus.app) et cliquez sur **Ajouter un système** (Add new system).
2. Saisissez le **MAC / Unique ID** de l’E16.
3. Saisissez le nom du système et terminez l’assistant.
4. Si vous utilisez la commande par zone clé plutôt que la commande directe, raccordez `I/O 1` à la zone clé de la centrale et configurez `PGM1` dans Protegus2.
5. Attendez que le système apparaisse en ligne.

## Vérification du système

1. Armez et désarmez le système depuis le clavier.
2. Déclenchez une alarme de test pendant que le système est armé.
3. Vérifiez que les événements parviennent au centre de télésurveillance et à Protegus2.
