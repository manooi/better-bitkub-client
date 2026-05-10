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
  CryptoWithdrawsResponse
} from "./types/v4.js";

export class BitkubV4Client extends BitkubBaseClient {
  constructor(options: BitkubClientOptions) {
    super(options);
  }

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

  async createCryptoAddress(
    request: CreateCryptoAddressRequest
  ): Promise<BitkubV4Response<CryptoAddress[]>> {
    return this.sendSecureRequest("POST", "/api/v4/crypto/addresses", {
      body: request
    });
  }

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

  async createCryptoWithdraw(
    request: CreateCryptoWithdrawRequest
  ): Promise<BitkubV4Response<CreateCryptoWithdrawResponse>> {
    return this.sendSecureRequest("POST", "/api/v4/crypto/withdraws", {
      body: request
    });
  }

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
}
