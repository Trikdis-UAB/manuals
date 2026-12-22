# Configuration rapide des centrales Paradox SP(+)/MG(+) avec GT/GT+/GET

Raccordement et programmation en quelques étapes pour relier le transmetteur GT/GT+/GET aux centrales Paradox SP/SP+/MG/MG+ par les bornes TIP/RING et le KeyBus, puis enregistrer le système dans Protegus2. Utilisez cette page avec les manuels complets pour tous les autres paramètres. (Les noms des bornes diffèrent légèrement entre GT, GT+ et GET, mais les raccordements sont identiques.)

!!! caution "Attention"
    L’installation et la maintenance sont réservées à un personnel qualifié. Mettez hors tension avant de raccorder. Toute modification non autorisée annule la garantie.

## Prérequis

- GT/GT+/GET avec firmware 1.21 ou ultérieur, carte SIM insérée, code PIN désactivé, forfait de données actif.
- Centrale Paradox SP/SP+/MG/MG+ avec accès au clavier (code installateur disponible).
- Numéro de compte du centre de télésurveillance, si les événements lui sont transmis.
- Compte Protegus2 de la société ou de l’installateur et IMEI du transmetteur.

## Raccordement

Raccordez le transmetteur à la centrale d’après le schéma ci-dessous :

| Borne du GT/GT+/GET | Centrale Paradox | Remarques |
| --- | --- | --- |
| TIP / RING | TIP / RING | Pour l’émulation de ligne RTC (Contact ID). |
| CLK / DATA (KeyBus) | YEL / GRN (KeyBus) | Pour la commande par bus série. |
| +DC / -DC | +AUX / -AUX | Alimentation du transmetteur. |

!!! note "Remarque"
    **+DC** et **−DC** correspondent aux bornes repérées **+12 VDC** et **−12 VDC** sur les GT et GET, et **+12/24 VDC** et **−12/24 VDC** sur le GT+.

<style>
.wiring-diagram {
  max-width: 900px;
  width: 100%;
  height: auto;
  display: block;
  margin: 0 auto;
}
</style>

<img src="./wiring-diagram.svg" alt="Schéma de raccordement : les bornes TIP, RING, CLK, DATA, +DC et -DC du transmetteur sont reliées aux bornes TIP, RING, YEL, GRN, +AUX et -AUX de la centrale Paradox" class="wiring-diagram">

## Programmer la centrale Paradox (clavier LCD)

Utilisez le clavier de la centrale pour activer le Contact ID et saisir les numéros de compte :

1. Accédez à la programmation installateur : `[ENTER] 0000` (ou votre code installateur).
2. Section 801 : options générales du transmetteur téléphonique → conservez les valeurs par défaut, sauf besoin particulier.
3. Section 811 : saisissez le numéro de compte de la partition 1 (exemple : `1111` ; utilisez la valeur fournie par le centre de télésurveillance).
4. Section 812 : saisissez le numéro de compte de la partition 2 (exemple : `2222` ; utilisez la valeur fournie par le centre de télésurveillance).
5. Section 815 : saisissez le numéro de téléphone de transmission (exemple : `123456` ; utilisez la valeur fournie par le centre de télésurveillance).
6. Section 911 : définissez le mot de passe PC (exemple : `1234` ; choisissez-le selon votre politique de sécurité).
7. Appuyez sur `[CLEAR]` pour quitter la programmation.

Si les codes de votre clavier diffèrent, reportez-vous au manuel complet de la centrale Paradox.

## Ajouter le système dans Protegus2 (mobile ou web)

<style>
.steps-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 12px;
}
.step-card {
  padding: 8px;
  border: 1px solid var(--md-default-fg-color--lightest, #e0e0e0);
  border-radius: 6px;
  background: var(--md-default-bg-color, #fff);
}
.step-card img {
  width: 100%;
  height: auto;
  display: block;
}
</style>

<div class="steps-grid">
  <div class="step-card">
    <strong>Étape 1.</strong> Appuyez sur <strong>Ajouter un système</strong> (Add new system).
    <img src="./protegus-add-new-system.webp" alt="Protegus2, liste des systèmes vide : le bouton plus en bas à droite est mis en évidence">
  </div>
  <div class="step-card">
    <strong>Étape 2.</strong> Saisissez l’<strong>IMEI</strong> du transmetteur, puis appuyez sur <strong>Suivant</strong> (Next).
    <img src="./protegus-enter-imei.webp" alt="Protegus2, saisie de l’identifiant unique (IMEI) : le champ IMEI et le bouton Next sont mis en évidence">
  </div>
   <div class="step-card">
    <strong>Étape 3.</strong> Sélectionnez <strong>BUS série</strong> (Serial BUS), puis appuyez sur <strong>Suivant</strong> (Next).
    <img src="./protegus-select-serial-bus.webp" alt="Protegus2, choix du type de raccordement : l’option Serial BUS est sélectionnée et le bouton Next est mis en évidence">
  </div>
  <div class="step-card">
    <strong>Étape 4.</strong> Choisissez <strong>PARADOX</strong>.
    <img src="./protegus-select-paradox.webp" alt="Protegus2, choix de la centrale : l’option PARADOX est mise en évidence">
  </div>
  <div class="step-card">
    <strong>Étape 5.</strong> Choisissez <strong>PARADOX SP+/MG+ series KeyBus</strong>.
    <img src="./protegus-select-paradox-keybus.webp" alt="Protegus2, liste des modèles Paradox : l’option PARADOX SP+/MG+ series KeyBus est mise en évidence">
  </div>
  <div class="step-card">
    <strong>Étape 6.</strong> Saisissez l’<strong>Object ID</strong> principal (Primary Object ID), puis appuyez sur <strong>Suivant</strong> (Next).
    <img src="./protegus-primary-object-id.webp" alt="Protegus2, paramètres du transmetteur : le champ Primary Object ID et le bouton Next sont mis en évidence">
  </div>
  <div class="step-card">
    <strong>Étape 7.</strong> Patientez pendant l’écriture des données.
    <img src="./protegus-writing-data.webp" alt="Protegus2, écran Writing data to the device pendant l’écriture de la configuration dans le transmetteur">
  </div>
  <div class="step-card">
    <strong>Étape 8.</strong> Appuyez sur <strong>Suivant</strong> (Next).
    <img src="./protegus-press-next.webp" alt="Protegus2, écran Configuration successful : le bouton Next est mis en évidence">
  </div>
  <div class="step-card">
    <strong>Étape 9.</strong> Saisissez le <strong>Nom</strong> (Name) du système, puis appuyez sur <strong>Suivant</strong> (Next).
    <img src="./protegus-enter-name.webp" alt="Protegus2, formulaire de nouveau système : le champ du nom et le bouton Next sont mis en évidence">
  </div>
  <div class="step-card">
    <strong>Étape 10.</strong> Appuyez sur <strong>Sauter</strong> (Skip), si vous n’ajoutez pas d’utilisateurs maintenant.
    <img src="./protegus-skip.webp" alt="Protegus2, confirmation System added successfully : le bouton Skip est mis en évidence">
  </div>
  <div class="step-card">
    <strong>Étape 11.</strong> Attendez environ 1 minute, le temps que l’opération se termine.
    <img src="./protegus-wait.webp" alt="Protegus2, vue du système avec le message indiquant que l’opération peut durer jusqu’à 1 minute : deux partitions désarmées">
  </div>
  <div class="step-card">
    <strong>Étape 12.</strong> La configuration est terminée.
    <img src="./protegus-finished.webp" alt="Protegus2, vue du système en ligne, sans message d’attente : les partitions Area 1 et Area 2 sont désarmées">
  </div>
</div>

!!! tip "Conseil"
    Si Protegus2 ne parvient pas à terminer l’écriture des données, vérifiez le raccordement du KeyBus (YEL/GRN), la saisie de l’IMEI et l’enregistrement, dans la centrale, des paramètres du centre de télésurveillance et du Contact ID.
