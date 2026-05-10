# Bidstream

Live auction listings with instant price updates. Sellers publish items; buyers place offers until the window closes; balances and history stay consistent on the server.

## Stack

| Layer | Technology |
|-------|------------|
| Web app | React 18, TypeScript, Vite, Zustand, React Bootstrap |
| API | Node.js, Express, Sequelize, Socket.IO |
| Database | PostgreSQL |

## Repository layout

```
bidstream-web/   # SPA (Vite)
bidstream-api/   # REST API + WebSocket server
```

## Prerequisites

- Node.js 18+
- PostgreSQL 14+ (local or Docker)

## Database

Create a database and user that match `bidstream-api/config/config.js` (defaults below), or edit that file for your environment.

```js
development: {
  username: 'postgres',
  password: null,
  database: 'bidstream',
  host: '127.0.0.1',
  dialect: 'postgres',
},
```

## Environment

**API** — copy `bidstream-api/.env` (create if missing):

| Variable | Purpose |
|----------|---------|
| `JWT_SECRET` | Signing key for session tokens (use a long random string in production). |
| `CLIENT_ORIGIN` | Browser origin allowed for CORS and Socket.IO (default `http://localhost:5173`). |
| `PORT` | HTTP port (default `3000`). |

**Web** — optional `bidstream-web/.env`:

| Variable | Purpose |
|----------|---------|
| `VITE_API_URL` | API base URL. Omit in local dev to use the Vite proxy. |
| `VITE_SOCKET_URL` | Socket.IO URL. Omit in local dev to use the current origin. |

## Run locally

**1. API**

```bash
cd bidstream-api
npm install
npm run sequelize -- db:migrate
npm run dev
```

API listens on `http://localhost:3000` by default.

**2. Web**

```bash
cd bidstream-web
npm install
npm run dev
```

Open the printed URL (typically `http://localhost:5173`). The dev server proxies `/api`, `/auth`, and `/socket.io` to the API.

## Production build (web)

```bash
cd bidstream-web
npm run build
```

Serve the `dist/` folder behind your CDN or static host; set `VITE_API_URL` and `VITE_SOCKET_URL` when building so the client reaches your deployed API.
# bidstream-exam
