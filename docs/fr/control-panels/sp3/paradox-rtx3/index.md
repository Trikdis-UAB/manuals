# Utilisation des dispositifs sans fil Paradox avec la FLEXi SP3 (RTX3)

<div style="text-align: center;">
  <img src="./image1.jpeg" alt="Centrale FLEXi SP3 et récepteur sans fil RTX3" width="400">
</div>


## Remplacement du firmware de la centrale

Le firmware de la centrale doit être remplacé par un firmware qui assure le fonctionnement des capteurs sans fil Paradox. Le fichier du firmware peut être téléchargé par un utilisateur enregistré sur [www.trikdis.com](http://www.trikdis.com).

#### Tableau de compatibilité entre la modification de la centrale et la version du firmware

| Modification de la centrale | Version du firmware compatible avec la centrale |
|:--:|:--:|
| <img alt="Étiquette du produit avec QR code : SP3_4G/E, FW 1.12. Le code de modification du numéro de série, SP3_14E0, est mis en évidence." src="./image2.png" style="width:2.437007874015748in;height:1.0984251968503937in" /> | SP3_1xx1_0112.fw |
| <img alt="Étiquette du produit avec QR code : SP3_ETH, FW 1.12. Le code de modification du numéro de série, SP3_3E00, est mis en évidence." src="./image4.png" style="width:2.437007874015748in;height:1.0984251968503937in" /> | SP3_3xx1_0112.fw |
| <img alt="Étiquette du produit avec QR code : SP3_4G/E, FW 1.12. Le code de modification du numéro de série, SP3_44E0, est mis en évidence." src="./image5.png" style="width:2.437007874015748in;height:1.0984251968503937in" /> | SP3_4xx1_0112.fw |
| <img alt="Étiquette du produit avec QR code : SP3_2G, FW 1.12. Le code de modification du numéro de série, SP3_5200, est mis en évidence." src="./image6.png" style="width:2.437007874015748in;height:1.0984251968503937in" /> | SP3_5xx1_0112.fw |

Pour remplacer le firmware, procédez comme suit :

1.  Lancez ***TrikdisConfig**.*

2.  Raccordez la « FLEXi » SP3 à un ordinateur avec un câble USB Mini-B.

3.  Ouvrez la fenêtre **Firmware** de TrikdisConfig.

4.  Cliquez sur le bouton **Open firmware** et choisissez le fichier du firmware voulu.

5.  Cliquez sur le bouton **Update [F12]**.

6.  Attendez la fin de la mise à jour.

7.  Cliquez sur le bouton **Disconnect** et débranchez le câble USB.

Raccordez les fils de l’alimentation principale aux bornes AC/DC de la centrale. Raccordez le module *RTX3* à la centrale.

<img alt="Schéma de raccordement SP3 vers RTX3. Bus clavier : AUX+ (+12V) vers RED, AUX- vers BLK, GRN vers GRN, YEL vers YEL." src="./image7.png" style="width:2.2433377077865266in;height:1.2266688538932633in" />

Insérez une carte SIM activée dans son support. Mettez sous tension l’alimentation principale. Patientez quelques minutes. Avec TrikdisConfig, connectez-vous à distance à la centrale **« *FLEXi » SP3. La barre d’état de TrikdisConfig*** affiche la version du firmware installé (1). Dans la fenêtre **Modules / Keypads**, le tableau contient le module RTX3 (2) raccordé à la centrale.

<img alt="TrikdisConfig, fenêtre Modules, onglet Keypads : le repère 1 met en évidence le dernier chiffre du champ Device dans la barre d’état ; FW indique 1.12 à proximité. Le repère 2 met en évidence la ligne 1, dont le Keypad type est RTX3 transceiver." src="./image8.png" style="width:7.082677165354331in;height:4.066929133858268in" />

Une fois le module RTX3 raccordé, la centrale **« *FLEXi » SP3*** peut fonctionner avec des dispositifs sans fil Paradox (contacts magnétiques, détecteurs de mouvement, détecteur de bris de vitre (G550), détecteur de fumée (SD360), télécommandes (REM2, REM25), sirènes (SR230, SR250), claviers (K37), module d’extension (2 WPGM), répéteur (RPT1)).

## Association d’un capteur sans fil

1.  Vérifiez que la **« *FLEXi » SP3 a enregistré le récepteur de capteurs sans fil RTX3***.

2.  Mettez la centrale sous tension. Insérez les piles dans le capteur sans fil et attendez que les voyants cessent de clignoter.

3.  Avec TrikdisConfig, connectez-vous à distance à la centrale **« *FLEXi » SP3***.

4.  Dans TrikdisConfig, dans la fenêtre **Wireless**, cliquez sur le bouton **Learn sensors**.

<img alt="TrikdisConfig, fenêtre Wireless : le bouton Learn sensors est mis en évidence au-dessus du tableau des dispositifs sans fil." src="./image9.png" style="width:7.078740157480315in;height:1.610236220472441in" />

5.  Sélectionnez le type de dispositif : **Sensors**.

6.  Appuyez sur le bouton **Start**.

<img alt="TrikdisConfig, boîte de dialogue Learning mode : Sensors est sélectionné comme type de dispositif à apprendre, et le bouton Start est mis en évidence." src="./image10.png" style="width:3.074803149606299in;height:1.937007874015748in" />

7.  Appuyez sur le bouton d’autoprotection (**Tamper**) du capteur.

<img alt="TrikdisConfig, boîte de dialogue Learning mode : le mode d’apprentissage a démarré et le message demande un appui bref sur l’autoprotection du dispositif. Un bouton Stop learning apparaît en dessous." src="./image11.png" style="width:3.7244094488188977in;height:2.1929133858267718in" />

8.  Patientez quelques secondes. La centrale détecte le capteur.

9.  Le numéro **UID** doit correspondre au numéro de série du capteur indiqué sur l’étiquette collée sur la carte du capteur.

10. Attribuez au capteur un **Zone Number** et une **Zone definition**.

11. Cliquez sur **Save**.

<img alt="TrikdisConfig, boîte de dialogue New device was found : un contact magnétique (Magnetic contact) a été détecté et son UID s’affiche. Zone number est 10, Zone definition est Interior, et Save est mis en évidence." src="./image12.png" style="width:3.0866141732283463in;height:2.515748031496063in" />

12. Le capteur sans fil est ajouté à la liste des dispositifs sans fil.

13. Le numéro **UID** doit correspondre au numéro de série du capteur, que l’on trouve sur l’étiquette collée sur la carte du capteur.

14. Cliquez sur **Stop learning** pour terminer l’enregistrement des capteurs sans fil.

<img alt="TrikdisConfig, boîte de dialogue Learning mode : le message de nouveau dispositif indique ID 1, Magnetic contact et un UID. Le bouton Stop learning est mis en évidence." src="./image13.png" style="width:3.7244094488188977in;height:2.661417322834646in" />

15. Cliquez sur **Yes** pour écrire le capteur dans la centrale **« *FLEXi » SP3***.

<img alt="TrikdisConfig, boîte de dialogue Save configuration : elle demande s’il faut enregistrer les nouveaux paramètres dans le module. Le bouton Yes est mis en évidence." src="./image14.png" style="width:3.0078740157480315in;height:1.2322834645669292in" />

16. Le nouveau capteur sans fil est ajouté à la liste des dispositifs **Wireless**.

<img alt="TrikdisConfig, fenêtre Wireless : la ligne 1 est mise en évidence et indique Device type Magnetic contact avec une entrée Serial No." src="./image15.png" style="width:7.082677165354331in;height:1.5669291338582678in" />

17. Vous devez affecter les capteurs aux zones (**Zones**) et aux partitions (**Area**) de la centrale (fenêtre **Zones**).

<img alt="TrikdisConfig, fenêtre Zones, tableau Zones settings : la ligne mise en évidence de la zone 10 indique Input commençant par Wireless Magne, Area 1, Definition Interior et Type NO." src="./image16.png" style="width:7.086614173228346in;height:2.6692913385826773in" />

18. Cliquez sur **Write [F5]** après avoir effectué les modifications.

19. Le capteur sans fil est maintenant associé au système.

!!! note
    Pour supprimer des capteurs sans fil de la mémoire de la « FLEXi » SP3 :

    1.  Raccordez un câble USB Mini-B à la « FLEXi » SP3.

    2.  Lancez TrikdisConfig et cliquez sur le bouton **Read [F4]**.

    3.  Dans la fenêtre **Wireless** de TrikdisConfig, dans la colonne
        **Device type**, sélectionnez **Disabled** à la place de
        **Wireless sensor** pour le capteur à supprimer, puis cliquez sur **Write [F5]**. Le
        capteur sans fil est maintenant supprimé de la mémoire de la « FLEXi » SP3.
## Association d’une télécommande sans fil (porte-clés)

1.  Vérifiez que la **« *FLEXi » SP3 a enregistré le récepteur de capteurs sans fil RTX3***.

2.  Mettez la centrale sous tension.

3.  Avec TrikdisConfig, connectez-vous à distance à la centrale **« *FLEXi » SP3***.

4.  Dans TrikdisConfig, dans la fenêtre **Wireless**, cliquez sur le bouton **Learn sensors**.
5.  Sélectionnez le type de dispositif : **Pendants**.

6.  Appuyez sur le bouton **Start**.

<img alt="TrikdisConfig, fenêtre Learning mode : le type de dispositif est réglé sur Pendants, avec le bouton Start mis en évidence." src="./image17.png" style="width:3.106299212598425in;height:1.8976377952755905in" />

7.  Maintenez enfoncé un bouton quelconque de la télécommande jusqu’à l’allumage de son voyant, puis relâchez-le.

8.  Patientez quelques secondes. La centrale détecte la télécommande.

9.  Le numéro **UID** doit correspondre au numéro de série de la télécommande, indiqué sur l’étiquette collée au dos de la télécommande.

10. Dans le champ **Partition**, indiquez la partition du système de sécurité que la télécommande commandera (armement / désarmement).

11. Dans le champ **User**, saisissez le numéro de l’utilisateur auquel la télécommande sera affectée.

12. Cliquez sur **Save**.

<img alt="TrikdisConfig, boîte de dialogue New device was found : une télécommande (keyfob) et son UID s’affichent. Area est réglé sur 1, User sur 1, et Save est mis en évidence." src="./image18.png" style="width:3.0984251968503935in;height:2.5236220472440944in" />

13. La télécommande sans fil figure dans la liste des capteurs.

14. Le numéro **UID** doit correspondre au numéro de série de la télécommande, que l’on trouve au dos de la télécommande.

15. Cliquez sur **Stop learning** pour terminer l’enregistrement de la télécommande sans fil.

<img alt="TrikdisConfig, fenêtre Learning mode : une télécommande (keyfob) a été trouvée avec l’ID 1 et un UID. Le bouton Stop learning est mis en évidence." src="./image19.png" style="width:3.720472440944882in;height:2.661417322834646in" />

16. Cliquez sur **Yes** pour écrire la télécommande dans la centrale **« *FLEXi » SP3***.

<img alt="TrikdisConfig, boîte de dialogue Save configuration : elle demande s’il faut enregistrer les nouveaux paramètres dans le module. Yes est mis en évidence." src="./image20.png" style="width:3.0039370078740157in;height:1.2440944881889764in" />

17. La télécommande sans fil a été ajoutée à la liste des dispositifs **Wireless**.
18. Vous pouvez affecter des fonctions supplémentaires aux boutons 3 et 4 de la télécommande (armement, désarmement ; alarme silencieuse ; alarme panique ; commande de sortie PGM).

<img alt="Dessin d’une télécommande à quatre boutons numérotés : 1 est le cadenas fermé du haut, 2 le cadenas ouvert du bas, 3 le symbole d’alimentation à gauche, et 4 la flèche à droite." src="./image21.png" style="width:1.6933366141732284in;height:2.06667104111986in" />

<img alt="TrikdisConfig, fenêtre Wireless : la ligne mise en évidence de la télécommande indique ID 1, Area 1, User 1, Key 3 réglé sur Panic et Key 4 réglé sur Silent panic." src="./image22.png" style="width:7.082677165354331in;height:1.562992125984252in" />

19. Cliquez sur **Write [F5]** après avoir effectué les modifications.

20. La télécommande sans fil est maintenant associée au système.

Pour savoir si le système est armé, appuyez sur le bouton **i** de la télécommande REM25 : le voyant s’allume en rouge si le système est armé et en vert s’il est désarmé.

!!! note
    Pour supprimer une télécommande sans fil de la mémoire de la « FLEXi » SP3 :

    1.  Raccordez un câble USB Mini-B à la « FLEXi » SP3.

    2.  Lancez TrikdisConfig et cliquez sur le bouton **Read [F4]**.

    3.  Dans la fenêtre **Wireless** de TrikdisConfig, dans la colonne
        **Device type**, sélectionnez **Disabled** à la place de **Keyfob**
        pour la télécommande à supprimer, puis cliquez sur **Write [F5]**. La télécommande est
        maintenant supprimée de la mémoire de la « FLEXi » SP3.
## Association d’une sirène sans fil

1.  Vérifiez que la **« *FLEXi » SP3 a enregistré le récepteur de capteurs sans fil RTX3***.

2.  Mettez la centrale sous tension. Insérez les piles dans la sirène sans fil.

3.  Avec TrikdisConfig, connectez-vous à distance à la centrale **« *FLEXi » SP3***.

4.  Dans TrikdisConfig, dans la fenêtre **Wireless**, cliquez sur le bouton **Learn sensors**.
5.  Sélectionnez le type de dispositif : **Sirens**.

6.  Appuyez sur le bouton **Start**.

<img alt="TrikdisConfig, fenêtre Learning mode : le type de dispositif est réglé sur Sirens, avec le bouton Start mis en évidence." src="./image23.png" style="width:3.0826771653543306in;height:1.921259842519685in" />

7.  Maintenez enfoncé pendant 3 secondes le bouton **LEARN** de la carte de la sirène. Le voyant de la sirène se met à clignoter. Relâchez le bouton.

8.  Patientez quelques secondes. La centrale détecte la sirène.

9.  Le numéro **UID** doit correspondre au numéro de série de la sirène, indiqué sur l’étiquette collée sur la carte de la sirène.

10. Dans le champ **Area**, indiquez la partition du système de sécurité dont l’activation déclenchera la sirène.

11. Cliquez sur **Save**.

<img alt="TrikdisConfig, boîte de dialogue New device was found : une sirène (siren) et son UID s’affichent. Area est réglé sur 1, et Save est mis en évidence." src="./image24.png" style="width:3.0826771653543306in;height:2.177165354330709in" />

12. La sirène sans fil figure dans la liste des dispositifs sans fil.

13. Le numéro **UID** doit correspondre au numéro de série de la sirène, que l’on trouve sur l’étiquette collée sur la carte de la sirène.

14. Cliquez sur **Stop learning** pour terminer l’enregistrement de la sirène sans fil.

<img alt="TrikdisConfig, fenêtre Learning mode : elle demande d’appuyer brièvement sur l’autoprotection du dispositif et signale un nouveau dispositif : ID 1, Siren. Stop learning est mis en évidence." src="./image25.png" style="width:3.7283464566929134in;height:2.673228346456693in" />

15. Cliquez sur **Yes** pour écrire la sirène dans la centrale **« *FLEXi » SP3***.

<img alt="TrikdisConfig, boîte de dialogue Save configuration : elle demande s’il faut enregistrer les nouveaux paramètres dans le module. Yes est mis en évidence." src="./image26.png" style="width:3.0118110236220472in;height:1.2401574803149606in" />

16. La sirène sans fil est ajoutée à la liste des dispositifs **Wireless**.

<img alt="TrikdisConfig, fenêtre Wireless : la ligne mise en évidence de la sirène indique ID 1 et Area 1. User, Key 3 et Key 4 indiquent N/A." src="./image27.png" style="width:7.078740157480315in;height:1.5551181102362204in" />

17. Cliquez sur **Write [F5]** après avoir effectué les modifications.

18. La sirène sans fil est maintenant associée au système.

!!! note
    Pour supprimer une sirène sans fil de la mémoire de la « FLEXi » SP3 :

    1.  Raccordez un câble USB Mini-B à la « FLEXi » SP3.

    2.  Lancez TrikdisConfig et cliquez sur le bouton **Read [F4]**.

    3.  Dans la fenêtre **Wireless** de TrikdisConfig, dans la colonne
        **Device type**, sélectionnez **Disabled** à la place de **Siren**
        pour la sirène à supprimer, puis cliquez sur **Write [F5]**. La sirène
        sans fil est maintenant supprimée de la mémoire de la « FLEXi » SP3.
## Association d’un clavier sans fil

1.  Vérifiez que la **« *FLEXi » SP3 a enregistré le récepteur de capteurs sans fil RTX3***.

2.  Mettez la centrale sous tension. Insérez les piles dans le clavier sans fil.

3.  Avec TrikdisConfig, connectez-vous à distance à la centrale **« *FLEXi » SP3***.

4.  Dans TrikdisConfig, dans la fenêtre **Wireless**, cliquez sur le bouton **Learn sensors**.
5.  Sélectionnez le type de dispositif : **Keypads**.

6.  Appuyez sur le bouton **Start**.

<img alt="TrikdisConfig, fenêtre Learning mode : le type de dispositif est réglé sur Keypads, avec le bouton Start mis en évidence." src="./image28.png" style="width:3.074803149606299in;height:1.8976377952755905in" />

7.  Maintenez enfoncées simultanément pendant 3 secondes les touches **[** <img alt="Touche à symbole d’alimentation." src="./image29.png" style="width:0.12992125984251968in;height:0.14173228346456693in" /> **]** et **[BYP]** du clavier. Le clavier émet plusieurs bips. Relâchez les touches.

8.  Patientez quelques secondes. La centrale détecte le clavier.

9.  Le numéro UID doit correspondre au numéro de série du clavier, que l’on trouve sur l’étiquette collée au dos du boîtier du clavier.

10. Dans le champ, indiquez la partition (**Area**) du système de sécurité que le clavier commandera.

11. Cliquez sur **Save**.

<img alt="TrikdisConfig, boîte de dialogue New device was found : un clavier (keypad) et son UID s’affichent. Area est réglé sur 1, et Save est mis en évidence." src="./image30.png" style="width:3.106299212598425in;height:2.1850393700787403in" />

12. Le clavier sans fil figure dans la liste des dispositifs sans fil.

13. Le numéro **UID** doit correspondre au numéro de série du clavier, que l’on trouve au dos du boîtier du clavier.

14. Cliquez sur **Stop learning** pour terminer l’enregistrement du clavier sans fil.

<img alt="TrikdisConfig, fenêtre Learning mode : elle demande d’appuyer brièvement sur l’autoprotection du dispositif et signale un nouveau dispositif : ID 1, Keypad. Stop learning est mis en évidence." src="./image31.png" style="width:3.7283464566929134in;height:2.6692913385826773in" />

15. Cliquez sur **Yes** pour écrire le clavier dans la centrale **« *FLEXi » SP3***.

<img alt="TrikdisConfig, boîte de dialogue Save configuration : elle demande s’il faut enregistrer les nouveaux paramètres dans le module. Yes est mis en évidence." src="./image32.png" style="width:2.9921259842519685in;height:1.220472440944882in" />

16. Le clavier sans fil a été ajouté à la liste des dispositifs **Wireless**.

<img alt="TrikdisConfig SP3, fenêtre Wireless : la ligne 1 indique Device type Keypad et Area 1. Le champ Serial No. est renseigné, et Write (F5) est disponible." src="./image33.png" style="width:7.078740157480315in;height:1.5748031496062993in" />

17. Cliquez sur **Write [F5]** après avoir effectué les modifications.

18. Le clavier sans fil est maintenant associé au système.

!!! note
    Pour supprimer un clavier sans fil de la mémoire de la « FLEXi » SP3 :

    1.  Raccordez un câble USB Mini-B à la « FLEXi » SP3.

    2.  Lancez TrikdisConfig et cliquez sur le bouton **Read [F4]**.

    3.  Dans la fenêtre **Wireless** de TrikdisConfig, dans la colonne
        **Device type**, sélectionnez **Disabled** à la place de **Keypad**
        pour le clavier à supprimer, puis cliquez sur **Write [F5]**. Le clavier
        est maintenant supprimé de la mémoire de la « FLEXi » SP3.
## Association d’un module PGM sans fil bidirectionnel 2WPGM

1.  Vérifiez que la **« *FLEXi » SP3 a enregistré le récepteur de capteurs sans fil RTX3***.

2.  Mettez la centrale sous tension. Mettez le module 2WPGM sous tension.

3.  Avec TrikdisConfig, connectez-vous à distance à la centrale **« *FLEXi » SP3***.

4.  Dans TrikdisConfig, dans la fenêtre **Wireless**, cliquez sur le bouton **Learn sensors**.
5.  Sélectionnez le type de dispositif : **PGM device**.

6.  Appuyez sur le bouton **Start**.

<img alt="TrikdisConfig, fenêtre Learning mode : le type de dispositif est réglé sur PGM devices, avec Start mis en évidence." src="./image34.png" style="width:3.078740157480315in;height:1.9094488188976377in" />

7.  Retirez le cavalier JP2 du module 2WPGM et remettez-le en place au bout de quelques secondes.

8.  Patientez quelques secondes. La centrale détecte le module.

9.  Le numéro **UID** doit correspondre au numéro de série du module, indiqué sur l’étiquette collée sur la carte du module.

10. Dans le champ **Select output**, indiquez le numéro de la sortie PGM à affecter au module.

11. Cliquez sur **Save**.

<img alt="TrikdisConfig, fenêtre New device was found : un dispositif PGM 2WPGM a été trouvé. Select output est réglé sur 4, et Save est mis en évidence." src="./image35.png" style="width:3.0826771653543306in;height:2.177165354330709in" />

12. Le module sans fil 2WPGM figure dans la liste des dispositifs sans fil.

13. Le numéro **UID** doit correspondre au numéro de série du 2WPGM, que l’on trouve sur l’étiquette collée sur la carte du module.

14. Cliquez sur **Stop learning** pour terminer l’enregistrement du module sans fil 2WPGM.

<img alt="TrikdisConfig, fenêtre Learning mode : elle signale un nouveau dispositif PGM 2WPGM et demande d’appuyer brièvement sur l’autoprotection du dispositif. Stop learning est mis en évidence." src="./image36.png" style="width:3.720472440944882in;height:2.6692913385826773in" />

15. Cliquez sur **Yes** pour écrire le module sans fil 2WPGM dans la centrale **« *FLEXi » SP3***.

<img alt="TrikdisConfig, boîte de dialogue Save configuration : elle demande s’il faut enregistrer les nouveaux paramètres dans le module. Yes est mis en évidence." src="./image37.png" style="width:3.0in;height:1.220472440944882in" />

16. Le module sans fil 2WPGM a été ajouté à la liste des dispositifs **Wireless**.

<img alt="TrikdisConfig SP3, fenêtre Wireless : la ligne 1 indique Device type 2WPGM PGM. Le champ Serial No. est renseigné, et Write (F5) est disponible." src="./image38.png" style="width:7.0875in;height:1.561887576552931in" />

17. La sortie PGM peut être renommée.

<img alt="TrikdisConfig SP3, onglet PGM Outputs : la ligne 4 indique Name Gate, PGM output 2WPGM ID1, Output definition Remote Control et Pulse Time 20 s." src="./image39.png" style="width:7.086614173228346in;height:1.921259842519685in" />

18. Cliquez sur **Write [F5]** après avoir effectué les modifications.

19. Le module sans fil 2WPGM est maintenant associé au système.

!!! note
    Pour supprimer le module sans fil 2WPGM de la mémoire de la « FLEXi » SP3 :

    1.  Raccordez un câble USB Mini-B à la « FLEXi » SP3.

    2.  Lancez TrikdisConfig et cliquez sur le bouton **Read [F4]**.

    3.  Dans la fenêtre **Wireless** de TrikdisConfig, dans la colonne
        **Device type**, sélectionnez **Disabled** à la place du 2WPGM
        à supprimer, puis cliquez sur **Write [F5]**. Le 2WPGM
        est maintenant supprimé de la mémoire de la « FLEXi » SP3.
## Association d’un répéteur sans fil RPT1

1.  Vérifiez que la **« *FLEXi » SP3 a enregistré le récepteur de capteurs sans fil RTX3***.

2.  Mettez la centrale sous tension. Mettez le module RPT1 sous tension.

3.  Avec TrikdisConfig, connectez-vous à distance à la centrale **« *FLEXi » SP3***.

4.  Dans TrikdisConfig, dans la fenêtre **Wireless**, cliquez sur le bouton **Learn sensors**.
5.  Sélectionnez le type de dispositif : **Repeater**.

6.  Appuyez sur le bouton **Start**.

<img alt="TrikdisConfig, fenêtre Learning mode : le type de dispositif est réglé sur Repeaters, avec Start mis en évidence." src="./image40.png" style="width:3.074803149606299in;height:1.8976377952755905in" />

7.  Appuyez sur le bouton **LEARN** du répéteur RPT1.

8.  Patientez quelques secondes. La centrale détecte le répéteur RPT1.

9.  Le numéro **UID** doit correspondre au numéro de série du répéteur, indiqué sur l’étiquette collée sur la carte du répéteur.

10. Cliquez sur **Stop learning** pour terminer l’enregistrement des répéteurs sans fil.

<img alt="TrikdisConfig, fenêtre Learning mode : elle signale un nouveau répéteur (Repeater) et demande d’appuyer brièvement sur l’autoprotection du dispositif. Stop learning est mis en évidence." src="./image41.png" style="width:3.720472440944882in;height:2.7007874015748032in" />

11. Cliquez sur **Yes** pour écrire le répéteur sans fil RPT1 dans la centrale **« *FLEXi » SP3***.

<img alt="TrikdisConfig, boîte de dialogue Save configuration : elle demande s’il faut enregistrer les nouveaux paramètres dans le module. Yes est mis en évidence." src="./image42.png" style="width:2.984251968503937in;height:1.220472440944882in" />

12. Le répéteur sans fil RPT1 a été ajouté à la liste des dispositifs **Wireless**.

<img alt="TrikdisConfig SP3, fenêtre Wireless : la ligne 1 indique Device type Repeater. Le champ Serial No. est renseigné, et Write (F5) est disponible." src="./image43.png" style="width:7.078740157480315in;height:1.5590551181102361in" />

13. Cliquez sur **Write [F5]** après avoir effectué les modifications.

14. Le répéteur sans fil RPT1 est maintenant associé au système.

!!! note
    Pour supprimer le répéteur sans fil RPT1 de la mémoire de la « FLEXi » SP3 :

    1.  Raccordez un câble USB Mini-B à la « FLEXi » SP3.

    2.  Lancez TrikdisConfig et cliquez sur le bouton **Read [F4]**.

    3.  Dans la fenêtre **Wireless** de TrikdisConfig, dans la colonne
        **Device type**, sélectionnez **Disabled** à la place de
        **Repeater** pour le répéteur à supprimer, puis cliquez sur **Write [F5]**.
        Le répéteur RPT1 est maintenant supprimé de la mémoire de la « FLEXi » SP3.
