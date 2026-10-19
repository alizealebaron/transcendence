commande curl pour tester les routes et infos pratique.

Certaines routes sont protégées et il faut le header "-H Authorization: Bearer <token>" avec le token obtenu lors du login.


# HEALTH
```
curl -k -w "\n" -X GET https://ft_showdown.42.localhost/api/health
```


# REGISTER
```
curl -k -w "\n" -X POST https://ft_showdown.42.localhost/api/register -H "Content-Type: application/json" -d '{"name": "test", "email": "test@t.fr", "password": "Test1234", "language": "FRENCH", "avatar": "test.png"}'
```

<u>Champs obligatoires</u>: name, email, password et avatar. \
Le language est **optionnel** (FRENCH, ENGLISH, GERMAN, SPANISH), ENGLISH par défaut. \
Le password est soumis a des regles: min 8 caractères, 1 minuscule, 1 majuscule et 1 chiffre. \


# LOGIN
```
curl -k -w "\n" -X POST https://ft_showdown.42.localhost/api/login -H "Content-Type: application/json" -d '{"name": "test", "password": "Test1234"}'
```
La commande renvoie un token à utiliser dans le header **Authorization** pour certaines futures commandes.


# LOGOUT
```
curl -k -w "\n" -X POST https://ft_showdown.42.localhost/api/logout -H "Authorization: Bearer <token>"
```

# PROFILE

### GET

#### Son propre profil
```
curl -k -w "\n" -X GET https://ft_showdown.42.localhost/api/profile -H "Content-Type: application/json" -H "Authorization: Bearer <token>"
```

#### Profil d'un autre joueur
```
curl -k -w "\n" -X GET https://ft_showdown.42.localhost/api/profile/<id profile> -H "Content-Type: application/json" -H "Authorization: Bearer <token>"
```

### PATCH

#### Modifier son nom
```
curl -k -w "\n" -X PATCH https://ft_showdown.42.localhost/api/profile -H "Content-Type: application/json" -H "Authorization: Bearer <token>" -d '{"name": "test3"}'
```

#### Modifier son email
```
curl -k -w "\n" -X PATCH https://ft_showdown.42.localhost/api/profile -H "Content-Type: application/json" -H "Authorization: Bearer <token>" -d '{"password": "Test12345"}'
```

#### Modifier son password
```
curl -k -w "\n" -X PATCH https://ft_showdown.42.localhost/api/profile -H "Content-Type: application/json" -H "Authorization: Bearer <token>" -d '{"email": "testSuperBien@t.fr"}'
```

### PUT
```
curl -k -w "\n" -X PATCH https://ft_showdown.42.localhost/api/profile -H "Content-Type: application/json" -H "Authorization: Bearer <token>" -d '{"<champ à changer>": "<nouvelle valeur>"}'
```

# DEMANDE D'AMI

### SENT
```
curl -k -w "\n" -X POST https://ft_showdown.42.localhost/api/friends/requests/sent/<id> -H "Authorization: Bearer <token>"
```

### LIST
```
curl -k -w "\n" -X GET https://ft_showdown.42.localhost/api/friends/requests/list -H "Authorization: Bearer <token>"
```

### ACCEPT
```
```

### DELETE
```
```