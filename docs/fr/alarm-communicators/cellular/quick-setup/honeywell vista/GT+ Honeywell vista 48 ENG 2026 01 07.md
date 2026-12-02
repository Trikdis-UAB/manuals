# Configuration rapide de la Honeywell Vista avec GT/GT+/GET

Raccordement et programmation en quelques étapes pour relier le transmetteur GT/GT+/GET à les centrales Honeywell Vista (Ademco Vista-48, Vista-20, Vista-15) par le KeyBus, puis enregistrer le système dans Protegus2. Utilisez cette page avec les manuels complets pour tous les autres paramètres. (Les noms des bornes diffèrent légèrement entre GT, GT+ et GET, mais les raccordements sont identiques.)

!!! caution "Attention"
    L’installation et la maintenance sont réservées à un personnel qualifié. Mettez hors tension avant de raccorder. Toute modification non autorisée annule la garantie.

## Prérequis

1. GT/GT+/GET avec firmware 1.21, carte SIM insérée, code PIN désactivé, forfait de données actif.
1. Centrale Honeywell Vista (Ademco Vista-48, Vista-20, Vista-15) avec accès au clavier (code installateur disponible).
1. Numéro de compte du centre de télésurveillance, si les événements lui sont transmis.
1. Compte Protegus2 de la société ou de l’installateur et IMEI du transmetteur.

## Raccordement

Raccordez le transmetteur à la centrale d’après le schéma ci-dessous :

| **Borne du GT/GT+/GET** | **Centrale Honeywell** | **Remarques** |
| --- | --- | --- |
| +12V DC/-12V DC | 5/4 | Alimentation du transmetteur |
| CLK/DATA | 7/6 | KeyBus |


<img src="../GT+ honeywell vista 48 prijungimo schema ENG 2026 01 05.webp" alt="Schéma de raccordement : les bornes +12 VDC, -12 VDC, CLK et DATA du transmetteur sont reliées aux bornes 5, 4, 7 et 6 de l’Ademco Vista-48" class="GT+ honeywell vista 48 prijungimo schema ENG 2026 01 05">

## Programmer la centrale Honeywell Ademco Vista-48 (Vista-20, Vista-15) depuis le clavier

Avec le clavier de la centrale, saisissez ces sections et réglez-les comme indiqué :

**Activer la transmission en Contact ID**

| **Saisie au clavier** | **Description de l’action** |
| --- | --- |
| `*4112800 *` | Accédez au mode de programmation |
| `*591 *` | Activez **Exit Error Report Code** (code de transmission d’erreur de sortie). |
| `*601 *` | Activez **Trouble Report Code** (code de transmission de défaut). |
| `*611 *` | Activez **Bypass reporting Code** (code de transmission d’exclusion). |
| `*621 *` | Activez **AC Mains Loss Report Code** (code de transmission de coupure secteur). |
| `*631 *` | Activez **Low Battery Report Code** (code de transmission de batterie faible). |
| `*641 *` | Activez **Test Report Code** (code de transmission de test). |
| `*651 *` | Activez **Open Report Code** (code de transmission d’ouverture). |
| `*661 *` | Activez **Arm Away/Stay Report Code** (code de transmission d’armement total/partiel). |
| `*671 *` | Activez **RF Low Battery Report Code** (code de transmission de batterie faible radio). |
| `*681 *` | Activez **Cancel Report Code** (code de transmission d’annulation). |
| `*691 *` | Activez **Alarm Restores** (rétablissements d’alarme). |
| `*701 *` | Activez **Alarm Restore Report Code** (code de transmission de rétablissement d’alarme). |
| `*711 *` | Activez **Trouble Restore Report Code** (code de transmission de rétablissement de défaut). |
| `*721 *` | Activez **Bypass Restore Report Code** (code de transmission de rétablissement d’exclusion). |
| `*731 *` | Activez **AC Mains Restore Report Code** (code de transmission de rétablissement du secteur). |
| `*741 *` | Activez **Low Battery Restore Report Code** (code de transmission de rétablissement de batterie faible). |
| `*751 *` | Activez **RF Low Restore Code** (code de rétablissement de batterie faible radio). |
| `*761 *` | Activez **Test Restore Report Code** (code de transmission de rétablissement de test). |
| `*291 *` | Activez **ECP Contact ID Output for ACM** (sortie Contact ID ECP pour l’ACM). |
| `*1891 *` | Activez **AUI Device 1 and 2 Enable** (activation des périphériques AUI 1 et 2). |
| `*99` | Quittez le mode de programmation. |

## Ajouter le système dans Protegus2

<div class="steps-grid">
  <div class="step-card">
        <strong>Étape 1.</strong> Appuyez sur <strong>Ajouter un système</strong> (Add new system).
        <img src="../GT+ honeywell vista 48 1 ENG 2026 01 05.webp" alt="Protegus2, liste des systèmes vide : le bouton plus en bas à droite est mis en évidence">
  </div>


  <div class="step-card">
        <strong>Étape 2.</strong> Saisissez l’<strong>IMEI</strong> du transmetteur, puis appuyez sur <strong>Suivant</strong> (Next).
        <img src="../GT+ honeywell vista 48 2 ENG 2026 01 05.webp" alt="Protegus2, saisie de l’identifiant unique (IMEI) : le champ IMEI et le bouton Next sont mis en évidence">
  </div>


  <div class="step-card">
        <strong>Étape 3.</strong> Sélectionnez le centre de télésurveillance.
        <img src="../GT+ honeywell vista 48 3 ENG 2026 01 05.webp" alt="Protegus2, liste de deux stations : Station 1 est mise en évidence">
  </div>


  <div class="step-card">
        <strong>Étape 4.</strong> Choisissez <strong>Honeywell</strong>.
        <img src="../GT+ honeywell vista 48 4 ENG 2026 01 05.webp" alt="Protegus2, choix de la centrale : l’option Honeywell est mise en évidence">
  </div>


  <div class="step-card">
        <strong>Étape 5.</strong> Choisissez <strong>Vista 48 (Vista 20, Vista 15)</strong>.
        <img src="../GT+ honeywell vista 48 5 ENG 2026 01 05.webp" alt="Protegus2, liste des modèles Honeywell : VISTA 48 est mis en évidence">
  </div>


  <div class="step-card">
        <strong>Étape 6.</strong> Saisissez l’<strong>Object ID</strong> et l’<strong>ID du module</strong> (Module ID), puis appuyez sur <strong>Suivant</strong> (Next).
        <img src="../GT+ honeywell vista 48 6 ENG 2026 01 05.webp" alt="Protegus2, paramètres du transmetteur : les champs Object ID et Module ID et le bouton Next sont mis en évidence">
  </div>


  <div class="step-card">
        <strong>Étape 7.</strong> Patientez pendant l’écriture des données.
        <img src="../GT+ honeywell vista 48 7 ENG 2026 01 05.webp" alt="Protegus2, écran Writing configuration pendant l’écriture de la configuration dans le transmetteur">
  </div>


  <div class="step-card">
        <strong>Étape 8.</strong> Appuyez sur <strong>Ajouter à Protegus2</strong> (Add to Protegus2).
        <img src="../GT+ honeywell vista 48 8 ENG 2026 01 05.webp" alt="Protegus2, paramètres avancés du transmetteur : le bouton Add to Protegus2, en bas à gauche, est mis en évidence">
  </div>


  <div class="step-card">
        <strong>Étape 9.</strong> Saisissez le <strong>Nom</strong> (Name) du système, puis appuyez sur <strong>Suivant</strong> (Next).
        <img src="../GT+ honeywell vista 48 9 ENG 2026 01 05.webp" alt="Protegus2, formulaire de nouveau système : le champ du nom et le bouton Next sont mis en évidence">
  </div>


  <div class="step-card">
        <strong>Étape 10.</strong> Appuyez sur <strong>Sauter</strong> (Skip).
        <img src="../GT+ honeywell vista 48 10 ENG 2026 01 05.webp" alt="Protegus2, confirmation System added successfully : le bouton Skip est mis en évidence">
  </div>


  <div class="step-card">
        <strong>Étape 11.</strong> Appuyez sur le système.
        <img src="../GT+ honeywell vista 48 11 ENG 2026 01 05.webp" alt="Protegus2, liste des systèmes : le nouveau système GT+ Honeywell est mis en évidence, en ligne">
  </div>


  <div class="step-card">
        <strong>Étape 12.</strong> Attendez 1 minute, le temps que l’opération se termine, puis appuyez sur <strong>Transférer</strong> (Transfer).
        <img src="../GT+ honeywell vista 48 12 ENG 2026 01 05.webp" alt="Protegus2, vue du système avec le message indiquant que l’opération peut durer jusqu’à 1 minute : le bouton Transfer est mis en évidence">
  </div>


  <div class="step-card">
        <strong>Étape 13.</strong> Saisissez l’adresse e-mail de l’utilisateur auquel l’installateur transfère le système. Appuyez sur <strong>Transférer</strong> (Transfer).
        <img src="../GT+ honeywell vista 48 13 ENG 2026 01 05.webp" alt="Protegus2, écran Transfer system : le champ de l’adresse e-mail et le bouton Transfer sont mis en évidence">
  </div>


  <div class="step-card">
        <strong>Étape 14.</strong> Le système apparaît dans Protegus sur le téléphone de l’utilisateur.
        <img src="../GT+ honeywell vista 48 14 ENG 2026 01 05.webp" alt="Protegus2, vue du système sur le téléphone de l’utilisateur : la partition 1 Area est désarmée (Disarmed)">
  </div>


</div>

!!! tip "Conseil"
    Une fois la configuration et l’installation terminées, contrôlez le système :

    1. Générez un événement :

       - en armant ou en désarmant le système depuis le clavier de la centrale ;
       - en déclenchant une alarme de zone alors que le système est armé.

    2. Vérifiez que l’événement arrive au centre de télésurveillance et dans l’application Protegus2.
