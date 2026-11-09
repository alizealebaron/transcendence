/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* SearchBar.jsx                                     :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/26 17:47:03 by alebaron        #+#    #+#              */
/* Updated: 2026/10/26 17:49:16 by alebaron        ###   ########.fr       */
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

const SearchBar = ({placeholder, name, class_css, setInput}) => {
	
	return (
		<div className={class_css}>
			<FaSearch id="search-icon" className="text-whit1"/>
			<input type="text" className="input-search" placeholder={placeholder} name={name} onChange={(e) => setInput(e.target.value)}/>
		</div>
	);
};
 
export default SearchBar;