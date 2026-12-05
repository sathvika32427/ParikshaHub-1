FROM node:22-alpine

WORKDIR /app

COPY package.json bun.lock* package-lock.json* ./
RUN npm install --no-audit --no-fund

COPY tsconfig.json vite.config.ts index.html ./
COPY src ./src
COPY public ./public
COPY apps ./apps

EXPOSE 5173

CMD ["sh", "-c", "npx vite --host 0.0.0.0 --port ${WEB_PORT:-5173} --strictPort"]
