# ************************************************************************* #
#                                                                           #
#                                                      :::      ::::::::    #
#  insert_dataset.sh                                 :+:      :+:    :+:    #
#                                                  +:+ +:+         +:+      #
#  By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+         #
#                                              +#+#+#+#+#+   +#+            #
#  Created: 2026/12/14 17:35:37 by alebaron        #+#    #+#               #
#  Updated: 2026/12/14 17:39:06 by alebaron        ###   ########.fr        #
#                                                                           #
# ************************************************************************* #

#!/usr/bin/env bash
# insert_dataset.sh : Insert un jeu de données d'exemple dans la db avec curl
# Prérequis : curl et jq
# AVATAR_FILE=./test_avatar.jpg ./insert_dataset.sh

# +-----------------------------------------------------------------------+ #
# |                              Constantes                               | #
# +-----------------------------------------------------------------------+ #

BASE="https://ft_showdown.42.localhost/api"
PASSWORD="Test1234"
TMP_DIR="$(mktemp -d)"
trap 'rm -rf "$TMP_DIR"' EXIT

# Optionnel : image à uploader comme avatar pour les comptes crées
AVATAR_FILE="${AVATAR_FILE:-}"
