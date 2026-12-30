# ILYA WORK — Digital Studio

Premium studio website for web development, Telegram bots and Python solutions.

## Stack

- Next.js App Router + React + TypeScript
- Three.js via React Three Fiber and Drei
- GSAP + Lenis
- Supabase SSR + PostgreSQL RLS
- Zod validation
- GitHub Actions CI; Netlify-ready deployment

## Local development

Requirements: Node.js 22.18+ and npm 10.9+.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

The public pages render without Supabase credentials. To store contact requests, fill in `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` in `.env.local`, then apply the SQL migration in `supabase/migrations/`.

## Quality checks

```bash
npm test
npm run lint
npm run typecheck
npm run build
```

## Project integrity

The Projects page distinguishes the studio's in-progress work from concept/demo cards. It does not claim unverified client outcomes, testimonials or metrics.

See [deployment.md](docs/deployment.md) for Netlify deployment and Supabase setup, including the Vercel alternative.
