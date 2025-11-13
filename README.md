# TypeScript Express Prisma Boilerplate

A production-ready boilerplate for building RESTful APIs with TypeScript, Express.js, and Prisma ORM.

## Features

- **TypeScript** - Type safety and modern JavaScript features
- **Express.js** - Fast, minimalist web framework
- **Prisma** - Next-generation ORM for Node.js and TypeScript
- **Security** - Helmet, CORS, XSS protection
- **Validation** - Request validation using Joi
- **Error Handling** - Centralized error handling
- **Logging** - Custom logger with color-coded output
- **Compression** - Response compression with gzip

## Project Structure

```
src/
├── config/          # Configuration files
├── controllers/     # Route controllers
├── middlewares/     # Custom middlewares
├── routes/          # API routes
├── utils/           # Utility functions
├── validations/     # Request validation schemas
├── app.ts           # Express app setup
├── index.ts         # Application entry point
└── prisma_client.ts # Prisma client instance

prisma/
└── schema.prisma    # Database schema
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- PostgreSQL database
- Docker and Docker Compose (optional, for local database)

### Installation

1. Install dependencies:

```bash
npm install
# or
yarn install
# or
bun install
```

2. Set up environment variables:

Create a `.env` file in the root directory:

```env
NODE_ENV=development
PORT=3000
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/boilerplate?schema=public"
LOG_LEVEL=debug
```

Or copy from the example:

```bash
cp .env.example .env
```

3. Start PostgreSQL database (using Docker):

```bash
docker-compose up -d
```

This will start:
- PostgreSQL on `localhost:5432`
- Adminer (database management UI) on `http://localhost:8080`

4. Generate Prisma client:

```bash
npm run prisma:generate
```

5. Run database migrations:

```bash
npm run prisma:migrate
```

### Development

Run the development server:

```bash
npm run dev
```

The server will start on `http://localhost:3000`

### Production

Build the project:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run prisma:generate` - Generate Prisma client
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:studio` - Open Prisma Studio
- `npm run prisma:push` - Push schema changes to database

## Quick Setup with Make

If you have `make` installed, you can use these commands:

```bash
# Complete setup (install, docker, generate, migrate)
make setup

# Start development
make dev

# Start Docker containers
make docker-up

# Stop Docker containers
make docker-down

# Open Prisma Studio
make prisma-studio

# See all available commands
make help
```

## API Endpoints

### Health Check
- `GET /v1/health` - API health check

### Authentication

- `POST /v1/auth/register` - User registration
- `POST /v1/auth/login` - User login

See [API.md](./API.md) for detailed API documentation.

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| NODE_ENV | Environment mode | development |
| PORT | Server port | 3000 |
| DATABASE_URL | PostgreSQL connection string | - |
| LOG_LEVEL | Logging level (debug/info/error) | info |

## Development Tools

### Docker Compose

The project includes a `docker-compose.yml` file for easy local development:

```bash
# Start database
docker-compose up -d

# Stop database
docker-compose down

# View logs
docker-compose logs -f

# Remove volumes (⚠️ deletes all data)
docker-compose down -v
```

Access Adminer at `http://localhost:8080`:
- System: PostgreSQL
- Server: postgres
- Username: postgres
- Password: postgres
- Database: boilerplate

### Prisma Studio

Open Prisma Studio to manage your database visually:

```bash
npm run prisma:studio
```

Access at `http://localhost:5555`

## Project Documentation

- [API Documentation](./API.md) - API endpoints and usage
- [Development Guide](./DEVELOPMENT.md) - Architecture and development practices
- [Contributing Guide](./CONTRIBUTING.md) - How to contribute

## License

MIT

