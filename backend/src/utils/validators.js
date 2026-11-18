/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* validators.js                                     :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/09 14:21:57 by rruiz           #+#    #+#              */
/* Updated: 2026/11/18 09:58:19 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import result from "./return_result.js"
import prisma from "../lib/prisma.js"

// Vérifie qu'une valeur est une chaîne non vide.
export function isFilledString(value) {
    if (typeof value === "string" && value.length > 0) {
        return true
    }
    return false
}

// Vérifie la robustesse du mot de passe selon plusieurs règles de sécurité.
export function passwordValidation(password) {
    var lowerCaseLetters = /[a-z]/g;
    if (!password.match(lowerCaseLetters)) {
        return result(false, 400, "Invalid password, must contain at least 1 lowercase letter.")
    }
    var upperCaseLetters = /[A-Z]/g;
    if (!password.match(upperCaseLetters)) {
        return result(false, 400, "Invalid password, must contain at least 1 uppercase let.")
    }
    var numbers = /[0-9]/g;
    if (!password.match(numbers)) {
        return result(false, 400, "Invalid password, must contain at least 1 number.")
    }
    if (!(password.length >= 8)) {
        return result(false, 400, "Invalid password, password is too short, must be at least 8 characters.")
    }
    return result(true, 200, "Valid Password.")
}

// Valide le format de l'adresse e-mail.
export function emailValidation(email) {
    if (email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/) == null) {
        return result(false, 400, "Invalid Email.")
    }
    return result(true, 200, "Valid Email.")
}

export function nameValidation(name) {
    const regex = /^[a-zA-Z0-9_-]+$/
    if (!regex.test(name)) {
        return result(false, 400, "Invalid name, name must contain only letters, numbers, underscores, and hyphens.")
    }
    if (name.length > 30) {
        return result(false, 400, "Invalid name, must be at most 30 characters.")
    }

    return result(true, 200, "Valid Name.")
}

// Vérifie si l'id existe bien et est valide.
export async function isValidId(Id) {
    const userId = await prisma.user_showdown.findUnique({
        where: {
            user_id: Id
        }
    })

    if (userId === null){
        return false
    }

    return true
}

export function teamNameValidation(teamName) {
    if (String(teamName).trim() === "") {
        return result(false, 400, "Invalid team name; the team name must contain at least one character and cannot consist solely of spaces.")
    }

    const regex = /^[a-zA-Z0-9-_ ]+$/
    if (!regex.test(teamName)) {
        return result(false, 400, "Invalid team name, team name must contain only letters, spaces, numbers, underscores, and hyphens.")
    }
    if (teamName.length > 50) {
        return result(false, 400, "Invalid team name, must be at most 50 characters.")
    }

    return result(true, 200, "Valid team name.")
}

// Permet de pas flag un champ manquant comme une erreur.
export function isProvided(value) {
    return value !== undefined && value !== null
}
