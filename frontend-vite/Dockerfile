FROM node:alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

EXPOSE 3000

CMD ["npx", "vite", "--host", "--port", "3000"]