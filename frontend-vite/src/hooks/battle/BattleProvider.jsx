/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* BattleProvider.jsx                                :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/12/07 10:11:44 by alebaron        #+#    #+#              */
/* Updated: 2026/12/07 10:11:45 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React, { createContext, useContext, useEffect, useMemo, useReducer, useRef } from 'react';
import { useNavigate } from 'react-router';

import { useSession } from '../api/useSession';
import { battleSocket } from '../../services/battleSocket';
import * as battleService from '../../services/battleService';
import { SERVER_PACKET, BATTLE_PHASE } from '../../services/battleProtocol';
import { battleReducer, initialBattleState } from './battleReducer';

/* +---------------------------------------------------------------------+ */
/* |                              Contexte                               | */
/* +---------------------------------------------------------------------+ */

const BattleContext = createContext(null);

// Chemin de la page de combat (à garder identique à la route dans index.jsx)
const BATTLE_ROUTE = '/battle';

// Tous les types de paquets que le reducer sait traiter
const KNOWN_PACKETS = new Set(Object.values(SERVER_PACKET));

/* +---------------------------------------------------------------------+ */
/* |                              Provider                               | */
/* +---------------------------------------------------------------------+ */

// À monter UNE fois, haut dans l'arbre (voir RootLayout) : un challenge peut arriver sur n'importe
// quelle page, et la connexion doit survivre quand on change de page.
export function BattleProvider({ children })
{
	const { isAuthenticated } = useSession();
	const navigate = useNavigate();
	const [state, dispatch] = useReducer(battleReducer, initialBattleState);

	// Ref pour que le callback de (re)connexion voie toujours si on est en combat, sans se ré-abonner
	const inBattleRef = useRef(false);
	// "En combat" = on a une vue ET elle n'est pas finie (c'est ce qui justifie de resynchroniser)
	const inBattle = state.view !== null && state.view.phase !== BATTLE_PHASE.FINISHED;
	inBattleRef.current = inBattle;

	// Connexion / abonnement : seulement si on est connecté (le cookie de session sert d'auth au websocket)
	useEffect(() => {
		if (!isAuthenticated) {
			dispatch({ type: 'RESET' });
			return;
		}

		const offStatus = battleSocket.onStatus((status, { reconnect }) => {
			dispatch({ type: 'STATUS', connected: status === 'open' });

			// Après une coupure en plein combat, on a pu rater des paquets : on redemande l'état complet
			if (status === 'open' && reconnect && inBattleRef.current) {
				try { battleService.requestBattleState(); } catch { /* retentera à la prochaine reconnexion */ }
			}
		});

		const offPackets = battleSocket.subscribe((packet) => {
			// En dev seulement : un paquet CHALLENGE_* / BATTLE_* que le reducer ne connaît pas serait ignoré
			// en silence (c'est le piège classique de "je n'ai aucun message d'erreur"). Là, on le voit en console.
			if (import.meta.env.DEV && /^(CHALLENGE|BATTLE)_/.test(packet.type) && !KNOWN_PACKETS.has(packet.type)) {
				console.warn('[battle] paquet non géré :', packet);
			}
			dispatch({ type: 'PACKET', packet });
			// Effet de bord "navigation" : ce n'est pas du state, donc ça se fait ici et pas dans le reducer
			if (packet.type === SERVER_PACKET.BATTLE_START) navigate(BATTLE_ROUTE);
		});

		// Le socket est peut-être DÉJÀ ouvert (ex: le chat l'a ouvert avant nous) : dans ce cas aucun événement
		// "open" ne viendra, il faut lire l'état à la main
		dispatch({ type: 'STATUS', connected: battleSocket.isOpen() });

		return () => {
			offPackets();
			offStatus();
		};
	}, [isAuthenticated, navigate]);

	// Les actions : chaque appel au service est protégé, une erreur (socket coupé...) finit dans state.error
	const actions = useMemo(() => {
		const run = (fn) => {
			try { fn(); return true; }
			catch (e) { dispatch({ type: 'LOCAL_ERROR', message: e.message }); return false; }
		};

		return {
			sendChallenge:          (to, teamId)          => run(() => battleService.sendChallenge(to, teamId)),
			cancelChallenge:        (challengeId)         => run(() => battleService.cancelChallenge(challengeId)),
			declineChallenge:       (challengeId)         => run(() => battleService.declineChallenge(challengeId)),
			acceptChallenge:        (challengeId, teamId) => run(() => battleService.acceptChallenge(challengeId, teamId)),
			joinQueue:              (teamId)              => run(() => battleService.startqueue(teamId)),
			leaveQueue:             ()                    => run(() => battleService.endqueue()),
			sendAttack:             (slot)                => run(() => battleService.sendAttack(slot)),
			sendStruggle:           ()                    => run(() => battleService.sendStruggle()),
			sendSwitch:             (toIndex)             => run(() => battleService.sendSwitch(toIndex)),
			refreshBattleState:     ()                    => run(() => battleService.requestBattleState()),
			forfeit:                ()                    => run(() => battleService.sendForfeit()),
			leaveBattle:            ()                    => dispatch({ type: 'LEAVE_BATTLE' }),
			dismissError:           ()                    => dispatch({ type: 'DISMISS_ERROR' }),
			dismissChallengeResult: ()                    => dispatch({ type: 'DISMISS_CHALLENGE_RESULT' }),
		};
	}, []);

	const value = useMemo(() => ({ ...state, inBattle, ...actions }), [state, inBattle, actions]);

	return <BattleContext.Provider value={value}>{children}</BattleContext.Provider>;
}

/* +---------------------------------------------------------------------+ */
/* |                                Hook                                 | */
/* +---------------------------------------------------------------------+ */

// Le seul point d'entrée pour les components : const { incomingChallenges, sendChallenge, ... } = useBattle();
export function useBattle()
{
	const ctx = useContext(BattleContext);
	if (!ctx) throw new Error('useBattle doit être utilisé dans une <BattleProvider>');
	return ctx;
}
