# HornetEats (Public)

A sample full‑stack app (Express + Vite React + Drizzle ORM + Neon/Postgres).

This repo is a **clean, public copy** with demo auth.

## Quick start

1. **Install deps**
   ```bash
   npm install
   ```
2. **Create `.env`**
   ```bash
   cp .env.example .env
   # edit .env and set DATABASE_URL and SESSION_SECRET
   ```
3. **Run in dev**
   ```bash
   npm run dev
   ```
4. **Build & start (production)**
   ```bash
   npm run build
   npm start
   ```

## Configuration

- `DATABASE_URL` — Postgres connection string.
- `SESSION_SECRET` — any random string.
- `PORT` — (optional) server port, defaults to 5000.

## Notes

- Authentication is a simple no‑auth stub in `server/auth.ts`.
  Replace with your provider if needed.
- Project cleaned to remove hosted‑environment files/config.

MIT License.