# Use Node.js 24 Alpine as base image
FROM node:24-alpine

# Set working directory in container
WORKDIR /app

# Copy package.json and package-lock.json first for better layer caching
COPY package.json package-lock.json ./

# Install dependencies using npm ci for reproducible builds
RUN npm ci

# Copy the rest of the application files
COPY . .

# Expose the application port
EXPOSE 3000

# Start the application
CMD ["npm", "start"]
