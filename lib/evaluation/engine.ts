import prisma from '@/lib/db';
import { pacificaClient } from '@/lib/pacifica/client';
import {
  calculateCumulativePnl,
  calculatePeakEquity,
  calculateTotalDrawdown,
  calculateDailyDrawdown,
  calculateProfitPct,
  countTradingDays,
  calculateWinRate,
  calculateTotalVolume,
  getTodayTrades,
  calculateTodayPeakEquity,
} from './calculator';

export async function evaluateChallenge(challenge: {
  id: string;
  walletAddress: string;
  tierId: string;
  simulatedCapital: number | { toNumber: () => number };
  profitTargetPct: number | { toNumber: () => number };
  maxTotalDrawdownPct: number | { toNumber: () => number };
  maxDailyDrawdownPct: number | { toNumber: () => number };
  minTradingDays: number;
  startedAt: Date | string;
  deadlineAt: Date | string;
}): Promise<{
  status: 'active' | 'passed' | 'failed';
  metrics: Record<string, number>;
  failureReason?: string;
}> {
  const toNum = (v: number | { toNumber: () => number }) =>
    typeof v === 'number' ? v : v.toNumber();

  const startTime = new Date(challenge.startedAt).getTime();
  const deadline = new Date(challenge.deadlineAt);
  const capital = toNum(challenge.simulatedCapital);

  const { data: tradeData } = await pacificaClient.getTradesByBuilderCode(
    challenge.walletAddress,
    process.env.BUILDER_CODE!,
    startTime
  );
  const trades = tradeData ?? [];

  const cumulativePnl = calculateCumulativePnl(trades);
  const currentEquity = capital + cumulativePnl;
  const peakEquity = calculatePeakEquity(capital, trades);

  const todayTrades = getTodayTrades(trades);
  const equityBeforeToday =
    capital + calculateCumulativePnl(trades.filter((t) => !todayTrades.includes(t)));
  const peakEquityToday = calculateTodayPeakEquity(equityBeforeToday, todayTrades);

  const metrics = {
    currentEquity,
    cumulativePnl,
    profitPct: calculateProfitPct(capital, currentEquity),
    peakEquity,
    totalDrawdownPct: calculateTotalDrawdown(capital, peakEquity, currentEquity),
    dailyDrawdownPct: calculateDailyDrawdown(capital, peakEquityToday, currentEquity),
    tradingDays: countTradingDays(trades),
    totalTrades: trades.length,
    totalVolume: calculateTotalVolume(trades),
    winRate: calculateWinRate(trades),
  };

  let status: 'active' | 'passed' | 'failed' = 'active';
  let failureReason: string | undefined;

  if (metrics.dailyDrawdownPct > toNum(challenge.maxDailyDrawdownPct)) {
    status = 'failed';
    failureReason = 'daily_drawdown';
  } else if (metrics.totalDrawdownPct > toNum(challenge.maxTotalDrawdownPct)) {
    status = 'failed';
    failureReason = 'total_drawdown';
  } else if (new Date() > deadline) {
    if (
      metrics.profitPct >= toNum(challenge.profitTargetPct) &&
      metrics.tradingDays >= challenge.minTradingDays
    ) {
      status = 'passed';
    } else {
      status = 'failed';
      failureReason = 'deadline';
    }
  } else if (
    metrics.profitPct >= toNum(challenge.profitTargetPct) &&
    metrics.tradingDays >= challenge.minTradingDays
  ) {
    status = 'passed';
  }

  await prisma.challenge.update({
    where: { id: challenge.id },
    data: {
      currentEquity: metrics.currentEquity,
      cumulativePnl: metrics.cumulativePnl,
      profitPct: metrics.profitPct,
      peakEquity: metrics.peakEquity,
      totalDrawdownPct: metrics.totalDrawdownPct,
      dailyDrawdownPct: metrics.dailyDrawdownPct,
      tradingDays: metrics.tradingDays,
      totalTrades: metrics.totalTrades,
      totalVolume: metrics.totalVolume,
      winRate: metrics.winRate,
      lastEvaluatedAt: new Date(),
      status,
      ...(status !== 'active' && { completedAt: new Date() }),
      ...(failureReason && { failureReason }),
    },
  });

  if (status === 'passed') {
    await createCertificate(challenge, metrics, capital);
  }

  return { status, metrics, failureReason };
}

export async function runEvaluationCycle() {
  const active = await prisma.challenge.findMany({ where: { status: 'active' } });

  if (!active.length) return { evaluated: 0, passed: 0, failed: 0, errors: 0 };

  let passed = 0, failed = 0, errors = 0;

  await Promise.allSettled(
    active.map(async (c) => {
      try {
        const { status } = await evaluateChallenge(c);
        if (status === 'passed') passed++;
        if (status === 'failed') failed++;
      } catch (err) {
        console.error(`Eval failed for ${c.id}:`, err);
        errors++;
      }
    })
  );

  return { evaluated: active.length, passed, failed, errors };
}

async function createCertificate(
  challenge: { id: string; walletAddress: string; tierId: string; startedAt: Date | string },
  metrics: Record<string, number>,
  capital: number
) {
  const existing = await prisma.certificate.findUnique({
    where: { challengeId: challenge.id },
  });
  if (existing) return;

  const daysToComplete = Math.ceil(
    (Date.now() - new Date(challenge.startedAt).getTime()) / 86400000
  );

  const certData = `${challenge.id}:${challenge.walletAddress}:${metrics.profitPct.toFixed(2)}`;
  const hash = Buffer.from(certData).toString('base64');

  await prisma.certificate.create({
    data: {
      challengeId: challenge.id,
      walletAddress: challenge.walletAddress,
      tierId: challenge.tierId,
      finalPnlPct: metrics.profitPct,
      finalEquity: metrics.currentEquity,
      totalTrades: metrics.totalTrades,
      totalVolume: metrics.totalVolume,
      winRate: metrics.winRate,
      tradingDays: metrics.tradingDays,
      daysToComplete,
      certificateHash: hash,
    },
  });
}
