# ************************************************************************* #
#                                                                           #
#                                                      :::      ::::::::    #
#  creation_insertion.py                             :+:      :+:    :+:    #
#                                                  +:+ +:+         +:+      #
#  By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+         #
#                                              +#+#+#+#+#+   +#+            #
#  Created: 2026/10/03 17:28:57 by alebaron        #+#    #+#               #
#  Updated: 2026/10/05 16:54:38 by alebaron        ###   ########.fr        #
#                                                                           #
# ************************************************************************* #

# +-----------------------------------------------------------------------+ #
# |                             Importation                               | #
# +-----------------------------------------------------------------------+ #

import json
import requests
from pathlib import Path
from io import TextIOWrapper
 

# +-----------------------------------------------------------------------+ #
# |                             Constantes                                | #
# +-----------------------------------------------------------------------+ #

API_URL = "https://pokeapi.co/api/v2/"
INSERT_FILE = "db_insertion.sql"
CACHE_FILE = Path("cache/pokeapi_cache.json")

LST_POKEMON = [
    3, 6, 9, 31, 34, 68, 89, "muk-alola", 94, 131, 134, 135,
    136, 139, 141, 142, 144, "articuno-galar", 145, "zapdos-galar",
    146, "moltres-galar", 149, 154, 157, "typhlosion-hisui", 160, 169,
    184, 189, 196, 197, 242, 243, 244, 245, 254, 257, 260, 303,
    319, 323, 337, 338, 340, 373, 376, 382, 383, 385, 389, 392,
    395, 405, 407, 429, 445, 448, 460, 468, 469, 470, 471, 472,
    474, 475, 477, 488, 491, 497, 500, 503, "samurott-hisui",
    571, "zoroark-hisui", 579, 609, 637, 643, 644, 652, 655, 658,
    700, 713, "avalugg-hisui", 716, 717, 724, "decidueye-hisui",
    727, 730, 738, "lycanroc-midday", "lycanroc-midnight", "lycanroc-dusk",
    758, 778, 785, 786, 787, 788, 793, 794, 795, 796, 797, 798,
    799, 802, 804, 805, 806, 807, 812, 815, 818, 887,
    "urshifu-single-strike", "urshifu-rapid-strike",
    908, 911, 914, 927, 934, 936, 937, 980, 981, 984, 987, 988,
    992, 1007, 1008, 1019,
]


# +-----------------------------------------------------------------------+ #
# |                          Méthodes de l'API                            | #
# +-----------------------------------------------------------------------+ #

"""
Récupère une ressource de l'API à partir de son chemin ("pokemon/3", "type?limit=100", ...).
L'appel n'est fait que si la ressource n'est pas déjà dans le cache.
"""
def api_get(session: requests.Session, cache: dict, chemin: str) -> dict:
    if chemin not in cache:
        reponse = session.get(API_URL + chemin, timeout=20)
        reponse.raise_for_status()
        cache[chemin] = reponse.json()
    return cache[chemin]

# +-----------------------------------------------------------------------+ #
# |                          Méthodes de cache                            | #
# +-----------------------------------------------------------------------+ #

"""
Charge le cache s'il existe déjà.
Le cache est un dictionnaire { chemin de l'API : réponse JSON }, par exemple :
{ "type?limit=100": {...}, "pokemon/3": {...}, "pokemon/muk-alola": {...} }
"""
def charger_cache() -> dict:
    if not CACHE_FILE.exists():
        return {}

    return json.loads(CACHE_FILE.read_text(encoding="utf-8"))
 
"""
Sauvegarde le cache dans le fichier (le dossier est créé s'il n'existe pas).
"""
def sauver_cache(cache: dict):
    CACHE_FILE.parent.mkdir(parents=True, exist_ok=True)
    CACHE_FILE.write_text(json.dumps(cache), encoding="utf-8")


# +-----------------------------------------------------------------------+ #
# |                            Méthodes annexes                           | #
# +-----------------------------------------------------------------------+ #

"""
Récupération des types des pokémons (Eau, Plante, Feu, ...)
"""
def get_types(file: TextIOWrapper, session: requests.Session, cache: dict):
 
    file.write("-- === Table des types === --\n\n")
 
    # limit=100 : par défaut l'API ne renvoie que 20 résultats
    data = api_get(session, cache, "type?limit=100")
 
    for i, pkm_type in enumerate(data["results"], start=1):
        nom = pkm_type["name"]
        file.write(f"INSERT INTO pokemon_type VALUES ({i}, \"{nom}\");\n")
 
    file.write("\n")

"""
Récupération des natures des pokemons
"""
def get_natures(file: TextIOWrapper, session: requests.Session, cache: dict):

    file.write("-- === Table des natures === --\n\n")

    # La liste ne donne que le nom et l'url de chaque nature (On doit appeler d'autres trucs)
    liste = api_get(session, cache, "nature?limit=100")

    lignes = []
    for nature in liste["results"]:

        # Le détail contient les stats modifiées
        d = api_get(session, cache, f"nature/{nature['name']}")

        # Les natures neutres (hardy, docile, ...) n'ont ni bonus ni malus
        up = f"'{d['increased_stat']['name']}'" if d["increased_stat"] else "NULL"
        down = f"'{d['decreased_stat']['name']}'" if d["decreased_stat"] else "NULL"

        lignes.append(f"({d['id']}, '{d['name']}', {up}, {down})")

    file.write("INSERT INTO pokemon_nature (nat_id, nat_name, nat_up, nat_down) VALUES\n")
    file.write(",\n".join(lignes) + ";\n\n")

"""
Récupération des ability des pokemons
"""
def get_ability(file: TextIOWrapper, session: requests.Session, cache: dict):

    file.write("-- === Table des abilités === --\n\n")

    # La liste ne donne que le nom et l'url de chaque abilités (On doit appeler d'autres trucs)
    liste = api_get(session, cache, "ability?limit=1000")

    lignes = []
    for ability in liste["results"]:

        # Le détail contient les stats modifiées
        d = api_get(session, cache, f"ability/{ability['name']}")

        # Les abilitys neutres (hardy, docile, ...) n'ont ni bonus ni malus
        up = f"'{d['increased_stat']['name']}'" if d["increased_stat"] else "NULL"
        down = f"'{d['decreased_stat']['name']}'" if d["decreased_stat"] else "NULL"

        lignes.append(f"({d['id']}, '{d['name']}', {up}, {down})")

    file.write("INSERT INTO pokemon_ability (nat_id, nat_name, nat_up, nat_down) VALUES\n")
    file.write(",\n".join(lignes) + ";\n\n")

"""
Récupération des pokémons depuis la pokeapi et la liste en constante
"""
def get_pokemons(file: TextIOWrapper, session: requests.Session, cache: dict):
 
    # Initilisation de la partie du document avec les pokémons
    file.write("-- === Table des pokemons === --\n\n")
 
    lignes = []
 
    for entree in LST_POKEMON:
 
        d = api_get(session, cache, f"pokemon/{entree}")
        stats = {s["stat"]["name"]: s["base_stat"] for s in d["stats"]}
 
        # Numéro de Pokédex : l'id de l'espèce (identique pour les formes)
        num = int(d["species"]["url"].rstrip("/").split("/")[-1])
 
        lignes.append(
            f"({d['id']}, {num}, '{d['name']}', {d['height']}, {d['weight']}, "
            f"{stats['hp']}, {stats['attack']}, {stats['defense']}, "
            f"{stats['special-attack']}, {stats['special-defense']}, {stats['speed']})"
        )
 
    file.write(
        "INSERT INTO pokemon "
        "(pkm_id, pkm_num, pkm_name, pkm_height, pkm_weight, "
        "pkm_pv, pkm_atk, pkm_def, pkm_spatk, pkm_spdef, pkm_spd) VALUES\n"
    )
    file.write(",\n".join(lignes) + ";\n\n")

# +-----------------------------------------------------------------------+ #
# |                          Création de la DB                            | #
# +-----------------------------------------------------------------------+ #
 
if __name__ == "__main__":
 
    cache = charger_cache()
 
    try:
        with requests.Session() as session, open(INSERT_FILE, "w", encoding="utf-8") as f:
            get_types(f, session, cache)
            get_natures(f, session, cache)
            get_pokemons(f, session, cache)
 
        print(f"[\033[32mSUCCESS\033[0m]\033[1mᕙ( •̀ ᗜ •́ )ᕗ\033[0m Completed parsing ! Check {INSERT_FILE} !")

    except Exception as e:
        print(f"[\033[31mERROR\033[0m] (╯°□°)╯︵ ┻━┻ ParsingPokemon: {e}")

    finally:
        # Sauvegarde du cache même en cas d'erreur : on ne refait pas les appels déjà faits
        sauver_cache(cache)