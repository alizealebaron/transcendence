/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* return_result.js                                  :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/06 08:11:57 by shadox          #+#    #+#              */
/* Updated: 2026/10/07 07:53:55 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

// Utilitaire pour uniformiser les formats de réponse.
function result(ok, code, status) {
    return {"ok": ok, "code": code, "status": status}
}

export default result