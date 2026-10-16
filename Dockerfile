# One container for the whole app:
#   Step 1 builds the React website.
#   Step 2 runs the Express API and serves the built website from the same server.

# ---------- Step 1: build the React frontend ----------
FROM node:22-alpine AS frontend-build
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm ci
COPY frontend/ ./
RUN npm run build

# ---------- Step 2: run the Express backend ----------
FROM node:22-alpine
WORKDIR /app
COPY backend/package*.json ./
RUN npm ci --omit=dev
COPY backend/src ./src
# The built website goes into backend/public, which app.js serves.
COPY --from=frontend-build /app/frontend/dist ./public

ENV NODE_ENV=production
ENV PORT=5000
EXPOSE 5000
CMD ["node", "src/server.js"]
