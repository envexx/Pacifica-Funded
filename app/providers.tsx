'use client';

import { PrivyProvider } from '@privy-io/react-auth';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'sonner';

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 10_000, retry: 2 } },
});

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <PrivyProvider
        appId={process.env.NEXT_PUBLIC_PRIVY_APP_ID!}
        config={{
          loginMethods: ['email', 'google', 'twitter', 'wallet'],
          appearance: {
            theme: 'dark',
            accentColor: '#06b6d4',
            landingHeader: 'Pacifica Funded Challenges',
            loginMessage: 'Prove your trading skills. Earn your certificate.',
          },
          embeddedWallets: {
            createOnLogin: 'users-without-wallets',
            noPromptOnSignature: false,
          },
        }}
      >
        {children}
        <Toaster position="bottom-right" richColors />
      </PrivyProvider>
    </QueryClientProvider>
  );
}
