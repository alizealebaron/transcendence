/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   Podium.jsx                                         :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: tcolson <tcolson@student.42.fr>            +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2026/10/26 12:52:03 by tcolson           #+#    #+#             */
/*   Updated: 2026/10/28 11:15:24 by tcolson          ###   ########.fr       */
/*                                                                            */
/* ************************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import PlayerCard from '../../molecules/leaderboard/PlayerCard';

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

const Podium = ({user1, user2, user3}) => {

	return (
		<div className='relative isolate z-0 w-full'>
            <div className='flex flex-row justify-center items-end gap-1 w-full overflow-x-clip min-h-[100px] pb-5'>
                {user2 && (<div className='h-[415px] md:h-[580px] flex'>
                    <PlayerCard user={user2} place='2'/>
                </div>)}
                {user1 && (<div className='h-[430px] md:h-[600px] flex z-10'>
                    <PlayerCard user={user1} place='1'/>
                </div>)}
                {user3 && (<div className='h-[400px] md:h-[560px] flex'>
                    <PlayerCard user={user3} place='3'/>
                </div>)}
            </div>
        </div>
    );
};

export default Podium;