FROM node:slim

WORKDIR /app

COPY package*.json ./
RUN npm install

# COPY --chown=node:node . .

CMD ["node", "src/server.js"]