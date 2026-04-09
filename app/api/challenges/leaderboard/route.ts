import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const tier = searchParams.get('tier');
  const status = searchParams.get('status');

  const challenges = await prisma.challenge.findMany({
    where: {
      status: status && status !== 'all' ? status : { in: ['active', 'passed'] },
      ...(tier && tier !== 'all' && { tierId: tier }),
    },
    include: {
      tier: true,
      certificate: { select: { id: true } },
    },
    orderBy: [
      // passed first, then by profit_pct desc
      { profitPct: 'desc' },
    ],
    take: 100,
  });

  const leaderboard = challenges
    .sort((a, b) => {
      // passed beats active/failed
      if (a.status === 'passed' && b.status !== 'passed') return -1;
      if (b.status === 'passed' && a.status !== 'passed') return 1;
      return Number(b.profitPct) - Number(a.profitPct);
    })
    .map((c, i) => ({
      wallet_address: c.walletAddress,
      tier_id: c.tierId,
      tier_name: c.tier.name,
      tier_color: c.tier.color,
      status: c.status,
      profit_pct: Number(c.profitPct),
      total_drawdown_pct: Number(c.totalDrawdownPct),
      win_rate: Number(c.winRate),
      total_trades: c.totalTrades,
      total_volume: Number(c.totalVolume),
      trading_days: c.tradingDays,
      started_at: c.startedAt.toISOString(),
      completed_at: c.completedAt?.toISOString() ?? null,
      certificate_id: c.certificate?.id ?? null,
      rank: i + 1,
    }));

  return NextResponse.json({ leaderboard });
}
