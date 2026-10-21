/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   PlayerCard.jsx                                     :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: tcolson <tcolson@student.42.fr>            +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2026/10/20 14:19:14 by tcolson           #+#    #+#             */
/*   Updated: 2026/10/21 12:50:45 by tcolson          ###   ########.fr       */
/*                                                                            */
/* ************************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import './molecules.css';
import React from 'react';
import Text from '../atoms/Text';
import Avatar from '../atoms/Avatar';
import Image from '../atoms/Image';
import Trophy from '../../assets/icones/trophy.png';

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const PlayerCard = ({user, place}) => {
    return (
        <div className="flex flex-col w-full max-w-md gap-5 items-center cont-blue justify-center h-150">
            <div className="grid min-h[400px] w-full max-w-xl grid-cols-1 grid-rows-1 items-center p-8">
                {/* trophy */}
                <div className="col-start-1 row-start-1 w-3/4 -translate-x-2 place-self-center-left z-0">
                    <Image img={Trophy}/>
                </div>

                {/* avatar */}
                <div className="col-start-1 row-start-1 w-2/5 h-1/10 place-self-center z-10 shadow-2xl">
                    <div className="rounded-full bg-linear-to-br gold-grad p-[5px] md:p-[6px]">
                        <Avatar class_css="rounded-full" user_avatar={user?.user_avatar}/>
                    </div>
                </div>

                {/* place */}
                <div className="col-start-1 row-start-1 translate-y-25 z-20 place-self-center shadow-2xl">
                    <Text text={place} class_css="text-[70px] bg-linear-to-br gold-grad bg-clip-text text-transparent"/>
                </div>
            </div>
            <Text text={user?.user_name}/>
            <Text text={user?.user_elo}/>
        </div>
    );
};
 
export default PlayerCard;