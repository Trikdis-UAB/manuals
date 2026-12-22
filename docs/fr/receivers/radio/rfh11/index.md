---
pdf: rfh11-original.pdf
---

# Récepteur radio RFH11

<div style="text-align: center;">
  <img src="./image1.webp" alt="Boîtier blanc du récepteur radio TRIKDIS : module en retrait en face avant, voyants d'état, ouvertures USB et reset, et connecteur d'antenne." style="width: 100%; max-width: 600px;">
</div>

## À propos du récepteur radio

Le **récepteur radio RFH11** reçoit les messages radio codés dans la bande VHF ou UHF. Le module intégré fonctionne avec les systèmes de codage RAS3, RAS2M, LARS, LARS1 et Milcol-D.

Le récepteur dispose de filtres programmables qui permettent de filtrer les messages selon :

- l’intervalle de répétition des messages
- les sous-systèmes du système de codage
- la voie de communication
- la séquence des numéros de compte

> **Remarque :** Sur demande du client, nous configurons le récepteur avec des paramètres prédéfinis.

## Principales caractéristiques techniques

| Désignation | Description |
|------|-------------|
| Plage de fréquences de fonctionnement | 146 – 174 MHz (VHF) ou 430 – 470 MHz (UHF) |
| Espacement des canaux | 12,5 kHz |
| Erreur de réglage de la fréquence | ± 200 Hz maximum |
| Sensibilité | Au moins 0,5 μV |
| Modulation | FFSK/FSK |
| Formats décodés | RAS-3, RAS-2M, LARS, LARS-1, Milcold-D |
| Formats de sortie | Monas3 et Surgard |
| Mémorisation des messages | 300 derniers messages reçus |
| Alimentation principale | Secteur 100 – 240 V (50 / 60 Hz) AC |
| Ports de sortie de données RS232 | 1 x DB9 |
| Température de fonctionnement | De 0 °C à +55 °C |
| Dimensions | 225 x 235 x 115 mm |
| Poids | 1,21 kg, avec les câbles |

## Contenu de la livraison

| Élément | Quantité |
|------|----------|
| Récepteur | 1 pce |
| Câble d’alimentation secteur de 1,5 m | 1 pce |
| Câble Null Modem R232 de 1,8 m | 1 pce |

> **Remarque :** Le câble *USB* de programmation du récepteur n’est pas fourni.

## Alimentation

Le récepteur est alimenté par le secteur (courant alternatif AC). Pour garantir un fonctionnement continu, raccordez le récepteur à une batterie de 12 V, 7 Ah, qui assure une alimentation de secours pendant 12 heures.

## Structure du récepteur

| N° | Élément | N° | Élément |
|-----|---------|-----|---------|
| 1 | Voyants | 5 | Port de sortie de données RS232 |
| 2 | Port de connexion USB | 6 | Raccordement de la batterie de secours |
| 3 | Bouton RESET | 7 | Connecteur d’alimentation et bouton marche/arrêt |
| 4 | Connecteur d’antenne | | |

### Signalisation lumineuse

| Voyant LED | Fonctionnement | Signification |
|---------------|-----------|-------|
| « Power » | LED verte clignotante | La tension d’alimentation est suffisante |
| « Power » | LED jaune clignotante | La tension d’alimentation est faible (inférieure à 11,5 V) |
| « Power » | Clignote en vert et rouge alternativement | L’alimentation passe uniquement par l’USB (pendant la configuration) |
| « Netw. » | LED verte clignotante | Réception d’un message |
| « Netw. » | LED jaune fixe | Niveau de bruit RF dépassé |
| « Data » | LED verte | Des messages n’ont pas encore été envoyés |
| « Data » | Vert et rouge fixes simultanément | La mémoire tampon de sortie est saturée |

## Installation du système

### Étapes d’installation de l’équipement

> **Remarque :** Pour régler les paramètres, vous avez besoin du logiciel R11config. Demandez-le à votre distributeur.

1. Si l’appareil reçu n’a pas de paramètres de fonctionnement prédéfinis, réglez-les comme décrit dans **Réglage des paramètres de fonctionnement avec R11config** ci-dessous.
2. Reliez le RFH11 à l’ordinateur avec le câble RS232 pour transmettre les événements au logiciel de télésurveillance.
3. Configurez votre logiciel de télésurveillance pour afficher les messages du récepteur. Suivez les instructions de la documentation de votre logiciel de télésurveillance.
4. Raccordez l’antenne radio au connecteur d’antenne.
5. Raccordez le récepteur à l’alimentation avec le câble d’alimentation.
6. Mettez le récepteur sous tension. La LED verte clignotante indique que le récepteur est alimenté.
7. Vérifiez que votre logiciel de télésurveillance affiche les messages du récepteur RFH11.

**Si rien n’est reçu :** vérifiez la couleur de la LED *« POWER »* et assurez-vous que tous les raccordements d’alimentation sont corrects. Si le problème persiste, vérifiez que les paramètres de fonctionnement sont corrects ou contactez le support technique.

### Réglage des paramètres de fonctionnement avec R11config

1. Reliez le récepteur à l’ordinateur avec un câble USB et lancez le programme R11config (demandez-le à votre distributeur).

   1.1. Dans la fenêtre qui s’ouvre, saisissez le mot de passe Admin **1234** et cliquez sur [Enter].

> **Remarque :** Si le mot de passe est inconnu, vous pouvez afficher le type du récepteur et la version du logiciel et du firmware en cliquant sur [Device info].

<img alt="Écran de connexion de R11config" src="./image4.webp" style="width: 100%; max-width: 500px;">

> **Remarque :** **Les pilotes USB doivent être installés sur l’ordinateur.** Lors de la première connexion du récepteur à un ordinateur, Windows doit ouvrir la fenêtre *Assistant Ajout de nouveau matériel* pour installer les pilotes USB. Téléchargez le fichier de pilote USB *\*.inf* correspondant à votre version de Windows sur le site [http://www.trikdis.com/en/](http://www.trikdis.com/en/). Dans la fenêtre de l’assistant, sélectionnez *Oui, cette fois seulement* et cliquez sur *Suivant*. Lorsque la fenêtre *Veuillez choisir vos options de recherche et d’installation* s’ouvre, cliquez sur *Parcourir* et sélectionnez l’emplacement où le fichier *\*.inf* a été enregistré. Suivez les autres instructions de l’assistant pour terminer l’installation du pilote USB.

2. Sélectionnez la rubrique [Settings] du programme, puis [COM port] dans la liste déroulante [COM Port], et sélectionnez le port auquel le module est raccordé.

> **Remarque :** Le port auquel l’appareil est raccordé n’apparaît qu’une fois l’appareil correctement connecté.

<img alt="Paramètres de R11config" src="./image5.webp" style="width: 100%; max-width: 400px;">

**Paramètres de la rubrique Main :**

3. Lisez les paramètres du récepteur en cliquant sur [Read].
4. Réglez [Frequency] et [Transmitter ID] dans la rubrique Main du programme.
5. Dans la liste déroulante [Transmitter ID], vous choisissez comment le récepteur identifie l’émetteur :

   - **Account ID** – le numéro Account ID programmé identifie l’émetteur.
   - **Transmitter SN** – le numéro de série unique identifie l’émetteur.
   - **Transmitter SN + Account ID** – l’émetteur est identifié par les deux numéros (Transmitter SN et Account ID).

> **Remarque :** Le paramètre [Transmitter ID] doit être réglé de façon identique dans tous les émetteurs radio.

<img alt="Paramètres principaux de R11config" src="./image7.webp" style="width: 100%; max-width: 400px;">

**Paramètres de la rubrique Filters :**

- [Time filter] – durée pendant laquelle un même message est rejeté (durée recommandée : 90 secondes).
- [RF Coding/Subsystem Filter] – double-cliquez sur le tableau, sélectionnez les systèmes de codage radio voulus (RAS3, RAS2M, LARS, LARS1, Milcol-D) et cochez les sous-systèmes autorisés en réception.
- [Account ID filter] – saisissez les plages (de – à) de numéros Account ID des émetteurs autorisés en réception.
- [Repeater filter] – saisissez les plages (de – à) de numéros de répéteur autorisés en réception.

**Paramètres de la rubrique Reports :**

<img alt="Paramètres Reports de R11config" src="./image9.webp" style="width: 100%; max-width: 400px;">

Réglage des paramètres de sortie vers le logiciel de télésurveillance ou les modules de transmission :

6. Réglez le protocole de sortie :

   6.1. Avec le logiciel de télésurveillance MonasMS, réglez [Output protocol] sur *Monas3*. Sinon, sélectionnez le protocole Surgard ou Ademco.

   6.2. Décochez [Repeater Mode].

   6.3. Réglez les paramètres suivants : [Receiver Number], [Line number], [System], [Account ID], [HB Period] et [Baud Rate] pour RS232.

7. Sélectionnez les messages de service à envoyer :

   7.1. Double-cliquez sur la ligne voulue du tableau [Events]. Cochez la case [Active] si le code d’événement doit être envoyé. Les codes d’événement recommandés figurent dans l’annexe A.

<img alt="Tableau des événements de R11config" src="./image10.webp" style="width: 100%; max-width: 500px;">

**Paramètres de la rubrique Settings :**

8. Vous pouvez saisir de nouvelles fréquences ou supprimer les fréquences existantes. Ces fréquences seront ensuite disponibles dans la rubrique Main.

<img alt="Paramètres de fréquence de R11config" src="./image11.webp" style="width: 100%; max-width: 500px;">

9. Tous les paramètres peuvent être enregistrés en cliquant sur le bouton [Save]. Ils pourront ensuite servir de modèle pour configurer d’autres modules. Pour les ouvrir, cliquez sur [Open] et indiquez l’emplacement. Pour quitter le programme, cliquez sur [Exit].

## Annexe A — Codes d’événement recommandés pour les messages de service

Exemple de format de code d’événement :
`1401FFFF 12345601001234********03 301 99 000`

Où :

| Champ | Signification |
|-------|---------|
| 1234 | numéro d’objet |
| 03 | événement/rétablissement |
| 301 | code d’événement |
| 99 | sous-groupe |
| 000 | emplacement |

| Événement | Code RAS-3D | Code ECID | Recommandation |
|-------|-------------|-----------|----------------|
| Power ON | 0330199000 | R301 99 000 | ne pas envoyer |
| Low Battery | 0130299000 | E302 99 000 | envoyer |
| Low Battery Restore | 0330299000 | R302 99 000 | envoyer |
| High RF Noise | 0135599000 | E355 99 000 | envoyer |
| RF Noise Restore | 0335599000 | R355 99 000 | envoyer |
| Cfg. Change | 0362899000 | R628 99 000 | envoyer |
| Time fault | 0170099000 | E700 99 000 | ne pas envoyer |
| Time Set | 0370099000 | R700 99 000 | ne pas envoyer |
| MCI Error | 0171299000 | E712 99 000 | ne pas envoyer |
| MCI Restore | 0371299000 | R712 99 000 | ne pas envoyer |
| RS232 Error | 0171399000 | E713 99 000 | ne pas envoyer |
| RS232 Restore | 0371399000 | R713 99 000 | ne pas envoyer |
| CRC Error | 0130799000 | E307 99 000 | ne pas envoyer |
| Transmitter PING | — | E770 99 00X (X = période PING suivante) | ne pas envoyer |
