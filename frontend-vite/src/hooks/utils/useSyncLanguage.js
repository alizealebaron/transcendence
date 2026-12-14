/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* useSyncLanguage.js                                :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/12/14 13:08:09 by alebaron        #+#    #+#              */
/* Updated: 2026/12/14 13:09:17 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useSession } from '../api/useSession';

/* +---------------------------------------------------------------------+ */
/* |                               Hooks                                 | */
/* +---------------------------------------------------------------------+ */

// Aligne la langue de l'interface sur celle enregistrée en base pour l'utilisateur connecté.
export function useSyncLanguage()
{

	const { i18n } = useTranslation();
	const { user } = useSession();

	// En base c'est "FR" : i18next attend "fr" (même conversion que dans UserSettings)
	const dbLanguage = user?.user_language?.toLowerCase();

	useEffect(() => {

		// Pas connecté, ou pas de langue enregistrée : on ne touche à rien
		if (!dbLanguage) return;

		// Langue que l'appli ne connaît pas (ex: ajoutée en base mais pas dans translations/index.js) : on ignore
		if (!i18n.options.supportedLngs.includes(dbLanguage)) return;

		// resolvedLanguage donne "fr" même si le navigateur a détecté "fr-FR" : on évite un changement inutile
		if (i18n.resolvedLanguage !== dbLanguage) i18n.changeLanguage(dbLanguage);
	
	}, [dbLanguage, i18n]);

}