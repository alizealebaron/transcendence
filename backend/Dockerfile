FROM node:alpine

WORKDIR /app

COPY package*.json ./
COPY ORM/ ./ORM/

# COPY test.js ./

RUN npm install
# Besoin d'avoir un DATABASE_URL de base pour prisma donc une url qui ne sert à rien d'autre doit être donné. 
RUN DATABASE_URL="mysql://user:pass@localhost:3306/placeholder" npx prisma --config ORM/prisma.config.ts generate

# COPY --chown=node:node . .

EXPOSE 3000

# CMD ["node", "src/server.js"]
CMD ["node", "src/index.js"]