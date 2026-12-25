# Irfan Hasan — Portfolio & Dynamic Admin CMS (`irfanhasan.xyz`)

A modern, editorial personal portfolio and dynamic content management platform built with:
- **Frontend:** Next.js (App Router, TypeScript, Tailwind CSS)
- **Backend:** NestJS REST API (TypeScript, JWT Admin Auth)
- **Database:** Supabase PostgreSQL (online) with automatic local JSON persistence fallback for dev

## Project Structure
```text
├── apps/
│   ├── web/         # Next.js frontend + Editorial Hero + Dynamic Admin Panel (/admin)
│   └── api/         # NestJS REST API connected to Supabase PostgreSQL
└── supabase/
    ├── schema.sql   # Full PostgreSQL schema + RLS policies
    └── seed.sql     # Starter seed data
```

## Quick Start (Local)

```bash
# Install dependencies for both apps
npm install

# Run NestJS API (http://localhost:4000/api)
npm run dev:api

# Run Next.js Web (http://localhost:3000)
npm run dev
```

Default local admin credentials (change via `.env`):
- **URL:** `http://localhost:3000/admin`
- **Email:** `admin@irfanhasan.xyz`
- **Password:** `ChangeMe123!`

## Deploying Online

### 1. Supabase PostgreSQL
1. Create a project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** and run `supabase/schema.sql`, then `supabase/seed.sql`.
3. Copy your `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

### 2. NestJS Backend (`apps/api`)
Deploy `apps/api` to Railway, Render, Fly.io, or VPS with env vars:
`SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `CORS_ORIGIN`.

### 3. Next.js Frontend on Vercel (`irfanhasan.xyz`)
1. Import `https://github.com/ridoytech/portfolio` into Vercel.
2. Set **Root Directory** to `apps/web`.
3. Add env vars: `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_SITE_URL=https://irfanhasan.xyz`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
4. Add custom domain `irfanhasan.xyz` in Vercel -> **Settings -> Domains**.
5. In **Namecheap -> Advanced DNS** for `irfanhasan.xyz`, add:
   - `A` record: Host `@`, Value `76.76.21.21`
   - `CNAME` record: Host `www`, Value `cname.vercel-dns.com`
