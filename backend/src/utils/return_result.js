/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* return_result.js                                  :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/06 08:11:57 by shadox          #+#    #+#              */
/* Updated: 2026/10/06 10:27:46 by shadox          ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

// Utility to standardize response formats (success or error).
function result(ok, code, status) {
    return {"ok": ok, "code": code, "status": status}
}

export default result