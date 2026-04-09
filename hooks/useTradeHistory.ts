import { useQuery } from '@tanstack/react-query';
import { useAuth } from './useAuth';
import { PacificaTrade } from '@/lib/pacifica/types';

export function useTradeHistory(limit = 50) {
  const { walletAddress } = useAuth();

  return useQuery<PacificaTrade[]>({
    queryKey: ['pacifica', 'trades', walletAddress, limit],
    queryFn: async () => {
      if (!walletAddress) return [];
      const res = await fetch(
        `/api/pacifica/trades/history?account=${walletAddress}&limit=${limit}`
      );
      if (!res.ok) return [];
      const data = await res.json();
      return data?.data ?? [];
    },
    enabled: !!walletAddress,
    refetchInterval: 10_000,
  });
}
