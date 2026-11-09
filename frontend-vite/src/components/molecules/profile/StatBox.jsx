/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* StatBox.jsx                                       :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/22 10:55:57 by alebaron        #+#    #+#              */
/* Updated: 2026/10/22 14:11:12 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import '../molecules.css';
import React from 'react';
import Text from '../../atoms/text/Text';

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const StatBox = ({stat, text, stat_css, class_css}) => (
	<div className={"border-2 rounded border-blue0 text-center bg-blue1 py-1 " + class_css}>
		<Text text={stat} class_css=""/>
		<Text text={text} class_css= {stat_css + " text-stat"}/>
	</div>
);

export default StatBox;