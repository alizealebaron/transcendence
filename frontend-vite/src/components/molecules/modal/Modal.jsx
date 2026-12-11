/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* Modal.jsx                                         :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/02 15:32:10 by alebaron        #+#    #+#              */
/* Updated: 2026/11/25 11:32:27 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import LinkButton from '../../atoms/button/LinkButton';

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

/*
** Coquille générique de modal : overlay + boîte + bouton de fermeture.
** Elle ne connait pas son contenu (children), elle est donc réutilisable
** pour n'importe quelle future modal (confirmation, profil, etc.) (aled).
*/
const Modal = ({ isOpen, onClose, title, children, taille = "max-w-md" }) => {

    // Fermeture avec Echap + blocage du scroll de la page derrière la modal
    useEffect(() => {
        if (!isOpen) return;

        const onKeyDown = (e) => {
            if (e.key === 'Escape') onClose();
        };
        document.addEventListener('keydown', onKeyDown);

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        return () => {
            document.removeEventListener('keydown', onKeyDown);
            document.body.style.overflow = previousOverflow;
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    // Clic sur l'overlay (et pas sur la boîte) => fermeture
    const onOverlayClick = (e) => {
        if (e.target === e.currentTarget) onClose();
    };

    // Portal : la modal est rendue dans <body>, donc jamais coincée
    // dans le flex/overflow du header ou d'un parent.
    return createPortal(
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 motion-safe:animate-fade-in"
            onClick={onOverlayClick}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-label={title}
                className={"relative w-full rounded bg-blue1 p-6 text-whit1 border-2 border-yell3 motion-safe:animate-modal-in "  + taille}
            >
                <LinkButton
                    label="✕"
                    ariaLabel="Fermer"
                    onclick={onClose}
                    class_css="absolute top-1 right-2 text-xl"
                />
                {children}
            </div>
        </div>,
        document.body
    );
};

export default Modal;