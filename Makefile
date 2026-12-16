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

# More rules will be needed to delete databases properly and init everything
# the right way.

# +-----------------------------------------------------------------------+ #
# |                               Variables                               | #
# +-----------------------------------------------------------------------+ #

# Note d'alebaron: Sans ça, ça fonctionne pas sur Ubuntu parceque make utilise pas /bin/bash par défaut mais dash ? Ou un truc du genre.
#                  Et donc ça ne supporte pas les <( ... ), ça marche sur Arch parcequ'il pointe directement vers le /bin/bash. 
SHELL := /bin/bash

BOLD    := \033[1m
YELLOW  := \033[33m
RESET   := \033[0m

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
	mkdir certs
	openssl req -x509 -out certs/localhost.crt -keyout certs/localhost.key \
	-newkey rsa:2048 -nodes -sha256 \
	-subj '/CN=localhost' -extensions EXT -config <( \
	printf "[dn]\nCN=localhost\n[req]\ndistinguished_name = dn\n[EXT]\nsubjectAltName=DNS:localhost\nkeyUsage=digitalSignature\nextendedKeyUsage=serverAuth")

coin: run
	@printf "$(YELLOW)$(BOLD)                    $(RESET)\n"
	@printf "$(YELLOW)$(BOLD)    ~Coin coin~     $(RESET)\n"
	@printf "$(YELLOW)$(BOLD)  _      _      _   $(RESET)\n"
	@printf "$(YELLOW)$(BOLD)>(.)__ <(.)__ =(^)__$(RESET)\n"
	@printf "$(YELLOW)$(BOLD) (___/  (___/  (___/$(RESET)\n"
	@printf "$(YELLOW)$(BOLD)                    $(RESET)\n"
	@printf "$(YELLOW)$(BOLD)    ~Coin coin~     $(RESET)\n"

.PHONY: run re re-back stop clean certs coin