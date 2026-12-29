# FORMA — 3D Immersive Studio Website

Date: 2026-12-29
Repository: akk258571-spec/premium-website
Implementation branch: feature/forma-3d-immersive

## Intent
Replace the previous light editorial landing page with a genuinely immersive, premium digital-studio experience. The user selected the 3D Immersive art direction and explicitly authorized proceeding without Product Design.

## Audience and outcome
A visitor should immediately understand that FORMA creates digital products, feel the studio's visual point of view, explore its services and concept projects, and reach the contact section. The experience should feel cinematic and tactile without sacrificing legibility, accessibility, or mobile performance.

## Visual direction
- Dark graphite / near-black foundation with warm ivory typography and restrained electric-lime accents.
- Large expressive typography, generous negative space, editorial section numbering and precise alignment.
- Hero is a cinematic 3D scene: a sculptural metallic knot / orbital object, atmospheric lighting, subtle particles and pointer-responsive motion.
- Project cards are large art-directed compositions with depth, hover tilt and restrained reveal transitions.
- Motion is a coherent system: intro staging, scroll reveals, subtle scene response, card interaction and button feedback. No gratuitous animation.
- Responsive layout is intentionally composed for narrow screens; 3D quality scales down and respects reduced-motion preferences.

## Goals
- Replace the visual direction, not merely add effects to the old layout.
- Use actual WebGL-rendered 3D for the hero, with an accessible CSS fallback.
- Keep the page static and build-free; use a pinned Three.js ES module from jsDelivr, version 0.188.0.
- Provide mobile navigation, keyboard support, focus-visible states, semantic landmarks and reduced-motion support.
- Keep concept projects explicitly labeled; do not invent clients, results, testimonials or contact details.
- Keep all work on this feature branch. No merge, deployment or publication.

## Non-goals
- No backend, CMS, analytics, tracking, form collection, paid libraries or build pipeline.
- No fabricated commercial portfolio proof or real contact information.
- No changes to main, no merge, no production deployment.

## Approaches considered
1. Keep vanilla HTML/CSS/JS and add a pinned Three.js module for the hero. Chosen: preserves static hosting and current repository while delivering real 3D.
2. Migrate to a framework and bundler. Rejected: adds build and dependency complexity without a product requirement.
3. Use CSS-only pseudo-3D. Rejected: insufficient for the user's explicit immersive 3D direction.

## Technical decisions
- HTML5, CSS, browser-native JavaScript modules.
- Three.js 0.188.0 loaded via a pinned jsDelivr import map; no unpinned latest URL.
- WebGL initialization is progressive enhancement. CSS hero artwork remains visible if module loading or WebGL fails.
- Cap device pixel ratio; pause rendering when the hero is off-screen or the tab is hidden.
- Use IntersectionObserver for reveal animation with a no-API fallback.
- Respect prefers-reduced-motion by disabling continuous and pointer-driven motion.
- Keep focus management and mobile menu behavior in vanilla JavaScript.

## Acceptance criteria
- Site has a coherent dark 3D immersive art direction on desktop and mobile.
- Hero initializes a real Three.js WebGL scene when supported and retains a useful fallback otherwise.
- Reduced-motion preference disables continuous animation and reveals content without transitions.
- Mobile menu is keyboard accessible and has correct aria-expanded state.
- All internal links resolve, local assets exist, and there are no invented portfolio claims or real contact details.
- Python structural checks and Node syntax checks pass.
- Changes remain on feature/forma-3d-immersive; main and the previous feature branch remain untouched.
