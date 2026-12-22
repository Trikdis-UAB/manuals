# Onglet Incoming events

![Onglet Incoming events en plein écran](../assets/screens/incoming-events.webp)

**Objectif :** surveiller en direct les événements et les pings entrants des équipements, et les filtrer par équipement ou par récepteur.

## Quand l’utiliser

- Pour vérifier que les équipements envoient bien des événements.
- Pour diagnostiquer un problème d’acheminement, de connectivité ou de décodage des événements.

## Sections et leur utilité

### Filtres et actions {#incoming-events-filters}

- **Show events** et **Show pings** choisissent les types de messages affichés.
- Les filtres **OID**, **UID** et **Receiver** limitent le flux à un équipement ou à une instance précise.
- **Apply filter** met la vue à jour, **Clear** réinitialise les champs de filtre et **Clear events** vide la liste en cours.

Les filtres sont indispensables sur les récepteurs à fort volume, où faire défiler le flux brut n’est pas praticable.

![Onglet Incoming events, section des filtres et des actions](../assets/screens/incoming-events-sections/filters-and-actions.webp)

### Tableau des événements entrants {#incoming-events-table}

Le tableau est large et ses colonnes sont regroupées par fonction :

- Identification : `Time`, `OID`, `PUID`, `UID` et `ICCID` identifient l’équipement.
- Connectivité : `Signal`, `Com` (type de communication), `Con` (protocole), `IP`, `Ping` et `SMS Ping` indiquent l’état du transport.
- Version de l’équipement : `HW` et `FW` aident à relier un comportement à une version matérielle ou de firmware.
- Acheminement : `RR ID` (identifiant du récepteur), `RR` (numéro du récepteur) et `LL` (numéro de ligne) indiquent le contexte d’acheminement ; `Dev RR` et `Dev LL` sont les valeurs d’acheminement transmises par l’équipement. `Reg?` indique si l’événement est un événement d’enregistrement, et non l’état actuel de l’équipement.
- Détails de l’événement : `Seq`, `C`, `Code`, `Group`, `Zone`, `Type`, `SubType` et `P` forment le contenu de l’événement.

Ces colonnes permettent de confirmer que les événements sont correctement décodés et acheminés vers la sortie prévue.
Pour la définition complète des champs, consultez **Glossary** dans la navigation d’IPcom.

### Contrôles et actions d’exploitation {#incoming-events-operational-checks}

Faites deux vérifications rapides pendant le traitement d’un incident : assurez-vous d’abord que la vue du flux est fiable, puis validez l’acheminement et le contenu des champs.

**À surveiller en fonctionnement :**

- Un filtre resté actif par erreur. Signal d’alerte : les opérateurs manquent des événements parce que la vue est restreinte.
- Dérive de `Time` et lignes en retard. Signal d’alerte : pic de latence entre l’équipement et le récepteur.
- Écart entre `RR/LL` et le chemin de récepteur attendu. Signal d’alerte : les événements apparaissent dans un mauvais contexte d’acheminement.
- Combinaisons `Code/Group/Zone` incorrectes qui se répètent. Signal d’alerte : erreur de décodage après un changement de configuration.

**À vérifier avant la mise en production :**

- **Clear** rétablit dans le tableau le flux complet attendu avant un traitement large d’incident.
- Les champs d’identification (`OID`, `UID`, `PUID`) correspondent à des objets connus.
- Les champs de transport (`Con`, `IP`, `Ping`, `SMS Ping`) sont cohérents avec le mode de communication de l’équipement.
