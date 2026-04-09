import { useWallets } from '@privy-io/react-auth';
import { sortKeysRecursively } from '@/lib/pacifica/signing';

export function useSignAndSubmit() {
  const { wallets } = useWallets();

  const signAndSubmit = async (payload: Record<string, unknown>) => {
    const wallet =
      wallets.find((w) => w.walletClientType === 'privy') ?? wallets[0];
    if (!wallet) throw new Error('No wallet connected');

    const sorted = sortKeysRecursively(payload);
    const message = JSON.stringify(sorted);
    const signature = await wallet.sign(message);

    const { type: _type, data, ...topLevel } = payload;
    const dataFields = (data as Record<string, unknown>) ?? {};

    return {
      account: wallet.address,
      agent_wallet: null,
      signature,
      ...topLevel,
      ...dataFields,
    };
  };

  return { signAndSubmit };
}
