# GoalStream — Production Build

## What Changed

This is a hardened, production-ready version of the GoalStream football dashboard. Every critical bug was fixed and real-world concerns were addressed.

### Critical Bugs Fixed
- **Dead code**: `renderLiveScoreCenter()` and `updateLastUpdated()` were defined but never executed — now wired into the live page.
- **Broken init sequence**: `renderLeagues()` ran before `loadTodayMatches()` async completed, showing 0 matches per league. Now properly awaited.
- **Status detection**: `eventToMatch()` used fragile `diffMin > 95` logic and `??` on string scores. Replaced with robust `toNum()` helper and `strStatus` parsing.
- **Race conditions**: Added `AbortController` to all fetch requests with cleanup on page unload.
- **Search spam**: Added 300ms debounce to search input.
- **ID type mismatch**: `toggleFav()` now normalizes all IDs to strings to prevent API/demo data mismatches.
- **Image fallbacks**: Wikipedia hotlink blocking is now handled with multi-layer fallbacks (`apiUrl → TEAM_LOGOS → ui-avatars`).
- **YouTube autoplay blocked**: Removed forced autoplay; users click YouTube's native play button.
- **Escape key**: Modal, sidebar, and notification panel now all close with Escape.
- **Toast overflow**: Capped at 5 toasts to prevent DOM spam.

### Accessibility (a11y)
- Added `aria-label`, `aria-expanded`, `aria-controls`, `aria-hidden`, `role`, and `aria-selected` throughout.
- Added `visually-hidden` class for screen-reader-only labels.
- Added `focus-visible` outlines for keyboard navigation.
- Added `prefers-reduced-motion` support (disables all animations).
- Focus trap inside video player modal.

### Performance
- Added `loading="lazy"` to all dynamically generated images.
- Added `fetchpriority="high"` to hero images.
- Added `preconnect` hints to all critical origins.
- Added CSS `contain` on cards for layout containment.
- Added `scrollbar-gutter: stable` to prevent layout shift.

### PWA & Offline
- Added `manifest.json` for installable PWA support.
- Added `sw.js` service worker with cache-first strategy.
- Added offline detection bar and online/offline event handling.
- Demo data loads automatically when API fails or user is offline.

### SEO
- Added meta description, Open Graph, and Twitter Card tags.
- Added `theme-color` and `color-scheme`.
- Semantic HTML (`<main>`, `<nav>`, `<article>`, `<section>` with `aria-label`).

### Security
- Added `esc()` HTML-escape function for all dynamic content.
- Added `integrity` hash to Font Awesome CDN link.
- All `innerHTML` injections now use sanitized data.

## Deployment

1. Upload all 5 files to any static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages, S3, etc.).
2. Ensure `index.html`, `style.css`, `script.js`, `manifest.json`, and `sw.js` are in the same directory.
3. Open `index.html` in a browser. No build step required.

## Files
- `index.html` — Semantic, accessible, SEO-ready markup
- `style.css` — Production CSS with a11y, print, and motion preferences
- `script.js` — Hardened JavaScript with error boundaries and retry logic
- `manifest.json` — PWA manifest
- `sw.js` — Service worker for offline caching
