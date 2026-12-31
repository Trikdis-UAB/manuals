---
pdf: rth2-original.pdf
---

# Récepteur de ligne téléphonique RTH2

<div style="text-align: center;">
  <img src="./image1.webp" alt="Récepteur de ligne téléphonique RTH2" style="width: 100%; max-width: 600px;">
</div>

## À propos du récepteur de ligne téléphonique

Le **récepteur de ligne téléphonique RTH2** reçoit les comptes rendus d’événements envoyés par le transmetteur téléphonique d’une centrale d’alarme. Les événements reçus sont traités puis transmis au logiciel de télésurveillance.

!!! note
    Sur demande du client, nous configurons le récepteur avec des paramètres prédéfinis.

## Caractéristiques techniques

| Désignation | Description |
|------|-------------|
| Canal de communication | Lignes téléphoniques : fréquences vocales ou impulsions |
| Formats de réception | Contact ID, SIA, Ademco Express 4+2 et autres |
| Alimentation principale | Secteur 100 – 240 V (50 / 60 Hz) CA |
| Ports de sortie de données RS232 | 1 x DB9 |
| Température de fonctionnement | De 0 °C à +55 °C |
| Dimensions | 225 x 235 x 115 mm |
| Poids | 1,21 kg, avec les câbles |

### Technologies de réception des comptes rendus

| Désignation | Description |
|------|-------------|
| 1. Format de protocole SIA | Norme SIA DC-03-1990.01 |
| 2. Contact ID | Norme SIA DC-05-1999.09 |
| 3. Formats Ademco Express 4+2 | Norme SIA DC-05-1999.09, format 4+2 avec somme de contrôle : code de compte à 4 chiffres, code d’événement à 2 chiffres, somme de contrôle à 1 chiffre |
| 4. Protocoles à impulsions 3/1, 4/1, 4/2, utilisant des signaux HSK à 2300 Hz | Fonctionnement à une vitesse de 10...40 bauds, avec des signaux HSK et kissoff à 2300 Hz |
| 5. Protocoles à impulsions 3/1, 4/1, 4/2, utilisant des signaux HSK à 1400 Hz | Fonctionnement à une vitesse de 10...40 bauds, avec des signaux HSK et kissoff à 1400 Hz |

## Contenu du kit

| Élément | Quantité |
|------|----------|
| Récepteur | 1 pièce |
| Câble d’alimentation de 1,5 m | 1 pièce |
| Câble RS232 Null Modem de 1,8 m | 1 pièce |

!!! note
    Les câbles *SPROG-1 ou UP2* servant à programmer le récepteur ne sont pas fournis.

## Alimentation

Le récepteur est alimenté par une source de courant alternatif (CA). Pour garantir un fonctionnement continu, raccordez le récepteur à une batterie de 12 V, 7 Ah, qui assure l’alimentation de secours pendant 12 heures.

## Structure du récepteur

### Face avant

<img alt="Vue de face du RTH2" src="./rth2-front.webp" style="width: 100%; max-width: 700px;">

| N° | Élément |
|-----|---------|
| 1 | Voyants (LED WDG, HOOK, DATA, LINE) |
| 2 | Bouton RESET de l’appareil |
| 3 | Raccordement à la terre |
| 4 | Connecteur d’entrée de la ligne téléphonique |

### Face arrière

<img alt="Vue arrière du RTH2" src="./rth2-rear.webp" style="width: 100%; max-width: 700px;">

| N° | Élément |
|-----|---------|
| 5 | Port de sortie de données RS232 |
| 6 | Raccordement de la batterie de secours (-12V+) |
| 7 | Connecteur du câble secteur (100-240VAC 50/60Hz) et bouton marche/arrêt |

### Voyants

| Voyant LED | Fonctionnement | Signification |
|---------------|-----------|-------|
| **« LINE »** jaune : fonctionnement de la ligne téléphonique | Éteint | Ligne téléphonique non raccordée ou indisponible |
| **« HOOK »** rouge : décrochage | Allumé | Le combiné est décroché |
| **« DATA »** jaune : réception de données | Jaune clignotant | Pendant la réception de données d’un périphérique |
| **« WDG »** vert : état de l’alimentation | Clignote par brèves périodes | Tension d’alimentation en veille et en fonctionnement |

## Installation du système

### Étapes d’installation de l’équipement

!!! note
    1) Les câbles *SPROG-1 ou UP2* servant à programmer le récepteur ne sont pas fournis avec le récepteur.
    2) Pour définir les paramètres, installez le logiciel GProg2. Pour télécharger le fichier d’installation de GProg2, allez sur [www.trikdis.com](https://www.trikdis.com/)

1. Si le récepteur reçu n’a pas de paramètres de fonctionnement prédéfinis, définissez-les comme décrit dans **Définition des paramètres de fonctionnement** ci-dessous.
2. Raccordez le récepteur à l’ordinateur avec le câble RS232 pour transmettre les événements au logiciel de télésurveillance.
3. Configurez votre logiciel de télésurveillance pour qu’il affiche les messages du récepteur. Suivez les instructions de la documentation de votre logiciel de télésurveillance.
4. Branchez le câble d’alimentation secteur.
5. Mettez le récepteur sous tension. Le récepteur fonctionne correctement lorsque le voyant *« WDG »* clignote.
6. Appuyez sur le bouton RESET.
7. Vérifiez que votre logiciel de télésurveillance affiche les messages du récepteur RTH2.

Si rien n’a été reçu, vérifiez le voyant « Line » : il doit être jaune. Si ce n’est pas le cas, vérifiez de nouveau les raccordements. Si le problème persiste, assurez-vous que les paramètres de fonctionnement sont correctement définis ou contactez l’assistance technique. Pour savoir comment vérifier et modifier les paramètres, reportez-vous à **Définition des paramètres de fonctionnement du RTH2 avec GProg2** ci-dessous.

!!! note
    Le module de réception intégré génère des messages de service, indiqués dans l’annexe A.

## Définition des paramètres de fonctionnement

### Paramètres de fonctionnement du récepteur

| Désignation | Plage admissible | Valeur définie |
|-------|-------------------|-----------|
| Nombre de sonneries avant le décrochage du module | 1 – 8 | 2 |
| Contrôle de la ligne téléphonique activé/désactivé | activé / désactivé | activé |
| Durée entre le décrochage et le début du signal HSK | 500 ms – 4000 ms | 2000 |
| Durée des signaux kissoff (et de confirmation) | 500 ms – 8000 ms | 900 |
| Intervalle entre les signaux HSK | 1 s – 16 s | 4 |
| Durée admissible de réception d’un message | 2 s – 16 s | 2 |
| Durée du HSK SIA | 500 ms – 2000 ms | 900 |
| Durée maximale commune d’une session de communication | 15 s – 255 s | 60 s |
| Protocole de sortie | Surgard ou Radionics D6600 | Surgard |
| Durée maximale de réception des blocs SIA | 1 – 32 s | 8 s |
| Ordre HSK (priorité des protocoles de réception) — SIA FSK HSK | SIA FSK HSK | SIA FSK HSK |
| Ordre HSK — HSK bifréquence (1400+2300 Hz) | HSK bifréquence (1400+2300 Hz) | HSK bifréquence (1400+2300 Hz) |
| Ordre HSK — Impulsions 3/1, 4/1, 4/2 à 2300 Hz | 3/1, 4/1, 4/2 | 2300 Hz |
| Ordre HSK — Impulsions 3/1, 4/1, 4/2 à 1400 Hz | 3/1, 4/1, 4/2 | 1400 Hz |

### Définition des paramètres de fonctionnement du RTH2 avec GProg2

Les paramètres du récepteur se définissent avec un programmateur *SPROG-1* ou *UP2*, à l’aide du logiciel GProg2. Il peut aussi être nécessaire d’installer un pilote USB. GProg2 et les pilotes USB sont disponibles sur notre site [www.trikdis.com](http://www.trikdis.com).

!!! note
    Le logiciel GProg2 doit être installé sur un PC sous MS *Windows* 2000/XP/Vista/Win 7.

#### Connexion à l’ordinateur

1. Ouvrez le boîtier du RTH2 et sortez le module (n’oubliez pas de débrancher la batterie de secours).
2. Raccordez le module à l’alimentation.
3. Raccordez le module à un ordinateur avec un programmateur *SPROG-1* ou *UP2*.

#### Installation du pilote USB

Les pilotes USB doivent être installés sur l’ordinateur. Lorsque le module est connecté pour la première fois à un ordinateur, MS Windows doit ouvrir la fenêtre *Found New Hardware Wizard* pour installer les pilotes USB.

4. Téléchargez le fichier de pilote USB *\*.inf* pour MS Windows depuis le site www.trikdis.com.
5. Dans la fenêtre de l’assistant, sélectionnez la fonction [*Yes, this time only*] et cliquez sur le bouton [*Next*].
6. Lorsque la fenêtre *Please choose your search and installation options* s’ouvre, cliquez sur le bouton [*Browse*] et sélectionnez le dossier où le fichier *\*.inf* a été enregistré.
7. Suivez les instructions restantes de l’assistant pour terminer l’installation du pilote USB.

#### Démarrage de GProg2

8. Lancez le programme en cliquant sur l’icône GProg2 <img alt="GProg2" src="./icon-gprog2.webp" style="height:22px; vertical-align:middle;">, puis, dans la fenêtre Settings, indiquez le port série (p. ex. : COM3).
9. Dans la barre de menus, choisissez la commande [*Devices*] et sélectionnez RT2.
10. Cliquez sur l’icône <img alt="Connecter" src="./icon-connect.webp" style="height:22px; vertical-align:middle;"> de la barre d’outils pour connecter le récepteur.
11. Pour lire les paramètres de fonctionnement enregistrés dans la mémoire interne de l’appareil, cliquez sur le bouton <img alt="Lire la configuration" src="./icon-receive.webp" style="height:22px; vertical-align:middle;">.
12. Lorsque le téléchargement des données est terminé, la fenêtre *Configuration is received* s’affiche.

<img alt="Fenêtre principale de GProg2 avec la boîte de dialogue Settings" src="./gprog2-settings.webp" style="width: 100%; max-width: 600px;">

#### Description des icônes de la barre d’outils

| Icône | Fonction |
|------|----------|
| <img alt="Ouvrir" src="./icon-open.webp" style="height:22px; vertical-align:middle;"> **[Open]** | Ouvrir un fichier enregistré portant l’extension « .tcfg » |
| <img alt="Enregistrer" src="./icon-save.webp" style="height:22px; vertical-align:middle;"> **[Save]** | Enregistrer le fichier des paramètres définis, avec l’extension « .tcfg » |
| <img alt="Connecter" src="./icon-connect.webp" style="height:22px; vertical-align:middle;"> **[Connect]** | Se connecter au port série |
| <img alt="Déconnecter" src="./icon-disconnect.webp" style="height:22px; vertical-align:middle;"> **[Disconnect]** | Se déconnecter du port série |
| <img alt="Lire la configuration" src="./icon-receive.webp" style="height:22px; vertical-align:middle;"> **[Receive config]** | Lire les paramètres de l’appareil |
| <img alt="Envoyer la configuration" src="./icon-send.webp" style="height:22px; vertical-align:middle;"> **[Send config]** | Écrire les nouveaux paramètres dans la mémoire de l’appareil |
| <img alt="Générer le rapport de configuration" src="./icon-report.webp" style="height:22px; vertical-align:middle;"> **[Generate configuration report]** | Imprimer le rapport des paramètres définis |

#### Définition des paramètres

<img alt="Fenêtre principale (Main window) de GProg2" src="./gprog2-main-window.webp" style="width: 100%; max-width: 600px;">

<img alt="Paramètres de communication (Communication settings) de GProg2" src="./gprog2-comm-settings.webp" style="width: 100%; max-width: 600px;">

13. Dans la branche *Main window*, sélectionnez le protocole Surgard.
14. Si nécessaire, vous pouvez modifier les paramètres dans la branche *Communication settings* ; les valeurs recommandées figurent dans **Paramètres de fonctionnement du récepteur** ci-dessus.
15. Pour enregistrer les paramètres, allez dans [*File/Write device*] dans la barre de menus ou cliquez sur l’icône <img alt="Envoyer la configuration" src="./icon-send.webp" style="height:22px; vertical-align:middle;">.
16. Pour enregistrer les paramètres définis sur votre ordinateur, allez dans [*File/Save as*]. Le nom du fichier et son emplacement sont libres. Le fichier pourra servir ensuite de modèle pour configurer d’autres modules.

## Annexe A — Messages de service

Messages de service du récepteur de communication téléphonique :

<img alt="Récapitulatif des événements d'état (Status Event Summary) de GProg2" src="./gprog2-status-events.webp" style="width: 100%; max-width: 600px;">

| Message | Code | Description |
|---------|------|-------------|
| COM TROUBLE | 05 | Défaut de communication entre l’appareil et le concentrateur |
| COM RESTORE | 06 | Communication avec le concentrateur rétablie |
| TEL LINE ERROR | 20 | Défaut ou déconnexion de la ligne téléphonique |
| TEL LINE OK | 30 | Ligne téléphonique rétablie |
| MODULE DISCONNECT | C0 | Appareil déconnecté |
| MODULE CONNECT | C1 | Appareil connecté |
| RECEIVER RESET | D0 | Le bouton RESET du récepteur est enfoncé |
