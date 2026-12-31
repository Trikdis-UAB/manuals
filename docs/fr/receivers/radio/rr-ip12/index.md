---
pdf: rr-ip12-original.pdf
---

# Répéteur R-IP12

<div style="text-align: center;">
  <img src="./image1.webp" alt="Boîtier rectangulaire gris du répéteur, avec quatre vis d'angle et deux pattes de fixation." style="width: 100%; max-width: 600px;">
</div>

## Fonction du produit

Le répéteur R-IP12 est un appareil multifonction du système de transmission de messages, conçu pour répéter les messages reçus vers un centre de télésurveillance centralisé.

## Principales caractéristiques

- La configuration du répéteur est choisie en fonction de l’application visée.
- Choix des canaux de communication avec le centre de télésurveillance : GPRS / Ethernet / radio, selon les besoins.
- Les messages sont envoyés au centre de télésurveillance par le canal de communication principal ou par le canal de secours.

## Domaine d’application

Le répéteur R-IP12 peut servir à :

- répéter par voie radio les messages d’émetteurs radio ;
- répéter par des canaux de communication IP les messages d’émetteurs radio ;
- répéter par des canaux IP les messages d’autres dispositifs de réception distants.

## Principe de fonctionnement

Les messages émis par l’équipement de l’objet sont reçus par un récepteur radio ou arrivent dans le répéteur par le port série RS232. Les messages reçus sont filtrés et acheminés vers les modules de transmission selon les paramètres définis lors de la configuration.

La transmission vers le centre de télésurveillance est assurée par un ou plusieurs modules de transmission fonctionnant sur des canaux de communication différents. Après réception d’un message, le module de transmission le transmet, par son propre canal de communication, à l’équipement du centre de télésurveillance. Les messages sont envoyés dans une séquence définie, ou simultanément si deux modules de transmission (ou plus) sont utilisés.

Le schéma fonctionnel du répéteur R-IP12 est présenté sur la figure 1.

<img alt="Schéma fonctionnel du répéteur R-IP12" src="./image3.webp" style="width: 100%; max-width: 700px;">

*Fig. 1. Schéma fonctionnel du répéteur R-IP12*

Variantes possibles d’utilisation et d’équipement du récepteur, établies selon les besoins de l’application :

| Variante | R11 | GM10 | E10C | T10R | R7 | Rx / Tx |
|--------|:---:|:----:|:----:|:----:|:--:|---------|
| Base_1 | + | + x2 | — | — | — | RAS-3 → GPRS |
| Base_2 | + | + | + | — | — | RAS-3 → GPRS + Ethernet |
| Radio_1 | + | — | — | + | — | RAS-3 → radio |
| Double radio_1 | + | + x2 | — | — | + | RAS-2M + RAS-3 → GPRS |
| Double radio_2 | + | + | + | — | + | RAS-2M + RAS-3 → GPRS + Ethernet |

!!! note
    Les modules de transmission nécessaires sont installés dans le répéteur en usine.

Les variantes de base assurent l’envoi des messages radio des objets surveillés par le système de codage RAS-3, et leur réception par le récepteur radio R11. Les circuits de contrôle de la tension secteur du répéteur, de protection du boîtier et de commande du commutateur d’antenne sont également raccordés à ses entrées.

La variante radio assure l’envoi des messages radio des objets surveillés par le système de codage RAS-3, et leur réception par le récepteur radio R11. Les messages sont répétés par un seul émetteur radio raccordé. L’antenne est raccordée à l’émetteur pendant l’émission.

Les variantes radio étendues assurent l’envoi des messages radio des objets surveillés par les systèmes de codage RAS-2M, LARS et LARS1, et leur réception par le récepteur radio R11. Les informations du récepteur R7 sont acheminées vers le récepteur R11 par le port série RS232. Tout autre dispositif de réception de messages peut être raccordé au port série RS232 à la place du récepteur R7, selon les besoins.

Les informations du récepteur R11 sont acheminées vers les modules de transmission par l’interface MCI. Le module de transmission GM10 fonctionne sur le canal GPRS, le module E10C sur le canal Ethernet et l’émetteur T10R sur le canal radio. La communication avec les modules de transmission est surveillée en permanence. Si la communication avec un module de transmission est perdue, les messages sont transmis par le module suivant.

L’ordre de transmission est défini lors de la configuration du répéteur. Le dispositif de transmission désigné comme le premier fonctionne en premier et transmet les données. Si l’envoi des données par le premier dispositif échoue, ou si le récepteur R11 a déjà détecté une interruption de la communication par le premier, les données sont envoyées par le deuxième, ou, si ce dernier échoue, par le troisième module de communication. Un envoi simultané est possible pour les dispositifs sélectionnés.

Lorsque des modules de communication bidirectionnels (GPRS et Ethernet) sont utilisés, la communication avec l’équipement du centre est surveillée en permanence. Pour cela, les modules de transmission envoient des messages de test de communication spéciaux, appelés PING. Ces messages sont contrôlés par le récepteur IP RL14, RM14 (ou un équipement similaire) du centre de télésurveillance, qui renvoie un message d’accusé de réception. Si la communication est perdue, le module en informe le récepteur R11, qui achemine les messages vers l’autre module en état de marche, et les messages sont transmis par un autre canal de communication.

## Caractéristiques techniques

1. Le répéteur R-IP12 reçoit les messages radio émis par les systèmes de codage RAS-3, RAS-2M, LARS et LARS1 (selon la configuration du répéteur et les paramètres du récepteur).

2. Le récepteur R11 du répéteur R-IP12 est équipé du port série RS232 pour la réception de messages transmis avec le protocole Surgard MLR2-DG.

3. Le récepteur R11 du répéteur R-IP12 comporte quatre bornes configurables en entrée ou en sortie : entrée de type NO/NF ; sortie de type collecteur ouvert OC, commutant une tension continue jusqu’à 30 V et un courant jusqu’à 0,1 A.

4. Le répéteur est équipé de modules de transmission fonctionnant sur des canaux de communication différents :

   - **T10R** est conçu pour répéter les messages par voie radio. L’appareil fonctionne avec le codage RAS-3 et le protocole Monas-3D. Les messages peuvent être reçus par les récepteurs R11 et RF11.
   - **GM10** est conçu pour répéter les messages par le canal GPRS. Il fonctionne avec le protocole UDP/IP et le codage TRK_UDP. Les messages peuvent être reçus par le récepteur RL10 (ou un équipement similaire).
   - **E10C** est conçu pour répéter les messages par le canal Ethernet. Il fonctionne avec le protocole UDP/IP et le codage TRK_UDP. Les messages peuvent être reçus par le récepteur RL10 (ou un équipement similaire).

   Trois modules de transmission différents peuvent être installés, selon les besoins de l’application et les variantes d’équipement.

5. Le répéteur est alimenté par le secteur 230 V AC, de fréquence 50 ± 1 Hz. Puissance absorbée : 60 W maximum. Plage de tension admissible : de 120 à 250 V.

6. Le répéteur est alimenté de secours par une batterie de 12 V d’au moins 7 Ah. Le courant consommé ne dépasse pas 1,8 A (dans la variante d’équipement maximale, avec trois modules de transmission et deux modules de réception). Plage de tension admissible : de 10,5 à 13,8 V. La batterie est chargée automatiquement lorsque le secteur est présent.

7. Le répéteur fonctionne et conserve les paramètres indiqués à une température ambiante de -10 °C à +55 °C et jusqu’à 90 % d’humidité relative à +20 °C.

8. Les dimensions hors tout du répéteur ne dépassent pas 310 x 390 x 130 mm. Poids : 4 kg maximum.

## Vue d’ensemble et conception du répéteur R-IP12

Tous les éléments du répéteur R-IP12 sont montés sur une base métallique placée dans un boîtier plastique. La vue d’ensemble du répéteur R-IP12 est présentée sur la figure 2.

Les composants suivants sont visibles, capot avant retiré :

- Modules de réception R11 et R7 (en bas)
- Batterie de secours 12 V / 7 Ah
- Modules de transmission GM10, E10C et T10R
- Détecteur d’ouverture du boîtier
- Alimentation à découpage
- Entrée du secteur
- Commutateur d’antenne

*Fig. 2. Vue d’ensemble du répéteur R-IP12 (capot avant retiré)*

!!! note
    Le nombre de modules de transmission et de réception installés peut varier selon la variante d’équipement choisie et la configuration du répéteur fournie.

Le capot avant du boîtier est monté sur charnières et peut être entièrement retiré. En position de fonctionnement, le capot avant doit être fermé et fixé en plus par quatre vis.

Tous les câbles de raccordement, d’antenne et d’alimentation entrent dans le répéteur par les orifices situés en bas du boîtier.

## Préparation du répéteur

La préparation du répéteur avant sa commercialisation et sa livraison au client se déroule comme suit :

1. Choix de la variante d’équipement selon l’application visée.
2. Assemblage du répéteur.
3. Configuration des modules de réception et des modules de transmission selon les exigences.
4. Essai de fonctionnement du répéteur et préparation des documents de livraison.

!!! note
    Les documents de livraison doivent indiquer les données du client, la variante d’équipement du répéteur et les paramètres réglés des modules de réception et de transmission.

## Configuration du répéteur

Les paramètres de fonctionnement du répéteur se règlent avec le logiciel de paramétrage propre à chaque élément. La procédure détaillée est décrite dans les manuels d’installation. Les paramètres nécessaires au mode de retransmission sont présentés ci-dessous.

### 1. Réglage des paramètres du récepteur R11

Les paramètres du récepteur radio R11 se règlent avec le logiciel R11config. Il faut indiquer :

- Mode répéteur, fréquence de fonctionnement, type d’identification
- Paramètres de filtrage des messages :
  - par séquence d’ID
  - par systèmes et sous-systèmes de codage
  - par numéros internes des répéteurs
  - Temps d’insensibilité (Deaf time) à un même signal
- Protocole de sortie et paramètres d’échange, séquence de transmission vers les modules d’envoi et/ou réception activée par le port série :
  - Liste des messages générés
  - Numéros de récepteur, de ligne, de sous-système et d’ID affichés dans le message
  - Protocole de sortie
  - Entrée activée, protocole et débit d’échange
  - Séquence de fonctionnement des modules de transmission raccordés

### 2. Réglage des paramètres du module de transmission GM10

Les paramètres du module de transmission GM10 se règlent avec le logiciel G10config. Il faut indiquer :

- Paramètres d’identification du module de transmission :
  - Numéro d’ordre du module de transmission
  - ID du module de transmission

!!! note
    Deux modules ne peuvent pas avoir le même numéro d’ordre.

- Adresse du dispositif de réception auquel les messages sont envoyés :
  - Clé de chiffrement
  - Paramètres réseau
  - Adresse de réception

### 3. Réglage des paramètres du module de transmission E10C

Les paramètres du module de transmission E10C se règlent avec le logiciel Econfig. Il faut indiquer :

- Paramètres d’identification du module de transmission :
  - ID du module de transmission
- Adresse du dispositif de réception auquel les messages sont envoyés :
  - Protocole de communication du module de transmission
  - Paramètres du réseau et du récepteur (envoi entrant)
  - Paramètres du réseau (envoi sortant)
  - Mot de passe
  - Numéro d’ordre du module de transmission
  - Temps de PING du module de transmission

### 4. Réglage des paramètres de l’émetteur radio T10R

Les paramètres de l’émetteur radio T10R se règlent avec le logiciel T10config. Il faut indiquer :

- Paramètres d’identification du module de transmission, fréquence de fonctionnement et codage, nombre de répétitions des messages :
  - Protocole de codage, ID du module, sous-système, fréquence de fonctionnement et puissance de sortie
  - Nombre de répétitions des messages dans le répéteur = 1
- Paramètres de l’interface MCI et numéro d’ordre du module :
  - Activer MCI, numéro d’ordre et numéro interne du répéteur

### 5. Réglage des paramètres du récepteur R7

Les paramètres du récepteur radio R7 se règlent avec le logiciel Hyper Terminal. Il faut indiquer :

- Fréquence de fonctionnement, codage et paramètres de filtrage des messages
- Protocole de sortie Surgard MLR2-DG
- Numéros de récepteur et de ligne

!!! note
    Les paramètres des autres dispositifs de réception se règlent avec l’équipement indiqué dans les manuels d’installation de ces dispositifs.

## Installation du répéteur

Choisissez l’emplacement d’installation du récepteur en tenant compte de sa fonction, du relief et de l’étendue de la région, et en évaluant la protection contre une intrusion illicite. Le répéteur doit être installé dans un local non résidentiel, à l’accès limité et difficile. Il se monte sur un mur vertical dans une pièce (qui peut ne pas être chauffée).

Pour éviter les blessures (dues à la chaleur ou à la tension du secteur) et garantir un fonctionnement fiable et durable du répéteur, respectez les consignes de sécurité.

L’ordre d’installation recommandé est le suivant :

1. Installez les antennes radio à une hauteur de 20 à 30 m au-dessus du sol et posez le câble jusqu’au répéteur. Il est judicieux d’utiliser des antennes distinctes pour la réception et l’émission. Utilisez un câble coaxial à faible affaiblissement pour relier le répéteur à l’antenne. Un câble RG213, ou mieux, est recommandé. Érigez le mât, montez l’antenne, raccordez le câble coaxial et vérifiez l’adaptation de l’antenne à la fréquence de fonctionnement. Le rapport d’ondes stationnaires (ROS) ne doit pas dépasser 1,5.

2. Fixez le répéteur au mur vertical. L’emplacement des trous de fixation du boîtier et ses dimensions sont indiqués sur l’emballage de l’appareil. Le répéteur se fixe avec quatre vis. Raccordez les câbles du secteur et les câbles d’antenne une fois le répéteur fixé.

3. Retirez le fusible d’entrée du secteur du récepteur et raccordez les fils du secteur ainsi que la terre aux bornes de la tension alternative. La description des bornes du bornier figure dans l’annexe A. Raccordez le câble de phase à la borne protégée par le fusible. Fixez soigneusement le câble d’alimentation du secteur.

4. Si vous utilisez des modules de transmission GPRS GM10, insérez-y les cartes SIM. La carte SIM et le forfait doivent permettre l’envoi de données par le canal GPRS avec le protocole UDP. La demande du code PIN de la carte SIM doit être désactivée.

5. Si vous utilisez des modules de transmission Ethernet E10C, raccordez le câble du réseau Ethernet. Les paramètres réseau à appliquer doivent être connus et déjà saisis dans les modules.

6. Si vous utilisez l’émetteur radio T10R, raccordez le câble d’antenne au port du commutateur d’antenne central (ou au port d’antenne de l’émetteur si les antennes de réception et d’émission sont distinctes).

7. Insérez la batterie chargée, puis raccordez le fil rouge à la borne « + » de la batterie et le fil noir à la borne « − ».

!!! note
    Les voyants d’alimentation et de fonctionnement des appareils du R-IP12 clignotent lorsque l’alimentation est présente.

8. Insérez le fusible du secteur du répéteur et mettez l’alimentation secteur sous tension.

À la mise sous tension (ou après un appui sur le bouton RESET du récepteur R11), l’état des entrées du récepteur R11 est contrôlé et les messages initiaux sont envoyés. Au bout de 1 à 2 min, tous les messages sont envoyés et le répéteur est prêt à répéter les messages.

Il est recommandé de régler l’heure courante du récepteur R11.

## Test de communication

Testez la communication avec le centre de télésurveillance centralisé une fois le répéteur entièrement installé. Pour cela :

1. Vérifiez que le centre de télésurveillance reçoit les messages PING des modules de transmission GPRS et Ethernet.
2. Vérifiez que le centre de télésurveillance reçoit les messages envoyés par l’émetteur radio.
3. Vérifiez que le centre de télésurveillance reçoit les messages lorsque vous appuyez sur le détecteur de protection du boîtier du répéteur, puis le relâchez.
4. Générez les signaux d’un émetteur propre à un objet et vérifiez leur réception au centre de télésurveillance. Vérifiez toutes les combinaisons disponibles si le répéteur reçoit des signaux de plusieurs codages ou fréquences.

!!! note
    Les mêmes messages transmis par des canaux différents diffèrent entre eux et doivent être correctement décrits dans le logiciel de télésurveillance.

Le répéteur est considéré comme correctement installé si tous les messages envoyés sont bien reçus au centre de télésurveillance.

## Annexe A — Fonction des bornes du bloc d’alimentation secteur

Le câble de raccordement au secteur doit être à double isolation, avec des fils d’au moins 0,75 mm² de section. Le câble doit comporter un conducteur de protection vert-jaune.

| Couleur du fil | Description |
|--------------|-------------|
| Jaune / vert | Borne de terre |
| Marron | Borne de phase du secteur |
| Bleu | Borne de neutre du secteur |
