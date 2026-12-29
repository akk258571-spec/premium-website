# Implementation plan — FORMA premium landing

Spec: docs/superpowers/specs/2026-12-28-premium-studio-design.md
Branch: feature/premium-studio-landing
Base: main + existing feature branch

## Global constraints
- Never write to main or publish/deploy.
- Preserve real-world truth: no invented contact data, client work, testimonials, or performance claims.
- Keep zero runtime dependencies and no build step.
- Every production behavior change must have a validation check.

## Task 1 — semantic page and content hierarchy
- Rewrite index.html with refined metadata, semantic sections, accessible navigation, services, process, concept portfolio, contact, and footer.
- Preserve clear concept labels and an obvious contact placeholder warning.
- Expected: all navigation targets exist; document title/description and landmarks present.

## Task 2 — responsive visual system
- Rewrite styles.css as readable maintainable CSS.
- Add robust focus-visible styles, fluid typography, responsive grids, safe-area padding, reduced-motion support, and progressive enhancement selectors.
- Expected: CSS braces balanced; no animation hides content unless JS has initialized.

## Task 3 — resilient interactions
- Rewrite script.js for accessible menu state, Escape/outside click, focus restoration, breakpoint changes, year, and optional IntersectionObserver reveals.
- Expected: node --check script.js passes; menu logic is guarded if controls are absent; IO fallback reveals all content.

## Task 4 — automated quality checks
- Add tests/validate_site.py using Python standard library only.
- Add GitHub Actions workflow to run structural checks and JS syntax validation.
- Expected: validator passes on the finished site; workflow contains no secrets or unpinned user-controlled input.

## Task 5 — documentation and review
- Update README with local preview, quality checks, deployment notes, and owner-supplied launch items.
- Re-fetch every changed file from GitHub; inspect diff; run available checks locally where possible; create a PR only if a verified, complete branch is ready. Do not merge or deploy.

## Review focus
- No content hidden if JS is disabled or fails.
- Mobile navigation must expose accurate aria-expanded state and support keyboard operation.
- No placeholder content presented as real proof or contact details.
- No broken fragment links or missing assets.
- No external script dependencies.
