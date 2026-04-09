export interface ChallengeTier {
  id: string;
  name: string;
  simulated_capital: number;
  profit_target_pct: number;
  max_total_drawdown_pct: number;
  max_daily_drawdown_pct: number;
  min_trading_days: number;
  duration_days: number;
  description: string;
  color: string;
  sort_order: number;
}

export type ChallengeStatus = 'active' | 'passed' | 'failed' | 'cancelled';

export interface Challenge {
  id: string;
  wallet_address: string;
  tier_id: string;
  simulated_capital: number;
  profit_target_pct: number;
  max_total_drawdown_pct: number;
  max_daily_drawdown_pct: number;
  min_trading_days: number;
  duration_days: number;
  status: ChallengeStatus;
  started_at: string;
  deadline_at: string;
  completed_at: string | null;
  current_equity: number;
  cumulative_pnl: number;
  peak_equity: number;
  peak_equity_today: number;
  daily_drawdown_pct: number;
  total_drawdown_pct: number;
  profit_pct: number;
  trading_days: number;
  total_trades: number;
  total_volume: number;
  win_rate: number;
  last_evaluated_at: string | null;
  failure_reason: string | null;
  created_at: string;
  updated_at: string;
  // Joined from challenge_tiers
  tier?: ChallengeTier;
}

export interface ChallengeTrade {
  id: string;
  challenge_id: string;
  wallet_address: string;
  history_id: number;
  order_id: number;
  symbol: string;
  amount: number;
  price: number;
  entry_price: number;
  fee: number;
  pnl: number;
  event_type: string;
  side: string;
  cause: string;
  traded_at: string;
  notional_value: number | null;
  running_pnl: number | null;
  created_at: string;
}

export interface ChallengeSnapshot {
  id: string;
  challenge_id: string;
  snapshot_date: string;
  opening_equity: number;
  closing_equity: number | null;
  peak_equity: number;
  daily_pnl: number;
  daily_drawdown_pct: number;
  trade_count: number;
}

export interface Certificate {
  id: string;
  challenge_id: string;
  wallet_address: string;
  tier_id: string;
  final_pnl_pct: number;
  final_equity: number;
  total_trades: number;
  total_volume: number;
  win_rate: number;
  trading_days: number;
  days_to_complete: number;
  issued_at: string;
  certificate_hash: string;
  share_count: number;
}

export interface User {
  id: string;
  wallet_address: string;
  privy_user_id: string | null;
  display_name: string | null;
  twitter_handle: string | null;
  builder_code_approved: boolean;
  builder_code_approved_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface LeaderboardEntry {
  wallet_address: string;
  tier_id: string;
  tier_name: string;
  tier_color: string;
  status: ChallengeStatus;
  profit_pct: number;
  total_drawdown_pct: number;
  win_rate: number;
  total_trades: number;
  total_volume: number;
  trading_days: number;
  started_at: string;
  completed_at: string | null;
  certificate_id: string | null;
  rank: number;
}
