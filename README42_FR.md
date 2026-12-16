*Ce projet a été réalisé dans le cadre du programme 42 par rruiz, tcolson, ancourti et alebaron.*

# Ft_transcendence : Reproduire à partir de zéro un simulateur de combat Pokémon

## Description

Ft_showdown est une application web conçue dans le cadre du projet final du tronc commun de l'école 42 (ft_transcendence). L'idée derrière ce proejt était pour nous de redévelopper un site de simulation de combat pokémon en prenant comme objectif le site réalisé par Guangcong Luo et maintenu au fil des années par la communauté : **Pokémon Showdown**.

Ft_transcendence est un projet 42 au sujet plutôt libre. Les grandes lignes directrices de ce projet nous demande de réaliser un projet WEB possédant :
- Un Frontend, backend et une base de données
- Un framework CSS (Tailwind, Bootstrap, ...)
- Un site responsive, utilisable sur tous types d'appareils.
- Une solution de conteneurisation (Docker, ...)
- Des messages de commits claire et une bonne organisation de groupe.

Le site web ensuite développé doit ensuite au moins fonctionner sur la **dernière version de Chrome stable**. Il doit pouvoir proposer un moyen de se connecter au utilisateur à l'aide d'un mail et d'un mot de passe validé par le frontend et le backend.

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

## Instructions (ancourti's guide)

### Network infrastructure diagram

![Simplified infrastructure network diagram](./documentation/Schéma%20Infra.drawio.svg)

### Dependencies and requirements

This project was made to run on an x86 Linux machine. It was tested on Ubuntu 26.10 and Archlinux (as of December 2026). It may or may not run on other untested OSes such as MacOS and other CPU architectures such as ARMv8.

You must have Docker and Docker Compose installed on a Linux machine. This project was not tested on Podman. Please refer to the [Docker documentation](https://docs.docker.com/engine/install/), or your distribution's documentation for help on how to install Docker/Compose.

The Makefile uses `/bin/bash`, which comes by default with many Linux distributions, to run a `.sh` script.

This project uses (exposes) ports 80 and 443 of your host machine by default, which may conflict with another service already running on your machine, such as a webserver. You may adjust them if needed.

You need at least 3GB of free disk space and 1GB of RAM to confortably run the project in development mode.

### Quick start - Install and run

You must use the Makefile at the root of the project when running the project for the first time. Failure to do so will result in missing certificates and a non-working frontend. After the first start, it is still recommended to use the Makefile, but you may use typical Docker commands to do more if needed.

> Note : a typical install should take around 60 seconds, depending on your disk speed and Internet connection.

When running in dev mode, you may edit the frontend's and backend's source code without any need to restart the containers, as the contents of the website will refresh dynamically. You may still need to restart the project or parts of it when touching some configuration files.

Quick start :

```
make run
```

Restart :

```
make re
```

Reset :
```
make clean
```

Reset + clear database :
```
make fclean
```

Regenerate self signed certificate :
```
make certs
```