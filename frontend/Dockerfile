# EasyRent frontend (React + Vite), served by nginx
# Build:  docker build -t easyrent-frontend .
# Run:    docker run -d -p 8080:80 --name easyrent-frontend easyrent-frontend
# Open:   http://localhost:8080

# ---------- Stage 1: build the React website ----------
# Start from Node.js 24 and call this stage "build"
FROM node:24-alpine AS build
WORKDIR /app

# Install the packages first (Docker can reuse this step if they did not change)
COPY package*.json ./
RUN npm ci

# Copy the code and build it into plain HTML/CSS/JS files in the "dist" folder
COPY . .
RUN npm run build

# ---------- Stage 2: serve the built website with nginx ----------
# nginx is a small, fast web server. Node.js is not needed anymore.
FROM nginx:alpine

# Our nginx settings (send index.html for React pages like /browse)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Take ONLY the built files from stage 1
COPY --from=build /app/dist /usr/share/nginx/html

# nginx listens on port 80 inside the container
EXPOSE 80
