/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* AvatarCropModal.jsx                               :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/07 14:09:58 by alebaron        #+#    #+#              */
/* Updated: 2026/11/07 14:33:13 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React, { useState, useCallback } from 'react';
import Cropper from 'react-easy-crop';

import Subtitle from '../../atoms/text/Subtitle';
import LinkButton from '../../atoms/button/LinkButton';

import { useTranslation } from 'react-i18next';

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

// La zone ronde du Cropper sert de preview : ce qui est dans le cercle = ton futur avatar
const AvatarCropModal = ({ imageSrc, onCancel, onConfirm, isPending }) => {

	const { t } = useTranslation();

	const [crop, setCrop] = useState({ x: 0, y: 0 });
	const [zoom, setZoom] = useState(1);
	const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

	// Appelée par le Cropper à chaque fin de mouvement, on garde juste la zone en pixels
	const onCropComplete = useCallback((_, areaPixels) => {
		setCroppedAreaPixels(areaPixels);
	}, []);

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center bg-blue0/80 p-4">
			<div className="w-full max-w-md rounded-xl border-2 border-yell3 bg-blue1 p-4 flex flex-col gap-4 text-whit1">
		
				<Subtitle class_css="subtitle" text={t('profil.crop.title')}/>

				<div className="relative w-full aspect-square overflow-hidden rounded-lg bg-blue0">
					<Cropper
						image={imageSrc}
						crop={crop}
						zoom={zoom}
						aspect={1}
						cropShape="round"	
						showGrid={false}
						onCropChange={setCrop}
						onZoomChange={setZoom}
						onCropComplete={onCropComplete}
						// Tailwind ne marche pas ici de ce que j'ai compris parceque autre package utilisé
						style={{
							// Bordure jaune autour du cercle pour rappeler l'avatar final
							cropAreaStyle: { border: '3px solid #FDC500' },
							// Le voile autour du cercle reprend le blue0
							overlayStyle: { color: 'rgba(0, 7, 18, 0.7)' }
						}}
					/>
				</div>

				<label className="flex items-center gap-3 text-sm">
					<span>{t('profil.crop.zoom')}</span>
					<input
						type="range"
						min={1}
						max={3}
						step={0.01}
						value={zoom}
						onChange={(e) => setZoom(Number(e.target.value))}
						className="flex-1 accent-yell2"
					/>
				</label>

				<div className="flex justify-end gap-3">
					<LinkButton type="button" class_css="btn btn-blue disabled:opacity-50" onclick={onCancel} disabled={isPending} label={t('profil.crop.cancel')}/>
					<LinkButton type="button" class_css="btn btn-yell disabled:opacity-50" onclick={() => onConfirm(croppedAreaPixels)} disabled={isPending || !croppedAreaPixels} label={t('profil.crop.confirm')}/>
				</div>
			</div>
		</div>
	);
};

export default AvatarCropModal;