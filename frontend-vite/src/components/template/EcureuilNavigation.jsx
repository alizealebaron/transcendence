/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* EcureuilNavigation.jsx                            :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/01 15:16:58 by alebaron        #+#    #+#              */
/* Updated: 2026/11/01 15:17:09 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import Navigation from '../molecules/header/Navigation';
import { useSession } from '../../hooks/api/useSession';
import StartBattle from '../organisms/home/StartBattle';

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

// Alebaron notes.
// En fait y'a d'autres fonctions qui permettent de le faire en vite donc c'est ok.
// https://vite.dev/guide/features
// Maintenant ça marche :D

// Ancourti notes.
// Okay, so basically this shows a random background.

// Best source I could find to explain this.
// This kind of makes an array of backgrounds.
// https://webpack.js.org/guides/dependency-management/#requirecontext
// 
// Unfortunately, this method is incompatible with React and Vite,
// Which explains why we get : "Uncaught ReferenceError: require is not defined".

// const backgroundFiles = require.context(
//     '../../assets/background',
//     false,
//     /\.(jpe?g|png|webp)$/i
// );

// const wallpapers = backgroundFiles.keys().map(backgroundFiles);


// This is the simplest workaround I came with.
// Simply declare and fill a small array manually : 
// const wallpapers = [
//     "../../assets/background/gardevoir.jpg",
//     "../../assets/background/reshiram.jpg",
//     "../../assets/background/shorum.jpg"
// ];

const images = import.meta.glob(
  "../../assets/background/*.{png,jpg,jpeg,webp}",
  { eager: true, query: "?url", import: "default" }
);

const imageList = Object.values(images);
const imgUrl = imageList[Math.floor(Math.random() * imageList.length)];

const wallpapers = [
    imgUrl
];

// From here, there is no change.
const EcureuilNavigation = () => {

	// Récupération des informations de la session (les cookies, décidément l'html ça donne faim entre ça et les HAMBURGERS)
	const { isAuthenticated, isLoading } = useSession();
	
    return (
	
		<div className="grid grid-cols-1 content-center items-center gap-15 px-4 py-8 min-h-[79vh] md:min-h-[88vh] bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url(${wallpapers[Math.floor(Math.random() * wallpapers.length)]})` }}>
			{!isLoading && isAuthenticated && (<StartBattle />)}
			<Navigation />
		</div>
	);
};
 
export default EcureuilNavigation;