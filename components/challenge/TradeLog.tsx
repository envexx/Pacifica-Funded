import { format } from 'date-fns';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { PnlBadge } from '@/components/shared/PnlBadge';
import { ChallengeTrade } from '@/types';

interface TradeLogProps {
  trades: ChallengeTrade[];
}

const sideLabel: Record<string, { label: string; color: 'default' | 'destructive' | 'secondary' }> = {
  open_long: { label: 'Long', color: 'default' },
  open_short: { label: 'Short', color: 'destructive' },
  close_long: { label: 'Close L', color: 'secondary' },
  close_short: { label: 'Close S', color: 'secondary' },
};

export function TradeLog({ trades }: TradeLogProps) {
  const recent = [...trades].reverse().slice(0, 10);

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          Recent Trades
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        {recent.length === 0 ? (
          <p className="text-center text-muted-foreground py-8 text-sm">
            No trades yet. Start trading to see your history.
          </p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Symbol</TableHead>
                <TableHead>Side</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="text-right">Price</TableHead>
                <TableHead className="text-right">P&L</TableHead>
                <TableHead className="text-right">Time</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recent.map((trade) => {
                const side = sideLabel[trade.side] ?? { label: trade.side, color: 'secondary' as const };
                return (
                  <TableRow key={trade.id}>
                    <TableCell className="font-mono font-medium">{trade.symbol}</TableCell>
                    <TableCell>
                      <Badge variant={side.color}>{side.label}</Badge>
                    </TableCell>
                    <TableCell className="text-right font-mono">{trade.amount}</TableCell>
                    <TableCell className="text-right font-mono">${Number(trade.price).toLocaleString()}</TableCell>
                    <TableCell className="text-right">
                      <PnlBadge value={trade.pnl} suffix="$" />
                    </TableCell>
                    <TableCell className="text-right text-muted-foreground text-xs">
                      {format(new Date(trade.traded_at), 'MMM d HH:mm')}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}
