/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   LeaderboardGrid.jsx                                :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: tcolson <tcolson@student.42.fr>            +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2026/10/12 14:29:27 by tcolson           #+#    #+#             */
/*   Updated: 2026/10/20 15:26:16 by tcolson          ###   ########.fr       */
/*                                                                            */
/* ************************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import PlayerScore from '../molecules/PlayerScore';
import Subtitle from '../atoms/Subtitle';
import { useTranslation } from 'react-i18next';
import { useGetUser } from "../../hooks/useUser";
import { useGetUsers } from "../../hooks/useUser";
/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

import bg from "../../assets/background/n.png";
import MoonBall from '../../assets/icones/Moon_Ball.png';

const LeaderboardGrid = () => {

    const { data, error, loading, refetch } = useGetUsers();
    // const { data, error, loading, refetch } = useGetUser(2);
    const { t } = useTranslation();

    console.log(data)
    
    if (loading) return <p>Chargement en cours...</p>;
    if (error) return <p>Erreur {error.status} : {error.message}</p>;
    
    var users = data?.users;

    users?.sort(function(a, b) {
        var keyA = a.user_elo,
            keyB = b.user_elo;

        if (keyA < keyB) return 1;
        if (keyA > keyB) return -1;
        return 0;
    });

    return (
    <div className="flex items-center justify-center min-h-[89vh] bg-cover bg-center bg-no-repeat"
         style={{ backgroundImage: `url(${bg})` }}>
        <div className="flex flex-col gap-6 justify-center items-center w-full max-w-md px-5 py-5">
            <Subtitle class_css="font-stormgust text-6xl md:text-7xl text-blue1 block" text={t('navigation.leaderboard')}/>
            <ol list-decimal list-inside className="flex flex-col items-center max-w-md cont-blue gap-3 divide-y divide-yell1 w-100">
            {
                users?.map((user, index) => {
                    return <li key={user.user_name} className="big-btn btn-blue flex gap-3 w-full borderBottom-2" onClick={() => window.location.href='/profile'}>
                            <span className="text-2xl py-2">{index + 1}.</span>
                            <PlayerScore user={user}/>
                        </li>
                })
            }
            </ol>
        </div>
    </div>
    );
};
 
export default LeaderboardGrid;