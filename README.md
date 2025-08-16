# UI Accessibility Enhancements (Vue 3 + Vite)

A production-ready Vue 3 project demonstrating **WCAG-focused accessibility** fixes:
- Skip-to-content link, semantic landmarks
- Keyboard navigation (roving tabindex), focus management, and **focus trap** modal
- Accessible form with inline errors, `aria-*` attributes
- Dark/Light themes with strong color contrast
- Reduced-motion friendly animations
- ESLint with **vuejs-accessibility** rules

## Tech Stack
- **Vue 3** + **Vite**
- TypeScript
- SCSS-less, simple CSS variables (contrast-aware)
- ESLint + `eslint-plugin-vuejs-accessibility`
- GitHub Actions → GitHub Pages

## Quick Start
```bash
npm install
npm run dev
```
Build/Preview:
```bash
npm run build
npm run preview
```

## Linting (A11y)
```bash
npm run lint
```
The config includes `plugin:vuejs-accessibility/recommended`.

## Deploy to GitHub Pages
1. Push to your GitHub repo.
2. Repo → **Settings → Pages → Source: GitHub Actions**.
3. Push to `main`. The provided workflow publishes `dist/`.

## Key Files
- `src/components/AccessibleForm.vue` – proper labels, errors, aria-invalid.
- `src/components/AccessibleModal.vue` – focus trap + Escape support.
- `src/components/KeyboardList.vue` – roving tabindex/arrow keys.
- `src/components/LiveRegion.vue` – polite announcements.
- `src/utils/focusTrap.ts` – generic focus trap util.

## Notes
Use **Lighthouse** and **axe DevTools** to audit pages. This starter is designed to make fixes tangible for portfolio case studies.
