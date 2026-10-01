FROM node:jod-trixie-slim

WORKDIR /app
COPY . .

RUN npm install

COPY --chown=node:node . .

EXPOSE 3000

ENV HOST=0.0.0.0 PORT=3000

CMD ["npm", "start", "./src/index.js"]