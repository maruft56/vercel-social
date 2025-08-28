# Vercel Social Starter

A tiny, no-nonsense social media starter you can deploy on **Vercel** in minutes.

**Stack**
- Next.js (App Router)
- TailwindCSS (minimal, dark theme)
- NextAuth (GitHub OAuth)
- Vercel Postgres (`@vercel/postgres`)
- Zero-migration boot: tables auto-create at runtime (for MVP only)

## Features
- GitHub sign-in (NextAuth)
- Create posts (max 2000 chars)
- Like/unlike
- Home feed + simple profile page
- Clean UI and Vercel-ready

---

## 1) Local dev

```bash
pnpm i   # or npm i / yarn
cp .env.example .env.local
# fill GITHUB_ID, GITHUB_SECRET, NEXTAUTH_SECRET (e.g. `openssl rand -base64 32`)
# OPTIONAL: set POSTGRES_URL to a local/remote Postgres. If you skip it, create a Vercel Postgres DB for deployment.
pnpm dev
```

Open http://localhost:3000

> Tables are created automatically on first request. For a real app, switch to a proper migration workflow later (e.g., Drizzle/Prisma).

---

## 2) Deploy to Vercel

1. Push this project to a GitHub repo.
2. Create a **Vercel** project (New Project → Import).
3. Add **Vercel Postgres**: Vercel Dashboard → Storage → Postgres → Link to your project.
4. In Vercel → Settings → Environment Variables, set:
   - `NEXTAUTH_URL` = `https://your-vercel-domain.vercel.app`
   - `NEXTAUTH_SECRET` = a long random string
   - `GITHUB_ID`, `GITHUB_SECRET` from a GitHub OAuth App (Authorization callback URL: `https://your-vercel-domain.vercel.app/api/auth/callback/github`)
   - `POSTGRES_URL` automatically added by Vercel Postgres
5. Deploy.

---

## 3) What to build next
- Comments (new table)
- Image uploads (Vercel Blob or UploadThing)
- Pagination / Infinite scroll
- User profiles with @handles
- Notifications & real-time (Pusher/Ably/Supabase Realtime)
- Proper schema migrations (Drizzle) and indexes
- Rate limiting & input validation (zod) on API routes

---

## License
MIT
