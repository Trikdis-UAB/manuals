# Configuration rapide de l’Interlogix NX-8v2 avec GT/GT+/GET

Raccordement et programmation en quelques étapes pour relier le transmetteur GT/GT+/GET à la centrale Interlogix NX-8v2 par le KeyBus, puis enregistrer le système dans Protegus2. Utilisez cette page avec les manuels complets pour tous les autres paramètres. (Les noms des bornes diffèrent légèrement entre GT, GT+ et GET, mais les raccordements sont identiques.)

!!! caution "Attention"
    L’installation et la maintenance sont réservées à un personnel qualifié. Mettez hors tension avant de raccorder. Toute modification non autorisée annule la garantie.

## Prérequis

1. GT/GT+/GET avec firmware 1.21, carte SIM insérée, code PIN désactivé, forfait de données actif.
1. Centrale Interlogix NX-8v2 avec accès au clavier (code installateur disponible).
1. Numéro de compte du centre de télésurveillance, si les événements lui sont transmis.
1. Compte Protegus2 de la société ou de l’installateur et IMEI du transmetteur.

## Raccordement

Raccordez le transmetteur à la centrale d’après le schéma ci-dessous :

| **Borne du GT/GT+/GET** | **Centrale Interlogix** | **Remarques** |
| --- | --- | --- |
| +12V DC/-12V DC | POS/COM | Alimentation du transmetteur |
| DATA | DATA | KeyBus |


<img src="../GT+ interlogix nx 8v2 prijungimo schema ENG 2025 12 30.webp" alt="Schéma de raccordement : les bornes +12 VDC, -12 VDC et DATA du transmetteur sont reliées aux bornes POS, COM et DATA de l’Interlogix NX-8V2" class="GT+ interlogix nx 8v2 prijungimo schema ENG 2025 12 30">


## Programmer la centrale Interlogix NX-8v2 avec un clavier LCD

Avec le clavier de la centrale, saisissez ces sections et réglez-les comme indiqué :

**Activer la transmission en Contact ID**

| **Clavier LCD** | **Saisie au clavier** | **Description de l’action** |
| --- | --- | --- |
| System ready | `*89713` | Accédez au mode de programmation |
| Enter device address | `0#` | Accédez au menu de programmation de la centrale |
| Enter location | `4#` | Accédez au menu à options de **Phone1 events reported** (événements transmis par le téléphone 1) |
| Loc#4 Seg#1 | `12345678*` | Activez toutes les options. Appuyez sur `*` pour enregistrer et passer au menu suivant. |
| Loc#4 Seg#2 | `12345678*` | Activez toutes les options. Appuyez sur `*` pour enregistrer et revenir en arrière. |
| Enter location | `23#` | Accédez au menu **Partition features** (fonctions de la partition). |
| Loc#23 Seg#1 | `**` | Appuyez deux fois sur `*` pour accéder au menu des options de la section 3. |
| Loc#23 Seg#3 | `12345678*#` | Segment 3. Activez toutes les options, appuyez sur `*` pour enregistrer, puis sur `#` pour enregistrer et sur `#` pour revenir au menu principal. |
| Enter location | `37#` | Accédez au menu **Siren and system supervision** (sirène et supervision du système). |
| Loc#37 Seg#1 | `**` | Appuyez deux fois sur `*` pour accéder au menu des options du segment 3. |
| Loc#37 Seg#3 | `12345678*` | Segment 3. Activez toutes les options, appuyez sur `*` pour enregistrer. |
| Loc#37 Seg#4 | `12345678*#` | Segment 4. Activez toutes les options, appuyez sur `*`, puis sur `#` pour enregistrer et sur `#` pour revenir au menu principal. |
| Enter location | `90#` | Accédez au menu **Partition 2 features** (fonctions de la partition 2). |
| Loc#90 Seg#1 | `**` | Appuyez deux fois sur `*` pour accéder au menu des options de la section 3. |
| Loc#90 Seg#3 | `12345678*#` | Segment 3. Activez toutes les options, appuyez sur `*` pour enregistrer, puis sur `#` pour enregistrer et sur `#` pour revenir au menu principal. |
| Enter location | `93#` | Accédez au menu **Partition 3 features** (fonctions de la partition 3). |
| Loc#93 Seg#1 | `**` | Appuyez deux fois sur `*` pour accéder au menu des options de la section 3. |
| Loc#93 Seg#3 | `12345678*#` | Segment 3. Activez toutes les options, appuyez sur `*` pour enregistrer, puis sur `#` pour enregistrer et sur `#` pour revenir au menu principal. |
| Enter location | `96#` | Accédez au menu **Partition 4 features** (fonctions de la partition 4). |
| Loc#96 Seg#1 | `**` | Appuyez deux fois sur `*` pour accéder au menu des options de la section 3. |
| Loc#96 Seg#3 | `12345678*#` | Segment 3. Activez toutes les options, appuyez sur `*` pour enregistrer, puis sur `#` pour enregistrer et sur `#` pour revenir au menu principal. |
| Enter location | `99#` | Accédez au menu **Partition 5 features** (fonctions de la partition 5). |
| Loc#99 Seg#1 | `**` | Appuyez deux fois sur `*` pour accéder au menu des options de la section 3. |
| Loc#99 Seg#3 | `12345678*#` | Segment 3. Activez toutes les options, appuyez sur `*` pour enregistrer, puis sur `#` pour enregistrer et sur `#` pour revenir au menu principal. |
| Enter location | `102#` | Accédez au menu **Partition 6 features** (fonctions de la partition 6). |
| Loc#102 Seg#1 | `**` | Appuyez deux fois sur `*` pour accéder au menu des options de la section 3. |
| Loc#102 Seg#3 | `12345678*#` | Segment 3. Activez toutes les options, appuyez sur `*` pour enregistrer, puis sur `#` pour enregistrer et sur `#` pour revenir au menu principal. |
| Enter location | `105#` | Accédez au menu **Partition 7 features** (fonctions de la partition 7). |
| Loc#105 Seg#1 | `**` | Appuyez deux fois sur `*` pour accéder au menu des options de la section 3. |
| Loc#105 Seg#3 | `12345678*#` | Segment 3. Activez toutes les options, appuyez sur `*` pour enregistrer, puis sur `#` pour enregistrer et sur `#` pour revenir au menu principal. |
| Enter location | `108#` | Accédez au menu **Partition 8 features** (fonctions de la partition 8). |
| Loc#108 Seg#1 | `**` | Appuyez deux fois sur `*` pour accéder au menu des options de la section 3. |
| Loc#108 Seg#3 | `12345678*#` | Segment 3. Activez toutes les options, appuyez sur `*` pour enregistrer, puis sur `#` pour enregistrer et sur `#` pour revenir au menu principal. |
| Enter location | `EXIT EXIT` | Appuyez deux fois sur **EXIT** pour quitter le mode de programmation. |

## Programmer la centrale Interlogix NX-8v2 avec un clavier à LED

Avec le clavier de la centrale, saisissez ces sections et réglez-les comme indiqué :

**Activer la transmission en Contact ID**

| **Clavier LCD** | **Saisie au clavier** | **Description de l’action** |
| --- | --- | --- |
| Voyants Ready et Power allumés fixes | `*89713` | Accédez au mode de programmation |
| Le voyant Service clignote | `0#` | Accédez au menu de programmation de la centrale |
| Le voyant Service clignote, le voyant Armed est allumé fixe | `4#` | Accédez au menu à options de **Phone1 events reported** (événements transmis par le téléphone 1) |
| Tous les voyants de zone sont allumés | `12345678*` | Activez toutes les options. Appuyez sur `*` pour enregistrer et passer au menu suivant. |
| Tous les voyants de zone sont allumés | `12345678*` | Activez toutes les options. Appuyez sur `*` pour enregistrer et revenir en arrière. |
| Le voyant Service clignote, le voyant Armed est allumé fixe | `23#` | Accédez au menu **Partition features and reporting selection** (fonctions de la partition et sélection de la transmission). |
| Le voyant Service clignote, le voyant Ready est allumé fixe | `**` | Appuyez deux fois sur `*` pour accéder au menu des options de la section 3. |
| Le voyant Service clignote, le voyant Ready est allumé fixe | `12345678*#` | Segment 3. Activez toutes les options, appuyez sur `*` pour enregistrer, puis sur `#` pour enregistrer et sur `#` pour revenir au menu principal. |
| Le voyant Service clignote, le voyant Armed est allumé fixe | `37#` | Accédez au menu **Siren and system supervision** (sirène et supervision du système). |
| Le voyant Service clignote, le voyant Ready est allumé fixe | `**` | Appuyez deux fois sur `*` pour accéder au menu des options du segment 3. |
| Le voyant Service clignote, le voyant Ready est allumé fixe | `12345678*` | Segment 3. Activez toutes les options, appuyez sur `*` pour enregistrer. |
| Le voyant Service clignote, le voyant Ready est allumé fixe | `12345678*#` | Segment 4. Activez toutes les options, appuyez sur `*`, puis sur `#` pour enregistrer et sur `#` pour revenir au menu principal. |
| Le voyant Service clignote, le voyant Armed est allumé fixe | `90#` | Accédez au menu **Partition 2 features** (fonctions de la partition 2). |
| Le voyant Service clignote, le voyant Ready est allumé fixe | `**` | Appuyez deux fois sur `*` pour accéder au menu des options de la section 3. |
| Le voyant Service clignote, le voyant Ready est allumé fixe | `12345678*#` | Segment 3. Activez toutes les options, appuyez sur `*` pour enregistrer, puis sur `#` pour enregistrer et sur `#` pour revenir au menu principal. |
| Le voyant Service clignote, le voyant Armed est allumé fixe | `93#` | Accédez au menu **Partition 3 features** (fonctions de la partition 3). |
| Le voyant Service clignote, le voyant Ready est allumé fixe | `**` | Appuyez deux fois sur `*` pour accéder au menu des options de la section 3. |
| Le voyant Service clignote, le voyant Ready est allumé fixe | `12345678*#` | Segment 3. Activez toutes les options, appuyez sur `*` pour enregistrer, puis sur `#` pour enregistrer et sur `#` pour revenir au menu principal. |
| Le voyant Service clignote, le voyant Armed est allumé fixe | `96#` | Accédez au menu **Partition 4 features** (fonctions de la partition 4). |
| Le voyant Service clignote, le voyant Ready est allumé fixe | `**` | Appuyez deux fois sur `*` pour accéder au menu des options de la section 3. |
| Le voyant Service clignote, le voyant Ready est allumé fixe | `12345678*#` | Segment 3. Activez toutes les options, appuyez sur `*` pour enregistrer, puis sur `#` pour enregistrer et sur `#` pour revenir au menu principal. |
| Le voyant Service clignote, le voyant Armed est allumé fixe | `99#` | Accédez au menu **Partition 5 features** (fonctions de la partition 5). |
| Le voyant Service clignote, le voyant Ready est allumé fixe | `**` | Appuyez deux fois sur `*` pour accéder au menu des options de la section 3. |
| Le voyant Service clignote, le voyant Ready est allumé fixe | `12345678*#` | Segment 3. Activez toutes les options, appuyez sur `*` pour enregistrer, puis sur `#` pour enregistrer et sur `#` pour revenir au menu principal. |
| Le voyant Service clignote, le voyant Armed est allumé fixe | `102#` | Accédez au menu **Partition 6 features** (fonctions de la partition 6). |
| Le voyant Service clignote, le voyant Ready est allumé fixe | `**` | Appuyez deux fois sur `*` pour accéder au menu des options de la section 3. |
| Le voyant Service clignote, le voyant Ready est allumé fixe | `12345678*#` | Segment 3. Activez toutes les options, appuyez sur `*` pour enregistrer, puis sur `#` pour enregistrer et sur `#` pour revenir au menu principal. |
| Le voyant Service clignote, le voyant Armed est allumé fixe | `105#` | Accédez au menu **Partition 7 features** (fonctions de la partition 7). |
| Le voyant Service clignote, le voyant Ready est allumé fixe | `**` | Appuyez deux fois sur `*` pour accéder au menu des options de la section 3. |
| Le voyant Service clignote, le voyant Ready est allumé fixe | `12345678*#` | Segment 3. Activez toutes les options, appuyez sur `*` pour enregistrer, puis sur `#` pour enregistrer et sur `#` pour revenir au menu principal. |
| Le voyant Service clignote, le voyant Armed est allumé fixe | `108#` | Accédez au menu **Partition 8 features** (fonctions de la partition 8). |
| Le voyant Service clignote, le voyant Ready est allumé fixe | `**` | Appuyez deux fois sur `*` pour accéder au menu des options de la section 3. |
| Le voyant Service clignote, le voyant Ready est allumé fixe | `12345678*#` | Segment 3. Activez toutes les options, appuyez sur `*` pour enregistrer, puis sur `#` pour enregistrer et sur `#` pour revenir au menu principal. |
| Le voyant Service clignote, le voyant Armed est allumé fixe | `EXIT EXIT` | Appuyez deux fois sur **EXIT** pour quitter le mode de programmation. |

## Ajouter le système dans Protegus2

<div class="steps-grid">
  <div class="step-card">
        <strong>Étape 1.</strong> Appuyez sur <strong>Ajouter un système</strong> (Add new system).
        <img src="../GT+ interlogix nx 8v2 1 ENG 2025 12 29.webp" alt="Protegus2, liste des systèmes vide : le bouton plus en bas à droite est mis en évidence">
  </div>


  <div class="step-card">
        <strong>Étape 2.</strong> Saisissez l’<strong>IMEI</strong> du transmetteur, puis appuyez sur <strong>Suivant</strong> (Next).
        <img src="../GT+ interlogix nx 8v2 2 ENG 2025 12 29.webp" alt="Protegus2, saisie de l’identifiant unique (IMEI) : le champ IMEI et le bouton Next sont mis en évidence">
  </div>


  <div class="step-card">
        <strong>Étape 3.</strong> Sélectionnez le centre de télésurveillance.
        <img src="../GT+ interlogix nx 8v2 3 ENG 2025 12 29.webp" alt="Protegus2, liste de deux stations : Station 1 est mise en évidence">
  </div>


  <div class="step-card">
        <strong>Étape 4.</strong> Choisissez <strong>Interlogix</strong>.
        <img src="../GT+ interlogix nx 8v2 4 ENG 2025 12 29.webp" alt="Protegus2, choix de la centrale : l’option Interlogix est mise en évidence">
  </div>


  <div class="step-card">
        <strong>Étape 5.</strong> Choisissez <strong>NX-8</strong>.
        <img src="../GT+ interlogix nx 8v2 5 ENG 2025 12 29.webp" alt="Protegus2, liste des modèles Interlogix : NX-8 est mis en évidence">
  </div>


  <div class="step-card">
        <strong>Étape 6.</strong> Saisissez l’<strong>Object ID</strong> et l’<strong>ID du module</strong> (Module ID), puis appuyez sur <strong>Suivant</strong> (Next).
        <img src="../GT+ interlogix nx 8v2 6 ENG 2025 12 29.webp" alt="Protegus2, paramètres du transmetteur : les champs Object ID et Module ID et le bouton Next sont mis en évidence">
  </div>


  <div class="step-card">
        <strong>Étape 7.</strong> Patientez pendant l’écriture des données.
        <img src="../GT+ interlogix nx 8v2 7 ENG 2025 12 29.webp" alt="Protegus2, écran Writing configuration pendant l’écriture de la configuration dans le transmetteur">
  </div>


  <div class="step-card">
        <strong>Étape 8.</strong> Appuyez sur <strong>Ajouter à Protegus2</strong> (Add to Protegus2).
        <img src="../GT+ interlogix nx 8v2 8 ENG 2025 12 29.webp" alt="Protegus2, paramètres avancés du transmetteur : le bouton Add to Protegus2, en bas à gauche, est mis en évidence">
  </div>


  <div class="step-card">
        <strong>Étape 9.</strong> Saisissez le <strong>Nom</strong> (Name) du système, puis appuyez sur <strong>Suivant</strong> (Next).
        <img src="../GT+ interlogix nx 8v2 9 ENG 2025 12 29.webp" alt="Protegus2, formulaire de nouveau système : le champ du nom et le bouton Next sont mis en évidence">
  </div>


  <div class="step-card">
        <strong>Étape 10.</strong> Appuyez sur <strong>Sauter</strong> (Skip).
        <img src="../GT+ interlogix nx 8v2 10 ENG 2025 12 29.webp" alt="Protegus2, confirmation System added successfully : le bouton Skip est mis en évidence">
  </div>


  <div class="step-card">
        <strong>Étape 11.</strong> Appuyez sur le système.
        <img src="../GT+ interlogix nx 8v2 11 ENG 2025 12 29.webp" alt="Protegus2, liste des systèmes : le nouveau système est mis en évidence, en ligne">
  </div>


  <div class="step-card">
        <strong>Étape 12.</strong> Attendez 1 minute, le temps que l’opération se termine, puis appuyez sur <strong>Transférer</strong> (Transfer).
        <img src="../GT+ interlogix nx 8v2 12 ENG 2025 12 29.webp" alt="Protegus2, vue du système avec le message indiquant que l’opération peut durer jusqu’à 1 minute : le bouton Transfer est mis en évidence">
  </div>


  <div class="step-card">
        <strong>Étape 13.</strong> Saisissez l’adresse e-mail de l’utilisateur auquel l’installateur transfère le système. Appuyez sur <strong>Transférer</strong> (Transfer).
        <img src="../GT+ interlogix nx 8v2 13 ENG 2025 12 29.webp" alt="Protegus2, écran Transfer system : le champ de l’adresse e-mail et le bouton Transfer sont mis en évidence">
  </div>


  <div class="step-card">
        <strong>Étape 14.</strong> Le système apparaît dans Protegus sur le téléphone de l’utilisateur.
        <img src="../GT+ interlogix nx 8v2 14 ENG 2025 12 29.webp" alt="Protegus2, vue du système sur le téléphone de l’utilisateur : la partition 1 Area est désarmée (Disarmed)">
  </div>


</div>

!!! tip "Conseil"
    Une fois la configuration et l’installation terminées, contrôlez le système :

    1. Générez un événement :

       - en armant ou en désarmant le système depuis le clavier de la centrale ;
       - en déclenchant une alarme de zone alors que le système est armé.

    2. Vérifiez que l’événement arrive au centre de télésurveillance et dans l’application Protegus2.
