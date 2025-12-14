# Multi-stage build for production optimization
FROM python:3.11-slim as backend-base

# Install system dependencies
RUN apt-get update && apt-get install -y \
    gcc \
    g++ \
    curl \
    git \
    chromium \
    chromium-driver \
    && rm -rf /var/lib/apt/lists/*

# Set Chrome environment
ENV CHROME_BIN=/usr/bin/chromium
ENV CHROME_DRIVER=/usr/bin/chromedriver

WORKDIR /app

# Copy Python requirements
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Install Playwright browsers
RUN playwright install chromium
RUN playwright install-deps

# Backend stage
FROM backend-base as backend
COPY src/backend/ /app/src/backend/
EXPOSE 8000
CMD ["uvicorn", "src.backend.main:app", "--host", "0.0.0.0", "--port", "8000"]

# Frontend stage
FROM node:18-alpine as frontend-base
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

FROM frontend-base as frontend
COPY src/frontend/ /app/src/frontend/
COPY public/ /app/public/
COPY next.config.js ./
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]