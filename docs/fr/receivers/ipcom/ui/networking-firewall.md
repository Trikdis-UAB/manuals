# Guide du réseau et du pare-feu

Cette page résume les limites réseau d’IPCom du point de vue de l’exploitation informatique.

## Sens du trafic {#network-traffic-directions}

- Entrant vers IPCom : le trafic des équipements arrive sur les ports d’écoute des récepteurs configurés (chemins `TCP`/`UDP`/`COM`/modem).
- Sortant d’IPCom : les événements et les états sont envoyés vers les sorties du centre de télésurveillance ou des logiciels d’automatisation.

## Planification du pare-feu {#network-firewall-planning}

- Autorisez le trafic entrant sur les ports d’écoute des récepteurs uniquement depuis les réseaux d’équipements ou de sources de confiance.
- Autorisez le trafic sortant uniquement vers les adresses IP et les ports de destination approuvés du centre de télésurveillance ou des logiciels d’automatisation.
- Limitez l’accès à l’interface de gestion aux réseaux d’administration, aux serveurs de rebond ou au VPN.
- Vérifiez les règles de NAT et de redirection de ports avant de modifier les ports d’écoute dans **Receivers**.

## Liste d’adresses IP autorisées {#network-ip-allowlist}

- **IP Whitelist** s’applique aux types de sortie pour lesquels IPCom attend une connexion entrante : `JSON Server` et `TCP Server`. Réglez-la sortie par sortie, dans l’onglet **Outputs**.
- Elle filtre selon la source : seules les adresses de la liste peuvent se connecter à cette sortie. Elle ne limite pas les destinations du trafic sortant d’IPCom : les types de sortie sortants ne sont donc pas concernés.

## Liste de contrôle des modifications {#network-change-checklist}

1. Appliquez les modifications du pare-feu et du NAT avant de modifier les paramètres de production des récepteurs ou des sorties.
2. Vérifiez la connectivité avec des événements de test maîtrisés.
3. Surveillez les tampons de **Status** et les journaux (**Logs**) pour détecter les rejets ou les échecs de connexion.
4. Conservez un jeu de règles de retour arrière pour revenir rapidement à l’état précédent.
