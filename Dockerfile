# Dokerfile
# Use official Node.js 22 image as the base image
FROM node:22.20.0

# Set the working directory inside the container
WORKDIR /usr/src/app

# Install dependencies required for building native modules
# RUN apt-get update && apt-get install -y python3 g++ make openssl openssl-dev curl

# Copy package.json and package-lock.json to the working directory
COPY package*.json ./
COPY tsconfig.json ./


# Copy source code to the working directory
COPY /src ./src

# Install project dependencies
RUN npm install



# Build the TypeScript code
RUN npm run build

# Expose the application port
EXPOSE 5000

# Start the application
CMD ["npm", "start"]
