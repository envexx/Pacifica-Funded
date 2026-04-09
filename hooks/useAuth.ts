import { usePrivy, useWallets } from '@privy-io/react-auth';
import { useRouter } from 'next/navigation';

export function useAuth() {
  const { ready, authenticated, user, login, logout } = usePrivy();
  const { wallets } = useWallets();
  const router = useRouter();
  const wallet = wallets.find((w) => w.walletClientType === 'privy') ?? wallets[0];

  return {
    ready,
    authenticated,
    user,
    wallet,
    walletAddress: wallet?.address ?? null,
    isLoading: !ready,
    login,
    logout: async () => {
      await logout();
      router.push('/');
    },
  };
}
