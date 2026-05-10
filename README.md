# better-bitkub-client

TypeScript rewrite of the repository's C# `bitkubwrapper` library.

## What it includes

- `BitkubV3Client` for V3 market, user, trading, and fiat endpoints
- `BitkubV4Client` for V4 crypto endpoints
- shared HMAC-SHA256 signing logic
- typed request and response models matching the current API surface

## Install

```bash
npm install
npm run build
```

## Usage

```ts
import { BitkubV3Client, BitkubV4Client } from "./dist/index.js";

const v3 = new BitkubV3Client({
  apiKey: process.env.BITKUB_KEY!,
  apiSecret: process.env.BITKUB_SECRET!
});

const v4 = new BitkubV4Client({
  apiKey: process.env.BITKUB_KEY!,
  apiSecret: process.env.BITKUB_SECRET!
});

const symbols = await v3.getSymbols();
const withdraws = await v4.getCryptoWithdraws({ limit: 50 });
```

## Notes

- Requires Node 18+ for the built-in `fetch` API.
- The default base URL is `https://api.bitkub.com`.
- DTOs keep Bitkub's field names to make request/response handling predictable.
