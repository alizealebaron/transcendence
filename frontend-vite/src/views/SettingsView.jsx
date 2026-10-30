/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* SettingsView.jsx                                  :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/29 17:29:55 by alebaron        #+#    #+#              */
/* Updated: 2026/10/29 17:31:21 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

/* Récupération des autres components + react */
import React from 'react';
import Header from '../components/organisms/Header';
import Footer from '../components/organisms/Footer';
import UserProfil from '../components/organisms/UserProfil';

/* Récupération des hooks */
import { useLocation } from 'react-router';
import { useGetUser } from '../hooks/useUser';

/* +---------------------------------------------------------------------+ */
/* |                               View                                  | */
/* +---------------------------------------------------------------------+ */

export default function SettingsView() {
  return (
    <>
      <Header />
      <div className="min-h-[79vh] md:min-h-[88vh] p-5">
	  </div>
      <Footer />
    </>
  );
}