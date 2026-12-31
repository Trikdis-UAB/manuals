# Onglet Internal events

![Onglet Internal events en plein écran](../assets/screens/internal-events.webp)

**Objectif :** consulter et contrôler les événements générés par le système, ainsi que les codes envoyés vers les destinations en aval.

## Quand l’utiliser

- Pour associer des événements internes aux codes du centre de télésurveillance ou du logiciel d’automatisation.
- Pour activer ou supprimer certains événements internes.

## Sections et leur utilité

### Liste des événements internes {#internal-events-list}

Chaque ligne définit comment une condition interne du système est représentée dans les messages sortants. C’est ici que vous faites correspondre les noms d’événements internes aux codes numériques attendus par votre plateforme de télésurveillance.

### Colonnes {#internal-events-columns}

- **Enabled** : indique si l’événement est actif (coché) ou supprimé.
- **Classificator** : classe de l’événement (par exemple `E` pour un événement, `R` pour un rétablissement).
- **Event code** : code numérique envoyé dans la sortie des événements.
- **Group no** et **Zone no** : champs numériques d’acheminement utilisés par les intégrations de récepteurs.
- **Type** : catégorie, comme `System` ou `Aux`.
- **Name** : identifiant interne de l’événement (par exemple `EVENT_SYSTEM_STARTED`).

Désactiver des événements ou modifier des codes a des effets sur l’acheminement en aval et sur l’interprétation des alarmes : coordonnez donc les modifications avec la plateforme de télésurveillance.

![Onglet Internal events, section des colonnes](../assets/screens/internal-events-sections/columns-explained.webp)

### Contrôles et actions d’exploitation {#internal-events-operational-checks}

Faites deux vérifications rapides après toute modification : observez d’abord le comportement des événements dans les systèmes en aval, puis vérifiez l’intégrité des règles dans le tableau.

**À surveiller en fonctionnement :**

- Des bascules activé/désactivé qui changent de façon inattendue. Signal d’alerte : les alarmes internes n’arrivent plus en aval.
- Des codes d’événement qui changent de façon inattendue après une mise à jour. Signal d’alerte : le centre de télésurveillance décode mal les événements internes.
- **Type** qui passe de `System` à `Aux` sans demande de modification. Signal d’alerte : mauvaise classification en aval.
- Des règles `E` (événement) et `R` (rétablissement) appariées qui se désynchronisent. Signal d’alerte : les rétablissements manquent.

**À vérifier avant la mise en production :**

- `classificator` vaut `E` (événement) ou `R` (rétablissement).
- `event_code`, `group_no` et `zone_no` sont dans les plages numériques autorisées.
- `name` n’est pas vide.
- `type` est l’une des valeurs prises en charge.
- Le codage est cohérent avec les règles d’analyse du centre de télésurveillance avant l’activation.
