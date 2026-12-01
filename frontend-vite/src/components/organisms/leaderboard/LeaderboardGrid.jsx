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

import React from 'react';
import PlayerScore from '../../molecules/leaderboard/PlayerScore';
import Subtitle from '../../atoms/text/Subtitle';
import Podium from './Podium';
import { useTranslation } from 'react-i18next';
import { useGetUsers } from "../../../hooks/api/useUser";

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

import bg from "../../../assets/background/n.png";

const LeaderboardGrid = () => {

	const { data, error, loading, refetch } = useGetUsers();
	const { t } = useTranslation();
	
	if (loading) return <p>Chargement en cours...</p>;
	if (error) return <p>Erreur {error.status} : {error.message}</p>;

	data?.users.sort(function(a, b) {
		var keyA = a.user_elo,
			keyB = b.user_elo;

		if (keyA < keyB) return 1;
		if (keyA > keyB) return -1;
		return 0;
	});

	return (
	<div className="flex items-center justify-center min-h-[89vh] bg-cover bg-center bg-no-repeat"
		style={{ backgroundImage: `url(${bg})` }}>
		<div className="flex flex-col justify-center items-center w-full p-5">
			<Subtitle class_css="font-stormgust bg-blue1 border-2 border-yell3 rounded py-2 px-4 text-6xl md:text-7xl text-whit1 block translate-y-5 text-center" text={t('navigation.leaderboard')}/>
			<Podium user1={data?.users[0]} user2={data?.users[1]} user3={data?.users[2]}/>
			<ol className="flex flex-col items-center cont-blue gap-3 divide-y divide-yell1 w-full lg:w-1/2">
			{data?.users.length > 0 ? (
				data?.users.map((user, index) => {
					return <li key={user.user_name} className="big-btn btn-blue flex gap-3 w-full borderBottom-2 cursor-pointer" onClick={() => window.location.href=`/profile/${user?.user_name}`}>
						<PlayerScore user={user} place={index + 1}/>
					</li>
				})
			) : (
				<p className="text-center p-2">{t("common.no_result")}</p>
			)}
			</ol>
		</div>
	</div>
	);
};
 
export default LeaderboardGrid;