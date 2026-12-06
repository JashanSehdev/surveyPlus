FROM node:24-alpine AS base

#dependencies
FROM base AS deps

WORKDIR /app

COPY package*.json ./

RUN npm ci


#build
FROM base as builder
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN npm run build

#production
FROM base AS production

WORKDIR /app

ENV NODE_ENV=production


RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

COPY --from=builder --chown=nextjs:nodejs /app/public ./public

USER nextjs


EXPOSE 3000

ENV HOSTNAME="0.0.0.0"

CMD ["node", "server.js"]