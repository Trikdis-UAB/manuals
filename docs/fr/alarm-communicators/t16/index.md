# Émetteur radio T16

<div style="text-align: center;">

<img src="./image1.webp" alt="Face avant d’un émetteur radio TRIKDIS T16V : connecteur d’antenne, voyants NETWORK, DATA et POWER, et deux borniers le long du bord inférieur." width="400">

</div>

## Description 

L’émetteur radio T16 est un appareil radio multifonction qui transmet les messages d’événements des centrales d’alarme par les réseaux radio TRIKDIS.

L’émetteur peut envoyer ses propres messages d’événements, ainsi que ceux reçus des centrales d’alarme, au centre de télésurveillance (CMS), avec la possibilité de les transmettre aussi à l’utilisateur final.

#### Caractéristiques

**Communication**

- Envoie les messages d’événements au centre de télésurveillance.

- Protocoles de réseau radio RAS3, RAS2M, LARS1, LARS.

- Puissance de sortie de 1 W à 5 W.

- Possibilité d’utiliser un transmetteur IP externe comme canal de communication principal.

- Transmission des messages d’événements avec les codes Contact ID et 4+2.

- Utilisation du numéro de compte de la centrale d’alarme pour les systèmes multipartitions.

**Configuration**

- Installation simple et rapide.

- Mises à jour du firmware.

- Deux niveaux d’accès (comptes) : installateur et administrateur.

- Possibilité de configurer à distance lorsqu’un transmetteur IP est utilisé.

**Port série, entrées et sorties**

- Port série universel pour raccorder différentes centrales d’alarme.

- L’interface de ligne téléphonique TIP/RING accepte les messages de la centrale avec les codes Contact ID et 4+2.

- Interface RS485 pour les transmetteurs IP et les modules d’extension.

- 6 entrées, types au choix : NC, NO, EOL (2,2 kΩ). (*T16V*, *T16U*)

5 entrées, types au choix : NC, NO, EOL (2,2 kΩ). (*T16U5*)

- 1 sortie. (*T16V*, *T16U*)

2 sorties. (*T16U5*)

<img alt="Face avant d’un émetteur radio TRIKDIS T16V. Les voyants sont NETWORK, DATA et POWER. Les bornes du bas portent les repères +DC, -DC, RX/CLK, TX/DATA, A RS485, B RS485, COM, TIP, IN/R-1, IN2/T-1, IN3, IN4, COM, IN5, IN6 et OUT." src="./image4.webp" style="width:2.3622047244094486in;height:3.5669291338582676in" />

### Description du fonctionnement 

Une fois raccordé aux bornes d’une centrale d’alarme, l’émetteur lit les signaux de la centrale et les transforme en messages correspondant aux codes du protocole Contact ID.

Si l’émetteur est configuré pour transmettre avec le codage du système radio RAS-3, le message *Contact ID* est transmis tel quel. S’il est configuré pour un autre codage de système radio, les messages sont convertis en codes de ce système. La table de conversion est enregistrée dans la mémoire de l’émetteur et peut être modifiée si nécessaire. Si la réception est assurée par du matériel *TRIKDIS*, les messages transmis dans n’importe quel codage sont transmis au logiciel de supervision avec leur signification exacte. Des circuits externes de type *NC, NO* ou *EOL=2,2 kΩ* peuvent être raccordés aux bornes *IN* (entrées) de l’émetteur. Si l’état du circuit change ou revient à l’état initial, l’émetteur envoie un message d’événement.

L’émetteur envoie les messages de la centrale sur une fréquence radio et avec un codage préréglés. Un même message peut être répété de 1 à 10 fois. Il est possible de régler l’émetteur pour qu’il envoie les messages avec deux codages de système radio différents, sur deux fréquences radio différentes et avec des numéros d’identification différents de l’objet protégé.

L’émetteur envoie des messages périodiques **Test** pour contrôler la connectivité. La réception de ces messages est surveillée par le logiciel de supervision des messages du centre de réception. Il est aussi possible d’envoyer en continu des messages **PING**, dont la réception est surveillée par le matériel de réception du centre.

L’émetteur contrôle automatiquement la tension d’alimentation. Si la tension descend sous 11,5 ±0,2 V, il envoie un message d’alimentation insuffisante. Si la tension remonte au-dessus de 12,6 ±0,2 V, il envoie un message de rétablissement de l’alimentation.

Si la tension d’alimentation descend sous 10 ±0,2 V, l’émetteur passe en mode veille. Avant de passer en veille, il envoie un message de chute de tension. En mode veille, l’émetteur ne mémorise ni n’envoie aucun message. Il ne repasse en mode normal que lorsqu’une tension d’alimentation de 12,6 V reste stable après sa mise sous tension.

**Source d’alimentation DC.** Raccordez le T16 directement aux bornes d’alimentation (AUX) ou aux bornes d’une batterie de 12 V. La section du fil d’alimentation de l’émetteur doit être d’au moins 1 mm<sup>2</sup>. Pendant la transmission, l’émetteur consomme 1,2 A : la stabilité de la tension d’alimentation est donc essentielle à son bon fonctionnement.

**Antenne.** L’antenne est déterminante pour une bonne qualité de liaison. Utilisez uniquement une antenne prévue pour la fréquence et la puissance utilisées. Une antenne 1/4 λ doit être orientée à la verticale et montée le plus haut possible. Évitez de la monter à un endroit où des écrans métalliques ou des cloisons en béton bloquent la réception. La qualité de la liaison est meilleure lorsque les antennes de l’émetteur et du récepteur sont en vue directe l’une de l’autre. En général, on améliore la qualité de la liaison en montant l’antenne le plus haut possible. Raccordez l’antenne à l’émetteur avec un câble coaxial de 50 Ω. Plus le câble est long, plus les pertes de signal sont importantes : utilisez de préférence un câble de 10 mètres au maximum. Pour une longueur inférieure à 5 m, un câble RG-58U ou de meilleure qualité est recommandé. Pour des longueurs plus grandes, utilisez un câble à plus faible atténuation. Après l’installation de l’émetteur, vérifiez la qualité de la liaison : envoyez quelques messages et contrôlez le niveau du signal au récepteur. Un niveau de signal d’au moins 3 est suffisant.

**Câble de données**. Le câble de données entre l’émetteur radio et la centrale ne doit pas dépasser 50 cm. S’il est plus long, utilisez un câble blindé. Raccordez le câble de données au Keybus, au port série ou au transmetteur téléphonique de la centrale. Évitez de poser le câble parallèlement aux câbles secteur, au câble d’antenne ou à d’autres sources de champ électromagnétique intense.

**Interface RS485**. Les modules W485 et TM17 peuvent être raccordés à l’interface RS485 de l’émetteur. Lorsque le bus RS485 dépasse 1 m, utilisez un câble à paires torsadées (STP 4x2x0,5). Évitez de poser le câble parallèlement aux câbles secteur, au câble d’antenne ou à d’autres sources de champ électromagnétique intense.

### Caractéristiques techniques 

| Paramètre | T16V | T16U | T16U5 |
|-----------|------|------|-------|
| Tension d’alimentation | 10-15 V DC |  |  |
| Consommation | Jusqu’à 50 mA (veille) /​ Jusqu’à 1,2 A (émission) |  |  |
| Fréquences radio | 136 MHz – 174 MHz (VHF) | 430 MHz – 512 MHz (UHF) | 430 MHz – 470 MHz (UHF) |
| Canaux radio | 2 |  |  |
| Impédance de sortie RF | 50 Ω |  |  |
| Émissions secondaires | Conforme aux exigences de la norme EN 300 113 |  |  |
| Protocoles d’émission | RAS3, RAS2M, LARS, LARS1, LARS_RAS2M, LARS1_RAS2M |  |  |
| Durée d’émission | 60-400 ms (selon le protocole radio choisi) |  |  |
| Mémoire | Jusqu’à 32 messages |  |  |
| Entrées | 6, types au choix : NC, NO, EOL (2,2 kΩ) | 6, types au choix : NC, NO, EOL (2,2 kΩ) | 5, types au choix : NC, NO, EOL (2,2 kΩ) |
| Sortie | 1, type OC, tension de commutation 15 V, 1 A | 1, type OC, tension de commutation 15 V, 1 A | 2, type OC, tension de commutation 15 V, 1 A |
| Format des messages d’événements | Contact ID ;​ 4+2 |  |  |
| Conditions de fonctionnement | Température de –20 °C à +50 °C, humidité relative de l’air 80 % à +20 °C |  |  |
| Dimensions | 113 x 71 x 26 mm |  |  |
| Poids | 0,10 kg |  |  |

Récepteurs des messages envoyés dans différents formats de système radio par les émetteurs de la série *T16*

|                     | RAS-002 | RAS-2M | LARS  | LARS1 | RAS-3_CID |
|---------------------|:-------:|:------:|:-----:|:-----:|:---------:|
| TRIKDIS R7          |  **+**  | **+**  | **+** | **+** |           |
| TRIKDIS RF7         |  **+**  | **+**  | **+** | **+** |           |
| TRIKDIS R11         |  **+**  | **+**  | **+** | **+** |   **+**   |
| TRIKDIS RF11        |  **+**  | **+**  | **+** | **+** |   **+**   |
| Autres fabricants   |         |        | **+** | **+** |           |

### Éléments de l’émetteur 

|  |  | Connecteur SMA pour l’antenne. Voyants. Encoche pour ouvrir le capot. Bornes pour le raccordement des fils. |
|--|--|----------------------------------------------------------------------------------------------------------------|
| T16V, T16U | T16U5 |  |

### Fonction des bornes 

| Borne | Description |
|----------|-------------|
| +DC | Borne d’alimentation (positif 10-15 V DC) |
| -DC | Borne d’alimentation (négatif 10-15 V DC) |
| Rx/CLK | Borne CLK du port série de la centrale d’alarme |
| Tx/DATA | Borne DATA du port série de la centrale d’alarme |
| A 485 | Borne A du bus RS485 |
| B 485 | Borne B du bus RS485 |
| COM/RING | Borne commune (négatif) ou borne RING du transmetteur téléphonique |
| TIP | Borne TIP du transmetteur téléphonique |
| IN1/R-1 | Borne de la 1re entrée, types au choix : NC, NO, EOL (2,2 kΩ). (réglage d’usine NO) ou borne de surveillance de la ligne téléphonique |
| IN2/T-1 | Borne de la 2e entrée, types au choix : NC, NO, EOL (2,2 kΩ). (réglage d’usine NO) ou borne de surveillance de la ligne téléphonique |
| IN3 | Borne de la 3e entrée, types au choix : NC, NO, EOL (2,2 kΩ). (réglage d’usine NO) |
| IN4 | Borne de la 4e entrée, types au choix : NC, NO, EOL (2,2 kΩ). (réglage d’usine NO) |
| COM | Borne commune (négatif) |
| IN5 | Borne de la 5e entrée, types au choix : NC, NO, EOL (2,2 kΩ). (réglage d’usine NO) |
| IN6 ou | Borne de la 6e entrée, types au choix : NC, NO, EOL (2,2 kΩ). (réglage d’usine NO). (T16V, T16U) |
| OUT1 | Borne de sortie, type collecteur ouvert, courant jusqu’à 1 A. (T16U5) |
| OUT1 ou | Borne de sortie, type collecteur ouvert, courant jusqu’à 1 A. (T16V, T16U) |
| OUT2 | Borne de sortie, type collecteur ouvert, courant jusqu’à 1 A. (T16U5) |

### Signalisation par voyants 

| Voyant | État | Description |
|-----------|--------------|-------------|
| NETWORK | Vert clignotant | L’émetteur radio envoie des données |
| DATA | Vert fixe | Des messages d’événements non envoyés sont en mémoire tampon |
| DATA | Rouge fixe | Débordement de la mémoire tampon |
| DATA | Rouge clignotant (1/1) | Problème de liaison avec la centrale |
| DATA | Rouge clignotant (1/10) | Problème de liaison avec le module RS-485 |
| POWER | Vert clignotant | Tension de la source d’alimentation présente |
| POWER | Jaune clignotant | Tension de la source d’alimentation faible |
| POWER | Vert et jaune clignotants | (Mode configuration) Le câble USB est branché |

### Éléments nécessaires à l’installation 

Avant de commencer l’installation, assurez-vous de disposer des éléments suivants :

1.  Un câble USB (type Mini-B) pour la configuration ;

2.  Un câble d’au moins 4 fils pour raccorder l’émetteur à la centrale ;

3.  Le manuel de la centrale à laquelle l’émetteur sera raccordé ;

4.  Une antenne ;

5.  Un tournevis plat de 2,5 mm.

Vous pouvez commander ces éléments auprès de votre distributeur local.

## Schémas et installation 

### Schémas de raccordement aux centrales d’alarme 

Liste des centrales auxquelles les émetteurs *T16V, T16U* et *T16U5* peuvent être raccordés :

| Fabricant | Modèle de centrale | T16V, T16U, T16U5 |
|--------------|---------------------|-------------------|
| DSC® | PC1616, PC1832, PC1864, PC1616, PC1832, PC1864 | + |
| PYRONIX® | MATRIX 424, MATRIX 832, MATRIX 832+, MATRIX 6, MATRIX 816 | + |
| GE® | CADDX NX-4, NX-6, NX-8, NX-8E | + |
| PARADOX® | SPECTRA SPxxxx, 1727, 1728, 1738 | + |
| PARADOX® | MAGELLAN MG5000, MG5050 | + |
| PARADOX® | DIGIPLEX EVO48, EVO192, EVOHD, NE96, EVO96 | + |
| PARADOX® | ESPRIT E55, E65, 728ULT, 738ULT | + |
| SECOlink | PAS832 | + |
| TEXECOM | PREMIER 412, 816, 816+, 832 / PREMIER ELITE 12, 24, 48, 88, 168, 640 | + |
| CROW | RUNNER | + |
| ARGUS-SPECTR | Strelec RROP | + |
| BOLID | C2000 | + |
| ROVALANT | A6-06 (LARS / MAYAK) | + |
| RISCO | LightSYS | + |
| Honeywell | Vista | + |
| INIM | Smartline | + |
| Transmetteur téléphonique | CID ; 3/1, 4/1, 4/2 2300 ; 3/1, 4/1, 4/2 1400 | + |

Les zones (entrées IN) des émetteurs ***T16V,** **T16U, T16U5*** peuvent être raccordées directement à différents appareils (p. ex. détecteurs, bouton d’alarme panique, sortie de sirène) ou aux sorties programmables PGM de la centrale. Choisissez le type de zone (entrée *IN*) adapté au fonctionnement de l’appareil raccordé.

**Source d’alimentation DC**. Raccordez l’émetteur avec un fil d’une section d’au moins 1 mm². Évitez les câbles longs (longueur recommandée : 1 m maximum). Évitez de poser le câble parallèlement aux câbles secteur, au câble d’antenne ou à d’autres sources intenses de champ électromagnétique. L’émetteur radio consomme 1,2 A en émission : une source d’énergie stable est donc nécessaire (bornes AUX de la centrale d’alarme, ou raccordement direct aux bornes de la batterie).

**Câble de données**. Le câble de données entre l’émetteur radio et la centrale ne doit pas dépasser 50 cm. S’il est plus long, utilisez un câble blindé. Raccordez le câble de données au Keybus, au port série ou au transmetteur téléphonique de la centrale. Évitez de poser le câble parallèlement aux câbles secteur, au câble d’antenne ou à d’autres sources intenses de champ électromagnétique.

#### DSC

<img class="wiring-diagram" alt="Schéma de raccordement : Keybus de la centrale DSC vers le T16. RED (+12V) vers + DC, BLK vers - DC, YEL vers Rx/CLK, GRN vers Tx/DATA." src="./wiring-dsc.webp" width="523" height="297" />

#### PARADOX

<img class="wiring-diagram" alt="Schéma de raccordement : centrale PARADOX vers le T16 par le câble EX-CRP2.4, à commander séparément. +AUX (+12V) et fil rouge R vers + DC ; -AUX et fil noir B vers - DC ; fil jaune Y vers Rx/CLK ; fil vert G vers Tx/DATA." src="./wiring-paradox.webp" width="658" height="444" />

#### CADDX

<img class="wiring-diagram" alt="Schéma de raccordement : bus clavier de la centrale CADDX vers le T16. POS (+12V) vers + DC, COM vers - DC, DATA vers Tx/DATA ; Rx/CLK n’est pas utilisée." src="./wiring-caddx.webp" width="523" height="292" />

#### TEXECOM

<img class="wiring-diagram" alt="Schéma de raccordement : centrale TEXECOM vers le T16 par le câble EX-CRP4, à commander séparément. +DC (+12V) et fil rouge R vers + DC ; -DC et fil noir B vers - DC ; fil bleu BL vers Rx/CLK ; fil blanc W vers Tx/DATA." src="./wiring-texecom.webp" width="656" height="436" />

#### CROW Runner

<img class="wiring-diagram" alt="Schéma de raccordement : bus clavier de la centrale CROW Runner vers le T16. POS (+12V) vers + DC, NEG vers - DC, CLK vers Rx/CLK, DATA vers Tx/DATA." src="./wiring-crow-runner.webp" width="523" height="292" />

#### SECOLink

<img class="wiring-diagram" alt="Schéma de raccordement : centrale SECOLink vers le T16 par le câble EX-CRP4, à commander séparément. +AUX (+12V) et fil rouge R vers + DC ; COM et fil noir B vers - DC ; fil bleu BL vers Rx/CLK ; fil blanc W vers Tx/DATA." src="./wiring-secolink.webp" width="655" height="446" />

#### ARGUS-SPEKTR STRELEC

<img class="wiring-diagram" alt="Schéma de raccordement : centrale ARGUS-SPEKTR STRELEC vers le T16. +PWR (+12V) vers + DC, GND vers - DC, TD vers Rx/CLK, RD vers Tx/DATA." src="./wiring-argus-spektr-strelec.webp" width="523" height="301" />

#### BOLID C2000

<img class="wiring-diagram" alt="Schéma de raccordement : centrale BOLID C2000 vers le T16. +U (+12V) vers + DC, GND vers - DC, Tx vers Rx/CLK, Rx vers Tx/DATA." src="./wiring-bolid-c2000.webp" width="656" height="306" />

#### PYRONIX

<img class="wiring-diagram" alt="Schéma de raccordement : centrale PYRONIX Matrix vers le T16. +AUX (+12V) vers + DC, -AUX vers - DC, KD vers Tx/DATA ; Rx/CLK n’est pas utilisée." src="./wiring-pyronix.webp" width="523" height="318" />

#### ROVALANT A6-06

<img class="wiring-diagram" alt="Schéma de raccordement : centrale ROVALANT A6-06 vers le T16. Le connecteur SLOT XP4 est relié au module série ИС-RF ; le +12V du Rovalant va à + DC du T16 et le -12V à - DC. Le connecteur série ИС-RF a trois fils, vers - DC du T16 (réunis à la ligne -12V par un point), Rx/CLK et Tx/DATA ; aucun fil du connecteur ne va à + DC." src="./wiring-rovalant-a6-06.webp" width="603" height="499" />

#### RISCO LightSYS

<img class="wiring-diagram" alt="Schéma de raccordement : bus clavier de la centrale RISCO LightSYS vers le T16. RED (+12V) vers + DC, BLK vers - DC, YEL vers Rx/CLK, GRN vers Tx/DATA." src="./wiring-risco-lightsys.webp" width="523" height="283" />

#### HONEYWELL VISTA

<img class="wiring-diagram" alt="Schéma de raccordement : bus clavier de la centrale HONEYWELL VISTA vers le T16. Borne 4 vers - DC, 5 vers + DC, 6 vers Tx/DATA, 7 vers Rx/CLK ; chaque paire de fils se croise sans point de jonction." src="./wiring-honeywell-vista.webp" width="656" height="288" />

#### INIM SMARTLINE

<img class="wiring-diagram" alt="Schéma de raccordement : centrale INIM SMARTLINE vers le T16. +12V vers + DC, GND vers - DC, -RS485 vers Rx/CLK, +RS485 vers Tx/DATA." src="./wiring-inim-smartline.webp" width="558" height="304" />

### Schéma de raccordement du transmetteur téléphonique de la centrale 

#### Sans surveillance de la ligne téléphonique

<img class="wiring-diagram" alt="Schéma de raccordement : transmetteur téléphonique de la centrale vers le T16. +AUX (+12 V) vers + DC, -AUX vers - DC, RING vers COM/RING, TIP vers TIP." src="./wiring-landline-dialer.webp" width="575" height="350" />

#### Avec surveillance de la ligne téléphonique

<img class="wiring-diagram" alt="Schéma de raccordement : transmetteur téléphonique de la centrale vers le T16 avec surveillance de la ligne téléphonique. +AUX (+12 V) vers + DC, -AUX vers - DC, RING vers COM/RING, TIP vers TIP, plus R-1 de la centrale vers IN1/R-1 du T16 et T-1 vers IN2/T-1." src="./wiring-landline-dialer-control.webp" width="632" height="398" />

!!! warning "Important"
    Ne raccordez pas le T16 à une ligne téléphonique fixe en service.
Reportez-vous aux instructions de programmation de la centrale et réglez les paramètres suivants pour son transmetteur téléphonique :

- Saisissez le numéro d’identification de la centrale, à 4 symboles (numéro de compte, 0-9, A-F) ;

- Saisissez le numéro de récepteur téléphonique à 2 symboles que la centrale appellera en cas d’événement (p. ex. : 12). Si la règle de programmation TLC de la centrale l’exige, saisissez un symbole de fin de numéro à la fin du numéro ;

- Réglez le mode de transmission des messages sur les tonalités DTMF ;

- Réglez le protocole de transmission automatique des messages sur Contact ID.

- Si vous voulez transmettre des messages spéciaux ou si la centrale n’a pas de formatage automatique des codes Contact ID, saisissez manuellement les codes d’événements voulus.

Générez un message de la centrale et vérifiez le fonctionnement de l’interface. Le clignotement du voyant DATA indique que l’émetteur lit les messages de la centrale.

Vérifiez que l’émetteur a bien envoyé au destinataire défini tous les messages de la centrale générés pendant le test.

### Schémas de raccordement des entrées 

L’émetteur dispose de 6 (ou 5) bornes d’entrée (IN1, IN2, IN3, IN4, IN5, IN6) pour raccorder des circuits de type NO, NC ou EOL. Le réglage d’usine de toutes les entrées est le type NO. Le type de circuit d’entrée se modifie dans la fenêtre TrikdisConfig **Reports → Inputs**.

Schémas de raccordement des circuits de type NO, NC et EOL :

#### Normalement ouvert (NO)

<img class="wiring-diagram" alt="Circuit d’entrée : contact normalement ouvert (NO) entre COM et INx. Court-circuit : alarme ; ouvert : rétablissement." src="./wiring-input-no.webp" width="237" height="200" />

#### Normalement fermé (NC)

<img class="wiring-diagram" alt="Circuit d’entrée : contact normalement fermé (NC) entre COM et INx. Court-circuit : rétablissement ; ouvert : alarme." src="./wiring-input-nc.webp" width="246" height="200" />

#### Normalement fermé avec résistance de fin de ligne de 2,2 k (EOL)

<img class="wiring-diagram" alt="Circuit d’entrée : contact NC avec une résistance de fin de ligne (EOL) de 2,2 k en série entre COM et INx. Court-circuit : alarme ; ouvert : alarme ; 2,2 k : rétablissement." src="./wiring-input-nc-eol.webp" width="260" height="289" />

#### Normalement ouvert avec résistance de fin de ligne de 2,2 k (EOL)

<img class="wiring-diagram" alt="Circuit d’entrée : contact NO avec une résistance de fin de ligne (EOL) de 2,2 k en parallèle entre COM et INx. Court-circuit : alarme ; ouvert : alarme ; 2,2 k : rétablissement." src="./wiring-input-no-eol.webp" width="243" height="334" />

### Schéma de raccordement des sorties PGM de la centrale 

<img alt="Schéma de raccordement : sorties PGM de la centrale vers le T16. +AUX (+12 V) vers + DC, -AUX vers - DC, PGM1 vers IN1/R-1, PGM2 vers IN2/T-1, PGM3 vers IN3, PGM4 vers IN4." src="./image16.webp" style="width:3.32750656167979in;height:2.3700043744531936in" />

Réglez les entrées (IN) de l’émetteur sur le type NO ou NC.

### Schéma de raccordement d’une sirène 

Raccordez la sirène lorsque le *TM17* est raccordé à l’émetteur. Une sirène consommant jusqu’à 1 A peut être raccordée à la sortie OUT1 (ou OUT2) de l’émetteur *T16*. Elle se déclenche si l’une des entrées (IN) de l’émetteur est activée en mode armé. La sirène s’arrête au bout de 3 minutes ou avec une clé à contact.

<img alt="Schéma de raccordement : T16 vers la sirène. OUT1 vers le fil noir de la sirène ; +DC vers son fil rouge." src="./image17.webp" style="width:3.01000656167979in;height:1.2066688538932633in" />

### Schémas de raccordement des modules RS485 

#### Module Wi-Fi W485

<img class="wiring-diagram" alt="Schéma de raccordement : centrale vers le T16 et le module Wi-Fi W485. +AUX (+12 V) vers les deux bornes +DC ; -AUX vers les deux bornes -DC ; A 485 du T16 vers A 485 du W485 et B 485 vers B 485. Liaison RS485 jusqu’à 100 m." src="./wiring-w485.webp" width="610" height="472" />

#### Lecteur TM17

<img class="wiring-diagram" alt="Schéma de raccordement : T16 vers le lecteur TM17. Une source 12 V DC, 1,5 A alimente les deux appareils ; fil rouge du TM17 vers +DC, bleu vers -DC, noir vers A 485 du T16, blanc vers B 485 du T16." src="./wiring-tm17.webp" width="576" height="480" />

#### Module Ethernet E485

<img class="wiring-diagram" alt="Schéma de raccordement : centrale vers le T16 et le module Ethernet E485. Alimentation : +AUX (+12 V) de la centrale vers les deux bornes +DC ; -AUX vers les deux bornes -DC. Liaison RS485 jusqu’à 100 m : A 485 du T16 vers A 485 du E485, B 485 vers B 485." src="./wiring-e485.webp" width="665" height="476" />

Lorsque le bus de données RS485 dépasse 1 m, utilisez un câble à paires torsadées (STP 4x2x0,5). Évitez de poser le câble parallèlement aux câbles secteur, au câble d’antenne ou à d’autres sources intenses de champ électromagnétique.

Le module Wi-Fi W485 est compatible avec l’émetteur radio T16. Le W485 envoie les messages au centre de télésurveillance (CMS) par liaison Wi-Fi, via un routeur Internet.

Le module « Ethernet » E485 est compatible avec les émetteurs radio T16. Le E485 envoie les messages du T16 au centre de télésurveillance par un réseau informatique filaire.

## Définition des paramètres avec le logiciel TrikdisConfig 

1.  Téléchargez le logiciel de configuration TrikdisConfig sur [www.trikdis.com](http://www.trikdis.com/lt) ([lien direct](https://drive.google.com/uc?export=download&id=1yXhcBs9oGJ6_qNTElp77_pmi1miGmpQV)) et installez-le.

2.  Retirez le capot avant du T16 avec un tournevis plat, comme indiqué ci-dessous :

<img alt="Trois dessins : un tournevis plat est inséré dans l’encoche du capot du T16 et appuyé vers le bas ; le capot avant est tiré vers la gauche ; la prise USB Mini-B se trouve sur le côté de l’appareil ouvert." src="./image20.webp" style="width:6.208661417322834in;height:1.6456692913385826in" />

3.  Raccordez le T16 à l’ordinateur avec un câble USB Mini-B.

4.  Lancez TrikdisConfig. Le logiciel reconnaît automatiquement l’appareil raccordé. Si nécessaire, saisissez le code administrateur ou installateur dans la fenêtre qui s’affiche : TrikdisConfig ouvre alors automatiquement la fenêtre de configuration du T16.

### Barre d’état de TrikdisConfig 

Une fois le T16 raccordé à TrikdisConfig, le logiciel affiche dans la barre d’état les informations sur l’appareil connecté :

<img alt="Barre d’état de TrikdisConfig pour le T16 : Status Reading done ; BL 1.01 ; FW 1.10 ; HW 1.02 ; Connection USB ; Role Admin. Les champs IMEI/Unique ID et numéro de série sont aussi affichés." src="./image21.webp" style="width:7.086614173228346in;height:0.6850393700787402in" />

| Élément       | Description                                             |
|---------------|---------------------------------------------------------|
| Unique ID     | Numéro de série de l’appareil                           |
| Status        | État de fonctionnement                                  |
| Device        | Type d’appareil (T16 doit s’afficher)                   |
| SN            | Numéro de série de l’appareil                           |
| BL            | Version du bootloader                                   |
| FW            | Version du firmware de l’appareil                       |
| HW            | Version matérielle de l’appareil                        |
| State         | Mode de connexion au logiciel (par USB ou à distance)   |
| Administrator | Niveau d’accès (affiché une fois le code d’accès validé) |

!!! note
    Cliquez sur **Read [F4]** pour que le logiciel lise et affiche les paramètres
    actuellement enregistrés dans l’appareil. / Cliquez sur **Write [F5]** pour enregistrer
    dans l’appareil les paramètres définis dans le logiciel. / Cliquez sur **Save [F9]**
    pour enregistrer les paramètres dans un fichier de configuration. Vous pourrez charger
    ces paramètres dans d’autres appareils par la suite, ce qui permet de configurer
    rapidement plusieurs appareils avec les mêmes paramètres. / Cliquez sur **Open [F8]** et
    choisissez un fichier de configuration pour consulter des paramètres enregistrés
    précédemment. / Pour revenir aux paramètres d’usine, cliquez sur le bouton **Restore**
    en bas à gauche de l’écran.
Après un clic sur **Read [F4]**, le logiciel lit et affiche les paramètres actuellement enregistrés dans le T16. Définissez les paramètres nécessaires d’après les descriptions des fenêtres du logiciel ci-dessous.

### Fenêtre « Main Setting » 

**Onglet « Settings »**

<img alt="Fenêtre MainSetting de TrikdisConfig pour le T16, onglet Settings. Serial interface est coché et Telephone line interface est décoché. La liste Security panel model commence par « PARADOX DIGIPLEX EVO48, EVO192 » et est coupée au bord droit. Radio Frequency 1 et 2 sont activées ; toutes deux affichent RF Protocol RAS-3, Account ID 1FFF, System 0, Event transmit 5 times et Test event transmit 4 times. Radio Frequency 1 affiche RF Name / Frequency 1+1 MHz et RF Power 4W." src="./image22.webp" style="width:7.086614173228346in;height:4.0984251968503935in" />

**Groupe « Main settings »**

- **Serial interface** : cochez la case lorsque le T16 est raccordé au port série.

- **Telephone line interface** : cochez la case lorsque le T16 est raccordé au transmetteur téléphonique de la centrale.

- **Security panel model** : indiquez le type de centrale à laquelle l’émetteur sera raccordé.

**Groupe « Radio frequency 1 »**

- **Enabled** : cochez la case pour activer le canal radio de l’émetteur.

- **RF protocol** : indiquez le protocole radio à utiliser (RAS-2M, RAS-3, LARS, LARS1, LARS_RAS2M, LARS1_RAS2M).

- **Account ID** : saisissez le numéro d’identification de l’utilisateur pour les événements internes et les événements de la centrale envoyés par l’émetteur.

- **Group** : saisissez le numéro d’identification partiel de l’utilisateur (utilisé uniquement avec le protocole radio LARS).

- **Use security panel account** : cochez la case pour que les événements de la centrale soient envoyés avec l’identifiant de la centrale d’alarme. Toutes les centrales ne permettent pas d’utiliser ce numéro d’identification.

- **System** : numéro de système du réseau radio. Sert à répartir les objets (utilisateurs) en groupes dans un réseau radio.

- **RF name/frequency** : nom de la fréquence du canal radio ; il peut être défini dans la fenêtre **Options > Available radio frequencies**.

- **RF power** : choisissez la puissance de l’émetteur (1-5 W).

- **Event transmit** : saisissez le nombre de répétitions de la transmission des événements (1 à 10 fois). (Il est recommandé de conserver les paramètres par défaut.)

- **Test event transmit** : saisissez le nombre de répétitions de la transmission des tests (1 à 10 fois). (Il est recommandé de conserver les paramètres par défaut.)

**Groupe « Radio frequency 2 »**

Les paramètres sont identiques à ceux de **Radio frequency 1**.

**Onglet « Access »**

<img alt="Fenêtre MainSetting de TrikdisConfig pour le T16, onglet Access. Les champs Administrator access code et Installer access code contiennent des valeurs masquées. Sous Allow Installer to change, Protocol, Account ID, Identification, System, RF, Power, Event transmission repeat, Events, CID to Uni table et Network 2 allowed sont tous cochés." src="./image23.webp" style="width:7.086614173228346in;height:3.7007874015748032in" />

**Groupe « Access »**

- **Administrator access code** : donne un accès complet à la configuration de l’émetteur. Le code peut comporter jusqu’à 6 symboles, chiffres ou caractères latins. (Code par défaut : 1234.)

- **Installer access code** : donne un accès limité à la configuration de l’émetteur (code d’usine : 1234).

**Groupe « Allow Installer to change »**

La configuration de l’émetteur radio T16 comporte deux niveaux d’accès (administrateur et installateur). L’administrateur a accès à toutes les fonctions de configuration. L’accès installateur permet de modifier la configuration de l’émetteur de façon limitée. L’administrateur peut indiquer quels paramètres l’installateur (l’utilisateur) peut modifier.

### Fenêtre « Events » 

**Onglet « Inputs »**

<img alt="Fenêtre Events de TrikdisConfig pour le T16, onglet Inputs. Partition number vaut 99. Les entrées 1 à 6 sont activées, numérotées 001 à 006, de type NO avec Delay 0 s, et ont le code 130 en Event et en Restore pour Radio Frequency 1 et 2. Le menu Type propose None, NC, NO et EOL." src="./image24.webp" style="width:7.086614173228346in;height:3.4330708661417324in" />

- **Enabled** : cochez la case pour envoyer des événements lorsque l’entrée est déclenchée.

- **No** : attribuez un numéro à l’entrée.

- **Type** : indiquez le type d’entrée (NO, NC, EOL).

- **Delay** : indiquez la temporisation de déclenchement de l’entrée (s).

- **Event F1** : code d’événement envoyé par le 1er canal de l’émetteur radio (le code CID est défini automatiquement).

- **Restore F1** : code de rétablissement de l’événement envoyé par le 1er canal de l’émetteur radio (le code CID est défini automatiquement).

- **Event F2** : code d’événement envoyé par le 2e canal de l’émetteur radio (le code CID est défini automatiquement).

- **Restore F2** : code de rétablissement de l’événement envoyé par le 2e canal de l’émetteur radio (le code CID est défini automatiquement).

**Onglet « Events »**

<img alt="Fenêtre Events de TrikdisConfig pour le T16, onglet Events, avec Partition number 99. Low battery, Sleep mode, Test, TM17 Open/Close et Power Supply Failure sont activés. Les deux fréquences radio affichent les mêmes codes : Low battery 311 en événement et en rétablissement ; Sleep mode 302 ; Configuration changed 306 ; RS485 error et Security panel lost 350 en événement et en rétablissement ; Power On 700 ; Special et Test 602 ; TM17 Open/Close 401 en événement et en rétablissement ; Power Supply Failure 444." src="./image25.webp" style="width:7.086614173228346in;height:3.421259842519685in" />

- **Enabled** : cochez la case pour activer l’envoi des événements internes :
- **Low battery** : tension d’alimentation inférieure à 11,5 V.

- **Sleep mode** : tension d’alimentation inférieure à 10 V.

- **Configuration change** : modification de la configuration de l’émetteur.

- **RS485 error** : problème avec les appareils raccordés au bus RS485.

- **Security panel lost** : liaison perdue entre l’émetteur et la centrale d’alarme.

- **Power ON** : mise sous tension de l’émetteur.

- **Special** : utilisation d’un code spécial dans le réseau radio, lorsqu’un répéteur radio avec les modes « listen » et « cancel » est utilisé.

- **Test** : message de test périodique.

- **TM17 Open/Close** : pour envoyer les messages Open/Close lorsque le lecteur TM17 est utilisé.

- **Power Supply Failure** : l’événement de défaut d’alimentation est envoyé lorsque la tension de la source d’alimentation DC est inférieure à 11,5 V pendant l’envoi de messages.
- **Radio frequency 1** : codes des événements internes qui seront envoyés par le premier canal radio au déclenchement et au rétablissement de l’événement.
- **Radio frequency 2** : codes des événements internes qui seront envoyés par le deuxième canal radio au déclenchement et au rétablissement de l’événement.

**Onglet « Supervision »**

<img alt="Fenêtre Events de TrikdisConfig pour le T16, onglet Supervision. Pour Radio Frequency 1 et 2, Test Period vaut 24 h, First test after vaut 0 h et Ping period vaut 0 min. Send test only if there is no event et Send Ping only if there is no event sont cochés pour les deux." src="./image26.webp" style="width:7.086614173228346in;height:2.3661417322834644in" />

- **Test period** : indiquez l’intervalle entre deux messages de test envoyés par les 1er et 2e canaux. Les tests périodiques servent à contrôler régulièrement le fonctionnement des systèmes radio. Une période de test typique est de 24 h ; elle peut être réduite jusqu’à 1 heure. Le logiciel de supervision du centre de télésurveillance suit automatiquement le message de test. Un avertissement est généré si aucun message de test ne provient de l’objet.
- **First test delay** : indiquez le délai avant le premier message après la mise sous tension. Le but est de répartir l’envoi des messages sur la journée (24 heures) pour éviter de surcharger le réseau. Indiquez les délais pour les 1er et 2e canaux.

- **Send test only if there is no event** : cochez la case pour n’envoyer les messages de test que lorsqu’aucun message d’événement n’est en cours d’envoi.

- **PING period** : indiquez l’intervalle d’envoi des signaux PING**.** Les messages PING servent avant tout à surveiller le fonctionnement de l’équipement de l’objet protégé. Ils sont générés et envoyés à intervalles courts (toutes les 5 à 10 minutes) et le récepteur du centre de télésurveillance les surveille automatiquement. Il faut garder à l’esprit que le réseau radio est conçu pour transmettre des messages d’événements : les messages PING ne doivent donc servir que pour les objets protégés les plus importants du réseau, afin d’éviter de le surcharger.

- **Send PING only if there is no event** : cochez la case pour n’envoyer les signaux PING que lorsqu’aucun message d’événement n’est en cours d’envoi.

### Fenêtre « RS485 modules » 

**Onglet « Modules list »**

<img alt="Fenêtre RS485 modules de TrikdisConfig pour le T16, onglet Modules list. Detect external RS485 device automatically est décoché. Le module d’ID 1 est de type TM17 ; le menu Type de l’ID 2 propose Not Available, W485/W17u, TM17 et E485. Les champs de numéro de série sont présents." src="./image27.webp" style="width:7.086614173228346in;height:3.822834645669291in" />

- **Detect external RS485 device automatically** : cochez la case pour activer l’identification automatique des modules raccordés au bus RS485.

- **Type** : sélectionnez dans la liste le module raccordé au bus RS485 de l’émetteur.

- **Serial No** : indiquez le numéro de série du module raccordé. Ce numéro figure sur l’étiquette du module ou de son emballage.

- **Send confirmation to security panel** : si un transmetteur IP (Wi-Fi, LAN) est raccordé au bus RS485 du T16 comme canal principal, la case cochée permet à la centrale de recevoir une confirmation de réception du message envoyé, ce qui rend la transmission des messages plus fiable. Toutes les centrales ne disposent pas de cette option. Si la centrale choisie ne la propose pas, la case est inactive.

!!! note
    Vous ne pouvez raccorder à l’émetteur T16 qu’un seul module TM17 et un seul
    module W485 (ou E485).
**Onglet « Module 1 »**

<img alt="Fenêtre RS485 modules de TrikdisConfig pour le T16, onglet Module 1. DKey1 et DKey2 contiennent des identifiants de clés à contact ; DKey3 à DKey9 affichent 0. Sound level vaut 25." src="./image28.webp" style="width:7.086614173228346in;height:2.6653543307086616in" />

Il est possible de raccorder un lecteur TM17 à l’émetteur T16. Une fois le lecteur TM17 raccordé, l’émetteur peut servir de centrale d’alarme. Jusqu’à 9 clés à contact (iButton) peuvent être affectées au lecteur (dont une « clé maître ») pour commander l’état du système de sécurité (armé/désarmé).

- **Dkey 1 – Dkey 9** : saisissez les numéros d’identification des clés à contact (iButton).

- **Sound level** : saisissez le niveau sonore du signal du lecteur (de 0 à 100).

#### Ajout de clés à contact (iButton) 

1.  Si la liste des clés à contact est vide, la première clé présentée au lecteur est ajoutée, enregistrée sur la première ligne de la liste et devient la **clé maître**.

2.  Pour activer le mode d’enregistrement des clés à contact, présentez la **clé maître** au lecteur pendant au moins 10 secondes. Le voyant « State » s’éteint. Lorsque le mode d’enregistrement est activé, le voyant du lecteur TM17 clignote en vert et un signal sonore retentit.

3.  Présentez au lecteur la clé que vous voulez enregistrer. Le signal sonore du lecteur s’arrête. La clé est maintenant ajoutée à la liste. Retirez la clé du lecteur. Le voyant vert du lecteur cesse de clignoter et reste allumé en vert fixe. Quelques secondes plus tard, le lecteur quitte automatiquement le mode d’enregistrement des clés. Le voyant « State » s’allume en vert et le voyant vert du lecteur s’éteint.

4.  Pour ajouter une autre clé, activez de nouveau le mode d’enregistrement des clés.

5.  Pour supprimer toutes les clés (y compris la clé maître), présentez la **clé maître** au lecteur pendant au moins 20 s.

#### Utilisation de l’émetteur comme centrale d’alarme 

Une fois le lecteur TM17 raccordé, l’émetteur peut servir de centrale d’alarme. Vous pouvez raccorder des contacts de détecteurs aux entrées de l’émetteur (IN1 – IN6). Si le module W485 (ou E485) est en plus raccordé à l’émetteur radio, le système de sécurité peut être commandé à distance par un réseau informatique.

#### Réglages par défaut des entrées (IN) et de la sortie (OUT)

| Borne | Description |
|----------|-------------|
| IN1 | Borne de la 1re entrée, types au choix : NC, NO, EOL (2,2 kΩ). (réglage par défaut NO). Zone temporisée. Juste après l’armement du système d’alarme, la zone peut être violée pendant la temporisation de sortie. Si elle reste violée après la temporisation de sortie, un signal est généré sur la sortie OUT1 et un message est envoyé. Si la zone est violée alors que le système d’alarme est armé, le décompte de la temporisation d’entrée commence. Si le système d’alarme n’est pas désarmé pendant ce délai, un signal est généré sur la sortie OUT1 et un message est envoyé. |
| IN2 (IN3, IN4, IN5, IN6) | Borne de l’entrée 2 (3, 4, 5, 6), type au choix : NC, NO, EOL (2,2 kΩ). (réglage par défaut NO). Zone instantanée. Si la zone est violée alors que le système d’alarme est armé, un signal est généré sur la sortie OUT1 (ou OUT2) et un message est envoyé immédiatement. |
| OUT1 ou | Borne de sortie, type collecteur ouvert, courant jusqu’à 1 A. Pour raccorder une sirène. (T16V, T16U) |
| OUT2 | Borne de sortie, type collecteur ouvert, courant jusqu’à 1 A. Pour raccorder une sirène. (T16U5) |

Les voyants clignotants du TM17 signalent les entrées activées pendant que le système est armé. Lorsque l’alarme est désarmée (en présentant une clé au lecteur), les voyants continuent de clignoter. Pour les arrêter, présentez de nouveau la clé au lecteur.

#### Signalisation par voyants du lecteur *TM17*

| Voyant | État | Description |
|-----------|-------|-------------|
| 1 (2, 3, 4, 5, 6) | Éteint | Zone non déclenchée |
| 1 (2, 3, 4, 5, 6) | Rouge fixe | Zone déclenchée |
| 1 (2, 3, 4, 5, 6) | Rouge clignotant | La zone déclenchée a déclenché le système de sécurité |
| State | Vert fixe | La partition est désarmée |
| State | Vert clignotant | Décompte de la temporisation de sortie en cours |
| State | Rouge fixe | La partition est armée |
| State | Rouge clignotant | Décompte de la temporisation d’entrée en cours |
| Trouble | Éteint | Aucun problème de fonctionnement |
| Trouble | 9 clignotements rouges | Problème de liaison avec le module RS485 |

<img alt="Fenêtre RS485 modules de TrikdisConfig pour le T16, onglet W485. Primary est activé avec Domain or IP 195.16.187.20, Port 44454 et TCP. Backup est activé avec Domain or IP 196.10.20.30, Port 6021 et TCP. Protegus est activé ; DHPC mode est coché. Les champs réseau affichés sont Static IP 192.168.1.27, Subnet mask 255.255.255.0, Default gateway 192.168.1.254, DNS 1 8.8.8.8 et DNS 2 8.8.4.4. Wifi SSID name vaut TRIKDIS ; les champs de clé de chiffrement et Wifi SSID password sont présents." src="./image29.webp" style="width:7.086614173228346in;height:3.677165354330709in" />

**Onglet « W485 »** **Groupe « Primary »**

- **Enabled** : la case cochée active le canal de communication principal.

- **TRK encryption key** : clé de chiffrement des messages à 6 chiffres. La clé écrite dans le module doit correspondre à celle du récepteur.

- **Domain or IP** : saisissez le nom de domaine ou l’adresse IP du récepteur.

- **Port** : saisissez le numéro de port réseau du récepteur.

- **TCP or UDP** : sélectionnez le protocole (TCP ou UDP) avec lequel les événements sont envoyés.

**Groupe « Backup »**

Activez le mode canal de secours pour envoyer les événements par ce canal en cas de perte de la liaison par le canal principal. Les paramètres du canal de secours sont les mêmes que ceux décrits ci-dessus.

**Groupe « Protegus »**

- **Enabled** : active le service Protegus ; le T16 peut alors échanger des données avec l’application Protegus et être configuré à distance avec TrikdisConfig.

  - **DHCP mode** : mode d’enregistrement du module Wi-Fi sur le réseau (manuel ou automatique).

  - **Static IP** : adresse IP statique, lorsque le mode d’enregistrement manuel est choisi.

  - **Subnet mask** : masque de sous-réseau, lorsque le mode d’enregistrement manuel est choisi.

  - **Default gateway** : adresse de la passerelle, lorsque le mode d’enregistrement manuel est choisi.

  - **DNS1, DNS2** : (Domain Name System) désigne le serveur qui fournit l’adresse IP d’un domaine. Utilisé lorsqu’un nom de domaine (et non une adresse IP) est saisi dans le champ **Domain or IP** du canal de communication. Le serveur DNS de Google est défini par défaut.

  - **Wifi SSID name** : nom du réseau Wi-Fi auquel le W485 se connecte.

- **Wifi SSID password** : mot de passe du réseau Wi-Fi.

<img alt="Fenêtre RS485 modules de TrikdisConfig pour le T16, onglet E485. Primary est activé avec Domain or IP 195.16.187.20, Port 44454 et TCP. Backup est activé avec Domain or IP 193.10.20.30, Port 6021 et TCP. Protegus est activé ; DHPC mode est coché. Les champs réseau affichés sont Static IP 192.168.1.27, Subnet mask 255.255.255.0, Default gateway 192.168.1.254, DNS 1 8.8.8.8 et DNS 2 8.8.4.4. Les champs de clé de chiffrement sont présents." src="./image30.webp" style="width:7.086614173228346in;height:3.661417322834646in" />

**Onglet « E485 »** **Groupe « Primary »**

- **Enabled** : la case cochée active le canal de communication principal.

- **TRK encryption key** : clé de chiffrement des messages à 6 chiffres. La clé écrite dans le module doit correspondre à celle du récepteur.

- **Domain or IP** : saisissez le nom de domaine ou l’adresse IP du récepteur.

- **Port** : saisissez le numéro de port réseau du récepteur.

- **TCP or UDP** : sélectionnez le protocole (TCP ou UDP) avec lequel les événements sont envoyés.

**Groupe « Backup »**

Activez le mode canal de secours pour envoyer les événements par ce canal en cas de perte de la liaison par le canal principal. Les paramètres du canal de secours sont les mêmes que ceux décrits ci-dessus.

**Groupe « Protegus »**

- **Enabled** : active le service Protegus ; le T16 peut alors échanger des données avec l’application Protegus et être configuré à distance avec TrikdisConfig.

  - **DHCP mode** : mode d’enregistrement du module Wi-Fi sur le réseau (manuel ou automatique).

  - **Static IP** : adresse IP statique, lorsque le mode d’enregistrement manuel est choisi.

  - **Subnet mask** : masque de sous-réseau, lorsque le mode d’enregistrement manuel est choisi.

  - **Default gateway** : adresse de la passerelle, lorsque le mode d’enregistrement manuel est choisi.

  - **DNS1, DNS2** : (Domain Name System) désigne le serveur qui fournit l’adresse IP d’un domaine. Utilisé lorsqu’un nom de domaine (et non une adresse IP) est saisi dans le champ **Domain or IP** du canal de communication. Le serveur DNS de Google est défini par défaut.

### Fenêtre « Options » 

<img alt="Fenêtre Options de TrikdisConfig pour le T16. Available radio frequencies liste les fréquences RF name 1+1 à 160 MHz et 1+2 à 140 MHz. Les champs New RF Frequency Name et Frequency value in MHz se trouvent au-dessus des boutons Add et Remove." src="./image31.webp" style="width:7.086614173228346in;height:3.52755905511811in" />

**Groupe « Available radio frequencies »**

Vous pouvez ajouter à la liste ou en supprimer les fréquences radio que l’émetteur T16 peut utiliser. Les fréquences radio reçoivent des « noms » (Names).

### Fenêtre « CID to UNI table » 

<img alt="Fenêtre CID to UNI table de TrikdisConfig pour le T16. Le tableau modifiable associe des codes CID aux codes RAS-2M et LARS ; certaines lignes affichent +z." src="./image32.webp" style="width:7.086614173228346in;height:3.1811023622047245in" />

Les codes Contact ID reçus de la centrale du système de sécurité sont convertis en codes du système radio (RAS2M, LARS). Seuls les messages Contact ID décrits dans le tableau (colonne CID) sont convertis en codes du système radio et envoyés au centre de télésurveillance. Le symbole « ? » représente un chiffre quelconque à cette position. Le symbole « z » signifie que le chiffre à cette position s’ajoute au code principal du système radio. Le tableau est modifiable, mais ne le modifiez qu’avec précaution et seulement en cas de nécessité : des erreurs dans le tableau peuvent empêcher le système de fonctionner correctement.

!!! note
    Une fois la configuration terminée, cliquez sur **Write [F5]**, attendez la fin
    de l’enregistrement des données, puis débranchez le câble USB.
### Rétablissement des paramètres d’usine 

Pour rétablir les paramètres d’usine de l’**émetteur**, cliquez sur le bouton **Restore** dans TrikdisConfig**.**

<img alt="Zone Default settings de TrikdisConfig pour le T16 : le bouton Restore est mis en évidence." src="./image33.webp" style="width:7.086614173228346in;height:1.1338582677165354in" />

## Test de l’émetteur radio T16 

Une fois la configuration et l’installation terminées, contrôlez le système :

1.  Vérifiez que l’alimentation est branchée ;

2.  Pour tester les entrées du T16, activez-les et vérifiez que les messages corrects arrivent au récepteur du centre de télésurveillance ;

3.  Effectuez un test d’alarme pour vérifier que les événements du système d’alarme sont correctement reçus par le centre de télésurveillance (CMS).

## Mise à jour du firmware 

!!! note
    Lorsque le T16 est connecté à TrikdisConfig, le logiciel
    propose automatiquement de mettre à jour le firmware de l’appareil si des mises à jour
    sont disponibles. Cette fonction nécessite une connexion Internet. Un antivirus installé
    sur votre ordinateur peut bloquer la mise à jour automatique du firmware. Dans ce cas,
    vous devrez reconfigurer votre antivirus.
Le firmware du T16 peut aussi être mis à jour ou changé manuellement. Tous les paramètres précédents du T16 sont conservés après la mise à jour si la case **« Preserve settings »** est cochée. Lors de l’installation manuelle du firmware, il est possible de passer à une version plus récente ou plus ancienne. Pour effectuer la mise à jour :

1.  Lancez TrikdisConfig.

2.  Raccordez le T16 à l’ordinateur avec un câble USB Mini-B. Si une version plus récente du firmware existe, le logiciel propose automatiquement de l’installer.

3.  Sélectionnez **Firmware**.

    <img alt="Fenêtre Firmware de TrikdisConfig pour le T16. Le chemin Open firmware est renseigné, Preserve settings est coché, les boutons Open firmware et Update (F12) sont visibles et la progression est à 0 %." src="./image34.webp" style="width:7.086614173228346in;height:3.090551181102362in" />

4.  Cliquez sur le bouton **Open firmware** et sélectionnez le fichier de firmware voulu. Si vous n’avez pas le fichier, le dernier fichier de firmware peut être téléchargé par les <u>utilisateurs enregistrés</u> sur [www.trikdis.com](http://www.trikdis.com), dans la section de téléchargement du T16.

5.  Cliquez sur le bouton **Update [F12]**.

6.  Attendez la fin de la mise à jour.

## Exigences de sécurité 

L’émetteur radio doit être installé et entretenu par du personnel qualifié.

Avant l’installation, lisez attentivement ce manuel afin d’éviter des erreurs pouvant entraîner un dysfonctionnement, voire endommager l’équipement.

Coupez l’alimentation avant d’effectuer tout raccordement électrique.

Les changements, modifications ou réparations non autorisés par le fabricant entraînent la perte de vos droits au titre de la garantie.
