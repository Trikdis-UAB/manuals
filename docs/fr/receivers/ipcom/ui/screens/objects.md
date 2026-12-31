# Onglet Objects

![Onglet Objects en plein écran](../assets/screens/objects.webp)

**Objectif :** consulter et gérer la liste des objets suivis (équipements), leur état et leurs informations de connexion.

## Quand l’utiliser

- Pour rechercher un équipement précis ou vérifier son état en ligne.
- Pour exporter la liste des équipements ou analyser des problèmes de connectivité.

## Sections et leur utilité

### Actions et filtres {#objects-actions-filters}

- **Refresh** recharge la liste pour afficher les derniers états des équipements.
- **Delete all objects** supprime tous les objets de la liste ; ne l’utilisez qu’avec une autorisation explicite.
- **Export** télécharge la liste actuellement filtrée sous la forme d’un fichier CSV délimité par des points-virgules, nommé `objects.csv`, avec une ligne par équipement, plus une ligne supplémentaire pour chaque canal et, lorsqu’ils sont affichés, pour chaque objet associé. Les valeurs sont entourées de guillemets doubles et les booléens sont écrits `Yes`/`No`. Le fichier contient des identifiants d’objets et d’équipements : manipulez-le et stockez-le en conséquence.
- Les champs de filtre **OID** et **UID** permettent de restreindre les longues listes ; `+` applique le filtre et **Clear** le réinitialise.
- **Show Related Objects** complète la liste avec les entrées associées.

![Onglet Objects, section des actions et des filtres](../assets/screens/objects-sections/actions-and-filters.webp)

### Tableau de la liste des objets {#objects-object-list}

Les colonnes principales sont les suivantes :

- Identification : `OID`, `UID` et `ICCID` identifient l’équipement et sa carte SIM. Un objet n’a pas de champ de nom : seuls ces numéros l’identifient.
- État : `Status` et `Last Activity` indiquent la disponibilité et l’heure du dernier signalement.
- Connectivité : `Ping`, `IP`, `Lvl` (niveau du signal), `Com Type` (GSM/WiFi/LAN) et `Con` (TCP/UDP) renseignent sur l’état du transport.
- Version de l’équipement : `HW` et `FW` aident à relier un comportement aux versions de firmware.
- Acheminement : `RR ID` (identifiant du récepteur), `RR` (numéro du récepteur) et `LL` (numéro de ligne) indiquent le contexte d’acheminement ; `Dev RR` et `Dev LL` sont les valeurs d’acheminement transmises par l’équipement.
- `OOVR` est l’OID de remplacement : un autre numéro d’objet qui remplace l’OID propre à l’objet, pour le faire correspondre au numéro de compte attendu par votre logiciel de télésurveillance. Un champ vide ou `0` signifie qu’aucun remplacement n’est appliqué.

Une croix rouge dans la colonne **Ping** signifie en général qu’aucun ping récent n’a été enregistré.
Pour la définition complète des champs, consultez **Glossary** dans la navigation d’IPcom.

![Onglet Objects, section du tableau de la liste des objets](../assets/screens/objects-sections/object-list-table.webp)

### Contrôles et actions d’exploitation {#objects-operational-checks}

Faites deux vérifications rapides : surveillez d’abord les signaux de santé des objets dans la durée, puis comparez les valeurs du tableau avec l’acheminement et l’inventaire attendus.

**À surveiller en fonctionnement :**

- Des actions destructives accidentelles (**Delete all objects**) pendant l’exploitation. Signal d’alerte : inventaire soudainement vide.
- Un filtre oublié. Signal d’alerte : des équipements attendus manquent dans la vue actuelle.
- `Status` et `Last Activity` qui divergent. Signal d’alerte : objet signalé en ligne, mais dernier horodatage d’activité ancien.
- Des croix rouges répétées dans **Ping** pour un même groupe de transport. Signal d’alerte : dégradation d’un canal ou d’un chemin.
- Des valeurs d'`OOVR` qui changent de façon inattendue. Signal d’alerte : un objet a été réaffecté à un autre numéro de compte, et ses événements arriveront donc sous ce numéro dans votre logiciel de télésurveillance.

**À vérifier avant la mise en production :**

- **Refresh** est utilisé avant les instantanés servant au traitement d’un incident.
- Les champs d’acheminement (`RR ID`, `RR`, `LL`, `Dev RR`, `Dev LL`) correspondent à l’association récepteur/sortie.
- Les champs matériels et de firmware (`HW`, `FW`) sont renseignés pour les types d’équipements gérés attendus.
