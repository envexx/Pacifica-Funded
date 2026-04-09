'use client';

import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { LeaderboardRow } from './LeaderboardRow';
import { LeaderboardEntry } from '@/types';
import { useAuth } from '@/hooks/useAuth';

interface LeaderboardTableProps {
  entries: LeaderboardEntry[];
  blurAfter?: number;
}

export function LeaderboardTable({ entries, blurAfter }: LeaderboardTableProps) {
  const { walletAddress } = useAuth();

  return (
    <div className="relative">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-12">Rank</TableHead>
            <TableHead>Trader</TableHead>
            <TableHead>Tier</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">P&L %</TableHead>
            <TableHead className="text-right">Drawdown</TableHead>
            <TableHead className="text-right">Win Rate</TableHead>
            <TableHead className="text-right">Trades</TableHead>
            <TableHead className="w-10"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {entries.map((entry) => (
            <LeaderboardRow
              key={`${entry.wallet_address}-${entry.tier_id}`}
              entry={entry}
              isCurrentUser={entry.wallet_address === walletAddress}
            />
          ))}
        </TableBody>
      </Table>

      {/* Blur overlay for unauthenticated */}
      {blurAfter !== undefined && entries.length > blurAfter && (
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent pointer-events-none" />
      )}
    </div>
  );
}
