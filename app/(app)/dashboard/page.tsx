'use client';

import Link from 'next/link';
import { TrendingUp, Shield, Clock, BarChart2, ArrowRight, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ChallengeStatusBanner } from '@/components/challenge/ChallengeStatusBanner';
import { RulesPanel } from '@/components/challenge/RulesPanel';
import { EquityChart } from '@/components/challenge/EquityChart';
import { TradeLog } from '@/components/challenge/TradeLog';
import { EvaluationTicker } from '@/components/challenge/EvaluationTicker';
import { StatCard } from '@/components/shared/StatCard';
import { EmptyState } from '@/components/shared/EmptyState';
import { PerformanceAnalysis } from '@/components/ai/PerformanceAnalysis';
import { useChallenge } from '@/hooks/useChallenge';
import { useChallengeHistory } from '@/hooks/useChallengeHistory';
import { useQuery } from '@tanstack/react-query';
import { formatPct } from '@/lib/utils';
import { ChallengeTrade, ChallengeSnapshot } from '@/types';
import { Trophy } from 'lucide-react';

function DashboardSkeleton() {
  return (
    <div className="space-y-5 animate-pulse">
      {/* Header skeleton */}
      <div className="flex items-center justify-between">
        <div className="h-6 w-36 bg-white/5 rounded-xl" />
        <div className="h-6 w-28 bg-white/5 rounded-xl" />
      </div>

      {/* Banner skeleton */}
      <div className="h-16 rounded-2xl bg-white/[0.03] border border-white/[0.05]" />

      {/* Stats grid skeleton */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-24 rounded-2xl bg-white/[0.03] border border-white/[0.05]" />
        ))}
      </div>

      {/* Chart skeleton */}
      <div className="h-64 rounded-2xl bg-white/[0.03] border border-white/[0.05]" />
    </div>
  );
}

export default function DashboardPage() {
  const { challenge, isLoading } = useChallenge();
  const { data: history } = useChallengeHistory();

  const { data: trades } = useQuery<ChallengeTrade[]>({
    queryKey: ['challenge-trades', challenge?.id],
    queryFn: async () => {
      if (!challenge?.id) return [];
      const res = await fetch(`/api/challenges/${challenge.id}/trades`);
      if (!res.ok) return [];
      const data = await res.json();
      return data.trades ?? [];
    },
    enabled: !!challenge?.id,
    refetchInterval: 30_000,
  });

  const { data: snapshots } = useQuery<ChallengeSnapshot[]>({
    queryKey: ['challenge-snapshots', challenge?.id],
    queryFn: async () => {
      if (!challenge?.id) return [];
      const res = await fetch(`/api/challenges/${challenge.id}/snapshots`);
      if (!res.ok) return [];
      const data = await res.json();
      return data.snapshots ?? [];
    },
    enabled: !!challenge?.id,
  });

  if (isLoading) return <DashboardSkeleton />;

  if (!challenge) {
    return (
      <div className="space-y-6">
        <EmptyState
          icon={Trophy}
          title="No Active Challenge"
          description="Start a funded challenge to prove your trading skills and earn a verifiable certificate."
          ctaLabel="Browse Challenges"
          ctaHref="/challenges"
        />

        {(history?.length ?? 0) > 0 && (
          <div>
            <h2 className="font-display font-600 text-base mb-3">Past Challenges</h2>
            <div
              className="rounded-2xl border border-white/[0.05] overflow-hidden"
              style={{ background: 'rgba(8,12,26,0.8)' }}
            >
              {history!.map((c) => (
                <div
                  key={c.id}
                  className="flex items-center justify-between px-5 py-3.5 border-b border-white/[0.04] last:border-0 hover:bg-white/[0.02] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-600 text-sm capitalize">{c.tier_id}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-500 ${
                      c.status === 'passed'
                        ? 'bg-green-950/60 border border-green-800/30 text-green-400'
                        : c.status === 'failed'
                        ? 'bg-red-950/60 border border-red-800/30 text-red-400'
                        : 'bg-white/5 border border-white/10 text-muted-foreground'
                    } capitalize`}>
                      {c.status}
                    </span>
                  </div>
                  <span className={`font-mono font-600 text-sm ${c.profit_pct >= 0 ? 'text-bull' : 'text-bear'}`}>
                    {formatPct(c.profit_pct)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  const daysRemaining = Math.max(
    0,
    Math.ceil((new Date(challenge.deadline_at).getTime() - Date.now()) / 86400000)
  );

  const dailyPct = challenge.max_daily_drawdown_pct > 0
    ? (challenge.daily_drawdown_pct / challenge.max_daily_drawdown_pct) * 100 : 0;
  const dailyColor = dailyPct >= 75 ? 'red' : dailyPct >= 50 ? 'amber' : 'default';

  const totalPct = challenge.max_total_drawdown_pct > 0
    ? (challenge.total_drawdown_pct / challenge.max_total_drawdown_pct) * 100 : 0;
  const totalColor = totalPct >= 75 ? 'red' : totalPct >= 50 ? 'amber' : 'default';

  const profitColor = challenge.profit_pct >= challenge.profit_target_pct ? 'green'
    : challenge.profit_pct >= 0 ? 'default' : 'red';

  return (
    <div className="space-y-5">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-700 text-xl capitalize">
            {challenge.tier_id} Challenge
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Active since {new Date(challenge.started_at).toLocaleDateString()}
          </p>
        </div>
        <EvaluationTicker lastEvaluatedAt={challenge.last_evaluated_at} />
      </div>

      {/* Status banner */}
      <ChallengeStatusBanner challenge={challenge} />

      {/* Risk warning if close to limits */}
      {(dailyPct >= 75 || totalPct >= 75) && (
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-amber-800/40 bg-amber-950/30">
          <AlertTriangle className="w-4 h-4 text-warn flex-shrink-0" />
          <p className="text-sm text-warn/90">
            <strong>Risk Warning:</strong> You are approaching your drawdown limit. Reduce position size immediately.
          </p>
        </div>
      )}

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Current P&L"
          value={formatPct(challenge.profit_pct)}
          sub={`Target: +${challenge.profit_target_pct}%`}
          color={profitColor as 'default' | 'green' | 'red' | 'amber'}
          icon={TrendingUp}
        />
        <StatCard
          label="Daily Drawdown"
          value={`${challenge.daily_drawdown_pct.toFixed(2)}%`}
          sub={`Limit: ${challenge.max_daily_drawdown_pct}%`}
          color={dailyColor as 'default' | 'green' | 'red' | 'amber'}
          icon={Shield}
        />
        <StatCard
          label="Total Drawdown"
          value={`${challenge.total_drawdown_pct.toFixed(2)}%`}
          sub={`Limit: ${challenge.max_total_drawdown_pct}%`}
          color={totalColor as 'default' | 'green' | 'red' | 'amber'}
          icon={BarChart2}
        />
        <StatCard
          label="Days Remaining"
          value={daysRemaining}
          sub={`${challenge.trading_days} trading days`}
          color={daysRemaining <= 3 ? 'amber' : 'default'}
          icon={Clock}
        />
      </div>

      {/* Rules panel */}
      <RulesPanel challenge={challenge} />

      {/* Equity chart */}
      <EquityChart challenge={challenge} snapshots={snapshots ?? []} />

      {/* AI analysis */}
      <PerformanceAnalysis challenge={challenge} trades={trades ?? []} />

      {/* Trade log */}
      <TradeLog trades={trades ?? []} />

      {/* Trade CTA */}
      <div className="flex items-center justify-center gap-3 pt-2">
        <Button
          asChild
          className="bg-gradient-to-r from-teal-500 to-cyan-500 text-black font-700 hover:opacity-90 shadow-teal-sm"
        >
          <Link href="/trade">
            Open Trading Terminal
            <ArrowRight className="ml-1.5 w-3.5 h-3.5" />
          </Link>
        </Button>
        <Button variant="outline" asChild className="border-white/10 hover:bg-white/5">
          <Link href="/challenges">View All Challenges</Link>
        </Button>
      </div>
    </div>
  );
}
