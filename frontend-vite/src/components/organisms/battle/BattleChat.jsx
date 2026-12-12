/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* BattleChat.jsx                                    :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/12/12 09:47:56 by alebaron        #+#    #+#              */
/* Updated: 2026/12/12 09:49:39 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React, { useEffect, useMemo, useRef } from 'react';
import { useTranslation } from 'react-i18next';

import { useBattleView } from '../../../hooks/battle/useBattleView';
import { buildBattleLog } from '../../../adapters/battleLogAdapter';

/* +---------------------------------------------------------------------+ */
/* |                             Constantes                              | */
/* +---------------------------------------------------------------------+ */

// Style de chaque type de ligne
const LINE_STYLE = {
	move:   "mt-2 font-bold",
	detail: "opacity-75",
	good:   "text-green-400",
	bad:    "text-red-300",
	crit:   "text-yellow-300",
	switch: "italic",
	faint:  "font-bold text-error",
	win:    "mt-2 font-bold text-base",
};

// En dessous de cette distance (px) du bas, on considère que l'utilisateur "suit" le chat
const STICK_THRESHOLD = 60;

/* +---------------------------------------------------------------------+ */
/* |                              Component                              | */
/* +---------------------------------------------------------------------+ */

/*
** events : state.events de useBattle() (tous les events depuis le début du combat, dans l'ordre)
*/
const BattleChat = ({ events }) => {

	const { t } = useTranslation();
	const battle = useBattleView();
	const myUserId = battle?.me.userId;

	// Recalculé si les events changent, ou si la langue change (t change alors) : le journal se retraduit tout seul
	const turns = useMemo(() => buildBattleLog(events, { t, myUserId }), [events, t, myUserId]);

	// Défilement automatique vers le bas, SAUF si l'utilisateur est remonté lire d'anciens tours
	const scrollRef = useRef(null);
	const stickToBottom = useRef(true);

	const handleScroll = () => {
		const el = scrollRef.current;
		stickToBottom.current = el.scrollHeight - el.scrollTop - el.clientHeight < STICK_THRESHOLD;
	};

	useEffect(() => {
		const el = scrollRef.current;
		if (el && stickToBottom.current) el.scrollTop = el.scrollHeight;
	}, [events.length]);

	return (
		<div
			ref={scrollRef}
			onScroll={handleScroll}
			className="bg-blue1/60 min-h-[21vh] max-h-[40vh] md:absolute md:inset-0 md:min-h-0 md:max-h-none overflow-y-auto p-3 text-sm"
		>
			{turns.length === 0 && <p className="italic opacity-75">{t('battle.log.empty')}</p>}

			{turns.map(({ turn, lines }) => (
				<div key={turn}>
					<p className="mt-4 mb-1 border-b border-whit1/30 text-xl font-bold opacity-80">{t('battle.log.turn', { turn })}</p>
					{lines.map((line, i) => (
						<p key={i} className={LINE_STYLE[line.kind]}>{line.text}</p>
					))}
				</div>
			))}
		</div>
	);
};

export default BattleChat;