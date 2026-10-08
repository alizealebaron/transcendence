commande curl pour tester les routes et infos pratique.

Certaines routes sont protégées et il faut le header "-H Authorization: Bearer <token>" avec le token obtenu lors du login.


# HEALTH
```curl -X GET http://localhost:3001/api/health```


# REGISTER
```curl -X POST http://localhost:3001/api/register -H "Content-Type: application/json" -d '{"name": "test", "email": "test@t.fr", "password": "Test1234", "language": "FRENCH", "avatar": "test.png"}'```

<u>Champs obligatoires</u>: name, email, password et avatar. \
Le language est **optionnel** (FRENCH, ENGLISH, GERMAN, SPANISH), ENGLISH par défaut. \
Le password est soumis a des regles: min 8 caractères, 1 minuscule, 1 majuscule et 1 chiffre. \


# LOGIN
```curl -X POST http://localhost:3001/api/login -H "Content-Type: application/json" -d '{"name":"test","password":"Test1234"}'```
La commande renvoie un token à utiliser dans le header **Authorization** pour certaines futures commandes.


# LOGOUT
```curl -X POST http://localhost:3001/api/logout -H "Content-Type: application/json" -H "Authorization: Bearer <token>"```

# PROFILE

### Son propre profil
```curl -X GET http://localhost:3001/api/profile -H "Content-Type: application/json" -H "Authorization: Bearer <token>"```

### Profil d'un autre joueur
```curl -X GET http://localhost:3001/api/profile/1 -H "Content-Type: application/json" -H "Authorization: Bearer <token>"```
