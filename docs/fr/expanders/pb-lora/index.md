# Bouton de panique sans fil PB-LoRa

<div style="text-align: center;">
  <img src="./image3.webp" alt="Face avant du bouton de panique sans fil TRIKDIS PB-LORA : une façade rouge avec un bouton métallique central, l’inscription ALARM en dessous et un voyant NETWORK à gauche." width="200">
</div>

## Description 

Le PB-LORA sert à transmettre sans fil un message d’appel d’urgence. L’appel à l’aide est déclenché par une pression sur le bouton. Le module RF-LORA, raccordé à la centrale « FLEXi » SP3, reçoit le message.

Compatible avec la centrale d’alarme [SP3](../../control-panels/sp3/index.md).

Avec un firmware de version 1.17 ou supérieure (p. ex. SP3_xxxx_0117.fw), 8 boutons de panique PB-LORA peuvent être affectés à la centrale. Avec un firmware release 2 de version 1.16 ou supérieure (p. ex. SP3_xxx2_0116.fw) chargé dans la centrale, 250 boutons de panique PB-LORA peuvent lui être affectés. Les boutons enregistrés comme modules (jusqu’à 8) occupent des emplacements dans la liste « RS485 modules » de la centrale, dont les 8 emplacements sont partagés avec les autres modules de la liste, y compris le RF-LORA s’il y figure. Les 250 boutons sont enregistrés comme appareils sans fil et n’occupent aucun emplacement dans cette liste.

### Caractéristiques

**Communication :**

- Portée radio jusqu’à 5 000 m en champ libre.

**Raccordement :**

- Le bouton de panique sans fil *PB-LORA* communique avec la centrale *« FLEXi » SP3* par l’intermédiaire de l’émetteur-récepteur *RF-LORA*.
### Caractéristiques techniques 

| Paramètre | Description |
|----|----|
| Fréquence d’émission | 433,3-434,7 MHz |
| Type de modulation | LORA |
| Tension d’alimentation | 3 V, pile CR123A |
| Autonomie de la pile | Au moins 3 ans |
| Consommation | Jusqu’à 0,008 mA (veille) /​ jusqu’à 50 mA (brièvement, pendant l’émission) |
| Chiffrement des messages | Oui |
| Portée en champ libre | Jusqu’à 5 000 m |
| Environnement de fonctionnement | Température de –10 °C à +50 °C, humidité relative jusqu’à 80 % à +20 °C |
| Dimensions | 62 x 77 x 25 mm |
| Poids | 80 g |

### Éléments du bouton de panique sans fil 

<img alt="Bouton de panique PB-LORA. À gauche, le couvercle avant : 1, voyant lumineux (NETWORK) ; 2, encoche d’ouverture du boîtier sur le bord droit ; au centre, un grand bouton ALARM. À droite, le boîtier ouvert avec sa carte électronique : 3, pile 3 V (CR123A) ; 4, bouton TAMP d’appairage du bouton de panique et de test de la liaison ; 5, commutateur DIP SW." src="./image4.webp" style="display: block; margin: 1rem auto; max-width: 560px; height: auto;" />

1. Voyant lumineux.
2. Encoche d’ouverture du boîtier.
3. Pile 3 V (CR123A).
4. Bouton « TAMP » d’appairage du bouton de panique et de test de la liaison.
5. Commutateur DIP « SW ».

!!! note "Réglages du commutateur DIP « SW »"
    1. Fréquence radio (« OFF » - RF1 ; « ON » - RF2). Permet de changer de canal radio lorsque le canal utilisé est très chargé.
    2. Type de modulation (« OFF » - rapide ; « ON » - lente). La position « ON » permet d’augmenter la portée d’environ 2 fois (selon les conditions environnantes). Si la liaison est de bonne qualité en position « OFF », privilégiez cette position : en position « ON », la consommation de la pile augmente et les performances du système diminuent.

    **REMARQUE :** sur les modules PB-LORA et RF-LORA, les positions du commutateur « SW » doivent être identiques. Sinon, la liaison radio ne fonctionne pas.

### Signalisation par voyants 

| Voyant | Action | Description |
|-----------|--------|-------------|
| NETWORK | Après une pression sur le bouton « Alarm » | Premier clignotement vert : message envoyé, tension de la pile correcte. |
| NETWORK | Premier clignotement rouge : envoi du message, tension de la pile faible. | Premier clignotement vert : message envoyé, tension de la pile correcte. |
| NETWORK | Deuxième clignotement rouge : l’accusé de réception du message par le module RF-LORA a été reçu. |  |
| NETWORK | Après une pression sur le bouton « TAMP » |  |
| NETWORK | Premier clignotement rouge : envoi du message, tension de la pile faible. |  |
| NETWORK | Deuxième clignotement rouge : l’accusé de réception du message par le module RF-LORA a été reçu. |  |
| NETWORK | Du troisième au douzième clignotement : niveau du signal radio. * |  |

\* Un niveau d’au moins quatre clignotements est recommandé.

REMARQUE : après avoir installé la pile, attendez au moins 10 secondes avant d’utiliser l’appareil.  

## Schémas de raccordement 

### Fixation 

1.  Retirez le couvercle supérieur.

<img alt="Deux dessins montrant l’ouverture du boîtier du PB-LORA avec un tournevis placé dans l’encoche du haut. À gauche : une flèche indique d’enfoncer le tournevis dans l’encoche. À droite : une flèche indique d’appuyer vers le bas sur le manche du tournevis, ce qui sépare le couvercle avant du fond." src="./image5.webp" style="display: block; margin: 1rem auto; max-width: 800px; height: auto;" />

2.  Retirez la carte électronique.

3.  Fixez le fond du boîtier à l’emplacement voulu avec des vis.

4.  Remettez la carte électronique en place.

5.  Insérez la pile dans le module.

6.  Refermez le couvercle supérieur.

<img alt="Deux dessins de fixation du PB-LORA. À gauche : la patte de retenue de la carte est entourée, avec une flèche indiquant qu’elle est poussée vers l’extérieur pour libérer la carte. À droite : le fond du boîtier vide, avec ses trous de fixation." src="./image6.webp" style="display: block; margin: 1rem auto; max-width: 560px; height: auto;" />

### Raccordement du bouton de panique sans fil PB-LORA 

<img alt="Schéma de raccordement : SP3 vers l’émetteur-récepteur RF-LORA. Alimentation et RS485 : AUX+ (+12 V) vers +DC, AUX- vers -DC, 485 A vers A RS 485, 485 B vers B RS485. L’émetteur-récepteur communique par radio avec les boutons de panique PB-LORA jusqu’à 5 000 m ; le schéma repère les boutons de 1* à 250*." src="./image7.webp" style="display: block; margin: 1rem auto; max-width: 800px; height: auto;" />

!!! note
    Il faut d’abord raccorder l’émetteur-récepteur RF-LORA à la centrale
    d’alarme « FLEXi » SP3. Il est ensuite possible d’utiliser jusqu’à
    8 boutons de panique sans fil PB-LORA (firmware de la centrale en
    version 1.17 ou supérieure, p. ex. SP3_xxxx_0117.fw) ou jusqu’à 250
    boutons de panique sans fil PB-LORA (firmware release 2 de la centrale
    en version 1.16 ou supérieure, p. ex. SP3_xxx2_0116.fw).
## Centrale d’alarme « FLEXi » SP3

La centrale « *FLEXi* » *SP3* doit avoir un firmware de version 1.17 ou supérieure (par exemple SP3_xxxx_0117.fw).

1.  Raccordez un émetteur-récepteur RF-LORA à la centrale « FLEXi » SP3.

2.  Mettez sous tension l’alimentation de la centrale « FLEXi » SP3***.***

3.  Une pile doit être installée dans le bouton de panique sans fil PB-LORA.

4.  Lancez ***TrikdisConfig**.*

5.  Raccordez la « FLEXi » SP3 à un ordinateur avec un câble USB Mini-B, ou connectez-vous à la « FLEXi » SP3 à distance.

6.  Cliquez sur **Read [F4]** pour que le logiciel lise les paramètres actuels de la centrale « FLEXi » SP3. Si une fenêtre de saisie du code administrateur s’ouvre, saisissez le code administrateur à six caractères.

7.  Dans la liste **Modules**, sélectionnez **PB-LORA Panic button**.

8.  Dans le champ **Serial No.**, saisissez le numéro de série du PB-LORA.

<img alt="TrikdisConfig SP3, Modules, RS485 modules. La première ligne, en surbrillance, indique ID 1, module PB-LORA Panic button et un numéro de série dans le champ Serial No." src="./image8.webp" style="display: block; margin: 0.5rem auto; max-width: 100%; height: auto;" />

9.  Dans l’onglet **Zones**, configurez le bouton de panique.

<img alt="TrikdisConfig SP3, Zones settings. La zone 10, en surbrillance, a pour Input RS485 Expander et pour Definition 24 hours ; le bouton Write (F5) est également en surbrillance." src="./image9.webp" style="display: block; margin: 0.5rem auto; max-width: 100%; height: auto;" />

10. Une fois la configuration terminée, cliquez sur **Write [F5]**.

11. Attendez la fin de la mise à jour.

12. Cliquez sur **Disconnect** et débranchez le câble USB.

13. Patientez 1 minute. Appuyez sur le bouton « Alarm » du module PB-LORA.

14. Branchez le câble USB Mini-B à la « FLEXi » SP3.

15. Cliquez sur **Read [F4].**

16. La version du firmware du PB-LORA apparaît dans la fenêtre **Modules**.

<img alt="TrikdisConfig SP3, Modules, RS485 modules. La ligne PB-LORA Panic button, en surbrillance, indique la Firmware version PB-LORA 00.00." src="./image10.webp" style="display: block; margin: 0.5rem auto; max-width: 100%; height: auto;" />

17. Cliquez sur **Disconnect** et débranchez le câble USB.

!!! note
    Suppression de boutons de panique sans fil PB-LORA de la mémoire de la
    « FLEXi » SP3 :
    
    1.  Lancez ***TrikdisConfig**.*
    
    2.  Raccordez la « FLEXi » SP3 à un ordinateur avec un câble USB Mini-B,
        ou connectez-vous à la « FLEXi » SP3 à distance. Cliquez sur
        **Read [F4]**.
    
    3.  Dans la fenêtre **Modules** de TrikdisConfig, dans la colonne
        **Module**, sélectionnez **Not available** à la place du
        **PB-LORA Panic button** à supprimer, puis cliquez sur **Write [F5]**.
        Le bouton de panique sans fil est alors supprimé de la mémoire de la
        « FLEXi » SP3.
## Appairage de 250 boutons de panique sans fil PB-LORA à la centrale d’alarme « FLEXi » SP3 

La centrale « *FLEXi* » *SP3* doit avoir un firmware release 2 de version 1.16 ou supérieure (par exemple SP3_xxx2_0116.fw).

1.  Raccordez un émetteur-récepteur RF-LORA à la centrale « FLEXi » SP3.

2.  Mettez sous tension l’alimentation de la centrale « FLEXi » SP3***.***

3.  Une pile doit être installée dans le bouton de panique sans fil PB-LORA.

4.  Lancez ***TrikdisConfig**.*

5.  Connectez-vous à distance à la « FLEXi » SP3.

!!! warning "Important"
    La configuration à distance ne fonctionne que si la « FLEXi » SP3 remplit
    les conditions suivantes :

    1.  Le canal de communication WiFi/LAN est configuré, ou une carte SIM
        activée est insérée et son code PIN est saisi ou désactivé.

    2.  L’internet mobile est activé sur la carte SIM.

    3.  Le service cloud Protegus doit être activé.

    4.  L’alimentation doit être branchée (le voyant **PWR** doit clignoter
        en vert).

    5.  La centrale doit être connectée au réseau (le voyant **NET** doit
        être vert fixe et jaune clignotant).
6.  Lancez le logiciel de configuration TrikdisConfig et, dans le champ **Unique ID** de la section **Remote access**, saisissez le numéro IMEI de la « FLEXi » SP3. Le numéro IMEI figure sur les étiquettes collées sur la centrale et sur l’emballage.

<img alt="TrikdisConfig, section Remote access. Le champ Unique ID, vide, et le bouton Configure sont en surbrillance." src="./image11.webp" style="display: block; margin: 0.5rem auto; max-width: 100%; height: auto;" />

7.  Cliquez sur **Configure**.

8.  Cliquez sur **Read [F4]** pour que le logiciel lise les paramètres actuels de la « FLEXi » SP3. Si une fenêtre de saisie du code administrateur s’ouvre, saisissez le code administrateur à six caractères.

9.  Dans la liste **Modules**, sélectionnez **RF-LORA transceiver**.

10. Dans le champ **Serial No.**, saisissez le numéro de série du RF-LORA.

11. Cliquez sur **Write [F5]**.

12. Attendez la fin de la mise à jour.

<img alt="TrikdisConfig SP3, Modules, RS485 modules. Le RF-LORA transceiver figure à l’ID 1, avec un numéro de série saisi dans son champ Serial No., en surbrillance. Read (F4) et Write (F5) sont également en surbrillance." src="./image12.webp" style="display: block; margin: 0.5rem auto; max-width: 100%; height: auto;" />

13. Patientez 1 minute.

14. Cliquez sur **Read [F4]**.

15. La version du firmware du **RF-LORA transceiver** apparaît dans la fenêtre **Modules**.

<img alt="TrikdisConfig SP3, Modules, RS485 modules. La ligne RF-LORA transceiver, en surbrillance, indique la Firmware version RF-LORA 433 02.20." src="./image13.webp" style="display: block; margin: 0.5rem auto; max-width: 100%; height: auto;" />

16. Allez dans la fenêtre **Wireless sensor**.

17. Cliquez sur le bouton **Learn sensors**.

<img alt="TrikdisConfig SP3, Wireless sensors, Panic buttons. Le bouton Learn sensors est en surbrillance au-dessus de la liste ID et Serial No." src="./image14.webp" style="display: block; margin: 0.5rem auto; max-width: 100%; height: auto;" />

Tous les boutons de panique sans fil peuvent être appairés en même temps.

Pendant l’appairage des boutons de panique PB-LORA, le module *RF-LORA* doit se trouver à au moins 1 m des boutons.

18. Le voyant **DATA/TROUBLE** du module RF-LORA se met à clignoter en rouge/vert.

19. Le module RF-LORA passe en mode d’appairage. TrikdisConfig ouvre la fenêtre d’appairage des boutons de panique.

20. Appuyez brièvement sur le bouton **TAMP** de la carte du PB-LORA.

21. Le voyant **DATA/TROUBLE** du module RF-LORA devient vert pendant quelques secondes, puis continue de clignoter en rouge/vert.

<img alt="Fenêtre Learning mode de TrikdisConfig. Elle indique que le mode d’apprentissage a démarré, demande d’insérer les piles dans le nouveau capteur et d’attendre l’initialisation, et propose Stop learning." src="./image15.webp" style="display: block; margin: 1rem auto; max-width: 560px; height: auto;" />

22. Quelques secondes plus tard, le bouton de panique PB-LORA est ajouté à la liste des capteurs.

23. Le numéro **UID** doit correspondre au numéro de série du PB-LORA indiqué sur l’étiquette du bouton.

24. Pour ajouter un autre bouton de panique, appuyez brièvement sur le bouton **TAMP** de sa carte.

25. Cliquez sur **Stop learning** pour terminer l’appairage des boutons de panique sans fil.

<img alt="Fenêtre Learning mode de TrikdisConfig : le mode d’apprentissage a démarré, insérez les piles dans le nouveau capteur. Un message en surbrillance indique qu’un nouvel appareil a été trouvé, avec son ID 1 et son UID. Le bouton Stop learning est également en surbrillance." src="./image16.webp" style="display: block; margin: 1rem auto; max-width: 560px; height: auto;" />

26. Cliquez sur **Yes** pour écrire les capteurs dans la centrale « FLEXi » SP3.

<img alt="Boîte de dialogue d’enregistrement de la configuration : elle demande s’il faut enregistrer les nouveaux paramètres dans le module. Le bouton Yes est en surbrillance." src="./image17.webp" style="display: block; margin: 1rem auto; max-width: 480px; height: auto;" />

Patientez quelques minutes. Cliquez sur **Read [F4].**

TrikdisConfig affiche la liste des boutons de panique sans fil appairés dans la fenêtre **Wireless**. Le champ **Serial No.** indique le numéro de série, qui doit correspondre à celui du bouton de panique PB-LORA inscrit au dos du boîtier.

<img alt="TrikdisConfig SP3, Wireless sensors, Panic buttons. Read (F4) et le numéro de série du premier appareil, dans la colonne Serial No., sont en surbrillance." src="./image18.webp" style="display: block; margin: 0.5rem auto; max-width: 100%; height: auto;" />

!!! note
    Pour supprimer des boutons de panique sans fil PB-LORA de la mémoire de la
    ***« FLEXi » SP3*** :
    
    1.  Lancez ***TrikdisConfig**.*
    
    2.  Raccordez la « FLEXi » SP3 à un ordinateur avec un câble USB Mini-B,
        ou connectez-vous à la « FLEXi » SP3 à distance. Cliquez sur
        **Read [F4]**.
    
    3.  Dans la fenêtre **Wireless sensors** de TrikdisConfig,
        saisissez **0** dans le champ **Serial No.** et cliquez sur **Write
        [F5]**. Le bouton de panique sans fil PB-LORA est supprimé de la
        mémoire de la « FLEXi » SP3.
## Consignes de sécurité 

Le bouton de panique sans fil PB-LORA doit être installé et entretenu uniquement par du personnel qualifié.

Lisez attentivement ce manuel avant l’installation afin d’éviter les erreurs pouvant entraîner un dysfonctionnement, voire endommager l’équipement.

Coupez toujours l’alimentation avant d’effectuer un raccordement électrique.

Toute modification ou réparation non autorisée par le fabricant entraîne l’annulation de la garantie.

<img alt="Symbole de poubelle à roulettes barrée : le produit ne doit pas être jeté avec les déchets ménagers." src="./image2.webp" style="width:24px;height:auto;vertical-align:middle" />Respectez les règles locales de tri des déchets : ne jetez pas cet équipement ni ses composants avec les ordures ménagères.
