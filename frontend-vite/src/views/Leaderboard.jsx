/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   Leaderboard.jsx                                    :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: tcolson <tcolson@student.42.fr>            +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2026/10/12 14:28:12 by tcolson           #+#    #+#             */
/*   Updated: 2026/10/26 13:00:30 by tcolson          ###   ########.fr       */
/*                                                                            */
/* ************************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import Header from '../components/template/Header';
import LeaderboardGrid from '../components/organisms/leaderboard/LeaderboardGrid';
import Footer from '../components/template/Footer';

/* +---------------------------------------------------------------------+ */
/* |                               View                                  | */
/* +---------------------------------------------------------------------+ */

export default function Leaderboard() 
{
	return (
		<div className="flex flex-col min-h-screen">
			<Header />
			<main className="flex flex-col flex-1">
				<LeaderboardGrid />
			</main>
			<Footer />
		</div>
	);
}