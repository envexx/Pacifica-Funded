'use client';

import { useQuery } from '@tanstack/react-query';
import { TierCard } from './TierCard';
import { LoadingSkeleton } from '@/components/shared/LoadingSkeleton';
import { ChallengeTier } from '@/types';

interface TierSelectorProps {
  disabled?: boolean;
  onSelect: (tierId: string) => void;
}

export function TierSelector({ disabled, onSelect }: TierSelectorProps) {
  const { data: tiers, isLoading } = useQuery<ChallengeTier[]>({
    queryKey: ['challenge-tiers'],
    queryFn: async () => {
      const res = await fetch('/api/challenges/tiers');
      const data = await res.json();
      return data.tiers ?? [];
    },
    staleTime: Infinity,
  });

  if (isLoading) {
    return (
      <div className="grid md:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="rounded-xl border border-border bg-card p-6">
            <LoadingSkeleton lines={5} />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {(tiers ?? []).map((tier) => (
        <TierCard
          key={tier.id}
          tier={tier}
          isPopular={tier.id === 'pro'}
          isDisabled={disabled}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}
