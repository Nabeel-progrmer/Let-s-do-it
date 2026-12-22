# Global AI Travel Companion

MP-01 establishes a lightweight modular travel companion. The project keeps a Next.js App Router frontend and an Express REST backend in separate root folders.

## Requirements

- Node.js 20+
- npm 10+
- MongoDB is optional for this milestone.

## Setup

```bash
npm install
npm --prefix frontend install
npm --prefix backend install
Copy-Item frontend/.env.example frontend/.env.local
Copy-Item backend/.env.example backend/.env
```

Start both applications with `npm run dev`. The frontend runs at `http://localhost:3000` and the backend at `http://localhost:4000`.

Authentication is configured through `backend/.env`; see [docs/development/authentication-setup.md](docs/development/authentication-setup.md). Without MongoDB and JWT secrets, public browsing remains available but account endpoints return an explicit configuration error.

See [docs/MP-01-implementation-report.md](docs/MP-01-implementation-report.md), [docs/MP-02-implementation-report.md](docs/MP-02-implementation-report.md), and [docs/architecture/authentication-architecture.md](docs/architecture/authentication-architecture.md) for scope and decisions.

MP-03 adds optional Travel DNA personalization and configuration-gated Google OAuth. See [docs/MP-03-implementation-report.md](docs/MP-03-implementation-report.md) and [docs/development/google-oauth-setup.md](docs/development/google-oauth-setup.md).

MP-04 adds curated destination discovery, detail pages, comparison, deterministic personalization, and authenticated saved destinations. See [docs/MP-04-implementation-report.md](docs/MP-04-implementation-report.md).
