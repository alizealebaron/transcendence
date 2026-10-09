/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* Accueil.js                                        :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/01 16:33:46 by alebaron        #+#    #+#              */
/* Updated: 2026/10/01 16:41:41 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import Header from '../components/organisms/Header';
import EcureuilNavigation from '../components/organisms/EcureuilNavigation';
import Footer from '../components/organisms/Footer';

/* +---------------------------------------------------------------------+ */
/* |                               View                                  | */
/* +---------------------------------------------------------------------+ */

export default function HomeView() {
  return (
    <>
      <Header />
      <EcureuilNavigation />
      <Footer />
    </>
  );
}