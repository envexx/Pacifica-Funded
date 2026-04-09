'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { TierSelector } from '@/components/challenge/TierSelector';
import { StartChallengeModal } from '@/components/challenge/StartChallengeModal';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { useChallenge } from '@/hooks/useChallenge';
import { useQuery } from '@tanstack/react-query';
import { ChallengeTier } from '@/types';

const FAQ = [
  {
    q: 'What is a funded challenge?',
    a: 'A funded challenge is a prop-style evaluation where you trade with a simulated account. Hit the profit target without breaching the drawdown rules to earn a certificate.',
  },
  {
    q: 'How is P&L calculated?',
    a: 'P&L is calculated from all trades made via our builder code FUNDEDPAC during the challenge period. Only trades tagged with this builder code count.',
  },
  {
    q: 'What counts as a trading day?',
    a: 'Any calendar day on which you execute at least one trade via our platform counts as a trading day.',
  },
  {
    q: 'What if I breach the drawdown?',
    a: 'Your challenge will be automatically marked as FAILED. You can immediately start a new challenge with one click.',
  },
  {
    q: 'Are my funds at risk?',
    a: 'No — this is testnet only. All capital is simulated. No real funds are at risk.',
  },
  {
    q: 'How does the builder code work?',
    a: 'The builder code FUNDEDPAC is attached to every order you place through our platform. This allows Pacifica to track your trading volume and for us to verify your challenge progress.',
  },
];

export default function ChallengesPage() {
  const router = useRouter();
  const { challenge: activeChallenge } = useChallenge();
  const [selectedTierId, setSelectedTierId] = useState<string | null>(null);

  const { data: tiers } = useQuery<ChallengeTier[]>({
    queryKey: ['challenge-tiers'],
    queryFn: async () => {
      const res = await fetch('/api/challenges/tiers');
      const data = await res.json();
      return data.tiers ?? [];
    },
    staleTime: Infinity,
  });

  const selectedTier = tiers?.find((t) => t.id === selectedTierId) ?? null;

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold">Choose Your Challenge</h1>
        <p className="text-muted-foreground mt-1">
          Select a tier, approve the builder code, and start trading.
        </p>
      </div>

      {activeChallenge && (
        <div className="flex items-center gap-3 rounded-lg border border-warn/20 bg-warn/5 p-4">
          <AlertTriangle className="w-5 h-5 text-warn flex-shrink-0" />
          <p className="text-sm">
            You have an active <strong className="capitalize">{activeChallenge.tier_id}</strong> challenge.{' '}
            <Button variant="link" className="p-0 h-auto text-primary" onClick={() => router.push('/dashboard')}>
              View Dashboard →
            </Button>
          </p>
        </div>
      )}

      <TierSelector
        disabled={!!activeChallenge}
        onSelect={setSelectedTierId}
      />

      <div>
        <h2 className="text-xl font-semibold mb-4">Frequently Asked Questions</h2>
        <Accordion type="single" collapsible className="space-y-2">
          {FAQ.map((item, i) => (
            <AccordionItem
              key={i}
              value={`faq-${i}`}
              className="border border-border rounded-lg px-4"
            >
              <AccordionTrigger className="text-sm font-medium hover:no-underline">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>

      <StartChallengeModal
        tier={selectedTier}
        isOpen={!!selectedTierId && !activeChallenge}
        onClose={() => setSelectedTierId(null)}
        onSuccess={(id) => {
          setSelectedTierId(null);
          router.push('/dashboard');
        }}
      />
    </div>
  );
}
