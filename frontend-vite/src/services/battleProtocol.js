/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* battleProtocol.js                                 :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/12/07 10:09:19 by alebaron        #+#    #+#              */
/* Updated: 2026/12/07 10:10:24 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                       Protocole websocket battle                    | */
/* +---------------------------------------------------------------------+ */

// En gros, ici je mets des trucs en brut pour éviter d'avoir à les écrire à la main.
// Ca évite les fautes de frappe

// Paquets envoyés par le client
export const CLIENT_PACKET = {
	CHALLENGE_SEND:    'CHALLENGE_SEND',
	CHALLENGE_CANCEL:  'CHALLENGE_CANCEL',
	CHALLENGE_DECLINE: 'CHALLENGE_DECLINE',
	CHALLENGE_ACCEPT:  'CHALLENGE_ACCEPT',
	MATCHMAKING_JOIN:  'MATCHMAKING_JOIN',
	MATCHMAKING_LEAVE: 'MATCHMAKING_LEAVE',
	BATTLE_ACTION:     'BATTLE_ACTION',
	BATTLE_STATE:      'BATTLE_STATE',
	BATTLE_FORFEIT:    'BATTLE_FORFEIT',
};

// Paquets envoyés par le serveur
export const SERVER_PACKET = {

	CHALLENGE_SENT:               'CHALLENGE_SENT',
	CHALLENGE_RECEIVED:           'CHALLENGE_RECEIVED',
	CHALLENGE_ACCEPTED:           'CHALLENGE_ACCEPTED',
	CHALLENGE_DECLINED:           'CHALLENGE_DECLINED',
	CHALLENGE_CANCELLED:          'CHALLENGE_CANCELLED',
	CHALLENGE_EXPIRED:            'CHALLENGE_EXPIRED',
	BATTLE_START:                 'BATTLE_START',
	BATTLE_STATE:                 'BATTLE_STATE',
	BATTLE_UPDATE:                'BATTLE_UPDATE',
	BATTLE_OPPONENT_DISCONNECTED: 'BATTLE_OPPONENT_DISCONNECTED',
	BATTLE_OPPONENT_RECONNECTED:  'BATTLE_OPPONENT_RECONNECTED',
	MATCHMAKING_QUEUED:           'MATCHMAKING_QUEUED',
	MATCHMAKING_LEFT:             'MATCHMAKING_LEFT',
	ERROR:                        'ERROR',        // Erreur imprévue côté websocket (toutes features confondues)
	BATTLE_ERROR:                 'BATTLE_ERROR', // Erreur battle / challenge / matchmaking
	CHAT_ERROR:                   'CHAT_ERROR',   // Erreur du chat : ne concerne PAS ce module (voir le reducer)

};

// Identifiant d'un challenge : toujours en champ `challengeId` dans les paquets serveur
export const challengeIdOf = (packet) => packet?.challengeId;

// Valeurs possibles de `reason` dans CHALLENGE_ACCEPTED / DECLINED / CANCELLED / EXPIRED
export const CHALLENGE_REASON = {
	ACCEPTED: 'accepted',
	DECLINED: 'declined',
	CANCELLED: 'cancelled',
	EXPIRED: 'expired',
	DISCONNECTED: 'disconnected',
	IN_BATTLE: 'in_battle',
	CHALLENGER_TEAM_INVALID: 'challenger_team_invalid',
};

// Valeurs possibles de view.phase
export const BATTLE_PHASE = {
	WAITING_ACTIONS: 'waiting_actions',
	FORCED_SWITCH: 'forced_switch',
	FINISHED: 'finished',
};

// Texte à afficher pour une erreur du state (paquet ERROR du serveur ou erreur locale).
// Le serveur met le texte dans `status`, mais on se protège si ce champ manque : mieux vaut un
// message générique qu'un <p> vide (l'erreur existe mais l'utilisateur ne voit rien).
export const errorMessage = (error) => {
	if (typeof error?.status === 'string') return error.status;
	if (typeof error?.message === 'string') return error.message;
	return error?.code ? `Erreur ${error.code}` : 'Erreur inconnue';
};
