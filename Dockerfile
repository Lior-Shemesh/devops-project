### STAGE 1: Build ###
# This stage builds the React app into static files

# Use an official Node.js image as the base for building the app
FROM node:18-alpine AS build

# Set the working directory inside the container
WORKDIR /app

# Copy package.json and package-lock.json to leverage Docker layer caching
COPY package*.json ./

# Install all project dependencies
RUN npm install

# Copy the rest of the application source code
COPY ./src ./src

# Build the application for production, creating a 'build' folder
RUN npm run build

### STAGE 2: Production ###
# This stage serves the static files using a lightweight web server

# Use a lightweight Nginx image for the production environment
FROM nginx:1.25-alpine

# Copy the built static files from the 'build' stage into the Nginx public directory
COPY --from=build /app/build /usr/share/nginx/html

# Expose port 80, which is the default port for Nginx
EXPOSE 80

# The default Nginx command will start the server automatically when the container starts
CMD ["nginx", "-g", "daemon off;"]

