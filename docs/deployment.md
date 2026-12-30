# Deployment

## Release status

The application is a Next.js 16 App Router project. GitHub Actions verifies tests, ESLint, TypeScript and the production build. No hosting project or Supabase database has been provisioned yet.

## Recommended host: Netlify

Netlify is the default deployment target for this project because its Free plan permits commercial use, subject to its monthly usage allowance. The current Free allowance is 300 credits per month; when it is exhausted, projects can pause until the next billing cycle. Check the current plan terms before launch.

Netlify's maintained Next.js adapter supports the App Router, SSR, React Server Components, Route Handlers and image optimization. Standard Next.js detection is automatic; do not add a custom adapter or pin its version unless a real compatibility issue requires it.

Official references:
- https://www.netlify.com/pricing/
- https://www.netlify.com/platform/
- https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/
- https://docs.netlify.com/deploy/deploy-types/deploy-previews/

## 1. Runtime and build

The repository includes a `.node-version` file pinned to Node.js 22.18.0. Netlify reads this file to select the build runtime.

Keep these defaults:
- Framework: Next.js (auto-detected)
- Base directory: repository root
- Build command: `npm run build`
- Publish directory: leave the framework default unchanged

The repository currently does not commit `package-lock.json`, so Netlify will use `npm install`. Add a reviewed lockfile before treating installs as fully reproducible.

## 2. Safe preview workflow

The repository's `main` branch currently contains only the initial README. The completed application lives on `feature/ilya-work-3d-site`.

1. Have an eligible account owner (a parent/guardian can manage the hosting account) connect the GitHub repository to Netlify.
2. Keep `main` as the Production Branch; do not publish the feature branch as Production just to obtain a preview URL.
3. Create or use the draft pull request from `feature/ilya-work-3d-site` into `main`.
4. Netlify should build a Deploy Preview for that pull request. The base branch must be the production branch or a branch with branch deploys enabled.
5. Review the Deploy Preview URL before any merge. Netlify adds a `noindex` header to Deploy Previews.

Do not merge the pull request until the preview has been reviewed and the project owner approves release. A merge into `main` triggers the Production deployment.

## 3. Supabase setup

The site pages can render without Supabase credentials. Until the database is connected, the contact form returns a controlled `503` response.

An eligible account owner should:
1. Create a Supabase project.
2. Apply `supabase/migrations/202612290001_create_enquiries.sql` in the Supabase SQL editor.
3. Confirm the `anon` role can insert but cannot select, update or delete rows in `public.enquiries`.
4. Add these server-only variables in Netlify Project configuration → Environment variables:
   - `SUPABASE_URL`
   - `SUPABASE_PUBLISHABLE_KEY`
5. Add the variables to both Deploy Preview and Production scopes, then redeploy.

Never put credentials in Git, screenshots or chat. Do not use a service-role key in this application.

## 4. Preview verification

After deployment and Supabase configuration:
1. Open the Deploy Preview URL.
2. Test every page at desktop and mobile widths.
3. Submit a clearly identifiable test enquiry.
4. Confirm the row appears in Supabase.
5. Verify public reads remain denied and cross-origin requests are rejected.
6. Check Netlify function logs for unexpected errors.

The contact endpoint validates input with Zod, bounds request size, validates same-origin requests, uses a honeypot field and applies a best-effort in-memory per-instance rate limit. On Netlify, the limiter keys requests only from the platform-provided `x-nf-client-connection-ip` header; it does not trust client-supplied `x-forwarded-for`. When that platform header is absent (for example, local development), requests share an `unknown` bucket. The in-memory limiter is not shared across serverless instances. Before a high-traffic launch, add a shared rate-limit or edge/WAF control.

## 5. Vercel alternative

Vercel's Hobby plan is restricted to personal, non-commercial use. Because this website promotes a studio and its services, do not use Hobby for the commercial launch. Vercel Pro is currently listed at $20/month, plus applicable taxes and any additional usage; an eligible adult account owner would need to approve and manage any paid plan.

Vercel also requires account holders to be at least 16 years old. Account access must not be shared. See https://vercel.com/legal/terms and https://vercel.com/pricing.

## 6. Production release

After the preview and form tests pass, and after the owner approves the release:
1. Confirm GitHub Actions is green.
2. Merge the reviewed pull request into `main`.
3. Verify the Production deployment.
4. Add a custom domain only after the default HTTPS URL works and the owner approves any domain purchase.

No hosting project or Supabase project is provisioned by this repository. Secrets must be entered only in the provider dashboards by the eligible account owner.
