import { useQuery } from '@tanstack/react-query';
import { useAuth } from './useAuth';
import { PacificaPosition } from '@/lib/pacifica/types';

export function usePacificaPositions() {
  const { walletAddress } = useAuth();

  return useQuery<PacificaPosition[]>({
    queryKey: ['pacifica', 'positions', walletAddress],
    queryFn: async () => {
      if (!walletAddress) return [];
      const res = await fetch(
        `/api/pacifica/positions?account=${walletAddress}`
      );
      if (!res.ok) return [];
      const data = await res.json();
      return data?.data ?? [];
    },
    enabled: !!walletAddress,
    refetchInterval: 5_000,
  });
}
