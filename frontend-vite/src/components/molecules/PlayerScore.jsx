/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   PlayerScore.jsx                                    :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: tcolson <tcolson@student.42.fr>            +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2026/10/12 14:15:59 by tcolson           #+#    #+#             */
/*   Updated: 2026/10/20 15:21:59 by tcolson          ###   ########.fr       */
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

const PlayerScore = ({user}) => {
    
    return (
        <div className="flex w-full max-w-md gap-5 items-center justify-center">
            <Avatar class_css="w-10" user_avatar={user.user_avatar}/>
            <Text text={user.user_name} class_css="w-full"/>
            <Text text={user.user_elo}/>
        </div>
    );
};
 
export default PlayerScore;