# ILYA WORK 3D Website — Design Specification

**Status:** Approved (v1.0)  
**Date:** 2026-12-29  
**Repository:** akk258571-spec/premium-website

## Intent

Build a distinctive, production-ready website for ILYA WORK, presenting digital services (websites, Telegram bots, and Python solutions) and converting visitors into qualified project enquiries. The visual direction is an experimental digital studio: dark editorial layout, bold typography, red/cyan accents, metallic 3D objects, and purposeful motion.

## Goals

- Deliver a visually memorable, responsive agency website inspired by the supplied reference video without copying its identity or assets.
- Present studio information, services, selected projects, and a clear contact path.
- Provide a working enquiry form backed by Supabase.
- Maintain accessibility, performance, security, and a reliable deployment workflow.

## Non-goals

- No customer accounts, payments, CMS, or complex admin dashboard in v1.
- No claim of client results, testimonials, or portfolio projects that have not been supplied and verified.
- No heavy 3D experience that blocks content or makes mobile devices unusable.

## Approved approach

Use Next.js App Router with TypeScript. Build the 3D scene with Three.js through React Three Fiber and Drei; use GSAP for controlled transitions and scroll-linked motion, with Lenis for smooth scrolling where it does not interfere with native accessibility or reduced-motion preferences. Use Supabase for enquiry storage and server-side validation. Host on Vercel and use GitHub Actions for CI.

Alternatives considered:
1. CSS/GSAP-only: lighter, but insufficient for the requested 3D visual direction.
2. Full 3D stack (selected): supports custom 3D scenes and expressive motion; requires performance budgets, lazy loading, and reduced-motion/mobile fallbacks.
3. WebGL-first custom application: offers maximum control but adds complexity without clear v1 benefit.

## Information architecture

- Home: hero, studio positioning, selected work, services preview, contact CTA.
- About: concise studio introduction and working approach.
- Services: websites, Telegram bots, Python development.
- Projects: project cards and case-study detail sections using verified content only.
- Contact: enquiry form with name, contact channel, service type, and project brief.

## Visual and interaction direction

- Dark near-black base, restrained red and cyan accents, high-contrast typography.
- Metallic/reflective 3D hero object (initial direction: chain/abstract chrome geometry), with restrained motion.
- Animated page transitions and scroll reveals; hover feedback for interactive elements.
- Responsive navigation and a readable mobile layout.
- Provide static/poster fallback for unsupported WebGL, low-power devices, and reduced-motion users.

## Technical constraints

- Next.js App Router and TypeScript.
- Three.js, @react-three/fiber, @react-three/drei, GSAP, Lenis, lucide-react, Zod, @supabase/ssr and Supabase JS.
- Keep secrets in environment variables; never expose service-role credentials in client code.
- Validate submissions server-side and apply Supabase Row Level Security.
- CI must run lint, type checks, and production build.
- Use a feature branch and pull request; do not commit directly to main.

## Open implementation decisions

The builder may choose current compatible stable package versions, exact component boundaries, typography, and 3D composition details. Real contact details, portfolio case studies, and production Supabase/Vercel secrets must be supplied/configured before public launch.
