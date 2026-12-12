commande curl pour tester les routes et infos pratique.

Certaines routes sont protégées : l'authentification se fait avec le cookie `session_token` obtenu lors du login (pas de header `Authorization`). Avec curl, utiliser `-b cookie.txt`.


# HEALTH
```
curl -k -w "\n" -X GET https://ft_showdown.42.localhost/api/health
```


# REGISTER
```
curl -k -w "\n" -X POST https://ft_showdown.42.localhost/api/user/create -H "Content-Type: application/json" -d '{"name": "test", "email": "test@t.fr", "password": "Test1234", "language": "FRENCH"}'
```

<u>Champs obligatoires</u>: name, email, password et avatar. \
Le language est **optionnel** (FRENCH, ENGLISH, GERMAN, SPANISH), ENGLISH par défaut. \
Le password est soumis a des regles: min 8 caractères, 1 minuscule, 1 majuscule et 1 chiffre.


# LOGIN
```
curl -k -c cookie.txt -w "\n" -X POST https://ft_showdown.42.localhost/api/user/login -H "Content-Type: application/json" -d '{"name": "test", "password": "Test1234"}'
```
Le flag -c permet de sauvegarder les cookie reçu dans le fichier cookie.txt.


# LOGOUT
```
curl -k -b cookie.txt -c cookie.txt -w "\n" -X POST https://ft_showdown.42.localhost/api/user/logout
```
Le flag -b permet d'envoyer le cookie sauvegarder dans cookie.txt sans le modifier.


# DELETE
```
curl -k -b cookie.txt -w "\n" -X DELETE https://ft_showdown.42.localhost/api/user/delete -H "Content-Type: application/json" -d '{"user_password": "Test1234"}'
```

# PROFILE

### GET

#### Son propre profil
```
curl -k -b cookie.txt -w "\n" -X GET https://ft_showdown.42.localhost/api/user/get
```

#### Profil d'un autre joueur
```
curl -k -b cookie.txt -w "\n" -X GET https://ft_showdown.42.localhost/api/user/get/<id/username>
```

Le paramètre accepte un **id** (7) ou un **username** (test). \
Un username numérique reste un username : "007" cherche le nom "007", pas l'id 7. \

#### GET tous les users
```
curl -k -c cookie.txt -w "\n" -X GET https://ft_showdown.42.localhost/api/user/list
```

#### GET tous les users
```
curl -k -c cookie.txt -w "\n" -X GET https://ft_showdown.42.localhost/api/user/list
```

#### Modifier son avatar
```
curl -k -b cookie.txt -w "\n" -X POST https://ft_showdown.42.localhost/api/user/avatar -F "avatar=@<image>"
```

### PUT
```
curl -k -b cookie.txt -w "\n" -X PUT https://ft_showdown.42.localhost/api/user/put -H "Content-Type: application/json" -d '{"<champ à changer>": "<nouvelle valeur>"}'
```

# DEMANDE D'AMI

### SENT
```
curl -k -b cookie.txt -w "\n" -X POST https://ft_showdown.42.localhost/api/friends/requests/create/<id>
```

### LIST
```
curl -k -b cookie.txt -w "\n" -X GET https://ft_showdown.42.localhost/api/friends/requests/list
```

### ACCEPT
```
curl -k -b cookie.txt -w "\n" -X POST https://ft_showdown.42.localhost/api/friends/requests/accept/<id>
```

### DECLINE
```
curl -k -b cookie.txt -w "\n" -X POST https://ft_showdown.42.localhost/api/friends/requests/decline/<id>
```

# AMI

### LIST
```
curl -k -b cookie.txt -w "\n" -X GET https://ft_showdown.42.localhost/api/friends/list
```

### DELETE AMITIÉ
```
curl -k -b cookie.txt -w "\n" -X DELETE https://ft_showdown.42.localhost/api/friends/delete/<id>
```

# WEBSOCKET
```
npx wscat -c wss://ft_showdown.42.localhost/api/chat -H "Cookie: session_token=<token cookie>" --no-check
    ou
npx wscat -c wss://ft_showdown.42.localhost/api/chat -H "Cookie: session_token=$(awk '/session_token/{print $7}' <endroit ou est stocké le cookie>)" --no-check

```

# TEAMS

### CREATE
```
curl -k -b cookie.txt -w "\n" -X POST https://ft_showdown.42.localhost/api/teams/create -H "Content-Type: application/json" -d '{"team_name": <nom de l'ekip>}'
```

### DELETE
```
curl -k -b cookie.txt -w "\n" -X DELETE https://ft_showdown.42.localhost/api/teams/delete/<id de l'ekip>
```

### LIST EKIP
```
curl -k -b cookie.txt -w "\n" -X GET https://ft_showdown.42.localhost/api/teams/list
```

### GET
```
curl -k -b cookie.txt -w "\n" -X GET https://ft_showdown.42.localhost/api/teams/get/<id de l'ekip>
```

### RENAME
```
curl -k -b cookie.txt -w "\n" -X PATCH https://ft_showdown.42.localhost/api/teams/rename/<id de l'ekip> -H "Content-Type: application/json" -d '{"team_name": <nom de l'ekip>}'
```

# POKEMONS

### GET
```
curl -k -b cookie.txt -w "\n" -X GET https://ft_showdown.42.localhost/api/pokemon/get/<id du pokemon>
```

```
curl -k -b cookie.txt -w "\n" -X POST https://ft_showdown.42.localhost/api/teams/pokemons/add/<id> -H "Content-Type: application/json" -d '{"team_name": <nom de l'ekip>}'
```


# CHALLENGE

### SEND
```
{"type":"CHALLENGE_SEND","to":<playerId>,"teamId":<teamId>}
```

### CANCEL DEMANDE
```
{"type":"CHALLENGE_CANCEL","challengeId":"<challengeId>"}
```

### DECLINE
```
{"type":"CHALLENGE_DECLINE","challengeId":"<challengeId>"}
```

### ACCEPT
```
{"type":"CHALLENGE_ACCEPT","challengeId":"<challengeId>","teamId":<teamId>}
```

# BATTLE

### ATTACK
```
{"type":"BATTLE_ACTION","actionType":"move","slot":<atk_slot>}
```

### SWITCH
```
{"type":"BATTLE_ACTION","actionType":"switch","toIndex":<pkm_slot>}
```

### BATTLE_STATE
```
{"type":"BATTLE_STATE"}
```

### FORFEIT
```
{"type":"BATTLE_FORFEIT"}`
```

# MATCHMAKING

### QUEUE
```
{ "type": "MATCHMAKING_JOIN", "teamId": <teamId> }
```

### LEAVE QUEUE
```
{ "type": "MATCHMAKING_LEAVE" }
```

# PACKETS envoyés par le serveur

#### Envoyer un challenge à quelqu'un.
```
{
    "type": "CHALLENGE_SENT",
    "challengeId": "<UUID du défi>",
    "toUserId": <id de la personne challengée.>,
    "expiresAt": <temps avant expiration en ms>
}
```

#### Quand on reçoie un challenge d'un random.
```
{
    "type": "CHALLENGE_RECEIVED",
    "challengeId": "<UUID du défi>",
    "from": {
        "userId": <ID du challenger>,
        "username": "Nom du challenger"
    },
    "expiresAt": <temps avant expiration en ms>
}
```

#### Même structure pour un challenge accepté, décliné, cancel et expiré,
```
{
    "type": "CHALLENGE_ACCEPTED",
    "challengeId": "<UUID du défi>",
    "fromUserId": <ID du challenger>,
    "toUserId": <id de la personne challengée.>,
    "reason": "..."
}
```
<i>
Valeurs possibles de reason : accepted, declined, cancelled, expired, disconnected, in_battle, challenger_team_invalid
</i>

#### C'est l'heure du du-du-du-du-du-duel!
(Attention)
(trop de champs flemme de tout remplir)
```
{
    "type": "BATTLE_START",
    "view": {
        "batId": "<UUID du combat>",
        "turn": <int du tour>,
        "phase": <"waiting_actions", "forced_switch" ou "finished">,
        "deadline": <deadline avant la fin du tour en ms>,
        "winner": <ID du vainqueur, null tant que le combat est pas fini>,
        "you": {
            "userId": <id du joueur>,
            "team": [
                {
                    "id": <id de l'objet modification>,
                    "pkmId": <id du pkm>,
                    "name": <nom du pkm>,
                    "slot": <slot occupé dans la team>,
                    "types": ["poison", "grass"],
                    "stats": {
                        "atk": 102,
                        "def": 103,
                        "spatk": 120,
                        "spdef": 120,
                        "speed": 100
                        },
                    "maxHp": <max hp>,
                    "hp": <hp actuel>,
                    "percentHp": <% hp>,
                    "status": <string du status (pas encore implemeté) ou null>,
                    "isFainted": <true si le pkm est ko sinon false>,
                    "moves": [
                        {
                            "slot": 1,
                            "id": 14,
                            "name": "swords-dance",
                            "type": "normal",
                            "power": null,
                            "category": "status",
                            "accuracy": null,
                            "priority": 0,
                            "pp": 20,
                            "maxPp": 20
                        }
                    ],
                    "ability": <string ou null>,
                    "item": <string ou null>,
                    "gender": <genre du pkm ou null>
                }
            ],
        "activeIndex": <Index du Pokémon actif dans la team>,
        "mustSwitch": <true si tu dois remplacer ton Pokémon KO>,
        "action": <Action déjà soumise pour le tour ou null>
        // { "actionType": "move", "slot": <slot de atk> } ou { "actionType": "switch", "toIndex": <slot> } ou null
        },
    "opponent": {
        "userId": 2,
        "activeIndex": 0,
        "team": [
            {
                "name": "venusaur",
                "types": ["poison", "grass"],
                "percentHp": 100,
                "status": null,
                "isFainted": false
            },
            {
                "name": "charizard",
                "isFainted": false,
                "percentHp": 100
            }
        ],
        "hasPlayed": false
        }
    }
}
```

#### L'etat du combat de la vue du joueur. Envoyé quand il le demande le gourmand.
```
{
    "type": "BATTLE_STATE",
    "view": { }
}
```

#### En gros c'est le tour qui vient de se passer.
```
{
    "type": "BATTLE_UPDATE",
    "view": { },
    "events": [],
    "finished": false
}
```

### Les events

#### Attaque qui touche — vue de la cible
La cible voit les PV exacts et les dégâts exacts.
```
{
    "turn": 1,
    "type": "move",
    "userId": 1,
    "attacker": "venusaur",
    "target": "charizard",
    "targetUserId": 2,
    "move": "fire-punch",
    "outcome": "damage",
    "amount": 23,
    "hpBefore": 153,
    "hpAfter": 130,
    "maxHp": 153,
    "effectiveness": 1,
    "isCrit": false
}
```

#### Attaque qui touche — vue de l’attaquant
L’attaquant ne voit pas les PV exacts de l’adversaire, seulement des pourcentages.
```
{
    "turn": 1,
    "type": "move",
    "userId": 1,
    "attacker": "venusaur",
    "target": "charizard",
    "targetUserId": 2,
    "move": "fire-punch",
    "outcome": "damage",
    "effectiveness": 1,
    "isCrit": false,
    "percentAfter": 85,
    "amountPercent": 15
}
```

#### Attaque ratée
```
{
    "turn": 1,
    "type": "move",
    "userId": 1,
    "attacker": "venusaur",
    "target": "charizard",
    "targetUserId": 2,
    "move": "sleep-powder",
    "miss": true
}
```

#### Changement de Pokémon
```
{
    "turn": 1,
    "type": "switch",
    "userId": 1,
    "fromIndex": 0,
    "toIndex": 2,
    "outgoing": "venusaur",
    "incoming": "blastoise"
}
```

#### Pokémon KO
```
{
    "turn": 1,
    "type": "faint",
    "userId": 2,
    "pokemon": "charizard"
}
```

#### Attaque ignorée car ko
```
{
    "turn": 1,
    "type": "skipped",
    "userId": 2,
    "attacker": "charizard",
    "reason": "fainted"
}
```

#### Victoire
```
{
    "turn": 12,
    "type": "win",
    "winner": 1,
    "reason": "ko"
}
```
<i>Valeurs de reason :ko, forfeit, disconnected</i>

#### Match nul
```
{
    "turn": 12,
    "type": "draw",
    "isDraw": true
}
```
<i>Un match nul envoie BATTLE_UPDATE avec finished: true, mais aucune écriture en base.</i>

#### Quand l'oppo se deconnecte.
```
{
    "type": "BATTLE_OPPONENT_DISCONNECTED",
    "battleId": "<UUID du combat>",
    "userId": <ID du joueur déconnecté>,
    "deadline": <limite de temps pour revenir>
}
```

#### Quand l'oppo se re-connecte.
```
{
    "type": "BATTLE_OPPONENT_RECONNECTED",
    "battleId": "<UUID du combat>",
    "userId": <ID du joueur re-connecté>
}
```

#### Quand il y a une erreur wtf.
```
{
    "type": "ERROR",
    "code": <code erreur>,
    "status": "Battle is finished."
}
```
exemple code:
- 400 : attaque invalide, slot invalide, plus de PP, switch invalide
- 403 : joueur pas dans le combat
- 404 : combat introuvable
- 409 : action déjà envoyée, combat terminé, mauvaise phase
- 500 : erreur inattendue

#### Quand on queue
```
{
    "type": "MATCHMAKING_QUEUED",
    "teamId": <teamId>,
    "joinedAt": <moment ou le joueur a rejoins la queue en ms>
}
```

#### Quand on leave la queue
```
{
    "type": "MATCHMAKING_LEFT",
    "reason": "<la raison de quitte (ici left)>" }
```