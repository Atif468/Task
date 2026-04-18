# Grafterr Landing Page

A responsive React landing page for Grafterr built with Vite, using dynamic JSON content and a simulated local API.

## Features

- React functional components and hooks
- Dynamic content loaded from `src/data/content.json`
- Simulated network delay in `src/services/api.js`
- Responsive hero section with gradient headline and floating shapes
- Product carousel with desktop, tablet, and mobile behavior
- CSS-only skeleton loading states and error retry support
- Plain CSS styling, no Tailwind or Bootstrap used in the interface

## Setup

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

## Notes

- The page content is fetched from `src/data/content.json` via `fetch()` in `src/services/api.js`.
- The carousel logic is handled by `src/hooks/useCarousel.js`.
- The design is implemented using CSS custom properties and responsive layout rules.
