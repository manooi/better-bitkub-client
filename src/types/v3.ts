export interface BitkubV3Response<T> {
  error: number;
  result?: T;
  pagination?: PaginationInfo;
}

export interface PaginationInfo {
  page?: number;
  last?: number;
  next?: number;
  prev?: number;
  cursor?: string;
  has_next?: boolean;
}

export interface StatusResponse {
  name?: string;
  status?: string;
  message?: string;
}

export interface SymbolInfo {
  base_asset: string;
  base_asset_scale: number;
  buy_price_gap_as_percent: number;
  created_at: string;
  description: string;
  freeze_buy: boolean;
  freeze_cancel: boolean;
  freeze_sell: boolean;
  market_segment: string;
  min_quote_size: number;
  modified_at: string;
  name: string;
  pairing_id: number;
  price_scale: number;
  price_step: string;
  quantity_scale: number;
  quantity_step: string;
  quote_asset: string;
  quote_asset_scale: number;
  sell_price_gap_as_percent: number;
  status: string;
  symbol: string;
  source: string;
}

export interface Ticker {
  symbol: string;
  base_volume: string;
  high_24_hr: string;
  highest_bid: string;
  last: string;
  low_24_hr: string;
  lowest_ask: string;
  percent_change: string;
  quote_volume: string;
}

export interface OrderBookEntry {
  order_id: string;
  price: string;
  side: string;
  size: string;
  timestamp: number;
  volume: string;
}

export interface Depth {
  asks: number[][];
  bids: number[][];
}

export type RawTrade = Array<string | number | boolean | null>;

export interface LimitsResponse {
  limits: LimitsData;
  usage: UsageData;
  rate: number;
}

export interface LimitsData {
  crypto: LimitInfo;
  fiat: LimitInfo;
}

export interface LimitInfo {
  deposit: number;
  withdraw: number;
}

export interface UsageData {
  crypto: UsageInfo;
  fiat: UsageInfo;
}

export interface UsageInfo {
  deposit: number;
  withdraw: number;
  deposit_percentage: number;
  withdraw_percentage: number;
  deposit_thb_equivalent?: number | null;
  withdraw_thb_equivalent?: number | null;
}

export interface CoinConvertHistoryItem {
  transaction_id: string;
  status: string;
  amount: string;
  from_currency: string;
  trading_fee_received: string;
  timestamp: number;
}

export interface BalanceInfo {
  available: number;
  reserved: number;
}

export interface PlaceOrderRequest {
  sym: string;
  amt: number;
  rat: number;
  typ?: string;
  client_id?: string;
  post_only?: boolean;
}

export interface PlaceOrderResponse {
  id: string;
  typ: string;
  amt: number;
  rat: number;
  fee: number;
  cre: number;
  rec: number;
  ts: string;
  ci?: string | null;
}

export interface CancelOrderRequest {
  sym: string;
  id: string;
  sd: string;
}

export interface OpenOrder {
  id: string;
  side: string;
  type: string;
  rate: string;
  fee: string;
  credit: string;
  amount: string;
  receive: string;
  parent_id: string;
  super_id: string;
  client_id?: string | null;
  ts: number;
}

export interface OrderHistoryItem {
  txn_id: string;
  order_id: string;
  parent_order_id: string;
  super_order_id: string;
  client_id?: string | null;
  taken_by_me: boolean;
  is_maker: boolean;
  side: string;
  type: string;
  rate: string;
  fee: string;
  credit: string;
  amount: string;
  ts: number;
  order_closed_at?: number | null;
}

export interface OrderHistoryItemWithSymbol extends OrderHistoryItem {
  symbol: string;
}

export interface OrderInfo {
  id: string;
  first: string;
  parent: string;
  last: string;
  client_id: string;
  post_only: boolean;
  amount: string;
  rate: number;
  fee: number;
  credit: number;
  filled: number;
  total: number;
  status: string;
  partial_filled: boolean;
  remaining: number;
  history: OrderInfoHistory[];
}

export interface OrderInfoHistory {
  amount: number;
  credit: number;
  fee: number;
  id: string;
  rate: number;
  timestamp: number;
  txn_id: string;
}

export interface BankAccount {
  id: string;
  bank: string;
  name: string;
  time: number;
}

export interface FiatWithdrawRequest {
  id: string;
  amt: number;
}

export interface FiatWithdrawResponse {
  txn: string;
  acc: string;
  cur: string;
  amt: number;
  fee: number;
  rec: number;
  ts: number;
}

export interface FiatDepositHistoryItem {
  txn_id: string;
  currency: string;
  amount: number;
  status: string;
  time: number;
}

export interface FiatWithdrawHistoryItem {
  txn_id: string;
  currency: string;
  amount: string;
  fee: number;
  status: string;
  time: number;
}

export interface CoinConvertHistoryOptions {
  page?: number;
  limit?: number;
  sort?: number;
  status?: string;
  symbol?: string;
  start?: number;
  end?: number;
}

export interface OrderHistoryOptions {
  page?: number;
  limit?: number;
  cursor?: string;
  start?: string;
  end?: string;
  pagination_type?: string;
}
