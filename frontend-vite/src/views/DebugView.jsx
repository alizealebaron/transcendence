/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* DebugView.jsx                                     :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/12 11:14:27 by alebaron        #+#    #+#              */
/* Updated: 2026/10/12 11:28:10 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import Header from '../components/organisms/Header';
import DebugComponent from '../components/organisms/DebugComponent';
import Footer from '../components/organisms/Footer';


/* +---------------------------------------------------------------------+ */
/* |                               View                                  | */
/* +---------------------------------------------------------------------+ */

export default function DebugView() {
  return (
    <>
      <Header />
      <DebugComponent />
      <Footer />
    </>
  );
}