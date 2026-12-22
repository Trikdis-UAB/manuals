# Ajout de détecteurs sans fil S8/S9 à la FLEXi SP3

![Centrale FLEXi SP3, émetteur-récepteur RF-S8 et détecteurs S8 associés via Protegus](./sp3-s8-hero.jpg){ .trik-hero-img }

Associez des détecteurs sans fil S8 (détecteurs PIR, contacts de porte/fenêtre, détecteurs de fumée, sirènes, télécommandes) à la centrale FLEXi SP3. Choisissez votre méthode de configuration.

> [!IMPORTANT]
> **Version de firmware requise :** la FLEXi SP3 doit fonctionner avec le firmware de révision 4 (`SP3_xxx4_0122.fw`, version 1.22 ou supérieure) pour prendre en charge les détecteurs sans fil S8.

> [!NOTE]
> **Prérequis matériel :** avant d’associer les détecteurs, l’émetteur-récepteur RF-S8 doit être raccordé au bus RS485 de la SP3 (voir [3.13 Schéma de raccordement du RF-S8](index.md#313-schema-de-raccordement-du-rf-s8)) et enregistré dans TrikdisConfig, dans l’onglet Modules (voir [5.5 Fenêtre « Modules »](index.md#55-modules-window)).

**Avant de commencer : préparez les détecteurs** (valable pour toutes les méthodes) :

- Si un détecteur a déjà été associé à une centrale, dissociez-le d’abord : maintenez le **bouton d’apprentissage enfoncé pendant 5 secondes** et relâchez-le lorsque le voyant clignote **en vert trois fois**.
- Insérez les piles dans tous les détecteurs que vous voulez associer.
- Maintenez l’émetteur-récepteur RF-S8 **à au moins 1 m** des détecteurs pendant l’association.

---

=== "Protegus mobile"

    L’application Protegus doit être installée sur votre téléphone et le système SP3 déjà ajouté à votre compte.

    1. Ouvrez l’application Protegus et sélectionnez le système **SP3 kit**. Touchez **⋮** en haut à droite.

        ![Application mobile Protegus, écran d’accueil du système SP3 kit : le bouton du menu à trois points est mis en évidence en haut à droite](./mob-01-home.png){ .trik-mob-img }

    2. Touchez **Configuration du système** (System configuration).

        ![Application mobile Protegus, menu déroulant : Configuration du système (System configuration) est mis en évidence](./mob-02-system-config.png){ .trik-mob-img }

    3. Touchez **Appareils** (Devices).

        ![Application mobile Protegus, menu Configure SP3 kit : Appareils (Devices) est mis en évidence](./mob-03-config-menu.png){ .trik-mob-img }

    4. Touchez le bouton **+** pour ajouter un nouveau détecteur.

        ![Application mobile Protegus, page Appareils vide : le bouton + est mis en évidence en bas à droite](./mob-04-add-btn.png){ .trik-mob-img }

    5. Sélectionnez le type de détecteur à associer (p. ex. **Détecteur PIR Smart anti-animaux** (Smart PET PIR detector)).

        ![Application mobile Protegus, liste des types de détecteurs sans fil à ajouter : Smart PET PIR detector est mis en évidence](./mob-05-sensor-categories.png){ .trik-mob-img }

    6. L’application affiche le détecteur en mode **Apprentissage** (Learning), avec un schéma du bouton d’apprentissage. **Maintenez enfoncé le bouton d’apprentissage** jusqu’à ce que le voyant vert reste allumé pendant 2 secondes.

        ![Application mobile Protegus, mode Learning pour le Smart PET PIR detector : une flèche rouge indique le bouton d’apprentissage sur la carte électronique](./mob-06-learning.png){ .trik-mob-img }

    7. Lorsque le détecteur est détecté, une confirmation s’affiche avec son numéro de série. Touchez **OK**.

        ![Application mobile Protegus, Smart PET PIR detector détecté avec succès : le bouton OK est mis en évidence](./mob-07-sensor-found.png){ .trik-mob-img }

    8. Le détecteur apparaît dans la liste avec un badge **Nouveau** (NEW). Touchez le détecteur pour ouvrir ses paramètres.

        ![Application mobile Protegus, Smart PET PIR detector associé dans la liste : le badge NEW est mis en évidence](./mob-08-sensor-in-list.png){ .trik-mob-img }

    **Configurer les paramètres de zone :**

    9. Touchez **Paramètres de zone** (Zone settings) pour déployer la section.

        ![Application mobile Protegus, page des paramètres du détecteur : la section Zone settings est mise en évidence](./mob-09-zone-settings.png){ .trik-mob-img }

    10. Réglez la **Définition** (Definition) (p. ex. 24 heures) et le **Type** (p. ex. NO), puis touchez **Confirmer** (Confirm).

        ![Application mobile Protegus, section Zone settings déployée : les champs Definition et Type sont mis en évidence, ainsi que le bouton Confirm](./mob-10-zone-def-type.png){ .trik-mob-img }

    11. Pour ajouter un autre détecteur, touchez **+** et répétez les étapes 5 à 10. Une fois tous les détecteurs associés, touchez **Suivant** (Next).

        ![Application mobile Protegus, détecteur dans la liste : le bouton Next est mis en évidence](./mob-11-sensor-list-next.png){ .trik-mob-img }

    12. Une boîte de dialogue confirme l’association. Touchez **Fermer** (Close).

        ![Application mobile Protegus, boîte de dialogue « Wireless devices added successfully » : le bouton Close est mis en évidence](./mob-12-success.png){ .trik-mob-img }

    **Vérifier l’état des zones :**

    13. Depuis l’écran d’accueil du système, touchez la vignette **Area 1**.

        ![Application mobile Protegus, écran d’accueil du système SP3 kit : la vignette Area 1 est mise en évidence](./mob-13-zone-status1.png){ .trik-mob-img }

    14. Touchez **États des zones** (Zone statuses).

        ![Application mobile Protegus, page Area 1 : le bouton Zone statuses est mis en évidence](./mob-14-zone-status2.png){ .trik-mob-img }

    15. L’écran **État de la zone / exclusion** (Zone status / bypass) liste toutes les zones. Une icône d’alerte rouge indique que le détecteur est actuellement ouvert ou déclenché. Les interrupteurs d’exclusion permettent de désactiver temporairement des zones individuelles.

        ![Application mobile Protegus, liste Zone status/bypass : la zone 2 avec son icône d’alerte est mise en évidence](./mob-15-zone-status3.png){ .trik-mob-img }

=== "Protegus web"

    Ouvrez [web.protegus.app](https://web.protegus.app) dans le navigateur d’un ordinateur. Le système SP3 doit déjà être ajouté à votre compte.

    1. Sélectionnez le système SP3 dans le panneau de gauche, puis cliquez sur **Appareils** (Devices) dans le menu du système.

        ![Application web Protegus, SP3 kit sélectionné dans le panneau de gauche : l’élément de menu Devices est mis en évidence](./web-01-sp3-devices.png)

    2. Cliquez sur le bouton **+** pour ajouter un nouveau détecteur sans fil.

        ![Application web Protegus, page Devices : le bouton + est mis en évidence en bas à droite](./web-02-add-sensor-btn.png)

    3. Le panneau **Ajouter un capteur sans fil** (Add wireless sensor) s’ouvre avec tous les types de détecteurs pris en charge. Cliquez sur le type de détecteur à associer (p. ex. **Détecteur PIR Smart anti-animaux** (Smart PET PIR detector)).

        ![Application web Protegus, panneau Add wireless sensor : Smart PET PIR detector est mis en évidence](./web-03-sensor-categories.png)

    4. L’application passe en mode **Apprentissage** (Learning) et affiche le détecteur avec un schéma indiquant l’emplacement du bouton d’apprentissage.

        **Maintenez enfoncé le bouton d’apprentissage** jusqu’à ce que le voyant vert reste allumé pendant 2 secondes (environ 4 à 5 secondes).

        ![Application web Protegus, mode d’association actif pour le Smart PET PIR detector : une flèche rouge indique l’emplacement du bouton d’apprentissage](./web-04-learning-mode.png)

    5. Lorsque la centrale détecte le détecteur, une confirmation s’affiche avec son numéro de série. Cliquez sur **OK**.

        ![Application web Protegus, Smart PET PIR detector détecté avec succès : le numéro de série est confirmé et le bouton OK est mis en évidence](./web-05-sensor-found.png)

    6. Le détecteur apparaît dans la liste avec un badge **Nouveau** (NEW). Pour ajouter un autre détecteur, cliquez sur **+** et répétez les étapes 3 à 5. Une fois tous les détecteurs associés, cliquez sur **Suivant** (Next).

        ![Application web Protegus, détecteur associé dans la liste : le badge NEW et le bouton Next sont mis en évidence](./web-06-sensor-in-list.png)

    7. Une boîte de dialogue confirme l’association. Cliquez sur **Fermer** (Close).

        ![Application web Protegus, boîte de dialogue « Wireless devices added successfully » : le bouton Close est mis en évidence](./web-07-success.png)

    **Configurer les paramètres de zone :**

    8. Dans la liste **Appareils** (Devices), cliquez sur un détecteur associé pour ouvrir ses paramètres. Cliquez sur **Paramètres de zone** (Zone settings) pour déployer la section.

        ![Application web Protegus, page de détail du détecteur : la section Zone settings est mise en évidence](./web-08-zone-settings.png)

    9. Réglez la **Définition** (Definition) (p. ex. Instant) et le **Type** (p. ex. NO) de la zone.

        ![Application web Protegus, section Zone settings déployée : les champs Definition et Type sont mis en évidence](./web-09-zone-def-type.png)

    **Vérifier l’état des zones :**

    10. Depuis l’écran d’accueil, cliquez sur la vignette **Area 1**.

        ![Application web Protegus, écran d’accueil : la vignette Area 1 est mise en évidence](./web-10-zone-status1.png)

    11. Cliquez sur **États des zones** (Zone statuses).

        ![Application web Protegus, panneau Area 1 : le bouton Zone statuses est mis en évidence](./web-11-zone-status2.png)

    12. Le panneau **État de la zone / exclusion** (Zone status / bypass) liste toutes les zones. Une icône d’alerte rouge sur une zone indique que le détecteur est actuellement ouvert ou déclenché. Les interrupteurs d’exclusion permettent de désactiver temporairement des zones individuelles.

        ![Application web Protegus, panneau Zone status/bypass : la zone 9 est mise en évidence avec une icône d’alerte indiquant l’état ouvert](./web-12-zone-status3.png)

=== "TrikdisConfig"

    Deux sous-méthodes : **à distance** (par le réseau) ou **en local** (USB, sans réseau).

    #### Association à distance

    Conditions : carte SIM activée dont le code PIN est désactivé, internet mobile sur la carte SIM, service cloud Protegus activé, SP3 sous tension (voyant **PWR** vert clignotant), SP3 en ligne (voyant **NET** vert fixe + jaune clignotant).

    > [!WARNING]
    > N’associez ni ne dissociez jamais de détecteurs pendant que la centrale est en mode d’apprentissage pour une autre opération. Avant l’association, dissociez d’abord chaque détecteur : maintenez le bouton d’apprentissage enfoncé 5 s → trois clignotements verts. **Si un détecteur est dissocié par erreur, il ne fonctionne plus tant qu’il n’est pas de nouveau associé.**

    1. Ouvrez TrikdisConfig. Dans la section **Remote access**, saisissez l’**Unique ID** de la centrale (imprimé sur l’étiquette du dispositif), puis cliquez sur **Configure**.

        ![TrikdisConfig, section Remote access : le champ Unique ID et le bouton Configure sont mis en évidence](./tc-01-remote-access.png)

    2. Cliquez sur **Read [F4]**. Saisissez le code administrateur ou installateur si on vous le demande.

    3. Allez à **Wireless sensors** et cliquez sur **Learn sensors**.

        ![TrikdisConfig, onglet Wireless sensors : le bouton Learn sensors est mis en évidence](./tc-02-learn-sensors.png)

    4. La boîte de dialogue **Learning mode** s’ouvre. Pour chaque détecteur, maintenez le bouton d’apprentissage enfoncé pendant 5 secondes, jusqu’à ce qu’il clignote **en vert quatre fois**.

        ![Schéma d’un détecteur avec une flèche vers le bouton d’apprentissage : « Press and hold the learning button for 5 seconds »](./tc-03-sensor-learn-diagram.png)

        ![TrikdisConfig, boîte de dialogue Learning mode : « Learning mode started. Insert the batteries into the new sensor and wait for it to complete initialization » ; bouton Stop learning](./tc-04-learning-mode.png)

    5. Lorsqu’un détecteur est détecté, la boîte de dialogue **New device was found** s’ouvre. Réglez le **Zone number** et la **Zone definition** (p. ex. Instant), puis cliquez sur **Save**.

        ![TrikdisConfig, boîte de dialogue New device was found : les champs Zone number et Zone definition sont mis en évidence, ainsi que le bouton Save](./tc-05-new-device-dialog.png)

    6. La ligne d’état de Learning mode confirme l’enregistrement du dispositif. Répétez les étapes 4 et 5 pour chaque détecteur supplémentaire.

        ![TrikdisConfig, Learning mode affichant « New device was found: ID:1 S8 Door/Window Sensor, UID: … » : le bouton Stop learning est mis en évidence](./tc-06-device-detected.png)

    7. Cliquez sur **Stop learning**. Lorsque l’enregistrement des nouveaux paramètres vous est proposé, cliquez sur **Yes**.

        ![TrikdisConfig, boîte de dialogue Save configuration qui propose d’enregistrer les nouveaux paramètres : le bouton Yes est mis en évidence](./tc-07-save-config.png)

    8. Cliquez sur **Read [F4]**. L’onglet **Wireless sensors** liste maintenant tous les détecteurs enregistrés avec leurs numéros de série.

        ![TrikdisConfig, onglet Wireless sensors : un S8 Door/Window Sensor est enregistré avec son numéro de série](./tc-09-wireless-sensors.png)

    9. Ouvrez l’onglet **Zones**. Vérifiez l’affectation des zones et des partitions. Réglez **Type** sur `EOL-T` pour activer la surveillance de l’autoprotection. Cliquez sur **Write [F5]**.

        ![TrikdisConfig, tableau Zones settings avec l’affectation des zones et des partitions](./tc-10-zones.png)

    #### Association en local (sans réseau)

    L’émetteur-récepteur RF-S8 possède un bouton **LEARN** sur sa carte électronique : il permet d’entrer dans le mode d’apprentissage et d’en sortir sans connexion à un PC.

    ![Carte électronique de l’émetteur-récepteur RF-S8 avec le bouton Learn repéré](./tc-11-rfs8-photo.png)

    1. Vérifiez que le RF-S8 est enregistré dans la SP3 (visible dans la liste Modules après la configuration du firmware).
    2. Mettez la SP3 sous tension.
    3. Retirez le capot du RF-S8.
    4. Maintenez enfoncé le bouton **LEARN** du RF-S8 jusqu’à ce que le voyant NETWORK clignote en vert/rouge. Relâchez-le.
    5. Associez chaque détecteur : maintenez le bouton d’apprentissage enfoncé 5 s → quatre clignotements verts. Le voyant NETWORK passe brièvement au vert fixe après chaque association réussie.
    6. Une fois terminé, maintenez enfoncé le bouton **LEARN** du RF-S8 jusqu’à ce que le voyant NETWORK cesse de clignoter. Relâchez-le : l’émetteur-récepteur quitte le mode d’apprentissage.
    7. Raccordez un câble USB Mini-B à la SP3. Ouvrez TrikdisConfig → **Read [F4]**.
    8. Vérifiez les numéros de série dans l’onglet **Wireless sensors**.
    9. Affectez les zones et les partitions dans l’onglet **Zones** → **Write [F5]**.

    #### Supprimer un détecteur sans fil

    1. Connectez-vous à la SP3 (USB ou à distance) → **Read [F4]**.
    2. Dans **Wireless sensors**, réglez le **Device type** du détecteur sur `Disabled`.
    3. Cliquez sur **Write [F5]**.

---

## Référence des voyants : émetteur-récepteur RF-S8

| Voyant | État | Signification |
|-----|-------|---------|
| NETWORK | Clignotement vert/rouge | Mode d’apprentissage actif |
| NETWORK | Vert fixe (5 s) | Détecteur associé avec succès |
| POWER | Éteint | Pas de tension d’alimentation |
| POWER | Vert clignotant | Fonctionnement normal |
| POWER | Jaune clignotant | Tension d’alimentation basse (≤ 11,5 V) |
| POWER | Jaune fixe | Pas de communication RS485 avec la SP3 |
