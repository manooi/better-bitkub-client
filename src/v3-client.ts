import { BitkubBaseClient, type BitkubClientOptions } from "./base-client.js";
import type {
  BalanceInfo,
  BankAccount,
  BitkubV3Response,
  CancelOrderRequest,
  CoinConvertHistoryItem,
  CoinConvertHistoryOptions,
  Depth,
  FiatDepositHistoryItem,
  FiatWithdrawHistoryItem,
  FiatWithdrawRequest,
  FiatWithdrawResponse,
  LimitsResponse,
  OpenOrder,
  OrderBookEntry,
  OrderHistoryItem,
  OrderHistoryOptions,
  OrderInfo,
  PlaceOrderRequest,
  PlaceOrderResponse,
  RawTrade,
  StatusResponse,
  SymbolInfo,
  Ticker
} from "./types/v3.js";

export class BitkubV3Client extends BitkubBaseClient {
  constructor(options: BitkubClientOptions) {
    super(options);
  }

  /**
   * Get Bitkub service status information.
   *
   * Endpoint: `GET /api/status`
   * Auth: none
   *
   * Returns exchange service components and their current status.
   *
   * @see https://api.bitkub.com/docs
   */
  async getStatus(): Promise<StatusResponse[]> {
    return this.sendRequest<StatusResponse[]>("GET", "/api/status");
  }

  /**
   * List tradable market symbols and symbol metadata.
   *
   * Endpoint: `GET /api/v3/market/symbols`
   * Auth: none
   *
   * Includes symbol-level configuration such as price step, quantity step,
   * scaling, trading status, and freeze flags.
   *
   * @see https://api.bitkub.com/docs/endpoint/api/v3/market/symbols?method=GET
   */
  async getSymbols(): Promise<BitkubV3Response<SymbolInfo[]>> {
    return this.sendRequest("GET", "/api/v3/market/symbols");
  }

  /**
   * Get 24h ticker data for one symbol or all symbols.
   *
   * Endpoint: `GET /api/v3/market/ticker`
   * Auth: none
   *
   * Query:
   * - `sym` optional market symbol such as `BTC_THB`
   *
   * Returns latest price, best bid/ask, 24h high/low, and volume fields.
   *
   * @see https://api.bitkub.com/docs/endpoint/api/v3/market/ticker?method=GET
   */
  async getTicker(symbol?: string): Promise<Ticker[]> {
    return this.sendRequest("GET", "/api/v3/market/ticker", {
      queryParams: symbol ? { sym: symbol } : undefined
    });
  }

  /**
   * List open buy orders from the public order book.
   *
   * Endpoint: `GET /api/v3/market/bids`
   * Auth: none
   *
   * Query:
   * - `sym` market symbol such as `BTC_THB`
   * - `lmt` optional number of rows to return
   *
   * @see https://api.bitkub.com/docs/endpoint/api/v3/market/bids?method=GET
   */
  async getBids(
    symbol: string,
    limit?: number
  ): Promise<BitkubV3Response<OrderBookEntry[]>> {
    return this.sendRequest("GET", "/api/v3/market/bids", {
      queryParams: { sym: symbol, lmt: limit }
    });
  }

  /**
   * List open sell orders from the public order book.
   *
   * Endpoint: `GET /api/v3/market/asks`
   * Auth: none
   *
   * Query:
   * - `sym` market symbol such as `BTC_THB`
   * - `lmt` optional number of rows to return
   *
   * @see https://api.bitkub.com/docs/endpoint/api/v3/market/asks?method=GET
   */
  async getAsks(
    symbol: string,
    limit?: number
  ): Promise<BitkubV3Response<OrderBookEntry[]>> {
    return this.sendRequest("GET", "/api/v3/market/asks", {
      queryParams: { sym: symbol, lmt: limit }
    });
  }

  /**
   * Get aggregated market depth for a symbol.
   *
   * Endpoint: `GET /api/v3/market/depth`
   * Auth: none
   *
   * Query:
   * - `sym` market symbol such as `BTC_THB`
   * - `lmt` optional depth size
   *
   * Returns bid and ask levels as `[price, size]` tuples.
   *
   * @see https://api.bitkub.com/docs/endpoint/api/v3/market/depth?method=GET
   */
  async getDepth(
    symbol: string,
    limit?: number
  ): Promise<BitkubV3Response<Depth>> {
    return this.sendRequest("GET", "/api/v3/market/depth", {
      queryParams: { sym: symbol, lmt: limit }
    });
  }

  /**
   * List recent public trades for a symbol.
   *
   * Endpoint: `GET /api/v3/market/trades`
   * Auth: none
   *
   * Query:
   * - `sym` market symbol such as `BTC_THB`
   * - `lmt` optional number of trades to return
   *
   * @see https://api.bitkub.com/docs/endpoint/api/v3/market/trades?method=GET
   */
  async getTrades(
    symbol: string,
    limit?: number
  ): Promise<BitkubV3Response<RawTrade[]>> {
    return this.sendRequest("GET", "/api/v3/market/trades", {
      queryParams: { sym: symbol, lmt: limit }
    });
  }

  /**
   * Check the remaining trading credit balance on the account.
   *
   * Endpoint: `POST /api/v3/user/trading-credits`
   * Auth: secure endpoint
   *
   * @see https://api.bitkub.com/docs/endpoint/api/v3/user/trading-credits?method=POST
   */
  async getTradingCredits(): Promise<BitkubV3Response<number>> {
    return this.sendSecureRequest("POST", "/api/v3/user/trading-credits");
  }

  /**
   * Get fiat and crypto deposit/withdraw limits together with current usage.
   *
   * Endpoint: `POST /api/v3/user/limits`
   * Auth: secure endpoint
   *
   * @see https://api.bitkub.com/docs/endpoint/api/v3/user/limits?method=POST
   */
  async getLimits(): Promise<BitkubV3Response<LimitsResponse>> {
    return this.sendSecureRequest("POST", "/api/v3/user/limits");
  }

  /**
   * List coin conversion history for the authenticated user.
   *
   * Endpoint: `GET /api/v3/user/coin-convert-history`
   * Auth: secure endpoint
   *
   * Query:
   * - `p`, `lmt` pagination
   * - `sort` sort direction
   * - `status` conversion status
   * - `sym` symbol filter
   * - `start`, `end` timestamp range
   *
   * @see https://api.bitkub.com/docs/endpoint/api/v3/user/coin-convert-history?method=GET
   */
  async getCoinConvertHistory(
    options: CoinConvertHistoryOptions = {}
  ): Promise<BitkubV3Response<CoinConvertHistoryItem[]>> {
    return this.sendSecureRequest("GET", "/api/v3/user/coin-convert-history", {
      queryParams: {
        p: options.page,
        lmt: options.limit,
        sort: options.sort,
        status: options.status,
        sym: options.symbol,
        start: options.start,
        end: options.end
      }
    });
  }

  /**
   * Get currently available balances by asset.
   *
   * Endpoint: `POST /api/v3/market/wallet`
   * Auth: secure endpoint
   *
   * This endpoint returns available balances only. Use `getBalances()` for
   * available plus reserved balances.
   *
   * @see https://api.bitkub.com/docs/endpoint/api/v3/market/wallet?method=POST
   */
  async getWallet(): Promise<BitkubV3Response<Record<string, number>>> {
    return this.sendSecureRequest("POST", "/api/v3/market/wallet");
  }

  /**
   * Get available and reserved balances by asset.
   *
   * Endpoint: `POST /api/v3/market/balances`
   * Auth: secure endpoint
   *
   * @see https://api.bitkub.com/docs/endpoint/api/v3/market/balances?method=POST
   */
  async getBalances(): Promise<BitkubV3Response<Record<string, BalanceInfo>>> {
    return this.sendSecureRequest("POST", "/api/v3/market/balances");
  }

  /**
   * Create a buy order.
   *
   * Endpoint: `POST /api/v3/market/place-bid`
   * Auth: secure endpoint, trading permission required
   *
   * Body:
   * - `sym` market symbol such as `BTC_THB`
   * - `amt` quote amount to spend
   * - `rat` order rate; use `0` for market orders
   * - `typ` `limit` or `market` (defaults to `limit` when omitted)
   * - `client_id` optional client reference
   * - `post_only` optional post-only flag
   *
   * @see https://api.bitkub.com/docs/endpoint/api/v3/market/place-bid?method=POST
   */
  async placeBid(
    request: PlaceOrderRequest
  ): Promise<BitkubV3Response<PlaceOrderResponse>> {
    return this.sendSecureRequest("POST", "/api/v3/market/place-bid", {
      body: { typ: "limit", ...request }
    });
  }

  /**
   * Create a sell order.
   *
   * Endpoint: `POST /api/v3/market/place-ask`
   * Auth: secure endpoint, trading permission required
   *
   * Body:
   * - `sym` market symbol such as `BTC_THB`
   * - `amt` base asset amount to sell
   * - `rat` order rate; use `0` for market orders
   * - `typ` `limit` or `market` (defaults to `limit` when omitted)
   * - `client_id` optional client reference
   * - `post_only` optional post-only flag
   *
   * @see https://api.bitkub.com/docs/endpoint/api/v3/market/place-ask?method=POST
   */
  async placeAsk(
    request: PlaceOrderRequest
  ): Promise<BitkubV3Response<PlaceOrderResponse>> {
    return this.sendSecureRequest("POST", "/api/v3/market/place-ask", {
      body: { typ: "limit", ...request }
    });
  }

  /**
   * Cancel an existing order.
   *
   * Endpoint: `POST /api/v3/market/cancel-order`
   * Auth: secure endpoint, trading permission required
   *
   * Body:
   * - `sym` market symbol
   * - `id` order id
   * - `sd` order side: `buy` or `sell`
   *
   * @see https://api.bitkub.com/docs/endpoint/api/v3/market/cancel-order?method=POST
   */
  async cancelOrder(
    request: CancelOrderRequest
  ): Promise<BitkubV3Response<unknown>> {
    return this.sendSecureRequest("POST", "/api/v3/market/cancel-order", {
      body: request
    });
  }

  /**
   * List current open orders for a symbol.
   *
   * Endpoint: `GET /api/v3/market/my-open-orders`
   * Auth: secure endpoint
   *
   * Query:
   * - `sym` market symbol such as `BTC_THB`
   *
   * @see https://api.bitkub.com/docs/endpoint/api/v3/market/my-open-orders?method=GET
   */
  async getMyOpenOrders(
    symbol: string
  ): Promise<BitkubV3Response<OpenOrder[]>> {
    return this.sendSecureRequest("GET", "/api/v3/market/my-open-orders", {
      queryParams: { sym: symbol }
    });
  }

  /**
   * List the authenticated user's order history for a symbol.
   *
   * Endpoint: `GET /api/v3/market/my-order-history`
   * Auth: secure endpoint
   *
   * Query:
   * - `sym` market symbol such as `BTC_THB`
   * - `p`, `lmt` page-based pagination
   * - `cursor`, `pagination_type` cursor-based pagination
   * - `start`, `end` date-time range
   *
   * Note: Bitkub announced page-based pagination deprecation for this
   * endpoint on 2025-09-08, and order history older than 90 days is archived.
   *
   * @see https://api.bitkub.com/docs/endpoint/api/v3/market/my-order-history?method=GET
   */
  async getMyOrderHistory(
    symbol: string,
    options: OrderHistoryOptions = {}
  ): Promise<BitkubV3Response<OrderHistoryItem[]>> {
    return this.sendSecureRequest("GET", "/api/v3/market/my-order-history", {
      queryParams: {
        sym: symbol,
        p: options.page,
        lmt: options.limit,
        cursor: options.cursor,
        start: options.start,
        end: options.end,
        pagination_type: options.pagination_type
      }
    });
  }

  /**
   * Get detailed information for a specific order.
   *
   * Endpoint: `GET /api/v3/market/order-info`
   * Auth: secure endpoint
   *
   * Query:
   * - `sym` market symbol
   * - `id` order id
   * - `sd` order side: `buy` or `sell`
   *
   * Returns order status, fill progress, remaining quantity, and fill history.
   *
   * @see https://api.bitkub.com/docs/endpoint/api/v3/market/order-info?method=GET
   */
  async getOrderInfo(
    symbol: string,
    orderId: string,
    side: string
  ): Promise<BitkubV3Response<OrderInfo>> {
    return this.sendSecureRequest("GET", "/api/v3/market/order-info", {
      queryParams: {
        sym: symbol,
        id: orderId,
        sd: side
      }
    });
  }

  /**
   * List approved fiat withdrawal bank accounts.
   *
   * Endpoint: `POST /api/v3/fiat/accounts`
   * Auth: secure endpoint, withdraw permission typically required
   *
   * Query:
   * - `p` optional page number
   * - `lmt` optional page size
   *
   * Note: Bitkub announced v3 fiat endpoint deprecation on 2026-06-09 in
   * favor of Fiat v4 endpoints.
   *
   * @see https://api.bitkub.com/docs/endpoint/api/v3/fiat/accounts?method=POST
   */
  async getFiatAccounts(
    page?: number,
    limit?: number
  ): Promise<BitkubV3Response<BankAccount[]>> {
    return this.sendSecureRequest("POST", "/api/v3/fiat/accounts", {
      queryParams: { p: page, lmt: limit }
    });
  }

  /**
   * Withdraw fiat to an approved bank account.
   *
   * Endpoint: `POST /api/v3/fiat/withdraw`
   * Auth: secure endpoint
   *
   * Body:
   * - `id` approved bank account id
   * - `amt` amount to withdraw
   *
   * Note: Bitkub announced v3 fiat endpoint deprecation on 2026-06-09 in
   * favor of Fiat v4 endpoints.
   *
   * @see https://api.bitkub.com/docs/endpoint/api/v3/fiat/withdraw?method=POST
   */
  async fiatWithdraw(
    request: FiatWithdrawRequest
  ): Promise<BitkubV3Response<FiatWithdrawResponse>> {
    return this.sendSecureRequest("POST", "/api/v3/fiat/withdraw", {
      body: request
    });
  }

  /**
   * List fiat deposit history.
   *
   * Endpoint: `POST /api/v3/fiat/deposit-history`
   * Auth: secure endpoint
   *
   * Query:
   * - `p` optional page number
   * - `lmt` optional page size
   *
   * @deprecated Bitkub deprecated v3 fiat endpoints on 2026-06-09. Use
   * `BitkubV4Client#getFiatDeposits` (`GET /api/v4/fiat/deposit/history`).
   *
   * @see https://api.bitkub.com/docs/endpoint/api/v3/fiat/deposit-history?method=POST
   */
  async getFiatDepositHistory(
    page?: number,
    limit?: number
  ): Promise<BitkubV3Response<FiatDepositHistoryItem[]>> {
    return this.sendSecureRequest("POST", "/api/v3/fiat/deposit-history", {
      queryParams: { p: page, lmt: limit }
    });
  }

  /**
   * List fiat withdrawal history.
   *
   * Endpoint: `POST /api/v3/fiat/withdraw-history`
   * Auth: secure endpoint
   *
   * Query:
   * - `p` optional page number
   * - `lmt` optional page size
   *
   * Note: Bitkub announced v3 fiat endpoint deprecation on 2026-06-09 in
   * favor of Fiat v4 endpoints.
   *
   * @see https://api.bitkub.com/docs/endpoint/api/v3/fiat/withdraw-history?method=POST
   */
  async getFiatWithdrawHistory(
    page?: number,
    limit?: number
  ): Promise<BitkubV3Response<FiatWithdrawHistoryItem[]>> {
    return this.sendSecureRequest("POST", "/api/v3/fiat/withdraw-history", {
      queryParams: { p: page, lmt: limit }
    });
  }
}
