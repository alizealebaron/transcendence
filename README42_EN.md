*This project has been created as part of the 42 curriculum by rruiz, tcolson, ancourti and alebaron.*

# Ft_transcendence: Rebuilding a Pokémon Battle Simulator from Scratch

## Description

**Ft_Showdown** is a web application developed as the final project of the 42 school common core (ft_transcendence). The project consisted of recreating a Pokémon battle simulation website, inspired by **Pokémon Showdown**, the tool designed by Guangcong Luo and since improved by its community.
 
### Subject constraints

The application must meet the following requirements:

- Be a web application made up of a **frontend**, a **backend** and a **database** with a clear schema and well-defined relationships.
- Use a **CSS framework or styling solution** (Tailwind CSS, Bootstrap, etc.).
- Provide a **clear, responsive and accessible** frontend on all kinds of devices.
- Be deployable with a **containerization solution** (Docker, Podman, etc.) using **a single command**.
- Be compatible with the **latest stable version of Google Chrome**, with no errors or warnings in the browser console.
- Have a **secure authentication system** based on email and password (hashed and salted passwords), with form validation on both the frontend and the backend.
- Support **multiple simultaneous users**, without conflicts or data corruption.
- Use **HTTPS** for every connection to the backend.
- Provide **Privacy Policy** and **Terms of Service** pages accessible from the application.
- Manage secrets in a `.env` file ignored by Git, with a `.env.example` provided.
- Use Git with **clear and meaningful commits** from all members, reflecting a fair distribution of the work.

### Main features

| Feature | Description |
|---|---|
| **Authentication** | Sign-up and login by email and password through a modal (login / register modes). Forms validated on both the frontend and the backend. |
| **User session** | `httpOnly` session cookie set at login. The session is accessible from all pages. |
| **User profile** | Profile page with avatar upload (png / jpeg / webp, 2 MB max), image preview and cropping before upload. |
| **Friends system** | The user's friend list, used in particular for private conversations and challenges. |
| **Real-time chat** | Global chat and private messages over WebSocket. One conversation per friend, sorted by most recent message. Message history loaded through the same WebSocket. |
| **Teambuilder** | Creation and editing of teams of up to 6 Pokémon. Pokémon always stay grouped together (no gaps between slots). Local draft, saved to the database only when clicking *Save*. |
| **Team selection** | Selector displaying the sprites of the current team, with a dropdown list to choose another one. |
| **Challenges between friends** | Modal to challenge a specific player with one of their teams. |
| **Real-time battles** | 1v1 battles over WebSocket (challenges, player actions, summary chat, etc.). |
| **Internationalization** | Interface translatable thanks to `react-i18next`. |
| **Privacy Policy** | Dedicated page, accessible from the application. |
| **Terms of Service** | Dedicated page, accessible from the application. |
| **Containerized deployment** | `docker compose` with a MariaDB database, backend, frontend and an Nginx reverse proxy over HTTPS. |

### Chosen modules

To reach the 14 required points and the 5 bonus points, we selected the following modules (detailed in the *Modules* section): 
- Use a framework for both the frontend and the backend
- Implement real-time features using WebSockets or similar technology.
- Allow users to interact with other users.
- A public API to interact with the database with a secured API key, rate limiting, documentation, and at least 5 endpoints
- Use an ORM for the database
- Implement advanced search functionality with filters, sorting, and pagination
- Custom-made design system with reusable components, including a proper color palette, typography, and icons
- Support for multiple languages (at least 3 languages)
- Standard user management and authentication
- Game statistics and match history (requires a game module)
- Implement a complete web-based game where users can play against each other
- Remote players — Enable two players, each on a different computer, to play the same game in real time.
- Feature to create, edit and delete one's own Pokémon team.

## Instructions

### Dependencies and requirements

This project was made to run on an x86 Linux machine. It was tested on Ubuntu 26.10 and Archlinux (as of December 2026). It may or may not run on other untested OSes such as MacOS and other CPU architectures such as ARMv8.

You must have Docker and Docker Compose installed on a Linux machine. This project was not tested on Podman. Please refer to the [Docker documentation](https://docs.docker.com/engine/install/), or your distribution's documentation for help on how to install Docker/Compose.

The Makefile uses `/bin/bash`, which comes by default with many Linux distributions, to run a `.sh` script.

This project uses (exposes) ports 80 and 443 of your host machine by default, which may conflict with another service already running on your machine, such as a webserver. You may adjust them if needed.

You need at least 3GB of free disk space and 1GB of RAM to confortably run the project in development mode.

### Quick start - Install and run

You must use the Makefile at the root of the project when running the project for the first time. Failure to do so will result in missing certificates and a non-working frontend. 

The backend also needs a valid `.env` file to start. A `.env.example` file is given as a template that you may edit to suit your configuration. The frontend does not need such a file but uses environment variables set inside the `docker-compose.yml` file.

After the first start, it is still recommended to use the Makefile, but you may use typical Docker commands to do more if needed.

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

## Team information

### Rruiz: Product Owner + Developer

**Product Owner responsibilities:**
- Defined the product vision
- Prioritize the essential features
- Maintains the backlog
- Validate completed work

**Developer responsibilities:**
- Development of the backend part of the site
- Setting up the APIs, WebSockets and the connection with the database.
- Writing the README

### Alebaron: Project Manager / Scrum Master + Developer

**Responsibilities:**
- Organize meetings 
- Track the progress of the project and enforce deadlines
- Manage communication within the group

**Developer responsibilities:**
- Development of the frontend part of the site
- Connection between the frontend and the backend via API and websocket
- Writing the README and the Backlog
- Design of the site mockups

### Ancourti: Tech Lead / Architect + Developer

**Responsibilities:**
- Define the technical architecture
- Decide on the stacks used in the project
- Review critical changes

**Developer responsibilities:**
- Setting up Docker and the Dockerfiles
- Checking dependencies for vulnerabilities and version consistency
- Keeping the technologies used up to date in real time

### Tcolson: Developer

**Responsibilities:**
- Development of the WebSockets in the backend
- Development of the frontend leaderboard
- Design of the battle page mockup

## Project Management

### Work organization

- **Task distribution:** The project was split along its main categories and tasks were distributed using the backlog.
- **Meetings:** Meetings held at key moments of the project.
- **Progress tracking:** Daily progress tracking using the backlog.
- **Code management:** Use of git with one branch per person. A dev branch and a main branch were set up to secure the project.

### Project management tools

| Tool | Usage |
|---|---|
| Google Sheet | Backlog, task tracking, module management |
| Github | Branches, Pull requests, Code reviews |
| Figma / Excalidraw | Mockups |
| Looping | Database schema |

### Communication channels

| Channel | Usage |
|---|---|
| Discord | Daily communication, quick questions, mutual help |
| Real life | Group meetings, P2P work and mutual help (especially with ancourti) |

## Technical Stack

### Frontend

#### Main frameworks and technologies

| Technology | Role |
|---|---|
| **React** | Frontend framework, building the interface out of components |
| **Vite** | Build tool and development server |
| **Tailwind CSS** | CSS framework (utility-first styling, responsive) |
| **React Router** | Client-side routing (`createBrowserRouter`) |

For our ft_showdown project, we chose **React** as the frontend framework. The first reason for this choice is that React is one of the most widely used web frameworks in the professional world. However, this criterion was not decisive, as we could just as well have gone with Angular. The second reason is the desire to discover a new framework, given that part of the team already knew Angular.

**Vite** is our build and development tool. Its development server starts almost instantly and offers hot reloading, which greatly speeds up iterations on the interface (chat, teambuilder, Pokémon table). Its configuration is lightweight and it integrates natively with React and Tailwind. It also produces an optimized production build (minification, code splitting). Finally, it is the tool now recommended to start a React project, whereas Create React App is no longer maintained. In addition, there was a lot of documentation on setting up a React + Vite and Tailwind frontend, which matched the other technology choices already made.

For styling, we chose **Tailwind CSS**. We wanted to get to grips with a CSS framework more flexible than Bootstrap, which imposes predefined components, whereas Tailwind lets you build a unique visual identity directly within the components. Its wide adoption in industry also tipped the balance.

Since our application is a single-page application (SPA), we use **React Router** to handle client-side navigation, without reloading the page. With `createBrowserRouter`, all the routes are declared in one place (`/`, `/privacypolice`, `/debug`, `/teambuilder/:teamId`...), which makes the structure of the application readable at a glance. URL parameters, such as a team's identifier in the teambuilder, are handled natively. A catch-all route (`*`) displays a dedicated error page for unknown URLs. Finally, it is the most widespread routing solution in the React ecosystem, well documented and compatible with TanStack Query, our library for connecting to the API.

#### Libraries

| Library | Role |
|---|---|
| **TanStack Query** | API call management (cache, loading and error states, invalidation) |
| **TanStack Table** | Sortable and filterable table of the Pokémon list |
| **react-i18next** | Interface internationalization (`useTranslation`) |
| **MUI X Chat** (`@mui/x-chat`) | Chat component (conversation list, message area), with a dark theme via `ThemeProvider` |
| **Native WebSocket** | Real-time chat and battles, over a single connection |

**TanStack Query** handles all of our API calls. We first compared this library with a hand-written `fetch` layer, then chose to adopt it. It natively provides caching, loading and error states, as well as data invalidation after a modification (for example after saving a team). We would have had to reimplement all this logic ourselves with `fetch` alone. It also fits into our layered architecture: each request is encapsulated in a hook (`useGetMyTeam`, `useGetAllPokemon`, `useFriends`...), which makes adding a new API call simple and uniform.

**TanStack Table** powers the table of Pokémon and their moves, inspired by the one on Showdown. This table must be sortable on many columns (name, types, abilities, HP, Atk, Def, Sp. Atk, Sp. Def, Spe, BST) and filterable by type. Rather than coding this logic by hand, we preferred a dedicated library, lighter and more maintainable. It only handles the table logic (sorting, filters) and leaves us free to handle the rendering, which allows us to style it entirely with Tailwind.

**react-i18next** handles the internationalization of the interface. It makes it possible to move all the texts out of the components into translation files, accessible via the `useTranslation` hook. We chose it because it is the most widespread solution for React, well documented, and simple to use in our components (for example in the authentication modal).

**MUI X Chat** provides the chat component (conversation list, message area, input). Building a complete chat interface by hand would have taken a lot of time for a less polished result. By using a ready-made component, we were able to concentrate our efforts on the business logic: WebSocket communication, message history and private conversations sorted by most recent message.

**Native WebSocket** handles the real-time side of the application. We use a single connection, authenticated by the session cookie, for the chat and the battles. Exchanges rely on typed packets (`MESSAGE`, `HISTORY`, `BATTLE_ACTION`...), which keeps the code centralized and modular and made it possible to add battles without breaking the existing chat. We used the browser's WebSocket API directly, without any additional library, because it was sufficient for our needs and gave us full control over the packet format.

#### Frontend architecture

The code is organized in layers, each with a single responsibility, so that adding a new request remains simple:

```
src/
├── adapters/     # Transform API responses into objects usable by the interface
├── services/     # API call functions (one per endpoint)
├── hooks/        # React hooks
├── components/
│   ├── atomes/       # Basic elements (buttons, fields...)
│   ├── molecules/    # Simple assemblies (TeamName, SelectTeam...)
│   └── organisms/    # Complex blocks (AuthModal, chat, table...)
└── view/         # Application pages (HomeView, PrivacyView, ErrorView...)
```

The flow of data always follows the same path:

`View / Component → Hook (TanStack Query) → Service (API call) → Adapter (formatting) → Component`

Adding a new API call therefore comes down to writing a service and a hook, without touching the existing components.

#### WEB design approach

##### Mobile first

We designed the interface following the **mobile first** approach: each screen is first thought out and built for a small format (phone), then progressively enhanced for larger screens. This choice directly answers the subject's requirement of a frontend that is "clear, responsive and accessible on all kinds of devices". Starting from mobile forces us to prioritize the content and keep only the essentials from the start, which is useful for dense screens such as the teambuilder, the Pokémon table or the chat.

Tailwind CSS makes this approach easier, because its utility classes apply by default to all screen sizes, and the breakpoint prefixes (`sm:`, `md:`, `lg:`) are only used to adapt the layout to larger screens.

##### Development by molecules (Atomic Design)

Our components follow the **Atomic Design** logic, organized in three levels in `src/components`:

- **Atoms**: the basic, indivisible elements, without business logic (buttons, input fields, icons, ...).
- **Molecules**: simple assemblies of atoms that form a functional unit (For example `TeamName` or `SelectTeam`).
- **Organisms**: complex blocks that combine several molecules and may contain logic (for example the authentication modal `AuthModal`, `Chat` or `PokemonTable`).
- **Templates**: almost complete pages. Often, only the header or the footer remains to be added.

The pages (`src/view`) then simply assemble the components.

This organization brings several concrete advantages:

- **Reuse**: the same atom or molecule is used across several pages, which guarantees a consistent interface.
- **Maintenance**: changing the appearance of a button or a field is done in a single place.
- **Teamwork**: everyone can develop a component in isolation, without conflicting with others on the same page.
- **Readability**: the place of a component in the tree immediately indicates its level of complexity.

### Backend

#### Technologies and frameworks
- <u>**Fastify 5**</u>: Framework used to create the server, set up the API and the routes, set up a rate limit on that same API, create the WebSockets and manage cookies.
- <u>**Prisma 7**</u>: ORM (Object-Relational Mapping) used to connect the backend and the database.
- <u>**bcryptjs**</u>: Used to hash and verify passwords.

#### Technical choices
- <u>**Language**</u>: Use of JavaScript to gain experience with a new language never tried before.
- <u>**Frameworks**</u>: Prisma was chosen over other ORMs for its ease of use, thanks to its schema.prisma file that is simple to understand. Fastify was chosen over other frameworks for its speed and its rather complete documentation.
- <u>**Architecture**</u>: Separation by logical route and by feature.

### Database

#### Technologies and frameworks
- <u>**MariaDB**</u>: Relational DBMS used to store the data. Deployed in a dedicated Docker container, with data persistence via a volume and initialization through scripts.
- <u>**phpMyAdmin**</u>: Web administration interface to quickly view the tables and check the data.

#### Technical choices
- <u>**Model**</u>: The project handles linked tables. A relational DBMS makes it possible to structure these links clearly and to guarantee data consistency.
- <u>**Good integration with the backend**</u>: the backend uses Prisma as its ORM, with the MariaDB adapter. This choice simplifies the connection to the database and makes queries safer.
- <u>**Convenient administration during development**</u>: phpMyAdmin makes it possible to see the schema and the data, which is useful to validate the behavior of the API without relying solely on manual SQL queries.

### Infrastructure, Network & Docker

#### Network infrastructure diagram

![Simplified infrastructure network diagram](./documentation/Schéma%20Infra.drawio.svg)

This diagram was made using [draw.io](https://draw.io).

#### Technical choices

Except for MariaDB, all Docker images are based on Alpine to reduce disk usage and initial build time (less data to download).

Nginx was chosen as our reverse-proxy because of its "out of the box" compatibility with Websockets, used by our project for chat features. It was also choosen because it was the quickest and easiest to configure for our needs, due to prior work experience configuring Nginx reverse-proxies for multiple web-services.

Bind mounts were used for most files/folders to improve our workflow. In most cases, this allowed us to change files on the fly without restarting containers.

A volume for `node_modules` was added to keep NPM dependency cache across builds to limit redownloads. This meant faster rebuilds and also ensured that we would not hit a NPM rate-limit too fast on 42's IP address.

## Database schema

![Conceptual data model of the database](documentation/ModeleEA.jpg)

### Design

We modeled the database with **Looping**, a modeling tool already familiar to several members of the group. It makes it possible to build a conceptual data model (CDM) and then transform it directly into an SQL script that creates the database.

### Naming conventions

The names of tables and attributes were designed to remain consistent and unambiguous:

- **Prefix per table:** each attribute is prefixed with the abbreviation of its table (`pkm_` for `pokemon`, `atk_` for `pokemon_attack`, `user_` for `user_showdown`, etc.). Primary keys are therefore called `pkm_id`, `team_id` or `atk_id` rather than several identical `id` columns, which avoids ambiguity in joins and queries.
- **Association tables:** they are all named `link_<table1>_<table2>` (for example `link_pkm_abi` or `link_user_chat`), which makes it immediately clear which tables they link.

### Model organization

The model is divided into three main sets.

**Pokémon data (reference data)**

| Table | Content |
|---|---|
| `pokemon` | Pokémon with their base stats (HP, Atk, Def, Sp. Atk, Sp. Def, Spe), height and weight |
| `pokemon_type` | Elemental types |
| `pokemon_attack` | Moves (category, PP, accuracy, priority, effects, etc.) |
| `pokemon_ability` | Abilities |
| `pokemon_object` | Held items |
| `pokemon_nature` | Natures (increased and decreased stat) |

**Teams and users**

| Table | Content |
|---|---|
| `user_showdown` | Players: name, email, password (hashed), session token, role, language, avatar, wins, losses and ELO ranking |
| `team` | A player's teams (name and validity flag) |
| `pokemon_modification` | Customized Pokémon within a team: gender, EVs, slot, chosen ability, nature, item and moves |

**Communication and battles**

| Table | Content |
|---|---|
| `chat_room` | Chat rooms of type `GLOBAL`, `BATTLE` or `DIRECT`, with their status (`ACTIVE` or `ARCHIVED`) |
| `messages` | Messages (content and creation date) |
| `battle` | Battles (identifier and date) |

### Main relationships

| Relationship | Cardinalities | Description |
|---|---|---|
| `link_pkm_type` | Pokémon (1,2) – Type (0,n) | A Pokémon has one or two types |
| `link_pkm_abi` | Pokémon (1,3) – Ability (0,n) | A Pokémon has one to three abilities, one of which may be hidden (`is_hidden`) |
| `link_atk_pkm` | Pokémon (1,n) – Move (0,n) | Moves that each Pokémon can learn |
| `link_atk_type` | Move (1,1) – Type (0,n) | Each move has a type |
| `link_pkm_team` | Pokémon (0,n) – Modification (1,1) | A customization concerns a single Pokémon |
| `link_mod_team` | Modification (1,1) – Team (0,6) | A team contains at most 6 Pokémon |
| `link_atk_mod` | Modification (0,4) – Move (0,n) | Up to 4 moves per Pokémon, with their slot (`atk_slot`) |
| `link_mod_abi` | Modification (1,1) – Ability (0,n) | Chosen ability |
| `link_pkm_nat` | Modification (1,1) – Nature (0,n) | Chosen nature |
| `link_pkm_objet` | Modification (0,1) – Item (0,n) | Held item, optional |
| `link_team_user` | Team (1,1) – User (0,n) | A team belongs to a single player |
| `link_user_friends` | User (0,n) – User (0,n) | Friendship between players, with a status (`statut`) |
| `link_user_msg` | User (0,n) – Message (1,1) | Author of a message |
| `link_chat_msg` | Message (1,1) – Room (0,n) | Room to which a message belongs |
| `link_user_chat` | User (0,n) – Room (0,n) | Participants of a room |
| `link_user_bat` | User (0,n) – Battle (1,2) | Players taking part in a battle |
| `link_bat_chat` | Battle (1,1) – Room (0,n) | Chat room associated with a battle |

### Design choices

- **Separation of reference data / player data:** the Pokémon, moves, abilities, items and natures tables describe the game and do not change. `pokemon_modification` serves as a customized instance of a Pokémon within a team, without duplicating the reference data.
- **A single messaging system:** the global chat, private messages and battle chat rely on the same tables (`chat_room` and `messages`), with the room type distinguishing them.
- **Friendships:** the reflexive relationship `link_user_friends` and its `statut` field handle both pending requests and accepted friendships.

## Features List

| Feature | Description | Done by |
|---|---|---|
| **Sign-up and login** | Account creation and login by email and password through a single modal (*login* / *register* modes). Passwords hashed and salted on the backend. | alebaron, rruiz |
| **Form validation** | Field checks (name, email, password) on the frontend with visual feedback to the user, backed by validation on the backend. | rruiz |
| **Session management** | `httpOnly` session cookie set at login and checked on every request. The user stays logged in and their session is accessible from all pages. | rruiz |
| **Pokédex** | Table of all Pokémon with their stats. It can be sorted on name, types, abilities, HP, Atk, Def, Sp. Atk, Sp. Def, Spe and BST, and filtered by type. | alebaron, rruiz |
| **Leaderboard** | Table of the scores and ranking of the site's players. | tcolson |
| **Teambuilder** | Creation and editing of teams of up to 6 Pokémon (ability, nature, item, EVs, 4 moves per Pokémon). The draft is local and is saved to the database only when clicking *Save*. | alebaron, rruiz |
| **Battle** | Ability to fight between two people, either through matchmaking or between friends and without any influence on the ranking. | tcolson, alebaron, rruiz |
| **Team management** | List of the player's teams, with a selector displaying the sprites of the current team and the ability to choose another one. | alebaron, rruiz |
| **Home page** | Entry point of the application, with access to authentication and the different sections. | alebaron, rruiz |
| **Privacy Policy** | Dedicated page with content adapted to the project, accessible from the application. | alebaron |
| **Terms of Service** | Dedicated page with content adapted to the project, accessible from the application. | alebaron |
| **Error page** | Page displayed for any unknown URL, with a link back to the home page. | alebaron |
| **Responsive interface** | Display adapted to all types of screens (mobile, tablet, computer), following a *mobile first* approach. | tcolson, alebaron |
| **Containerized deployment** | Launching the whole application with a single command using Docker Compose, over HTTPS behind an Nginx reverse proxy. | ancourti |

## Modules

| Category | Module name | Justification | Points |
|-----------|---------------|---------------|-------|
| Web | Use a framework for both the frontend and the backend. | React 19 + Vite on the client side and Fastify 5 on the server side. | 2 |
| Web | Implement real-time features using WebSockets or similar technology. | A single authenticated /api/chat connection serves the chat and the battles via typed packets. | 2 |
| Web | Allow users to interact with other users. | Global chat, private messages, public/private profiles and a complete friends system | 2 |
| Web | A public API to interact with the database with a secured API key, rate limiting, documentation, and at least 5 endpoints. | A dedicated API is exposed under `/api/public` with 10 endpoints covering GET, POST, PATCH and DELETE. Every request requires the `X-API-Key` header: the keys are defined in `backend/.env` in the form `key:user_id`, hashed with SHA-256 at startup then compared in constant time, and never stored in plain text. The `api_keys.js` hook rejects any missing or invalid key with a 401, and the global rate limit is keyed on the key's identifier (100 requests/minute). The endpoints are documented in `backend/API.md` with `curl` examples. The legacy routes remain accessible to the frontend via its `httpOnly` cookie: no key is therefore exposed in the browser. | 2 |
| Web | Use an ORM for the database. | Prisma 7 with schema.prisma and the MariaDB adapter. | 1 |
| Web | Implement advanced search functionality with filters, sorting, and pagination. | TanStack Table v9 drives the Pokédex table: sorting on columns with a direction indicator, multi-type filter and name search with debounce to limit recalculations. Pagination splits the filtered/sorted results into pages with previous/next navigation, and resets the page when the search or filter changes in order to avoid empty pages. | 1 |
| Web | Custom-made design system with reusable components, including a proper color palette, typography, and icons (minimum: 10 reusable components). | More than 70 components organized into atoms, molecules and organisms, with CSS files per level, a palette and fonts in tailwind.config.js and icons. | 1 |
| Accessibility and Internationalization | Support for multiple languages (at least 3 languages). | react-i18next with browser detection and 5 complete languages. | 1 |
| User management | Standard user management and authentication. | Sign-up/login/logout, passwords hashed and salted with bcryptjs, client-side and server-side validation, httpOnly session not readable by JavaScript. | 2 |
| Gaming and user experience | Implement a complete web-based game where users can play against each other. | Turn-based Pokémon battle engine on the server side. | 2 |
| Gaming and user experience | Remote players — Enable two players on separate computers to play the same game in real time. | Both clients go through the WebSocket and the battle state stays on the server side. | 2 |
| Bonus | Team builder | Custom module: battling is pointless without a valid team. A set combines species, nature, ability, gender, 4 moves, 6 IVs/EVs and item, modeled through team, pokemon_modification and the link tables link_pkm_abi, link_atk_pkm, link_atk_mod with composite keys forbidding duplicates and empty slots. Legality is checked on the server side (pokemon_validator.js, validate_draft.js), the draft stays local until Save and the slots remain contiguous. It makes the game playable and persists the teams; it remains a minor module because it is limited to CRUD + validation, without a new game engine. | 1 |
| **Total** | | | **19** |

## Individual contributions

### Rruiz

#### Implemented features:

- <u>Authentication</u>: Sign-up, login and logout routes, session management via httpOnly cookie and password hashing.
- <u>User profile</u>: Routes to view and edit a profile, display a public profile and manage the avatar.
- <u>Pokémon API / data</u>: Retrieval of the list of Pokémon, the details of a Pokémon, items and natures.
- <u>Teams</u>: Routes for creating, deleting, renaming, listing and retrieving teams, adding Pokémon, validating a draft.
- <u>Friends</u>: Routes for sending, accepting and declining requests, viewing the friend list and removing a friend.
- <u>Database / ORM</u>: Design of the Prisma schema, the relationships and the queries.
- <u>Real time</u>: Participation in setting up the WebSocket, the chat and the battles.

#### Difficulties encountered and solutions provided

| Difficulty | Solution |
|------------|----------|
| Handling disconnections/reconnections during battles. | Implementation of a heartbeat, instant reconnection and a forfeit. |
| Handling players in battle in a synchronized way. | Implementation of a battle state and exchange of action and state packets with the server. |

### Alebaron

#### Implemented features:

- <u>Front architecture</u>: Setting up the component structure and the routing of the application.
- <u>Authentication (UI)</u>: Building the login/sign-up modal and handling the session on the client side.
- <u>Teambuilder</u>: Pokémon selection, editing of moves, items, abilities and EVs, saving the draft and displaying the Pokédex.
- <u>Chat / interactions</u>: Integration of the chat interface, the battle interface and real-time communication on the client side.
- <u>Profile / settings / friends</u>: Building the profile and settings pages, avatar management and user search.
- <u>Design system / responsive</u>: Creation of reusable components and adaptation of the interface to the different possible formats.
- <u>Internationalization</u>: setting up the translations and the language selector.

#### Difficulties encountered and solutions provided

| Difficulty | Solution |
|------------|----------|
|  Implementing the WebSockets and the API in a modular way, without losing readability as the project grew. | Structure the code by responsibility and standardize WebSocket exchanges with typed packets, in order to be able to extend the features easily. |

### Ancourti

#### Implemented features:

- <u>Docker</u>: Setting up the Dockerfiles, the docker-compose.yml file and the orchestration of the services.
- <u>Reverse proxy / HTTPS</u>: Nginx configuration, certificate management and communication between the front and the back.
- <u>Database / deployment</u>: Setting up the database and administration services, persistence and the application of initialization scripts.
- <u>Technical maintenance</u>: Management of dependencies and vulnerabilities.
- <u>Makefile</u>: Setting up the Makefile and the basic rules to make the running of the project easier.

#### Difficulties encountered and solutions provided

| Difficulty | Solution |
|------------|----------|
| Getting the frontend, the backend, the database and the WebSockets to work together in a shared environment, with a single HTTPS entry point. | Setting up a containerized architecture with Docker Compose and configuring an Nginx reverse proxy to route requests to the frontend or the API, manage HTTPS certificates and support WebSocket connections. |


### Tcolson

#### Implemented features:

- <u>WebSocket backend</u>: Handling of packets, real-time events and the creation of chat rooms.
- <u>Frontend leaderboard</u>: Display of the ranking and the podium, with data integration.
- <u>Battle interface</u>: Mockup of the battle page.

#### Difficulties encountered and solutions provided

| Difficulty | Solution |
|------------|----------|
| Understanding github for a group project. | Learning by trying and by fighting against github. |


## Resources

### Project management tools

- [Google drive](https://drive.google.com/)
- [Excalidraw](https://excalidraw.com/)
- [Github](https://github.com/alizealebaron/transcendence)

### Frontend

#### Documentation

- [HTML/CSS documentation](https://developer.mozilla.org/en-US/)
- [React documentation](https://react.dev/)
- [Tailwind documentation](https://tailwindcss.com/)
- [Vite documentation](https://vite.dev/guide/)
- [Tanstack documentation](https://tanstack.com/query/latest)
- [React Router documentation](https://reactrouter.com/)
- [Material UI documentation](https://mui.com/material-ui/)
- [React Icons](https://react-icons.github.io/react-icons/)

#### Blog

- [The Definitive Guide to Make API Calls in React](https://medium.com/@wolfflucas/the-definitive-guide-to-make-api-calls-in-react-4c4da98f4d1c)
- [How to Set Cookie in ReactJS ?](https://www.geeksforgeeks.org/reactjs/how-to-set-cookie-in-reactjs/)
- [JWT Authentication and Authorization in React.](https://towardsdev.com/jwt-authentication-and-authorization-in-react-254066a738eb)
- [Authenticating with cookies on React](https://grafikart.fr/tutoriels/react-auth-cookie-2151)
- [Secure Role-Based Access Control in React with HTTP-Only Cookies and Express](https://sragu2000.medium.com/secure-role-based-access-control-in-react-with-http-only-cookies-and-express-2c3e55660a57#c276)
- [Building a Real-time Chat Application with React and WebSocket](https://dev.to/amarondev/building-a-real-time-chat-application-with-react-and-websocket-3138)
- [The complete guide to WebSockets with React](https://ably.com/blog/websockets-react-tutorial)

#### Video

- [Make a Search Bar with React (with API Calls)](https://www.youtube.com/watch?v=sWVgMcz8Q44)

#### UI inspiration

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

### Use of AI

- Help with debugging code
- Translation of the site's language files
- Help setting up a modular architecture on the frontend
- Help understanding and using React hooks
- Rewording of sentences and translation into English (README)
- Checking the consistency of the project against the subject
- Help designing the battle engine
- Help with how websockets work and how to set them up
- Help understanding and setting up API keys

### Credits

#### Pokémon Showdown

Ft_showdown is directly inspired by Pokémon Showdown, the online Pokémon battle simulator created by Guangcong Luo and maintained by its community of contributors. The game concept, the interface and the battle mechanics are inspired by this project, and we thank its authors for their work and for opening up their code.
Pokémon Showdown is an independent project with no connection to Ft_showdown. It is itself neither affiliated with, nor endorsed by Nintendo or The Pokémon Company.

#### PokéAPI

The Pokémon data used by the service (species, types, stats, abilities, etc.) comes from PokéAPI, a free and open API created by Paul Hallett and developed by a community of contributors. We thank them for this reference work.
The data provided by PokéAPI remains the property of its original owners. PokéAPI is not affiliated with Ft_showdown.

#### Images used

- Reshiram home wallpaper: \"Pokemon: Horizon – vtas\",
- Zoroark home wallpaper: \"TCG Hisuian Zoroark – Kouki Saito\",
- Gardevoir and Darkrai home wallpaper: \"Unknown artist\",
- Kyurem home wallpaper: \"Kyurem PDM – shusical\",
- N & Reshiram home wallpaper: \"N and Reshiram – yuunchan\",
- Gardevoir home wallpaper: \"Moonblast – bluekomadori\",
- Rayquaza home wallpaper: \"DELTA – Astero (あすてろ)\",
- Frigibax home wallpaper: \"Frigibax from Paradox Rift – satoma\",
- Default profile picture: \"Free pokemon profile pictures – sop (smallwhaledraws)\",
- Trainer Zinnia: \"Zinnia (Pokémon Showdown) – Gnomowladny\",
- Trainer Adaman: \"Adaman (Pokémon Showdown) – Brumirage\"

### Disclaimer

This game is a fangame created as part of a school project. Pokémon belongs to Nintendo, Game Freak, Creatures and The Pokemon Company. Please support the official works.
