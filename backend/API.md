# Public API

Base URL : `https://ft_showdown.42.localhost/api/public`

Every request must send the header `X-API-Key: <key>`. Keys are defined in
the backend `.env` as `key:userId` (hashed with SHA-256 at startup).
Rate limit: 100 requests / minute / API key.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Server status |
| GET | `/pokemon/list` | All Pokémon with types and abilities |
| GET | `/pokemon/get/:id` | One Pokémon |
| GET | `/object/list` | Held items |
| GET | `/nature/list` | Natures |
| GET | `/user/list` | Users and rankings |
| GET | `/user/get/public/:idOrName` | Public profile |
| POST | `/teams/create` | Create a team (`{"team_name":"..."}`) |
| PATCH | `/teams/rename/:id` | Rename a team |
| DELETE | `/teams/delete/:id` | Delete a team |

Example:

curl -k -H 'X-API-Key: dev_key_123' https://ft_showdown.42.localhost/api/public/pokemon/list