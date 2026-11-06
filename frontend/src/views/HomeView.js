/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* HomeView.js                                       :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/01 16:33:46 by alebaron        #+#    #+#              */
/* Updated: 2026/11/01 15:22:26 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import Header from '../components/template/Header';
import EcureuilNavigation from '../components/organisms/EcureuilNavigation';
import Footer from '../components/template/Footer';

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