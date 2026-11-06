/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* get_info.js                                       :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: rruiz <rruiz@student.42.fr>               +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/03 12:56:58 by rruiz           #+#    #+#              */
/* Updated: 2026/11/03 13:14:50 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

async function pokemonInfo(pkmName) {
    
}

export async function getPokemonInfo(server) {
    server.get('/:pkm', async (request, reply) => {
        const pkmName = request.params.pkm
        
        const pkmInfo = pokemonInfo(pkmName)
    })
}
