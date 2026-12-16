/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* LabelInput.jsx                                    :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/02 13:34:58 by alebaron        #+#    #+#              */
/* Updated: 2026/11/09 16:36:27 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import '../molecules.css';
import React from 'react';
import Input from '../../atoms/input/Input';
import Label from '../../atoms/text/Label';

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const LabelInput = ({class_css, name, txt_label, placeholder, type, css_input, autofocus = false, required = false, minLength, maxLength, pattern}) => (
    <div className={class_css}>
        <Label name={name} label={txt_label} class_css="lbl"/>
        <Input label={placeholder} type={type} class_css={"input " + css_input} name={name} autofocus={autofocus} required={required} minLength={minLength} maxLength={maxLength} pattern={pattern}/>
    </div>
);

export default LabelInput;