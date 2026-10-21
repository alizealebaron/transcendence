/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* DebugComponent.jsx                                :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/12 11:24:30 by alebaron        #+#    #+#              */
/* Updated: 2026/10/21 13:50:58 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import SelectTeam from '../molecules/SelectTeam';

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

import imgUrl from "../../assets/background/reshiram.jpg";
import LinkButton from '../atoms/LinkButton';

const DebugComponent = () => {

	return (
		<div className="grid grid-cols-1 items-center justify-center min-h-[89vh] bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url(${imgUrl})` }}>
			<div className="w-1/4 bg-whit1 p-2 rounded grid col-1 gap-3">
				<p className="text-center"> Select a Team :</p>
				<SelectTeam/>
				<LinkButton label="Lancez le combat !" class_css="btn btn-red"/>
			</div>
		</div>
	);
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