FROM node:24-bookworm-slim

ENV NODE_ENV=production

WORKDIR /app

COPY --chown=node:node package.json package-lock.json ./
RUN chown node:node /app
USER node
RUN npm ci --omit=dev

COPY --chown=node:node . .

EXPOSE 8000

CMD ["node", "server.js"]
