# FORMA — premium studio landing design

Date: 2026-12-28
Repository: akk258571-spec/premium-website
Target branch: feature/premium-studio-landing

## Intent
Turn the existing FORMA concept landing page into a polished, dependable, mobile-first studio website. Preserve the existing calm editorial direction: warm off-white surfaces, charcoal typography, restrained lime accents, geometric artwork, and precise typography.

## Audience and outcome
Visitors should quickly understand what the studio offers, see clearly labeled concept work, understand the working process, and find a truthful contact path. The page must remain usable with JavaScript disabled, reduced motion enabled, keyboard navigation, and narrow screens.

## Goals
- Strengthen visual hierarchy, spacing, responsive behavior, and editorial composition.
- Add a concise process section to explain how work moves from brief to launch.
- Keep the portfolio examples explicitly marked as concepts; do not invent client names or results.
- Improve semantic HTML, metadata, keyboard focus, and mobile navigation.
- Make reveal animation progressive enhancement: content is visible by default and only hidden after JavaScript successfully initializes.
- Add dependency-free automated structural checks and CI.

## Non-goals
- No framework, bundler, backend, analytics, tracking, or external UI library.
- No invented client projects, testimonials, prices, address, social profiles, or contact details.
- No deployment, merge to main, or public release as part of this change.

## Approaches considered
1. Keep vanilla HTML/CSS/JS and improve it. Chosen: smallest risk, zero build tooling, fits the current repository and keeps hosting simple.
2. Migrate to a framework and component system. Rejected: no dynamic product behavior requires it; adds dependencies and build/deployment complexity.
3. Rebuild as a multi-page site. Deferred: current brief and content support one strong landing page; additional pages would need real content.

## Design direction
- Preserve FORMA as the current working brand name.
- Keep the light editorial palette and restrained lime accent; refine typography and responsive rhythm.
- Use CSS geometry for original visual elements rather than stock imagery.
- Add a clear process section and improve service/project presentation.
- Maintain concept labels and visible launch checklist for missing owner-provided contact details.

## Technical decisions
- Static HTML5, CSS, and browser-native JavaScript.
- No third-party JavaScript dependencies.
- Mobile navigation remains accessible and usable without JavaScript; JS enhances it with a compact toggle.
- Reveal effects are opt-in after JS initialization; IntersectionObserver is optional.
- Respect prefers-reduced-motion and support keyboard focus.
- Add Python stdlib structural validation and Node syntax checking in GitHub Actions.

## Acceptance criteria
- All internal fragment links resolve to unique element IDs.
- Required metadata, landmarks, and local assets exist.
- JavaScript parses with Node.
- The page remains readable without JavaScript and with reduced motion.
- Responsive layout has mobile/tablet/desktop behavior with no fixed-width overflow.
- Placeholder portfolio and contact information are disclosed, not misrepresented.
- Changes remain on the feature branch; main is untouched.
