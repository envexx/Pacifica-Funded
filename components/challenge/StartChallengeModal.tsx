'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, AlertTriangle } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useSignAndSubmit } from '@/hooks/useSignAndSubmit';
import { builderCodeApprovalPayload } from '@/lib/pacifica/signing';
import { ChallengeTier } from '@/types';
import { formatCurrency } from '@/lib/utils';

interface StartChallengeModalProps {
  tier: ChallengeTier | null;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (challengeId: string) => void;
}

export function StartChallengeModal({
  tier,
  isOpen,
  onClose,
  onSuccess,
}: StartChallengeModalProps) {
  const [step, setStep] = useState<'confirm' | 'approve' | 'starting'>('confirm');
  const [builderApproved, setBuilderApproved] = useState(false);
  const { walletAddress } = useAuth();
  const { signAndSubmit } = useSignAndSubmit();

  const handleApproveBuilderCode = async () => {
    if (!walletAddress) return;
    setStep('approve');
    try {
      const payload = builderCodeApprovalPayload(
        process.env.NEXT_PUBLIC_BUILDER_CODE ?? 'FUNDEDPAC'
      );
      const signed = await signAndSubmit(payload);
      const res = await fetch('/api/pacifica/account/builder_codes/approve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(signed),
      });
      if (!res.ok) throw new Error('Builder code approval failed');
      setBuilderApproved(true);
      setStep('confirm');
      toast.success('Builder code approved!');
    } catch (err) {
      toast.error('Failed to approve builder code');
      setStep('confirm');
    }
  };

  const handleStartChallenge = async () => {
    if (!walletAddress || !tier) return;
    setStep('starting');
    try {
      const res = await fetch('/api/challenges', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ wallet_address: walletAddress, tier_id: tier.id }),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error ?? 'Failed to start challenge');
      }
      const data = await res.json();
      toast.success(`${tier.name} Challenge started!`);
      onSuccess(data.challenge_id);
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Failed to start challenge');
      setStep('confirm');
    }
  };

  if (!tier) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Start {tier.name} Challenge</DialogTitle>
          <DialogDescription>
            You are about to start a funded challenge with a {formatCurrency(tier.simulated_capital)} simulated account.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="rounded-lg border border-border bg-accent/30 p-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Profit Target</span>
              <Badge variant="outline" className="text-bull border-bull/30">+{tier.profit_target_pct}%</Badge>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Max Total Drawdown</span>
              <Badge variant="outline" className="text-bear border-bear/30">{tier.max_total_drawdown_pct}%</Badge>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Max Daily Drawdown</span>
              <Badge variant="outline" className="text-warn border-warn/30">{tier.max_daily_drawdown_pct}%</Badge>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Duration</span>
              <span className="font-mono">{tier.duration_days} days</span>
            </div>
          </div>

          {/* Builder Code Approval */}
          <div className="rounded-lg border border-border p-4">
            <div className="flex items-start gap-3">
              {builderApproved ? (
                <CheckCircle2 className="w-5 h-5 text-bull mt-0.5 flex-shrink-0" />
              ) : (
                <AlertTriangle className="w-5 h-5 text-warn mt-0.5 flex-shrink-0" />
              )}
              <div className="flex-1">
                <p className="text-sm font-medium">
                  {builderApproved ? 'Builder Code Approved' : 'Builder Code Required'}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  All trades must use builder code <code className="bg-accent px-1 rounded">FUNDEDPAC</code> to be counted.
                </p>
                {!builderApproved && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-2"
                    onClick={handleApproveBuilderCode}
                    disabled={step === 'approve'}
                  >
                    {step === 'approve' ? 'Approving...' : 'Approve Builder Code'}
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button
            onClick={handleStartChallenge}
            disabled={step === 'starting' || !builderApproved}
          >
            {step === 'starting' ? 'Starting...' : 'Start Challenge'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
