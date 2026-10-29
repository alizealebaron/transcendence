/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* BorderedAvatar.jsx                                :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/21 17:31:13 by alebaron        #+#    #+#              */
/* Updated: 2026/10/29 13:16:17 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import './molecules.css';
import React from 'react';
import Avatar from '../atoms/Avatar';

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const BorderedAvatar = ({class_css, user}) => {
	return (
		<div className="">
			<Avatar user_avatar={user.user_avatar} class_css={class_css}/>
		</div>
	);
};

export default BorderedAvatar;