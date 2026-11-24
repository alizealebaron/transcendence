# ************************************************************************* #
#                                                                           #
#                                                      :::      ::::::::    #
#  creation_insertion.py                             :+:      :+:    :+:    #
#                                                  +:+ +:+         +:+      #
#  By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+         #
#                                              +#+#+#+#+#+   +#+            #
#  Created: 2026/10/03 17:28:57 by alebaron        #+#    #+#               #
#  Updated: 2026/11/24 12:07:35 by rruiz           ###   ########.fr        #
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
    184, 189, 196, 197, 242, 243, 244, 245, 254, 257, 260, 282, 303,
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

LST_ITEMS = [
    135, 134, 161, 162, 163, 164, 165, 166, 167, 168, 169, 170, 171, 172,
    173, 174, 175, 176, 177, 723, 219, 226, 227, 220, 225, 218, 223, 216,
    217, 228, 210, 222, 215, 2105, 199, 214, 221, 224, 605, 591, 600, 604,
    596, 595, 597, 668, 601, 602, 599, 592, 669, 603, 731, 593, 594, 598,
    247, 197, 274, 211, 250, 249, 245, 612, 264
]

DICT_TYPE = dict()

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

    print("Getting Pokemon Types...")

    file.write("-- === Table des types === --\n\n")

    # limit=100 : par défaut l'API ne renvoie que 20 résultats
    data = api_get(session, cache, "type?limit=100")

    for i, pkm_type in enumerate(data["results"], start=1):
        nom = pkm_type["name"]
        DICT_TYPE[pkm_type["name"]] = i
        file.write(f"INSERT INTO pokemon_type VALUES ({i}, \"{nom}\");\n")

    file.write("\n")

"""
Récupération des natures des pokemons
"""
def get_natures(file: TextIOWrapper, session: requests.Session, cache: dict):

    print("Getting Pokemon Natures...")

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

    print("Getting Pokemon Ability...")

    file.write("-- === Table des abilités === --\n\n")

    # La liste ne donne que le nom et l'url de chaque abilités (On doit appeler d'autres trucs)
    liste = api_get(session, cache, "ability?limit=1000")

    lignes = []
    for ability in liste["results"]:

        # Le détail contient les descriptions
        d = api_get(session, cache, f"ability/{ability['name']}")

        # print(d['effect_entries'])

        if ((len(d['effect_entries']) - 1)) <= 0:
            desc = ""
        else:
            desc = (d['effect_entries'][(len(d['effect_entries']) - 1)]['short_effect'])


        # Ligne d'exemple {abi_id, abi_name, abi_description}
        lignes.append(f"({d['id']}, '{d['name']}', \"{desc}\")")

    file.write("INSERT INTO pokemon_ability (abi_id, abi_name, abi_description) VALUES\n")
    file.write(",\n".join(lignes) + ";\n\n")

"""
Récupération des pokémons depuis la pokeapi et la liste en constante
"""
def get_pokemons(file: TextIOWrapper, session: requests.Session, cache: dict):

    print("Getting Pokemon...")

    # Initilisation de la partie du document avec les pokémons
    file.write("-- === Table des pokemons === --\n\n")

    lignes = []

    for entree in LST_POKEMON:

        d = api_get(session, cache, f"pokemon/{entree}")
        stats = {s["stat"]["name"]: s["base_stat"] for s in d["stats"]}

        # Numéro de Pokédex : l'id de l'espèce (identique pour les formes)
        num = int(d["species"]["url"].rstrip("/").split("/")[-1])

        species_data = api_get(session, cache, f"pokemon-species/{num}")
        gender_rate = species_data["gender_rate"]

        if gender_rate == -1:
            gender = '["GENDERLESS"]'
        elif gender_rate == 0:
            gender = '["MALE"]'
        elif gender_rate == 8:
            gender = '["FEMALE"]'
        else:
            gender = '["MALE", "FEMALE"]'

        lignes.append(
            f"({d['id']}, {num}, '{d['name']}', {d['height']}, {d['weight']}, "
            f"{stats['hp']}, {stats['attack']}, {stats['defense']}, "
            f"{stats['special-attack']}, {stats['special-defense']}, {stats['speed']}, '{gender}')"
        )

    file.write(
        "INSERT INTO pokemon "
        "(pkm_id, pkm_num, pkm_name, pkm_height, pkm_weight, "
        "pkm_pv, pkm_atk, pkm_def, pkm_spatk, pkm_spdef, pkm_spd, pkm_gender) VALUES\n"
    )
    file.write(",\n".join(lignes) + ";\n\n")

"""
Valeur SQL numérique : NULL si la donnée est absente.
"""
def valeur_ou_null(valeur):
    if valeur is None:
        return "NULL"
    return str(valeur)

"""
Valeur SQL texte : entre quotes simples, avec échappement (NULL si absente).
"""
def texte(valeur):
    if valeur is None:
        return "NULL"

    texte = str(valeur)
    texte = texte.replace("\\", "\\\\")
    texte = texte.replace("'", "''")
    texte = texte.replace("\n", " ")
    return "'" + texte + "'"

"""
Effets de l'attaque (statut, flinch, drain, ...) sous forme de valeurs SQL.
Pour les attaques de statut pures, PokeAPI met la probabilité à 0 : ça veut dire "toujours", on met 100.
"""
def get_meta(d):
    meta = d["meta"]
    if meta is None:
        meta = {}

    ailment = "none"
    if meta.get("ailment") is not None:
        ailment = meta["ailment"]["name"]

    ailment_chance = meta.get("ailment_chance")
    if ailment_chance == None:
        ailment_chance = 0

    if ailment != "none" and ailment_chance == 0:
        ailment_chance = 100

    stat_chance = meta.get("stat_chance")
    if stat_chance == None:
        stat_chance = 0

    if len(d["stat_changes"]) > 0 and stat_chance == 0:
        stat_chance = 100

    return {
        "ailment": texte(ailment),
        "ailment_chance": ailment_chance,
        "flinch_chance": meta.get("flinch_chance") or 0,
        "drain": meta.get("drain") or 0,
        "healing": meta.get("healing") or 0,
        "crit_rate": meta.get("crit_rate") or 0,
        "min_hits": valeur_ou_null(meta.get("min_hits")),
        "max_hits": valeur_ou_null(meta.get("max_hits")),
        "min_turns": valeur_ou_null(meta.get("min_turns")),
        "max_turns": valeur_ou_null(meta.get("max_turns")),
        "stat_chance": stat_chance,
    }


"""
Changements de stats en JSON compact : [{"stat": "attack", "change": -1}]
"""
def get_stat_changes(d: dict) -> str:
    changements = []
    for changement in d["stat_changes"]:
        changements.append({"stat": changement["stat"]["name"], "change": changement["change"]})

    return json.dumps(changements, separators=(",", ":"))

"""
Description anglaise de l'attaque, avec $effect_chance remplacé par la vraie valeur.
"""
def get_description(d: dict) -> str:
    entrees_en = [e for e in d["effect_entries"] if e["language"]["name"] == "en"]
    if len(entrees_en) == 0:
        return ""

    texte = entrees_en[0]["short_effect"]
    if d["effect_chance"] is not None:
        texte = texte.replace("$effect_chance", str(d["effect_chance"]))

    return texte[:300]


"""
Récupération des attaques de pokémons depuis la pokeapi
"""
def get_attack(file: TextIOWrapper, session: requests.Session, cache: dict):

    print("Getting Attack...")

    # Initilisation de la partie du document avec les attaques de pokémons
    file.write("-- === Table des attaques === --\n\n")

    # La liste ne donne que le nom et l'url de chaque abilités (On doit appeler d'autres trucs)
    liste = api_get(session, cache, "move?limit=1000")
    
    lignes = []
    for attack in liste["results"]:
    
        # Le détail contient les descriptions
        d = api_get(session, cache, f"move/{attack['name']}")

        # Récupération des données importantes

        # id: Identifiant de l'attaque
        atk_id = d['id']

        # name: Nom anglais de l'attaque
        name = texte(d['name'])

        # accuracy: Précision en pourcentage
        accuracy = valeur_ou_null(d['accuracy'])

        # power: Puissance de base (avant calcule quoi)
        power = valeur_ou_null(d['power'])

        # pp: Nombre d'utilisation de la capacité.
        pp = valeur_ou_null(d['pp'])

        # priotity: est ce que le move est prioritaire ? (entre +8 et -8)
        priority = d['priority']

        # effect_chance: Si y'a un effet en +, la proba d'activation
        effect_chance = valeur_ou_null(d['effect_chance'])

        # Récupération de l'id du type
        type_id = DICT_TYPE[d['type']['name']]

        # catégorie du move (Physique, Spécial, Statut)
        category = texte(d["damage_class"]["name"])

        # cible du move
        target = texte(d['target']['name'])
        # meta: plein d'info comme l'effet et autre.
        meta = get_meta(d)

        # stat_changes: les changements de stat, positif ou negatif.
        stat_changes = texte(get_stat_changes(d))

        # desc: description du move de max 300 char
        desc = texte(get_description(d))

        # liste de pokemon pouvant apprendre l'attaque
        learned_by_pokemon = d['learned_by_pokemon']
        
        # Ligne d'exemple {atk_id, atk_name, atk_precision, atk_power, atk_pp, atk_priority, atk_effect_prob, atk_type,
        # type_id, atk_category, atk_target, meta..., atk_stat_changes, atk_description}
        lignes.append(
            f"({atk_id}, {name}, {accuracy}, {power}, {pp}, {priority}, {effect_chance}, "
            f"{type_id}, {category}, {target}, {meta['ailment']}, {meta['ailment_chance']}, "
            f"{meta['flinch_chance']}, {meta['drain']}, {meta['healing']}, {meta['crit_rate']}, "
            f"{meta['min_hits']}, {meta['max_hits']}, {meta['min_turns']}, {meta['max_turns']}, "
            f"{meta['stat_chance']}, {stat_changes}, {desc})"
        )

    file.write(
        "INSERT INTO pokemon_attack (atk_id, atk_name, atk_precision, atk_power, atk_pp, atk_priority, "
        "atk_effect_prob, type_id, atk_category, atk_target, "
        "atk_ailment, atk_ailment_chance, atk_flinch_chance, atk_drain, atk_healing, atk_crit_rate, "
        "atk_min_hits, atk_max_hits, atk_min_turns, atk_max_turns, "
        "atk_stat_chance, atk_stat_changes, atk_description) VALUES\n"
    )
    file.write(",\n".join(lignes) + ";\n\n")

"""
Récupération des types de pokémons depuis la pokeapi
"""
def get_pokemon_type(file: TextIOWrapper, session: requests.Session, cache: dict):

    print("Getting pokemons types...")

    # Initilisation de la partie du document avec les attaques de pokémons
    file.write("-- === Table des types de pokémons === --\n\n")

    lignes = []
    
    # La liste des pok
    for entree in LST_POKEMON:

        d = api_get(session, cache, f"pokemon/{entree}")

        for types in d["types"]:
            
            pkm_type = DICT_TYPE[types["type"]["name"]]
        
            # Exemple: (pkm_id, type_id)
            lignes.append(f"({d['id']}, {pkm_type})")

    file.write("INSERT INTO link_pkm_type (pkm_id, type_id) VALUES\n")
    file.write(",\n".join(lignes) + ";\n\n")

"""
Récupération des talents de pokémons depuis la pokeapi
"""
def get_pokemon_ability(file: TextIOWrapper, session: requests.Session, cache: dict):

    print("Getting pokemons ability...")

    # Initilisation de la partie du document avec les attaques de pokémons
    file.write("-- === Table des talents de pokémons === --\n\n")

    lignes = []

    # La liste des pok
    for entree in LST_POKEMON:

        d = api_get(session, cache, f"pokemon/{entree}")

        for abilitie in d["abilities"]:

            abi_name = abilitie["ability"]["name"]
            d_abi = api_get(session, cache, f"ability/{abi_name}")
        
            # Exemple: (pkm_id, abi_id, is_hidden)
            lignes.append(f"({d['id']}, {d_abi['id']}, {abilitie['is_hidden']})")

    file.write("INSERT INTO link_pkm_abi (pkm_id, abi_id, is_hidden) VALUES\n")
    file.write(",\n".join(lignes) + ";\n\n")

def choisir_version(moves: list):
    pokemon_version = [
        "scarlet-violet", "the-indigo-disk", "the-teal-mask", "sword-shield",
        "the-crown-tundra", "the-isle-of-armor", "brilliant-diamond-and-shining-pearl",
        "ultra-sun-ultra-moon", "sun-moon", "omega-ruby-alpha-sapphire", "x-y",
        "black-2-white-2", "black-white", "heartgold-soulsilver", "platinum",
        "diamond-pearl", "emerald", "firered-leafgreen", "ruby-sapphire", "crystal",
        "gold-silver", "yellow", "red-blue"
        ]

    versions = set()
    for move in moves:
        for version_group_details in move['version_group_details']:
            versions.add(version_group_details['version_group']['name'])

    for version in pokemon_version:
        if version in versions:
            return version

    return None

def appris_dans(move: dict, version: str):
    for detail in move['version_group_details']:
        if detail['version_group']['name'] == version:
            return True

    return False

def id_url(url: str):
    return int(url.rstrip('/').split('/')[-1])

"""
Récupération des attacks de pokémons depuis la pokeapi
"""
def get_pokemon_attacks(file: TextIOWrapper, session: requests.Session, cache: dict):

    print("Getting pokemons attacks...")

    # Initilisation de la partie du document avec les attaques de pokémons
    file.write("-- === Table des attaques de pokémons === --\n\n")

    lignes = []

    # La liste des pokemons 
    for entree in LST_POKEMON:

        d = api_get(session, cache, f"pokemon/{entree}")

        version = choisir_version(d['moves'])
        if version is None:
            print(f"{d['name']} ignoré.")
            continue

        id_attacks = set()
        for move in d['moves']:
            if appris_dans(move, version):
                id_attacks.add(id_url(move["move"]["url"]))

        for atk_id in sorted(id_attacks):
            lignes.append(f"({d['id']}, {atk_id})")
    

    file.write("INSERT INTO link_atk_pkm (pkm_id, atk_id) VALUES\n")
    file.write(",\n".join(lignes) + ";\n\n")

"""
Récupération des objets depuis la pokeapi
"""
def get_objects(file: TextIOWrapper, session: requests.Session, cache: dict):
    print("Getting objects...")

    # Initilisation de la partie du document avec les attaques de pokémons
    file.write("-- === Table des objets === --\n\n")

    lignes = []

    # La liste des objets 
    for entree in LST_ITEMS:
        d = api_get(session, cache, f'item/{entree}')

        item_id = d['id']
        name = texte(d['name'])

        item_effect = [e for e in d.get('effect_entries', []) if e['language']['name'] == 'en']
        if item_effect:
            desc = texte(item_effect[0]['short_effect'][:300])
        else:
            desc = "NULL"

        fling_power = valeur_ou_null(d.get('fling_power'))

        if d.get('fling_effect'):
            fling_effect = texte(d['fling_effect']['name'])
        else:
            fling_effect = "NULL"

        attributes_list = [attr['name'] for attr in d.get('attributes', [])]
        attributes = texte(json.dumps(attributes_list))
        
        category = texte(d['category']['name'])

        if item_id == 2105:
            desc = texte('Held: Fairy-Type moves from holder do 20% more damage.')
            fling_power = 10
            fling_effect = "NULL"
            attributes = texte('["holdable", "holdable-active"]')
            category = texte('type-enhancement')

        lignes.append(
            f"({item_id}, {name}, {desc}, {fling_power}, {fling_effect}, {attributes}, {category})"
        )

    file.write(
        "INSERT INTO pokemon_object (obj_num, obj_name, obj_description, obj_fling_power, obj_fling_effect, obj_attributes, "
        "obj_category) VALUES\n"
    )
    file.write(",\n".join(lignes) + ";\n\n")

# +-----------------------------------------------------------------------+ #
# |                          Création de la DB                            | #
# +-----------------------------------------------------------------------+ #

if __name__ == "__main__":

    cache = charger_cache()

    try:
        with requests.Session() as session, open(INSERT_FILE, "w", encoding="utf-8") as f:
            f.write("USE showdown;\n\n")

            # get_types(f, session, cache)
            # get_natures(f, session, cache)
            # get_ability(f, session, cache)
            # get_pokemons(f, session, cache)
            # get_attack(f, session, cache)
            get_objects(f, session, cache)

            # get_pokemon_type(f, session, cache)
            # get_pokemon_ability(f, session, cache)
            # get_pokemon_attacks(f, session, cache)

        print(f"[\033[32mSUCCESS\033[0m]\033[1mᕙ( •̀ ᗜ •́ )ᕗ\033[0m Completed parsing ! Check {INSERT_FILE} !")

    except Exception as e:
        print(f"[\033[31mERROR\033[0m] (╯°□°)╯︵ ┻━┻ ParsingPokemon: {e}")

    finally:
        # Sauvegarde du cache même en cas d'erreur : on ne refait pas les appels déjà faits
        sauver_cache(cache)