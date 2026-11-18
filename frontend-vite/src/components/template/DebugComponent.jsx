/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* DebugComponent.jsx                                :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/12 11:24:30 by alebaron        #+#    #+#              */
/* Updated: 2026/11/10 14:40:23 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import { useGetMyTeam } from '../../hooks/useTeam';
import { useGetMe } from '../../hooks/useUser';

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

const DebugComponent = () => {

	// const { data, error, isLoading } = useGetMe();
	const { data, error, isLoading } = useGetMyTeam();

	if (isLoading) return <p>Chargement…</p>;
	if (error) return <p>Erreur {error.status} : {error.message}</p>;

	return (<div><pre>{JSON.stringify(data, null, 2)}</pre></div>);
};

export default DebugComponent;


// === Composants de debug par défaut, à pas supprimer, me sert à me souvenir de certaines choses === //
// Si vous plaît merci de passer votre chemin Ô noble voyageur, il n'y a rien à voir, simplement du debug 
// une certaine folie naissante, mais je crois que c'est parceque je commence un peu à vriller avec ce projet.

// const DebugComponent = () => {

// 	const { data, error, loading, refetch } = useHealth();

// 	if (loading) return <p>Chargement…</p>;
// 	if (error) return <p>Erreur {error.status} : {error.message}</p>;

// 	return (<div><pre>{JSON.stringify(data, null, 2)}</pre></div>);
// };

//export default DebugComponent;