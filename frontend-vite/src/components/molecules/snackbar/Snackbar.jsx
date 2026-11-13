/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* Snackbar.jsx                                      :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/13 11:01:41 by alebaron        #+#    #+#              */
/* Updated: 2026/11/13 13:27:14 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import * as React from 'react';
import MuiSnackbar from '@mui/material/Snackbar';

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

// Constante par défaut si on veut modifier :D
const vertical = 'top';
const horizontal = 'right';

// Notre propre Snackbar qui reprend en gros celle de material UI mais avec nos paramètres
export default function Snackbar({ open, onClose, message, children }) 
{
    const handleClose = (event, reason) => {
        if (reason === 'clickaway') return;
        onClose?.(event, reason);
    };

    return (
        <MuiSnackbar
        anchorOrigin={{ vertical, horizontal }}
        open={open}
        onClose={handleClose}
        message={children ? undefined : message}
        autoHideDuration={6000}
        sx={{
            top: { xs: '10vh', sm: '11vh' },
        }}
        >
        {children}
        </MuiSnackbar>
    );
}