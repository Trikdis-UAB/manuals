# Configuration rapide de GATOR LTE et GATOR WiFi avec iO4R

<div style="text-align: center;">
  <img src="./io4r-cover.webp" alt="Module d’extension iO4R" style="width: 100%; max-width: 420px;">
</div>

Raccordement et programmation dans Protegus2 : les étapes essentielles pour relier un module d’extension iO4R à un contrôleur de portail GATOR LTE ou GATOR WiFi. Utilisez cette page avec les notices complètes [GATOR](../gator/index.md) et [GATOR WiFi](../gator-wifi/index.md) pour tous les autres paramètres d’installation et de configuration.

L’iO4R sert à la surveillance avancée du portail. Il ajoute des entrées de garde surveillées pour les dispositifs de sécurité du portail et permet une exclusion temporaire autorisée lorsqu’un défaut de dispositif doit être isolé jusqu’à l’intervention d’un technicien. Protegus2 compte aussi les cycles complets d’ouverture et de fermeture du portail et signale quand la maintenance est due. L’installateur remplace ainsi les dépannages imprévus par des visites d’entretien planifiées et des contrats de maintenance récurrents.

!!! caution
    L’installation et l’entretien doivent être réalisés uniquement par du personnel qualifié. Coupez l’alimentation secteur et l’alimentation basse tension avant tout raccordement. Respectez les consignes de sécurité du fabricant de l’automatisme de portail et la réglementation électrique locale.

## Prérequis

- Un contrôleur de portail GATOR LTE ou GATOR WiFi disponible pour la configuration. Laissez-le hors tension pendant le raccordement.
- Le numéro de série du module d’extension iO4R.
- Un compte société ou installateur Protegus2 et l’IMEI / l’identifiant unique du contrôleur.
- Un capteur d’état du portail raccordé à l’entrée de position du portail du contrôleur.
- Les dispositifs de sécurité du portail raccordés par le module d’extension iO4R, s’ils doivent être surveillés ou exclus dans Protegus2.

## Raccordement

Raccordez le module d’extension iO4R au bus RS485 et aux bornes d’alimentation du contrôleur, comme indiqué ci-dessous.

!!! note
    Le schéma montre les repères de bornes du GATOR LTE. Pour le GATOR WiFi, utilisez les bornes correspondantes `+DC`, `-DC`, `A RS485` et `B RS485` décrites dans la notice du GATOR WiFi.

<img src="./wiring-gator-io4r.webp" alt="Schéma de raccordement du GATOR LTE et de l’iO4R">

Le module iO4R sert à exclure les dispositifs de sécurité défectueux de l’automatisme du portail. Lorsque vous excluez des dispositifs défectueux et que vous actionnez le portail, assurez-vous toujours qu’aucun obstacle ne se trouve dans la zone de manœuvre du portail.
Les dispositifs de sécurité du portail sont reliés au contrôleur de l’automatisme par le module iO4R. Le module offre quatre voies d’entrée/sortie indépendantes. Chaque entrée est associée aux contacts de sa sortie relais, comme suit :

- Entrée 1 → Sortie 1 (1 NO / 1 C / 1 NC).
- Entrée 2 → Sortie 2 (2 NO / 2 C / 2 NC).
- Entrée 3 → Sortie 3 (3 NO / 3 C / 3 NC).
- Entrée 4 → Sortie 4 (4 NO / 4 C / 4 NC).

Utilisez `3 I/O` comme entrée de position du portail pour le comptage des cycles. Un cycle n’est compté qu’après l’ouverture complète puis la fermeture complète du portail.

!!! important
    Dans la configuration de surveillance de Protegus2, `I/O 3` est réservée à la position du portail et au comptage des cycles. Ne la réaffectez pas. Les entrées `IN1` et `IN2` sont réservées au Wiegand.

## Ajouter le contrôleur et l’iO4R dans Protegus2

Connectez-vous à Protegus2 avec le compte société ou installateur, puis ajoutez le contrôleur.

<div class="steps-grid">
  <div class="step-card">
    <strong>Étape 1.</strong> Appuyez sur <strong>Ajouter un système</strong> (Add new system).
    <img src="./protegus-add-new-system.webp" alt="Protegus2, écran Add new system">
  </div>
  <div class="step-card">
    <strong>Étape 2.</strong> Saisissez l’<strong>IMEI</strong> du contrôleur, puis appuyez sur <strong>Suivant</strong> (Next).
    <img src="./protegus-enter-imei.webp" alt="Protegus2, écran de saisie de l’IMEI">
  </div>
  <div class="step-card">
    <strong>Étape 3.</strong> Sélectionnez <strong>Surveillance Gator avancée</strong> (Advanced Gator Monitoring), puis appuyez sur <strong>Suivant</strong>.
    <img src="./protegus-select-advanced-gator-monitoring.webp" alt="Protegus2, choix de Advanced Gator Monitoring">
  </div>
  <div class="step-card">
    <strong>Étape 4.</strong> Indiquez le nombre de <strong>Cycles</strong> après lequel une maintenance est nécessaire, puis appuyez sur <strong>Suivant</strong>.
    <img src="./protegus-set-cycles.webp" alt="Protegus2, écran de commande du portail et des cycles de maintenance">
  </div>
  <div class="step-card">
    <strong>Étape 5.</strong> Activez chaque sortie de l’iO4R raccordée à un dispositif de sécurité surveillé ou à un circuit d’état.
    <img src="./protegus-io4r-enable-outputs.webp" alt="Protegus2, écran d’activation des sorties de l’iO4R">
  </div>
  <div class="step-card">
    <strong>Étape 6.</strong> Saisissez le <strong>Numéro de série</strong> (Serial number) de l’iO4R, puis appuyez sur <strong>OK</strong>.
    <img src="./protegus-io4r-enter-serial.webp" alt="Protegus2, saisie du numéro de série de l’iO4R">
  </div>
  <div class="step-card">
    <strong>Étape 7.</strong> Pour chaque sortie activée, définissez le nom et l’icône, laissez le <strong>Type</strong> de la sortie sur <strong>Garde</strong> (Guard), attribuez l’entrée correspondante de l’iO4R et réglez le <strong>Type</strong> de l’entrée selon le câblage. Dans l’exemple, le type d’entrée est <strong>NO</strong>. Appuyez sur <strong>Suivant</strong>.
    <img src="./protegus-io4r-output-settings.webp" alt="Protegus2, paramètres des sorties de l’iO4R et des entrées attribuées">
  </div>
  <div class="step-card">
    <strong>Étape 8.</strong> Patientez pendant que Protegus2 écrit les données.
    <img src="./protegus-writing-data.webp" alt="Protegus2, écran d’écriture des données">
  </div>
  <div class="step-card">
    <strong>Étape 9.</strong> Appuyez sur <strong>Suivant</strong>.
    <img src="./protegus-press-next.webp" alt="Protegus2, écran avec le bouton Next">
  </div>
  <div class="step-card">
    <strong>Étape 10.</strong> Saisissez le <strong>Nom</strong> (Name) du système, puis appuyez sur <strong>Suivant</strong>.
    <img src="./protegus-enter-system-name.webp" alt="Protegus2, saisie du nom du système">
  </div>
  <div class="step-card">
    <strong>Étape 11.</strong> Appuyez sur <strong>Sauter</strong> (Skip), sauf si vous voulez ajouter des utilisateurs maintenant.
    <img src="./protegus-skip.webp" alt="Protegus2, écran avec le bouton Skip">
  </div>
  <div class="step-card">
    <strong>Étape 12.</strong> Patientez environ 1 minute.
    <img src="./protegus-wait-completion.webp" alt="Protegus2, écran d’attente de la fin de l’opération">
  </div>
</div>

## Transférer le système à l’utilisateur

Une fois la configuration terminée, transférez le système au compte Protegus2 de l’utilisateur.

<div class="steps-grid">
  <div class="step-card">
    <strong>Étape 13.</strong> Appuyez sur <strong>Menu</strong>.
    <img src="./protegus-open-menu.webp" alt="Protegus2, bouton de menu">
  </div>
  <div class="step-card">
    <strong>Étape 14.</strong> Appuyez sur <strong>Paramètres</strong> (Settings).
    <img src="./protegus-settings.webp" alt="Protegus2, entrée Settings du menu">
  </div>
  <div class="step-card">
    <strong>Étape 15.</strong> Appuyez sur <strong>Transférer le système</strong> (Transfer system).
    <img src="./protegus-transfer-system.webp" alt="Protegus2, option Transfer system">
  </div>
  <div class="step-card">
    <strong>Étape 16.</strong> Saisissez l’adresse e-mail de l’utilisateur, puis appuyez sur <strong>Transferer</strong> (Transfer).
    <img src="./protegus-enter-user-email.webp" alt="Protegus2, écran de transfert avec l’adresse e-mail de l’utilisateur">
  </div>
</div>

## Vérifier la surveillance et la commande du portail

Après le transfert, l’utilisateur doit se connecter à Protegus2 avec son compte.

!!! warning
    L’exclusion d’un dispositif de sécurité du portail peut supprimer la protection de sécurité. N’utilisez l’exclusion que comme action de service temporaire et autorisée, et rétablissez le fonctionnement normal du dispositif avant de remettre l’installation en service.

<div class="steps-grid">
  <div class="step-card">
    <strong>Étape 17.</strong> Appuyez sur <strong>Gate control</strong> pour afficher le compteur de cycles du portail.
    <img src="./protegus-gate-control.webp" alt="Protegus2, bouton Gate control">
  </div>
  <div class="step-card">
    <strong>Étape 18.</strong> Consultez <strong>Total des cycles</strong> (Total cycles) et <strong>Cycles avant maintenance</strong> (Cycles to maintenance). Si un installateur autorisé doit contrôler l’état d’un dispositif de sécurité, appuyez sur <strong>État de l’entrée</strong> (Input status).
    <img src="./protegus-gate-cycles-input-status.webp" alt="Protegus2, écran des cycles du portail et de l’état des entrées">
  </div>
  <div class="step-card">
    <strong>Étape 19.</strong> N’utilisez <strong>État de l’entrée / exclusion</strong> (Input status / bypass) que si un dispositif de sécurité a été vérifié et que son exclusion temporaire est nécessaire.
    <img src="./protegus-input-status-bypass.webp" alt="Protegus2, écran d’état et d’exclusion des entrées">
  </div>
  <div class="step-card">
    <strong>Étape 20.</strong> Appuyez sur l’icône de commande du portail pour ouvrir le portail.
    <img src="./protegus-open-gate.webp" alt="Protegus2, écran de commande d’ouverture du portail">
  </div>
</div>

## Vérification du système

1. Ouvrez et fermez complètement le portail, puis vérifiez que le compteur de cycles évolue comme prévu.
2. Déclenchez chaque entrée surveillée de l’iO4R et vérifiez que l’état de l’entrée change dans Protegus2.
3. Testez l’icône de commande du portail et vérifiez que l’automatisme du portail réagit correctement.
