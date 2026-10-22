/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   PlayerCard.jsx                                     :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: tcolson <tcolson@student.42.fr>            +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2026/10/20 14:19:14 by tcolson           #+#    #+#             */
/*   Updated: 2026/10/22 15:39:01 by tcolson          ###   ########.fr       */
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
    let cont, grad, light_grad, backlight
    if (place === '1') {
        cont = "cont-gold"
        grad = "gold-grad"
        light_grad = "light-gold-grad"
        backlight = "bg-[#FADA5B]"
    } else if (place === '2') {
        cont = "cont-silver"
        grad = "silver-grad"
        light_grad = "light-silver-grad"
        backlight = "bg-[#EBEAEA]"
    } else if (place === '3') {
        cont = "cont-bronze"
        grad = "bronze-grad"
        light_grad = "light-bronze-grad"
        backlight = "bg-[#F58336]"
    } else {
        cont = "cont-blue"
        grad = "blue-grad"
        light_grad = "light-blue-grad"
        backlight = "bg-[#FADA5B]"
    }

    return (
        <div className='grid z-70 max-w-xl grid-cols-1 grid-rows-1 justify-items-center p-8'>
            {/* trophy + avatar header */}
            <div className="grid min-h[400px] w-full max-w-xl grid-cols-1 grid-rows-1 items-center p-8 translate-y-8">
                {/* trophy */}
                <div className="col-start-1 row-start-1 w-3/4 -translate-x-2 place-self-center-left z-0">
                    <Image img={Trophy}/>
                </div>

                {/* avatar */}
                <div className="col-start-1 row-start-1 w-2/5 h-1/10 place-self-center z-10 shadow-2xl">
                    <div className={`rounded-full bg-linear-to-br ${grad} p-[5px] md:p-[6px] shadow-xl`}>
                        <Avatar class_css="rounded-full" user_avatar={user?.user_avatar}/>
                    </div>
                </div>

                {/* place */}
                <div className="col-start-1 row-start-1 md:translate-y-13/10 translate-y-17/10 z-20 place-self-center">
                    <Text text={place} class_css={`text-[30px] md:text-[70px] bg-linear-to-br ${grad} bg-clip-text text-transparent`}/>
                </div>
            </div>

            {/* data card */}
            <div className={`flex flex-col w-2/5 h-6/5 justify-between items-center ${cont}`}>
                <div className='flex flex-col items-center justify-center'>
                    <Text text={user?.user_name} class_css={`text-[25px] md:text-[30px] bg-linear-to-br ${grad} bg-clip-text text-transparent underline`}/>
                    <Text text={user?.user_elo} class_css={`text-[30px] md:text-[40px] bg-linear-to-br ${grad} bg-clip-text text-transparent`}/>
                </div>
                <div className='flex flex-col gap-3 justify-center items-center'>
                    <div className={`${backlight} rounded pl-2 pr-2 md:pl-5 md:pr-5 shadow-xl`}>
                        <Text text={"Wins: " + user?.user_win} class_css={`text-[14px] md:text-[25px] bg-linear-to-br ${grad} bg-clip-text text-transparent`}/>
                    </div>
                    <div className={`${backlight} rounded pl-2 pr-2 md:pl-5 md:pr-5 shadow-xl`}>
                        <Text text={"Loses: " + user?.user_loose} class_css={`text-[14px] md:text-[25px] bg-linear-to-br ${grad} bg-clip-text text-transparent`}/>
                    </div>
                </div>
            </div>
        </div>
    );
};
 
export default PlayerCard;