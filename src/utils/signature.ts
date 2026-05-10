import { createHmac } from "node:crypto";

export function generateSignature(
  timestamp: string,
  method: string,
  path: string,
  body = "",
  apiSecret = ""
): string {
  if (!apiSecret) {
    throw new Error("API secret cannot be null or empty");
  }

  const payload = `${timestamp}${method}${path}${body}`;
  return createHmac("sha256", Buffer.from(apiSecret, "utf8"))
    .update(Buffer.from(payload, "utf8"))
    .digest("hex");
}
