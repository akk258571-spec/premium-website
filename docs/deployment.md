# Deployment

## 1. Install and verify

Use Node.js 22.16 or newer and npm 10.9 or newer.

```bash
npm install
npm run lint
npm run typecheck
npm test
npm run build
```

Commit the generated `package-lock.json` and use `npm ci` in repeatable environments.

## 2. Configure Supabase

1. Create a Supabase project.
2. Copy the Project URL and publishable key into the server environment variables.
3. Apply `supabase/migrations/202612290001_create_enquiries.sql`.
4. Confirm that the `anon` role can insert but cannot select, update or delete rows in `public.enquiries`.

Required variables:

- `SUPABASE_URL`
- `SUPABASE_PUBLISHABLE_KEY`

These variables are intentionally server-only. Never add a service-role key to this application or expose database credentials in browser code.

The contact endpoint validates the body with Zod, checks the request origin, limits payload size, uses a honeypot field and applies an in-memory per-instance rate limit. The in-memory limiter is best-effort and is not shared across serverless instances. Before a high-traffic public launch, add an edge/WAF or shared rate-limit service at the hosting layer.

## 3. Deploy to Vercel

1. Import the GitHub repository into Vercel.
2. Select the `feature/ilya-work-3d-site` branch for preview, or merge the reviewed pull request before production deployment.
3. Add `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` to the appropriate Vercel environments.
4. Deploy a preview and submit a test enquiry.
5. Confirm the row appears in Supabase, then verify that public reads remain denied.

No Vercel project or Supabase project is provisioned by this repository. Add account credentials and secrets only in the provider dashboards.
