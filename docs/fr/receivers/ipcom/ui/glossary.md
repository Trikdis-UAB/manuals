# Glossaire de l’interface IPCom

Utilisez ce glossaire pour consulter les onglets **Status**, **Incoming events** et **Objects**.

## Identifiants principaux

- `OID` : Object ID dans IPCom.
- `PUID` : Partial UID (UID de l’équipement tronqué, affiché dans les listes d’événements).
- `UID` : identifiant unique de l’équipement.
- `ICCID` : identifiant de la carte SIM des équipements cellulaires.
- `OOVR` : Override OID. Autre numéro d’objet qui remplace l’OID propre à l’objet, pour le faire correspondre au numéro de compte attendu par votre logiciel de télésurveillance. Un champ vide ou `0` signifie qu’aucun remplacement n’est appliqué.

## Connectivité et transport

- `Com` / `Com Type` : canal de communication utilisé par l’équipement (par exemple `GSM`, `WiFi`, `LAN`).
- `Con` : protocole de connexion (par exemple `TCP`, `UDP`).
- `Lvl` : indicateur du niveau du signal.
- `Ping` : indicateur de maintien de la connexion ou de joignabilité.
- `SMS Ping` : maintien de la connexion par SMS.

## Champs d’acheminement {#glossary-routing-fields}

- `RR ID` : identifiant du récepteur.
- `RR` : numéro du récepteur.
- `LL` : numéro de ligne.
- `Dev RR` : numéro de récepteur tel que l’équipement le transmet.
- `Dev LL` : numéro de ligne tel que l’équipement le transmet.

## Champs du contenu des événements

- `Reg?` : indique si cet événement précis est un événement d’enregistrement. Il décrit l’événement, pas l’état actuel de l’équipement.
- `Seq` : numéro de séquence de l’événement.
- `Code` : code d’événement envoyé aux systèmes en aval.
- `Group` : valeur du groupe de l’événement.
- `Zone` : valeur de la zone de l’événement.
- `Type` / `SubType` : catégorie et sous-catégorie de l’événement.
- `P` : valeur de la partition (si le protocole de la centrale l’utilise).

## États de fonctionnement

- `Online` : l’équipement communique normalement, dans les seuils de supervision.
- `Offline` : l’équipement a dépassé les seuils de supervision.
- `Untracked` : l’équipement est présent mais n’est pas supervisé actuellement par le suivi.
