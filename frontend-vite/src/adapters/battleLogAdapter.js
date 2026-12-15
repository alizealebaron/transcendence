/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import { capitalizeWordsAndSpace } from '../utils/utils';

/* +---------------------------------------------------------------------+ */
/* |                              Adapter                                | */
/* +---------------------------------------------------------------------+ */

// Traduit les `events` du serveur (BATTLE_UPDATE.events) en lignes de texte à la Showdown.
// RÈGLE : aucune phrase n'est écrite ici. Chaque ligne = une clé de traduction (battle.log.*) + des variables.
// Les langues n'ont donc qu'à traduire des phrases entières, avec {{variables}} placées où elles veulent.
//
// `t`        : la fonction de traduction (passée en paramètre = ce fichier reste pur et testable)
// `myUserId` : mon userId, pour savoir si un pokémon est le mien ou "adverse"
//
// Chaque ligne renvoyée a la forme { kind, text }. `kind` ne sert qu'à choisir le style dans le composant.

// Un tour contient des events des 2 joueurs, mais la vue diffère selon qui regarde :
//   - si je suis la cible : amount / hpBefore / hpAfter / maxHp (PV exacts)
//   - si je suis l'attaquant : amountPercent / percentAfter (pourcentages seulement)

function damagePercent(event)
{
	if (event.amountPercent != null) return event.amountPercent;
	if (event.amount != null && event.maxHp) return Math.round((event.amount * 100) / event.maxHp);
	return 0;
}

export function eventToLines(event, { t, myUserId })
{
	// "Psyduck" pour le mien, "The opposing Psyduck" pour celui de l'adversaire (owner = userId du dresseur)
	const pkm = (name, ownerId) => t(
		ownerId === myUserId ? 'battle.log.pokemon.own' : 'battle.log.pokemon.opposing',
		{ name: capitalizeWordsAndSpace(name) },
	);
	const line = (kind, key, vars) => ({ kind, text: t(key, vars) });

	// En fonction de l'évent, on envoie un texte différent
	switch (event.type)
	{
		case 'move': {
			const attacker = pkm(event.attacker, event.userId);
			const target = pkm(event.target, event.targetUserId);
			const move = capitalizeWordsAndSpace(event.move);

			// Attaque ratée : { miss: true }, rien d'autre à dire
			if (event.miss)
			{
				return [
					line('move', 'battle.log.used', { pokemon: attacker, move }),
					line('detail', 'battle.log.missed', { pokemon: attacker }),
				];
			}

			const lines = [line('move', 'battle.log.used', { pokemon: attacker, move })];

			// effectiveness est null pour les attaques de statut, 1 pour un coup normal : rien à afficher dans ces cas
			if (event.effectiveness === 0)
				lines.push(line('detail', 'battle.log.no_effect', { pokemon: target }));
			else if (event.effectiveness > 1)
				lines.push(line('good', 'battle.log.super_effective'));
			else if (event.effectiveness != null && event.effectiveness < 1)
				lines.push(line('bad', 'battle.log.not_very_effective'));

			if (event.isCrit)
				lines.push(line('crit', 'battle.log.critical_hit'));

			// outcome vaut "damage" ou "non-damaging" (statut ou non implémenté) : seules les attaques qui blessent ont une ligne de dégâts
			if (event.outcome === 'damage' && damagePercent(event) > 0)
				lines.push(line('detail', 'battle.log.damage', { pokemon: target, percent: damagePercent(event) }));

			return lines;
		}

		case "item":
			return [
				line('detail', 'battle.log.item', { pokemon: pkm(event.pokemon, event.userId), item: event.item }),
			];

		// Deux phrases : le dresseur rappelle l'un, puis envoie l'autre
		case 'switch':
			return [
				line('switch', 'battle.log.switch_out', { player: event.username, pokemon: capitalizeWordsAndSpace(event.outgoing) }),
				line('switch', 'battle.log.switch_in', { player: event.username, pokemon: capitalizeWordsAndSpace(event.incoming) }),
			];

		case 'faint':
			return [line('faint', 'battle.log.fainted', { pokemon: pkm(event.pokemon, event.userId) })];

		// Recul (ex: lutte/struggle) : le pokémon se blesse lui-même
		case 'recoil':
			if (event.reason == "life-orb")
				return [line('detail', 'battle.log.item_damage', { pokemon: pkm(event.pokemon, event.userId), item: capitalizeWordsAndSpace(event.reason) })];
			else
				return [line('detail', 'battle.log.recoil', { pokemon: pkm(event.pokemon, event.userId), percent: event.amountPercent })];

		// "skipped / fainted" = le pokémon KO ne joue pas son attaque
		case 'skipped':
			if (event.reason === 'fainted') return [];
			return [line('detail', 'battle.log.skipped', { pokemon: pkm(event.attacker, event.userId) })];
	

		case 'status':
			if (event.reason == "lum-berry")
				return [line('good', 'battle.log.status_cure', { pokemon: pkm(event.pokemon, event.userId), status: event.status, item: capitalizeWordsAndSpace(event.reason) })];
			else
				return [line(
					'bad',
					[`battle.log.status.${event.status}.start`, 'battle.log.get_status'],
					{ pokemon: pkm(event.target, event.targetUserId), status: event.status },
				)];

		case 'heal':
				// "heal": "{{pokemon}} has regained {{percent}}% of its health!",
			if (event.reason == "leftovers")
				return [line('good', 'battle.log.item_heal', { pokemon: pkm(event.pokemon, event.userId), item: capitalizeWordsAndSpace(event.reason) })];
			else
				// "item_heal": "{{pokemon}} restored a little HP using its {{item}}!",
				return [line('good', 'battle.log.heal', { pokemon: pkm(event.pokemon, event.userId), percent: damagePercent(event) })];

		case 'status_damage':
			return [line(
				'bad',
				[`battle.log.status.${event.status}.hurt`, 'battle.log.status_hurt'],
				{ pokemon: pkm(event.pokemon, event.userId), status: event.status },
			)];


		// reason : ko | forfeit | disconnected  ->  battle.log.win.<reason>
		case 'win':
			return [line('win', `battle.log.win.${event.reason ?? 'ko'}`, { player: event.username })];

		case 'draw':
			return [line('win', 'battle.log.draw')];

		// Event que le backend a ajouté et que je ne connaît pas
		// J'allume l'alarme maximum WEEE YOOOO WEEEE YOOOO WEEE YOOOO
		default:
			if (import.meta.env.DEV) console.warn('[battle] event non géré :', event);
			return [];
	}
}

// Regroupe les events par tour : [{ turn: 1, lines: [{kind, text}, ...] }, ...]
// (les events d'un même tour sont consécutifs dans le tableau)
export function buildBattleLog(events, ctx)
{
	const turns = [];
	for (const event of events)
	{
		const lines = eventToLines(event, ctx);
		if (lines.length === 0) continue;

		const last = turns[turns.length - 1];
		if (last && last.turn === event.turn) last.lines.push(...lines);
		else turns.push({ turn: event.turn, lines });
	}
	return turns;
}
