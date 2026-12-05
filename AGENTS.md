# pexel-nitro-ui

Monorepo to explore **Nitro UI** (native mobile UI with React) through a real use case: a mobile app for Pexels photos and videos.
The mobile app never calls Pexels directly. It calls our API, which proxies Pexels and holds the API key.

## Structure

Bun workspaces (`apps/*`, `packages/*`, `apps/mobile/Modules/*`).

| Path | Role | Stack |
|------|------|-------|
| `apps/api` | Pexels proxy API | Cloudflare Worker (wrangler), vitest. Key: `PEXELS_API_KEY` in `.dev.vars` |
| `apps/mobile` | Mobile app | Nitro UI 0.3.0, React 19, `nitro-ui-navigation` |
| `packages/shared` | Types and contracts shared by api and mobile (`@nitro-ui-pexel/shared`) | TypeScript only, no runtime deps |

Each app has its own `AGENTS.md` with stack-specific rules. Read it before working in that app.

## Commands

Run from the repo root:

- `bun install`
- `bun run api`: start the API locally (wrangler dev)
- `bun run mobile` / `bun run ios` / `bun run android`
- `bun run test`: API tests
- `bun run typecheck`: all workspaces

## Workflow

1. API first: endpoint in `apps/api`, types in `packages/shared`.
2. Then mobile: service calling the API, then screens.

One issue per small feature.
