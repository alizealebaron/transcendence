# A baby baby Makefile.

# More rules will be needed to delete databases properly and init everything
# the right way.

run:	
		docker compose stop
		docker compose up -d

clean:	
		docker compose down
		docker compose rm