import { useQuery } from '@tanstack/react-query';
import { LeaderboardEntry } from '@/types';

export function useLeaderboard(filters?: {
  tier?: string;
  status?: string;
}) {
  const params = new URLSearchParams();
  if (filters?.tier && filters.tier !== 'all') params.set('tier', filters.tier);
  if (filters?.status && filters.status !== 'all') params.set('status', filters.status);

  return useQuery<LeaderboardEntry[]>({
    queryKey: ['leaderboard', filters],
    queryFn: async () => {
      const res = await fetch(`/api/challenges/leaderboard?${params}`);
      if (!res.ok) return [];
      const data = await res.json();
      return data.leaderboard ?? [];
    },
    staleTime: 30_000,
    refetchInterval: 60_000,
  });
}
