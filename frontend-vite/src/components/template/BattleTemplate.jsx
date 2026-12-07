/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   BattleFrame.jsx                                    :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: tcolson <tcolson@student.42.fr>            +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2026/10/28 11:43:15 by tcolson           #+#    #+#             */
/*   Updated: 2026/10/30 15:06:08 by tcolson          ###   ########.fr       */
/*                                                                            */
/* ************************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

// React
import React, { useEffect } from 'react';

// Hook
import { useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import { useBattle } from '../../hooks/battle/BattleProvider';
import { useBattleView } from '../../hooks/battle/useBattleView';
import { useSession } from '../../hooks/api/useSession';
import BattleOption from '../organisms/battle/BattleOption';

// Icones
import { GiCrossMark } from "react-icons/gi";

import FightFrame from '../organisms/battle/FightFrame';

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

// Tout comme la BuilderView, cette entité risque d'être intankable, je vais donc essayer de la commenter le plus possible
const BattleTemplate = () => {

	// === Déclaration des hooks === //
	const { t } = useTranslation();
	const navigate = useNavigate();
	const { user } = useSession();
	const { connected, error, opponentConnected, sendAttack, sendSwitch, forfeit, refreshBattleState, leaveBattle, dismissError } = useBattle();
	const battle = useBattleView(); // null tant qu'on n'a pas reçu de combat

	// Dès que le socket est ouvert, on redemande l'état du combat (ex: F5 en plein combat)
	useEffect(() => { if (connected) refreshBattleState(); }, [connected, refreshBattleState]);

	// === Déclaration des méthodes de gestion de combat === //

	// atk_slot vient directement du serveur (1 à 4)
	const handleClickAttack = (atk) => {
		sendAttack(atk.atk_slot);
	}

	// pkm_index = position du pokémon dans le tableau team = le toIndex attendu par le serveur
	// TODO: À revoir avec le backend : toIndex part-il de 0 (comme activeIndex) ?
	const handleClickPokemon = (pkm) => {
		sendSwitch(pkm.pkm_index);
	}

	// Gestion du forfait
	const handleClickForfeit = () => {
		forfeit();
	}

	// Fin de combat : on oublie le combat et on retourne au menu
	const handleLeave = () => {
		leaveBattle();
		navigate('/');
	}

	// === Cas particuliers === //

	// Le serveur répond 404 : aucun combat en cours pour nous -> inutile de rester ici.
	// (effet et pas dans le rendu : on ne modifie pas un état pendant un rendu)
	const noBattle = !battle && error?.code === 404;
	useEffect(() => {
		if (!noBattle) return;
		dismissError();
		navigate('/', { replace: true });
	}, [noBattle, dismissError, navigate]);

	if (noBattle) return null;
	if (!battle) return <div className="m-auto">{t("common.loading")}</div>;

	// Résultat affiché à la fin : victoire, défaite ou match nul (winner null)
	const result = battle.winner == null ? "draw" : battle.winner === battle.me.userId ? "win" : "lose";
	const resultLabel = {
		win: t("battle.result.win"),
		lose: t("battle.result.lose"),
		draw: t("battle.result.draw"),
	}[result];

	// === Return du component principal === //
	return (
		<div className="flex flex-col grow w-full md:min-h-0 md:grid md:grid-cols-[minmax(0,7fr)_minmax(0,3fr)] md:grid-rows-[minmax(0,1fr)_auto]">

			{/* Écran de bagarre : toute la largeur, prend la hauteur restante */}
			<div className="flex flex-col bg-red-600/30 min-h-[30vh] md:min-h-0 md:col-start-1 md:row-start-1">
				<FightFrame
					user={user?.user_name ?? "You"}
					opponent={`${t("battle.player")} #${battle.opponent.userId}`}
					user_team={battle.me.team}
					opp_team={battle.opponent.team}
					user_active={battle.me.active}
					opp_active={battle.opponent.active}
				/>
			</div>

			{/* Chat : colonne de droite, sur les 2 lignes */}
			<div className="bg-pink-600/30 min-h-[21vh] md:min-h-0 md:col-start-2 md:row-start-1 md:row-span-2">
				Ecran de chat
			</div>

			{/* Boutons : hauteur automatique selon le contenu */}
			<div className="min-h-[36vh] md:min-h-0 md:col-start-1 md:row-start-2 flex flex-col items-center gap-3 pb-3">

				{/* Messages d'état */}
				{!opponentConnected && <p className="text-center">{t("battle.opponent_disconnected", "Adversaire déconnecté, en attente de son retour...")}</p>}
				{error && (
					<p className="text-center text-error cursor-pointer" onClick={dismissError}>
						{error.status}
					</p>
				)}

				{battle.isFinished ? (
					<>
						<p className="text-xl font-bold">{resultLabel}</p>
						<button
							type="button"
							onClick={handleLeave}
							className="px-4 py-2 rounded bg-blue5 text-blue0 border-2 border-blue1 hover:brightness-90 hover:cursor-pointer"
						>
							{t("battle.options.leave", "Retour au menu")}
						</button>
					</>
				) : (
					<>
						{battle.isWaiting && <p className="text-center">{t("battle.waiting", "En attente de l'adversaire...")}</p>}
						<BattleOption
							is_waiting={battle.isWaiting}
							must_switch={battle.mustSwitch}
							lst_attacks={battle.me.active?.pkm_attacks ?? []}
							lst_pkms={battle.me.team}
							handleClickAttack={handleClickAttack}
							handleClickSwitch={handleClickPokemon}
						/>
						<button
							type="button"
							onClick={() => handleClickForfeit()}
							className="flex items-center gap-2 px-4 py-2 rounded bg-error text-blue0 border-2 border-error1 hover:brightness-90 hover:cursor-pointer"
						>
							<GiCrossMark />
							<span>{t("battle.options.forfeit")}</span>
						</button>
					</>
				)}
			</div>

		</div>
	);

};

export default BattleTemplate;

// const BattleTemplate = () => {
	
// 	const isfinished = false
	
// 	let buttonDiv
	
// 	if (isfinished) {
// 		buttonDiv = (
// 			// leave and rematch buttons
// 			<div className='flex gap-3'>
// 				<LinkButton class_css='btn-whit w-30' label='Back to menu' onclick={() => window.location.href='/'}/>
// 				<LinkButton class_css='btn-whit w-30' label='Rematch'/>
// 			</div>
// 		)
// 	} else {
// 		buttonDiv = (
// 			<div>
// 				{/* attack buttons */}
// 				<div className='grid grid-cols-2 md:grid-cols-4 gap-3'>
// 					<AttackButton attack={charge}/>
// 					<AttackButton attack={surf}/>
// 					<AttackButton attack={thunder}/>
// 					<AttackButton attack={fire_punch}/>
// 				</div>
// 				{/* ff button */}
// 				<LinkButton />
// 			</div>
// 		)
// 	}
	
// 	return (
// 	<div className='flex flex-col items-center justify-top min-h-[89vh] bg-cover bg-center bg-no-repeat pt-5 gap-3'>
// 		{/* fight render */}
// 		<FightFrame />
// 		{buttonDiv}
		
// 		{/* in game chat */}
// 		<Chat />
// 	</div>
// 	);
// };
 
// export default BattleTemplate;