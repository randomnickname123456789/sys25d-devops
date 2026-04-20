# Stage 1: Build the Vue application
FROM node:24 AS build-stage
WORKDIR /app

RUN corepack enable && corepack prepare pnpm@latest --activate

COPY pnpm-lock.yaml package.json ./

RUN pnpm install --no-frozen-lockfile

COPY . .
RUN pnpm run build

# Stage 2: Serve with Nginx
FROM nginx:stable-alpine as production-stage
# Copy the built files from the first stage
COPY --from=build-stage /app/dist /usr/share/nginx/html

# Copy a custom Nginx config to handle Vue routing (History Mode)
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 8080
CMD ["nginx", "-g", "daemon off;"]