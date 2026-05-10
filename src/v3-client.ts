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

  async getStatus(): Promise<StatusResponse[]> {
    return this.sendRequest<StatusResponse[]>("GET", "/api/status");
  }

  async getSymbols(): Promise<BitkubV3Response<SymbolInfo[]>> {
    return this.sendRequest("GET", "/api/v3/market/symbols");
  }

  async getTicker(symbol?: string): Promise<Ticker[]> {
    return this.sendRequest("GET", "/api/v3/market/ticker", {
      queryParams: symbol ? { sym: symbol } : undefined
    });
  }

  async getBids(
    symbol: string,
    limit?: number
  ): Promise<BitkubV3Response<OrderBookEntry[]>> {
    return this.sendRequest("GET", "/api/v3/market/bids", {
      queryParams: { sym: symbol, lmt: limit }
    });
  }

  async getAsks(
    symbol: string,
    limit?: number
  ): Promise<BitkubV3Response<OrderBookEntry[]>> {
    return this.sendRequest("GET", "/api/v3/market/asks", {
      queryParams: { sym: symbol, lmt: limit }
    });
  }

  async getDepth(
    symbol: string,
    limit?: number
  ): Promise<BitkubV3Response<Depth>> {
    return this.sendRequest("GET", "/api/v3/market/depth", {
      queryParams: { sym: symbol, lmt: limit }
    });
  }

  async getTrades(
    symbol: string,
    limit?: number
  ): Promise<BitkubV3Response<RawTrade[]>> {
    return this.sendRequest("GET", "/api/v3/market/trades", {
      queryParams: { sym: symbol, lmt: limit }
    });
  }

  async getTradingCredits(): Promise<BitkubV3Response<number>> {
    return this.sendSecureRequest("POST", "/api/v3/user/trading-credits");
  }

  async getLimits(): Promise<BitkubV3Response<LimitsResponse>> {
    return this.sendSecureRequest("POST", "/api/v3/user/limits");
  }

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

  async getWallet(): Promise<BitkubV3Response<Record<string, number>>> {
    return this.sendSecureRequest("POST", "/api/v3/market/wallet");
  }

  async getBalances(): Promise<BitkubV3Response<Record<string, BalanceInfo>>> {
    return this.sendSecureRequest("POST", "/api/v3/market/balances");
  }

  async placeBid(
    request: PlaceOrderRequest
  ): Promise<BitkubV3Response<PlaceOrderResponse>> {
    return this.sendSecureRequest("POST", "/api/v3/market/place-bid", {
      body: { typ: "limit", ...request }
    });
  }

  async placeAsk(
    request: PlaceOrderRequest
  ): Promise<BitkubV3Response<PlaceOrderResponse>> {
    return this.sendSecureRequest("POST", "/api/v3/market/place-ask", {
      body: { typ: "limit", ...request }
    });
  }

  async cancelOrder(
    request: CancelOrderRequest
  ): Promise<BitkubV3Response<unknown>> {
    return this.sendSecureRequest("POST", "/api/v3/market/cancel-order", {
      body: request
    });
  }

  async getMyOpenOrders(
    symbol: string
  ): Promise<BitkubV3Response<OpenOrder[]>> {
    return this.sendSecureRequest("GET", "/api/v3/market/my-open-orders", {
      queryParams: { sym: symbol }
    });
  }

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

  async getFiatAccounts(
    page?: number,
    limit?: number
  ): Promise<BitkubV3Response<BankAccount[]>> {
    return this.sendSecureRequest("POST", "/api/v3/fiat/accounts", {
      queryParams: { p: page, lmt: limit }
    });
  }

  async fiatWithdraw(
    request: FiatWithdrawRequest
  ): Promise<BitkubV3Response<FiatWithdrawResponse>> {
    return this.sendSecureRequest("POST", "/api/v3/fiat/withdraw", {
      body: request
    });
  }

  async getFiatDepositHistory(
    page?: number,
    limit?: number
  ): Promise<BitkubV3Response<FiatDepositHistoryItem[]>> {
    return this.sendSecureRequest("POST", "/api/v3/fiat/deposit-history", {
      queryParams: { p: page, lmt: limit }
    });
  }

  async getFiatWithdrawHistory(
    page?: number,
    limit?: number
  ): Promise<BitkubV3Response<FiatWithdrawHistoryItem[]>> {
    return this.sendSecureRequest("POST", "/api/v3/fiat/withdraw-history", {
      queryParams: { p: page, lmt: limit }
    });
  }
}
