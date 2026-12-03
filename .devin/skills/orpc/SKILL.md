---

name: orpc
description: oRPC v2 (beta) reference — procedures, routers, middleware, errors, RPC/OpenAPI handlers and links, contracts, streaming, plugins, and integrations. Use when working with @orpc/* packages, adding API endpoints, debugging type errors, or checking exact v2 APIs (v1 docs differ).
---

# oRPC v2 reference

Complete copy of https://orpc.dev/llms-full.txt (oRPC **v2 beta** docs), split
into per-topic files under `reference/`. This repo pins `@orpc/*` to
`2.0.0-beta.*` — v1 APIs differ, so always check these files instead of
relying on memory of v1.

**How to use:** find the topic below, read `reference/<file>.md` before
writing or fixing code. Each file is self-contained and links to its source
page. For project-specific wiring (procedure layout, error style, client
usage) prefer the `/new-api-endpoint` skill — it encodes this repo's
conventions; use this skill for exact library APIs.

## Essentials (read these first)

| Topic                                         | File                                  |
| --------------------------------------------- | ------------------------------------- |
| Getting started, mental model                 | `reference/getting-started.md`        |
| Procedure builder (input/output/errors/meta)  | `reference/procedure.md`              |
| Router composition, lazy loading              | `reference/router.md`                 |
| Middleware (context injection, `.use`)        | `reference/middleware.md`             |
| Context and dependency injection              | `reference/context.md`                |
| Error handling (`ORPCError`, typed `.errors`) | `reference/error-handling.md`         |
| Migrating from v1 (breaking changes!)         | `reference/migrating-from-orpc-v1.md` |
| Runtime requirements                          | `reference/runtime-requirements.md`   |

## RPC protocol

| Topic                                                      | File                          |
| ---------------------------------------------------------- | ----------------------------- |
| RPC overview                                               | `reference/rpc.md`            |
| RPCHandler (serving, method control, interceptors)         | `reference/rpc-handler.md`    |
| RPCLink (client side, headers, `origin` + path-only `url`) | `reference/rpc-link.md`       |
| Protocol details                                           | `reference/rpc-protocol.md`   |
| Serializer (Date, BigInt, Map, Set, files)                 | `reference/rpc-serializer.md` |
| Adapter imports per runtime                                | `reference/rpc-adapters.md`   |

## Client

| Topic                                              | File                                 |
| -------------------------------------------------- | ------------------------------------ |
| Client overview                                    | `reference/client.md`                |
| Server-side clients (`call`, `createRouterClient`) | `reference/server-side-clients.md`   |
| Client-side clients                                | `reference/client-side-clients.md`   |
| Client error handling (`safe`, `isDefinedError`)   | `reference/client-error-handling.md` |
| DynamicLink                                        | `reference/dynamiclink.md`           |
| Router from client                                 | `reference/router-from-client.md`    |

## OpenAPI / REST

| Topic                                  | File                                                                                                |
| -------------------------------------- | --------------------------------------------------------------------------------------------------- |
| OpenAPI overview                       | `reference/openapi.md`                                                                              |
| Routing (methods, paths, params)       | `reference/openapi-routing.md`                                                                      |
| Input/output mapping                   | `reference/openapi-input-and-output-mapping.md`                                                     |
| OpenAPIHandler / OpenAPILink           | `reference/openapi-handler.md`, `reference/openapi-link.md`                                         |
| Spec generation (3.0/3.1/3.2)          | `reference/openapi-specification.md`                                                                |
| Scalar/Swagger UI                      | `reference/scalar-swagger.md`                                                                       |
| Bracket notation, serializer, adapters | `reference/bracket-notation.md`, `reference/openapi-serializer.md`, `reference/openapi-adapters.md` |

## Contract-first

`reference/contract-first.md`, `reference/contract.md`,
`reference/procedure-contract.md`, `reference/router-contract.md`,
`reference/contract-implementation.md`,
`reference/contract-client-factory.md`,
`reference/generate-contract-from-openapi.md`

## Streaming, files, realtime

- `reference/asynciteratorobject-sse.md` — server-side streaming/SSE
- `reference/asynciteratorobject-in-client.md` — consuming streams
- `reference/binary-data.md` — File/Blob/binary

## Plugins (`@orpc/server/plugins`, `@orpc/client/plugins`)

CORS `reference/cors-handler-plugin.md` · batch `reference/batch-plugin.md` ·
retry `reference/retry-plugin.md` · dedupe `reference/dedupe-plugin.md` /
`reference/dedupe-middleware.md` · compression
`reference/request-compression-plugin.md` /
`reference/response-compression-plugin.md` /
`reference/batch-response-compression-plugin.md` · headers
`reference/request-headers-plugin.md` /
`reference/response-headers-plugin.md` · validation
`reference/request-validation-plugin.md` /
`reference/response-validation-plugin.md` · smart coercion
`reference/smart-coercion-plugin.md` · timeout `reference/timeout-plugin.md` ·
cookie jar `reference/cookie-jar-plugin.md` · CSRF/method/override/static/tmp
`reference/get-method-csrf-protection-plugin.md`,
`reference/head-method-plugin.md`, `reference/method-override-plugin.md`,
`reference/static-file-plugin.md`, `reference/tmp-file-upload-plugin.md`,
`reference/rethrow-handler-plugin.md`,
`reference/retry-after-plugin.md`, `reference/signal-sync-plugin.md` ·
index `reference/plugins.md`

## Integrations

- **TanStack Query** (`orpc.*.queryOptions` etc.): `reference/tanstack-query-integration.md`
- **Next.js**: `reference/next-js-integration.md` (+ adapter `reference/next-js-adapter.md`)
- **OpenTelemetry**: `reference/opentelemetry-integration.md`
- **Better Auth**: `reference/better-auth-integration.md`
- **MCP**: `reference/mcp-integration.md`
- **Zod / Valibot / ArkType / Standard Schema**: `reference/zod-integration.md`, `reference/valibot-integration.md`, `reference/arktype-integration.md`, `reference/standard-schema-integration.md`
- AI SDK, Effect, MSW, SWR, Pinia Colada, NestJS, tRPC, Pino, Evlog, Hibernation, Cloudflare traces, TanStack AI, Web Workers hibernation: `reference/<name>-integration.md`

## Adapters (serving)

`reference/fetch-api-adapter.md` (Bun/Deno/edge) ·
`reference/node-http-adapter.md` · `reference/express-js-adapter.md` ·
`reference/fastify-adapter.md` · `reference/hono-adapter.md` ·
`reference/next-js-adapter.md` · `reference/websocket-adapters.md` ·
`reference/message-port-adapter.md` · plus `astro`, `nuxt`, `sveltekit`,
`tanstack-start`, `solidstart`, `react-router`, `h3`, `elysia`, `expo`,
`aws-lambda`, `cloudflare-workers`, `browser`, `electron`, `web-workers`,
`worker-threads` — all `reference/<name>-adapter.md`.
Index: `reference/adapters.md`.

## Recipes & helpers

Testing/mocking `reference/testing-and-mocking.md` · SSR optimization
`reference/optimizing-server-side-rendering-ssr-for-fullstack-frameworks.md` ·
monorepo setup `reference/monorepo-setup.md` · validation customization
`reference/validation-customization.md` · publishing a client
`reference/publish-client-to-npm.md` · breaking-change detection
`reference/detecting-breaking-changes.md` · helpers (cookies, signing,
encryption, rate limit, publisher, lock, base64url, form data)
`reference/helpers.md` + `reference/<name>-helpers.md`

Full API signatures: `reference/api-reference.md`.
