# ILYA WORK 3D Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a responsive, premium ILYA WORK studio website with a performant 3D hero, service and project content, and a secure Supabase enquiry flow.

**Architecture:** Next.js App Router provides routes and server components. Client components are limited to interactive navigation, animation, and the React Three Fiber scene. A server-side route handler validates enquiry submissions and writes them to Supabase under least-privilege policies.

**Tech Stack:** Next.js, React, TypeScript, Three.js, @react-three/fiber, @react-three/drei, GSAP, Lenis, lucide-react, Zod, @supabase/ssr, Supabase JS, GitHub Actions, Netlify.

**Spec:** `docs/superpowers/specs/2026-12-29-ilya-work-3d-site-design.md`

## Global Constraints

- Keep `main` unchanged; work on `feature/ilya-work-3d-site` and open a pull request.
- Use current mutually compatible stable package versions and commit the lockfile.
- No fabricated portfolio projects, testimonials, metrics, or customer logos.
- Never expose Supabase service-role keys or other secrets to the browser.
- Enquiry validation must run server-side; database access must follow least privilege and RLS.
- 3D must be lazy-loaded and have mobile, WebGL-unavailable, and reduced-motion fallbacks.
- All primary flows must work on narrow mobile screens and with keyboard navigation.

## Review Focus

- Empty, malformed, oversized, or spammy enquiry submissions must be rejected safely.
- Missing Supabase configuration must not crash static pages; the form must show a useful configuration/error state.
- WebGL unavailable or reduced motion enabled must leave the hero understandable and usable.
- Long headings and project titles must not overflow at narrow viewport widths.
- Keyboard users must be able to navigate menus, links, and form controls with visible focus.

---

### Task 1: Bootstrap the Next.js application and quality gates

**Files:**
- Create: `package.json`, lockfile, `tsconfig.json`, `next.config.ts`, `eslint.config.mjs`, `.gitignore`
- Create: `src/app/layout.tsx`, `src/app/globals.css`, `src/app/page.tsx`
- Create: `.github/workflows/ci.yml`

**Interfaces:**
- Produces the runnable Next.js App Router shell and scripts `dev`, `build`, `start`, `lint`, and `typecheck`.

- [ ] **Step 1:** Scaffold the app with TypeScript, App Router, src directory, ESLint, and npm.
- [ ] **Step 2:** Install the approved visual/runtime dependencies and record exact versions in the lockfile.
- [ ] **Step 3:** Add lint, typecheck, and production-build scripts; configure GitHub Actions to run them on pushes and pull requests.
- [ ] **Step 4:** Run lint, typecheck, and production build; resolve all failures.
- [ ] **Step 5:** Commit the bootstrap as an isolated commit.

### Task 2: Establish design tokens and shared site shell

**Files:**
- Create: `src/components/site-header.tsx`, `src/components/site-footer.tsx`, `src/components/page-transition.tsx`
- Create: `src/lib/site-config.ts`
- Modify: `src/app/layout.tsx`, `src/app/globals.css`

**Interfaces:**
- Shared navigation links target `/`, `/about`, `/services`, `/projects`, and `/contact`.
- Site config exports typed brand metadata and navigation data.

- [ ] **Step 1:** Add design tokens for background, text, accent colors, spacing, typography, borders, and motion.
- [ ] **Step 2:** Implement responsive header/navigation and footer with semantic landmarks and visible focus states.
- [ ] **Step 3:** Add restrained route/page transition behavior that respects reduced motion.
- [ ] **Step 4:** Verify header, footer, and navigation at mobile and desktop viewport sizes.
- [ ] **Step 5:** Commit the shared shell.

### Task 3: Build the 3D hero and motion system

**Files:**
- Create: `src/components/hero/hero-section.tsx`, `src/components/hero/hero-scene.tsx`, `src/components/hero/hero-fallback.tsx`
- Create: `src/lib/motion.ts`
- Modify: `src/app/page.tsx`

**Interfaces:**
- `HeroSection` renders accessible headline/CTA content independently of the canvas.
- `HeroScene` is a client-only, dynamically imported visual layer; it must not own essential text or navigation.
- Motion helpers centralize reduced-motion checks and GSAP setup/cleanup.

- [ ] **Step 1:** Add a lightweight hero fallback and verify it renders without WebGL.
- [ ] **Step 2:** Implement a custom chrome/abstract chain-inspired 3D object with React Three Fiber and Drei.
- [ ] **Step 3:** Lazy-load the canvas and tune rendering for mobile, device pixel ratio, and visibility.
- [ ] **Step 4:** Add GSAP entrance/scroll motion and Lenis integration with cleanup and reduced-motion handling.
- [ ] **Step 5:** Verify no hydration errors, no blocking canvas on mobile, and usable fallback behavior.
- [ ] **Step 6:** Commit the hero and motion system.

### Task 4: Implement the public pages and content components

**Files:**
- Create: `src/app/about/page.tsx`, `src/app/services/page.tsx`, `src/app/projects/page.tsx`, `src/app/contact/page.tsx`
- Create: `src/components/section-heading.tsx`, `src/components/service-card.tsx`, `src/components/project-card.tsx`
- Create: `src/content/services.ts`, `src/content/projects.ts`
- Modify: `src/app/page.tsx`

**Interfaces:**
- Content modules export typed arrays for services and verified projects.
- Project cards support an explicit “concept/demo” label where a project is not a shipped client case.

- [ ] **Step 1:** Add typed service content for websites, Telegram bots, and Python development.
- [ ] **Step 2:** Build About and Services pages with shared section/card components.
- [ ] **Step 3:** Build Projects page and home-page selected-work section from typed content, without inventing client claims.
- [ ] **Step 4:** Build Contact page shell and consistent CTA links.
- [ ] **Step 5:** Verify all routes, responsive layouts, metadata, and internal links.
- [ ] **Step 6:** Commit the public pages.

### Task 5: Add secure Supabase enquiry handling

**Files:**
- Create: `src/lib/supabase/server.ts`, `src/lib/validations/enquiry.ts`, `src/app/api/enquiries/route.ts`
- Create: `supabase/migrations/202612290001_create_enquiries.sql`
- Modify: `src/app/contact/page.tsx`, `.env.example`

**Interfaces:**
- Zod schema validates `name`, `contact`, `service`, and `brief`.
- `POST /api/enquiries` accepts JSON and returns structured success/validation/error responses.
- Supabase table `enquiries` stores submissions; browser clients cannot read submissions.

- [ ] **Step 1:** Write validation tests for valid, missing, malformed, and oversized fields.
- [ ] **Step 2:** Create the SQL migration with constraints and RLS enabled; permit only the intended insert path and deny public reads/updates/deletes.
- [ ] **Step 3:** Implement server-side Supabase client using server-only environment configuration.
- [ ] **Step 4:** Implement the route handler with Zod validation, safe error handling, and basic abuse controls.
- [ ] **Step 5:** Connect the accessible contact form to the endpoint with pending, success, and failure states.
- [ ] **Step 6:** Run tests, lint, typecheck, and build; commit the enquiry flow.

### Task 6: Production verification and deployment readiness

**Files:**
- Modify: `README.md`, `.github/workflows/ci.yml`
- Create: `docs/deployment.md`

- [ ] **Step 1:** Document local setup, required environment variables, Supabase migration, and Netlify configuration.
- [ ] **Step 2:** Run lint, typecheck, tests, and production build from a clean install.
- [ ] **Step 3:** Check responsive behavior, keyboard navigation, reduced motion, WebGL fallback, form validation, and route metadata.
- [ ] **Step 4:** Configure the Netlify project and environment variables only when the eligible account owner connects the repository.
- [ ] **Step 5:** Open a pull request from `feature/ilya-work-3d-site` to `main`; do not merge without review.
