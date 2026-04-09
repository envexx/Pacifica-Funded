'use client';

import { useQuery } from '@tanstack/react-query';
import { useTradingStore } from '@/store/trading';
import { PacificaMarket } from '@/lib/pacifica/types';

export function FundingRate() {
  const { selectedSymbol } = useTradingStore();

  const { data: markets } = useQuery<PacificaMarket[]>({
    queryKey: ['markets'],
    queryFn: async () => {
      const res = await fetch('/api/pacifica/info');
      const data = await res.json();
      return data?.data ?? [];
    },
    staleTime: 60_000,
  });

  const market = markets?.find((m) => m.symbol === selectedSymbol);
  const rate = market ? parseFloat(market.funding_rate) * 100 : null;

  return (
    <div className="flex items-center gap-1 text-xs text-muted-foreground">
      <span>Funding:</span>
      {rate !== null ? (
        <span className={rate >= 0 ? 'text-bull' : 'text-bear'}>
          {rate >= 0 ? '+' : ''}{rate.toFixed(4)}%
        </span>
      ) : (
        <span>—</span>
      )}
    </div>
  );
}
