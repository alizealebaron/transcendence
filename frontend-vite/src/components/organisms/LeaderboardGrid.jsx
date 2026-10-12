/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   LeaderboardGrid.jsx                                :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: tcolson <tcolson@student.42.fr>            +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2026/10/12 14:29:27 by tcolson           #+#    #+#             */
/*   Updated: 2026/10/12 15:39:02 by tcolson          ###   ########.fr       */
/*                                                                            */
/* ************************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import PlayerScore from '../molecules/PlayerScore';
import Title from '../atoms/Title';
import { useTranslation } from 'react-i18next';
/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

import imgUrl from "../../assets/background/gardevoir.jpg";

const wallpapers = [
    imgUrl
];

const LeaderboardGrid = () => {
    const { t } = useTranslation();
    return (
    <div className="flex items-center justify-center min-h-[89vh] bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${wallpapers[Math.floor(Math.random() * wallpapers.length)]})` }}>
        <h1>{t('navigation.leaderboard')}</h1>
    </div>
    );
};
 
export default LeaderboardGrid;