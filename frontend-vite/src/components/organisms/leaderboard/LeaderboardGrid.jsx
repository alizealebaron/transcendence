/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   LeaderboardGrid.jsx                                :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: tcolson <tcolson@student.42.fr>            +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2026/10/12 14:29:27 by tcolson           #+#    #+#             */
/*   Updated: 2026/10/28 11:14:30 by tcolson          ###   ########.fr       */
/*                                                                            */
/* ************************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React, { useMemo } from 'react';
import PlayerScore from '../../molecules/leaderboard/PlayerScore';
import Subtitle from '../../atoms/text/Subtitle';
import Podium from './Podium';
import { useTranslation } from 'react-i18next';
import { useGetUsers } from "../../../hooks/api/useUser";

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

import bg from "../../../assets/background/n.png";

// Nombre maximums de résultats affichés
const MAX_SEARCH_RESULTS = 15;

const LeaderboardGrid = () => {

	const { data, error, loading, refetch } = useGetUsers();
	const { t } = useTranslation();
	
	// Copie, tri décroissant par elo, puis on garde les N premiers.
	// useMemo : recalculé seulement quand `data?.users` change.
	// Il vaut mieux faire ça et ne pas modifier data directement car pourrait poser problème avec tanstack
	const topUsers = useMemo(() => {
		const users = data?.users;
		if (!Array.isArray(users)) return [];

		return [...users]
			.sort((a, b) => b.user_elo - a.user_elo)
			.slice(0, MAX_SEARCH_RESULTS);
	}, [data?.users]);

	if (loading) return <p>Chargement en cours...</p>;
	if (error) return <p>Erreur {error.status} : {error.message}</p>;

	return (
		<div className="flex-1 flex items-center justify-center bg-cover bg-center bg-no-repeat"
			style={{ backgroundImage: `url(${bg})` }}>
			<div className="flex flex-col justify-center items-center w-full py-2 px-5">

				<Subtitle class_css="font-stormgust bg-blue1 border-2 border-yell3 rounded py-2 px-4 mb-6 text-5xl md:text-6xl text-whit1 block text-center" text={t('navigation.leaderboard')}/>

				<div className="flex flex-col md:flex-row items-center justify-center gap-6 w-full">

					{/* Podium */}
					<div className="w-full md:w-1/2 flex justify-center">
						<Podium user1={topUsers[0]} user2={topUsers[1]} user3={topUsers[2]}/>
					</div>

					{/* Classement : hauteur = écran - header - footer - titre - marges */}
					<ol className="flex flex-col items-center cont-blue gap-3 divide-y divide-yell1 w-full md:w-1/2 max-h-[50dvh] md:max-h-[calc(100dvh-20rem)] overflow-y-auto">
						{topUsers.length > 0 ? (
							topUsers.map((user, index) => (
								<li
									key={user.user_name}
									className="big-btn btn-blue flex gap-3 w-full borderBottom-2 cursor-pointer"
									onClick={() => window.location.href = `/profile/${user.user_name}`}
								>
									<PlayerScore user={user} place={index + 1}/>
								</li>
							))
						) : (
							<li className="text-center p-2">{t("common.no_result")}</li>
						)}
					</ol>

				</div>
			</div>
		</div>
	);
};
 
export default LeaderboardGrid;