FROM node:24-alpine

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY prisma ./prisma
COPY src ./src
RUN npm run prisma:generate
COPY prisma.config.ts tsconfig.json ./
RUN npm prune --omit=dev

ENV NODE_ENV=production

USER node

EXPOSE 8082

CMD ["node", "--experimental-strip-types", "src/index.ts"]
