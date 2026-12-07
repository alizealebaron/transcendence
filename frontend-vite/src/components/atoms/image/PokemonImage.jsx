/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* PokemonImage.jsx                                  :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/09 16:41:57 by alebaron        #+#    #+#              */
/* Updated: 2026/12/07 10:19:33 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import '../atoms.css';
import Image from './Image';

/* +---------------------------------------------------------------------+ */
/* |                               Atoms                                 | */
/* +---------------------------------------------------------------------+ */

const front_url = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/';
const back_url = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/back/';

// Sprites Showdown (par nom), utilisés quand on n'a pas l'id du pokémon (ex: équipe adverse en combat)
const showdown_url = 'https://play.pokemonshowdown.com/sprites/gen5';
const showdown_back_url = 'https://play.pokemonshowdown.com/sprites/gen5-back';

// Noms où le tiret fait partie du nom de base (Showdown les écrit sans tiret)
const HYPHEN_BASE_NAMES = ['mr-mime', 'mr-rime', 'mime-jr', 'ho-oh', 'porygon-z', 'jangmo-o', 'hakamo-o', 'kommo-o', 'type-null'];

// "urshifu-rapid-strike" -> "urshifu-rapidstrike", "mr-mime" -> "mrmime"
function showdownName(name = "") {
    const n = name.toLowerCase();
    if (n.startsWith("tapu-")) return n.replace("-", "");
    const base = HYPHEN_BASE_NAMES.find((b) => n === b || n.startsWith(b + "-"));
    if (base) {
        const rest = n.slice(base.length + 1).replace(/-/g, "");
        return base.replace(/-/g, "") + (rest ? `-${rest}` : "");
    }
    const [first, ...rest] = n.split("-");
    return rest.length ? `${first}-${rest.join("")}` : first;
}

// num_pkm : image PokeAPI par id (prioritaire). pkm_name : image Showdown par nom, si on n'a pas l'id.
const PokemonImage = ({class_css, num_pkm, pkm_name, side = "front"}) => {
    if (num_pkm == null && pkm_name) {
        const base = side == "front" ? showdown_url : showdown_back_url;
        return <Image class_css={class_css} img={`${base}/${showdownName(pkm_name)}.png`} alt={"Image Pokemon " + pkm_name}/>
    }
    const url = side == "front" ? front_url : back_url;
    return <Image class_css={class_css} img = {url + num_pkm + ".png"} alt={"Image Pokemon " + num_pkm}/>
};
 
export default PokemonImage;