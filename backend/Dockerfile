FROM node:slim

WORKDIR /app

COPY package*.json ./
COPY ORM/ ./ORM/

# COPY test.js ./

RUN npm install
RUN npx prisma --config ORM/prisma.config.ts generate

# COPY --chown=node:node . .

CMD ["node", "src/server.js"]