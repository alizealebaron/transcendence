/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* ErrorView.js                                      :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/01 17:21:58 by alebaron        #+#    #+#              */
/* Updated: 2026/10/01 17:38:53 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';

/* +---------------------------------------------------------------------+ */
/* |                               View                                  | */
/* +---------------------------------------------------------------------+ */

import missing from '../assets/404/hihihi.png';

export default function ErrorView() {
  return (
    <div className='flex justify-center items-center text-center bg-blue1 min-h-screen text-whit1'>
        <div className='grid grid-cols-1 gap-5 items-center justify-items-center'>
        <img src={missing} alt="missing" className='w-48'/>
        <h1 className='text-5xl font-helpme'>Error 404</h1>
        <p>Nothing here... <a href="/" className='underline text-blue5'>Click here</a> to return to the home page.</p>
        </div>
    </div>
  );
}