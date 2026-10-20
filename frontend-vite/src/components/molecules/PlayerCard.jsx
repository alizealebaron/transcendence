/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   PlayerCard.jsx                                     :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: tcolson <tcolson@student.42.fr>            +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2026/10/20 14:19:14 by tcolson           #+#    #+#             */
/*   Updated: 2026/10/20 15:24:39 by tcolson          ###   ########.fr       */
/*                                                                            */
/* ************************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import './molecules.css';
import React from 'react';
import Text from '../atoms/Text';
import Avatar from '../atoms/Avatar';

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const PlayerCard = ({user}) => {
    return (
        <div className="flex flex-col w-full max-w-md gap-5 items-center cont-blue justify-center h-150">
            <Avatar class_css="w-20" user_avatar={user?.user_avatar}/>
            <Text text={user?.user_name}/>
            <Text text={user?.user_elo}/>
        </div>
    );
};
 
export default PlayerCard;