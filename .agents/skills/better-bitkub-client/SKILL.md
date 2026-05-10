---
name: better-bitkub-client
description: "Use this skill when working in the better-bitkub-client repository. It gives Codex the package map, public API surface, Bitkub V3/V4 client responsibilities, HMAC signing behavior, and the expected validation steps for code, docs, and endpoint changes."
---

# Better Bitkub Client

## Overview

Use this skill for any task in this repository that touches API clients, DTOs, exports, signing, packaging, or documentation.

This package is a TypeScript ESM client for Bitkub APIs:

- `BitkubV3Client` covers V3 market, user, trading, and fiat endpoints
- `BitkubV4Client` covers V4 crypto endpoints
- `BitkubBaseClient` handles shared request flow, headers, errors, query strings, and secure request signing
- `generateSignature` exposes the HMAC-SHA256 signing helper

## File Map

Inspect these files first:

- `src/index.ts`: public package exports
- `src/base-client.ts`: shared request pipeline, headers, server time lookup, error handling
- `src/v3-client.ts`: V3 endpoint methods
- `src/v4-client.ts`: V4 endpoint methods
- `src/types/v3.ts`: V3 request/response types
- `src/types/v4.ts`: V4 request/response types
- `src/utils/signature.ts`: HMAC signing helper
- `README.md`: install and usage docs
- `docs/hmac-signing.md`: signing details and examples

## Public API Rules

- Treat `src/index.ts` as the source of truth for package exports.
- Keep ESM relative imports using the `.js` extension.
- Preserve Bitkub field names in DTOs even when they are not idiomatic JavaScript.
- Do not edit `dist/` by hand. Build output is generated.

## Auth And Signing

Secure requests require both `apiKey` and `apiSecret`.

Current request flow:

1. `sendSecureRequest(...)` fetches Bitkub server time from `GET /api/v3/servertime`
2. It builds the signed path, including query string when present
3. It serializes the body with `JSON.stringify(...)`, or uses `""` when no body exists
4. It signs `timestamp + method + path + body` with HMAC-SHA256
5. It sends `X-BTK-APIKEY`, `X-BTK-TIMESTAMP`, and `X-BTK-SIGN`

If you change signing behavior, update:

- `src/base-client.ts`
- `src/utils/signature.ts`
- `docs/hmac-signing.md`
- `README.md` if user-facing setup changes

## Common Task Patterns

### Add or update an endpoint

1. Determine whether it belongs in `src/v3-client.ts` or `src/v4-client.ts`
2. Add or update DTOs in the matching `src/types/*.ts` file
3. Use `sendRequest(...)` for public endpoints and `sendSecureRequest(...)` for authenticated endpoints
4. Match the documented HTTP method, path, query parameters, and body shape
5. Export any new public types through `src/index.ts` if consumers should import them directly
6. Update `README.md` when usage or public surface changes

### Review auth issues

Check:

- whether the path being signed exactly matches the requested path
- whether query parameters are included in the same order they are sent
- whether the body string being signed exactly matches the JSON body sent on the wire
- whether the endpoint is using Bitkub server time instead of local time

### Documentation work

Keep docs aligned with the implementation, not assumptions.

Relevant docs:

- `README.md` for install, credential setup, and basic usage
- `docs/hmac-signing.md` for the exact signing formula

## Validation

Minimum validation for code changes:

- `npx tsc -p tsconfig.json --noEmit`
- `npm run build`

For docs-only changes, skip build unless the user asks for broader verification.

## Response Pattern

When using this skill, report:

- which API surface or files you changed
- whether the change affects public exports, DTOs, or signing
- what validation you ran
- any docs that were updated to keep behavior discoverable
