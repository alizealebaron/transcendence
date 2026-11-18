/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* BuilderView.jsx                                   :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/16 19:11:05 by alebaron        #+#    #+#              */
/* Updated: 2026/11/17 05:47:38 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';

import Header from '../components/template/Header';
import BuilderTemplate from '../components/template/BuilderTemplate';
import Footer from '../components/template/Footer';

/* +---------------------------------------------------------------------+ */
/* |                               View                                  | */
/* +---------------------------------------------------------------------+ */

export default function BuilderView() 
{
	return (
		<>
			<Header />
				<div className="min-h-[79vh] md:min-h-[88vh] p-5">
					<BuilderTemplate />
				</div>
			<Footer />
		</>
	);
}