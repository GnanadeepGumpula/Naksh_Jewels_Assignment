# Use a lightweight Node version
FROM node:18-alpine

WORKDIR /app

# Install dependencies first for better caching
COPY package*.json ./
RUN npm install

# Copy the rest of the backend code
COPY . .

# Match the port used in your Express server
EXPOSE 5000

CMD ["node", "app.js"]
