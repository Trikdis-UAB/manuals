# Onglet Users

![Onglet Users en plein écran](../assets/screens/users.webp)

**Objectif :** gérer les comptes utilisateurs, les droits d’accès et la visibilité des récepteurs.

## Quand l’utiliser

- Pour ajouter ou supprimer des opérateurs.
- Pour modifier les droits d’accès ou la visibilité des récepteurs, pour des raisons de sécurité.

## Sections et leur utilité

### Tableau des utilisateurs {#users-table}

Chaque ligne représente un compte utilisateur.

- **ID**, **Name**, **Login** : champs d’identité utilisés dans les audits et pour la connexion.
- **Password** : masqué par défaut.
- **Scopes** : droits accordés à l’utilisateur (par exemple settings, events, objects). Limitez les droits d’accès pour réduire le risque.
- **Visible receivers** : instances de récepteur auxquelles l’utilisateur a accès.
- **Token time** : durée de validité du jeton, qui influe sur la durée des sessions et sur le niveau de sécurité.

![Onglet Users, section du tableau des utilisateurs](../assets/screens/users-sections/users-table.webp)

### Ajouter et supprimer un utilisateur {#users-add-remove}

Utilisez **Add User** pour créer un compte. L’action de la croix rouge supprime un utilisateur ; ne l’utilisez qu’avec une autorisation explicite.

![Onglet Users, section d’ajout et de suppression](../assets/screens/users-sections/add-user-and-removal.webp)

### Contrôles et actions d’exploitation {#users-operational-checks}

Faites deux vérifications rapides lorsque vous modifiez des comptes : surveillez d’abord les signaux de risque en cours, puis vérifiez la conformité à la politique avant la remise.

**À surveiller en fonctionnement :**

- Extension des droits d’accès de comptes existants. Signal d’alerte : des utilisateurs obtiennent des privilèges de paramétrage ou de commande qui dépassent leur rôle.
- **Token time** trop long sur les comptes privilégiés. Signal d’alerte : sessions à privilèges élevés qui durent.
- Suppressions d’utilisateurs pendant une période de réponse à un incident. Signal d’alerte : perte d’accès soudaine pour des opérateurs de service.

**À vérifier avant la mise en production :**

- Les droits d’accès documentés ici sont `users`, `settings`, `objects`, `device_control`, `events`, `omit_mpass`, `restart_services`, `turnoff_receiver`, `license`, `clear_output_buffers`, `update_firmware`, `restore_defaults` et `network_settings`. `network_settings` ne concerne que le RL25 : consultez [Récepteur matériel RL25](../../rl25.md#network-settings).
- `token_time` est compris entre `1` et `5 256 000` minutes.
- `id` est unique et supérieur à `0` ; `login` et `password` ne sont pas vides.
- Si `visible_receivers.all = false`, la liste personnalisée de récepteurs n’est pas vide.
- La connexion du nouveau compte et le comportement attendu de ses droits d’accès sont vérifiés avant de remettre les identifiants.
- Le nombre d’utilisateurs reste dans les limites de la licence.

## Procédures courantes

### Créer un utilisateur

1. Ouvrez l’onglet **Users** et sélectionnez **Add User**.
   ![Onglet Users, création d’un utilisateur : sélection de Add User](../../step-add-user.webp)
2. Renseignez les champs d’identité du compte (**Name**, **Login**, mot de passe).
   ![Onglet Users, création d’un utilisateur : saisie des champs d’identité](../../step-fill-fields.webp)
3. Attribuez les droits d’accès (**Scopes**) minimaux nécessaires au rôle.
   ![Onglet Users, création d’un utilisateur : ouverture de la ligne des droits d’accès](../../step-scopes-row.webp)
   ![Onglet Users, création d’un utilisateur : boîte de dialogue de modification des droits d’accès](../../edit-scopes.webp)
4. Réglez **Visible receivers** sur les seules instances nécessaires.
   ![Onglet Users, création d’un utilisateur : ouverture de la ligne des récepteurs visibles](../../step-visible-receivers-row.webp)
   ![Onglet Users, création d’un utilisateur : choix des récepteurs visibles](../../step-visible-receivers.webp)
5. Réglez **Token time** selon la politique de sécurité.
   ![Onglet Users, création d’un utilisateur : ouverture de la ligne de la durée du jeton](../../step-token-time-row.webp)
   ![Onglet Users, création d’un utilisateur : réglage de la durée d’expiration du jeton](../../token-expiration-time.webp)
6. Enregistrez les paramètres et vérifiez la connexion avec le nouveau compte.
   ![Onglet Users, création d’un utilisateur : enregistrement des paramètres](../../step-write-settings.webp)

### Modifier le mot de passe d’un utilisateur

1. Repérez le compte voulu dans le tableau **Users**.
2. N’activez l’affichage des mots de passe que si c’est nécessaire, pour une vérification contrôlée.
   ![Onglet Users, modification d’un mot de passe : affichage des mots de passe](../../step-show-passwords.webp)
3. Modifiez le mot de passe du compte et enregistrez.
   ![Onglet Users, modification d’un mot de passe : modification de la ligne de la liste des mots de passe](../../step-password-list.webp)
4. Vérifiez que l’utilisateur peut s’authentifier avec le nouveau mot de passe.
5. Désactivez l’affichage des mots de passe après la vérification.

## Liste de contrôle du durcissement

- Réservez `administrator` aux urgences ; utilisez des comptes nominatifs pour l’exploitation quotidienne.
- Attribuez à chaque rôle (supervision, exploitation, administration des intégrations) les droits d’accès (**Scopes**) minimaux.
- Limitez **Visible receivers** pour que les utilisateurs ne voient que les instances nécessaires.
- Réglez un **Token time** plus court pour les utilisateurs très privilégiés et renouvelez régulièrement les identifiants.
- Supprimez les comptes obsolètes et vérifiez régulièrement le propriétaire et le rôle de chaque compte.
