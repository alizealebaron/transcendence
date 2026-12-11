/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* MoveLine.jsx                                      :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/24 12:28:26 by alebaron        #+#    #+#              */
/* Updated: 2026/11/25 13:32:42 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from "react";
import "../molecules.css";
import { capitalizeFirst } from "../../../utils/utils";
import { useTranslation } from "react-i18next";
import TypeBadge from "../../atoms/text/TypeBadge";
import MoveTypeImage from "../../atoms/image/MoveTypeImage";
import Text from "../../atoms/text/Text";
import { RxCross2 } from "react-icons/rx";

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const UndefinedMove = ({index, onClick}) => {

	const { t } = useTranslation();

	return (
		<div 
			className="flex flex-wrap items-center gap-2 rounded border hover:brightness-90 hover:cursor-pointer border-blue3 bg-blue5 px-3 py-5 text-sm my-1"
			onClick={() => onClick(index)}
		>
			Move {(index + 1)}
		</div>
	);
};

const InfoMove = ({index, move, deleteMove, onClick}) => {

	const { t } = useTranslation();

	return (
		<div 
			className="relative flex items-center justify-between gap-3 rounded border hover:brightness-90 hover:cursor-pointer border-blue3 bg-blue5 px-3 py-2 text-sm my-1"
			onClick={() => onClick(index)}
		>

			{/* Bloc principal : ligne du titre + description en dessous */}
			<div className="flex flex-col gap-1">
				<div className="flex items-center gap-2">
					<Text text={capitalizeFirst(move.atk_name)} class_css={"font-bold"} />
					<TypeBadge type={move.type.type_name} class_css="type_badge_little" />
					<MoveTypeImage category={move.atk_category} />
					{move.atk_power && (<Text text={move.atk_power + " BP"} class_css="text-xs opacity-90"/>)}
				</div>
				<Text text={move.atk_description} class_css="opacity-70"/>
			</div>

			{/* Croix à droite, centrée verticalement */}
			<button 
				type="button" 
				className="shrink-0 px-1 text-xl opacity-70 hover:text-error" 
				aria-label="Fermer"
				onClick={() => deleteMove(index)}
			>
				<RxCross2 />
			</button>
		</div>
	);
	
};

const MoveLine = ({index, move, deleteMove, onClick}) => {
	return (move ? <InfoMove move={move} index={index} deleteMove={deleteMove} onClick={onClick}/> : <UndefinedMove index={index} onClick={onClick}/>);
};
 
export default MoveLine;