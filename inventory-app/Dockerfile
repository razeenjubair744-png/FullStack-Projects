# Build stage for React frontend
FROM node:18-alpine AS frontend-build
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm install
COPY frontend/ ./
RUN npm run build

# Production stage for Express backend
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
# Copy built React files from the frontend-build stage
COPY --from=frontend-build /app/frontend/dist ./frontend/dist

EXPOSE 3000
CMD [ "npm", "start" ]
