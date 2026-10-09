/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* patch.js                                          :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/09 12:49:00 by rruiz           #+#    #+#              */
/* Updated: 2026/10/09 14:22:55 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

async function patchProfile() {
    
}

export default async function patchUser(server) {
    // PATCH /api/profile : modification de son propre profil.
    server.patch('/', async (request, reply) => {
        const {name, email, password, avatar, language} = request.body ?? {}

       

        return {name:name,email:email,password:password,avatar:avatar,language:language}
    })
}

// curl -w "\n" -X POST http://localhost:3001/api/login -H "Content-Type: application/json" -H "Authorization: Bearer 2035c23f-a265-4476-b45e-a139d02ddc76" -d '{"name":"test","password":"Test1234","email":"prout@g.f", "avatar":"t.png", "language":"ENGLISH"}'