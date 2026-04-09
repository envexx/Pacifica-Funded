'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { usePacificaPositions } from '@/hooks/usePacificaPositions';
import { usePriceStream } from '@/hooks/usePriceStream';
import { useTradingStore } from '@/store/trading';

function PositionRow({ position }: { position: { symbol: string; side: 'bid' | 'ask'; amount: string; entry_price: string; margin: string; funding: string } }) {
  const livePrice = usePriceStream(position.symbol);
  const entryPrice = parseFloat(position.entry_price);
  const size = parseFloat(position.amount);

  let unrealizedPnl = 0;
  if (livePrice) {
    const priceDiff = livePrice - entryPrice;
    unrealizedPnl = position.side === 'bid' ? priceDiff * size : -priceDiff * size;
  }

  return (
    <TableRow>
      <TableCell className="font-mono font-medium">{position.symbol}</TableCell>
      <TableCell>
        <Badge variant={position.side === 'bid' ? 'default' : 'destructive'}>
          {position.side === 'bid' ? 'Long' : 'Short'}
        </Badge>
      </TableCell>
      <TableCell className="font-mono text-right">{position.amount}</TableCell>
      <TableCell className="font-mono text-right">${entryPrice.toLocaleString()}</TableCell>
      <TableCell className="font-mono text-right">
        {livePrice ? `$${livePrice.toLocaleString()}` : '—'}
      </TableCell>
      <TableCell className={`font-mono text-right ${unrealizedPnl >= 0 ? 'text-bull' : 'text-bear'}`}>
        {unrealizedPnl >= 0 ? '+' : ''}{unrealizedPnl.toFixed(2)}
      </TableCell>
      <TableCell className="font-mono text-right">${parseFloat(position.margin).toFixed(2)}</TableCell>
    </TableRow>
  );
}

export function PositionTable() {
  const { data: positions, isLoading } = usePacificaPositions();
  const { selectedSymbol } = useTradingStore();

  if (isLoading) return <p className="text-center py-4 text-muted-foreground text-sm">Loading...</p>;
  if (!positions?.length) return (
    <p className="text-center py-8 text-muted-foreground text-sm">No open positions</p>
  );

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Symbol</TableHead>
          <TableHead>Side</TableHead>
          <TableHead className="text-right">Size</TableHead>
          <TableHead className="text-right">Entry</TableHead>
          <TableHead className="text-right">Mark</TableHead>
          <TableHead className="text-right">Unrealized P&L</TableHead>
          <TableHead className="text-right">Margin</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {positions.map((pos, i) => (
          <PositionRow key={`${pos.symbol}-${i}`} position={pos} />
        ))}
      </TableBody>
    </Table>
  );
}
