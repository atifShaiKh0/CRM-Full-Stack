# production Dockerfile for backend server (Node + TypeScript + Prisma)
FROM node:20-alpine AS base

WORKDIR /app

# install app dependencies
COPY package.json package-lock.json ./
RUN npm ci --silent

# copy source and prisma schema
COPY . .

# generate prisma client, build TypeScript
RUN npx prisma generate --schema=prisma/schema.prisma
RUN npm run build || true

# runtime image
FROM node:20-alpine AS runtime
WORKDIR /app

COPY --from=base /app/package.json ./
COPY --from=base /app/package-lock.json ./
COPY --from=base /app/node_modules ./node_modules
COPY --from=base /app/dist ./dist
COPY --from=base /app/prisma ./prisma
COPY --from=base /app/.env ./.env

EXPOSE 5000

ENV NODE_ENV=production
ENV PORT=5000

CMD ["node", "dist/index.js"]
