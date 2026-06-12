# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.2.0] - 2026-06-12

### Added

- `BitkubV4Client#getFiatDeposits` calling `GET /api/v4/fiat/deposit/history`.
  Supports `page` / `limit` query (must be passed together or both omitted per
  Bitkub docs).
- Types: `FiatDeposit`, `FiatDepositsResponse`, `FiatDepositsOptions`,
  `FiatPagination` in `src/types/v4.ts`.

### Deprecated

- `BitkubV3Client#getFiatDepositHistory` (`POST /api/v3/fiat/deposit-history`).
  Bitkub deprecated v3 fiat endpoints on 2026-06-09. Migrate to
  `BitkubV4Client#getFiatDeposits`.

## [0.1.3] - 2026-05-10

- Initial published release: `BitkubV3Client` and `BitkubV4Client` covering
  public market, trading, fiat, and crypto endpoints, with hover docs and
  release tooling.
