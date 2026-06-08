# Base image
FROM node:22.22.3-alpine AS base
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PNPM_HOME/bin:$PATH"
RUN corepack enable pnpm
RUN corepack prepare pnpm@latest-11 --activate

# install
FROM base AS dependencies
WORKDIR /app
COPY package.json ./
RUN pnpm install --dangerously-allow-all-builds
RUN pnpm install -g serve

# build
FROM base AS build
WORKDIR /app
COPY . .
COPY --from=dependencies /app/node_modules ./node_modules
COPY --from=dependencies /app/pnpm-lock.yaml ./pnpm-lock.yaml
RUN pnpm build

# deploy
FROM base AS deploy
WORKDIR /app
RUN pnpm install -g serve

COPY --from=build /app/dist ./dist

EXPOSE 5173

CMD ["serve", "-s", "dist", "-l", "5173"]