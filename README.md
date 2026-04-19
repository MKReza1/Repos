# NeonQR SaaS (React-only)

Production-ready QR utility web app scaffold built with **React + Vite + Tailwind**.

## React-only approach

This version intentionally uses a React-only architecture for local-first development:
- No mandatory backend dependency to run the app.
- Authentication is implemented as local mock auth in React context.
- QR history and state are persisted via browser localStorage.

## Features

- Real-time QR generator with styling controls.
- Export QR as PNG, SVG, and PDF.
- Protected dashboard/admin routes via React context.
- Local history persistence + analytics chart.
- Responsive glassmorphism UI + dark mode.
- PWA support via `vite-plugin-pwa`.

## Getting Started

```bash
npm install
npm run dev
```

## Deploy to Cloudflare Pages

Use:
- Build command: `npm run build`
- Output directory: `dist`
- Node: `20`

Ensure SPA fallback exists (already included):

`public/_redirects`

```txt
/* /index.html 200
```
