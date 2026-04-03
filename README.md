# Full Stack CRM

Enterprise-grade documentation for the Full Stack CRM project.

## 🚀 Project Overview

A modern CRM/task management platform built with:
- Backend: Node.js + TypeScript + Express
- Database ORM: Prisma + PostgreSQL
- Database modeling: Prisma schema with User, Team, Project, Task, Assignment, Attachments, Comments
- Security middleware: Helmet, CORS, Morgan logging

> Note: frontend source is not available in this repository (`frontend/.next` generated build artifacts only).

## 📦 Architecture

- `/server` contains the backend API and Prisma config
- `/server/prisma/schema.prisma` data model and migrations
- `/server/src/routes` API routing layer
- `/server/src/controllers` business/API logic
- `/server/prisma/seed.ts` seeded data ingestion script

## 📌 Prerequisites

- Node.js 18+ (or compatible)
- npm 10+ or yarn
- PostgreSQL database
- `DATABASE_URL` set (e.g. `postgresql://USER:PWD@HOST:PORT/DB?schema=public`)

## ⚙️ Setup (Local Development)

1. Install dependencies

```bash
cd server
npm ci
```

2. Configure `.env` (copy from `.env.example` if available):

```env
DATABASE_URL=postgresql://user:password@localhost:5432/fullstack_crm
PORT=5000
```

3. Generate Prisma client

```bash
npx prisma generate
```

4. Apply migrations (production: `npx prisma migrate deploy`; local: `npx prisma migrate dev`)

```bash
npx prisma migrate dev --name init
```

5. Seed the database

```bash
npx ts-node prisma/seed.ts
```

6. Start backend

```bash
npm run start # or `ts-node index.ts` (development)
```

## 🗂️ API Endpoints (v1)

Base server URL: `http://localhost:5000`

### Users

- `GET /users`
  - Returns all users
  - Response: `200` user array

### Teams

- `GET /teams`
  - Returns teams enriched with `productOwnerUsername` and `projectManagerUsername`

### Projects

- `GET /projects`
  - Returns all projects

- `POST /projects`
  - Create a project
  - Body:
    - `name` (string, required)
    - `description` (string, optional)
    - `startDate` (ISO datetime string, optional)
    - `endDate` (ISO datetime string, optional)
  - Response: `201` created project

### Tasks

- `GET /tasks/:projectId`
  - Get tasks in a project
  - Includes author, assignee, comments, attachments

- `POST /tasks`
  - Create task
  - Body:
    - `title` (string, required)
    - `description` (string, optional)
    - `status` (string, optional)
    - `priority` (string, optional)
    - `tags` (string, optional)
    - `startDate` (string/Date, optional)
    - `dueDate` (string/Date, optional)
    - `points` (integer, optional)
    - `projectId` (int, required)
    - `authorUserId` (int, required)
    - `assignedUserId` (int, optional)

- `PATCH /tasks/:taskId`
  - Update task status only
  - Body: `{ status: string }`

- `GET /tasks/user/:userId`
  - Get tasks where user is author or assignee

### Search

- `GET /search?query=...`
  - Query on tasks.title, tasks.description, project.name, project.description, users.username
  - Response: `{ tasks: [...], projects: [...], users: [...] }`

## 🧱 Database Models (Prisma)

- `User`: userId, cognitoId, username, profilePictureUrl, teamId
- `Team`: id, teamName, productOwnerUserId, projectManagerUserId
- `Project`: id, name, description, startDate, endDate
- `Task`: id, title, description, status, priority, tags, startDate, dueDate, points, projectId, authorUserId, assignedUserId
- `TaskAssignment`, `Attachment`, `Comment` as rich relations

## 🔐 Security & Hardening

- `helmet` for secure headers
- `cors` for cross-origin control
- `morgan` for request logging
- Input validation: currently minimal; add `zod`, `joi`, or `yup` for strict JSON schemas in production

## 🧪 Production-grade Enhancements

1. Add API versioning (`/api/v1` prefix).
2. Use request validation middleware.
3. Add JWT/role-based auth and secure endpoints.
4. Implement rate limiting (e.g., `express-rate-limit`).
5. Add centralized error handler and structured logger (Winston/Pino).
6. Use Docker for backend+db deploy.
7. Add CI: lint, test, build, migrate, seed, integration tests.

## 📦 Deployment (Docker + Cloud)

- Build artifacts, auto-scaling with K8s
- Set `NODE_ENV=production`
- Health checks
- Read-only DB replicas
- Migrations via `npx prisma migrate deploy`

## 🛠️ Troubleshooting

- `@prisma/client` import issue: run `npx prisma generate` and verify `generator client` output path. If using custom path, import from there.
- Prisma `Invalid `prisma.task.findMany``: validate `DATABASE_URL` and that migration has run.

## ✅ CLI Shortcuts

In `/server/package.json` add:

```json
"scripts": {
  "dev": "ts-node index.ts",
  "start": "node dist/index.js",
  "build": "tsc",
  "prisma:generate": "prisma generate",
  "prisma:migrate": "prisma migrate dev",
  "seed": "ts-node prisma/seed.ts"
}
```

## 📇 Contact & Ownership

- Maintainer: Project team
- Repository: `aatif/Projects/full-stack-crm`
- License: ISC
