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
Le password est soumis a des regles: min 8 caractères, 1 minuscule, 1 majuscule et 1 chiffre. \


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


# CHALLENGE WS

{"type":"CHALLENGE_SEND","to":<playerId>,"teamId":<teamId>}
{"type":"CHALLENGE_CANCEL","challengeId":"<challengeId>"}
{"type":"CHALLENGE_DECLINE","challengeId":"<challengeId>"}
{"type":"CHALLENGE_ACCEPT","challengeId":"<challengeId>","teamId":<teamId>}
{"type":"BATTLE_FORFEIT"}`