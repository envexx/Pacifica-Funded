import Link from 'next/link';
import { Award, Medal } from 'lucide-react';
import { TableCell, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { WalletAddress } from '@/components/shared/WalletAddress';
import { PnlBadge } from '@/components/shared/PnlBadge';
import { LeaderboardEntry } from '@/types';
import { cn } from '@/lib/utils';

interface LeaderboardRowProps {
  entry: LeaderboardEntry;
  isCurrentUser?: boolean;
}

function RankIcon({ rank }: { rank: number }) {
  if (rank === 1) return <Medal className="w-5 h-5 text-yellow-400" />;
  if (rank === 2) return <Medal className="w-5 h-5 text-gray-300" />;
  if (rank === 3) return <Medal className="w-5 h-5 text-amber-600" />;
  return <span className="text-sm text-muted-foreground font-mono">#{rank}</span>;
}

export function LeaderboardRow({ entry, isCurrentUser }: LeaderboardRowProps) {
  return (
    <TableRow
      className={cn(
        'cursor-pointer hover:bg-accent/50 transition-colors',
        isCurrentUser && 'border border-primary/30 bg-primary/5',
        entry.rank <= 3 && 'bg-accent/30'
      )}
    >
      <TableCell>
        <RankIcon rank={entry.rank} />
      </TableCell>
      <TableCell>
        <Link href={`/profile/${entry.wallet_address}`} className="hover:text-primary transition-colors">
          <WalletAddress address={entry.wallet_address} showCopy={false} />
        </Link>
      </TableCell>
      <TableCell>
        <Badge
          variant="outline"
          style={{
            borderColor: `${entry.tier_color}40`,
            color: entry.tier_color,
          }}
        >
          {entry.tier_name}
        </Badge>
      </TableCell>
      <TableCell>
        <Badge variant={entry.status === 'passed' ? 'default' : entry.status === 'failed' ? 'destructive' : 'secondary'}>
          {entry.status}
        </Badge>
      </TableCell>
      <TableCell className="text-right">
        <PnlBadge value={entry.profit_pct} suffix="%" />
      </TableCell>
      <TableCell className="text-right font-mono text-muted-foreground">
        {entry.total_drawdown_pct.toFixed(2)}%
      </TableCell>
      <TableCell className="text-right font-mono">
        {entry.win_rate.toFixed(1)}%
      </TableCell>
      <TableCell className="text-right font-mono text-muted-foreground">
        {entry.total_trades}
      </TableCell>
      <TableCell>
        {entry.certificate_id && (
          <Link href={`/certificate/${entry.certificate_id}`}>
            <Award className="w-4 h-4 text-primary" />
          </Link>
        )}
      </TableCell>
    </TableRow>
  );
}
