import json
import requests
from pathlib import Path
from io import TextIOWrapper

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

DICT_TYPE = dict()

def api_get(session: requests.Session, cache: dict, chemin: str) -> dict:
	if chemin not in cache:
		reponse = session.get(API_URL + chemin, timeout=20)
		reponse.raise_for_status()
		cache[chemin] = reponse.json()
	return cache[chemin]

def charger_cache() -> dict:
	if not CACHE_FILE.exists():
		return {}
	return json.loads(CACHE_FILE.read_text(encoding="utf-8"))

def sauver_cache(cache: dict):
	CACHE_FILE.parent.mkdir(parents=True, exist_ok=True)
	CACHE_FILE.write_text(json.dumps(cache), encoding="utf-8")

def get_attack(file: TextIOWrapper, session: requests.Session, cache: dict):
	print("Getting Attack...")

	file.write("-- === Table des attaques === --\n\n")

	liste = api_get(session, cache, "move?limit=1000")

	onSkip = [
		'learned_by_pokemon', 'flavor_text_entries', 'machines',
		'super_contest_effect', 'names', 'generation', 'effect_changes',
		'effect_entries', 'contest_combos'
		]
	onGarde = [
		'type', 'target', 'stat_changes', 'past_values', 'meta', 'damage_class', 
		'id', 'name', 'accuracy', 'priority', 'power', 'effect_chance', 'contest_type',
		''
		]

	lignes = []

	for attack in liste["results"]:
		d = api_get(session, cache, f"move/{attack['name']}")
		if d['type']['name'] == 'fighting' and d['name'] == 'final-gambit':
			print(d)

if __name__ == "__main__":
	cache = charger_cache()
	try:
		with requests.Session() as session, open(INSERT_FILE, "w", encoding="utf-8") as f:
			get_attack(f, session, cache)
		print(f"[\033[32mSUCCESS\033[0m]\033[1mᕙ( •̀ ᗜ •́ )ᕗ\033[0m Completed parsing ! Check {INSERT_FILE} !")
	except Exception as e:
		print(f"[\033[31mERROR\033[0m] (╯°□°)╯︵ ┻━┻ ParsingPokemon: {e}")
	finally:
		sauver_cache(cache)