# StayLedger — Decentralized P2P Rentals on Stellar

StayLedger is a standalone Next.js web application for peer-to-peer short-term property rentals powered by Stellar and Soroban smart contracts, featuring Freighter wallet onboarding, interactive Leaflet property discovery, escrow-backed bookings, host/tenant dashboards, and PWA offline support.

> Derived from the Apache-2.0 licensed [Rentars](https://github.com/Rentars/Rentars) project (`apps/web`), rebranded and packaged as a standalone frontend repository.

---

## Features

- **Property Discovery & Interactive Map** — Browse, filter, and map rental listings with Leaflet & clustering.
- **Freighter Wallet & Escrow Checkout** — Connect Stellar wallets and review USDC escrow booking terms transparently.
- **Host & Tenant Dashboards** — Manage listings, bookings, notifications, and export CSV financial reports.
- **Multi-Language & Dark Mode** — Full i18n locale switching, dark/light themes, and PWA manifest/service worker support.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) + React 19 + TypeScript |
| Styling | Tailwind CSS v4 + Radix primitives |
| Maps & Charts | Leaflet + React Leaflet + Recharts |
| Blockchain | `@stellar/stellar-sdk` + `@stellar/freighter-api` |
| Forms & Validation | `react-hook-form` + Zod |
| Testing | Vitest + Playwright + Storybook |

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

### 3. Run development server & production build

```bash
npm run dev      # Start Next.js dev server on http://localhost:3000
npm run build    # Build production standalone Next.js bundle
npm run start    # Start production server
```

---

## License

Licensed under the [Apache License 2.0](LICENSE) — © Rentars Contributors & StayLedger Contributors.
