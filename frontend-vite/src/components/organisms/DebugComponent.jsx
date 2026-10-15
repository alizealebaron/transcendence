/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* DebugComponent.jsx                                :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/12 11:24:30 by alebaron        #+#    #+#              */
/* Updated: 2026/10/14 15:58:13 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import { useHealth } from "../../hooks/useHealth";
import { useCreateUser } from "../../hooks/useUser";

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

const test_data = {"name": "test78", "email": "test5@t.fr", "password": "Test1234", "language": "FRENCH", "avatar": "test.png"}

const DebugComponent = () => {
	const { mutate, data, error, isPending, isSuccess } = useCreateUser();

	return (
		<div>
		<button onClick={() => mutate(test_data)} disabled={isPending}>
			{isPending ? "Création…" : "Créer l'utilisateur de test"}
		</button>

		{error && <p>Erreur {error.status} : {error.data.status}</p>}
		{isSuccess && <pre>{JSON.stringify(data, null, 2)}</pre>}
		</div>
	);
};

export default DebugComponent;