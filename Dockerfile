# Step 1: Build the Vite React App
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Step 2: Serve the app with Nginx
FROM nginx:alpine
# Remove default nginx static assets
RUN rm -rf /usr/share/nginx/html/*
# Copy custom Nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf
# Copy built static files from the build stage
COPY --from=build /app/dist /usr/share/nginx/html
# Expose port 8080 (Google Cloud Run's default port requirement)
EXPOSE 8080
# Run Nginx in the foreground
CMD ["nginx", "-g", "daemon off;"]
