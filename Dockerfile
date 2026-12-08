FROM node:22-bookworm-slim AS task-list-api
WORKDIR /app
RUN apt-get update \
    && apt-get install -y --no-install-recommends ca-certificates openssl \
    && rm -rf /var/lib/apt/lists/*
COPY --chown=node:node package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY --chown=node:node prisma ./prisma
COPY --chown=node:node tsconfig.json ./
COPY --chown=node:node src ./src
RUN npm run prisma:generate
ENV NODE_ENV=production \
    PORT=4000
USER node
EXPOSE 4000
CMD ["./node_modules/.bin/tsx", "src/index.ts"]
