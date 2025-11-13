.PHONY: help install dev build start clean docker-up docker-down prisma-generate prisma-migrate prisma-studio prisma-push

help: ## Show this help message
	@echo 'Usage: make [target]'
	@echo ''
	@echo 'Available targets:'
	@awk 'BEGIN {FS = ":.*?## "} /^[a-zA-Z_-]+:.*?## / {printf "  %-20s %s\n", $$1, $$2}' $(MAKEFILE_LIST)

install: ## Install dependencies
	npm install

dev: ## Start development server
	npm run dev

build: ## Build for production
	npm run build

start: ## Start production server
	npm start

clean: ## Clean build artifacts and node_modules
	rm -rf dist node_modules

docker-up: ## Start Docker containers
	docker-compose up -d

docker-down: ## Stop Docker containers
	docker-compose down

docker-logs: ## View Docker logs
	docker-compose logs -f

prisma-generate: ## Generate Prisma client
	npm run prisma:generate

prisma-migrate: ## Run Prisma migrations
	npm run prisma:migrate

prisma-studio: ## Open Prisma Studio
	npm run prisma:studio

prisma-push: ## Push Prisma schema to database
	npm run prisma:push

setup: install docker-up prisma-generate prisma-migrate ## Complete project setup

reset-db: ## Reset database (⚠️  Warning: destroys all data)
	docker-compose down -v
	docker-compose up -d
	sleep 3
	npm run prisma:migrate
