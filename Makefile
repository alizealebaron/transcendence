# A baby baby Makefile.

# More rules will be needed to delete databases properly and init everything
# the right way.

run:
		docker compose stop
		docker compose up -d

re:
		docker compose stop
		docker compose down --rmi local
		docker compose up -d

clean:
		docker compose down --rmi local -v
		docker system prune

# This is the simplest way I found to generate certificates.
# https://letsencrypt.org/docs/certificates-for-localhost/
certs:
		mkdir certs
		openssl req -x509 -out certs/localhost.crt -keyout certs/localhost.key \
		-newkey rsa:2048 -nodes -sha256 \
		-subj '/CN=localhost' -extensions EXT -config <( \
		printf "[dn]\nCN=localhost\n[req]\ndistinguished_name = dn\n[EXT]\nsubjectAltName=DNS:localhost\nkeyUsage=digitalSignature\nextendedKeyUsage=serverAuth")