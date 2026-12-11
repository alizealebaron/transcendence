/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* battleReducer.js                                  :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/12/07 10:12:00 by alebaron        #+#    #+#              */
/* Updated: 2026/12/07 10:12:01 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import { SERVER_PACKET as S, challengeIdOf } from '../../services/battleProtocol';

/* +---------------------------------------------------------------------+ */
/* |                                État                                 | */
/* +---------------------------------------------------------------------+ */

export const initialBattleState = {
	connected: false,            // Le websocket est-il ouvert ?
	outgoingChallenge: null,     // Le challenge que J'AI envoyé (CHALLENGE_SENT), un seul à la fois
	incomingChallenges: [],      // Les challenges que J'AI reçus (CHALLENGE_RECEIVED)
	lastChallengeResult: null,   // Comment s'est fini le dernier challenge { type, reason, ... } (pour afficher un message)
	view: null,                  // La vue BRUTE du combat (view de BATTLE_START / STATE / UPDATE). Non null = combat connu
	events: [],                  // Tous les events de combat reçus (BATTLE_UPDATE.events), dans l'ordre
	opponentConnected: true,
	opponentDeadline: null,      // Limite pour que l'adversaire revienne (quand il est déconnecté)
	error: null,                 // Dernière erreur BATTLE_ERROR / ERROR { code, status } (serveur) ou { status } (locale)
};

/* +---------------------------------------------------------------------+ */
/* |                              Reducer                                | */
/* +---------------------------------------------------------------------+ */

// Un challenge disparaît dès qu'il est terminé, quelle que soit la raison.
// On garde aussi la raison pour pouvoir afficher "refusé", "expiré", "déjà en combat"...
function endChallenge(state, packet)
{
	const id = challengeIdOf(packet);
	return {
		...state,
		outgoingChallenge: challengeIdOf(state.outgoingChallenge) === id ? null : state.outgoingChallenge,
		incomingChallenges: state.incomingChallenges.filter((c) => challengeIdOf(c) !== id),
		lastChallengeResult: packet,
	};
}

// Fonction pure : (état, action) => nouvel état. Pas de socket ici, donc facile à tester.
export function battleReducer(state, action)
{
	switch (action.type)
	{
		// --- Actions locales ---
		case 'STATUS':
			return { ...state, connected: action.connected };
		case 'LOCAL_ERROR':
			return { ...state, error: { status: action.message } };
		case 'DISMISS_ERROR':
			return { ...state, error: null };
		case 'DISMISS_CHALLENGE_RESULT':
			return { ...state, lastChallengeResult: null };
		case 'LEAVE_BATTLE':
			return { ...state, view: null, events: [], opponentConnected: true, opponentDeadline: null };
		case 'RESET':
			return initialBattleState;

		// --- Paquets du serveur ---
		case 'PACKET':
			return handlePacket(state, action.packet);

		default:
			return state;
	}
}

function handlePacket(state, packet)
{
	switch (packet.type)
	{
		case S.CHALLENGE_SENT:
			return { ...state, outgoingChallenge: packet, lastChallengeResult: null };

		case S.CHALLENGE_RECEIVED:
			return {
				...state,
				incomingChallenges: [
					...state.incomingChallenges.filter((c) => challengeIdOf(c) !== challengeIdOf(packet)),
					packet,
				],
			};

		case S.CHALLENGE_ACCEPTED:
		case S.CHALLENGE_DECLINED:
		case S.CHALLENGE_CANCELLED:
		case S.CHALLENGE_EXPIRED:
			return endChallenge(state, packet);

		// Un combat démarre : plus aucun challenge n'a de sens, on repart d'un état de combat propre
		case S.BATTLE_START:
			return {
				...state,
				outgoingChallenge: null,
				incomingChallenges: [],
				lastChallengeResult: null,
				view: packet.view,
				events: [],
				opponentConnected: true,
				opponentDeadline: null,
			};

		// Réponse à notre demande (F5, reconnexion) : on remplace juste la vue
		case S.BATTLE_STATE:
			return { ...state, view: packet.view };

		// Un tour vient de se jouer : nouvelle vue + les events de ce tour.
		// Le combat fini (victoire ou nul) arrive ici aussi : view.phase === 'finished' et packet.finished === true
		case S.BATTLE_UPDATE:
			return { ...state, view: packet.view, events: [...state.events, ...(packet.events ?? [])] };

		case S.BATTLE_OPPONENT_DISCONNECTED:
			return { ...state, opponentConnected: false, opponentDeadline: packet.deadline ?? null };

		case S.BATTLE_OPPONENT_RECONNECTED:
			return { ...state, opponentConnected: true, opponentDeadline: null };

		// BATTLE_ERROR : erreur de battle / challenge / matchmaking.
		// ERROR : erreur imprévue du websocket. On l'affiche aussi, car elle peut tomber pendant un combat.
		// Les deux ont la même forme { code, status }.
		case S.BATTLE_ERROR:
		case S.ERROR:
			return { ...state, error: packet };

		// CHAT_ERROR : volontairement ignorée ici. Avant, une erreur du chat finissait dans `error` et pouvait
		// s'afficher dans la modale de défi, voire nous faire quitter /battle.
		case S.CHAT_ERROR:
			return state;

		default:
			return state; // Paquet inconnu : on ignore (ça peut être autre chose, ex. du chat)
	}
}
