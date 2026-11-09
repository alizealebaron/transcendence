/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   PlayerScore.jsx                                    :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: tcolson <tcolson@student.42.fr>            +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2026/10/12 14:15:59 by tcolson           #+#    #+#             */
/*   Updated: 2026/10/27 12:25:22 by tcolson          ###   ########.fr       */
/*                                                                            */
/* ************************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import '../molecules.css';
import React from 'react';
import Text from '../../atoms/text/Text';
import Avatar from '../../atoms/image/Avatar';

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const PlayerScore = ({user, place}) => {
    
    let grad, trophy
    if (place === 1) {
        grad = "gold-grad"
        // trophy = Gold;
    } else if (place === 2) {
        grad = "silver-grad"
        // trophy = Silver;
    } else if (place === 3) {
        grad = "bronze-grad"
        // trophy = Bronze;
    }

    if (place < 4) {
        return (
        <div className="flex w-full max-w-md gap-5 items-center justify-center">
            <Text text={place + "."} class_css={`text-2xl py-2 bg-linear-to-br ${grad} bg-clip-text text-transparent`}/>
            <Avatar class_css="w-10" user_avatar={user.user_avatar}/>
            <Text text={user.user_name} class_css={`truncate w-full bg-linear-to-br ${grad} bg-clip-text text-transparent`}/>
            <Text text={user.user_elo}/>
        </div>
        );
    } else {
        return (
        <div className="flex w-full max-w-md gap-5 items-center justify-center">
            <Text text={place + "."} class_css={`text-2xl py-2`}/>
            <Avatar class_css="w-10" user_avatar={user.user_avatar}/>
            <Text text={user.user_name} class_css="w-full"/>
            <Text text={user.user_elo}/>
        </div>
        );
    }
};
 
export default PlayerScore;