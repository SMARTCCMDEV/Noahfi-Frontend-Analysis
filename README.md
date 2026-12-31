# [SYSTEM-NAME]

<!-- Replace [SYSTEM-NAME] and [REPO-NAME], set the one-line description, then delete this comment. -->

![UAT](https://github.com/SMARTCCMDEV/[REPO-NAME]/actions/workflows/ci-uat.yml/badge.svg?branch=uat)
![Production](https://github.com/SMARTCCMDEV/[REPO-NAME]/actions/workflows/ci-main.yml/badge.svg?branch=main)

> One-line description of what this system does.

This repository is either the frontend or the backend of one SMARTCCM system. The other half is its sibling repository. Standards live in [SMARTCCM-Engineering-Standards](https://github.com/SMARTCCMDEV/SMARTCCM-Engineering-Standards). Pipelines and infrastructure live in [SMARTCCM-Platform](https://github.com/SMARTCCMDEV/SMARTCCM-Platform).

| This repo | Path to production |
|---|---|
| `[system]-frontend` | `uat` → Vercel UAT. Squash merge `uat` → `main` → Vercel production. |
| `[system]-backend` | `uat` → image → GHCR → Render UAT, with Neon UAT and Redis Cloud UAT. Squash merge → image of that commit → Render production, Neon production, Redis Cloud production. |

---

## Documentation

| Document | Description |
|---|---|
| [Contributing](.github/CONTRIBUTING.md) | How to work on `uat` and how production is merged |
| [Security](.github/SECURITY.md) | Where to report a vulnerability. Full policy is in Engineering Standards. |
| [Changelog](CHANGELOG.md) | Release history |

---

## Getting started

Set the repository variable `SERVICE_KIND` to `frontend` or `backend` before the first push you care about. Create GitHub Environments `uat` and `production`, each with secret `DOPPLER_TOKEN`.

### Prerequisites

- Node.js 20+
- pnpm 10+
- Docker (backend: local Postgres)
- Doppler CLI

### Local development

```bash
git checkout uat
doppler setup
```

Backend, from SMARTCCM-Platform:

```bash
docker compose -f environments/LOCAL/docker-compose.yml up -d
doppler run -- pnpm install
doppler run -- pnpm exec prisma generate
doppler run -- pnpm exec prisma migrate dev
doppler run -- pnpm run start:dev
```

Frontend:

```bash
doppler run -- pnpm install
doppler run -- pnpm run dev
```

`DATABASE_URL` on a laptop points at Docker. `REDIS_URL` points at the Redis Cloud `local` database. Names are the same in every Doppler config.

### Environment variables

See [`.env.example`](.env.example) for the names. Values come from Doppler, not from a filled `.env`.

---

## Environments

| Environment | Branch | Deploys when |
|---|---|---|
| UAT | `uat` | Push is green |
| Production | `main` | Squash merge from `uat` is approved |

*Created from [SMARTCCM-Template-Repo](https://github.com/SMARTCCMDEV/SMARTCCM-Template-Repo).*
