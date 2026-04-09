'use client';

import { useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { useAuth } from '@/hooks/useAuth';
import { useSignAndSubmit } from '@/hooks/useSignAndSubmit';
import { builderCodeApprovalPayload } from '@/lib/pacifica/signing';
import { useQuery } from '@tanstack/react-query';
import { cn } from '@/lib/utils';

export function BuilderCodeBadge() {
  const { walletAddress } = useAuth();
  const { signAndSubmit } = useSignAndSubmit();
  const [approving, setApproving] = useState(false);

  const { data: approved, refetch } = useQuery({
    queryKey: ['builder-approval', walletAddress],
    queryFn: async () => {
      if (!walletAddress) return false;
      const res = await fetch(
        `/api/pacifica/account/builder_codes/approvals?account=${walletAddress}`
      );
      const data = await res.json();
      const approvals = data?.data ?? [];
      return approvals.some(
        (a: { builder_code: string }) =>
          a.builder_code === process.env.NEXT_PUBLIC_BUILDER_CODE
      );
    },
    enabled: !!walletAddress,
    staleTime: 60_000,
  });

  const handleApprove = async () => {
    if (!walletAddress) return;
    setApproving(true);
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
      if (!res.ok) throw new Error('Approval failed');
      await refetch();
      toast.success('Builder code FUNDEDPAC approved!');
    } catch {
      toast.error('Failed to approve builder code');
    } finally {
      setApproving(false);
    }
  };

  if (approved) {
    return (
      <div className="flex items-center gap-2 text-sm text-bull">
        <CheckCircle2 className="w-4 h-4" />
        <span>Trading via FUNDEDPAC</span>
      </div>
    );
  }

  return (
    <div className={cn('flex items-center gap-2')}>
      <XCircle className="w-4 h-4 text-bear" />
      <span className="text-sm text-bear">Approve to Trade</span>
      <Button size="sm" variant="destructive" onClick={handleApprove} disabled={approving}>
        {approving ? 'Approving...' : 'Approve'}
      </Button>
    </div>
  );
}
