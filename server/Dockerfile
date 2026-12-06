FROM node:24-alpine AS build

WORKDIR /usr/app

COPY package*.json ./

RUN npm ci

COPY . .

RUN npm run build


#production
FROM node:24-alpine AS production

WORKDIR /usr/app

ENV NODE_ENV=production

COPY package*.json ./

RUN npm ci --omit=dev && npm cache clean --force

COPY --from=build /usr/app/dist ./dist

EXPOSE 3001

CMD ["node", "dist/main.js"]