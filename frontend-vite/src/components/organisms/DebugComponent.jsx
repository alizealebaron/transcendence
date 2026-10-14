/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* DebugComponent.jsx                                :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/12 11:24:30 by alebaron        #+#    #+#              */
/* Updated: 2026/10/14 15:33:47 by alebaron        ###   ########.fr       */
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

const test_data = {"name": "test", "email": "test@t.fr", "password": "Test1234", "language": "FRENCH", "avatar": "test.png"}

const DebugComponent = () => {
	// const { data, error, loading, refetch } = useCreateUser(test_data);

	// if (loading) return <p>Chargement…</p>;
	// if (error) return <p>Erreur {error.status} : {error.message}</p>;

	return (
		<div>
		{/* <pre>{JSON.stringify(data, null, 2)}</pre> */}
		</div>
	);
};

export default DebugComponent;