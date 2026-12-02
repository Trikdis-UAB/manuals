# Questions fréquentes

Réponses à des questions réelles posées lors d’installations, issues des cas traités par l’assistance technique. Si votre question ne figure pas ici, contactez [support@trikdis.lt](mailto:support@trikdis.lt).

## FLEXi SP3

<span id="sp3-wiegand-reader-door-output"></span>

<!-- --8<-- [start:sp3-wiegand-reader-door-output] -->
??? question "Comment configurer un seul lecteur Wiegand (sans clavier) pour impulser une sortie de porte ?"

<!-- --8<-- [start:sp3-wiegand-reader-door-output-body] -->
    1. Raccordez les lignes de données du lecteur aux bornes **GRN**/**YEL** de la centrale.
    2. Dans TrikdisConfig, réglez **Keypad type = Wiegand reader** même si aucun clavier physique n’est raccordé (fenêtre « Modules » → onglet « Keypads » → paramètres du clavier).
    3. Pour la sortie visée, réglez **Output definition = Remote control** et une durée d’impulsion **Pulse time, s** (p. ex. 5) dans la **fenêtre « PGM »**.
    4. Dans l’**onglet « Control » de la fenêtre « PGM »**, cochez **En** pour ce lecteur, réglez **PGM** sur le numéro de la sortie et **PGM mode = Pulse**.

    !!! note
        Les cartes RFID/Wiegand ne peuvent pas être enregistrées en les présentant au lecteur : saisissez à la main le Tag code de chaque carte, sous forme de nombre **décimal**, à la section « Association des badges RFID (cartes) ».
<!-- --8<-- [end:sp3-wiegand-reader-door-output-body] -->
<!-- --8<-- [end:sp3-wiegand-reader-door-output] -->

Consultez le [manuel de la FLEXi SP3](../control-panels/sp3/index.md) pour les schémas de raccordement complets et les paramètres TrikdisConfig.
