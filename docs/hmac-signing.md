# HMAC Signing

This client signs Bitkub secure endpoints with HMAC-SHA256.

## Signature Formula

The signature payload is built as:

```text
timestamp + method + path + body
```

The resulting string is signed with:

- algorithm: `HMAC-SHA256`
- secret: your Bitkub API secret
- output encoding: lowercase hexadecimal

In code, the shared signing helper is implemented in [src/utils/signature.ts](/home/wit/better-bitkub-client/src/utils/signature.ts:1).

## Payload Parts

### `timestamp`

The client uses Bitkub server time instead of local machine time.

It fetches the timestamp from:

```text
GET /api/v3/servertime
```

The returned value is converted to a string and used both in the signature payload and the `X-BTK-TIMESTAMP` header.

### `method`

The HTTP method is included exactly as passed by the client, for example:

- `GET`
- `POST`

### `path`

The path includes:

- the endpoint path, such as `/api/v4/crypto/withdraws`
- the query string, if present

Examples:

```text
/api/v3/user/coin-convert-history?p=1&lmt=20
/api/v4/crypto/withdraws?page=1&limit=50
```

The client signs the same full path that it sends in the request URL.

### `body`

The request body is serialized with `JSON.stringify(...)`.

Rules used by this client:

- if no body is provided, the body portion of the signature payload is an empty string
- secure `GET` requests therefore sign an empty body
- secure `POST` requests sign the JSON string body
- the request body is only sent on `POST` requests

Example JSON body:

```json
{"symbol":"BTC","amount":"0.01","address":"bc1...","network":"BTC"}
```

## Headers

Secure requests send these headers:

- `Accept: application/json`
- `X-BTK-APIKEY: <your api key>`
- `X-BTK-TIMESTAMP: <server time>`
- `X-BTK-SIGN: <hex hmac signature>`

If the request has a JSON body, the client also sends:

```text
Content-Type: application/json
```

Header construction lives in [src/base-client.ts](/home/wit/better-bitkub-client/src/base-client.ts:101).

## Example

Given:

- timestamp: `1710000000000`
- method: `POST`
- path: `/api/v4/crypto/addresses`
- body: `{"symbol":"ETH","network":"ETH"}`

The payload string is:

```text
1710000000000POST/api/v4/crypto/addresses{"symbol":"ETH","network":"ETH"}
```

The client computes:

```ts
import { createHmac } from "node:crypto";

const payload =
  '1710000000000POST/api/v4/crypto/addresses{"symbol":"ETH","network":"ETH"}';

const signature = createHmac("sha256", Buffer.from(apiSecret, "utf8"))
  .update(Buffer.from(payload, "utf8"))
  .digest("hex");
```

## Notes

- Query parameter order matters because the signed path must exactly match the requested path.
- JSON serialization matters for the same reason; sign the exact string sent on the wire.
- This package requires both `apiKey` and `apiSecret` when creating a client.
- If `apiSecret` is missing, the signing helper throws an error.
