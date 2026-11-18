/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   BattleView.jsx                                     :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: tcolson <tcolson@student.42.fr>            +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2026/10/28 11:40:16 by tcolson           #+#    #+#             */
/*   Updated: 2026/10/28 11:48:30 by tcolson          ###   ########.fr       */
/*                                                                            */
/* ************************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import Header from '../components/template/Header';
import BattleFrame from '../components/organisms/fight/BattleFrame';
import Footer from '../components/template/Footer';

/* +---------------------------------------------------------------------+ */
/* |                               View                                  | */
/* +---------------------------------------------------------------------+ */

export default function BattleView() {
  return (
    <>
      <Header />
      <BattleFrame />
      <Footer />
    </>
  );
}