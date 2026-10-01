FROM node:jod-trixie-slim

WORKDIR /app
COPY . .

RUN npm install

COPY --chown=node:node . .

EXPOSE 3000

ENV NODE_ENV=development PORT=3000

CMD ["node", "src/server.js"]