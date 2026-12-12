/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* battleService.js                                  :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/12/07 10:10:43 by alebaron        #+#    #+#              */
/* Updated: 2026/12/07 10:10:44 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import { battleSocket } from './battleSocket';
import { CLIENT_PACKET as C } from './battleProtocol';

/* +---------------------------------------------------------------------+ */
/* |                              Services                               | */
/* +---------------------------------------------------------------------+ */

// Même idée que friendService / teamService : une fonction par "requête".
// Ici ce sont des paquets websocket, donc pas de retour : la réponse arrive par le socket
// et est traitée par le reducer (voir hooks/battle/battleReducer.js).
// Toutes ces fonctions lèvent une erreur si le socket n'est pas connecté.

// --- Challenges ---
export const sendChallenge    = (to, teamId)          => battleSocket.send({ type: C.CHALLENGE_SEND, to, teamId });
export const cancelChallenge  = (challengeId)         => battleSocket.send({ type: C.CHALLENGE_CANCEL, challengeId });
export const declineChallenge = (challengeId)         => battleSocket.send({ type: C.CHALLENGE_DECLINE, challengeId });
export const acceptChallenge  = (challengeId, teamId) => battleSocket.send({ type: C.CHALLENGE_ACCEPT, challengeId, teamId });

// --- Combat ---
export const sendAttack         = (slot)            => battleSocket.send({ type: C.BATTLE_ACTION, actionType: 'move', slot });
export const sendSwitch         = (toIndex)         => battleSocket.send({ type: C.BATTLE_ACTION, actionType: 'switch', toIndex });
export const sendStruggle       = ()                => battleSocket.send({ type: C.BATTLE_ACTION, actionType: 'struggle'});
export const requestBattleState = ()                => battleSocket.send({ type: C.BATTLE_STATE });
export const sendForfeit        = ()                => battleSocket.send({ type: C.BATTLE_FORFEIT });

// --- Matchmaking ---
export const startqueue = (teamId) => battleSocket.send({ type: C.MATCHMAKING_JOIN, teamId });
export const endqueue   = (      ) => battleSocket.send({ type: C.MATCHMAKING_LEAVE });
