import { useQuery } from '@tanstack/react-query';
import { useAuth } from './useAuth';
import { Challenge } from '@/types';

export function useChallenge() {
  const { walletAddress } = useAuth();

  const { data: challenge, isLoading, refetch } = useQuery<Challenge | null>({
    queryKey: ['challenge', 'active', walletAddress],
    queryFn: async () => {
      if (!walletAddress) return null;
      const res = await fetch(`/api/challenges?wallet=${walletAddress}&status=active`);
      if (!res.ok) return null;
      const data = await res.json();
      return data.challenges?.[0] ?? null;
    },
    enabled: !!walletAddress,
    refetchInterval: 30_000,
  });

  return { challenge: challenge ?? null, isLoading, refetch };
}
