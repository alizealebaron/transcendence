/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* DebugView.jsx                                     :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/12 11:14:27 by alebaron        #+#    #+#              */
/* Updated: 2026/11/01 15:23:23 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import Header from '../components/template/Header';
import DebugComponent from '../components/template/DebugComponent';
import Footer from '../components/template/Footer';


/* +---------------------------------------------------------------------+ */
/* |                               View                                  | */
/* +---------------------------------------------------------------------+ */

export default function DebugView() {
  return (
    <>
      <Header />
      <DebugComponent/>
      <Footer />
    </>
  );
}