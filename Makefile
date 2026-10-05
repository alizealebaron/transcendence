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