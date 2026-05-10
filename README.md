# better-bitkub-client

TypeScript client for working with Bitkub V3 and V4 APIs, based on Bitkub's official API documentation.

## What it includes

- `BitkubV3Client` for V3 market, user, trading, and fiat endpoints
- `BitkubV4Client` for V4 crypto endpoints
- shared HMAC-SHA256 signing logic
- typed request and response models matching the current API surface

## Install

```bash
npm install better-bitkub-client
```

## Get API Credentials

Before using authenticated endpoints, create a Bitkub API key and secret:

1. Sign up for a Bitkub account: [bitkub.com](https://www.bitkub.com)
2. Open API Management in your account settings: [API Management](https://www.bitkub.com/th/api-management)
3. Create a new API key with the appropriate permissions for your use case
4. Save the API secret immediately because Bitkub shows it only once
5. Store the credentials in environment variables such as `BITKUB_KEY` and `BITKUB_SECRET`

Bitkub’s official authentication guide: [REST API Authentication](https://api.bitkub.com/docs/authentication)

## Usage

```ts
import { BitkubV3Client, BitkubV4Client } from "better-bitkub-client";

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
- HMAC signing details: [docs/hmac-signing.md](./docs/hmac-signing.md)
- Official API reference: [bitkub/bitkub-official-api-docs](https://github.com/bitkub/bitkub-official-api-docs)
