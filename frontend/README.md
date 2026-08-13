# Investment Research Frontend + Auth API

This project now includes:

- Existing React frontend UI (unchanged visual design)
- A new Node/Express authentication API in `server/`
- PostgreSQL auth schema migrations in `supabase/migrations/`

## Auth Features

- `POST /auth/signup`
- `POST /auth/login`
- `POST /auth/refresh`
- `POST /auth/logout`
- `GET /auth/me`

Security behavior implemented:

- Password hashing with `bcrypt`
- Access token JWT expiration: 15 minutes
- Refresh token lifetime: 7 days
- Refresh token rotation
- Refresh token hashing at rest (`sha256`)
- `HttpOnly` refresh-token cookie
- Consecutive failed-login lockout: 5 attempts -> 15 minutes

## Environment Variables

Copy `.env.example` and set values for your environment.

Required values:

- `DATABASE_URL`
- `JWT_ACCESS_SECRET`
- `JWT_REFRESH_SECRET`

Frontend uses:

- `VITE_API_BASE_URL` (defaults to `http://localhost:4000`)

## Database Migration

Run your PostgreSQL migration workflow and include:

- `supabase/migrations/20260813103000_auth_tables.sql`

This migration creates:

- `users`
- `auth_refresh_tokens`

## Run

Install dependencies:

```bash
npm install
```

Run frontend + auth server:

```bash
npm run dev:full
```

Or run separately:

```bash
npm run dev
npm run dev:server
```

## Tests

Run auth tests:

```bash
npm run test:auth
```
