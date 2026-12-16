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

import React, { useState } from 'react';
import { FaSearch, FaTimes } from "react-icons/fa";

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const SearchBar = ({ placeholder, name, class_css, setInput, autofocus = false }) => {

	const [value, setValue] = useState("");

	const handleChange = (e) => {
		setValue(e.target.value);
		setInput(e.target.value);
	};

	const handleClear = () => {
		setValue("");
		setInput("");
	};

	return (
		<div className={class_css}>
			<FaSearch id="search-icon" className="text-whit1" />
			<input
				type="text"
				className="input-search"
				placeholder={placeholder}
				name={name}
				value={value}
				onChange={handleChange}
				autoFocus={autofocus}
				maxLength={50}
			/>
			{value && (
				<FaTimes
					className="clear-icon"
					onClick={handleClear}
					role="button"
					aria-label="Effacer la recherche"
				/>
			)}
		</div>
	);
};

export default SearchBar;