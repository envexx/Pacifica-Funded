'use client';

import { useQuery } from '@tanstack/react-query';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useTradingStore } from '@/store/trading';
import { PacificaMarket } from '@/lib/pacifica/types';

export function MarketSelector() {
  const { selectedSymbol, setSelectedSymbol } = useTradingStore();

  const { data: markets } = useQuery<PacificaMarket[]>({
    queryKey: ['markets'],
    queryFn: async () => {
      const res = await fetch('/api/pacifica/info');
      const data = await res.json();
      return data?.data ?? [];
    },
    staleTime: 300_000,
  });

  return (
    <Select value={selectedSymbol} onValueChange={setSelectedSymbol}>
      <SelectTrigger className="w-36">
        <SelectValue placeholder="Symbol" />
      </SelectTrigger>
      <SelectContent>
        {(markets ?? []).map((m) => (
          <SelectItem key={m.symbol} value={m.symbol}>
            {m.symbol}-PERP
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
