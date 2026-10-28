/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* AddFriendLine.jsx                                 :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/27 16:28:15 by alebaron        #+#    #+#              */
/* Updated: 2026/10/27 16:38:37 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import './molecules.css';
import React from 'react';
import Avatar from '../atoms/Avatar';
import BorderedAvatar from './BorderedAvatar';
import Text from '../atoms/Text';

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const AddFriendLine = ({user}) => {
	return (
		<div className="flex items-center mx-1 my-4 gap-3">
			<BorderedAvatar class_css="border-avatar border-avatar-blue w-12" user={user}/>
			<Text class_css="w-60 font-bold" text={user.user_name}/>
		</div>
	);
};

export default AddFriendLine;