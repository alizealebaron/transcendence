/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   Leaderboard.jsx                                    :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: tcolson <tcolson@student.42.fr>            +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2026/10/12 14:28:12 by tcolson           #+#    #+#             */
/*   Updated: 2026/10/26 13:00:30 by tcolson          ###   ########.fr       */
/*                                                                            */
/* ************************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import Header from '../components/organisms/Header';
import LeaderboardGrid from '../components/organisms/LeaderboardGrid';
import Footer from '../components/organisms/Footer';

/* +---------------------------------------------------------------------+ */
/* |                               View                                  | */
/* +---------------------------------------------------------------------+ */

export default function Leaderboard() {
  return (
    <>
      <Header />
      <LeaderboardGrid />
      <Footer />
    </>
  );
}