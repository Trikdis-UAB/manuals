# Onglet Status

![Onglet Status en plein écran](../assets/screens/status.webp)

**Objectif :** donner une vue d’ensemble en direct de l’instance IPCom sélectionnée, pour que les opérateurs vérifient d’un coup d’œil l’état de santé, le débit et la connectivité.

## Quand l’utiliser

- Après la connexion, pour confirmer la version de l’instance, la durée de fonctionnement et l’état de santé général.
- Pour analyser des problèmes de livraison, des tampons qui s’accumulent ou des connexions interrompues.

## Sections et leur utilité

### Pied de page

- Le bloc de gauche (**Left block**) affiche la commande de déconnexion, l’identité de l’utilisateur actuel et l’hôte connecté : il sert à vérifier que vous travaillez dans le bon environnement avec le bon compte.  
  ![Onglet Status, bloc de gauche du pied de page](../assets/screens/status-sections/footer-left.webp)
- Le bloc central (**Center block**) affiche les compteurs de supervision (**Total objects**, **Online**, **SMS mode**, **Offline**, **Untracked**) pour valider rapidement l’état avant et après une modification.  
  ![Onglet Status, bloc central du pied de page](../assets/screens/status-sections/footer-center.webp)
- Le bloc de droite (**Right block**) affiche **IPCCw Build** et l’indicateur de connexion en direct, pour valider le build en cours d’exécution et l’état du transport de l’interface.  
  ![Onglet Status, bloc de droite du pied de page](../assets/screens/status-sections/footer-right.webp)

### General

Affiche la version et la révision d’IPCom, l’heure de démarrage, la durée de fonctionnement, l’utilisation du processeur et celle de la RAM. Ces valeurs aident à confirmer que le récepteur exécute le build attendu et dispose de ressources suffisantes pour la charge actuelle. La courbe de tendance du processeur aide à repérer les pics qui peuvent allonger le délai de traitement des événements.

![Onglet Status, section General](../assets/screens/status-sections/general.webp)

### API

Liste le nombre total d’appels à l’API par point d’accès. C’est un indicateur rapide de l’utilisation de l’API par les intégrations externes ou par les actions de l’interface. Une hausse soudaine des appels `login` ou `settings` peut indiquer une activité d’automatisation ou une interrogation périodique mal configurée.

![Onglet Status, section API](../assets/screens/status-sections/api.webp)

### TCP Connections

Affiche les sessions actives par récepteur. Chaque entrée de récepteur représente un point d’écoute avec des connexions d’équipements actives. Une chute soudaine à zéro pointe en général vers un problème de réseau, de pare-feu ou du récepteur.

![Onglet Status, section TCP Connections](../assets/screens/status-sections/tcp-connections.webp)

### Output buffers

Affiche la taille des files d’attente par destination, pour les événements et pour les mises à jour d’état. Les tampons grossissent lorsqu’IPCom ne peut pas livrer les messages assez vite. Une croissance persistante indique des problèmes de connectivité vers la destination, ou des rafales trop importantes qui demandent un contrôle du débit.

![Onglet Status, section Output buffers](../assets/screens/status-sections/output-buffers.webp)

### Device Tracker

Résume le nombre d’équipements par UID/OID, leur état en ligne ou hors ligne, l’usage du mode SMS et la mémoire utilisée pour le suivi. Cette section aide à évaluer l’état du parc et confirme que la supervision des équipements fonctionne.

<img src="../../assets/screens/status-sections/device-tracker.webp" alt="Onglet Status, section Device Tracker" width="560" />

### Database

Affiche la version de la base de données et les statistiques d’événements, dont le nombre d’événements depuis le démarrage et la cadence moyenne. La courbe de tendance aide à détecter les baisses ou les pics d’activité. Les compteurs du cache et l’utilisation de la RAM donnent une indication sur la rétention des données ou sur les limites de dimensionnement.

![Onglet Status, section Database](../assets/screens/status-sections/database.webp)

### Modem status

Liste l’état des récepteurs pour le trafic par modem. Utilisez-la lorsque des canaux SMS ou modem font partie du déploiement, pour vérifier que le récepteur modem est actif.

<img src="../../assets/screens/status-sections/modem-status.webp" alt="Onglet Status, section Modem status" width="560" />

### Connected users

Affiche les sessions authentifiées de l’interface en cours, avec l’adresse IP et le port source. C’est utile pour repérer les sessions d’administration simultanées et détecter un accès inattendu lors du traitement d’un incident.

<img src="../../assets/screens/status-sections/connected-users.webp" alt="Onglet Status, section Connected users" width="560" />

## Tendances et graphiques

Les petits graphiques de tendance rouges sous le processeur et sous les statistiques d’événements montrent les variations récentes d’activité. Servez-vous-en pour repérer les pics ou les baisses qui justifient une analyse plus poussée dans les journaux ou dans les événements entrants.

## Guide de dépannage {#status-operations-runbook}

- **Output buffer keeps increasing** (le tampon de sortie continue de grossir) : vérifiez la joignabilité de la destination, la compatibilité du protocole et les identifiants de la sortie dans **Outputs**.
- **Active sessions drop to 0** (les sessions actives tombent à 0) : vérifiez les ports d’écoute et les règles de pare-feu dans **Receivers**, puis analysez les chemins réseau depuis les équipements.
- **Average events suddenly drops** (la moyenne d’événements chute brusquement) : confirmez la connectivité des équipements dans **Objects** et recherchez les erreurs récentes dans **Logs**.
- **CPU or RAM spikes** (pics de processeur ou de RAM) : examinez les modifications de configuration récentes, réduisez le trafic parasite et validez les paramètres de rétention dans **General**.

### Contrôles et actions d’exploitation {#status-operational-checks}

Faites deux vérifications rapides pour la supervision courante : surveillez d’abord les indicateurs de santé en direct, puis vérifiez l’état des sessions et de l’interface avant toute escalade.

**À surveiller en fonctionnement :**

- **CPU (current/system)** et **RAM**. Signal d’alerte : utilisation élevée et durable, avec une interface ou une API plus lentes.
- **Active sessions** par récepteur. Signal d’alerte : chute brutale à zéro sur des récepteurs actifs.
- Tendances de **Output buffer**. Signal d’alerte : croissance continue au lieu d’un vidage.
- Compteurs **Online** / **Offline** / **Untracked**. Signal d’alerte : hausse soudaine des équipements hors ligne après une modification du réseau ou de la configuration.
- Tendance de **Events (average)**. Signal d’alerte : baisse ou pic inattendus, non expliqués par un planning.
- Messages d’erreur éphémères (toasts) répétés pendant des actions courantes. Signal d’alerte : problèmes de traitement ou de synchronisation d’état.

**À vérifier avant la mise en production :**

- Le texte du message éphémère (toast) correspond à l’action qui vient d’être effectuée.
- L’identité de l’environnement dans le pied de page (`user`, `host`, `build`) correspond à l’instance voulue.
