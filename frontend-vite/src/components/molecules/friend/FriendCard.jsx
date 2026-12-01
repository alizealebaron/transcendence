/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* FriendCard.jsx                                    :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/29 11:33:30 by alebaron        #+#    #+#              */
/* Updated: 2026/10/29 13:39:18 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import '../molecules.css';
import React from 'react';
import Text from '../../atoms/text/Text';
import BorderedAvatar from '../image/BorderedAvatar';


/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const FriendCard = ({ user, children }) => {
    return (
        <div className="flex items-center justify-between gap-5 border-blue0 rounded border-2 bg-blue1 py-1 px-2">
            <div className="flex items-center gap-5">
                <BorderedAvatar class_css="border-avatar border-avatar-blue w-12" user={user}/>
				<a href={"/profile/" + user.user_name}>
                	<Text class_css="w-25 md:w-60 font-bold" text={user.user_name}/>
				</a>
            </div>
            <div>
                {children}
            </div>
        </div>
    );
};

export default FriendCard;