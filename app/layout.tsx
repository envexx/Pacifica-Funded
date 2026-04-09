import type { Metadata } from 'next';
import './globals.css';
import { Providers } from './providers';

export const metadata: Metadata = {
  title: {
    default: 'Pacifica Funded Challenges',
    template: '%s · Pacifica Funded',
  },
  description:
    'Prove your trading edge. Join Pacifica Funded Challenges — pass a prop-style evaluation and earn your certificate on the fastest on-chain perps exchange.',
  keywords: ['trading', 'funded', 'challenge', 'prop trading', 'perpetuals', 'DeFi', 'Pacifica'],
  openGraph: {
    title: 'Pacifica Funded Challenges',
    description: 'Prop-style funded trading challenges on Pacifica perpetuals DEX',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
