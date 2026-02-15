# Contact Management App

A full-stack contact management application built with React, Express.js, PostgreSQL, and Drizzle ORM.

## Tech Stack

- **Frontend:** React 18, TypeScript, TanStack Query, React Hook Form, Zod, Tailwind CSS
- **Backend:** Express.js, Drizzle ORM, PostgreSQL, Zod

## Prerequisites

- Node.js (v18+)
- PostgreSQL (v14+)
- npm

## Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/ashishxalpha/observenow-assignment.git
cd observenow-assignment
```

### 2. Set up the database

Make sure PostgreSQL is running, then create the database:

```bash
createdb -U postgres contacts_db
```

### 3. Configure environment variables

The server reads from `server/.env`. Update the connection string if your setup is different:

```
DATABASE_URL=postgres://postgres:your_password@localhost:5432/contacts_db
PORT=3001
```

### 4. Install dependencies & push schema

```bash
# backend
cd server
npm install
npm run db:push    # creates the saved_contacts table

# frontend
cd ../client
npm install
```

### 5. Run the app

Open two terminal windows:

```bash
# Terminal 1 - backend
cd server
npm run dev
```

```bash
# Terminal 2 - frontend
cd client
npm run dev
```

The frontend runs on [http://localhost:5173](http://localhost:5173) and proxies API requests to the backend on port 3001.

## API Endpoints

| Method | Endpoint            | Description                      |
| ------ | ------------------- | -------------------------------- |
| GET    | /api/contacts       | List contacts (supports `?search=`, `?page=`, `?limit=`) |
| POST   | /api/contacts       | Create a new contact             |
| DELETE | /api/contacts/:id   | Delete a contact by ID           |

## Features

- View, add, and delete contacts
- Search/filter by name or company
- Form validation (client + server side) using Zod
- Pagination for large contact lists
- Confirmation dialog before deleting
- Toast notifications for success/error feedback
- Loading spinners and error states
- Responsive design (mobile-friendly table layout)

## Assumptions

- Single-user app — no authentication required
- PostgreSQL is available locally (no Docker setup included)
- Search filters on `name` and `company` fields (case-insensitive)
- Empty optional fields are stored as `null` in the database
