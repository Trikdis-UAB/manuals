# Accès et connexion

![Page Accès et connexion en plein écran](./assets/screens/login.webp)

**Objectif :** expliquer comment les opérateurs accèdent à IPCom5 Control et s’y connectent, selon les méthodes prises en charge par chaque déploiement.

## Méthodes d’accès

- **Web access** est disponible pour toutes les variantes de déploiement : l’accès se fait par une URL ou un nom de domaine dans un navigateur, avec le port de gestion.
- **Windows .exe access** est disponible dans les installations sous Windows : il ouvre le même environnement IPCom Control par le client Windows.

## Accès web

1. Ouvrez l’URL d’IPCom Control dans un navigateur (`http(s)://<hôte>:<port>`).
2. Sur la page de connexion, vérifiez l’instance et la version cibles avant de saisir vos identifiants.
3. Connectez-vous avec votre compte utilisateur.
4. Après la connexion, vérifiez l’environnement et l’état de santé dans **Status**.

## Accès par le fichier `.exe` Windows

1. Lancez le fichier `.exe` d’IPCom Control depuis l’installation Windows.
2. Sélectionnez ou saisissez l’instance de récepteur cible (hôte ou domaine, et port).
3. Authentifiez-vous avec les identifiants de votre compte IPCom.
4. Vérifiez que vous êtes sur l’instance voulue grâce à l’en-tête et au pied de page de **Status**.

## Sécurité de l’accès

- Utilisez HTTPS pour l’accès de gestion chaque fois que possible.
- Limitez l’accès à l’interface de gestion aux réseaux de confiance (VPN, liste d’adresses autorisées, règles de pare-feu).
- Réservez `administrator` aux cas d’urgence et utilisez des comptes nominatifs pour l’exploitation quotidienne.
- Renouvelez régulièrement les identifiants et les secrets d’intégration.

## Dépannage rapide

- **Cannot login** (connexion impossible) : vérifiez l’hôte et le port, les identifiants du compte et l’état du compte dans **Users**.
- **Wrong instance opened** (mauvaise instance ouverte) : vérifiez l’étiquette d’instance dans l’en-tête, ainsi que l’hôte et l’utilisateur affichés dans le pied de page de **Status**.
- **Session expires too quickly** (la session expire trop vite) : vérifiez les paramètres de jeton et la politique de droits dans **Users**.
- **Unexpected build/version** (build ou version inattendue) : n’effectuez aucune modification et vérifiez la cible du déploiement avant de continuer.

## Pages associées

- Gestion des comptes : [Onglet Users](./screens/users.md)
- Première vérification après la connexion : [Onglet Status](./screens/status.md)
