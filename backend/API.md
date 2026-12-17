# Public API

Base URL : `https://ft_showdown.42.localhost/api/public`

Every request must send the header `X-API-Key: <key>`. Keys are defined in
the backend `.env` as `key:userId` (hashed with SHA-256 at startup).
Rate limit: 100 requests / minute / API key.

| Method | Endpoint | Description | Example |
|--------|----------|-------------|-------|
| GET | `/health` | Server status | curl -k -H 'X-API-Key: dev_key_123' https://ft_showdown.42.localhost/api/public/health  |
| GET | `/pokemon/list` | All Pokémon with types and abilities | curl -k -H 'X-API-Key: dev_key_123' https://ft_showdown.42.localhost/api/public/pokemon/list |
| GET | `/pokemon/get/:id` | One Pokémon | curl -k -H 'X-API-Key: dev_key_123' https://ft_showdown.42.localhost/api/public/pokemon/get/3 |
| GET | `/object/list` | Held items | curl -k -H 'X-API-Key: dev_key_123' https://ft_showdown.42.localhost/api/public/object/list |
| GET | `/nature/list` | Natures | curl -k -H 'X-API-Key: dev_key_123' https://ft_showdown.42.localhost/api/public/nature/list |
| GET | `/user/list` | Users and rankings | curl -k -H 'X-API-Key: dev_key_123' https://ft_showdown.42.localhost/api/public/user/list |
| GET | `/user/get/public/:idOrName` | Public profile | curl -k -H 'X-API-Key: dev_key_123' https://ft_showdown.42.localhost/api/public/user/get/public/1 OR curl -k -H 'X-API-Key: dev_key_123' https://ft_showdown.42.localhost/api/public/user/get/public/test |
| POST | `/teams/create` | Create a team | curl -k -X POST https://ft_showdown.42.localhost/api/public/teams/create -H 'X-API-Key: dev_key_123' -H 'Content-Type: application/json' -d '{"team_name":"My team"}' |
| PATCH | `/teams/rename/:id` | Rename a team | curl -k -X PATCH https://ft_showdown.42.localhost/api/public/teams/rename/1 -H 'X-API-Key: dev_key_123' -H 'Content-Type: application/json' -d '{"team_name":"New name"}' |
| PUT | `/teams/:id` | Replace a whole team | curl -k -X PUT https://ft_showdown.42.localhost/api/public/teams/1 -H 'X-API-Key: dev_key_123' -H 'Content-Type: application/json' -d '{"team_name":"New team","pokemons":[{"pkm_id":3,"gender":"MALE","nat_id":1,"abi_id":65,"obj_id":1,"evs":{"pv":2,"atk":0,"def":0,"spatk":32,"spdef":0,"spd":32},"attacks":[14]}]}' |
| DELETE | `/teams/delete/:id` | Delete a team | curl -k -X DELETE https://ft_showdown.42.localhost/api/public/teams/delete/2 -H 'X-API-Key: dev_key_123' |