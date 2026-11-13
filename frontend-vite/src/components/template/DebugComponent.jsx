/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* DebugComponent.jsx                                :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/12 11:24:30 by alebaron        #+#    #+#              */
/* Updated: 2026/11/13 12:44:17 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import * as React from 'react';
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';
import Snackbar from '../molecules/snackbar/Snackbar';

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

export default function CustomizedSnackbars() 
{
	const [state, setState] = React.useState({
		open: false,
		vertical: 'top',
		horizontal: 'right',
	});
	const { vertical, horizontal, open } = state;

	const handleClick = (newState) => () => {
		setState({ ...newState, open: true });
	};

	const handleClose = () => {
		setState({ ...state, open: false });
	};

	return (
		<div>
		<Button onClick={handleClick({ vertical: 'top', horizontal: 'right' })}>
            Top-Right
        </Button>
		<Snackbar
			open={open}
			onClose={handleClose}
		>
			<Alert
				onClose={handleClose}
				severity="success"
				variant="filled"
				sx={{ width: '100%' }}
				>
				This is a success Alert inside a Snackbar!
			</Alert>
		</Snackbar>
		</div>
	);
}

// const DebugComponent = () => {

// 	// const { data, error, isLoading } = useGetMe();
// 	const { data, error, isLoading } = useGetMyTeam();

// 	if (isLoading) return <p>Chargement…</p>;
// 	if (error) return <p>Erreur {error.status} : {error.message}</p>;

// 	return (<div><pre>{JSON.stringify(data, null, 2)}</pre></div>);
// };

// export default DebugComponent;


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