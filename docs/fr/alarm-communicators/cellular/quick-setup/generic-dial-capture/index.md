# Raccordement universel TIP/RING du GT/GT+/GET à une centrale d’alarme intrusion

Utilisez cette page lorsqu’une centrale d’alarme intrusion transmet ses événements par son transmetteur téléphonique RTC (ligne fixe). Le transmetteur GT/GT+/GET se raccorde aux bornes `TIP` / `RING` de la centrale, capture automatiquement les événements Contact ID et peut, en option, armer et désarmer le système depuis Protegus2 par une zone à clé de la centrale. Utilisez cette page avec le manuel complet du transmetteur et le manuel de programmation de la centrale d’alarme.

!!! caution "Attention"
    L’installation et la maintenance sont réservées à un personnel qualifié. Mettez hors tension avant de raccorder. Toute modification non autorisée annule la garantie.

## Prérequis

- GT/GT+/GET avec firmware 1.21, carte SIM insérée, code PIN désactivé, forfait de données actif.
- Centrale d’alarme intrusion dotée d’un transmetteur téléphonique RTC qui prend en charge le Contact ID par tonalités DTMF.
- Compte Protegus2 de la société ou de l’installateur et IMEI du transmetteur.
- Code installateur de la centrale et manuel de programmation de la centrale, uniquement si la centrale ne compose pas déjà ses appels par le transmetteur téléphonique, si les paramètres de ce dernier doivent être modifiés ou si l’armement et le désarmement à distance par une zone à clé doivent être ajoutés.
- Zone libre de la centrale, programmable en zone à clé, uniquement si l’armement et le désarmement à distance sont nécessaires.

!!! note "Remarque"
    Si la centrale transmettait déjà ses événements par un transmetteur téléphonique RTC, laissez-le activé et raccordez le transmetteur aux bornes `TIP` / `RING` de la centrale. Le transmetteur décroche à l’appel de la centrale et capture automatiquement les événements Contact ID, avec l’identifiant de compte envoyé par la centrale. Ne modifiez la programmation de la centrale que si elle ne compose pas déjà ses appels, si les paramètres du transmetteur téléphonique sont incorrects, si l’identifiant de compte doit correspondre à une exigence du centre de télésurveillance ou si une zone à clé doit être ajoutée pour l’armement et le désarmement à distance.

## Raccordement

Mettez la centrale et le transmetteur hors tension avant de raccorder. Raccordez le transmetteur à l’alimentation de la centrale, aux bornes `TIP` / `RING` et à la zone à clé, comme indiqué ci-dessous.

| Borne du GT/GT+/GET | Borne de la centrale d’alarme | Fonction |
| --- | --- | --- |
| `+12V` / `GND` | `AUX+` / `AUX-` | Alimenter le transmetteur à partir de la sortie auxiliaire de la centrale. |
| `TIP` / `RING` | `TIP` / `RING` | Capturer les événements Contact ID du transmetteur téléphonique de la centrale. |
| `OUT` / `I/O` configurée en PGM | Entrée de la zone à clé | Envoyer les commandes d’armement et de désarmement depuis Protegus2. |
| `GND` / `COM` | Commun de la zone, si nécessaire | Référence commune pour le câblage de la zone à clé. |

![Schéma de raccordement : les bornes +12V, GND, TIP, RING, OUT / I/O (PGM) et GND / COM du GT/GT+/GET sont reliées aux bornes AUX+, AUX-, TIP, RING et au commun de la zone à clé de la centrale d’alarme](../../../../../images/quick-setup/generic-dial-capture.svg)

!!! warning "Avertissement"
    Câblez la zone à clé exactement comme l’exige le manuel de la centrale. Certaines centrales utilisent une entrée normalement ouverte, une entrée normalement fermée, une résistance de fin de ligne, une double résistance de fin de ligne ou une borne commune dédiée.

## Programmation de la centrale

Passez cette section si la centrale compose déjà ses appels par le transmetteur téléphonique RTC et si l’armement et le désarmement à distance ne sont pas nécessaires. Les codes de programmation diffèrent selon le fabricant et le modèle. N’utilisez le manuel de programmation de la centrale que pour les éléments à modifier.

1. Activez le transmetteur téléphonique RTC de la centrale.
2. Sélectionnez la numérotation par tonalités (DTMF).
3. Sélectionnez le format de transmission Contact ID.
4. Saisissez le numéro de téléphone du récepteur. Si la centrale transmettait déjà ses événements à un centre de télésurveillance par la ligne fixe, le numéro existant peut en général rester inchangé. Pour une nouvelle installation en capture du transmetteur téléphonique, saisissez un numéro de récepteur quelconque de plus de 4 chiffres, sauf si le manuel de la centrale impose un autre format.
5. Si les événements doivent être transmis à un centre de télésurveillance, définissez l’identifiant de compte de la centrale sur la valeur fournie par le centre. Le transmetteur peut transmettre l’identifiant de compte envoyé par la centrale : aucun Object ID distinct n’est donc nécessaire dans le transmetteur pour une capture simple.
6. Activez les événements à transmettre : alarmes, rétablissements, défauts, autoprotections et, si nécessaire, ouvertures et fermetures (armement et désarmement).
7. Programmez la zone raccordée à la sortie du transmetteur en zone à clé, uniquement si l’armement et le désarmement à distance depuis Protegus2 sont nécessaires.
8. Sélectionnez le type de zone à clé qui correspond au mode de la sortie du transmetteur : impulsionnelle ou à maintien (niveau).
9. Affectez la zone à clé à la bonne partition, puis enregistrez et quittez la programmation.

!!! important "Important"
    L’armement et le désarmement à distance depuis Protegus2 ne fonctionnent que si la zone filaire de la centrale est programmée en zone à clé. L’état affiché dans l’application dépend aussi de l’envoi, par la centrale, des événements d’ouverture et de fermeture par son transmetteur téléphonique.

## Ajouter le système dans Protegus2

<div class="steps-grid">
  <div class="step-card">
    <strong>Étape 1.</strong> Appuyez sur <strong>Ajouter un système</strong> (Add new system).
    <img src="../dsc neo hs/GT+ neo hs2016 1 ENG 2026 01 02.webp" alt="Protegus2, liste des systèmes vide : le bouton plus en bas à droite est mis en évidence">
  </div>
  <div class="step-card">
    <strong>Étape 2.</strong> Saisissez l’<strong>IMEI</strong> du transmetteur, puis appuyez sur <strong>Suivant</strong> (Next).
    <img src="../dsc neo hs/GT+ neo hs2016 2 ENG 2026 01 02.webp" alt="Protegus2, saisie de l’identifiant unique (IMEI) : le champ IMEI et le bouton Next sont mis en évidence">
  </div>
  <div class="step-card">
    <strong>Étape 3.</strong> Sélectionnez le centre de télésurveillance.
    <img src="../dsc neo hs/GT+ neo hs2016 3 ENG 2026 01 02.webp" alt="Protegus2, liste de deux stations : Station 1 est mise en évidence">
  </div>
  <div class="step-card">
    <strong>Étape 4.</strong> Choisissez <strong>TIP RING</strong>.
    <img src="../dsc neo hs/GT+ neo hs2016 4 ENG 2026 01 02.webp" alt="Protegus2, choix de la centrale : l’option TIP RING, en haut de la liste, est mise en évidence">
  </div>
  <div class="step-card">
    <strong>Étape 5.</strong> Choisissez <strong>Mode</strong>.
    <img src="../dsc neo hs/GT+ neo hs2016 5 ENG 2026 01 02.webp" alt="Protegus2, paramètre Mode avec la valeur 1. DISABLED : le champ est mis en évidence">
  </div>
  <div class="step-card">
    <strong>Étape 6.</strong> Choisissez <strong>AUTO</strong>.
    <img src="../dsc neo hs/GT+ neo hs2016 6 ENG 2026 01 02.webp" alt="Protegus2, liste des modes : l’option 2. AUTO est mise en évidence">
  </div>
  <div class="step-card">
    <strong>Étape 7.</strong> Saisissez l’<strong>Object ID</strong> si l’assistant ou la configuration de télésurveillance l’exige, saisissez l’<strong>ID du module</strong> (Module ID), puis appuyez sur <strong>Suivant</strong> (Next).
    <img src="../dsc neo hs/GT+ neo hs2016 8 ENG 2026 01 02.webp" alt="Protegus2, paramètres du transmetteur : les champs Object ID et Module ID et le bouton Next sont mis en évidence">
  </div>
  <div class="step-card">
    <strong>Étape 8.</strong> Patientez pendant l’écriture des données.
    <img src="../dsc neo hs/GT+ neo hs2016 9 ENG 2026 01 02.webp" alt="Protegus2, écran Writing configuration pendant l’écriture de la configuration dans le transmetteur">
  </div>
  <div class="step-card">
    <strong>Étape 9.</strong> Appuyez sur <strong>Ajouter à Protegus2</strong> (Add to Protegus2).
    <img src="../dsc neo hs/GT+ neo hs2016 10 ENG 2026 01 02.webp" alt="Protegus2, paramètres avancés du transmetteur : le bouton Add to Protegus2, en bas à gauche, est mis en évidence">
  </div>
  <div class="step-card">
    <strong>Étape 10.</strong> Saisissez le <strong>Nom</strong> (Name) du système, puis appuyez sur <strong>Suivant</strong> (Next).
    <img src="../dsc neo hs/GT+ neo hs2016 11 ENG 2026 01 02.webp" alt="Protegus2, formulaire de nouveau système : le champ du nom et le bouton Next sont mis en évidence">
  </div>
  <div class="step-card">
    <strong>Étape 11.</strong> Saisissez le <strong>Nom de la partition</strong> (Area name). Activez <strong>Contrôler avec Protegus2</strong> (Control with Protegus2).
    <img src="../dsc neo hs/GT+ neo hs2016 13 ENG 2026 01 02.webp" alt="Protegus2, formulaire de nouvelle partition : le champ Area name et le curseur Control with Protegus2 sont mis en évidence">
  </div>
  <div class="step-card">
    <strong>Étape 12.</strong> Choisissez la sortie PGM raccordée. Sélectionnez <strong>Impulsion</strong> (Pulse) ou <strong>Niveau</strong> (Level) selon la zone à clé de la centrale, puis appuyez sur <strong>Enregistrer</strong> (Save).
    <img src="../dsc neo hs/GT+ neo hs2016 14 ENG 2026 01 02.webp" alt="Protegus2, partition avec le curseur activé : le champ Assigned Output (PGM1) et le bouton Save sont mis en évidence">
  </div>
</div>

!!! tip "Conseil"
    Si vous n’avez besoin que de la transmission des événements, ne raccordez pas la sortie de la zone à clé et laissez l’armement et le désarmement à distance désactivés dans Protegus2.

## Contrôle du système

- [ ] Armez et désarmez la centrale depuis le clavier.
- [ ] Déclenchez une alarme de test alors que le système est armé.
- [ ] Vérifiez que les événements arrivent dans Protegus2. Si les événements sont transmis à un centre de télésurveillance, vérifiez que celui-ci les reçoit avec l’identifiant de compte attendu.
- [ ] Armez et désarmez le système depuis Protegus2, si la zone à clé est raccordée.
- [ ] Vérifiez que la centrale suit la commande de l’application, puis transmet à Protegus2 l’événement d’ouverture ou de fermeture.
- [ ] Si les événements n’arrivent pas, vérifiez l’activation du transmetteur téléphonique de la centrale, la numérotation DTMF, le format Contact ID, le numéro de téléphone, le raccordement `TIP` / `RING` et, uniquement si les événements doivent atteindre un centre de télésurveillance, l’identifiant de compte.
