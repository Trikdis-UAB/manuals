# Configuration rapide de l’E16T

Raccordement et configuration en quelques étapes pour relier le transmetteur E16T au transmetteur téléphonique d’une centrale, configurer la transmission par IP, puis enregistrer le système dans Protegus. Utilisez cette page avec le manuel complet de l’E16T pour tous les autres paramètres.

!!! caution "Attention"
    L’installation et la maintenance sont réservées à un personnel qualifié. Mettez hors tension avant de raccorder. Toute modification non autorisée annule la garantie.

## Prérequis

- Transmetteur E16T raccordé au réseau local (LAN) et câble USB Mini-B disponible pour la configuration.
- Centrale dotée d’un transmetteur téléphonique qui prend en charge le Contact ID par tonalités DTMF.
- Accès installateur à la centrale, ou accès à son clavier.
- Numéro de compte du centre de télésurveillance (CMS), si les événements lui sont transmis.
- Compte Protegus et **MAC / Unique ID** du transmetteur.

## Configuration rapide avec le logiciel *TrikdisConfig*

1. Téléchargez **TrikdisConfig** sur [www.trikdis.com](http://www.trikdis.com) ([lien direct](https://drive.google.com/uc?export=download&id=1yXhcBs9oGJ6_qNTElp77_pmi1miGmpQV)) et installez-le.
2. Ouvrez le boîtier de l’E16T avec un tournevis plat.

![Ouverture du boîtier de l’E16T avec un tournevis plat](../../../e16t/image5.webp)

3. Raccordez l’E16T à l’ordinateur avec un câble USB Mini-B.
4. Lancez **TrikdisConfig**. Le logiciel reconnaît le transmetteur et ouvre la fenêtre de configuration.
5. Cliquez sur **Read [F4]** pour charger les paramètres actuels. Si le logiciel le demande, saisissez le code administrateur ou le code installateur à 6 chiffres.

Réalisez la sous-section qui correspond à l’installation :

- **Application Protegus** si les utilisateurs commandent le système à distance.
- **Centre de télésurveillance** si le transmetteur transmet les événements à un centre de télésurveillance.
- Réalisez les deux sous-sections si le transmetteur doit fonctionner à la fois avec le centre de télésurveillance et avec Protegus.

### Paramètres de connexion à l’application Protegus

**Dans la fenêtre « System settings » :**

![Fenêtre System settings de TrikdisConfig pour l’E16T](../../../e16t/image6.webp)

1. Sélectionnez le **Security panel model** (modèle de centrale) qui sera raccordé au transmetteur.

**Dans la fenêtre « Reporting », onglet « Protegus Service » :**

![Fenêtre Reporting de TrikdisConfig, onglet Protegus Service](../../../e16t/image7.webp)

2. Cochez **Enable connection** dans les paramètres du service Protegus.
3. Modifiez le **Service code** (code du service) si les utilisateurs doivent le saisir lors de l’ajout du système dans Protegus.

Une fois la configuration terminée, cliquez sur **Write [F5]** et débranchez le câble USB.

### Paramètres de connexion au centre de télésurveillance

**Dans la fenêtre « System settings » :**

![Fenêtre System settings de TrikdisConfig pour la transmission au centre de télésurveillance](../../../e16t/image8.webp)

1. Saisissez l’**Account number** (numéro de compte) fourni par le centre de télésurveillance.
2. Sélectionnez le **Security panel model** (modèle de centrale) qui sera raccordé au transmetteur.

**Dans la fenêtre « Reporting », réglages du canal « Primary » :**

![Fenêtre Reporting de TrikdisConfig, réglages du canal Primary](../../../e16t/image9.webp)

3. Activez le canal de communication principal.
4. Saisissez le **Remote Host** et le **Remote Port** du récepteur.
5. Sélectionnez **TCP** ou **UDP**.
6. Réglez **PING Time** et saisissez la clé de chiffrement exigée par le récepteur.
7. Configurez les paramètres **Backup** (canal de secours) si l’installation exige de la redondance.
8. Sélectionnez le protocole TCP exigé par le récepteur : **TRK**, **DC-09_2007** ou **DC-09_2012**.
9. Si **DC-09_2012** est utilisé, configurez le chiffrement ainsi que les numéros de récepteur et de ligne.

**Dans la fenêtre « Reporting », onglet « Protegus Service » :**

![Fenêtre Reporting de TrikdisConfig, onglet Protegus Service](../../../e16t/image10.webp)

10. Cochez **Enable connection** pour activer la connexion à Protegus si les utilisateurs se servent de l’application.
11. Modifiez le **Service code** (code du service) si les utilisateurs doivent le saisir lors de l’ajout du système dans Protegus.

!!! note "Remarque"
    Si vous sélectionnez un protocole **DC-09**, saisissez aussi les numéros d’objet, de ligne et de récepteur dans l’onglet **Settings** de la fenêtre **Reporting**.

Une fois la configuration terminée, cliquez sur **Write [F5]** et débranchez le câble USB.

## Raccordement

Raccordez l’E16T à l’alimentation de la centrale, aux bornes `TIP` / `RING` et au réseau local d’après le schéma ci-dessous :

![Schéma de raccordement de l’E16T à la centrale : alimentation, bornes TIP et RING, réseau local, et sortie OUT](../../../e16t/image11.webp)

Si la centrale est armée ou désarmée par la commande d’une zone clé, raccordez la zone clé de la centrale à `OUT`, comme le montre le même schéma.

## Programmation de la centrale

Programmez le transmetteur téléphonique de la centrale comme suit :

1. Activez le transmetteur téléphonique de la centrale.
2. Si l’E16T est raccordé directement aux bornes `TIP` / `RING`, saisissez un numéro de téléphone quelconque d’au moins 2 chiffres.
3. Sélectionnez le mode de numérotation `DTMF`.
4. Sélectionnez le protocole de communication `Contact ID`.
5. Saisissez le numéro de compte à 4 chiffres de la centrale.

## Réglages particuliers pour le Honeywell Vista 48

Si la centrale raccordée est un Honeywell Vista 48, réglez ces valeurs :

| Section | Valeur | Section | Valeur | Section | Valeur |
| --- | --- | --- | --- | --- | --- |
| `*41` | `1111` | `*60` | `1` | `*69` | `1` |
| `*42` | `1111` | `*61` | `1` | `*70` | `1` |
| `*43` | `1234` | `*62` | `1` | `*71` | `1` |
| `*44` | `1234` | `*63` | `1` | `*72` | `1` |
| `*45` | `1111` | `*64` | `1` | `*73` | `1` |
| `*47` | `1` | `*65` | `1` | `*74` | `1` |
| `*48` | `7` | `*66` | `1` | `*75` | `1` |
| `*50` | `1` | `*67` | `1` | `*76` | `1` |
| `*59` | `0` | `*68` | `1` |  |  |

Quittez la programmation avec `*99`.

## Ajouter le système dans Protegus

1. Ouvrez [Protegus](https://www.protegus.app) et cliquez sur **Ajouter un système** (Add new system).
2. Saisissez le **MAC / Unique ID** de l’E16T.
3. Saisissez le nom du système et terminez l’assistant.
4. Si vous avez raccordé `OUT` à une zone clé, ouvrez **Paramètres** (Settings) dans Protegus et activez **Activer/désactiver avec la sortie PGM** (Arm/Disarm with PGM Output 1).
5. Sélectionnez le mode **Impulsion** (Pulse) ou **Bistable** (Level) selon le type de la zone clé de la centrale.

![Protegus, saisie de l’identifiant unique : le champ Unique ID/IMEI et le bouton Next sont mis en évidence](../../../cellular/quick-setup/paradox/protegus-enter-imei.webp)

## Vérification du système

1. Armez et désarmez le système depuis le clavier.
2. Déclenchez une alarme de test pendant que le système est armé.
3. Vérifiez que les événements parviennent au centre de télésurveillance et à Protegus.
