/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* battleAdapter.js                                  :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/12/07 10:12:58 by alebaron        #+#    #+#              */
/* Updated: 2026/12/07 10:17:52 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import { BATTLE_PHASE } from '../services/battleProtocol';

/* +---------------------------------------------------------------------+ */
/* |                              Adapter                                | */
/* +---------------------------------------------------------------------+ */

// Traduit la `view` du serveur (camelCase, champs nullables) vers le format que les components
// attendent déjà (pkm_*, atk_*). Comme ça, si le backend change un nom de champ, c'est ici et c'est plus pratique c:

// Les components comparent à la string "NULL" pour dire "pas de valeur" (puissance, précision)
// String null à pas confondre avec juste null
const orNullString = (v) => v ?? 'NULL';

export function toUiMove(move)
{
	return {
		atk_slot: move.slot,
		atk_id: move.id,
		atk_name: move.name,
		atk_type: move.type,
		atk_category: move.category,
		atk_power: orNullString(move.power),
		atk_precision: orNullString(move.accuracy),
		atk_priority: move.priority,
		atk_pp: move.maxPp,
		atk_pp_restant: move.pp,
		atk_description: move.description ?? '',   // Pas envoyée par le serveur pour l'instant
	};
}

// Notre pokémon : on a toutes les infos. `index` = position dans le tableau team (= ce que veut `toIndex`)
export function toUiPokemon(pkm, index, activeIndex)
{
	return {
		pkm_index: index,
		pkm_active: index === activeIndex,
		pkm_id: pkm.pkmId,
		pkm_name: pkm.name,
		pkm_gender: pkm.gender,
		pkm_types: pkm.types ?? [],
		pkm_hp: pkm.hp,
		pkm_hp_max: pkm.maxHp,
		pkm_hp_percent: pkm.percentHp,
		pkm_status: pkm.status,
		pkm_fainted: pkm.isFainted,
		pkm_ability: pkm.ability,
		pkm_item: pkm.item,
		pkm_attacks: (pkm.moves ?? []).map(toUiMove),
	};
}

// Pokémon adverse : moins d'info car pas open team list
export function toUiOpponentPokemon(pkm, index, activeIndex)
{
	return {
		pkm_index: index,
		pkm_active: index === activeIndex,
		pkm_id: pkm.pkmId,                         // Absent pour l'instant : on se rabat sur le nom pour l'image
		pkm_name: pkm.name,
		pkm_types: pkm.types ?? [],
		pkm_hp_percent: pkm.percentHp ?? 100,
		pkm_status: pkm.status ?? null,
		pkm_fainted: pkm.isFainted ?? false,
	};
}

// La vue complète, prête pour l'interface. Renvoie null s'il n'y a pas de combat.
export function adaptBattleView(view)
{
	if (!view) return null;

	const myActiveIndex = view.you?.activeIndex;
	const oppActiveIndex = view.opponent?.activeIndex;
	const myTeam = (view.you?.team ?? []).map((p, i) => toUiPokemon(p, i, myActiveIndex));
	const oppTeam = (view.opponent?.team ?? []).map((p, i) => toUiOpponentPokemon(p, i, oppActiveIndex));

	const isFinished = view.phase === BATTLE_PHASE.FINISHED;
	const mustSwitch = Boolean(view.you?.mustSwitch);
	const mustStruggle  = Boolean(view.you?.mustStruggle);
	const submittedAction = view.you?.action ?? null;

	return {
		id: view.batId,
		turn: view.turn,
		phase: view.phase,
		deadline: view.deadline,
		winner: view.winner,           // userId du vainqueur, null tant que pas fini (ou si match nul)
		isFinished,
		mustSwitch,                    // Mon pokémon est KO : je dois en envoyer un autre
		mustStruggle,                  // Mon pokémon n'a plus de pp sur toutes ses attaque je dois struggle
		submittedAction,               // Mon action pour ce tour, si je l'ai déjà envoyée
		isWaiting: !isFinished && (submittedAction !== null || (view.phase === BATTLE_PHASE.FORCED_SWITCH && !mustSwitch)), // J'attends l'adversaire : j'ai déjà joué, ou c'est lui qui doit remplacer un pokemon (KO)
		me: { userId: view.you?.userId, team: myTeam, active: myTeam[myActiveIndex] ?? null },
		opponent: {
			userId: view.opponent?.userId,
			user_name: view.opponent?.username,
			team: oppTeam,
			active: oppTeam[oppActiveIndex] ?? null,
			hasPlayed: Boolean(view.opponent?.hasPlayed),
		},
	};
}
