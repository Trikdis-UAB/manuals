# Présentation du récepteur IPCom v5

![Vue d’ensemble d’IPCom Control, avec les options de déploiement Debian amd64, Windows 11 et RL25](./ui/assets/screens/overview.webp)

IPCom v5 est un logiciel récepteur qui collecte, traite, achemine et supervise les événements des systèmes de sécurité. Il fournit une interface web pour l’exploitation et l’administration.

Les éditions ci-dessous correspondent au même produit IPCom v5, avec des modes de déploiement différents :

- installation sous Windows ;
- installation sous Linux (matériel ou machine virtuelle) ;
- récepteur matériel RL25.

## Variantes de déploiement

| Variante | Signification | Usage type |
| --- | --- | --- |
| Installation sous Windows | IPCom v5 installé sous Windows | Petites installations ou environnements centrés sur Windows |
| Installation sous Linux (matériel ou machine virtuelle) | IPCom v5 installé sur un serveur Linux ou une machine virtuelle | Déploiements évolutifs et infrastructures serveur |
| Récepteur matériel RL25 | IPCom v5 sur le matériel dédié RL25 | Déploiement de type appliance, avec Linux préconfiguré |

## Comparaison des fonctions selon le déploiement {#capability-comparison-by-deployment}

Différences fonctionnelles entre les éditions :

| Fonction | Installation sous Windows | Installation sous Linux (matériel ou machine virtuelle) | Installation Linux dans le RL25 |
| --- | --- | --- | --- |
| Nombre d’équipements supervisés | Jusqu’à 500 objets (extensible) | Jusqu’à 50 000 par Go de RAM | Jusqu’à 50 000 par Go de RAM |
| Application Protegus 2 (relais via le récepteur) | Non | Oui | Oui |

**Relay via receiver** (relais via le récepteur) signifie que les événements et les états des équipements sont transmis à Protegus 2 par IPCom, et que les actions prises en charge peuvent être renvoyées aux équipements par IPCom.

## Capacité et évolutivité

IPCom maintient une session TCP persistante par équipement, entretenue par des signaux PING périodiques. Chaque équipement n’ouvrant qu’une seule connexion de longue durée, un parc de 1 000 équipements représente environ 1 000 connexions simultanées : une charge légère, largement dans les limites du système.

- Chaque équipement utilise une session TCP persistante ; un chien de garde côté serveur détecte et supprime les sessions interrompues.
- Une seule instance d’IPCom gère plusieurs dizaines de milliers de connexions d’équipements simultanées, et plusieurs serveurs de ce type fonctionnent en production.
- Sur les déploiements Linux gérés, les limites du système d’exploitation (descripteurs de fichiers, tampons de sockets, nombre de connexions) sont réglées à l’installation avec une large marge : les parcs courants n’approchent jamais une limite de ressources ou du système.

Dimensionnement de référence : à titre de borne basse, une seule instance qui supervise jusqu’à 30 000 équipements environ peut fonctionner avec 1 vCPU, 1 Go de RAM et 20 Go de disque. Pour les déploiements en production, appliquez les configurations recommandées de la section [Exigences matérielles](#4-exigences-materielles) ci-dessous, qui prévoient une marge pour les journaux, les bases de données, les sauvegardes et la croissance.

## Exigences matérielles

Utilisez ces configurations de référence pour dimensionner les nouvelles installations.

### Installation sous Linux (matériel ou machine virtuelle)

Prérequis de la plateforme Linux :

- L’édition Linux d’IPCom v5 n’est prise en charge que sur `amd64` (`x86_64`).
- Le système d’exploitation de base recommandé est Debian Stable (`amd64`).
- Les liens Debian `netinst` pointent vers la version Stable en cours et peuvent changer avec le temps.
- Pour les déploiements maîtrisés, indiquez le nom de fichier et la version exacts de l’ISO Debian dans votre documentation de déploiement.
- Les plateformes autres que `amd64` (par exemple `arm64`/`aarch64`) ne sont pas prises en charge pour IPCom v5 sous Linux.
- Si votre matériel n’est pas `amd64`, utilisez une autre solution prise en charge : l’installation sous Windows ou le récepteur matériel RL25.

| Taille du déploiement | RAM | Stockage |
| --- | --- | --- |
| Déploiement de base | 4 Go | SSD de 128 Go |
| Grand nombre d’objets (environ 100 000 objets) | 8 Go | SSD de 128 Go |
| Grand nombre d’objets avec base de données activée | 8 Go | SSD professionnel de 256 Go |

Remarques :

- Pour les déploiements qui sollicitent beaucoup la base de données, le SSD professionnel de 256 Go est recommandé surtout pour son endurance (DWPD plus élevé), pas seulement pour sa capacité.
- Prévoyez de l’espace disque libre supplémentaire pour les journaux, les sauvegardes et les fichiers de retour arrière des mises à jour.

### Installation sous Windows

Configuration minimale recommandée :

- Windows 11 Pro ou Windows 11 Enterprise
- processeur à 2 cœurs
- 8 Go de RAM
- disque HDD/SSD de 128 Go (SSD de préférence)

### Récepteur matériel RL25

- Le RL25 est livré avec le SSD et la RAM déjà installés.
- Choisissez le RL25 si vous préférez un déploiement de type appliance, sur du matériel préalablement validé.

## Fonctions communes (toutes les variantes)

### Réception et contrôle

- Récepteur IP, récepteur SMS (en option / GM14 / SMPP) et réception par RS232.
- Configuration à distance et commande à distance TRIKDIS.
- Supervision, acheminement des messages et filtrage des messages radio.
- Gestion du récepteur par page web (HTTP/HTTPS).

### Protocoles et intégrations

- Protocole pris en charge : Trikdis (TCP/UDP/COM/SMS).
- Protocoles vers le centre de télésurveillance et les logiciels d’automatisation : Split / Multi-Port Reporting.
- Formats vers le centre de télésurveillance : Ademco 685, Monas3, Surgard MLR2, MLR2000, SIA DC-09.
- Modes de transport vers le centre de télésurveillance et les logiciels d’automatisation : TCP Client/Server, RS232, JSON, Webhook.
- Interface de base de données SQL et export des informations sur les objets.

### Interface et fonctions d’exploitation

- Interface utilisateur modifiable.
- Remplacement du numéro de compte au niveau du récepteur et affichage du compte (centrale) associé.
- Possibilité d’ignorer les messages principaux.
- Blocage d’un équipement par ID (prévu).
- Journal des modifications des paramètres.
- Tableau de bord de synthèse du récepteur.
- Mise à jour à distance.
- Liste d’utilisateurs à plusieurs niveaux de droits.

## Périmètre d’exploitation

### Accès et sécurité

- Connexion par navigateur, par adresse IP ou nom de domaine, avec choix du port.
- Interface de gestion en HTTP/HTTPS ; l’usage de SSL pour un accès sécurisé est évoqué.
- Liste d’utilisateurs, compte administrateur, attribution de rôles et gestion des sessions et des jetons.

Pour les méthodes d’accès pas à pas (web et fichier `.exe` Windows), consultez [Accès et connexion](./ui/access-and-login.md).
Pour la création des utilisateurs, les mots de passe, les droits d’accès et les jetons, consultez [Onglet Users](./ui/screens/users.md).

Bonnes pratiques de sécurité :

- Limitez l’accès à l’interface de gestion par une liste d’adresses autorisées ou par un VPN.
- Utilisez HTTPS avec des certificats valides pour toutes les sessions d’administration.
- Réservez le compte `administrator` aux cas d’urgence ; utilisez des comptes nominatifs, aux droits minimaux, pour le travail quotidien.
- Renouvelez régulièrement les identifiants et les secrets d’intégration.

### Supervision et exploitation

- Tableau de bord de l’état du système et des objets.
- Suivi des états en ligne, hors ligne et non suivi, et statistiques d’événements.
- Journaux système et journaux de sessions pour la visibilité opérationnelle.

### Événements, acheminement et protocoles

- Gestion de la liste des événements, avec filtrage et recherche.
- Gestion des signaux de test (ping/heartbeat) pour la supervision de la connectivité.
- Acheminement et gestion des sorties vers le centre de télésurveillance et les logiciels d’automatisation.

### Intégration et données

- Données d’exploitation en base SQL et export des objets.
- Intégration par API, avec les transports JSON et Webhook.

### Déploiement et cycle de vie

- Déploiement sous Windows et sous Linux.
- Import/export de la configuration et mise à jour à distance.
- Licences et contraintes d’exploitation côté serveur.

## Accès rapide

Ces pages sont les points d’entrée principaux :

- Méthodes d’accès et dépannage : [Accès et connexion](./ui/access-and-login.md)
- Fonctionnement de chaque écran : [Onglet Status](./ui/screens/status.md) (et les autres pages de l’interface utilisateur)
- Procédures sur les utilisateurs et les droits : [Onglet Users](./ui/screens/users.md)
