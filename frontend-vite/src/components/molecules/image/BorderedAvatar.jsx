/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* BorderedAvatar.jsx                                :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/21 17:31:13 by alebaron        #+#    #+#              */
/* Updated: 2026/11/03 09:54:04 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import '../molecules.css';
import React from 'react';
import Avatar from '../../atoms/image/Avatar';

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const BorderedAvatar = ({ class_css, user, children }) => {

	return (
		<div className="relative w-fit m-auto">
			<Avatar user_avatar={user.user_avatar} class_css={class_css} />
			{children && (
				<div className="absolute bottom-0 right-0">
					{children}
				</div>
			)}
		</div>
	);

};

export default BorderedAvatar;