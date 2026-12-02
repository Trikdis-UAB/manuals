# Guide d’utilisation de la FLEXi SP3 avec les claviers Protegus et Paradox

<div style="text-align: center;">
<img src="./image1.png" alt="Clavier SK232LED W : l’afficheur supérieur indique le mode de protection et l’état des zones, avec les zones 1 à 32 et ARM, SLEEP, STAY et OFF pour deux partitions. Les touches rétroéclairées du bas servent à choisir les modes de fonctionnement et à saisir des chiffres." width="400">
</div>


#### **Description**

### OFF (DISARM)

Dans ce mode, seules certaines zones sont protégées. L’alarme ne réagit qu’aux événements des zones définies comme **Fire**, **24 hour**, **Silent 24h.**

### ARM

Dans ce mode (armement total), toutes les zones sont protégées. L’alarme réagit à tous les événements possibles.

### STAY

Dans ce mode (armement partiel), une partie des zones est protégée, mais les déplacements sont autorisés dans les zones définies comme **Interior STAY** et **Instant STAY**. Si le système d’alarme fonctionne dans ce mode et qu’une zone **Delay** est violée, l’alarme ne se déclenche qu’à l’expiration de la temporisation d’entrée.

### SLEEP

Dans ce mode (armement nuit), une partie des zones est protégée, mais les déplacements sont autorisés dans les zones définies comme **Interior STAY** et **Instant STAY**. Si le système d’alarme fonctionne dans ce mode et qu’une zone **Delay** est violée, l’alarme se déclenche immédiatement.

### Commande du système d’alarme

Le système d’alarme peut être commandé avec les dispositifs suivants :

- clavier *Trikdis* Protegus SK232LED W ;

- claviers *Paradox* K32+, K32LED, K636, K10LED V/H, K35, TM50, TM70 ;

- claviers *Crow* CR-16, CR-LCD ;

- clés électroniques *iButton* ;

- cartes *RFID* ;

- interrupteur électrique, en changeant l’état de la zone définie comme zone à clé ;

- téléphone (par appel téléphonique ou par SMS dont le contenu est prédéfini) ;

- application Protegus ;

- commande à distance depuis le centre de télésurveillance.

### Contrôle d’accès

Les codes de commande donnent aux utilisateurs différents niveaux d’accès à la commande du système d’alarme. Les codes utilisateur comportent quatre chiffres. Pour choisir et saisir les codes de commande, seuls les chiffres de 0 à 9 sont utilisés ; les autres symboles ne sont pas disponibles.

Types de codes de commande du système d’alarme :

- Code administrateur : combinaison de six chiffres (code par défaut : 123456). Il n’existe qu’un seul code administrateur. Il ne peut pas être supprimé, mais il peut être modifié. Le code administrateur permet d’ajouter ou de supprimer les codes de commande des autres utilisateurs. Il ne permet pas d’armer ni de désarmer le système d’alarme ;

- Code utilisateur : combinaison de quatre chiffres pour armer et désarmer le système d’alarme et pour exclure temporairement des zones. Il est recommandé d’attribuer à chaque utilisateur un code de commande personnel. La mémoire du module FLEXi SP3 peut contenir jusqu’à 40 codes utilisateur ;

- Mot de passe SMS : combinaison de six chiffres pour commander le système d’alarme par SMS (code par défaut : 123456).

### Fonctions de sécurité

### **Nom**

#### **Description**

### Bypass

Exclut temporairement une zone (pour un seul armement du système d’alarme) lors du changement d’état du système. Cette fonction sert lorsqu’il faut armer le système alors qu’une zone est défectueuse et que le défaut ne peut pas être réparé facilement.

### Bell Squawk

Le module peut utiliser un bref signal de la sirène pour signaler l’armement et le désarmement du système d’alarme des locaux.

### Chime

Lorsque l’alarme est désarmée, le module peut signaler la violation d’une zone en activant le buzzer du clavier et (ou) une sortie PGM programmée à cet effet.

### Re-ARM

Protège contre un désarmement accidentel de l’alarme. Si l’alarme a été désarmée par appel téléphonique mais que la zone **Delay** n’a pas été violée, l’alarme revient automatiquement à son mode de protection précédent à l’expiration de la temporisation d’entrée.

### Fonctions supplémentaires

| **Nom** | **Description** |
|:---|----|
| Mesure de la température | Il est possible de raccorder au module ***FLEXi* *SP3*** jusqu’à 8 sondes de température DS18B20 ou DS18S20, ou une sonde de température et d’humidité AM2301. Des plages de températures admises peuvent être définies individuellement pour chacune. Si la température sort de la plage définie, un message d’événement est généré et envoyé aux utilisateurs. |
| Commande à distance d’appareils | Des appareils électroniques supplémentaires peuvent être raccordés aux sorties à collecteur ouvert programmables du module de sécurité ***FLEXi* *SP3*** et être commandés à distance. |

## Commande de l’alarme

### Commande de l’alarme avec un clavier SK232LED W

Le clavier Trikdis SK232LED W de commande du système d’alarme affiche l’état de 32 zones et de 2 partitions.

<img alt="Clavier SK232LED W : l’afficheur supérieur indique le mode de protection et l’état des zones, avec les zones 1 à 32 et ARM, SLEEP, STAY et OFF pour deux partitions. Les touches rétroéclairées du bas servent à choisir les modes de fonctionnement et à saisir des chiffres." src="./image1.png" style="width:5.1600in;" />

#### Touches de choix des modes de fonctionnement et de saisie des chiffres

| **Touche** | **Description** |
|:---|----|
| <img alt="Voyant d’alimentation." src="./image2.png" style="width:0.3000in;" /> | Touche allumée en continu : le système d’alarme est alimenté par le réseau électrique ; touche clignotante : défaut de batterie. Touche éteinte : l’alimentation secteur est coupée ou le système fonctionne sur la batterie. Cette touche sert aussi à modifier les codes de commande et à réinitialiser les détecteurs d’incendie. |
| MEM | Touche allumée en continu : la mémoire contient de nouvelles informations sur un déclenchement d’alarme ; touche clignotante : le clavier est en mode MEM. Cette touche sert aussi à choisir le mode de consultation de la mémoire. |
| BYP | Touche allumée en continu : des zones sont temporairement exclues ; touche clignotante : le clavier est en mode BYP. Cette touche sert aussi à choisir le mode d’exclusion temporaire. |
| TRB | Touche allumée en continu : un défaut de fonctionnement a été enregistré ; touche clignotante : le clavier est en mode TBL. Cette touche sert aussi à choisir le mode de consultation des défauts. |
| 1, 2 ...9, 0 | Touches de saisie des chiffres. |
| C | Touche pour quitter les modes et effacer les valeurs. |
| OK | Touche pour valider le choix indiqué. |
| ARM | Touche d’activation du mode de protection totale **ARM**. |
| SLEEP | Touche d’activation du mode **SLEEP**. |
| STAY | Touche d’activation du mode **STAY**. |
| OFF | Touche d’activation du mode **OFF** (DISARM). |

> [!NOTE]
>     1. Pour quitter le mode de programmation ou effacer une valeur saisie par erreur,
appuyez sur la touche **C**.

2. Si au moins une zone est violée, il est impossible d’armer le
système d’alarme (sauf si la propriété **FORCE** est affectée aux
zones violées).
### Commande de l’alarme avec un clavier Paradox

Le clavier Paradox K10LED V/H de commande du système d’alarme affiche l’état de 10 zones et de 2 partitions.

Le clavier Paradox K636 de commande du système d’alarme affiche l’état de 10 zones et d’1 partition.


Les claviers Paradox K32LED, K32+ et K35 de commande du système d’alarme affichent l’état de 32 zones et de 2 partitions.

<img alt="Claviers Paradox K32LED et K32+ à gauche, clavier K35 à droite. Les afficheurs supérieurs indiquent les modes de protection et l’état des zones ; les touches rétroéclairées du bas servent à choisir les modes de fonctionnement et à saisir des chiffres." src="./image4.png" style="width:5.1567in;" />

#### Touches de choix des modes de fonctionnement et de saisie des chiffres

| **Touche** | **Description** |
|----|----|
| <img alt="Touche d’alimentation" src="./image5.png" style="width:0.5433in;" /> | Touche de réinitialisation des détecteurs d’incendie. |
| MEM | Touche allumée en continu : la mémoire contient de nouvelles informations sur un déclenchement d’alarme ; touche clignotante : le clavier est en mode MEM. Cette touche sert aussi à choisir le mode de consultation de la mémoire. |
| BYP | Touche allumée en continu : des zones sont temporairement exclues ; touche clignotante : le clavier est en mode BYP. Cette touche sert aussi à choisir le mode d’exclusion temporaire. |
| TBL | Touche allumée en continu : un défaut de fonctionnement a été enregistré ; touche clignotante : le clavier est en mode TBL. Cette touche sert aussi à choisir le mode de consultation des défauts. |
| 1, 2 ...9, 0 | Touches de saisie des chiffres. |
| CLEAR | Touche pour quitter les modes et effacer les valeurs. |
| ENTER | Touche pour valider le choix indiqué. |
| ARM | Touche d’activation du mode de protection totale **ARM**. |
| SLEEP | Touche d’activation du mode **SLEEP**. |
| STAY | Touche d’activation du mode **STAY**. |
| OFF | Touche d’activation du mode **OFF** (DISARM). |
| <img alt="Symbole du courant alternatif" src="./image6.png" style="width:0.7087in;" /> | Voyant de présence de l’alimentation secteur. Allumé en continu : l’alimentation secteur est présente. Clignotant : défaut de batterie. Éteint : la source d’alimentation secteur est coupée ou le système fonctionne sur la batterie. |

> [!NOTE]
>     1. Pour quitter le mode de programmation ou effacer une valeur saisie par erreur,
appuyez sur la touche **CLEAR**.

2. Si au moins une zone est violée, il est impossible d’armer le
système d’alarme (sauf si la propriété **FORCE** est affectée aux
zones violées).
## Armement et désarmement rapides du système d’alarme

Armement et désarmement du système d’alarme avec un code lorsque le système de sécurité comporte des zones **STAY**.

Les modes de protection **ARM**, **STAY** et **SLEEP** passent à **OFF**/**DISARM**, et **OFF**/**DISARM** passe au mode **ARM** ou **STAY**.

Changement du mode de protection :

1. Saisissez le **code utilisateur**.

1. Si le système ne comporte qu’une partition, passez l’étape 2. S’il en comporte plusieurs, les numéros des partitions dont l’utilisateur peut changer le mode s’allument sur le clavier.

2. Appuyez sur les chiffres des partitions choisies.

3. Les partitions qui étaient en mode **ARM**, **STAY** ou **SLEEP** passent en mode **OFF**/**DISARM**.

1. Lorsque l’alarme est désactivée, le voyant **OFF** est allumé.

2. Si la fonction **Bell Squawk** est activée, la sirène retentit brièvement deux fois lors du désarmement.

4. La **temporisation de sortie** (Exit delay) est décomptée pour les partitions qui étaient en mode **OFF**/**DISARM**. Si une zone **Delay** est violée pendant le décompte, le mode **ARM** s’active ; si aucune zone **Delay** n’est violée, le mode **STAY** s’active.

1. Le voyant correspondant du clavier (**ARM** ou **STAY**) s’allume.

2. Si la fonction **Bell Squawk** est activée, la sirène retentit brièvement une fois lors de l’armement.

### Armement de l’alarme en mode ARM

Pour activer le mode de protection **ARM** d’un système d’alarme divisé en plusieurs partitions :

1. Appuyez sur la touche **ARM** du clavier.

2. Saisissez le **code utilisateur** sur le clavier.

3. Appuyez sur les touches des numéros des partitions à commander.

4. Validez votre choix en appuyant sur la touche **OK** (ou **ENTER**).

5. Avant la fin de la **temporisation de sortie** (Exit Delay), quittez les locaux et fermez la porte.

1. Pendant le décompte de la **temporisation de sortie**, le voyant **ARM** du clavier clignote ; lorsque l’alarme est armée, il reste allumé en continu.

2. Si la fonction **Bell Squawk** est activée, la sirène retentit brièvement une fois lors de l’armement.

### Armement de l’alarme en mode STAY

Pour activer le mode de protection **STAY** d’un système d’alarme divisé en plusieurs partitions :

1. Appuyez sur la touche **STAY** du clavier.

2. Saisissez le **code utilisateur** sur le clavier.

3. Appuyez sur les touches des numéros des partitions à commander.

4. Validez votre choix en appuyant sur la touche **OK** (ou **ENTER**).

5. Le voyant **STAY** du clavier s’allume.

1. Si la fonction **Bell Squawk** est activée, la sirène retentit brièvement une fois lors de l’armement.

> [!NOTE]
>     Le mode **STAY** n’est pas disponible tant qu’au moins une zone n’est pas
définie comme **Interior STAY** ou **Instant STAY**.
### Armement de l’alarme en mode SLEEP

Pour activer le mode de protection **SLEEP** d’un système d’alarme divisé en plusieurs partitions :

1. Appuyez sur la touche **SLEEP** du clavier.

2. Saisissez le **code utilisateur** sur le clavier.

3. Appuyez sur les touches des numéros des partitions à commander.

4. Validez votre choix en appuyant sur la touche **OK** (ou **ENTER**).

5. Le voyant **SLEEP** du clavier se met à s’allumer.

1. Si la fonction **Bell Squawk** est activée, la sirène retentit brièvement une fois lors de l’armement.

## Désarmement de l’alarme (mode OFF)

Lorsque les locaux sont protégés en mode **ARM** ou **STAY**, le décompte de la **temporisation d’entrée** (Entry Delay) démarre dès que quelqu’un entre. Vous devez désarmer l’alarme avant la fin de ce délai.

Pour désactiver le mode de protection (activer le mode **OFF** / **DISARM**) :

1. Appuyez sur la touche **OFF** du clavier.

2. Saisissez le **code utilisateur** sur le clavier.

1. Si le système ne comporte qu’une partition, passez les étapes 3 et 4.

3. Appuyez sur les touches des numéros des partitions à commander.

4. Validez votre choix en appuyant sur la touche **OK** (ou **ENTER**).

1. Lorsque l’alarme est désactivée, le voyant **OFF** s’allume.

2. Si la fonction **Bell Squawk** est activée, la sirène retentit brièvement deux fois lors du désarmement.

#### Désarmement après un déclenchement de l’alarme

Pour arrêter l’alarme :

1. Saisissez le **code utilisateur**.

1. Si le système ne comporte qu’une partition, passez les étapes 2 et 3.

2. Appuyez sur les touches des numéros des partitions à commander.

3. Validez votre choix en appuyant sur la touche **OK** (ou **ENTER**).

1. Lorsque l’alarme est désactivée, le voyant **OFF** s’allume.

2. Si la fonction **Bell Squawk** est activée, la sirène retentit brièvement deux fois lors du désarmement.

3. Le voyant [**MEM]** s’allume et les zones violées se mettent à clignoter. Appuyez sur **MEM**, puis sur **C** (ou **CLEAR**) pour arrêter le clignotement des zones violées.

## Exclusion temporaire d’une zone (fonction Bypass)

Pour activer la fonction **Bypass** :

1. Appuyez sur la touche **BYPASS** du clavier.

2. Saisissez le **code utilisateur**.

1. Le voyant **BYP** se met à clignoter.

3. Saisissez les numéros à deux chiffres des zones à exclure.

4. Validez votre choix en appuyant sur la touche **OK** (ou **ENTER**).

5. Le voyant **BYP** reste allumé en continu.

Pour désactiver la fonction **Bypass**, répétez les mêmes étapes.

### Consultation et effacement de la mémoire des déclenchements d’alarme

Lorsque l’alarme se déclenche, le voyant **MEM** s’allume. Pour connaître la cause du déclenchement :

1. Appuyez sur la touche **MEM** du clavier.

2. Les numéros allumés indiquent les zones qui ont déclenché l’alarme.

3. Pour quitter ce mode, appuyez sur la touche **C** (ou **CLEAR**).

1. Si aucune action n’est effectuée sur le clavier, le mode de consultation de la mémoire se désactive automatiquement au bout d’une minute, mais la mémoire n’est pas effacée et le voyant **MEM** reste allumé.

4. La mémoire est effacée après l’armement de l’alarme et le voyant **MEM** s’éteint.

### Réinitialisation des détecteurs d’incendie (fumée)

Après le déclenchement de détecteurs d’incendie (fumée), pour les réinitialiser :

1. Maintenez enfoncée pendant 3 secondes la touche <img alt="Touche éclair" src="./image7.png" style="width:0.3000in;" /> (ou <img alt="Touche d’alimentation" src="./image8.png" style="width:0.4016in;" />) du clavier.

1. La sortie PGM à laquelle les détecteurs d’incendie sont raccordés et qui est réglée sur le mode **Fire sensor reset** s’active.

2. Les détecteurs d’incendie (fumée) raccordés à la zone de la centrale sont réinitialisés.

### Boutons d’appel d’urgence

Le clavier permet d’envoyer à la société de télésurveillance un message de demande d’aide ou de danger imminent. Cette fonction n’est disponible que si vous avez souscrit aux services d’une société de télésurveillance et que le système de sécurité est relié au centre de télésurveillance.

Maintenez enfoncées ensemble pendant 3 secondes les touches suivantes :

- **1** **3** pour envoyer un message **Panic** (panique) de danger imminent.

- **4** **6** pour envoyer un message **Medical** (assistance médicale) de demande de secours médical.

- **7** **9** pour envoyer un message **Fire** (incendie).

### Diagnostic des défauts du système d’alarme

En cas de défaut de fonctionnement, le voyant **TRB** du clavier s’allume. Pour consulter les défauts du système d’alarme :

1. Appuyez sur la touche **TRB**.

2. Les groupes de défauts s’allument sur le clavier.

3. Pour consulter un groupe de défauts, appuyez sur la touche correspondante.

4. Pour quitter le mode de diagnostic, appuyez sur la touche **C** (ou **CLEAR**).

#### Description des défauts

| Groupe de défauts | Description du groupe choisi |
|---------------|-------------------------------|
| 1 : Système | 1 Absence d’alimentation secteur. |
| 1 : Système | 2 Défaut de batterie. |
| 1 : Système | 3 Horloge non réglée. |
| 1 : Système | 4 Courant maximal admis de la sortie AUX dépassé. |
| 1 : Système | 5 Courant maximal admis de la sortie sirène dépassé. |
| 1 : Système | 6 Pas de sirène. |
| 1 : Système | 7 Défaut de la boucle de détecteurs d’incendie. |
| 2 : Communications | 1 Défaut du canal de communication principal (tous types de connexion). |
| 2 : Communications | 2 Défaut du deuxième canal de communication (tous types de connexion). |
| 2 : Communications | 3 Défaut du canal de communication Protegus (tous types de connexion). |
| 2 : Communications | 4 Pas de carte SIM. |
| 2 : Communications | 5 Code PIN de la carte SIM incorrect. |
| 2 : Communications | 6 Connexion au réseau mobile impossible. |
| 2 : Communications | 7 Connexion au réseau Wi-Fi impossible. |
| 2 : Communications | 8 Défaut de communication du module E485 (voir les voyants du module). |
| 3 : Autoprotection des zones | Numéros des zones dont l’autoprotection est violée. |
| 4 : Bus 485 | Numéros des modules d’extension du bus 485 en défaut. |
| 5 : Capteur radio absent | Un capteur sans fil n’est plus opérationnel (le délai de supervision est écoulé). Le numéro de zone indique l’ordre dans un tableau RF distinct. |
| 6 : Batterie RF faible | Un capteur sans fil signale que sa pile est presque épuisée. Le numéro du capteur se trouve dans un tableau RF distinct. |
| 7 : Anti-masquage | Numéros des zones dont l’anti-masquage est violé. |

### Programmation des codes de commande des utilisateurs

#### Modification du code administrateur

**Le code administrateur** se modifie dans le logiciel TrikdisConfig, dans la branche de menu **System Options / Access / Access codes**.

#### Saisie de nouveaux codes utilisateur

1. Appuyez sur la touche <img alt="Touche éclair" src="./image9.png" style="width:0.3000in;" /> (ou <img alt="Touche d’alimentation" src="./image8.png" style="width:0.4016in;" />) du clavier.

2. Saisissez le **code administrateur** à 6 chiffres.

1. La touche <img alt="Touche éclair" src="./image9.png" style="width:0.3000in;" /> (ou <img alt="Touche d’alimentation" src="./image8.png" style="width:0.4016in;" />) se met à clignoter.

3. Saisissez un numéro d’ordre d’utilisateur libre à deux chiffres.

4. Saisissez un **code utilisateur** à 4 chiffres.

5. Saisissez de nouveau le **code utilisateur** à 4 chiffres.

6. Saisissez les partitions que l’utilisateur pourra commander.

7. Validez votre choix en appuyant sur la touche **OK** (ou **ENTER**).

8. Pour quitter le mode de programmation, appuyez sur la touche **C** (ou **CLEAR**).

#### Modification des codes utilisateur

1. Appuyez sur la touche <img alt="Touche éclair" src="./image9.png" style="width:0.3000in;" /> (ou <img alt="Touche d’alimentation" src="./image8.png" style="width:0.4016in;" />) du clavier.

2. Saisissez le **code administrateur** à 6 chiffres.

1. La touche <img alt="Touche éclair" src="./image9.png" style="width:0.3000in;" /> (ou <img alt="Touche d’alimentation" src="./image8.png" style="width:0.4016in;" />) se met à clignoter.

3. Saisissez le numéro d’ordre à deux chiffres de l’utilisateur concerné.

4. Saisissez le **code utilisateur** à 4 chiffres.

5. Saisissez de nouveau le **code utilisateur** à 4 chiffres.

6. Saisissez les partitions que l’utilisateur pourra commander.

7. Validez votre choix en appuyant sur la touche **OK** (ou **ENTER**).

8. Pour quitter le mode de programmation, appuyez sur la touche **C** (ou **CLEAR**).

#### Consultation de l’état des partitions

Consultation de l’état des partitions actuelles.



## Opérations sur les codes utilisateur avec un clavier Paradox

### Appuyez simultanément sur les touches 1 et 2 pendant 3 secondes ; le clavier doit émettre un bip

### Maintenez la touche 2 enfoncée pendant 3 secondes ; le clavier doit émettre un bip
Les voyants numérotés de 1 à 8 indiquent l’état des partitions : allumé : le mode **Arm** est activé ; clignotant : le mode **Stay** est activé ; éteint : **Disarm** ou désactivé.

#### Suppression des codes utilisateur

Pour supprimer des codes utilisateur existants :

1. Appuyez sur la touche <img alt="Touche éclair" src="./image9.png" style="width:0.3000in;" />(ou <img alt="Touche d’alimentation" src="./image8.png" style="width:0.4016in;" />) du clavier.

2. Saisissez le **code administrateur** à 6 chiffres.

1. La touche <img alt="Touche éclair" src="./image9.png" style="width:0.3000in;" /> (ou <img alt="Touche d’alimentation" src="./image8.png" style="width:0.4016in;" />) se met à clignoter.

3. Saisissez le numéro d’ordre à deux chiffres de l’utilisateur concerné.

4. Appuyez sur la touche **SLEEP**.

5. Pour quitter le mode de programmation, appuyez sur la touche **C** (ou **CLEAR**).

#### Code de contrainte

Si vous êtes contraint d’armer ou de désarmer le système d’alarme, saisissez votre code utilisateur avec l’option de contrainte activée : le système arme ou désarme l’alarme et transmet aussitôt une alarme silencieuse (code de contrainte) au centre de télésurveillance. Le code de contrainte doit être activé par l’installateur. Il existe deux types de codes de contrainte : **Higher last digit** ou **“0” instead of the first digit**.

## Commande avec des clés iButton

> [!NOTE]
>     Si au moins une zone est violée, il est impossible d’armer le
système d’alarme.
Les clés iButton permettent de choisir les modes de protection **ARM** / **STAY** / **OFF** du système d’alarme. Le mode de protection **SLEEP** n’est pas disponible.

Placez la clé iButton contre le lecteur de clés. Le mode du système d’alarme passe au mode opposé : si le système était armé, il se désarme ; s’il était désarmé, il s’arme et le décompte de la **temporisation de sortie** démarre. Si la zone **Delay** n’est pas violée pendant la temporisation de sortie et qu’il existe des zones définies comme **Interior STAY** et **Instant STAY**, le mode de protection **STAY** s’active.

Il est possible de supprimer des clés existantes et d’en ajouter de nouvelles sur un système d’alarme installé et en service, avec le logiciel de configuration TrikdisConfig ou avec un lecteur de clés à contact**.**

Association de clés avec le lecteur CZ-Dallas.

1. Si la liste **Tag code** est vide, placez la clé à contact contre l’« œil » du lecteur et maintenez-la 3 secondes. La clé est associée, ajoutée à la première ligne de la liste et devient la **Master key** (clé maître).

2. Pour activer le mode d’association des clés à contact, maintenez la **Master key** contre l’« œil » du lecteur de clés pendant au moins 10 secondes.

3. Pour associer les clés des utilisateurs, maintenez-les une à une contre l’« œil » du lecteur de clés.

4. Une fois l’association des clés électroniques (*iButton*) des utilisateurs terminée, maintenez de nouveau la **Master key** contre le lecteur de clés pour désactiver le mode d’association.

5. Pour supprimer toutes les clés (y compris la clé maître), maintenez la **Master key** contre le lecteur pendant au moins 20 secondes.

## Commande avec des cartes RFID (badges)

> [!NOTE]
>     Si au moins une zone est violée, il est impossible d’armer le
système d’alarme.
Les cartes RFID permettent de choisir les modes de protection **ARM** / **STAY** / **OFF** du système d’alarme.

Un lecteur RFID Wiegand (26/34) avec clavier doit être raccordé à la centrale d’alarme. Les badges RFID (cartes) s’ajoutent en saisissant leurs numéros d’identification dans le champ **Tag code** du logiciel TrikdisConfig.

Présentez la carte RFID devant le lecteur Wiegand, ou saisissez le **code utilisateur** sur le clavier du lecteur Wiegand puis appuyez sur **\#**. Le mode du système d’alarme passe au mode opposé : si le système était armé, il se désarme ; s’il était désarmé, il s’arme et le décompte de la **temporisation de sortie** démarre. Si la zone **Delay** n’est pas violée pendant la temporisation de sortie et qu’il existe des zones définies comme **Interior STAY** et **Instant STAY**, le mode de protection **STAY** s’active.

## Commande par appel téléphonique

> [!NOTE]
>     Si au moins une zone est violée, il est impossible d’armer le
système d’alarme (sauf si la propriété **FORCE** est affectée aux zones
violées). / Lors de la commande de l’alarme par appel téléphonique, seuls
les modes de protection **ARM** et **STAY** sont disponibles. / Avant
d’appeler, il est recommandé de vérifier le mode de protection actuel en
envoyant une demande d’état des partitions par SMS (commande : **ASKA 123456**),
et de vérifier aussi l’état des zones en envoyant une demande d’état des
zones par SMS (commande : **ASKI 123456**).
La programmation de la centrale permet d’enregistrer les numéros de téléphone des utilisateurs et de définir ce que ces utilisateurs peuvent commander par appel téléphonique : armer ou désarmer l’alarme, ou commander un appareil électronique raccordé à la sortie **PGMx** du module.

Appelez le numéro de la carte SIM insérée dans le module de sécurité FLEXi SP3. Si le numéro depuis lequel vous appelez est enregistré dans la mémoire du module, la centrale décroche et vous devez saisir la commande (voir le tableau des commandes).

### Liste des commandes saisies au clavier du téléphone


### 1[n° de partition][#]

### 2[ n° de partition][#]

### 3[n° de sortie][#][stay no]

### Ex. (armer la partition 2) : 12#

### Ex. (désarmer la partition 2) : 22#

> [!NOTE]
> Commande une sortie OUT donnée. État : 0 : sortie désactivée ; 1 : sortie activée ; 2 : désactivée pendant la durée de l’impulsion ; 3 : activée pendant la durée de l’impulsion ; (la durée de l’impulsion se règle avec le logiciel TrikdisConfig, dans le tableau « PGM »). Ex. (mettre la sortie 1OUT à l’état « activé ») : 31#1. Ex. (mettre la sortie 2OUT à l’état « activé » pendant la durée d’impulsion (Pulse time) définie dans le tableau « PGM » de TrikdisConfig) : 32#3
Si la fonction **Re-ARM** est activée et que la zone **Delay** n’est pas violée à l’expiration de la temporisation d’entrée suivant la commande de désarmement, le système d’alarme revient automatiquement au mode de protection précédent.

## Commande par SMS

Les SMS permettent de commander la centrale d’alarme FLEXI SP3 et de modifier certains de ses paramètres. Seul le logiciel TrikdisConfig permet de modifier tous les paramètres du module.

Structure d’un SMS : Commande `[espace]` Mot de passe `[espace]` Données

Pour une centrale réglée en usine, le mot de passe SMS est **123456**. Pour des raisons de sécurité, nous recommandons de le remplacer par une combinaison que vous seul connaissez, et de ne pas l’oublier !

### Liste des commandes SMS

| Commande | Données | Description |
|---------|------|-------------|
| INFO |  | Demande d’informations sur la centrale. La réponse comprend le nom de l’objet, l’état des partitions, le numéro IMEI, le niveau du signal mobile, la version du firmware et le numéro de série. Ex. : INFO 123456 |
| RESET |  | Redémarre le dispositif. Ex. : RESET 123456 |
| OUTPUTx | ON | Active une sortie, « x » est le numéro de la sortie. Ex. : OUTPUT1 123456 ON |
|  | OFF | Désactive une sortie, « x » est le numéro de la sortie. Ex. : OUTPUT1 123456 OFF |
|  | PULSE=ttt | Active une sortie pendant une durée donnée : « x » est le numéro de la sortie OUT et « ttt » un nombre à trois chiffres qui indique la durée de l’impulsion en secondes. / Ex. : OUTPUT1 123456 PULSE=002 |
| PSW | New SMS password | Change le mot de passe SMS. Ex. : PSW 123456 654123 |
| TIME | YYYY/MM/DD,12:00:00 | Règle la date et l’heure. Ex. : TIME 123456 2020/01/02,12:23:00 |
| TXTA | Object name | Définit le nom de l’objet. Ex. : TXTA 123456 House |
| RDR | PhoneNR#SMStext | Transfère les SMS vers le numéro indiqué. Le numéro de téléphone doit commencer par le symbole « + » et l’indicatif international du pays. / Ex. : RDR 123456 +37061234567#forwarded text |
| ASKI |  | Envoie un SMS avec l’état des entrées IN. Ex. : ASKI 123456 |
| ASKO |  | Envoie un SMS avec l’état des sorties OUT. Ex. : ASKO 123456 |
| ASKA |  | Envoie un SMS avec l’état des partitions. Ex. : ASKA 123456 |
| ASKT |  | Envoie un SMS avec les valeurs de toutes les sondes de température. / Ex. : ASKT 123456 |
| DISARM | SYS:x | Désarme l’alarme, « x » est le numéro de la partition (1-8). Ex. : DISARM 123456 SYS:1 |
| ARM | SYS:x | Arme l’alarme, « x » est le numéro de la partition (1-8). Ex. : ARM 123456 SYS:1 |
| STAY | SYS:x | Arme la partition « x » en armement partiel, « x » est le numéro de la partition (1-8). / Ex. : STAY 123456 SYS:1 |
| SLEEP | SYS:x | Arme la partition « x » en armement nuit, « x » est le numéro de la partition (1-8). / Ex. : SLEEP 123456 SYS:1 |
| FRS |  | Réinitialise la sortie du détecteur d’incendie, si la fonction « Fire sensor reset » est affectée à la sortie OUT. Ex. : FRS 123456 |
| SETN | PhoneX=PhoneNR#Name#email | Ajoute un numéro de téléphone et un nom d’utilisateur et les affecte à l’utilisateur « x ». « x » est la ligne du numéro de téléphone dans la liste. Le numéro de téléphone doit commencer par le symbole « + » |
| SETN | PhoneX=PhoneNR#Name#email | et l’indicatif international du pays. Le numéro de téléphone et le nom d’utilisateur doivent être séparés par le symbole #. / Ex. : SETN 123456 PHONE5=+37061234567#JOHN#john@trikdis.com |
|  | PhoneX=DEL | Supprime de la liste le numéro de téléphone et le nom d’utilisateur. / Ex. : SETN 123456 PHONE5=DEL |
| UUSD | *Uusd code# | Envoie un code USSD à l’opérateur. Ex. : UUSD 123456 *245# |
| CONNECT | Protegus=ON | Se connecte au service cloud Protegus. Ex. : CONNECT 123456 PROTEGUS=ON |
|  | Protegus=OFF | Se déconnecte du service cloud Protegus. Ex. : CONNECT 123456 PROTEGUS=OFF |
|  | Code=123456 | Code du service cloud Protegus. Ex. : CONNECT 123456 CODE=123456 |
|  | IP=0.0.0.0:8000 | Définit l’adresse IP TCP et le port du canal de connexion au serveur principal. / Ex. : CONNECT 123456 IP=0.0.0.0:8000 |
|  | IP=0 | Désactive le canal principal. Ex. : CONNECT 123456 IP=0 |
|  | ENC=123456 | Clé de chiffrement TRK. Ex. : CONNECT 123456 ENC=123456 |
|  | APN=Internet | Nom de l’APN. Ex. : CONNECT 123456 APN=INTERNET |
|  | USER=user | Utilisateur de l’APN. Ex. : CONNECT 123456 USER=User |
|  | PSW=password | Mot de passe de l’APN. Ex. : CONNECT 123456 PSW=Password |

## Commande des sorties PGM

Le clavier permet de commander les sorties PGM. Dans le programme TrikdisConfig (**PGM / Control**), il faut affecter aux touches utilitaires les sorties PGM et le type de fonctionnement (Level ou Pulse). Un appui (ou un appui maintenu) sur les touches correspondantes du clavier active la sortie PGM affectée.

| Touche utilitaire | Touche utilitaire du clavier<br>TM50, TM70 / (appui) | Remarque<br>Paradox / (appui maintenu 3 s) |
|-------------|--------------------------------------------|-------------------------------------------|
| Touche utilitaire 1 | Touche utilitaire 1 | 1+2 |
| Touche utilitaire 2 | Touche utilitaire 2 | 4+5 |
| Touche utilitaire 3 | Touche utilitaire 3 | 7+8 |
| Touche utilitaire 4 | Touche utilitaire 4 | 2+3 |
| Touche utilitaire 5 | Touche utilitaire 5 | 5+6 |
| Touche utilitaire 6 | Touche utilitaire 6 | 8+9 |
