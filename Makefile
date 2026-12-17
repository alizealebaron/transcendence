# ************************************************************************* #
#                                                                           #
#                                                      :::      ::::::::    #
#  Makefile                                          :+:      :+:    :+:    #
#                                                  +:+ +:+         +:+      #
#  By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+         #
#                                              +#+#+#+#+#+   +#+            #
#  Created: 2026/10/12 11:05:53 by ancourti        #+#    #+#               #
#  Updated: 2026/11/19 14:21:59 by rruiz           ###   ########.fr        #
#                                                                           #
# ************************************************************************* #

# A baby baby Makefile.

# +-----------------------------------------------------------------------+ #
# |                               Variables                               | #
# +-----------------------------------------------------------------------+ #

# Note d'alebaron: Sans ça, ça fonctionne pas sur Ubuntu parceque make utilise pas /bin/bash par défaut mais dash ? Ou un truc du genre.
#                  Et donc ça ne supporte pas les <( ... ), ça marche sur Arch parcequ'il pointe directement vers le /bin/bash. 
SHELL := /bin/bash

BOLD    := \033[1m
YELLOW  := \033[33m
RESET   := \033[0m

# For ft_transcendance.42.localhost, set "localhost".
BASE_DOMAIN := local

# +-----------------------------------------------------------------------+ #
# |                                Règles                                 | #
# +-----------------------------------------------------------------------+ #

run: certs
	docker compose stop
	docker compose up -d

re:
	docker compose stop
	docker compose down --rmi local
	docker compose up -d

re-back:
	docker compose build back
	docker compose up -d --force-recreate --no-deps back

stop: 
	docker compose stop

clean:
	docker compose down --rmi local -v
	rm -rf certs/
	docker system prune

fclean: clean
	sudo rm -rf data/

# This is the simplest way I found to generate certificates.
# https://letsencrypt.org/docs/certificates-for-localhost/
certs:
	rm -rf certs/
	mkdir certs
	openssl req -x509 -out certs/self-signed.crt -keyout certs/self-signed.key \
	-newkey rsa:2048 -nodes -sha256 \
	-subj '/CN=${BASE_DOMAIN}' -extensions EXT -config <( \
	printf '[dn]\nCN=${BASE_DOMAIN}\n[req]\ndistinguished_name = dn\n[EXT]\nsubjectAltName=DNS:${BASE_DOMAIN}\nkeyUsage=digitalSignature\nextendedKeyUsage=serverAuth')

coin: run
	@printf "$(YELLOW)$(BOLD)                    $(RESET)\n"
	@printf "$(YELLOW)$(BOLD)    ~Coin coin~     $(RESET)\n"
	@printf "$(YELLOW)$(BOLD)  _      _      _   $(RESET)\n"
	@printf "$(YELLOW)$(BOLD)>(.)__ <(.)__ =(^)__$(RESET)\n"
	@printf "$(YELLOW)$(BOLD) (___/  (___/  (___/$(RESET)\n"
	@printf "$(YELLOW)$(BOLD)                    $(RESET)\n"
	@printf "$(YELLOW)$(BOLD)    ~Coin coin~     $(RESET)\n"

.PHONY: run re re-back stop clean fclean certs coin