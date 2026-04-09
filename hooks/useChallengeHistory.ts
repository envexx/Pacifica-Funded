import { useQuery } from '@tanstack/react-query';
import { useAuth } from './useAuth';
import { Challenge } from '@/types';

export function useChallengeHistory() {
  const { walletAddress } = useAuth();

  return useQuery<Challenge[]>({
    queryKey: ['challenges', 'history', walletAddress],
    queryFn: async () => {
      if (!walletAddress) return [];
      const res = await fetch(`/api/challenges?wallet=${walletAddress}`);
      if (!res.ok) return [];
      const data = await res.json();
      return data.challenges ?? [];
    },
    enabled: !!walletAddress,
    staleTime: 60_000,
  });
}
