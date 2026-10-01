FROM node:slim

WORKDIR /app

COPY package*.json ./
RUN npm install

# COPY --chown=node:node . .

CMD ["npm", "start", "./src/index.js"]