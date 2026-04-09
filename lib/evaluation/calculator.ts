import { PacificaTrade } from '@/lib/pacifica/types';

export function calculateCumulativePnl(trades: PacificaTrade[]): number {
  return trades.reduce((sum, t) => sum + parseFloat(t.pnl), 0);
}

export function calculatePeakEquity(
  startingCapital: number,
  trades: PacificaTrade[]
): number {
  let peak = startingCapital;
  let running = startingCapital;
  for (const trade of trades) {
    running += parseFloat(trade.pnl);
    if (running > peak) peak = running;
  }
  return peak;
}

export function calculateTotalDrawdown(
  startingCapital: number,
  peakEquity: number,
  currentEquity: number
): number {
  if (startingCapital <= 0) return 0;
  return Math.max(0, ((peakEquity - currentEquity) / startingCapital) * 100);
}

export function calculateDailyDrawdown(
  startingCapital: number,
  peakEquityToday: number,
  currentEquity: number
): number {
  if (startingCapital <= 0) return 0;
  return Math.max(
    0,
    ((peakEquityToday - currentEquity) / startingCapital) * 100
  );
}

export function calculateProfitPct(
  startingCapital: number,
  currentEquity: number
): number {
  if (startingCapital <= 0) return 0;
  return ((currentEquity - startingCapital) / startingCapital) * 100;
}

export function countTradingDays(trades: PacificaTrade[]): number {
  const days = new Set(
    trades.map((t) => new Date(t.created_at).toISOString().split('T')[0])
  );
  return days.size;
}

export function calculateWinRate(trades: PacificaTrade[]): number {
  if (trades.length === 0) return 0;
  const wins = trades.filter((t) => parseFloat(t.pnl) > 0).length;
  return (wins / trades.length) * 100;
}

export function getTodayTrades(trades: PacificaTrade[]): PacificaTrade[] {
  const todayStart = new Date();
  todayStart.setUTCHours(0, 0, 0, 0);
  return trades.filter((t) => t.created_at >= todayStart.getTime());
}

export function calculateTodayPeakEquity(
  equityAtStartOfDay: number,
  todayTrades: PacificaTrade[]
): number {
  let peak = equityAtStartOfDay;
  let running = equityAtStartOfDay;
  for (const trade of todayTrades) {
    running += parseFloat(trade.pnl);
    if (running > peak) peak = running;
  }
  return peak;
}

export function calculateTotalVolume(trades: PacificaTrade[]): number {
  return trades.reduce(
    (sum, t) => sum + parseFloat(t.amount) * parseFloat(t.price),
    0
  );
}
