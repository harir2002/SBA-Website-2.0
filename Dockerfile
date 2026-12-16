# Frontend build
FROM node:22-alpine AS frontend

WORKDIR /app/frontend

COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci

COPY frontend/ ./
RUN npm run build

# Backend dependencies, including the SQLite native module
FROM node:22-alpine AS backend

WORKDIR /app/backend

RUN apk add --no-cache python3 make g++
COPY backend/package.json backend/package-lock.json ./
RUN npm ci --omit=dev

# One image: built website plus the API
FROM node:22-alpine

WORKDIR /app

ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=5173
ENV FRONTEND_DIST=/app/frontend/dist
ENV FRONTEND_ORIGINS=https://www.sbainfo.in,https://sbainfo.in

COPY backend/ ./backend/
COPY --from=backend /app/backend/node_modules ./backend/node_modules
COPY --from=frontend /app/frontend/dist ./frontend/dist
COPY frontend/src/data/careers/jobs.js ./frontend/src/data/careers/jobs.js

WORKDIR /app/backend

EXPOSE 5173

CMD ["node", "server.js"]
