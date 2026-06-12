import { BitkubBaseClient, type BitkubClientOptions } from "./base-client.js";
import type {
  BitkubV4Response,
  CoinsOptions,
  CoinsResponse,
  CompensationsOptions,
  CompensationsResponse,
  CreateCryptoAddressRequest,
  CreateCryptoWithdrawRequest,
  CreateCryptoWithdrawResponse,
  CryptoAddress,
  CryptoAddressesOptions,
  CryptoAddressesResponse,
  CryptoDepositsOptions,
  CryptoDepositsResponse,
  CryptoWithdrawsOptions,
  CryptoWithdrawsResponse,
  FiatDepositsOptions,
  FiatDepositsResponse
} from "./types/v4.js";

export class BitkubV4Client extends BitkubBaseClient {
  constructor(options: BitkubClientOptions) {
    super(options);
  }

  /**
   * List crypto deposit addresses for the authenticated account.
   *
   * Endpoint: `GET /api/v4/crypto/addresses`
   * Auth: secure endpoint
   *
   * Query:
   * - `page` optional page number, default `1`
   * - `limit` optional page size, default `100`, max `200`
   * - `symbol` optional coin symbol such as `ATOM`
   * - `network` optional network such as `ATOM`
   * - `memo` optional memo filter
   *
   * @see https://api.bitkub.com/docs/endpoint/api/v4/crypto/addresses?method=GET
   */
  async getCryptoAddresses(
    options: CryptoAddressesOptions = {}
  ): Promise<BitkubV4Response<CryptoAddressesResponse>> {
    return this.sendSecureRequest("GET", "/api/v4/crypto/addresses", {
      queryParams: {
        page: options.page,
        limit: options.limit,
        symbol: options.symbol,
        network: options.network,
        memo: options.memo
      }
    });
  }

  /**
   * Generate or return an existing crypto deposit address.
   *
   * Endpoint: `POST /api/v4/crypto/addresses`
   * Auth: secure endpoint, `is_deposit` permission required
   *
   * Body:
   * - `symbol` coin symbol such as `ETH`
   * - `network` network such as `ETH`
   *
   * Per the official docs, if an address already exists Bitkub returns the
   * existing address instead of creating a new one.
   *
   * @see https://api.bitkub.com/docs/endpoint/api/v4/crypto/addresses?method=POST
   */
  async createCryptoAddress(
    request: CreateCryptoAddressRequest
  ): Promise<BitkubV4Response<CryptoAddress[]>> {
    return this.sendSecureRequest("POST", "/api/v4/crypto/addresses", {
      body: request
    });
  }

  /**
   * List crypto deposit history.
   *
   * Endpoint: `GET /api/v4/crypto/deposits`
   * Auth: secure endpoint
   *
   * Query:
   * - `page` optional page number
   * - `limit` optional page size, max `200`
   * - `symbol` optional coin symbol
   * - `status` optional deposit status: `pending`, `rejected`, `complete`
   * - `created_start`, `created_end` optional ISO 8601 time range
   *
   * Note: the official docs state only the last 90 days of deposit history are
   * returned.
   *
   * @see https://api.bitkub.com/docs/endpoint/api/v4/crypto/deposits?method=GET
   */
  async getCryptoDeposits(
    options: CryptoDepositsOptions = {}
  ): Promise<BitkubV4Response<CryptoDepositsResponse>> {
    return this.sendSecureRequest("GET", "/api/v4/crypto/deposits", {
      queryParams: {
        page: options.page,
        limit: options.limit,
        symbol: options.symbol,
        status: options.status,
        created_start: options.created_start,
        created_end: options.created_end
      }
    });
  }

  /**
   * List crypto withdrawal history.
   *
   * Endpoint: `GET /api/v4/crypto/withdraws`
   * Auth: secure endpoint
   *
   * Query:
   * - `page` optional page number
   * - `limit` optional page size, max `200`
   * - `symbol` optional coin symbol
   * - `status` optional withdrawal status: `pending`, `processing`,
   *   `reported`, `rejected`, `complete`
   * - `created_start`, `created_end` optional ISO 8601 time range
   *
   * @see https://api.bitkub.com/docs/endpoint/api/v4/crypto/withdraws?method=GET
   */
  async getCryptoWithdraws(
    options: CryptoWithdrawsOptions = {}
  ): Promise<BitkubV4Response<CryptoWithdrawsResponse>> {
    return this.sendSecureRequest("GET", "/api/v4/crypto/withdraws", {
      queryParams: {
        page: options.page,
        limit: options.limit,
        symbol: options.symbol,
        status: options.status,
        created_start: options.created_start,
        created_end: options.created_end
      }
    });
  }

  /**
   * Withdraw crypto to a trusted address.
   *
   * Endpoint: `POST /api/v4/crypto/withdraws`
   * Auth: secure endpoint, `is_withdraw` permission required
   *
   * Body:
   * - `symbol` coin symbol such as `BTC`
   * - `amount` amount to withdraw
   * - `address` trusted destination address
   * - `memo` optional memo or destination tag
   * - `network` withdrawal network
   *
   * @see https://api.bitkub.com/docs/endpoint/api/v4/crypto/withdraws?method=POST
   */
  async createCryptoWithdraw(
    request: CreateCryptoWithdrawRequest
  ): Promise<BitkubV4Response<CreateCryptoWithdrawResponse>> {
    return this.sendSecureRequest("POST", "/api/v4/crypto/withdraws", {
      body: request
    });
  }

  /**
   * List coin metadata and deposit/withdraw availability.
   *
   * Endpoint: `GET /api/v4/crypto/coins`
   * Auth: secure endpoint
   *
   * Query:
   * - `symbol` optional coin symbol
   * - `network` optional network
   *
   * Returns coin/network settings such as regex validation, explorer URL,
   * fees, minimums, confirmations, and enablement flags.
   *
   * @see https://api.bitkub.com/docs/endpoint/api/v4/crypto/coins?method=GET
   */
  async getCoins(
    options: CoinsOptions = {}
  ): Promise<BitkubV4Response<CoinsResponse>> {
    return this.sendSecureRequest("GET", "/api/v4/crypto/coins", {
      queryParams: {
        symbol: options.symbol,
        network: options.network
      }
    });
  }

  /**
   * List crypto compensation history.
   *
   * Endpoint: `GET /api/v4/crypto/compensations`
   * Auth: secure endpoint
   *
   * Query:
   * - `page` optional page number
   * - `limit` optional page size, max `200`
   * - `symbol` optional coin symbol
   * - `type` optional compensation type: `COMPENSATE` or `DECOMPENSATE`
   * - `status` optional status; current docs show `complete`
   * - `created_start`, `created_end` optional ISO 8601 time range
   *
   * @see https://api.bitkub.com/docs/endpoint/api/v4/crypto/compensations?method=GET
   */
  async getCompensations(
    options: CompensationsOptions = {}
  ): Promise<BitkubV4Response<CompensationsResponse>> {
    return this.sendSecureRequest("GET", "/api/v4/crypto/compensations", {
      queryParams: {
        page: options.page,
        limit: options.limit,
        symbol: options.symbol,
        type: options.type,
        status: options.status,
        created_start: options.created_start,
        created_end: options.created_end
      }
    });
  }

  /**
   * List fiat deposit transaction history.
   *
   * Endpoint: `GET /api/v4/fiat/deposit/history`
   * Auth: secure endpoint
   *
   * Query:
   * - `page` optional page number, default `1`, min `1`
   * - `limit` optional page size, default `25`, max `100`
   *
   * Note: per the official docs, `page` and `limit` must be provided together
   * or both omitted — providing only one returns a validation error.
   *
   * Replaces the deprecated `POST /api/v3/fiat/deposit-history` endpoint.
   *
   * @see https://api.bitkub.com/docs/endpoint/api/v4/fiat/deposit/history?method=GET
   */
  async getFiatDeposits(
    options: FiatDepositsOptions = {}
  ): Promise<FiatDepositsResponse> {
    return this.sendSecureRequest("GET", "/api/v4/fiat/deposit/history", {
      queryParams: {
        page: options.page,
        limit: options.limit
      }
    });
  }
}
