# Onglet General

![Onglet General en plein écran](../assets/screens/general.webp)

**Objectif :** configurer les paramètres de toute l’instance : gestion de l’heure, supervision, comportement de la base de données, accès à l’API et traitement des événements au démarrage.

## Quand l’utiliser

- Au déploiement initial, pour régler l’identité, la synchronisation de l’heure, l’API et la connexion à la base de données.
- Pour ajuster la supervision, la rétention ou l’export en exploitation.

## Sections et leur utilité {#general-sections}

### Misc.

Définit le nom de l’instance et le comportement des sessions. Le nom de l’instance s’affiche dans l’interface et aide les opérateurs à vérifier qu’ils travaillent sur le bon récepteur. Des options comme **Generate restore on new session** influencent la façon dont les événements de rétablissement sont émis après une reconnexion, ce qui a des effets sur la télésurveillance en aval. Les paramètres de synchronisation de l’heure déterminent si IPCom envoie son horloge aux équipements et à quelle fréquence, ce qui agit directement sur l’horodatage des événements.

![Onglet General, section Misc.](../assets/screens/general-sections/misc.webp)

**Contrôles et actions d’exploitation :**

- À surveiller : **Send IPCom time to devices** et l’intervalle de synchronisation. Signal d’alerte : dérive d’horodatage entre le récepteur et le centre de télésurveillance.
- À surveiller : les changements du nom de l’instance. Signal d’alerte : des opérateurs sélectionnent le mauvais récepteur.
- À vérifier : `instance_name` ne doit pas être vide.
- À vérifier : `synchronize_device_time_interval` doit être supérieur à `0`.

### Object tracker settings

Contrôle les délais de supervision des équipements suivis. Les multiplicateurs de délai et les tolérances déterminent à quel moment un équipement est considéré comme hors ligne. Des valeurs SMS distinctes s’appliquent lorsque les équipements communiquent par SMS. Les nombres d’événements de rétablissement règlent le moment où le système émet les messages de retour à la normale après le retour d’un équipement.

![Onglet General, section Object tracker settings](../assets/screens/general-sections/object-tracker-settings.webp)

**Contrôles et actions d’exploitation :**

- À surveiller : les multiplicateurs de délai et les tolérances. Signal d’alerte : fausses alarmes hors ligne ou rafales de rétablissements.
- À vérifier : `timeout_multiplier` et `sms_timeout_multiplier` doivent être compris entre `1` et `100`.
- À vérifier : `timeout_tolerance` et `sms_timeout_tolerance` doivent être compris entre `0` et `3600`.
- À vérifier : `event_count_for_restore` et `event_count_for_restore_sms` doivent être compris entre `1` et `10`.

### API settings

Définit l’accès à l’API en HTTPS, le port et les secrets. Ces paramètres déterminent comment les systèmes externes s’intègrent à IPCom et doivent rester cohérents avec les pare-feu et les proxys inverses. L’état du certificat TLS affiché dans cette section aide à valider l’accès sécurisé.

Limitez l’exposition de l’API aux réseaux d’administration et d’intégration de confiance.

![Onglet General, section API settings](../assets/screens/general-sections/api-settings.webp)

**Contrôles et actions d’exploitation :**

- À surveiller : **Enable HTTP API**, les ports de l’API et l’état TLS. Signal d’alerte : accès de gestion ouvert de façon inattendue ou problèmes de certificat.
- À vérifier : `api_port` et `api_http_port` doivent être compris entre `1` et `65535`.
- À vérifier : `api_jwt_secret` doit comporter exactement 64 caractères.
- À vérifier : `private_key` et `public_key` ne doivent pas être vides et doivent désigner des fichiers PEM valides.

### Database settings

Active la base de données SQL et configure les paramètres de connexion (utilisateur, mot de passe, hôte, port, base). Les options de gestion en mémoire des équipements et des événements déterminent ce qui est mis en cache et le fonctionnement du nettoyage. Les valeurs de rétention de **Remove lost objects** et de **Remove events** déterminent la durée de conservation des données avant nettoyage, ce qui influe sur l’espace de stockage et sur la profondeur d’audit.

![Onglet General, section Database settings](../assets/screens/general-sections/database-settings.webp)

**Contrôles et actions d’exploitation :**

- À surveiller : **Enable database** et les champs de connexion SQL. Signal d’alerte : journaux et historique absents après un redémarrage.
- À surveiller : les valeurs de rétention de **Remove lost objects** et de **Remove events**. Signal d’alerte : données qui disparaissent plus tôt que prévu par la politique.
- À vérifier : si la base de données est activée, `sqluser`, `sqlpass`, `sqlhost` et `sqldatabase` ne doivent pas être vides.
- À vérifier : `sqlport` doit être compris entre `1` et `65535` (avec `0`, IPCom utilise le port par défaut `3306`).
- À vérifier : `remove_lost_objects_age` et `remove_events_age` doivent être compris entre `1` et `365` jours.

### Ignorable startup event settings

Permet de supprimer certains codes d’événement au démarrage d’un équipement. C’est utile pour réduire le bruit lors de reconnexions massives ou d’opérations de maintenance planifiées. Utilisez la liste d’événements pour ajouter ou retirer les codes à ignorer.

![Onglet General, section Ignorable startup event settings](../assets/screens/general-sections/ignorable-startup-event-settings.webp)

**Contrôles et actions d’exploitation :**

- À surveiller : **Ignore events on device startup** et la liste d’exceptions. Signal d’alerte : des alarmes critiques de démarrage n’arrivent pas au centre de télésurveillance.
- À vérifier : `event_code <= 0xFFF`, `group_no <= 0xFF`, `zone_no <= 0xFFF`, et chaque triplet doit être unique.

## Gestion des modifications

- Planifiez les modifications de l’API, de la base de données et de la rétention pendant les fenêtres de maintenance.
- Consignez les valeurs avant et après modification et l’effet attendu, pour l’audit et le retour arrière.
- Après chaque modification, vérifiez **Status**, **Logs** et les chemins de livraison vers les destinations.
- Gardez un retour arrière prêt pour les mises à jour de la base de données et de l’API.
