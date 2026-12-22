# Onglet Receivers

![Onglet Receivers en plein écran](../assets/screens/receivers.webp)

**Objectif :** configurer les points de réception (TCP, UDP, COM et modem) qui acceptent le trafic entrant des équipements, et définir les paramètres d’acheminement.

## Quand l’utiliser

- Pour intégrer un nouveau point de réception ou modifier des ports d’écoute.
- Lorsque les identifiants d’acheminement ou les paramètres de chiffrement changent.

## Sections et leur utilité

### TCP Receivers {#receivers-tcp}

Définit les points d’écoute TCP. **Port** détermine où les équipements se connectent. **Receiver #** et **Line #** sont des identifiants d’acheminement utilisés par les systèmes en aval. **Encryption Password** protège le trafic chiffré. Les champs **SIA - Time Dev.** définissent les seuils de déviation d’heure admis pour le protocole SIA (négatif et positif).

Gardez une association récepteur/ligne cohérente avec les sorties et avec les attentes du centre de télésurveillance.

![Onglet Receivers, section TCP Receivers](../assets/screens/receivers-sections/tcp-receivers.webp)

**Contrôles et actions d’exploitation :**

- À surveiller : chute de la réception après un changement de port. Signal d’alerte : les sessions tombent à zéro dans **Status**.
- À surveiller : réaffectation de lignes ou de récepteurs sans gestion des changements côté centre de télésurveillance. Signal d’alerte : événements acheminés vers le mauvais client ou la mauvaise partition.
- À vérifier : les ports TCP doivent être compris entre `1` et `65535`.
- À vérifier : les ports TCP doivent être uniques dans l’ensemble des récepteurs TCP.
- À vérifier : l'`id` du récepteur est unique et supérieur à `0` ; le `name` du récepteur n’est pas vide.
- À vérifier : le mot de passe de chiffrement comporte exactement `6` ou `16` caractères.

### UDP Receivers {#receivers-udp}

Définit les points d’écoute UDP. Utilisez-les lorsque les équipements transmettent en UDP. Les champs ont la même signification que pour les récepteurs TCP, avec les mêmes identifiants d’acheminement.

![Onglet Receivers, section UDP Receivers](../assets/screens/receivers-sections/udp-receivers.webp)

**Contrôles et actions d’exploitation :**

- À surveiller : réception de paquets UDP qui ne correspond pas au protocole attendu pour le parc. Signal d’alerte : des équipements actifs n’émettent aucun événement.
- À vérifier : les ports UDP doivent être compris entre `1` et `65535`.
- À vérifier : les ports UDP doivent être uniques dans l’ensemble des récepteurs UDP.

### COM Receivers {#receivers-com}

Définit les récepteurs série (RS232/COM) pour les intégrations locales. On les utilise en général lorsque du matériel ou d’anciennes centrales transmettent par liaison série.

![Onglet Receivers, section COM Receivers](../assets/screens/receivers-sections/com-receivers.webp)

**Contrôles et actions d’exploitation :**

- À surveiller : récepteur COM activé sans connexion série physique. Signal d’alerte : aucun événement entrant des centrales série.
- À vérifier : le `port_id` du récepteur COM désigne un port COM existant.

### Modem Receivers {#receivers-modem}

Définit les récepteurs par modem pour le trafic SMS ou de type accès commuté. Utilisez-les lorsque des canaux SMS ou modem font partie du déploiement.

![Onglet Receivers, section Modem Receivers](../assets/screens/receivers-sections/modem-receivers.webp)

**Contrôles et actions d’exploitation :**

- À surveiller : instabilité des routes du récepteur modem pendant des périodes de panne. Signal d’alerte : événements SMS manquants ou en retard.
- À vérifier : le `port_id` du récepteur modem désigne un port COM existant.
- À vérifier : le mot de passe de chiffrement du modem comporte `6` ou `16` caractères.

### Sorties affectées et suppression {#receivers-assigned-outputs}

La colonne **Assigned outputs** indique les sorties liées à chaque récepteur. L’action de la croix rouge supprime une entrée de récepteur : ne l’utilisez qu’avec une autorisation explicite.

![Onglet Receivers, section Assigned outputs](../assets/screens/receivers-sections/assigned-outputs-and-removal.webp)

**Contrôles et actions d’exploitation :**

- À surveiller : des récepteurs sans sortie affectée. Signal d’alerte : la réception fonctionne, mais rien n’est livré en aval.
- À surveiller : suppression accidentelle (croix rouge) pendant l’exploitation. Signal d’alerte : disparition soudaine d’un récepteur.
- À vérifier : chaque récepteur actif est associé à au moins une sortie prévue.

## Notes sur le réseau

- Les onglets de récepteurs définissent les points d’entrée (équipement vers IPCom).
- Les onglets de sorties définissent les destinations sortantes (IPCom vers le centre de télésurveillance ou le logiciel d’automatisation).
- Lorsque vous modifiez des ports de récepteurs, mettez à jour les règles de pare-feu et de NAT avant de basculer le trafic de production.
