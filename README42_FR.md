*Ce projet a été réalisé dans le cadre du programme 42 par rruiz, tcolson, ancourti et alebaron.*

# Ft_transcendence : Reproduire à partir de zéro un simulateur de combat Pokémon

## Description

**Ft_Showdown** est une application web développée dans le cadre du projet final du tronc commun de l'école 42 (ft_transcendence). Le projet consistait à recréer un site de simulation de combats Pokémon, en s'inspirant de **Pokémon Showdown**, l'outil conçu par Guangcong Luo et amélioré depuis par sa communauté.
 
### Contraintes du sujet

L'application doit respecter les exigences suivantes :

- Être une application web composée d'un **frontend**, d'un **backend** et d'une **base de données** au schéma clair et aux relations bien définies.
- Utiliser un **framework ou une solution de styling CSS** (Tailwind CSS, Bootstrap, etc.).
- Proposer un frontend **clair, responsive et accessible** sur tous types d'appareils.
- Être déployable avec une **solution de conteneurisation** (Docker, Podman, etc.) via **une seule commande**.
- Être compatible avec la **dernière version stable de Google Chrome**, sans erreur ni avertissement dans la console du navigateur.
- Disposer d'un **système d'authentification sécurisé** par email et mot de passe (mots de passe hachés et salés), avec une validation des formulaires côté frontend et côté backend.
- Supporter **plusieurs utilisateurs simultanément**, sans conflit ni corruption de données.
- Utiliser **HTTPS** pour toute connexion au backend.
- Fournir des pages **Politique de confidentialité** et **Conditions d'utilisation** accessibles depuis l'application.
- Gérer les secrets dans un fichier `.env` ignoré par Git, avec un `.env.example` fourni.
- Utiliser Git avec des **commits clairs et significatifs** de la part de tous les membres, reflétant une bonne répartition du travail.

### Fonctionnalités principales

| Fonctionnalité | Description |
|---|---|
| **Authentification** | Inscription et connexion par email et mot de passe via une modale (modes login / register). Formulaires validés côté frontend et côté backend. |
| **Session utilisateur** | Cookie de session `httpOnly` posé à la connexion. La session est accessible depuis toutes les pages. |
| **Profil utilisateur** | Page de profil avec upload d'avatar (png / jpeg / webp, 2 Mo max), aperçu de l'image et recadrage avant envoi. |
| **Système d'amis** | Liste d'amis de l'utilisateur, utilisée notamment pour les conversations privées et les défis. |
| **Chat en temps réel** | Chat global et messages privés par WebSocket. Une conversation par ami, triée par message le plus récent. Historique des messages chargé via le même WebSocket. |
| **Teambuilder** | Création et édition d'équipes de 6 Pokémon maximum. Les Pokémon restent toujours regroupés (pas de trou entre les emplacements). Brouillon local, sauvegardé en base uniquement au clic sur *Save*. |
| **Sélection d'équipe** | Sélecteur affichant les sprites de l'équipe courante, avec une liste déroulante pour en choisir une autre. |
| **Défis entre amis** | Modale pour défier un joueur précis avec l'une de ses équipes. |
| **Combats en temps réel** | Combats 1v1 par WebSocket (défis, actions des joueurs, chat récapitulatif, etc). |
| **Internationalisation** | Interface traduisible grâce à `react-i18next`. |
| **Politique de confidentialité** | Page dédiée, accessible depuis l'application. |
| **Conditions d'utilisation** | Page dédiée, accessible depuis l'application. |
| **Déploiement conteneurisé** | `docker compose` avec base MariaDB, backend, frontend et reverse proxy Nginx en HTTPS. |

### Modules choisis

Pour atteindre les 14 points requis et les 5 points bonus, nous avons retenu les modules suivants (détaillés dans la section *Modules*) : 
- Utilisez un framework à la fois pour le front-end et pour le back-end
- Mettre en œuvre des fonctionnalités en temps réel à l'aide de WebSockets ou d'une technologie similaire.
- Permettre aux utilisateurs d'interagir entre eux.
- Une API publique permettant d'interagir avec la base de données grâce à une clé API sécurisée, avec limitation du débit, une documentation et au moins 5 points de terminaison
- Utilisez un ORM pour la base de données
- Mettre en place une fonctionnalité de recherche avancée avec des filtres, un tri et une pagination
- Système de conception sur mesure comprenant des composants réutilisables, notamment une palette de couleurs adaptée, une typographie et des icônes
- Prise en charge de plusieurs langues (au moins 3 langues)
- Gestion et authentification standard des utilisateurs
- Statistiques de jeu et historique des matchs (nécessite un module de jeu)
- Mettre en place un jeu en ligne complet permettant aux utilisateurs de s'affronter entre eux
- Joueurs à distance — Permet à deux joueurs, chacun sur un ordinateur différent, de jouer à la même partie en temps réel.
- Backend sous forme de microservices
- Fonctionnalité pour créer, modifier et supprimer sa propre équipe de pokémon.

## Information de l'équipe

### Rruiz : Product Owner + Développeur

**Responsabilités de Product Owner :**
- Défini la vision du produit
- Prioriser les fonctionnalités essentielles
- Maintient du backlog
- Valider le travail terminé

**Responsabilités de Développeur :**
- Développement de la partie backend du site
- Mise en place des APIs, Websockets et de la connexion avec la base de donnée.
- Rédaction du README

### Alebaron : Project Manager / Scrum Master + Développeuse

**Responsabilités :**
- Organiser les réunions 
- Suivre l'avancement du projet et imposer des deadlines
- Gestion de la communication au sein du groupe

**Responsabilités de Développeur :**
- Développement de la partie frontend du site
- Connexion entre le frontend et le backend via API et websocket
- Rédaction du README et du Backlog
- Conception des maquettes du site

### Ancourti : Tech Lead / Architecte + Développeur

**Responsabilités :**
- Définir l'architecture technique
- Décision des stacks utilisées dans le projet
- Relecture des changements critiques

**Responsabilités de Développeur :**
- Mise en place du Docker et des dockerfile
- Vérification de la vulnérabilités des dépendences et de la cohérence des versions
- Mise à jour des technologies utilisées en temps réel

### Tcolson : Développeur

**Responsabilités :**
- Développement des Websockets dans le backend
- Développement du leaderboard du frontend
- Conception de la maquette de la page de combat

## Organisation du projet

### Organisation du travail

- **Répartition des tâches :** Découpage du projet grâce aux grandes catégories du projet et répartition des tâches à l'aide du backlog.
- **Réunions :** Mise en place de réunion au moment clés du projet.
- **Suivi de l'avancement :** Suivi de l'avancement quotidiennement à l'aide du backlog.
- **Gestion du code :** Utilisation de git avec une branche par personne. Mise en place d'une branche dev et main pour sécurisé le projet.

### Outils de gestion de projet

| Outil | Usage |
|---|---|
| Google Sheet | Backlog, suivi des tâches, gestion des modules |
| Github | Branches, Pull requests, Revues de code |
| Figma / Excalidraw | Maquettes |
| Looping | Schéma de Base de données |

### Canaux de communication

| Canal | Usage |
|---|---|
| Discord | Communication quotidienne, questions rapides, entraide |
| La vie la vrai | Réunions en groupe, travail et entraide P2P (surtout avec ancourti) |

## Ressources

### Outils de gestion de projet

- [Google drive](https://drive.google.com/)
- [Excalidraw](https://excalidraw.com/)
- [Github](https://github.com/alizealebaron/transcendence)

## Pile Technologique

### Frontend


### Backend

#### Technologies et frameworks
- <u>**Fastify 5**</u>: Framework qui permet de créer le serveur, mettre en place l'API, les routes, de mettre en place une rate limit sur cette même API, de créer les WebSockets et de gérer les cookies.
- <u>**Prisma 7**</u>: ORM (Object-Relational Mapping) permettant de relier le backend et la base de données.
- <u>**bcryptjs**</u>: Permet de hacher et de vérifier des mots de passe.

#### Choix techniques
- <u>**Langage**</u>: Utilisation de JavaScript pour avoir une expérience avec un nouveau langage jamais essayé avant.
- <u>**Frameworks**</u>: Choix de Prisma par rapport à d'autres ORM pour sa facilité d'utilisation, grâce à son fichier schema.prisma simple à comprendre. Choix de Fastify par rapport à d'autres frameworks pour sa rapidité et sa documentation plutôt complète.
- <u>**Architecture**</u>: Séparation par route logique et par fonctionnalités.

### Database

#### Technologies et frameworks
- <u>**MariaDB**</u> : SGBD relationnel utilisé pour stocker les données. Déployé dans un conteneur Docker dédié, avec persistance des données via le volume et initialisation par des scripts.
- <u>**phpMyAdmin**</u> : Interface web d'administration pour visualiser rapidement les tables et vérifier les données.

#### Choix techniques
- <u>**Modèle**</u>: Le projet manipule des tables liées. Un SGBD relationnel permet de structurer ces liens clairement et de garantir la cohérence des données.
- <u>**Bonne intégration avec le backend**</u> : le backend utilise Prisma comme ORM, avec l'adaptateur MariaDB. Ce choix simplifie la connexion à la base et rend les requêtes plus sûres.
- <u>**Administration pratique en développement**</u> : phpMyAdmin permet de voir le schéma et les données, ce qui est utile pour valider le comportement de l'API sans passer uniquement par des requêtes SQL manuelles.

#### Documentation

- [Documentation HTML/CSS](https://developer.mozilla.org/en-US/)
- [Documentation de React](https://react.dev/)
- [Documentation de Tailwind](https://tailwindcss.com/)
- [Documentation de Vite](https://vite.dev/guide/)
- [Documentation Tanstack](https://tanstack.com/query/latest)
- [Documentation de React Router](https://reactrouter.com/)
- [Documentation de Material UI](https://mui.com/material-ui/)
- [React Icons](https://react-icons.github.io/react-icons/)

#### Blog

- [The Definitive Guide to Make API Calls in React](https://medium.com/@wolfflucas/the-definitive-guide-to-make-api-calls-in-react-4c4da98f4d1c)
- [How to Set Cookie in ReactJS ?](https://www.geeksforgeeks.org/reactjs/how-to-set-cookie-in-reactjs/)
- [JWT Authentication and Authorization in React.](https://towardsdev.com/jwt-authentication-and-authorization-in-react-254066a738eb)
- [Authentifier avec des cookie sur React](https://grafikart.fr/tutoriels/react-auth-cookie-2151)
- [Secure Role-Based Access Control in React with HTTP-Only Cookies and Express](https://sragu2000.medium.com/secure-role-based-access-control-in-react-with-http-only-cookies-and-express-2c3e55660a57#c276)
- [Building a Real-time Chat Application with React and WebSocket](https://dev.to/amarondev/building-a-real-time-chat-application-with-react-and-websocket-3138)
- [The complete guide to WebSockets with React](https://ably.com/blog/websockets-react-tutorial)

#### Vidéo

- [Make a Search Bar with React (with API Calls)](https://www.youtube.com/watch?v=sWVgMcz8Q44)

#### Inspiration UI

- [Pokémon Showdown](https://play.pokemonshowdown.com/)
- [Holopocket](https://holopocket.fr/)
- [Champteams](https://champteams.gg/builder)
- [Pokelike](https://pokelike.xyz/)
- [Pokechill](https://play-pokechill.github.io/)
- [Pokedoku](https://pokedoku.com/)