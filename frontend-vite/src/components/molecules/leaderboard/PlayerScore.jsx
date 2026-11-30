/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   PlayerScore.jsx                                    :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: tcolson <tcolson@student.42.fr>            +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2026/10/12 14:15:59 by tcolson           #+#    #+#             */
/*   Updated: 2026/10/27 12:25:22 by tcolson          ###   ########.fr       */
/*                                                                            */
/* ************************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import '../molecules.css';
import React from 'react';
import Text from '../../atoms/text/Text';
import Avatar from '../../atoms/image/Avatar';
import BorderedAvatar from '../image/BorderedAvatar';

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const PlayerScore = ({ user, place }) => {
	const gradients = {
		1: "gold-grad",
		2: "silver-grad",
		3: "bronze-grad",
	};

	const grad = gradients[place];
	const gradText = grad
		? `bg-linear-to-br ${grad} bg-clip-text text-transparent`
		: "";

	const total = user.user_win + user.user_loose;
	const winrate = total > 0 ? Math.round((user.user_win / total) * 100) : null;

	return (
		<div className="flex w-full gap-4 items-center">

			<div className="w-10 shrink-0 text-center">
				<Text
					text={place + "."}
					class_css={`text-2xl py-2 tabular-nums ${gradText}`}
				/>
			</div>

			<div className="shrink-0">
				<BorderedAvatar
					user={user}
					class_css="border-avatar border-avatar-yell aspect-square w-15"
				/>
			</div>

			{/* Nom + stats */}
			<div className="flex flex-col flex-1 min-w-0">
				<Text text={user.user_name} class_css={`truncate ${gradText}`} />
				<div className="flex items-center gap-2 text-sm">
					<span className="text-green font-semibold">{user.user_win}V</span>
					<span className="text-whit1/40">-</span>
					<span className="text-error font-semibold">{user.user_loose}D</span>
					{winrate !== null && (
						<span className="text-whit1/60 hidden md:block">· {winrate}%</span>
					)}
				</div>
			</div>

			<div className="w-14 shrink-0 text-right">
				<Text text={user.user_elo} class_css="font-semibold tabular-nums" />
			</div>
		</div>
	);
};

export default PlayerScore;