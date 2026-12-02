/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* DebugView.jsx                                     :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/12 11:14:27 by alebaron        #+#    #+#              */
/* Updated: 2026/11/09 16:49:59 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import Header from '../components/template/Header';
import DebugComponent from '../components/template/DebugComponent';
import Footer from '../components/template/Footer';


/* +---------------------------------------------------------------------+ */
/* |                               View                                  | */
/* +---------------------------------------------------------------------+ */

export default function DebugView() {
	return (
		<div className="flex flex-col min-h-screen">
			<Header />
			<div className="flex-1 px-1 py-3 md:p-5">
				<DebugComponent />
			</div>
			<Footer />
		</div>
	);
}