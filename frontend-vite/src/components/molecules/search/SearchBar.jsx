/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* SearchBar.jsx                                     :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/26 17:47:03 by alebaron        #+#    #+#              */
/* Updated: 2026/11/24 16:04:09 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import Input from '../../atoms/input/Input';
import { FaSearch } from "react-icons/fa";

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const SearchBar = ({placeholder, name, class_css, setInput, autofocus = false}) => {
	
	return (
		<div className={class_css}>
			<FaSearch id="search-icon" className="text-whit1"/>
			<input type="text" className="input-search" placeholder={placeholder} name={name} onChange={(e) => setInput(e.target.value)} autoFocus={autofocus}/>
		</div>
	);
};
 
export default SearchBar;