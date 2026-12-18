# EasyRent backend (Express + MongoDB Atlas)
# Build:  docker build -t easyrent-backend .
# Run:    docker run -d -p 5000:5000 --env-file .env --name easyrent-backend easyrent-backend

# 1. Start from a small Linux image that already has Node.js 24 installed
FROM node:24-alpine

# 2. All next commands run inside the /app folder in the container
WORKDIR /app

# 3. Copy only package.json and package-lock.json first,
#    so Docker can reuse the installed packages if they did not change
COPY package*.json ./

# 4. Install the packages exactly as in package-lock.json (no dev tools)
RUN npm ci --omit=dev

# 5. Copy the rest of the backend code (index.js, models, seed.js)
COPY . .

# 6. The server listens on port 5000
EXPOSE 5000

# 7. The command that starts the server when the container runs
CMD ["node", "index.js"]
