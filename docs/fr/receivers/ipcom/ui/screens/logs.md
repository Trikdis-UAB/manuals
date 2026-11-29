# Onglet Logs

![Onglet Logs en plein écran](../assets/screens/logs.webp)

**Objectif :** fournir une piste d’audit de l’activité du système et des actions d’administration, pour le diagnostic et la conformité.

## Quand l’utiliser

- Après des modifications de configuration, pour confirmer qu’elles ont été appliquées.
- Pour analyser des redémarrages, des tâches de nettoyage ou un comportement inattendu.

## Sections et leur utilité

### Tableau des journaux {#logs-table}

Chaque ligne enregistre un événement système ou d’administration avec son horodatage, son type et son message. C’est le premier endroit où confirmer un nettoyage planifié, des mises à jour ou des modifications de configuration. Certaines entrées comportent un lien **more info** qui donne des détails supplémentaires et aide à identifier ce qui a changé et qui l’a lancé.

### Contrôles et actions d’exploitation {#logs-operational-checks}

Faites deux vérifications rapides : surveillez d’abord les tendances dans les entrées récentes, puis vérifiez les métadonnées de l’événement avant toute escalade.

**À surveiller en fonctionnement :**

- Des entrées `error` répétées sur de courtes périodes. Signal d’alerte : instabilité récurrente du transport ou du service.
- Des entrées de type `Settings` fréquentes en dehors des fenêtres de maintenance. Signal d’alerte : modifications non autorisées ou accidentelles.
- L’acteur ou la source indiqué par **more info** ne correspond pas à l’opérateur ou au compte d’automatisation attendu. Signal d’alerte : modifications d’administration non prévues.

**À vérifier avant la mise en production :**

- Les libellés de **Type** restent cohérents (`info`, `warning`, `error`, `settings`).
- Les horodatages suivent l’ordre chronologique attendu pour une même chronologie d’incident.

## Liste de contrôle en cas d’incident {#logs-incident-checklist}

- **Destination delivery failures** (échecs de livraison vers une destination) : recherchez des erreurs de connexion de sortie et des délais d’attente répétés.
- **Receiver ingest failures** (échecs de réception côté récepteur) : recherchez des erreurs de liaison ou de démarrage des ports d’écoute après une modification de port ou de réseau.
- **Auth and permission issues** (problèmes d’authentification et de droits) : recherchez des échecs de connexion ou d’authentification après une modification de compte ou de jeton.
- **Backlog symptoms** (signes d’accumulation) : mettez en relation les entrées de nettoyage ou d’avertissement avec la croissance des tampons dans **Status**.
