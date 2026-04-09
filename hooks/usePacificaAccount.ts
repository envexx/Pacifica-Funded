import { useQuery } from '@tanstack/react-query';
import { useAuth } from './useAuth';

export function usePacificaAccount() {
  const { walletAddress } = useAuth();

  return useQuery({
    queryKey: ['pacifica', 'account', walletAddress],
    queryFn: async () => {
      if (!walletAddress) return null;
      const res = await fetch(
        `/api/pacifica/account?account=${walletAddress}`
      );
      if (!res.ok) return null;
      const data = await res.json();
      return data?.data?.[0] ?? null;
    },
    enabled: !!walletAddress,
    refetchInterval: 10_000,
  });
}
