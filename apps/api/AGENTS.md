# API structure

Code is grouped by feature, one folder per feature, files named `<feature>-<layer>.ts`.
File and folder names are kebab-case (`photos-controller.ts`, `pexels-types.ts`). Query parameters keep the camelCase of the shared contract (`perPage`).

| Path | Holds |
|------|-------|
| `src/index.ts` | Worker entry. `createApp(env)` instantiates services, controllers and routes by hand |
| `src/core/` | Shared plumbing: `http.ts` (`HttpError`, `json`), `router.ts`, `cache.ts`, `params.ts` (`parseRequest`, `queryOf`), `pagination.ts`, `openapi.ts` (`ApiError` schema, error responses) |
| `src/pexels/` | Pexels integration: `pexels-service.ts` (client, holds the key), `pexels-types.ts`, `pexels-mapper.ts` |
| `src/photos/` | `photos-routes.ts`, `photos-controller.ts`, `photos-service.ts`, `photos-dto.ts` (Zod schemas), `photos-openapi.ts` |
| `src/docs/` | `docs-routes.ts`, `docs-controller.ts`, `docs-service.ts` (builds `/openapi.json` from the routes, Swagger UI) |

Rules:

- Services and controllers are classes. Dependencies come in through the constructor; no IoC container.
- Routes parse nothing: controllers parse the request with `parseRequest(schema, ...)`, call the service, return `json(...)`.
- Request and response shapes are Zod schemas in `<feature>-dto.ts`. The same schema validates requests and generates `/openapi.json` (zod-openapi). Give reusable schemas a `.meta({ id })`; never hand-write JSON Schema.
- `test/contract.spec.ts` checks at type level that the schemas match `@nitro-ui-pexel/shared`. Add a line there for every new schema of a shared type. `packages/shared` stays free of runtime dependencies.
- Each route declares its `cacheTtl`. Routes without one are never cached.
- Each route declares its OpenAPI operation in `docs`, written in `<feature>-openapi.ts` from the feature's schemas.
- Only `src/pexels/` talks to Pexels.
- Tests mirror `src/` under `test/`.

# Cloudflare Workers

STOP. Your knowledge of Cloudflare Workers APIs and limits may be outdated. Always retrieve current documentation before any Workers, KV, R2, D1, Durable Objects, Queues, Vectorize, AI, or Agents SDK task.

## Docs

- https://developers.cloudflare.com/workers/
- MCP: `https://docs.mcp.cloudflare.com/mcp`

For all limits and quotas, retrieve from the product's `/platform/limits/` page. eg. `/workers/platform/limits`

## Commands

| Command | Purpose |
|---------|---------|
| `npx wrangler dev` | Local development |
| `npx wrangler deploy` | Deploy to Cloudflare |
| `npx wrangler types` | Generate TypeScript types |

Run `wrangler types` after changing bindings in wrangler.jsonc.

## Local Explorer (Debugging & Inspection)

When running `npx wrangler dev`, a Local Explorer API is available for inspecting and debugging local Workers, bindings, and storage state. The API base URL is printed in the terminal when the dev server starts.

Key endpoints (relative to the dev server URL):

| Endpoint | Description |
|----------|-------------|
| `GET /cdn-cgi/local/explorer/api/local/workers` | List local Workers and their bindings |
| `GET /cdn-cgi/local/explorer/api/storage/kv/namespaces` | List KV namespaces |
| `GET /cdn-cgi/local/explorer/api/d1/database` | List D1 databases |
| `GET /cdn-cgi/local/explorer/api/r2/buckets` | List R2 buckets |
| `GET /cdn-cgi/local/explorer/api/workers/durable_objects/namespaces` | List Durable Object namespaces |
| `GET /cdn-cgi/local/explorer/api/workflows` | List Workflows |
| `POST /cdn-cgi/local/explorer/api/local/observability/query` | Run a read-only SQL query (SELECT/WITH only) over captured request traces and console logs. Tables: `spans`, `logs` (read attributes via `json(attributes)`). Example: `curl -X POST <base>/cdn-cgi/local/explorer/api/local/observability/query -H 'Content-Type: application/json' -d '{"sql":"SELECT service, name, outcome, duration_ms FROM spans WHERE parent_id IS NULL LIMIT 20"}'` |
| `POST /cdn-cgi/local/explorer/api/local/observability/clear` | Clear all captured traces and logs |

If the routes above don't cover what you need, fetch the full OpenAPI schema (large - use only as a last resort): `GET /cdn-cgi/local/explorer/api`

Use the Local Explorer to debug issues by inspecting storage state (KV keys, D1 rows, R2 objects, DO storage), viewing Worker bindings, and querying request traces and logs captured during the dev session.

## Node.js Compatibility

https://developers.cloudflare.com/workers/runtime-apis/nodejs/

## Errors

- **Error 1102** (CPU/Memory exceeded): Retrieve limits from `/workers/platform/limits/`
- **All errors**: https://developers.cloudflare.com/workers/observability/errors/

## Product Docs

Retrieve API references and limits from:
`/kv/` · `/r2/` · `/d1/` · `/durable-objects/` · `/queues/` · `/vectorize/` · `/workers-ai/` · `/agents/`

## Best Practices (conditional)

If the application uses Durable Objects or Workflows, refer to the relevant best practices:

- Durable Objects: https://developers.cloudflare.com/durable-objects/best-practices/rules-of-durable-objects/
- Workflows: https://developers.cloudflare.com/workflows/build/rules-of-workflows/
