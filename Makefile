.PHONY: help install dev setup test clean build docker-up docker-down logs

# Default target
help:
	@echo "WebScraper Platform - Available Commands:"
	@echo ""
	@echo "Development:"
	@echo "  install     - Install all dependencies"
	@echo "  dev         - Start development servers"
	@echo "  setup       - Initial project setup"
	@echo "  test        - Run all tests"
	@echo ""
	@echo "Docker:"
	@echo "  docker-up   - Start all Docker services"
	@echo "  docker-down - Stop all Docker services"
	@echo "  logs        - Show Docker logs"
	@echo "  clean       - Clean Docker containers and volumes"
	@echo ""
	@echo "Production:"
	@echo "  build       - Build for production"
	@echo "  deploy      - Deploy to production"

# Installation
install:
	python -m venv venv
	./venv/Scripts/activate && pip install --upgrade pip
	./venv/Scripts/activate && pip install -r requirements.txt
	npm install

# Development
dev:
	@echo "Starting development environment..."
	docker-compose up -d postgres redis opensearch kafka ollama victoriametrics grafana netdata
	@echo "Waiting for services to start..."
	sleep 30
	@echo "Installing AI models..."
	docker exec -it webscraper-ollama ollama pull llama3:8b || echo "Will pull models on first run"
	docker exec -it webscraper-ollama ollama pull codellama || echo "Will pull models on first run"
	@echo "Starting backend server..."
	./venv/Scripts/activate && uvicorn src.backend.main:app --reload --host 0.0.0.0 --port 8000 &
	@echo "Starting frontend server..."
	npm run dev &
	@echo "Development environment started!"
	@echo "Frontend: http://localhost:3000"
	@echo "Backend API: http://localhost:8000"
	@echo "Grafana: http://localhost:3000 (admin/admin123)"

# Initial setup
setup: install
	@echo "Creating .env file..."
	cp .env.example .env
	@echo "Please edit .env file with your configuration"
	@echo "Running database migrations..."
	docker-compose up -d postgres
	sleep 10
	./venv/Scripts/activate && python scripts/init_db.py
	@echo "Setup complete!"

# Testing
test:
	@echo "Running Python tests..."
	./venv/Scripts/activate && pytest tests/ -v
	@echo "Running JavaScript tests..."
	npm test

# Docker commands
docker-up:
	docker-compose up -d

docker-down:
	docker-compose down

logs:
	docker-compose logs -f

clean:
	docker-compose down -v
	docker system prune -f
	docker volume prune -f

# Production build
build:
	docker build -t webscraper-platform:latest -f docker/Dockerfile .

# Quick start (all-in-one)
start: setup docker-up dev

# Stop all services
stop:
	docker-compose down
	pkill -f uvicorn || true
	pkill -f next || true