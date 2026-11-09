/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* DebugComponent.jsx                                :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/12 11:24:30 by alebaron        #+#    #+#              */
/* Updated: 2026/11/09 17:52:20 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import PokemonImage from '../atoms/image/PokemonImage';
import Text from '../atoms/text/Text';
import TeamDisplay from '../molecules/teambuilder/TeamDisplay';

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

function DebugComponent() 
{
	const num_pkm = [3, 6, 9, 580, 570];
	const empty = [];

	return (
		<>
			<TeamDisplay class_css="team_display" lst_num_pkm={num_pkm}/>
			<TeamDisplay class_css="team_display mt-5" lst_num_pkm={empty}/>
		</>
	);
}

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