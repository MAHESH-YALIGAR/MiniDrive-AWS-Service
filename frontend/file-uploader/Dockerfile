
# Stage 1: Build React frontend
FROM node:22-bookworm-slim AS build

WORKDIR /app

# Copy dependency files
COPY package.json package-lock.json ./

# Install dependencies
RUN npm ci

# Copy frontend source code
COPY . .

# Build-time environment variables
ARG VITE_BACKEND_API
ARG VITE_AWS_BUCKET

ENV VITE_BACKEND_API=$VITE_BACKEND_API
ENV VITE_AWS_BUCKET=$VITE_AWS_BUCKET

# Build production frontend
RUN npm run build


# Stage 2: Serve frontend using Nginx
FROM nginx:alpine

# Remove default Nginx configuration
RUN rm /etc/nginx/conf.d/default.conf

# Copy production build
COPY --from=build /app/dist /usr/share/nginx/html

# Copy custom Nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Nginx listens on port 80
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
