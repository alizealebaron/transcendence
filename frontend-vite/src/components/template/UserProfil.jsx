/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* UserProfil.jsx                                    :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/21 17:40:01 by alebaron        #+#    #+#              */
/* Updated: 2026/12/07 17:47:13 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React, { useRef, useState, useCallback } from 'react';

import Subtitle from '../atoms/text/Subtitle';
import Text from '../atoms/text/Text';
import LinkButton from '../atoms/button/LinkButton';

import BorderedAvatar from '../molecules/image/BorderedAvatar';
import StatBox from '../molecules/profile/StatBox';
import ChangeImageButton from '../molecules/image/ChangeImageButton';

import ChallengeUserModal from '../organisms/modal/ChallengeUserModal';
import AvatarCropModal from '../organisms/modal/AvatarCropModal';

import { useTranslation } from 'react-i18next';
import { useSession } from '../../hooks/api/useSession';
import { useUploadAvatar } from "../../hooks/api/useUser";
import { getCroppedFile } from '../../utils/cropImage';

import { GiSwordsEmblem } from "react-icons/gi";

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

const UserProfil = ({user}) => {

	const { t } = useTranslation();
	const session  = useSession();

	const winrate = user.user_win + user.user_loose == 0 ? 0 : Math.round((user.user_win / (user.user_loose + user.user_win)) * 100);

	// Pour avoir accès à l'option pour ajouter en ami il faut: être connecté, ne pas être le même user, ne pas déjà avoir le user en ami
	// On ne peut pas s'ajouter en ami soi-même sinon c'est un peu de la schizophrénie et c'est une maladie. (Pas fou).
	const print_add_friend = session.isAuthenticated && (session.user.user_name != user.user_name);		

	// Bon là c'est la partie pour gérer l'upload d'image
	// Déjà on définit les valeurs max, on fait le traitement ici pour mieux gérer les traductions
	const MAX_SIZE = 2 * 1024 * 1024; // 2 Mo
	const ALLOWED = ["image/png", "image/jpeg", "image/webp"];

	// Et là c'est plein de variables pour gérer les erreurs et tout le tralala même quand le components reload
	const inputRef = useRef(null);
	const [error, setError] = useState(null);
	const { mutate, isPending } = useUploadAvatar();

	// Le fichier choisi et son URL temporaire pour la preview / le recadrage
	const [pendingFile, setPendingFile] = useState(null);
	const [previewUrl, setPreviewUrl] = useState(null);

	// Gestion du de la modal de challenge
	const [isChallengeModalOpen, setisChallengeModalOpen] = useState(false);
	const closeChallengeModal = useCallback(() => setisChallengeModalOpen(false), []);

	// On nettoie l'URL temporaire (sinon fuite mémoire) et on ferme la modale
	const closeCrop = () => {
		if (previewUrl) URL.revokeObjectURL(previewUrl);
		setPreviewUrl(null);
		setPendingFile(null);
		if (inputRef.current) inputRef.current.value = "";
	};

	// Ensuite on déclare la fonction qui va faire changer l'image (cette goat)
	// Maintenant elle valide juste le fichier puis ouvre la modale de recadrage
	const handleImage = (e) => {
	
		const file = e.target.files?.[0];
		if (!file) return;

		// Validation de mon côté pour mieux gérer les erreurs sinon on récupère les erreurs du serveur
		if (!ALLOWED.includes(file.type)) return setError(t('profil.error.unsupported_format'));
		if (file.size > MAX_SIZE) return setError(t('profil.error.big_image'));
		setError(null);

		setPendingFile(file);
		setPreviewUrl(URL.createObjectURL(file));
	}

	// Quand l'utilisateur valide le recadrage on découpe l'image puis on l'envoie
	const handleCropConfirm = async (croppedAreaPixels) => {
		try {
			const croppedFile = await getCroppedFile(previewUrl, croppedAreaPixels, pendingFile);

			// Le fichier recadré peut être un peu plus gros dans de rares cas, on revérifie
			if (croppedFile.size > MAX_SIZE) return setError(t('profil.error.big_image'));

			mutate(croppedFile, {
				onError: (err) => setError(err.message),
				onSettled: closeCrop
			});
		} catch (err) {
			setError(err.message);
			closeCrop();
		}
	};

	// Le crayon doit apparaître que sur notre profil
	const isOwnProfile = session.isAuthenticated && session.user.user_name === user.user_name;

	return (
		<>
			<BorderedAvatar user={user} class_css={"border-avatar border-avatar-yell aspect-square w-40"}>
				{isOwnProfile && (
					<ChangeImageButton
						name="avatar"
						ariaLabel={t("profil.change_avatar")}
						inputRef={inputRef}
						onChange={handleImage}
					/>
				)}
			</BorderedAvatar>
			{error && <p className="text-red-500 text-center text-sm mt-4">{error}</p>}

			{previewUrl && (
				<AvatarCropModal
					imageSrc={previewUrl}
					onCancel={closeCrop}
					onConfirm={handleCropConfirm}
					isPending={isPending}
				/>
			)}
	
			<Subtitle text={user.user_name} class_css={"profil-subtitle subtitle m-3"}/>

			{/* Affichage du bouton d'amitié si les conditions sont requises, pour l'instant c'est commenté parceque flemme*/}
			{/* { print_add_friend && (
                <div className='flex flex-col items-center'>
					<LinkButton label={t('profil.addfriend')} class_css="btn btn-yell text-center content-center"/>	
				</div>
            )} */}

			{/* Affichage du bouton de BAGAR si les conditions sont requises*/}
			{ print_add_friend && (
                <div className='flex flex-col items-center'>
					<LinkButton 
						label={<><GiSwordsEmblem />{t('profil.challenge')}</>} 
						class_css="btn btn-red text-center content-center"
						onclick={() => setisChallengeModalOpen(true)}
					/>
				</div>
            )}

			<Text text={"Elo: "+ user.user_elo} class_css="text-center mt-5"/>
			
			<div className="grid grid-cols-2 gap-5 m-3">
				<StatBox stat={user.user_win} text={t('profil.win')} stat_css="atoms-text-yell"/>
				<StatBox stat={user.user_loose} text={t('profil.loose')} stat_css="atoms-text-red"/>
			</div>
			<StatBox stat={winrate + "%"} text={t('profil.winrate')} class_css="mx-3" stat_css="atoms-text-blue"/>
			<ChallengeUserModal mode={isChallengeModalOpen} onClose={closeChallengeModal} user={user}/>
		</>
	);
};

export default UserProfil;