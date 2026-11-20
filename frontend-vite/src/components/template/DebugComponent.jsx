/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* DebugComponent.jsx                                :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/12 11:24:30 by alebaron        #+#    #+#              */
/* Updated: 2026/11/19 17:02:50 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React, { useState } from "react";
import { useGetAllPokemon } from '../../hooks/api/usePokemon';
import PokemonLine from '../organisms/line/PokemonLine';
import PokemonTable from "../organisms/table/PokemonTable";

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

const DebugComponent = () => {

	const { data, error, isLoading } = useGetAllPokemon();

	if (isLoading) return <p>Chargement…</p>;
	if (error) return <p>Erreur {error.status} : {error.message}</p>;

	return <PokemonTable pokemons={data.pkmList} />;

};

// const DebugComponent = () => {

//     // const { data, error, isLoading } = useGetMe();

//     const { data, error, isLoading } = useGetAllPokemon();
//     if (isLoading) return <p>Chargement…</p>;
//     if (error) return <p>Erreur {error.status} : {error.message}</p>;

//     // return (<div><pre>{JSON.stringify(data, null, 2)}</pre></div>);

//     return (
//         <div>
//             <table>
                
//             </table>
//             {data.pkmList.map((pokemon) => (
//                 <PokemonLine pokemon={pokemon}/>
//             ))}
//         </div>
//     );

// };

export default DebugComponent;

// Supprimez pas ça non plus Ô grande personne qui passe par là, parceque je peux mordre très fort, grou grou é_è
// export default function CustomizedSnackbars() 
// {
// 	const [state, setState] = React.useState({
// 		open: false,
// 		vertical: 'top',
// 		horizontal: 'right',
// 	});
// 	const { vertical, horizontal, open } = state;

// 	const handleClick = (newState) => () => {
// 		setState({ ...newState, open: true });
// 	};

// 	const handleClose = () => {
// 		setState({ ...state, open: false });
// 	};

// 	return (
// 		<div>
// 		<Button onClick={handleClick({ vertical: 'top', horizontal: 'right' })}>
//             Top-Right
//         </Button>
// 		<Snackbar
// 			open={open}
// 			onClose={handleClose}
// 		>
// 			<Alert
// 				onClose={handleClose}
// 				severity="success"
// 				variant="filled"
// 				sx={{ width: '100%' }}
// 				>
// 				This is a success Alert inside a Snackbar!
// 			</Alert>
// 		</Snackbar>
// 		</div>
// 	);
// }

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