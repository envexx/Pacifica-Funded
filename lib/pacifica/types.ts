export interface PacificaAccount {
  balance: string;
  fee_level: number;
  account_equity: string;
  available_to_spend: string;
  available_to_withdraw: string;
  pending_balance: string;
  total_margin_used: string;
  cross_mmr: string;
  positions_count: number;
  orders_count: number;
  stop_orders_count: number;
  updated_at: number;
  use_ltp_for_stop_orders: boolean;
}

export interface PacificaPosition {
  symbol: string;
  side: 'bid' | 'ask'; // bid = long, ask = short
  amount: string;
  entry_price: string;
  margin: string;
  funding: string;
  isolated: boolean;
  created_at: number;
  updated_at: number;
}

export interface PacificaTrade {
  history_id: number;
  order_id: number;
  client_order_id: string;
  symbol: string;
  amount: string;
  price: string;
  entry_price: string;
  fee: string;
  pnl: string;
  event_type: 'fulfill_taker' | 'fulfill_maker';
  side: 'open_long' | 'open_short' | 'close_long' | 'close_short';
  created_at: number;
  cause: 'normal' | 'market_liquidation' | 'backstop_liquidation' | 'settlement';
}

export interface PacificaMarket {
  symbol: string;
  tick_size: string;
  min_tick: string;
  max_tick: string;
  lot_size: string;
  max_leverage: number;
  isolated_only: boolean;
  min_order_size: string;
  max_order_size: string;
  funding_rate: string;
  next_funding_rate: string;
  created_at: number;
}

export interface BuilderLeaderboardEntry {
  account: string;
  volume: string;
  pnl: string;
  trade_count: number;
}

export interface PacificaApiResponse<T> {
  success: boolean;
  data: T;
  error: string | null;
  code: string | null;
  next_cursor?: string;
  has_more?: boolean;
}
