<p align="center">
  <img src="https://github.com/alizealebaron/alizealebaron/blob/main/assets/trans.png" width="120"/>
</p>
<h3 align="center">
  <em>"Surprise !"</em>
</h3>

---

<div align="center">
  <p>
      <!-- <img src="https://img.shields.io/badge/score-125%20%2F%20100-success?style=for-the-badge" /> -->
      <img src="https://img.shields.io/github/languages/count/alizealebaron/transcendence?style=for-the-badge&logo=" />
      <img src="https://img.shields.io/github/languages/top/alizealebaron/transcendence?style=for-the-badge" />
      <img src="https://img.shields.io/github/last-commit/alizealebaron/transcendence?style=for-the-badge" />
  </p>
</div>

## ⚠️ Avant propos

- **Portfolio :** Ce répertoire se concentre sur un seul sujet. Vous pouvez retrouver tous mes projets sur mon [profil](https://github.com/alizealebaron).
- **Sujet :** Conformément aux règles de 42, vous ne trouverez pas le sujet de l'exercice dans ce répertoire.
- **État du projet:** Le code est exactement le même que lorsqu'il a été validé. Il ne sera pas mis à jour même s'il contient des erreurs.
- **Aide & Licence :** Ce répertoire est principalement là pour vous aider à faire votre propre code. Évitez de copier / coller sans comprendre le code.

## 🦆 Status

**Commencé le :** 28/09/2026

**Rendu le :** Non rendu.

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
- Fonctionnalité pour créer, modifier et supprimer sa propre équipe de pokémon.

## Instructions

### Dépendances et prérequis

Ce projet a été conçu pour tourner sur une machine Linux x86. Il a été testé sur Ubuntu 26.10 et Archlinux (en décembre 2026). Il pourrait fonctionner ou non sur d'autres systèmes d'exploitation non testés comme macOS, ou sur d'autres architectures CPU comme ARMv8.

Docker et Docker Compose doivent être installés sur une machine Linux. Ce projet n'a pas été testé avec Podman. Veuillez vous référer à la [documentation de Docker](https://docs.docker.com/engine/install/) ou à celle de votre distribution pour savoir comment installer Docker/Compose.

Le Makefile utilise `/bin/bash`, installé par défaut sur de nombreuses distributions Linux, pour exécuter un script `.sh`.

Par défaut, ce projet utilise (expose) les ports 80 et 443 de votre machine hôte, ce qui peut entrer en conflit avec un autre service déjà en cours d'exécution sur votre machine, comme un serveur web. Vous pouvez les modifier si nécessaire.

Vous avez besoin d'au moins 3 Go d'espace disque libre et de 1 Go de RAM pour faire tourner le projet confortablement en mode développement.

### Démarrage rapide - Installation et exécution

Vous devez impérativement utiliser le Makefile à la racine du projet lors du premier lancement. Dans le cas contraire, les certificats seront manquants et le frontend ne fonctionnera pas.

Le backend nécessite également un fichier `.env` valide pour démarrer. Un fichier `.env.example` est fourni comme modèle que vous pouvez modifier selon votre configuration. Le frontend n'a pas besoin d'un tel fichier, mais utilise des variables d'environnement définies dans le fichier `docker-compose.yml`.

Après le premier lancement, il reste recommandé d'utiliser le Makefile, mais vous pouvez utiliser les commandes Docker habituelles pour aller plus loin si besoin.

> Note : une installation classique devrait prendre environ 60 secondes, selon la vitesse de votre disque et votre connexion Internet.

En mode dev, vous pouvez modifier le code source du frontend et du backend sans avoir besoin de redémarrer les conteneurs, car le contenu du site se rafraîchira dynamiquement. Il pourra tout de même être nécessaire de redémarrer tout ou partie du projet si vous touchez à certains fichiers de configuration.

Démarrage rapide :
```
make run
```

Redémarrer :
```
make re
```

Réinitialiser :
```
make clean
```

Réinitialiser + vider la base de données :
```
make fclean
```

Régénérer le certificat auto-signé :
```
make certs
```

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

## Pile Technologique

### Frontend

#### Frameworks et technologies principales

| Technologie | Rôle |
|---|---|
| **React** | Framework frontend, construction de l'interface en composants |
| **Vite** | Outil de build et serveur de développement |
| **Tailwind CSS** | Framework CSS (styling utilitaire, responsive) |
| **React Router** | Routage côté client (`createBrowserRouter`) |

Pour notre projet ft_showdown, nous avons choisi **React** comme framework frontend. La première raison de ce choix est que React est l'un des frameworks web les plus utilisés dans le monde professionnel. Ce critère n'a toutefois pas été déterminant, car nous aurions tout aussi bien pu nous orienter vers Angular. La seconde raison est l'envie de découvrir un nouveau framework étant donné qu'une partie de l'équipe connaissait déjà Angular.

**Vite** est notre outil de build et de développement. Son serveur de développement démarre quasi instantanément et propose le rechargement à chaud, ce qui accélère beaucoup les itérations sur l'interface (chat, teambuilder, tableau des Pokémon). Sa configuration est légère et il s'intègre nativement avec React et Tailwind. Il produit aussi un build de production optimisé (minification, découpage du code). Enfin, c'est l'outil aujourd'hui recommandé pour démarrer un projet React, là où Create React App n'est plus maintenu. De plus, il y avait beaucoup de documentation pour mettre en place un frontend React + vite et tailwind ce qui correspondait aux autres choix de technologies déjà fait.

Pour le styling, nous avons retenu **Tailwind CSS**. Nous voulions prendre en main un framework CSS plus flexible que Bootstrap, qui impose des composants prédéfinis, alors que Tailwind permet de construire une identité visuelle propre directement dans les composants. Sa large adoption en entreprise a aussi pesé dans la balance.

Notre application étant une application monopage (SPA), nous utilisons **React Router** pour gérer la navigation côté client, sans rechargement de la page. Avec `createBrowserRouter`, toutes les routes sont déclarées au même endroit (`/`, `/privacypolice`, `/debug`, `/teambuilder/:teamId`...), ce qui rend la structure de l'application lisible d'un coup d'œil. Les paramètres d'URL, comme l'identifiant d'une équipe dans le teambuilder, sont gérés nativement. Une route générique (`*`) affiche une page d'erreur dédiée pour les URL inconnues. C'est enfin la solution de routage la plus répandue de l'écosystème React, bien documentée et compatible avec TanStack Query, notre librairies de liaison avec l'API.

#### Librairies

| Librairie | Rôle |
|---|---|
| **TanStack Query** | Gestion des appels API (cache, états de chargement et d'erreur, invalidation) |
| **TanStack Table** | Tableau triable et filtrable de la liste des Pokémon |
| **react-i18next** | Internationalisation de l'interface (`useTranslation`) |
| **MUI X Chat** (`@mui/x-chat`) | Composant de chat (liste de conversations, zone de messages), avec thème sombre via `ThemeProvider` |
| **WebSocket natif** | Chat en temps réel et combats, sur une connexion unique |

**TanStack Query** gère l'ensemble de nos appels à l'API. Nous avons d'abord comparé cette librairie à une couche `fetch` écrite à la main, puis nous avons choisi de l'adopter. Elle fournit nativement le cache, les états de chargement et d'erreur, ainsi que l'invalidation des données après une modification (par exemple après l'enregistrement d'une équipe). Nous aurions dû réimplémenter toute cette logique nous-mêmes avec `fetch` seul. Elle s'intègre aussi à notre architecture en couches : chaque requête est encapsulée dans un hook (`useGetMyTeam`, `useGetAllPokemon`, `useFriends`...), ce qui rend l'ajout d'un nouvel appel API simple et uniforme.

**TanStack Table** alimente le tableau des Pokémon et de leurs attaques, inspiré de celui de Showdown. Ce tableau doit pouvoir être trié sur de nombreuses colonnes (nom, types, talents, PV, Atq, Déf, Atq Spé, Déf Spé, Vit, BST) et filtré par type. Plutôt que de coder cette logique à la main, nous avons préféré une librairie dédiée, plus légère et plus maintenable. Elle ne gère que la logique du tableau (tri, filtres) et nous laisse libres du rendu, ce qui nous permet de le styliser entièrement avec Tailwind.

**react-i18next** assure l'internationalisation de l'interface. Elle permet de sortir tous les textes des composants vers des fichiers de traduction, accessibles via le hook `useTranslation`. Nous l'avons choisie parce qu'elle est la solution la plus répandue pour React, bien documentée, et qu'elle s'utilise simplement dans nos composants (par exemple dans la modale d'authentification).

**MUI X Chat** fournit le composant de chat (liste de conversations, zone de messages, saisie). Réaliser une interface de chat complète à la main aurait demandé beaucoup de temps pour un résultat moins abouti. En utilisant un composant prêt à l'emploi, nous avons pu concentrer nos efforts sur la logique métier : la communication par WebSocket, l'historique des messages et les conversations privées triées par message le plus récent.

**WebSocket natif** gère le temps réel de l'application. Nous utilisons une connexion unique, authentifiée par le cookie de session, pour le chat et les combats. Les échanges reposent sur des paquets typés (`MESSAGE`, `HISTORY`, `BATTLE_ACTION`...), ce qui garde le code centralisé et modulaire et permet d'ajouter les combats sans casser le chat existant. Nous avons utilisé l'API WebSocket du navigateur directement, sans librairie supplémentaire, car elle suffisait à nos besoins et nous donnait un contrôle total sur le format des paquets.

#### Architecture du frontend

Le code est organisé en couches, chacune avec une responsabilité unique, pour qu'ajouter une nouvelle requête reste simple :

```
src/
├── adapters/     # Transforment les réponses de l'API en objets utilisables par l'interface
├── services/     # Fonctions d'appel à l'API (une par endpoint)
├── hooks/        # Hooks React
├── components/
│   ├── atomes/       # Éléments de base (boutons, champs...)
│   ├── molecules/    # Assemblages simples (TeamName, SelectTeam...)
│   └── organisms/    # Blocs complexes (AuthModal, chat, tableau...)
└── view/         # Pages de l'application (HomeView, PrivacyView, ErrorView...)
```

Le flux d'une donnée suit toujours le même chemin :

`View / Component → Hook (TanStack Query) → Service (appel API) → Adapter (mise en forme) → Component`

Ajouter un nouvel appel API revient donc à écrire un service et un hook, sans toucher aux composants existants.

#### Approche de conception WEB

##### Mobile first

Nous avons conçu l'interface selon l'approche **mobile first** : chaque écran est d'abord pensé et construit pour un petit format (téléphone), puis enrichi progressivement pour les écrans plus larges. Ce choix répond directement à l'exigence du sujet d'un frontend « clair, responsive et accessible sur tous types d'appareils ». Partir du mobile nous oblige à hiérarchiser le contenu et à ne garder que l'essentiel dès le départ, ce qui est utile pour des écrans denses comme le teambuilder, le tableau des Pokémon ou le chat.

Tailwind CSS facilite cette démarche, car ses classes utilitaires s'appliquent par défaut à toutes les tailles d'écran, et les préfixes de breakpoints (`sm:`, `md:`, `lg:`) ne servent qu'à adapter la mise en page aux écrans plus grands.

##### Développement par molécules (Atomic Design)

Nos composants suivent la logique de l'**Atomic Design**, organisée en trois niveaux dans `src/components` :

- **Atomes** : les éléments de base indivisibles, sans logique métier (boutons, champs de saisie, icônes, ...).
- **Molécules** : des assemblages simples d'atomes qui forment une unité fonctionnelle (Par exemple `TeamName` ou `SelectTeam`).
- **Organismes** : des blocs complexes qui combinent plusieurs molécules et peuvent contenir de la logique (par exemple la modale d'authentification `AuthModal`, `Chat` ou `PokemonTable`).
- **Templates** : des pages presque complètes. Il ne reste souvent qu'à ajouter le header ou le footer.

Les pages (`src/view`) ne font ensuite qu'assembler les composants.

Cette organisation apporte plusieurs avantages concrets :

- **Réutilisation** : un même atome ou une même molécule sert dans plusieurs pages, ce qui garantit une interface cohérente.
- **Maintenance** : modifier l'apparence d'un bouton ou d'un champ se fait à un seul endroit.
- **Travail en équipe** : chacun peut développer un composant de manière isolée, sans entrer en conflit avec les autres sur la même page.
- **Lisibilité** : la place d'un composant dans l'arborescence indique immédiatement son niveau de complexité.

### Backend

#### Technologies et frameworks
- <u>**Fastify 5**</u>: Framework qui permet de créer le serveur, mettre en place l'API, les routes, de mettre en place une rate limit sur cette même API, de créer les WebSockets et de gérer les cookies.
- <u>**Prisma 7**</u>: ORM (Object-Relational Mapping) permettant de relier le backend et la base de données.
- <u>**bcryptjs**</u>: Permet de hacher et de vérifier des mots de passe.

#### Choix techniques
- <u>**Langage**</u>: Utilisation de JavaScript pour avoir une expérience avec un nouveau langage jamais essayé avant.
- <u>**Frameworks**</u>: Choix de Prisma par rapport à d'autres ORM pour sa facilité d'utilisation, grâce à son fichier schema.prisma simple à comprendre. Choix de Fastify par rapport à d'autres frameworks pour sa rapidité et sa documentation plutôt complète.
- <u>**Architecture**</u>: Séparation par route logique et par fonctionnalités.

### Base de données

#### Technologies et frameworks
- <u>**MariaDB**</u> : SGBD relationnel utilisé pour stocker les données. Déployé dans un conteneur Docker dédié, avec persistance des données via le volume et initialisation par des scripts.
- <u>**phpMyAdmin**</u> : Interface web d'administration pour visualiser rapidement les tables et vérifier les données.

#### Choix techniques
- <u>**Modèle**</u>: Le projet manipule des tables liées. Un SGBD relationnel permet de structurer ces liens clairement et de garantir la cohérence des données.
- <u>**Bonne intégration avec le backend**</u> : le backend utilise Prisma comme ORM, avec l'adaptateur MariaDB. Ce choix simplifie la connexion à la base et rend les requêtes plus sûres.
- <u>**Administration pratique en développement**</u> : phpMyAdmin permet de voir le schéma et les données, ce qui est utile pour valider le comportement de l'API sans passer uniquement par des requêtes SQL manuelles.

### Infrastructure, Réseau & Docker

#### Schéma de l'infrastructure réseau

![Simplified infrastructure network diagram](./documentation/Schéma%20Infra.drawio.svg)

Ce schéma a été réalisé avec [draw.io](https://draw.io).

#### Choix techniques

À l'exception de MariaDB, toutes les images Docker sont basées sur Alpine afin de réduire l'espace disque utilisé et le temps de build initial (moins de données à télécharger).

Nginx a été choisi comme reverse-proxy pour sa compatibilité native (« out of the box ») avec les WebSockets, utilisés par notre projet pour les fonctionnalités de chat. Il a également été retenu car c'était la solution la plus rapide et la plus simple à configurer pour nos besoins, grâce à une expérience préalable dans la configuration de reverse-proxies Nginx pour plusieurs services web.

Des bind mounts ont été utilisés pour la plupart des fichiers et dossiers afin d'améliorer notre workflow. Dans la majorité des cas, cela nous a permis de modifier les fichiers à la volée sans avoir à redémarrer les conteneurs.

Un volume pour `node_modules` a été ajouté afin de conserver le cache des dépendances NPM entre les builds et limiter les retéléchargements. Cela permettait des rebuilds plus rapides et évitait d'atteindre trop vite la limite de requêtes (rate-limit) de NPM sur l'adresse IP de 42.

## Schéma de la base de données

![Modèle conceptuel de données de la base](documentation/ModeleEA.jpg)

### Conception

Nous avons modélisé la base de données avec **Looping**, un outil de modélisation déjà familier à plusieurs membres du groupe. Il permet de construire un modèle conceptuel de données (MCD) puis de le transformer directement en script SQL de création de la base.

### Conventions de nommage

Les noms des tables et des attributs ont été pensés pour rester cohérents et sans ambiguïté :

- **Préfixe par table :** chaque attribut est préfixé par l'abréviation de sa table (`pkm_` pour `pokemon`, `atk_` pour `pokemon_attack`, `user_` pour `user_showdown`, etc.). Les clés primaires s'appellent donc `pkm_id`, `team_id` ou `atk_id` plutôt que plusieurs colonnes `id` identiques, ce qui évite les ambiguïtés dans les jointures et les requêtes.
- **Tables d'association :** elles sont toutes nommées `link_<table1>_<table2>` (par exemple `link_pkm_abi` ou `link_user_chat`), ce qui permet de savoir immédiatement quelles tables elles relient.

### Organisation du modèle

Le modèle se divise en trois grands ensembles.

**Données Pokémon (données de référence)**

| Table | Contenu |
|---|---|
| `pokemon` | Pokémon avec ses statistiques de base (PV, Atq, Déf, Atq Spé, Déf Spé, Vit), sa taille et son poids |
| `pokemon_type` | Types élémentaires |
| `pokemon_attack` | Attaques (catégorie, PP, précision, priorité, effets, etc.) |
| `pokemon_ability` | Talents |
| `pokemon_object` | Objets tenus |
| `pokemon_nature` | Natures (statistique augmentée et diminuée) |

**Équipes et utilisateurs**

| Table | Contenu |
|---|---|
| `user_showdown` | Joueurs : nom, email, mot de passe (haché), token de session, rôle, langue, avatar, victoires, défaites et classement ELO |
| `team` | Équipes d'un joueur (nom et indicateur de validité) |
| `pokemon_modification` | Pokémon personnalisé au sein d'une équipe : genre, EV, emplacement, talent, nature, objet et attaques choisis |

**Communication et combats**

| Table | Contenu |
|---|---|
| `chat_room` | Salons de discussion de type `GLOBAL`, `BATTLE` ou `DIRECT`, avec leur statut (`ACTIVE` ou `ARCHIVED`) |
| `messages` | Messages (contenu et date de création) |
| `battle` | Combats (identifiant et date) |

### Relations principales

| Relation | Cardinalités | Description |
|---|---|---|
| `link_pkm_type` | Pokémon (1,2) – Type (0,n) | Un Pokémon a un ou deux types |
| `link_pkm_abi` | Pokémon (1,3) – Talent (0,n) | Un Pokémon a de un à trois talents, dont un éventuellement caché (`is_hidden`) |
| `link_atk_pkm` | Pokémon (1,n) – Attaque (0,n) | Attaques que chaque Pokémon peut apprendre |
| `link_atk_type` | Attaque (1,1) – Type (0,n) | Chaque attaque a un type |
| `link_pkm_team` | Pokémon (0,n) – Modification (1,1) | Une personnalisation concerne un seul Pokémon |
| `link_mod_team` | Modification (1,1) – Équipe (0,6) | Une équipe contient au plus 6 Pokémon |
| `link_atk_mod` | Modification (0,4) – Attaque (0,n) | Jusqu'à 4 attaques par Pokémon, avec leur emplacement (`atk_slot`) |
| `link_mod_abi` | Modification (1,1) – Talent (0,n) | Talent choisi |
| `link_pkm_nat` | Modification (1,1) – Nature (0,n) | Nature choisie |
| `link_pkm_objet` | Modification (0,1) – Objet (0,n) | Objet tenu, facultatif |
| `link_team_user` | Équipe (1,1) – Utilisateur (0,n) | Une équipe appartient à un seul joueur |
| `link_user_friends` | Utilisateur (0,n) – Utilisateur (0,n) | Amitié entre joueurs, avec un statut (`statut`) |
| `link_user_msg` | Utilisateur (0,n) – Message (1,1) | Auteur d'un message |
| `link_chat_msg` | Message (1,1) – Salon (0,n) | Salon auquel appartient un message |
| `link_user_chat` | Utilisateur (0,n) – Salon (0,n) | Participants d'un salon |
| `link_user_bat` | Utilisateur (0,n) – Combat (1,2) | Joueurs participant à un combat |
| `link_bat_chat` | Combat (1,1) – Salon (0,n) | Salon de discussion associé à un combat |

### Choix de conception

- **Séparation données de référence / données joueur :** les tables Pokémon, attaques, talents, objets et natures décrivent le jeu et ne changent pas. `pokemon_modification` sert d'instance personnalisée d'un Pokémon dans une équipe, sans dupliquer les données de référence.
- **Un seul système de messagerie :** le chat global, les messages privés et le chat de combat reposent sur les mêmes tables (`chat_room` et `messages`), le type de salon les distinguant.
- **Amitiés :** la relation réflexive `link_user_friends` et son champ `statut` gèrent à la fois les demandes en attente et les amitiés acceptées.

## Liste des fonctionnalités

| Fonctionnalité | Description | Réalisé par |
|---|---|---|
| **Inscription et connexion** | Création de compte et connexion par email et mot de passe via une modale unique (modes *login* / *register*). Mots de passe hachés et salés côté backend. | alebaron, rruiz |
| **Validation des formulaires** | Contrôle des champs (nom, email, mot de passe) côté frontend avec retour visuel à l'utilisateur, doublé d'une validation côté backend. | rruiz |
| **Gestion de session** | Cookie de session `httpOnly` posé à la connexion et vérifié à chaque requête. L'utilisateur reste connecté et sa session est accessible depuis toutes les pages. | rruiz |
| **Pokédex** | Tableau de tous les Pokémon avec leurs statistiques. Il se trie sur le nom, les types, les talents, les PV, l'Atq, la Déf, l'Atq Spé, la Déf Spé, la Vit et le BST, et se filtre par type. | alebaron, rruiz |
| **Leaderboard** | Tableau des scores et du classement des jooueurs du site. | tcolson |
| **Teambuilder** | Création et édition d'équipes de 6 Pokémon maximum (talent, nature, objet, EV, 4 attaques par Pokémon). Le brouillon est local et n'est enregistré en base qu'au clic sur *Save*. | alebaron, rruiz |
| **Combat** | Possibilité de bagar entre deux personnes, soit par matchmaking, soit entre amis et sans influence sur le classement. | tcolson, alebaron, rruiz |
| **Gestion des équipes** | Liste des équipes du joueur, avec un sélecteur affichant les sprites de l'équipe courante et la possibilité d'en choisir une autre. | alebaron, rruiz |
| **Page d'accueil** | Point d'entrée de l'application, avec accès à l'authentification et aux différentes sections. | alebaron, rruiz |
| **Politique de confidentialité** | Page dédiée au contenu adapté au projet, accessible depuis l'application. | alebaron |
| **Conditions d'utilisation** | Page dédiée au contenu adapté au projet, accessible depuis l'application. | alebaron |
| **Page d'erreur** | Page affichée pour toute URL inconnue, avec un retour vers l'accueil. | alebaron |
| **Interface responsive** | Affichage adapté à tous les types d'écrans (mobile, tablette, ordinateur), selon une approche *mobile first*. | tcolson, alebaron |
| **Déploiement conteneurisé** | Lancement de toute l'application en une seule commande avec Docker Compose, en HTTPS derrière un reverse proxy Nginx. | ancourti |

## Modules

| Catégorie | nom du module | Justification | Point |
|-----------|---------------|---------------|-------|
| Web | Utilisez un framework pour le frontend et le backend. | React 19 + Vite côté client et Fastify 5 côté serveur. | 2 |
| Web | Implémentez des fonctionnalités en temps réel à l’aide de WebSockets ou d’une technologie similaire. | Une seule connexion authentifiée /api/chat dessert le chat et les combats via des paquets typés. | 2 |
| Web | Autoriser les utilisateurs à interagir avec d’autres utilisateurs. | Chat global, messages privés, profils publics/privés et système d'amis complet | 2 |
| Web | Une API publique permettant d’interagir avec la base de données, dotée d’une clé d’API sécurisée, d’un mécanisme de limitation du débit (rate limiting), d’une documentation et d’au moins 5 points de terminaison (endpoints). | Une API dédiée est exposée sous `/api/public` avec 10 endpoints couvrant GET, POST, PATCH et DELETE. Chaque requête exige le header `X-API-Key` : les clés sont définies dans `backend/.env` sous la forme `clé:user_id`, hachées en SHA-256 au démarrage puis comparées en temps constant, sans jamais être stockées en clair. Le hook `api_keys.js` rejette toute clé absente ou invalide avec un 401, et le rate limit global est keyé sur l'identifiant de la clé (100 requêtes/minute). Les endpoints sont documentés dans `backend/API.md` avec des exemples `curl`. Les routes historiques restent accessibles au frontend via son cookie `httpOnly` : aucune clé n'est donc exposée dans le navigateur. | 2 |
| Web | Utilisez un ORM pour la base de données. | Prisma 7 avec schema.prisma et l'adaptateur MariaDB. | 1 |
| Web | Implémentez la fonctionnalité de recherche avancée avec des filtres, le tri et la pagination. | TanStack Table v9 pilote le tableau du Pokédex : tri sur les colonnes avec indicateur de sens, filtre multi-types et recherche par nom avec debounce pour limiter les recalculs. La pagination découpe les résultats filtrés/triés en pages avec navigation précédent/suivant, et réinitialise la page lors d’un changement de recherche ou de filtre afin d’éviter les pages vides. | 1 |
| Web | Système de conception sur mesure avec des composants réutilisables, y compris un palette de couleurs, typographie et icônes (minimum : 10 composants réutilisables). | Plus de 70 composants organisés en atomes, molécules et organismes, avec des fichiers CSS par niveau, une palette et des polices dans tailwind.config.js et des icônes. | 1 |
| Accessibilité et Internationalisation | Prise charge de plusieurs langues (au moins 3 langues). | react-i18next avec détection du navigateur et 5 langues complètes. | 1 |
| Gestion des utilisateurs | Gestion et authentification standard des utilisateurs. | Inscription/connexion/déconnexion, mots de passe hachés et salés avec bcryptjs, validation côté client et serveur, session httpOnly non lisible par JavaScript. | 2 |
| Jeu et expérience utilisateur | Développez un jeu complet, accessible via le Web, dans lequel les utilisateurs peuvent s'affronter. | Moteur de combat Pokémon tour par tour côté serveur. | 2 |
| Jeu et expérience utilisateur | Joueurs à distance — Permet à deux joueurs, sur des ordinateurs distincts, de jouer à la même partie en temps réel. | Les deux clients passent par le WebSocket et l'état du combat reste côté serveur. | 2 |
| Bonus | Constructeur d'équipe | Module personnalisé : le combat est inutile sans équipe valide. Un set combine espèce, nature, talent, genre, 4 attaques, 6 IV/EV et objet, modélisé via team, pokemon_modification et les tables de liaison link_pkm_abi, link_atk_pkm, link_atk_mod avec clés composites interdisant doublons et emplacements vides. La légalité est vérifiée côté serveur (pokemon_validator.js, validate_draft.js), le brouillon reste local jusqu'à Save et les emplacements restent contigus. Il rend le jeu jouable et persiste les équipes ; il reste un module mineur car il se limite au CRUD + validation, sans nouveau moteur de jeu. | 1 |
| **Total** | | | **19** |

## Contributions individuelles

### Rruiz

#### Fonctionnalités implémentées:

- <u>Authentification</u>: Route d'inscription, de connexion, de déconnexion et gestion de session par cookie httpOnly et hachage des mots de passe.
- <u>Profil utilisateur</u>: Route pour consulter et modifier un profil, afficher un profil public et gestion de l’avatar.
- <u>API Pokémon / données</u>: Récupération de la liste des Pokémon, des détails d’un Pokémon, des objets et des natures.
- <u>Équipes</u>: Route de création, de suppression, de renommage, de liste et de récupération des équipes, d'ajout de Pokémon, de validation d’un brouillon.
- <u>Amis</u>: Route d'envoi, d'acceptation et de refus des demandes, de consultation de la liste d’amis et de suppression d’un ami.
- <u>Base de données / ORM</u>: Conception du schéma Prisma, des relations et des requêtes.
- <u>Temps réel</u>: Participation à la mise en place du WebSocket, du chat et des combats.

#### Difficultés rencontrées et solutions apportées

| Difficulté | Solution |
|------------|----------|
| Gérer les déconnexions/reconnexions en combat. | Mise en place d'un heartbeat, d'une reconnexion instantanée et d'un forfait. |
| Gérer les joueurs en combat de manière synchronisée. | Mise en place d'un état dans le combat et d'échange de paquets d'action et d'état avec le serveur. |

### Alebaron

#### Fonctionnalités implémentées:

- <u>Architecture front</u>: Mise en place de la structure des composants et du routage de l’application.
- <u>Authentification (UI)</u>: Réalisation de la modale de connexion/inscription et gestion de la session côté client.
- <u>Teambuilder</u>: Sélection des Pokémon, modifications des attaques, objets, talents et EV, sauvegarde du brouillon et affichage du Pokédex.
- <u>Chat / interactions</u>: Intégration de l’interface de chat, de l'interface de combat et de la communication temps réel côté client.
- <u>Profil / paramètres / amis</u>: Réalisation des pages de profil, de paramètres, de gestion d’avatar et de recherche d’utilisateurs.
- <u>Système de design / responsive</u>: Création de composants réutilisables et adaptation de l’interface aux différents formats possibles.
- <u>Internationalisation</u>: mise en place des traductions et du sélecteur de langue.

#### Difficultés rencontrées et solutions apportées

| Difficulté | Solution |
|------------|----------|
|  Implémenter les WebSockets et l’API de façon modulaire, sans perdre en lisibilité à mesure que le projet grandissait. | Structurer le code par responsabilité et standardiser les échanges WebSocket avec des paquets typés, afin de pouvoir étendre les fonctionnalités facilement. |

### Ancourti

#### Fonctionnalités implémentées:

- <u>Docker</u>: Mise en place des Dockerfiles, du fichier docker-compose.yml et de l’orchestration des services.
- <u>Reverse proxy / HTTPS</u>: Configuration de Nginx, gestion des certificats et de la communication entre le front et le back.
- <u>Base de données / déploiement</u>: Mise en place des services de base de données et d’administration, de la persistance et de l'application des scripts d'initialisation.
- <u>Maintenance technique</u>: Gestion des dépendances et des vulnérabilités.
- <u>Makefile</u>: Mise en place du Makefile et des règles de base pour faciliter le dérouler du projet.

#### Difficultés rencontrées et solutions apportées

| Difficulté | Solution |
|------------|----------|
| Faire fonctionner ensemble le frontend, le backend, la base de données et les WebSockets dans un environnement commun, avec un seul point d’entrée en HTTPS. | Mise en place d’une architecture conteneurisée avec Docker Compose et configuration d’un reverse proxy Nginx pour rediriger les requêtes vers le frontend ou l’API, gérer les certificats HTTPS et prendre en charge les connexions WebSocket. |


### Tcolson

#### Fonctionnalités implémentées:

- <u>WebSocket backend</u>: Gestion des paquets, des événements temps réel et de la création des salons de discussion.
- <u>Classement frontend</u>: Affichage du classement et du podium, avec intégration des données.
- <u>Interface de combat</u>: Maquette de la page de combat.

#### Difficultés rencontrées et solutions apportées

| Difficulté | Solution |
|------------|----------|
| Comprendre github pour un projet en groupe. | Apprentissage en essayant et en se battant contre github. |


## Ressources

### Outils de gestion de projet

- [Google drive](https://drive.google.com/)
- [Excalidraw](https://excalidraw.com/)
- [Github](https://github.com/alizealebaron/transcendence)

### Frontend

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

### Backend

#### Documentation

- [Reddit](https://www.reddit.com)
- [Prisma](https://www.prisma.io/docs/v7/getting-started)
- [What is an ORM](https://www.prisma.io/dataguide/types/relational/what-is-an-orm)
- [Fastify](fastify.dev)
- [Create an app with Fastify and Prisma](https://dev.to/micaelmi/setting-up-a-nodejs-api-90j)
- [Js documentation](https://www.w3schools.com/)

### Utilisation de l'IA

- Aide au débuggage du code
- Traduction des fichiers de langues du site
- Aide à la mise en place d'une architecture modulaire côté frontend
- Aide à la compréhension et l'utilisation des hooks de React
- Reformulation de phrases et traduction en anglais (README)
- Vérification de la cohérence du projet vis à vis du sujet
- Aide à la conception du moteur de combat
- Aide avec le fonctionnement et la mise en place des websockets
- Aide pour comprendre et mettre en place les API keys

### Crédits

#### Pokémon Showdown

Ft_showdown est directement inspiré de Pokémon Showdown, le simulateur de combats Pokémon en ligne créé par Guangcong Luo et maintenu par sa communauté de contributeurs. Le concept de jeu, l'interface et les mécaniques de combat s'inspirent de ce projet, et nous remercions ses auteurs pour leur travail et pour avoir ouvert leur code.
Pokémon Showdown est un projet indépendant sans lien avec Ft_showdown. Il n'est lui-même ni affilié à, ni approuvé par Nintendo ou The Pokémon Company.

#### PokéAPI

Les données Pokémon utilisées par le service (espèces, types, statistiques, talents, etc.) proviennent de PokéAPI, une API libre et gratuite créée par Paul Hallett et développée par une communauté de contributeurs. Nous les remercions pour ce travail de référence.
Les données fournies par PokéAPI restent la propriété de leurs propriétaires d'origine. PokéAPI n'est pas affilié à Ft_showdown.

#### Images utilisées

- Fond d'écran d'accueil Reshiram : \"Pokemon: Horizon – vtas\",
- Fond d'écran d'accueil Zoroark : \"TCG Hisuian Zoroark – Kouki Saito\",
- Fond d'écran d'accueil Gardevoir et Darkrai : \"Artiste inconnu\",
- Fond d'écran d'accueil Kyurem : \"Kyurem PDM – shusical\",
- Fond d'écran d'accueil N & Reshiram : \"N and Reshiram – yuunchan\",
- Fond d'écran d'accueil Gardevoir : \"Moonblast – bluekomadori\",
- Fond d'écran d'accueil Rayquaza : \"DELTA – Astero (あすてろ)\",
- Fond d'écran d'accueil Frigibax : \"Frigibax from Paradox Rift – satoma\",
- Photo de profil par défaut : \"Free pokemon profile pictures – sop (smallwhaledraws)\",
- Dresseuse Zinnia : \"Zinnia (Pokémon Showdown) – Gnomowladny\",
- Dresseur Adaman : \"Adaman (Pokémon Showdown) – Brumirage\"

### Disclaimer

Ce jeu est un fangame crée dans le cadre d'un projet scolaire. Pokémon appartient à Nintendo, Game Freak, Creatures et The Pokemon Compagny. Merci de supporter les oeuvres officielles.

---

**Dernière modification**: 17 décembre 2026\
**Contact :** alebaron@student.42lehavre.fr / rruiz@student.42lehavre.fr / ancourti@student.42lehavre.fr / tcolson@student.42lehavre.fr