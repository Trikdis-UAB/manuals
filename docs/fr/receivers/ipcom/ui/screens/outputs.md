# Onglet Outputs

![Onglet Outputs en plein écran](../assets/screens/outputs.webp)

**Objectif :** configurer les destinations de livraison des événements et les intégrations d’automatisation.

## Quand l’utiliser

- Pour créer ou modifier des routes vers le centre de télésurveillance ou vers un logiciel d’automatisation.
- Pour diagnostiquer la livraison vers une destination précise.

## Sections et leur utilité

### Tableau des sorties {#outputs-table}

Chaque ligne représente une destination et sa configuration d’acheminement. Champs principaux :

- **ID** et **Name** : identifient la sortie.
- **Enabled** : détermine si les événements sont envoyés vers cette destination.
- **Type** et **Protocol** : décrivent le transport de la sortie.
- **Identifier** et **Account number** : identifiants d’acheminement attendus par le système de destination.
- **Receiver** et **Line** : identifiants d’acheminement côté récepteur.
- **Receivers** : groupe de récepteurs affecté à cette sortie.
- **Host** et **Port** : adresse de la destination distante.
- **Buffer size** : limite de file d’attente par sortie, qui sert à détecter les goulets d’étranglement de livraison.
- **Heartbeat** et **Heartbeat interval** : contrôles de l’état de la connexion.
- **Encrypt** et **Encryption key** : sécurisent le transport lorsque c’est nécessaire (les intégrations par API utilisent une clé de longueur fixe).
- **IP Whitelist** : liste des adresses IP sources autorisées à se connecter. Disponible uniquement sur les sorties `JSON Server` et `TCP Server`, pour lesquelles IPCom attend une connexion entrante.
- **Filters** : filtres d’acheminement qui déterminent quels événements sont envoyés.

Options disponibles pour **Type** :

- `TCP`
- `COM Port`
- `JSON Server`
- `TCP Server`
- `Webhook`

Options disponibles pour **Protocol** :

- `Surgard MLR2`
- `Monas 3`
- `Surgard MLR2 8`
- `Surgard MLR2 No End`
- `Ademco 685`
- `Ademco 685 CID`
- `SurgardMRL2000 CID`
- `SIA DC-09`
- `Surgard MLR2 Line with Account`

Des champs mal configurés sont une cause fréquente d’événements non livrés : validez donc les modifications d’après les exigences du système de destination.

**Buffer size** est une limite de file d’attente par sortie. Une file qui se remplit ou qui grossit indique un retard côté destination ou une incompatibilité de protocole, et peut retarder la livraison des alarmes.

L’usage des champs propres à chaque protocole varie selon l’intégration et doit correspondre au profil d’analyse du centre de télésurveillance utilisé dans votre déploiement.

À noter : si `buffer_size` vaut `0`, IPCom utilise la taille de file par défaut de `1000` événements.

### Ajouter une sortie {#outputs-add-output}

Utilisez **Add output** pour créer une destination et renseigner les identifiants d’acheminement et les paramètres réseau.

### Contrôles et actions d’exploitation {#outputs-operational-checks}

Faites deux vérifications rapides après toute modification : surveillez d’abord le comportement en fonctionnement, puis vérifiez la configuration avant d’activer la livraison en production.

**À surveiller en fonctionnement :**

- Croissance de **Buffer size** sur les sorties actives. Signal d’alerte : la file ne se vide pas alors que les équipements continuent de générer des événements.
- Modifications du point d’accès ou du protocole sans changement coordonné côté centre de télésurveillance. Signal d’alerte : échecs de livraison ou erreurs de décodage.
- Sortie activée avant que la destination soit prête. Signal d’alerte : croissance immédiate du tampon et tentatives de connexion en échec.

**À vérifier avant la mise en production :**

- L'`id` de la sortie est unique et supérieur à `0` ; `name` n’est pas vide.
- **Type**, **Protocol** et **Identifier** correspondent au profil d’intégration du centre de télésurveillance.
- `OID`, **Receiver number** et **Line** correspondent à l’acheminement attendu dans le centre de télésurveillance.
- Si le chiffrement est activé, la longueur d'`encryption_key` est exactement de `16` caractères.
- **IP Whitelist** de la sortie et la politique de **Host** sont conformes aux recommandations de la page « Réseau et pare-feu ».
- Le jeu de caractères et l’encodage de la clé de chiffrement sont convenus avec l’équipe d’intégration.
- Le comportement de nouvelle tentative, de temporisation progressive et de persistance de la file est documenté pour votre déploiement.
- Faites des essais maîtrisés avec des événements de test pour chaque protocole avant la mise en production.

## Guide de dépannage {#outputs-operations-runbook}

- **Events not arriving at destination** (les événements n’arrivent pas à destination) : vérifiez **Enabled**, **Host**/**Port** de la destination, le choix du protocole et l’association récepteur/ligne.
- **Frequent reconnects** (reconnexions fréquentes) : ajustez **Heartbeat interval**, vérifiez la stabilité du réseau et confirmez que la destination accepte le protocole configuré.
- **Queue growth on one output** (croissance de la file sur une sortie) : désactivez temporairement la sortie concernée, corrigez les paramètres du point d’accès, puis réactivez-la et surveillez le retour à la normale du tampon.
- **Changes break delivery** (des modifications interrompent la livraison) : comparez avec une sortie qui fonctionne et revenez aux dernières valeurs stables avant de réessayer.
