# Knowledge Freshness

Knowledge Freshness is an early-stage learning app scaffold for reviewing ideas after you study them. The project is being built in small tasks; the current version provides the application shell and starter pages for Today, Library, Import, Analytics, and Settings. Data entry, review scheduling, and analytics are not implemented yet.

## Technology

- Next.js and React with TypeScript
- PostgreSQL with Prisma migrations
- Docker Compose for the development app container

## Run with Docker

Requirements: Docker Desktop with the Compose plugin.

```sh
docker compose up --build
```

Open http://localhost:3000. Stop the app with `Ctrl+C`, or run `docker compose down` in another terminal.

## Run with Node.js

Requirements: Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Database-backed features will require a local PostgreSQL server and a `DATABASE_URL` in `.env.local`. The example connection string is in `.env.example`; `.env.local` is ignored by Git.

## Development commands

```sh
npm run lint
npm run typecheck
npm test
npm run build
```

Prisma commands:

```sh
npm run db:generate
npm run db:migrate
npm run db:status
```

The Prisma schema and committed migrations are under `prisma/`. Never put real passwords, API keys, or personal planning notes in committed files.