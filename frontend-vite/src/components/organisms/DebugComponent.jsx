/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* DebugComponent.jsx                                :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/12 11:24:30 by alebaron        #+#    #+#              */
/* Updated: 2026/10/15 17:39:10 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import PlayerCard from '../molecules/PlayerCard';
import { useHealth } from '../../hooks/useHealth';
import { useGetUsers } from '../../hooks/useUser';

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

const DebugComponent = () => {

	const { data, error, loading, refetch } = useGetUsers();

	if (loading) return <p>Chargement…</p>;
	if (error) return <p>Erreur {error.status} : {error.message}</p>;

	return (
		
		<div className='flex flex-row justify-center items-start gap-1 w-full overflow-x-clip'>
			<div className='translate-y-10'>
				<PlayerCard user={data?.users[2]} place='2'/>
			</div>
			<div className='z-10'>
				<PlayerCard user={data?.users[2]} place='1'/>
			</div>
			<div className='translate-y-20'>
				<PlayerCard user={data?.users[2]} place='3'/>
			</div>
			{/* <pre>{JSON.stringify(data, null, 2)}</pre> */}
		</div>);
};

// === Composants de debug par défaut, à pas supprimé, me sert à me souvenir de certaines choses === //
// Si vous plaît merci de passer votre chemin Ô noble voyageur, il n'y a rien à voir, simplement du debug 
// une certaine folie naissante, mais je crois que c'est parceque je commence un peu à vriller avec ce projet.

// const DebugComponent = () => {

// 	const { data, error, loading, refetch } = useHealth();

// 	if (loading) return <p>Chargement…</p>;
// 	if (error) return <p>Erreur {error.status} : {error.message}</p>;

// 	return (<div><pre>{JSON.stringify(data, null, 2)}</pre></div>);
// };

export default DebugComponent;