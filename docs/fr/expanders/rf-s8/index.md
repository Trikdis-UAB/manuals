# Émetteur-récepteur sans fil RF-S8

<div style="text-align: center;">
  <img src="./image1.webp" alt="Face avant de l’émetteur-récepteur TRIKDIS RF-S8, avec les voyants NETWORK et POWER et les bornes repérées +DC, -DC, A 485 et B 485. Le marquage d’alimentation indique 9-26 V, 0,1 A max." width="200">
</div>

## Description 

En raccordant l’émetteur-récepteur RF-S8, la centrale *« **FLEXi » SP3 peut fonctionner avec les détecteurs, sirènes et télécommandes sans fil « S8***».

Compatible avec la centrale d’alarme [SP3](../../control-panels/sp3/index.md).

### Caractéristiques

**Communication :**

- Portée radio jusqu’à 500 m en champ libre.

- Un seul émetteur-récepteur *RF-S8* peut être raccordé à la centrale *« FLEXi » SP3*.

- Le produit est livré avec une antenne standard adaptée à la plupart des applications.

**Raccordement :**

- L’émetteur-récepteur *RF-S8* est relié à la centrale *« FLEXi » SP3* par le bus RS485.
### Caractéristiques techniques 

| **Paramètre** | **Description** |
|----|----|
| Tension d’alimentation [DC] | 9-26 V DC |
| Consommation | Jusqu’à 50 mA (veille), /​ jusqu’à 100 mA (brièvement, pendant l’émission) |
| Fréquence radio | 868 MHz |
| Puissance d’émission | 25 mW |
| Distance de communication | Jusqu’à 500 m |
| Environnement de fonctionnement | Température de -10 °C à +50 °C, humidité relative 80 % à +20 °C, sans condensation. |
| Dimensions | 92x62x25 mm |
| Poids | 0,08 kg |

### Éléments de l’émetteur-récepteur 

1.  Connecteur SMA pour l’antenne radio.

2.  Voyants lumineux.

3.  Encoche d’ouverture du boîtier.

4.  Bornier de raccordement externe.

5.  Connecteur USB Mini-B pour la mise à jour du firmware.

6.  Bouton d’activation/désactivation du mode d’appairage.

<img alt="Extérieur du RF-S8 à gauche et carte électronique apparente à droite. Photo de gauche : 1, connecteur SMA pour l’antenne radio ; 2, voyants lumineux ; 3, encoche d’ouverture du boîtier. Photo de droite : 4, bornier de raccordement externe ; 5, connecteur USB Mini-B pour la mise à jour du firmware ; 6, bouton d’activation/désactivation du mode d’appairage." src="./image2.webp" style="display: block; margin: 1rem auto; max-width: 700px; height: auto;" />

### Fonction des bornes 

| **Borne** | **Description**                     |
|--------------|-------------------------------------|
| +DC          | Borne d’alimentation (9-26 V DC, positif) |
| -DC          | Borne d’alimentation (9-26 V DC, négatif) |
| A 485        | Contact A du bus *RS485*            |
| B 485        | Contact B du bus *RS485*            |

### Signalisation par voyants 

| Voyant | État | Description |
|---------------|--------------|-------------|
| NETWORK | Clignotement alterné vert/rouge | Mode d’appairage des détecteurs |
| NETWORK | Vert allumé pendant 5 s | Détecteur appairé (en mode d’appairage) |
| POWER | Éteint | Pas de tension d’alimentation |
| POWER | Vert clignotant | Tension d’alimentation normale |
| POWER | Jaune clignotant | Tension d’alimentation faible (≤ 11,5 V). |
| POWER | Jaune fixe | Pas de communication avec la centrale par le bus RS485 |

## Remplacement du firmware de la centrale 

Le firmware de la centrale « FLEXi » SP3 doit être remplacé par la révision 4 **SP3_xxx4\_0122.fw** (firmware version 1.22 ou supérieure), qui assure le fonctionnement des détecteurs sans fil « **S8** ». L’émetteur-récepteur sans fil RF-S8 doit être raccordé à la centrale.

Pour remplacer le firmware, procédez comme suit :

1.  Raccordez l’émetteur-récepteur RF-S8 et la « FLEXi » SP3 conformément au schéma.

2.  Mettez sous tension l’alimentation de la centrale « FLEXi » SP3.

3.  Lancez ***TrikdisConfig**.*

4.  Raccordez la « FLEXi » SP3 à un ordinateur avec un câble USB Mini-B.

5.  Ouvrez la fenêtre **Firmware** de TrikdisConfig.

<img alt="Fenêtre Firmware de TrikdisConfig. Le champ Open firmware file est vide, Open firmware est disponible, Update (F12) est désactivé et la barre de progression indique 0 %." src="./image4.webp" style="display: block; margin: 1rem auto; max-width: 100%; height: auto;" />

6.  Cliquez sur le bouton **Open Firmware** et sélectionnez le fichier de firmware **SP3_xxx4\_0122.fw**.

7.  Cliquez sur **Update [F12]**.

8.  Attendez la fin de la mise à jour.

9.  Débranchez le câble USB Mini-B.

10. Patientez 1 minute.

11. Branchez un câble USB Mini-B à la « FLEXi » SP3.

12. La barre d’état de TrikdisConfig doit afficher le chiffre 4 dans le nom de la centrale.

<img alt="Barre d’état de TrikdisConfig, avec le chiffre 4 en surbrillance à la fin du nom de la centrale Device." src="./image5.webp" style="display: block; margin: 1rem auto; max-width: 100%; height: auto;" />

13. La liste des modules doit afficher **RF-S8 transceiver**, ainsi que son numéro de série et sa version de firmware. Si la version de firmware de l’émetteur-récepteur RF-S8 s’affiche, vous pouvez passer les étapes 14 à 22.

<img alt="Fenêtre Modules de TrikdisConfig, onglet RS485 modules. La première ligne indique RF-S8 transceiver et la version de firmware RF-S8 01.00 ; son champ Serial No. est renseigné." src="./image6.webp" style="display: block; margin: 1rem auto; max-width: 100%; height: auto;" />

14. Si la liste n’indique pas **RF-S8 transceiver**, sélectionnez **RF-S8 transceiver** dans la liste.

15. Dans le champ **Serial No.**, saisissez le numéro de série du module RF-S8. Ce numéro figure sur l’appareil et sur l’étiquette de l’emballage.

<img alt="Fenêtre Modules de TrikdisConfig, onglet RS485 modules. La première ligne indique RF-S8 transceiver ; un cadre rouge entoure son champ Serial No., où un numéro de série est saisi." src="./image7.webp" style="display: block; margin: 1rem auto; max-width: 100%; height: auto;" />

16. Cliquez sur **Write [F5]**.

17. Débranchez le câble USB Mini-B.

18. Patientez 1 minute, le temps que la « FLEXi » SP3 et le RF-S8 s’appairent.

19. Branchez un câble USB Mini-B à la « FLEXi » SP3.

20. Cliquez sur **Read [F4]**.

21. La version du firmware du RF-S8 apparaît dans la fenêtre **Modules**.

<img alt="Fenêtre Modules de TrikdisConfig, onglet RS485 modules. La première ligne indique RF-S8 transceiver et la version de firmware RF-S8 01.00 ; son champ Serial No. est renseigné." src="./image6.webp" style="display: block; margin: 1rem auto; max-width: 100%; height: auto;" />

22. Le module RF-S8 est maintenant appairé à la « FLEXi » SP3.

23. Débranchez le câble USB Mini-B.

24. Cliquez sur **Disconnect**.

<img alt="Fenêtre Modules de TrikdisConfig, onglet RS485 modules. La première ligne indique RF-S8 transceiver avec la version de firmware RF-S8 01.00, et le bouton Disconnect est en surbrillance." src="./image8.webp" style="display: block; margin: 1rem auto; max-width: 100%; height: auto;" />

25. Patientez 1 minute.

## Appairage des détecteurs sans fil 

### Appairage à distance des détecteurs sans fil 

Avec TrikdisConfig, connectez-vous à distance à la centrale « FLEXi » SP3.

!!! warning "Important"
    La configuration à distance ne fonctionne que si la « FLEXi » SP3 remplit
    les conditions suivantes :

    1.  Une carte SIM activée doit être insérée et son code PIN doit être
        saisi ou désactivé.

    2.  L’internet mobile est activé sur la carte SIM.

    3.  Le service cloud Protegus doit être activé.

    4.  L’alimentation doit être branchée (le voyant **PWR** doit clignoter
        en vert).

    5.  La centrale doit être connectée au réseau (le voyant **NET** doit
        être vert fixe et jaune clignotant).

!!! warning "Important"
    **Les détecteurs sans fil peuvent être appairés à la centrale, mais aussi
    désappairés de la centrale. <u>Pour désappairer des détecteurs sans fil
    de la centrale d’alarme, celle-ci ne doit pas être en mode d’appairage
    des détecteurs sans fil.</u> Avant d’appairer des détecteurs sans fil, il
    faut les désappairer de la centrale. Maintenez enfoncé le bouton
    d’appairage pendant 5 secondes. Relâchez le bouton lorsque le voyant
    clignote trois fois en vert. Le détecteur sans fil est alors désappairé
    de la centrale.** **Il est recommandé de procéder ainsi pour tous les
    détecteurs sans fil avant de les appairer. IMPORTANT : SI UN DÉTECTEUR
    SANS FIL EST DÉSAPPAIRÉ PAR ERREUR, IL NE FONCTIONNERA PLUS AVEC LA
    CENTRALE D’ALARME.**

Dans la section **Remote access**, saisissez le numéro **IMEI/Unique ID** de la centrale. Ce numéro figure sur l’appareil et sur l’étiquette de l’emballage.

<img alt="Fenêtre Remote access de TrikdisConfig. Le champ Unique ID, vide, et le bouton Configure sont en surbrillance." src="./image9.webp" style="display: block; margin: 1rem auto; max-width: 100%; height: auto;" />

Cliquez sur **Configure**.

Dans la nouvelle fenêtre, cliquez sur **Read [F4]**. Si nécessaire, saisissez le code administrateur ou le code installateur.

Allez dans la fenêtre **Wireless sensors**.

Cliquez sur le bouton **Learn sensors**.

<img alt="Fenêtre Wireless sensors de TrikdisConfig, onglet Sensors. Le bouton Learn sensors est en surbrillance au-dessus de la liste des détecteurs." src="./image10.webp" style="display: block; margin: 1rem auto; max-width: 100%; height: auto;" />

Tous les détecteurs sans fil peuvent être appairés en même temps. Insérez les piles dans les détecteurs sans fil (détecteur de mouvement PIR, contact magnétique, détecteur d’inondation, détecteur de fumée, sirène).

**Pendant l’appairage des détecteurs, le module *RF-S8* doit se trouver à au moins 1 m des détecteurs.**

1.  Le voyant **NETWORK** du module RF-S8 clignote en vert/rouge.

2.  Le module RF-S8 passe en mode d’appairage. TrikdisConfig ouvre la fenêtre d’appairage des détecteurs.

<img alt="Fenêtre Learning mode de TrikdisConfig : elle demande d’insérer les piles dans le nouveau détecteur et d’attendre l’initialisation. Un bouton Stop learning est disponible." src="./image11.webp" style="display: block; margin: 1rem auto; max-width: 520px; height: auto;" />

3.  Maintenez enfoncé le bouton d’appairage pendant 5 secondes. Relâchez le bouton lorsque le voyant clignote quatre fois en vert.

<img alt="Dessin d’un détecteur d’ouverture de porte ou de fenêtre. Une flèche désigne son bouton d’appairage, avec la consigne de le maintenir enfoncé pendant 5 secondes." src="./image12.webp" style="display: block; margin: 1rem auto; max-width: 250px; height: auto;" />

4.  Sur le module RF-S8, le voyant **NETWORK** devient brièvement vert (le détecteur est appairé). Quelques secondes plus tard, il se remet à clignoter en vert/rouge.

5.  TrikdisConfig ouvre une nouvelle fenêtre dans laquelle vous devez attribuer un **Zone Number** et une **Zone Definition** au détecteur sans fil.

6.  Cliquez sur **Save**.

<img alt="Fenêtre New device was found de TrikdisConfig : un S8 Door/Window Sensor a été trouvé, avec son UID. Des cadres rouges entourent Zone number 10, Zone definition Instant et le bouton Save." src="./image13.webp" style="display: block; margin: 1rem auto; max-width: 480px; height: auto;" />

7.  Le détecteur sans fil est ajouté à la liste des détecteurs.

8.  Pour ajouter un autre détecteur, appuyez sur son bouton d’appairage, puis effectuez les réglages décrits ci-dessus.

9.  Cliquez sur **Stop learning** pour terminer l’appairage des détecteurs sans fil.

<img alt="Fenêtre Learning mode de TrikdisConfig. Un message en surbrillance signale un nouvel appareil : ID 1, S8 Door/Window Sensor, avec son UID. Le bouton Stop learning est en surbrillance." src="./image14.webp" style="display: block; margin: 1rem auto; max-width: 520px; height: auto;" />

10. Cliquez sur **Yes** pour écrire les détecteurs dans la centrale « FLEXi » SP3, ou sur **No** si vous voulez ajuster des paramètres au préalable.

<img alt="Boîte de dialogue d’enregistrement de la configuration : elle demande s’il faut enregistrer les nouveaux paramètres dans le module. Le bouton Yes est en surbrillance ; No est également disponible." src="./image15.webp" style="display: block; margin: 1rem auto; max-width: 480px; height: auto;" />

Patientez quelques minutes. Cliquez sur **Read [F4].**

TrikdisConfig affiche la liste des détecteurs sans fil appairés dans la fenêtre **Wireless sensors**. Le champ **Serial No.** indique le numéro de série.

<img alt="Écran Wireless sensors de TrikdisConfig. Un cadre rouge entoure le détecteur ID 1, de type S8 Door/Window Sensor, et son numéro de série dans le champ Serial No." src="./image16.webp" style="display: block; margin: 1rem auto; max-width: 100%; height: auto;" />

Vérifiez que les détecteurs sont correctement affectés aux **Zones** et aux **Areas** de la centrale (fenêtre **Zones**).

<img alt="Écran Zones settings de TrikdisConfig. La ligne de la zone 10, en surbrillance, indique un détecteur sans fil S8 d’ouverture de porte ou de fenêtre comme entrée, Area 1, Definition Instant et Type EOL_T." src="./image17.webp" style="display: block; margin: 1rem auto; max-width: 100%; height: auto;" />

Si vous réglez le **Type** de la zone sur EOL-T, la surveillance de l’autoprotection du détecteur est activée.

Après toute modification, cliquez sur **Write [F5]**.

!!! note
    Pour supprimer des détecteurs sans fil de la mémoire de la « FLEXi » SP3 :
    
    1.  Lancez ***TrikdisConfig**.*
    
    2.  Raccordez la « FLEXi » SP3 à un ordinateur avec un câble USB Mini-B,
        ou connectez-vous à la « FLEXi » SP3 à distance. Cliquez sur
        **Read [F4]**.
    
    3.  Dans la fenêtre **Wireless sensors** de TrikdisConfig, dans la
        colonne **Device type**, sélectionnez **Disabled** à la place du
        détecteur sans fil à supprimer, puis cliquez sur **Write [F5]**.
        Le détecteur sans fil est alors supprimé de la mémoire de la
        « FLEXi » SP3.
### Appairage des détecteurs sans fil sans accès à distance 

Tous les détecteurs sans fil peuvent être appairés en même temps. Insérez les piles dans les détecteurs sans fil (détecteur de mouvement PIR, contact magnétique, détecteur d’inondation, détecteur de fumée, sirène). **Pendant l’appairage des détecteurs, le module *RF-S8* doit se trouver à au moins 1 m des détecteurs.**

1.  Vérifiez que l’émetteur-récepteur RF-S8 est appairé à la centrale « FLEXi » SP3.

2.  Mettez sous tension l’alimentation de la centrale « FLEXi » SP3.

3.  Retirez le couvercle de l’émetteur-récepteur RF-S8.

4.  Maintenez enfoncé le bouton **LEARN** du module RF-S8 jusqu’à ce que le voyant **NETWORK** se mette à clignoter en vert/rouge.

5.  Relâchez le bouton **LEARN**.

6.  Le clignotement du voyant **NETWORK** indique que le RF-S8 est en mode d’appairage des appareils sans fil.
7.  Maintenez enfoncé le bouton d’appairage pendant 5 secondes. Relâchez le bouton lorsque le voyant clignote quatre fois en vert.

<img alt="Dessin d’un détecteur d’ouverture de porte ou de fenêtre. Une flèche désigne son bouton d’appairage, avec la consigne de le maintenir enfoncé pendant 5 secondes." src="./image12.webp" style="display: block; margin: 1rem auto; max-width: 250px; height: auto;" />

8.  Sur le module RF-S8, le voyant **NETWORK** devient brièvement vert (le détecteur est appairé).

9.  Quelques secondes plus tard, le voyant **NETWORK** se remet à clignoter en vert/rouge.

10. Pour ajouter un autre détecteur, appuyez sur son bouton d’appairage.

11. Pour terminer l’appairage des détecteurs sans fil, maintenez enfoncé le bouton **LEARN** jusqu’à ce que le voyant **NETWORK** cesse de clignoter en vert/rouge, puis relâchez-le. L’émetteur-récepteur RF-S8 est sorti du mode d’appairage.

12. Branchez un câble USB Mini-B à la « FLEXi » SP3.

13. Lancez TrikdisConfig. Cliquez sur **Read [F4]**.

14. La fenêtre **Wireless sensors** de TrikdisConfig contient la liste des appareils sans fil appairés. Le champ **Serial No.** indique les numéros de série des détecteurs.

<img alt="Écran Wireless sensors de TrikdisConfig. Un cadre rouge entoure le détecteur ID 1, de type S8 Door/Window Sensor, et son numéro de série dans le champ Serial No." src="./image16.webp" style="display: block; margin: 1rem auto; max-width: 100%; height: auto;" />

15. Vérifiez que les détecteurs sont correctement affectés aux **Zones** et aux **Areas** de la centrale (fenêtre **Zones**).

<img alt="Écran Zones settings de TrikdisConfig. La ligne de la zone 10, en surbrillance, indique un détecteur sans fil S8 d’ouverture de porte ou de fenêtre comme entrée, Area 1, Definition Instant et Type EOL_T." src="./image17.webp" style="display: block; margin: 1rem auto; max-width: 100%; height: auto;" />

16. Après toute modification, cliquez sur **Write [F5]**.

17. Les détecteurs sans fil sont appairés.
