export interface BitkubV4Response<T> {
  code: string;
  message: string;
  data?: T;
}

export interface CryptoAddress {
  symbol: string;
  network: string;
  address: string;
  memo: string;
  created_at?: string | null;
}

export interface CryptoAddressesResponse {
  page: number;
  total_page: number;
  total_item: number;
  items: CryptoAddress[];
}

export interface CreateCryptoAddressRequest {
  symbol: string;
  network: string;
}

export interface CryptoDeposit {
  hash: string;
  symbol: string;
  network: string;
  amount: string;
  from_address: string;
  to_address: string;
  confirmations: number;
  status: string;
  created_at: string;
  completed_at?: string | null;
}

export interface CryptoDepositsResponse {
  page: number;
  total_page: number;
  total_item: number;
  items: CryptoDeposit[];
}

export interface CryptoWithdraw {
  txn_id: string;
  external_ref?: string | null;
  hash?: string | null;
  symbol: string;
  network: string;
  amount: string;
  fee: string;
  address: string;
  memo: string;
  status: string;
  created_at: string;
  completed_at?: string | null;
}

export interface CryptoWithdrawsResponse {
  page: number;
  total_page: number;
  total_item: number;
  items: CryptoWithdraw[];
}

export interface CreateCryptoWithdrawRequest {
  symbol: string;
  amount: string;
  address: string;
  memo?: string;
  network: string;
}

export interface CreateCryptoWithdrawResponse {
  txn_id: string;
  symbol: string;
  network: string;
  amount: string;
  fee: string;
  address: string;
  memo: string;
  created_at: string;
}

export interface CoinNetwork {
  name: string;
  network: string;
  address_regex: string;
  memo_regex: string;
  explorer: string;
  contract_address: string;
  withdraw_min: string;
  withdraw_fee: string;
  withdraw_internal_min: string;
  withdraw_internal_fee: string;
  withdraw_decimal_places: number;
  min_confirm: number;
  decimal: number;
  deposit_enable: boolean;
  withdraw_enable: boolean;
  is_memo: boolean;
}

export interface Coin {
  name: string;
  symbol: string;
  networks: CoinNetwork[];
  deposit_enable: boolean;
  withdraw_enable: boolean;
}

export interface CoinsResponse {
  items: Coin[];
}

export interface Compensation {
  txn_id: string;
  symbol: string;
  type: string;
  amount: string;
  status: string;
  created_at: string;
  completed_at?: string | null;
}

export interface CompensationsResponse {
  page: number;
  total_page: number;
  total_item: number;
  items: Compensation[];
}

export interface FiatPagination {
  page: number;
  limit: number;
}

export interface FiatDeposit {
  txn_id: string;
  currency: string;
  amount: string;
  status: string;
  time: number;
}

export interface FiatDepositsResponse extends BitkubV4Response<FiatDeposit[]> {
  pagination?: FiatPagination;
}

export interface ListOptions {
  page?: number;
  limit?: number;
}

export interface CryptoAddressesOptions extends ListOptions {
  symbol?: string;
  network?: string;
  memo?: string;
}

export interface CryptoDepositsOptions extends ListOptions {
  symbol?: string;
  status?: string;
  created_start?: string;
  created_end?: string;
}

export interface CryptoWithdrawsOptions extends ListOptions {
  symbol?: string;
  status?: string;
  created_start?: string;
  created_end?: string;
}

export interface CoinsOptions {
  symbol?: string;
  network?: string;
}

export interface CompensationsOptions extends ListOptions {
  symbol?: string;
  type?: string;
  status?: string;
  created_start?: string;
  created_end?: string;
}

export type FiatDepositsOptions = ListOptions;
