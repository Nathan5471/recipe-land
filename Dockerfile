FROM node:22 AS frontend
WORKDIR /frontend
RUN corepack enable && corepack prepare pnpm@latest --activate
COPY frontend/package.json ./
COPY frontend/pnpm-lock.yaml ./
RUN pnpm install
COPY frontend/ ./
RUN pnpm run build

FROM node:22 AS backend
WORKDIR /backend
RUN corepack enable && corepack prepare pnpm@latest --activate
COPY backend/package.json ./
COPY backend/pnpm-lock.yaml ./
RUN pnpm install
COPY backend/ ./
COPY --from=frontend /frontend/dist ./public
RUN pnpm run build
RUN apt-get update && apt-get install -y \
    netcat-openbsd \
    && rm -rf /var/lib/apt/lists/*
COPY entrypoint.sh ./
RUN chmod +x entrypoint.sh

EXPOSE 3000
CMD ["./entrypoint.sh"]
