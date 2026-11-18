/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* cropImage.js                                      :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/07 14:07:25 by alebaron        #+#    #+#              */
/* Updated: 2026/11/07 14:08:46 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                  Utilitaire de recadrage d'image                    | */
/* +---------------------------------------------------------------------+ */

// L'avatar final fera au max 512x512 px
const OUTPUT_SIZE = 512; 

const loadImage = (src) => new Promise((resolve, reject) => {
	const img = new Image();
	img.onload = () => resolve(img);
	img.onerror = () => reject(new Error("Impossible de charger l'image"));
	img.src = src;
});

// imageSrc: URL de l'image (blob:...), pixelCrop: { x, y, width, height } en pixels de l'image d'origine
// Retourne un File prêt à être envoyé à useUploadAvatar
export const getCroppedFile = async (imageSrc, pixelCrop, originalFile) => {

	const image = await loadImage(imageSrc);

	const size = Math.min(OUTPUT_SIZE, Math.round(pixelCrop.width));

	// Utilisation d'un canva web pour recadrer l'image
	const canvas = document.createElement("canvas");
	canvas.width = size;
	canvas.height = size;

	const ctx = canvas.getContext("2d");
	ctx.drawImage(
		image,
		pixelCrop.x, pixelCrop.y, pixelCrop.width, pixelCrop.height,
		0, 0, size, size
	);

	// On garde le format d'origine (png / jpeg / webp)
	const type = originalFile.type;

	const blob = await new Promise((resolve, reject) =>
		canvas.toBlob(
			(b) => (b ? resolve(b) : reject(new Error("Échec du recadrage"))),
			type,
			0.92
		)
	);

	return new File([blob], originalFile.name, { type });
};