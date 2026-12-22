# Configuration rapide de l’Innerrange Inception avec GT/GT+/GET

Raccordement et programmation en quelques étapes pour relier le transmetteur GT/GT+/GET à une centrale Innerrange Inception par liaison série, puis enregistrer le système dans Protegus2. Utilisez cette page avec les manuels complets pour tous les autres paramètres. (Les noms des bornes diffèrent légèrement entre GT, GT+ et GET, mais les raccordements sont identiques.)

!!! caution "Attention"
    L’installation et la maintenance sont réservées à un personnel qualifié. Mettez hors tension avant de raccorder. Toute modification non autorisée annule la garantie.

## Prérequis

1. GT/GT+/GET avec firmware 1.21, carte SIM insérée, code PIN désactivé, forfait de données actif.
1. Centrale Innerrange Inception connectée à Internet, avec un firmware en version **2.3.0.3507-r0** ou ultérieure.
1. Câble USB Inner Range, référence `993030USB`.
1. Numéro de compte du centre de télésurveillance, si les événements lui sont transmis.
1. Compte Protegus2 de la société ou de l’installateur et IMEI du transmetteur.

## Raccordement

Raccordez le transmetteur à la centrale d’après le schéma ci-dessous :

| **Borne du GT/GT+/GET** | **Centrale / câble Innerrange Inception** | **Remarques** |
| --- | --- | --- |
| +12V DC | VOUT + | Alimentation de la centrale |
| -12V DC | 0V et fil noir du câble `993030USB` | Masse de la centrale |
| CLK | Fil vert du câble `993030USB` | Liaison série |
| DATA | Fil blanc du câble `993030USB` | Liaison série |

<img src="../GT+ Innerrange Inception prijungimo schema ENG 2026 03 24.webp" alt="Schéma de raccordement : les bornes VOUT +, 0V de la centrale Innerrange Inception et les fils noir, vert et blanc du câble USB 993030USB sont reliés aux bornes +DC, -DC, CLK et DATA (légendes des fils en lituanien)" class="GT+ Innerrange Inception prijungimo schema ENG 2026 03 24">

## Programmer la centrale Innerrange Inception

1. Vérifiez que la centrale Innerrange Inception a un firmware en version **2.3.0.3507-r0** ou ultérieure et qu’elle est connectée à Internet.
2. Dans un navigateur, connectez-vous à `https://skytunnel.com.au/inception/SERIALNUMBER`, où `SERIALNUMBER` est le numéro de série imprimé sur le boîtier de la centrale.
3. Ouvrez **Configuration > General > Alarm Reporting**.
4. Dans la section **3rd Party Device Configuration**, réglez la centrale comme indiqué ci-dessous.

![Page Alarm Reporting de l’Innerrange Inception, section 3rd Party Device Configuration : la case Enable 3rd Party Device Reporting (1), le champ 3rd Party Device Type réglé sur Trikdis (2) et le champ Serial Port réglé sur Serial Port 1 (3) sont entourés](../../gt-plus/image30.webp)

5. Cochez **Enable 3rd Party Device Reporting**.
6. Réglez **3rd Party Device Type** sur **Trikdis**.
7. Réglez **Serial port** sur **Serial Port 1 (Plugged In, In Use By 3rd Party Device)**.
8. Enregistrez les paramètres et quittez l’application.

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
        <!-- MISSING-SCREENSHOT: gt-innerrange-inception-protegus-brand -->
  </div>


  <div class="step-card">
        <strong>Étape 5.</strong> Choisissez <strong>Inception</strong>.
        <!-- MISSING-SCREENSHOT: gt-innerrange-inception-protegus-model -->
  </div>


  <div class="step-card">
        <strong>Étape 6.</strong> Saisissez l’<strong>Object ID</strong> et l’<strong>ID du module</strong> (Module ID), puis appuyez sur <strong>Suivant</strong> (Next).
        <!-- MISSING-SCREENSHOT: gt-innerrange-inception-protegus-object-module -->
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
