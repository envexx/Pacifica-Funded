'use client';

import { useState } from 'react';
import { Trophy } from 'lucide-react';
import { LeaderboardTable } from '@/components/leaderboard/LeaderboardTable';
import { LeaderboardFilters } from '@/components/leaderboard/LeaderboardFilters';
import { EmptyState } from '@/components/shared/EmptyState';
import { useLeaderboard } from '@/hooks/useLeaderboard';

export default function LeaderboardPage() {
  const [tier, setTier] = useState('all');
  const [status, setStatus] = useState('all');

  const { data: entries, isLoading } = useLeaderboard({ tier, status });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Leaderboard</h1>
          <p className="text-muted-foreground mt-1">
            Top traders ranked by P&L performance
          </p>
        </div>
        <LeaderboardFilters
          tier={tier}
          status={status}
          onTierChange={setTier}
          onStatusChange={setStatus}
        />
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <p className="text-muted-foreground">Loading leaderboard...</p>
        </div>
      ) : !entries?.length ? (
        <EmptyState
          icon={Trophy}
          title="No entries yet"
          description="Be the first to start a challenge and claim the top spot!"
          ctaLabel="Start a Challenge"
          ctaHref="/challenges"
        />
      ) : (
        <div className="rounded-xl border border-border bg-card overflow-hidden">
          <LeaderboardTable entries={entries} />
        </div>
      )}
    </div>
  );
}
