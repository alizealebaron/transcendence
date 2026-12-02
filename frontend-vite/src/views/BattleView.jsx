/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   BattleView.jsx                                     :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: tcolson <tcolson@student.42.fr>            +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2026/10/28 11:40:16 by tcolson           #+#    #+#             */
/*   Updated: 2026/10/28 11:48:30 by tcolson          ###   ########.fr       */
/*                                                                            */
/* ************************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import Header from '../components/template/Header';
import Footer from '../components/template/Footer';
import BattleTemplate from '../components/template/BattleTemplate';

/* +---------------------------------------------------------------------+ */
/* |                               View                                  | */
/* +---------------------------------------------------------------------+ */

export default function BattleView() {
	return (
		<div className="flex flex-col min-h-screen">
			<Header />
			<div className="flex-1 flex flex-col min-w-0">
				<BattleTemplate />
			</div>
			<Footer />
		</div>
	);
}