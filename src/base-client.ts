import { generateSignature } from "./utils/signature.js";

export interface BitkubClientOptions {
  apiKey: string;
  apiSecret: string;
  baseUrl?: string;
  fetchImpl?: typeof fetch;
}

type QueryValue = string | number | boolean | null | undefined;
type QueryParams = Record<string, QueryValue>;

export class BitkubApiError extends Error {
  readonly status: number;
  readonly responseBody: string;

  constructor(status: number, responseBody: string) {
    super(`API request failed with status ${status}: ${responseBody}`);
    this.name = "BitkubApiError";
    this.status = status;
    this.responseBody = responseBody;
  }
}

export abstract class BitkubBaseClient {
  protected readonly apiKey: string;
  protected readonly apiSecret: string;
  protected readonly baseUrl: string;
  private readonly fetchImpl: typeof fetch;

  constructor(options: BitkubClientOptions) {
    if (!options.apiKey) {
      throw new Error("apiKey is required");
    }

    if (!options.apiSecret) {
      throw new Error("apiSecret is required");
    }

    this.apiKey = options.apiKey;
    this.apiSecret = options.apiSecret;
    this.baseUrl = options.baseUrl ?? "https://api.bitkub.com";
    this.fetchImpl = options.fetchImpl ?? fetch;
  }

  async getServerTime(): Promise<number> {
    const response = await this.fetchImpl(`${this.baseUrl}/api/v3/servertime`, {
      method: "GET",
      headers: {
        Accept: "application/json"
      }
    });

    const text = await response.text();
    if (!response.ok) {
      throw new BitkubApiError(response.status, text);
    }

    return Number.parseInt(text.trim(), 10);
  }

  protected async sendRequest<T>(
    method: string,
    path: string,
    options?: {
      body?: unknown;
      queryParams?: QueryParams;
    }
  ): Promise<T> {
    const fullPath = this.buildPath(path, options?.queryParams);
    const bodyJson = this.serializeBody(options?.body);
    const requestBody = this.resolveRequestBody(method, bodyJson);
    const response = await this.fetchImpl(`${this.baseUrl}${fullPath}`, {
      method,
      headers: this.buildHeaders(false, undefined, undefined, Boolean(requestBody)),
      body: requestBody
    });

    return this.readJson<T>(response);
  }

  protected async sendSecureRequest<T>(
    method: string,
    path: string,
    options?: {
      body?: unknown;
      queryParams?: QueryParams;
    }
  ): Promise<T> {
    const timestamp = String(await this.getServerTime());
    const fullPath = this.buildPath(path, options?.queryParams);
    const bodyJson = this.serializeBody(options?.body);
    const requestBody = this.resolveRequestBody(method, bodyJson);
    const signature = generateSignature(
      timestamp,
      method,
      fullPath,
      bodyJson,
      this.apiSecret
    );

    const response = await this.fetchImpl(`${this.baseUrl}${fullPath}`, {
      method,
      headers: this.buildHeaders(
        true,
        timestamp,
        signature,
        Boolean(requestBody)
      ),
      body: requestBody
    });

    return this.readJson<T>(response);
  }

  private buildPath(path: string, queryParams?: QueryParams): string {
    if (!queryParams) {
      return path;
    }

    const pairs = Object.entries(queryParams).filter(
      ([, value]) => value !== undefined && value !== null
    );

    if (pairs.length === 0) {
      return path;
    }

    const query = pairs
      .map(([key, value]) => `${key}=${encodeURIComponent(String(value))}`)
      .join("&");

    return `${path}?${query}`;
  }

  private serializeBody(body?: unknown): string {
    return body === undefined ? "" : JSON.stringify(body);
  }

  private buildHeaders(
    secure: boolean,
    timestamp?: string,
    signature?: string,
    hasJsonBody = false
  ): HeadersInit {
    const headers: Record<string, string> = {
      Accept: "application/json"
    };

    if (hasJsonBody) {
      headers["Content-Type"] = "application/json";
    }

    if (secure) {
      headers["X-BTK-APIKEY"] = this.apiKey;
      headers["X-BTK-TIMESTAMP"] = timestamp ?? "";
      headers["X-BTK-SIGN"] = signature ?? "";
    }

    return headers;
  }

  private resolveRequestBody(method: string, bodyJson: string): string | undefined {
    if (method.toUpperCase() !== "POST" || !bodyJson) {
      return undefined;
    }

    return bodyJson;
  }

  private async readJson<T>(response: Response): Promise<T> {
    const text = await response.text();
    if (!response.ok) {
      throw new BitkubApiError(response.status, text);
    }

    return JSON.parse(text) as T;
  }
}
