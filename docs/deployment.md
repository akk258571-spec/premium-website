# Deployment

## Current release status

The application is Vercel-compatible and the production build is verified by GitHub Actions. No Vercel project or Supabase project has been created yet. The contact form returns a controlled `503` response until its Supabase environment variables are configured.

## 1. Runtime and build

Use Node.js 22.18 or newer and npm 10.9 or newer. Run `npm install`, `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build` before release.

Commit `package-lock.json` before relying on repeatable CI/hosting installs; once it exists, use `npm ci`.

Vercel should detect the Next.js framework automatically. Keep the project root at `/`, use the default Next.js build command (`npm run build`), and leave the output directory on its framework default.

## 2. Important: first Vercel deployment

Vercel documents that the first deployment of a new project is always a **Production** deployment, even when the first deploy is initiated from a non-production branch. Do not treat the first import as a harmless Preview deployment.

For this repository, keep `main` as the intended Production Branch. After the project has been initialized, pushes to `feature/ilya-work-3d-site` should create Preview deployments, while changes merged into `main` create Production deployments. Do not merge this branch until the site has been reviewed and the owner approves release.

## 3. Configure Supabase

1. Create a Supabase project with a parent/guardian helping manage the account.
2. Copy the Project URL and publishable key into Vercel Project Settings → Environment Variables.
3. Apply `supabase/migrations/202612290001_create_enquiries.sql` in the Supabase SQL editor.
4. Confirm that the `anon` role can insert rows but cannot select, update or delete rows in `public.enquiries`.

Required server-only variables: `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY`. Choose the Preview environment for the feature branch and Production for the eventual production release. Never put credentials in Git, screenshots, or chat. Do not use a service-role key in this application.

## 4. Preview verification

After Vercel and Supabase are configured, push a commit to `feature/ilya-work-3d-site` and open its Preview deployment URL. Test all pages at desktop and mobile widths, submit one clearly identifiable test enquiry, confirm the row appears in Supabase, verify that public reads remain denied, and check Vercel function logs for unexpected errors.

The contact endpoint validates input with Zod, bounds request size, validates same-origin requests, uses a honeypot field and applies a best-effort in-memory per-instance rate limit. The in-memory limiter is not shared across serverless instances. Before a high-traffic public launch, add a shared rate-limit or edge/WAF control.

## 5. Production release

Only after Preview verification and owner approval: create/review a pull request from `feature/ilya-work-3d-site` into `main`, confirm GitHub Actions is green, merge the reviewed pull request, and verify the Production deployment and HTTPS domain in Vercel.

No Vercel project or Supabase project is provisioned by this repository. Add account credentials and secrets only in the provider dashboards.
