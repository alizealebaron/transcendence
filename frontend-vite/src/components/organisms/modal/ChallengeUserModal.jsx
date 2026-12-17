/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* ChallengeUserModal.jsx                            :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/12/07 17:19:30 by alebaron        #+#    #+#              */
/* Updated: 2026/12/09 16:17:58 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import '../organisms.css';

import React, { useEffect, useState } from 'react';

import SelectTeam from '../../molecules/home/SelectTeam';
import Modal from '../../molecules/modal/Modal';
import LinkButton from '../../atoms/button/LinkButton';

import { useTranslation } from 'react-i18next';
import { useGetMyTeam } from '../../../hooks/api/useTeam';
import { useBattle } from '../../../hooks/battle/BattleProvider';
import { errorMessage } from '../../../services/battleProtocol';

import { GiSwordsEmblem } from 'react-icons/gi';

/* +---------------------------------------------------------------------+ */
/* |                             Constantes                              | */
/* +---------------------------------------------------------------------+ */

// Temps d'attente max d'une réponse du serveur après l'envoi du défi
const SEND_TIMEOUT_MS = 5000;

// Texte affiché selon la `reason` envoyée par le serveur quand le défi se termine mal.
// (la clé de traduction est battle.challenge.reason.<reason>, le texte ici sert de valeur par défaut)
// "accepted" n'est pas listé : dans ce cas BATTLE_START arrive juste après et on change de page.
const REASON_TEXT = {
	declined: "Défi refusé.",
	cancelled: "Défi annulé.",
	expired: "Le défi a expiré.",
	disconnected: "Le joueur s'est déconnecté.",
	in_battle: "Ce joueur est déjà en combat.",
	challenger_team_invalid: "Ton équipe n'est pas valide.",
};

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

/*
** mode     : false ou true
** onClose  : ferme la modal
** user     : le joueur qu'on défie (user_id, user_name...)
*/
const ChallengeUserModal = ({ mode, onClose, user, isAuthenticated }) => {

	// Récupération de la table de traduction
	const { t } = useTranslation();
	const [formError, setFormError] = useState(null);

	// Si on ne passe pas `user`, on utilise `mode` (l'utilisateur à défier)
	// Pour que les challenges fonctionnent directement depuis la liste d'ami
	const targetUser = user ?? (mode && typeof mode === 'object' ? mode : null);

	// === Données === //
	// Même hook que dans SelectTeam
	// Avec TanStack Query la requête est partagée via le cache, il n'y a pas de double appel réseau
	const { data } = useGetMyTeam( isAuthenticated );
	const teams = data?.teamList ?? [];

	// === Combat (websocket) === //
	// Tout ce qui touche aux défis vient de la BattleProvider : on lit l'état, on appelle des actions.
	const {
		connected,
		outgoingChallenge,
		lastChallengeResult,
		error,
		sendChallenge,
		cancelChallenge,
		dismissChallengeResult,
		dismissError,
	} = useBattle();

	// === État === //
	// null = l'utilisateur n'a encore rien choisi
	const [selectedTeamId, setSelectedTeamId] = useState(null);

	// Team choisie, sinon la première de la liste (undefined tant que ça charge)
	const selectedTeam = teams.find((team) => team.team_id === selectedTeamId) ?? teams[0];

	// Le défi en cours (s'il y en a un) concerne-t-il cette personne ?
	// String() des deux côtés : un id qui arrive en nombre d'un côté et en texte de l'autre ferait échouer
	const isSameUser = (id) => id != null && targetUser != null && String(id) === String(targetUser.user_id);
	const isPendingForUser = isSameUser(outgoingChallenge?.toUserId);
	const isPendingForOther = Boolean(outgoingChallenge) && !isPendingForUser;

	// On vérifie toUserId : lastChallengeResult peut aussi être un défi qu'elle nous a envoyé.
	const result = isSameUser(lastChallengeResult?.toUserId) ? lastChallengeResult : null;
	const resultText = result && REASON_TEXT[result.reason]
		? t(`battle.challenge.reason.${result.reason}`, REASON_TEXT[result.reason])
		: null;

	// "En cours d'envoi" : entre le clic et la 1re réponse du serveur.
	// Sert à bloquer le double clic, et à afficher un message si le serveur ne répond JAMAIS (sinon : silence total).
	const [isSending, setIsSending] = useState(false);
	const gotAnswer = Boolean(outgoingChallenge) || Boolean(result) || Boolean(error);

	useEffect(() => {
		if (!isSending) return;
		if (gotAnswer) { setIsSending(false); return; }
		const id = setTimeout(() => {
			setIsSending(false);
			setFormError(t('battle.challenge.no_answer'));
		}, SEND_TIMEOUT_MS);
		return () => clearTimeout(id);
	}, [isSending, gotAnswer, t]);

	// À chaque ouverture de la modal, on efface les anciens messages (sinon on revoit "Défi refusé" d'il y a 10 minutes)
	useEffect(() => {
		if (!mode) return;
		dismissChallengeResult();
		dismissError();
		setFormError(null);
	}, [mode, dismissChallengeResult, dismissError]);

	// === Actions === //
	const handleChallenge = () => {
		// Vérification locale avant d'embêter le serveur
		if (!selectedTeam) {
			setFormError(t('battle.modal.no_team'));
			return;
		}
		setFormError(null);
		dismissChallengeResult();
		dismissError();

		// Pas de await ni de .then : l'envoi est "fire and forget". https://www.youtube.com/watch?v=Xmr6iscmd1g FIRE AND FORGIVE ! DEUS VULT NON NOBISE DOMINE !
		// La réponse (CHALLENGE_SENT, ou une erreur) arrivera par le socket et mettra le state à jour,
		// ce qui re-rendra ce composant tout seul.
		// console.log(`user: ${user.user_id}, team: ${selectedTeam.team_id}`)
		// sendChallenge renvoie false si l'envoi a échoué (socket coupé) : l'erreur est alors déjà dans `error`
		if (sendChallenge(targetUser.user_id, selectedTeam.team_id)) setIsSending(true);
	};

	const handleCancel = () => {
		cancelChallenge(outgoingChallenge.challengeId);
	};

	// Return si jamais on a aucun mode.
	// Le return doit se faire après la déclaration des hooks !!!
	// https://www.reddit.com/r/reactjs/comments/xnh3t5/how_to_troubleshoot_rendered_more_hooks_than/
	if (!mode) return null;

	// Un seul défi à la fois : on bloque le bouton tant qu'il y en a un en cours ou que le socket est coupé
	const cannotSend = !connected || isSending || isPendingForUser || isPendingForOther || teams.length === 0;

	return (
		<Modal isOpen onClose={onClose} title={t('battle.modal.title')} taille="max-w-2xl">

			<h2 className="my-4 text-center text-xl">{t('battle.modal.title')} {targetUser.user_name}</h2>

            <p className="my-1 text-md text-center opacity-80">{t('battle.modal.select_team')}</p>
			<SelectTeam
				selectedTeam={selectedTeam}
				onSelect={(team) => setSelectedTeamId(team.team_id)}
			/>

			{/* Messages : erreur de formulaire, erreur serveur, ou résultat du dernier défi */}
			<div className='mt-4 text-center min-h-6'>
				{formError && <p className="text-error text-xs">{formError}</p>}
				{error && <p className="text-error text-xs">{errorMessage(error)}</p>}
				{resultText && <p>{resultText}</p>}
				{isPendingForUser && <p>{t('battle.challenge.waiting')}</p>}
				{isPendingForOther && <p>{t('battle.challenge.already_pending')}</p>}
			</div>

			<div className='flex items-center justify-center gap-3 mt-3 px-10'>
				<LinkButton
					label={<><GiSwordsEmblem />{t('profil.challenge')}</>}
					class_css="btn btn-red w-[50%] text-center content-center disabled:opacity-40 disabled:cursor-not-allowed"
					onclick={handleChallenge}
					disabled={cannotSend}
				/>

				{/* Annuler : seulement quand le défi en cours est pour cette personne */}
				{isPendingForUser && (
					<LinkButton
						label={t('common.cancel')}
						class_css="btn btn-blue text-center content-center"
						onclick={handleCancel}
					/>
				)}
			</div>

		</Modal>
	);
};

export default ChallengeUserModal;
