/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* idCheck.js                                        :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/16 10:10:44 by rruiz           #+#    #+#              */
/* Updated: 2026/10/16 10:22:50 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import result from "./return_result.js"
import {isValidId} from "./validators.js"

export default async function idCheck(id) {
    // Verification de si friendId est bien un int.
    if (!Number.isInteger(id)) {
        return result(false, 400, "Id must be a integer.")
    }

    // Si l'ami n'existe pas.
    let exist
    try {
        exist = await isValidId(id)
    } catch (e) {
        return result(false, 500, e.message || "User lookup failed.")
    }

    if (!exist) {
        return result(false, 404, "User not found.")
    }

    return result(true, 200, "User found.")
}