/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* Input.jsx                                         :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/02 13:05:30 by alebaron        #+#    #+#              */
/* Updated: 2026/11/09 16:36:07 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import '../atoms.css';

/* +---------------------------------------------------------------------+ */
/* |                               Atoms                                 | */
/* +---------------------------------------------------------------------+ */

const Input = ({label, type, class_css, name, autofocus, required, minLength, maxLength, pattern}) => {
    return <input id={name} type={type} className={class_css} placeholder={label} name={name} autoFocus={autofocus} required={required} minLength={minLength} maxLength={maxLength} pattern={pattern}/>;
};

export default Input;