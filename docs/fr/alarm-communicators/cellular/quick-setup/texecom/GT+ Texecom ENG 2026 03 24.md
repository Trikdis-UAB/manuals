# Configuration rapide de la Texecom avec GT/GT+/GET

Raccordement et programmation en quelques étapes pour relier le transmetteur GT/GT+/GET à les centrales Texecom Premier et Premier Elite par le bus série, puis enregistrer le système dans Protegus2. Utilisez cette page avec les manuels complets pour tous les autres paramètres. (Les noms des bornes diffèrent légèrement entre GT, GT+ et GET, mais les raccordements sont identiques.)

!!! caution "Attention"
    L’installation et la maintenance sont réservées à un personnel qualifié. Mettez hors tension avant de raccorder. Toute modification non autorisée annule la garantie.

## Prérequis

1. GT/GT+/GET avec firmware 1.21, carte SIM insérée, code PIN désactivé, forfait de données actif.
1. Centrale Texecom Premier / Premier Elite avec accès installateur.
1. Câble Texecom EX-CRP4 pour la liaison série.
1. Numéro de compte du centre de télésurveillance, si les événements lui sont transmis.
1. Compte Protegus2 de la société ou de l’installateur et IMEI du transmetteur.

## Raccordement

Raccordez le transmetteur à la centrale d’après le schéma ci-dessous :

| **Borne du GT/GT+/GET** | **Fil du câble Texecom EX-CRP4** | **Remarques** |
| --- | --- | --- |
| +12V DC | R | Alimentation +12V |
| -12V DC | B | Masse de la centrale |
| CLK | BL | Bus série |
| DATA | W | Bus série |

<img src="../GT+ Texecom prijungimo schema ENG 2026 03 24.webp" alt="Schéma de raccordement : les fils R (rouge), B (noir), BL (bleu) et W (blanc) du câble Texecom EX-CRP4, branché sur le connecteur série de la centrale Texecom, sont reliés aux bornes +DC, -DC, CLK et DATA" class="GT+ Texecom prijungimo schema ENG 2026 03 24">

## Programmer la centrale Texecom

Les centrales Texecom doivent être programmées à la fois pour la lecture des événements et pour la commande à distance.

1. Dans **Wintex**, ouvrez **Communication Options** et allez dans l’onglet **Options**.
2. Saisissez le **UDL passcode** à 4 chiffres.
3. Vérifiez que le **UDL passcode** est identique au mot de passe de connexion PC du transmetteur (PC login password) utilisé pour la commande à distance.
4. Si vous programmez depuis un clavier, saisissez le code installateur à 4 chiffres et appuyez sur **[Menu]** pour accéder à la programmation.
5. Appuyez sur **[9]**, puis sur **[7][6][2]**, et saisissez le **UDL passcode** à 4 chiffres.
6. Appuyez sur **[Yes]** et quittez la programmation en appuyant sur **[Menu]**.

<!-- MISSING-SCREENSHOT: gt-texecom-programming -->

## Ajouter le système dans Protegus2

<div class="steps-grid">
  <div class="step-card">
        <strong>Étape 1.</strong> Appuyez sur <strong>Ajouter un système</strong> (Add new system).
        <img src="../../dsc pc/GT+ dsc pc585 1 ENG 2026 01 06.webp" alt="Protegus2, liste des systèmes vide : le bouton plus en bas à droite est mis en évidence">
  </div>


  <div class="step-card">
        <strong>Étape 2.</strong> Saisissez l’<strong>IMEI</strong> du transmetteur, puis appuyez sur <strong>Suivant</strong> (Next).
        <img src="../../dsc pc/GT+ dsc pc585 2 ENG 2026 01 06.webp" alt="Protegus2, saisie de l’identifiant unique (IMEI) : le champ IMEI et le bouton Next sont mis en évidence">
  </div>


  <div class="step-card">
        <strong>Étape 3.</strong> Sélectionnez le centre de télésurveillance.
        <img src="../../dsc pc/GT+ dsc pc585 3 ENG 2026 01 06.webp" alt="Protegus2, liste de deux stations : Station 1 est mise en évidence">
  </div>


  <div class="step-card">
        <strong>Étape 4.</strong> Choisissez <strong>Texecom</strong>.
        <!-- MISSING-SCREENSHOT: gt-texecom-protegus-brand -->
  </div>


  <div class="step-card">
        <strong>Étape 5.</strong> Choisissez le modèle <strong>Premier / Premier Elite</strong> correspondant.
        <!-- MISSING-SCREENSHOT: gt-texecom-protegus-model -->
  </div>


  <div class="step-card">
        <strong>Étape 6.</strong> Saisissez l’<strong>Object ID</strong> et l’<strong>ID du module</strong> (Module ID), puis appuyez sur <strong>Suivant</strong> (Next).
        <!-- MISSING-SCREENSHOT: gt-texecom-protegus-object-module -->
  </div>


  <div class="step-card">
        <strong>Étape 7.</strong> Patientez pendant l’écriture des données.
        <img src="../../dsc pc/GT+ dsc pc585 7 ENG 2026 01 06.webp" alt="Protegus2, écran Writing configuration pendant l’écriture de la configuration dans le transmetteur">
  </div>


  <div class="step-card">
        <strong>Étape 8.</strong> Appuyez sur <strong>Ajouter à Protegus2</strong> (Add to Protegus2).
        <img src="../../dsc pc/GT+ dsc pc585 8 ENG 2026 01 06.webp" alt="Protegus2, paramètres avancés du transmetteur : le bouton Add to Protegus2, en bas à gauche, est mis en évidence">
  </div>


  <div class="step-card">
        <strong>Étape 9.</strong> Saisissez le <strong>Nom</strong> (Name) du système, puis appuyez sur <strong>Suivant</strong> (Next).
        <img src="../../dsc pc/GT+ dsc pc585 9 ENG 2026 01 06.webp" alt="Protegus2, formulaire de nouveau système : le champ du nom et le bouton Next sont mis en évidence">
  </div>


  <div class="step-card">
        <strong>Étape 10.</strong> Appuyez sur <strong>Sauter</strong> (Skip).
        <img src="../../dsc pc/GT+ dsc pc585 10 ENG 2026 01 06.webp" alt="Protegus2, confirmation System added successfully : le bouton Skip est mis en évidence">
  </div>


  <div class="step-card">
        <strong>Étape 11.</strong> Appuyez sur le système.
        <img src="../../dsc pc/GT+ dsc pc585 11 ENG 2026 01 06.webp" alt="Protegus2, liste des systèmes : le nouveau système GT+ DSC est mis en évidence, en ligne">
  </div>


  <div class="step-card">
        <strong>Étape 12.</strong> Attendez 1 minute, le temps que l’opération se termine, puis appuyez sur <strong>Transférer</strong> (Transfer).
        <img src="../../dsc pc/GT+ dsc pc585 12 ENG 2026 01 06.webp" alt="Protegus2, vue du système avec le message indiquant que l’opération peut durer jusqu’à 1 minute : le bouton Transfer est mis en évidence">
  </div>


  <div class="step-card">
        <strong>Étape 13.</strong> Saisissez l’adresse e-mail de l’utilisateur auquel l’installateur transfère le système. Appuyez sur <strong>Transférer</strong> (Transfer).
        <img src="../../dsc pc/GT+ dsc pc585 13 ENG 2026 01 06.webp" alt="Protegus2, écran Transfer system : le champ de l’adresse e-mail et le bouton Transfer sont mis en évidence">
  </div>


  <div class="step-card">
        <strong>Étape 14.</strong> Le système apparaît dans Protegus sur le téléphone de l’utilisateur.
        <img src="../../dsc pc/GT+ dsc pc585 14 ENG 2026 01 06.webp" alt="Protegus2, vue du système sur le téléphone de l’utilisateur : la partition est désarmée (Disarmed)">
  </div>


</div>

## Vérification du système

!!! tip "Conseil"
    Une fois la configuration et l’installation terminées, contrôlez le système :

    1. Générez un événement :

       - en armant ou en désarmant le système depuis le clavier de la centrale ;
       - en déclenchant une alarme de zone alors que le système est armé.

    2. Vérifiez que l’événement arrive au centre de télésurveillance et dans l’application Protegus2.
