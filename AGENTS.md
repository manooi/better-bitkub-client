# Repository Guidelines

## Project Structure & Module Organization
Source lives in `src/`. Public exports are collected in `src/index.ts`. Client implementations are split by API version in `src/v3-client.ts` and `src/v4-client.ts`, with shared HTTP and signing logic in `src/base-client.ts` and `src/utils/signature.ts`. Request and response DTOs live under `src/types/` (`v3.ts`, `v4.ts`). Build output is generated into `dist/`; do not edit generated files by hand.

## Build, Test, and Development Commands
- `npm install` installs the TypeScript toolchain and lockfile-pinned dependencies.
- `npm run build` compiles `src/**/*.ts` with `tsc` and writes ESM output plus declarations to `dist/`.
- `npx tsc -p tsconfig.json --noEmit` runs a type-only check when you want fast validation without rebuilding artifacts.

This package targets Node.js 18+ and relies on the built-in `fetch` API.

## Coding Style & Naming Conventions
Use TypeScript with strict typing and ESM imports that include the `.js` extension in relative paths, matching the existing source. Follow the current formatting style: 2-space indentation, semicolons, double quotes, and `PascalCase` for classes (`BitkubV3Client`) with `camelCase` for methods and properties. Keep DTO field names aligned with the upstream Bitkub API, even when they are not idiomatic JavaScript names.

## Testing Guidelines
There is no committed automated test suite yet. Until one is added, treat `npx tsc -p tsconfig.json --noEmit` as the minimum validation step and run `npm run build` before opening a PR. When adding tests, place them alongside the module they cover or under a future `test/` directory, and name them after the target module, for example `v3-client.test.ts`.

## Commit & Pull Request Guidelines
Git history is minimal, but it already uses short, prefixed commit subjects such as `docs: update README usage examples`. Follow that pattern with imperative messages like `feat: add wallet transfer endpoint` or `fix: validate missing apiSecret`. Keep each commit focused on one change.

Pull requests should include a short summary, note any API surface changes, and list verification steps you ran. Include request/response examples when adding new endpoints, and update `README.md` when public usage changes.

## Security & Configuration Tips
Never commit real Bitkub API credentials. Use environment variables such as `BITKUB_KEY` and `BITKUB_SECRET` in examples and local testing. If you need to change the API host, prefer the existing `baseUrl` option instead of hardcoding alternate endpoints.
