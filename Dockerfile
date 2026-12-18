# Imagen mínima del servidor MCP de PlacApi (stdio). La usan los directorios que inspeccionan
# el servidor, como Glama, y quien prefiera correrlo en contenedor:
#   docker run -i --rm -e PLACAPI_API_KEY placapi-mcp
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts
COPY tsconfig.json openapi.json ./
COPY scripts ./scripts
COPY src ./src
RUN npm run build && npm prune --omit=dev

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build --chown=node:node /app/package.json ./
COPY --from=build --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/dist ./dist
USER node
ENTRYPOINT ["node", "dist/index.js"]
