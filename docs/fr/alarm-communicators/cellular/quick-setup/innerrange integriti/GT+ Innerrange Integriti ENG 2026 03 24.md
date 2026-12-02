# Configuration rapide de l’Innerrange Integriti avec GT/GT+/GET

Raccordement et programmation en quelques étapes pour relier le transmetteur GT/GT+/GET à une centrale Innerrange Integriti par le port TTL Port-0, puis enregistrer le système dans Protegus2. Utilisez cette page avec les manuels complets pour tous les autres paramètres. (Les noms des bornes diffèrent légèrement entre GT, GT+ et GET, mais les raccordements sont identiques.)

!!! caution "Attention"
    L’installation et la maintenance sont réservées à un personnel qualifié. Mettez hors tension avant de raccorder. Toute modification non autorisée annule la garantie.

## Prérequis

1. GT/GT+/GET avec firmware 1.21, carte SIM insérée, code PIN désactivé, forfait de données actif.
1. Centrale Innerrange Integriti avec un firmware en version **19.1.0.36608** ou ultérieure.
1. Logiciel professionnel Innerrange en version **19.1.0.15396** ou ultérieure.
1. Câble Inner Range, référence `INTG-996795`.
1. Numéro de compte du centre de télésurveillance, si les événements lui sont transmis.
1. Compte Protegus2 de la société ou de l’installateur et IMEI du transmetteur.

## Raccordement

Raccordez le transmetteur à la centrale d’après le schéma ci-dessous :

| **Borne du GT/GT+/GET** | **Centrale Innerrange Integriti** | **Remarques** |
| --- | --- | --- |
| +12V DC | +DET | Alimentation +13V |
| -12V DC | GND 5 | Masse du port TTL Port-0 |
| CLK | Rx 3 | TTL Port-0 |
| DATA | Tx 2 | TTL Port-0 |

<img src="../GT+ Innerrange Integriti prijungimo schema ENG 2026 03 24.webp" alt="Schéma de raccordement : les bornes +DET, GND 5, Rx 3 et Tx 2 du Port 0 de la centrale Innerrange Integriti sont reliées aux bornes +DC, -DC, CLK et DATA" class="GT+ Innerrange Integriti prijungimo schema ENG 2026 03 24">

## Programmer la centrale Innerrange Integriti

1. Vérifiez que le firmware de la centrale Innerrange Integriti est en version **19.1.0.36608** ou ultérieure et que le logiciel professionnel est en version **19.1.0.15396** ou ultérieure.
2. Dans le programme de configuration Integriti, indiquez le protocole de communication **Trikdis**.
3. Réglez le format des données de transmission sur **Contact ID**.
4. Configurez le port de la centrale raccordé au transmetteur en **TTL Port-0** avec les paramètres **19200, 8, N, 1**.
5. Enregistrez les paramètres et quittez le programme.

<!-- MISSING-SCREENSHOT: gt-innerrange-integriti-programming -->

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
        <strong>Étape 4.</strong> Choisissez <strong>Innerrange</strong>.
        <!-- MISSING-SCREENSHOT: gt-innerrange-integriti-protegus-brand -->
  </div>


  <div class="step-card">
        <strong>Étape 5.</strong> Choisissez <strong>Integriti</strong>.
        <!-- MISSING-SCREENSHOT: gt-innerrange-integriti-protegus-model -->
  </div>


  <div class="step-card">
        <strong>Étape 6.</strong> Saisissez l’<strong>Object ID</strong> et l’<strong>ID du module</strong> (Module ID), puis appuyez sur <strong>Suivant</strong> (Next).
        <!-- MISSING-SCREENSHOT: gt-innerrange-integriti-protegus-object-module -->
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
