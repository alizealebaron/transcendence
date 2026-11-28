/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* ValidationModal.jsx                               :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/28 10:58:04 by alebaron        #+#    #+#              */
/* Updated: 2026/11/28 12:37:11 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import Modal from '../../molecules/modal/Modal';
import '../organisms.css';
import { useTranslation } from 'react-i18next';
import { MdDangerous } from "react-icons/md";
import { FaCheckCircle } from "react-icons/fa";

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

/*
** mode    : false (modal fermée) ou la réponse de l'API (modal ouverte)
** onClose : ferme la modal
** team    : (optionnel) la liste des pokémon, pour afficher leur nom
*/
const ValidationModal = ({ mode, onClose, team = [] }) => {

	// Hook de traduction
	const { t } = useTranslation();

	// On return rien si la modal est pas ouverte
	if (mode == false) return null;

	// Init de constantes
	const isValid = mode.team_is_valid;
	const teamErrors = mode.team_errors ?? [];

	// On ne garde que les slots qui ont réellement des erreurs et on yeet les autres
	const pokemonErrors = Object.entries(mode.errors ?? {})
		.filter(([, errs]) => errs.length > 0)
		.map(([index, errs]) => ({ index: Number(index), errs }));

	const totalErrors = teamErrors.length + pokemonErrors.reduce((sum, p) => sum + p.errs.length, 0);

	return (
		<Modal isOpen onClose={onClose} title={t('teambuilder.validation_title')} taille="max-w-2xl">

			<h2 className="mb-4 text-center text-xl">{t('teambuilder.validation_title')}</h2>

			{/* ---------- Équipe valide ---------- */}
			{isValid && (
				// <div className="flex items-center gap-3 rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-4 text-emerald-300">
				// 	<span className="text-2xl">✔</span>
				// 	<p>{t('teambuilder.validation_ok')}</p>
				// </div>
				<div className='flex items-center justify-center gap-2'>
					<FaCheckCircle size={22} className='text-green'/>
					<p>{t('teambuilder.validation.ok')}</p>
				</div>
			)}

			{/* ---------- Équipe invalide ---------- */}
			{!isValid && (
				<div className="flex max-h-[60vh] flex-col gap-4 overflow-y-auto pr-1">

					{/* Résumé */}
					<div className='flex items-center justify-center gap-2'>
						<MdDangerous size={22} className='text-error'/>
						<p className='text-center'>
							{t('teambuilder.validation.invalid')}
							<span className="ml-2 font-semibold text-yell1">
								({totalErrors} {t('teambuilder.validation.errors_count')})
							</span>
						</p>
					</div>
					

					{/* Erreurs globales de l'équipe */}
					{teamErrors.length > 0 && (
						<section className="rounded-lg border border-blue5 bg-blue2 p-4">
							<h3 className="mb-2 font-semibold text-yell2">
								{t('teambuilder.validation.error_team')}
							</h3>
							<ErrorList errors={teamErrors} />
						</section>
					)}

					{/* Erreurs par Pokémon */}
					{pokemonErrors.map(({ index, errs }) => (
						<section
							key={index}
							className="rounded-lg border border-blue5 bg-blue2 p-4"
						>
							<header className="mb-2 flex items-center gap-3">
								<h3 className="font-semibold text-whit1">
									{team[index]?.name ?? `${t('teambuilder.validation.summary_slot')} ${index + 1}`}
								</h3>
							</header>
							<ErrorList errors={errs} />
						</section>
					))}
				</div>
			)}

			<div className="mt-6 flex justify-center">
				<button
					onClick={onClose}
					className="rounded-lg bg-yell2 px-6 py-2 font-semibold text-blue0 transition hover:bg-yell3"
				>
					{t('common.close')}
				</button>
			</div>

		</Modal>
	);
};

/* Petite liste d'erreurs réutilisable */
const ErrorList = ({ errors }) => (
	<ul className="flex flex-col gap-1.5">
		{errors.map((err, i) => (
			<li key={i} className="flex items-start gap-2 text-sm text-whit1">
				• {err}
			</li>
		))}
	</ul>
);

export default ValidationModal;