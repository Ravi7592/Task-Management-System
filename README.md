# Task Management System
# App Name - TaskFlow

## Project Overview
TaskFlow is a full-stack task management application that allows an authenticated
user to create, view, update, delete, search, filter, and sort their daily tasks.
After logging in, the user lands on a dashboard summarizing task counts by status
(Total, Pending, In Progress, Completed, Overdue). The application supports both
light and dark themes and is responsive across desktop, tablet, and mobile screen
sizes.

Authentication uses a single predefined admin account (no self-registration),
secured with JWT and bcrypt-hashed passwords. Task data is scoped per user in the
database, so the schema is ready to support multiple users in the future without
structural changes.
---

## Technology Stack

| Layer     | Technology                                      |
|-----------|--------------------------------------------------|
| Frontend  | React, TypeScript  |
| Backend   | Node.js, Express.js, TypeScript                  |
| Database  | MySQL                             |
| Auth      | JWT + bcrypt password hashing    |

---

## Installation Instructions

### Prerequisites
- Node.js v18 or later
- npm
- MySQL server (standalone, XAMPP, WAMP, or MAMP all work)

### Clone the project
```bash
project/
├── backend/
├── frontend/
├── database/
│   └── dataschema.sql
└── README.md
```

Install dependencies for both apps:
```bash
cd backend
npm install

cd ../frontend
npm install
```

---

## Environment Variables

### `backend/.env`
Copy `backend/.env.example` to `backend/.env` and fill in real values:

| Variable         | Description                                        | Example                       |
|-------------------|-----------------------------------------------------|--------------------------------|
| `PORT`            | Port the backend Express server listens on          | `5000`                         |
| `DB_HOST`         | MySQL host                                          | `localhost`                    |
| `DB_PORT`         | MySQL port                                          | `3306`                         |
| `DB_USER`         | MySQL username                                      | `root`                         |
| `DB_PASSWORD`     | MySQL password (blank is valid for XAMPP/WAMP defaults) | `yourpassword`             |
| `DB_NAME`         | Database name                                       | `task_management`              |
| `JWT_SECRET`      | Secret key used to sign JWTs (use a long random string) | `a_long_random_string`     |
| `JWT_EXPIRES_IN`  | Token lifetime (must include a unit: `1d`, `24h`, etc.) | `1d`                        |
| `CORS_ORIGIN`     | Allowed frontend origin                             | `http://localhost:5173`        |

### `frontend/.env`

| Variable               | Description                        | Example                          |
|-------------------------|-------------------------------------|-----------------------------------|
| `VITE_API_BASE_URL`     | Base URL the frontend calls for the API | `http://localhost:5000/api`   |

---

## Database Setup

1. Create the database and tables by running the provided schema:
```bash
   mysql -u root -p < database/dataschema.sql
```
   Or import `database/dataschema.sql` through phpMyAdmin (**Import** tab → select file → **Go**).

2. Seed the default admin user with a correctly bcrypt-hashed password
   (the hash shipped in `dataschema.sql` is a placeholder and should not be relied on):
```bash
   cd backend
   npm run seed
```
   This creates/overwrites the `admin@test.com` user with a proper hash for
   password `123456`.

### Default login credentials
| Email             | Password |
|--------------------|----------|
| `admin@test.com`  | `123456` |

---

## Running the Backend

```bash
cd backend
npm run dev
```

Expected output:


Other backend scripts:
| Command           | Purpose                                  |
|--------------------|-------------------------------------------|
| `npm run dev`      | Start in watch mode (nodemon + ts-node)  |
| `npm run build`    | Compile TypeScript to `dist/`            |
| `npm start`        | Run the compiled build (`dist/server.js`)|
| `npm run seed`     | Seed/reset the default admin user        |

---

## Running the Frontend

```bash
cd frontend
npm run dev
```

Expected output:

Open `http://localhost:5173` in a browser, log in with the default credentials
above, and you'll land on the Dashboard.

Other frontend scripts:
| Command            | Purpose                          |
|----------------------|-----------------------------------|
| `npm run dev`        | Start Vite dev server            |
| `npm run build`      | Type-check and build for production |
| `npm run preview`    | Preview the production build locally |

---

## API Documentation

All endpoints are prefixed with `/api`. All `/tasks` endpoints require a valid
JWT in the `Authorization: Bearer <token>` header.

### Auth

| Method | Endpoint            | Body                              | Description            |
|--------|----------------------|------------------------------------|--------------------------|
| POST   | `/api/auth/login`    | `{ "email": string, "password": string }` | Returns `{ token, user }` |
| POST   | `/api/auth/logout`   | —                                  | Stateless; client discards token |

### Tasks

| Method | Endpoint          | Body / Query                                                                 | Description                          |
|--------|--------------------|--------------------------------------------------------------------------------|----------------------------------------|
| GET    | `/api/tasks`       | Query: `search`, `status`, `priority`, `sortBy` (`newest`\|`oldest`\|`dueDate`) | List current user's tasks, filtered/sorted |
| GET    | `/api/tasks/stats` | —                                                                              | Dashboard counts (total, pending, in progress, completed, overdue) |
| GET    | `/api/tasks/:id`   | —                                                                              | Get a single task                    |
| POST   | `/api/tasks`       | `{ title, description?, priority, status, dueDate }`                          | Create a task                        |
| PUT    | `/api/tasks/:id`   | `{ title, description?, priority, status, dueDate }`                          | Update a task                        |
| DELETE | `/api/tasks/:id`   | —                                                                              | Delete a task                        |

### Response shape
All responses follow:
```json
{ "success": true, "data": { } }
```
or on error:
```json
{ "success": false, "message": "...", "details": [] }
```

A ready-to-import Postman collection is available covering all endpoints,
including success, validation-error, not-found, and unauthorized test cases.

---

## Assumptions Made

- No registration flow is required — a single admin account is seeded directly
  into the database, matching the assignment's stated credentials.
- JWT is stateless; "logout" is handled client-side by discarding the token
  rather than server-side session invalidation or token blacklisting.
- Tasks are scoped to a `user_id`, anticipating multi-user support later, even
  though only one user currently exists.
- "Overdue" is derived, not stored — a task is overdue if its `due_date` is in
  the past and its `status` is not `Completed`. This is computed both in the
  dashboard stats query and in the task list UI.
- Due-date validation (`cannot be earlier than today`) applies to new due dates
  entered on create/update; it does not retroactively block viewing or updating
  the status of tasks that are already overdue.
- Search is a partial, case-insensitive match on task title only, per the
  stated requirement (no description search).

## Known Limitations

- No pagination is implemented on the task list; all matching tasks are
  returned in a single response. This is acceptable for a single-user demo
  scale but would need pagination for large datasets.
- No refresh-token mechanism — once a JWT expires (default `1d`), the user
  must log in again.
- No automated test suite is included by default (unit/integration tests can
  be added on request).
- No rate limiting or brute-force protection on the login endpoint.
- Uses a single shared `root`-level DB user in local development instructions;
  production deployments should use a dedicated least-privilege database user.