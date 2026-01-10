# Base image for both development and production
FROM node:22 as base

# Install dnsutils package
RUN apt-get update && apt-get install -y dnsutils

RUN echo "alias show-ip='dig +short myip.opendns.com @resolver1.opendns.com'" >> ~/.bashrc

RUN mkdir -p /usr/src/app

WORKDIR /usr/src/app

ENV PATH /usr/src/app/node_modules/.bin:$PATH

# Increase memory allocation for Node.js
ENV NODE_OPTIONS=--max-old-space-size=8192

# Manually install pnpm instead of using Corepack
RUN npm install -g pnpm

# Development stage
FROM base as dev

# Copy package.json and pnpm-lock.yaml for development
COPY package.json pnpm-lock.yaml* /usr/src/app/

# Install dependencies, including TypeScript and required tools for development
RUN pnpm install
RUN pnpm add -D typescript

# Copy the entire project directory
COPY . /usr/src/app

# Start the application in development mode
CMD ["pnpm", "run", "dev"]

# Production build stage
FROM base as build

# Copy package files
COPY package.json pnpm-lock.yaml* /usr/src/app/

# Install dependencies optimized for production
RUN pnpm install --frozen-lockfile --prod=false

# Copy source files
COPY . /usr/src/app/

# Create a .env.production file with build-time environment variables
# This will be used during the build process
ARG NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL

# Build the application with environment variables
RUN pnpm build

# Production runtime stage
FROM base as prod

# Copy package files
COPY package.json pnpm-lock.yaml* /usr/src/app/

# Install only production dependencies
RUN pnpm install --frozen-lockfile --prod=true

# Copy the built application from the build stage
COPY --from=build /usr/src/app/.next /usr/src/app/.next
COPY --from=build /usr/src/app/public /usr/src/app/public
COPY --from=build /usr/src/app/next.config.mjs /usr/src/app/next.config.mjs

# Start the Next.js application in production mode
CMD ["pnpm", "run", "start"]

# Expose port 3000 (default port for Next.js)
EXPOSE 3000
