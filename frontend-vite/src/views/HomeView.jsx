/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* HomeView.jsx                                      :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/01 16:33:46 by alebaron        #+#    #+#              */
/* Updated: 2026/11/01 15:23:44 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import Header from '../components/template/Header';
import EcureuilNavigation from '../components/template/EcureuilNavigation';
import Footer from '../components/template/Footer';

/* +---------------------------------------------------------------------+ */
/* |                               View                                  | */
/* +---------------------------------------------------------------------+ */

export default function HomeView() 
{
	return (
		<div className="flex flex-col min-h-screen">
			<Header />
			<main className="flex flex-col flex-1">
				<EcureuilNavigation />
			</main>
			<Footer />
		</div>
	);
}