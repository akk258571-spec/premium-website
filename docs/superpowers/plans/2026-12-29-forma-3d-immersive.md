# FORMA 3D Immersive Implementation Plan

> **For agentic workers:** Execute this plan task-by-task. Steps use checkbox syntax for tracking.

**Goal:** Rebuild FORMA as a premium dark studio website with a real interactive 3D hero, cohesive motion, and carefully composed responsive layouts.

**Architecture:** Keep the site static and build-free. Use semantic HTML, responsive CSS and browser-native JavaScript; load Three.js as a pinned ES module for the hero only, with a CSS fallback.

**Tech Stack:** HTML5, CSS, JavaScript modules, Three.js 0.188.0, Python standard library, Node.js 22.

**Spec:** docs/superpowers/specs/2026-12-29-forma-3d-immersive-design.md

## Global Constraints
- Never write to main, merge, or deploy.
- Preserve truthful concept labels and placeholder contact disclosure.
- Keep a build-free static site and pin the Three.js CDN version to 0.188.0.
- Respect reduced motion and preserve a useful non-WebGL fallback.
- Keep mobile navigation accessible and all content readable.

## Review Focus
- WebGL unavailable or module CDN unreachable: fallback scene and navigation still work.
- Reduced-motion preference enabled: no continuous 3D loop or reveal delay.
- Small mobile viewport: no horizontal overflow or clipped CTA/navigation.
- Keyboard-only navigation: menu state and focus remain predictable.
- Tab hidden / hero off-screen: renderer stops unnecessary work.

---

### Task 1: Semantic immersive page

**Files:**
- Modify: `index.html`
- Test: `tests/validate_site.py`

**Interfaces:**
- Produces semantic section IDs, hero canvas/fallback hooks, import map and accessible navigation for CSS/JS.

- [ ] Add structural checks for dark direction, import map, hero canvas and fallback, concept disclosures, and semantic anchors.
- [ ] Run validator and confirm it fails against the previous light page.
- [ ] Rewrite HTML with new hierarchy and accessible hooks.
- [ ] Run validator and confirm the HTML requirements pass.

### Task 2: Visual system and motion

**Files:**
- Modify: `styles.css`
- Test: `tests/validate_site.py`

**Interfaces:**
- Consumes HTML class names and IDs from Task 1.
- Produces responsive dark design tokens, visual compositions, reveal states, hover states and reduced-motion behavior.

- [ ] Add checks for dark palette tokens, responsive breakpoints, reduced-motion, progressive enhancement and focus-visible styling.
- [ ] Run validator and confirm it fails against the previous CSS.
- [ ] Rewrite CSS for desktop, tablet and mobile compositions.
- [ ] Run validator and confirm the CSS requirements pass.

### Task 3: Interactions and 3D hero

**Files:**
- Modify: `script.js`
- Test: `tests/validate_site.py`

**Interfaces:**
- Consumes `#hero-canvas`, `#hero-scene`, `.hero-fallback`, `.menu-toggle`, `#primary-nav` and `.reveal`.
- Produces guarded Three.js initialization, menu state management, scroll reveals, pointer response and visibility-aware animation.

- [ ] Add checks for pinned Three.js import, WebGL fallback, reduced-motion, resize, visibility and IntersectionObserver handling.
- [ ] Run validator and confirm it fails against the previous script.
- [ ] Implement accessible menu and guarded Three.js scene.
- [ ] Run Node syntax check and validator.

### Task 4: Documentation and final review

**Files:**
- Modify: `README.md`
- Review: all changed files and GitHub Actions workflow.

- [ ] Document local preview, pinned external runtime dependency, fallback behavior, checks and launch disclosures.
- [ ] Run `python tests/validate_site.py`.
- [ ] Run `node --check script.js`.
- [ ] Fetch changed files back from GitHub and inspect final content and diff.
- [ ] Verify the latest feature branch CI status when available.
- [ ] Do not merge, publish, or deploy.
