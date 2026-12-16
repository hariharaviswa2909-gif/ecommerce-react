
# Use Node.js 22
FROM node:22-bookworm-slim

# Set working directory
WORKDIR /app

# Copy package configuration
COPY package*.json ./

# Install production dependencies
RUN npm install --omit=dev

# Copy backend source code
COPY . .

# Backend port
EXPOSE 5000

# Start the application
CMD ["npm", "start"]
