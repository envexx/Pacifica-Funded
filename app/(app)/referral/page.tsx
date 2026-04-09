'use client';

import { useState } from 'react';
import { Copy, Check, Twitter, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { useAuth } from '@/hooks/useAuth';
import { truncateWallet } from '@/lib/utils';

export default function ReferralPage() {
  const { walletAddress } = useAuth();
  const [copied, setCopied] = useState(false);

  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000';
  const referralLink = walletAddress
    ? `${appUrl}?ref=${walletAddress}`
    : '';

  const handleCopy = async () => {
    if (!referralLink) return;
    await navigator.clipboard.writeText(referralLink);
    setCopied(true);
    toast.success('Referral link copied!');
    setTimeout(() => setCopied(false), 2000);
  };

  const tweetText = encodeURIComponent(
    `Join me on Pacifica Funded Challenges — the first prop-style trading challenge on-chain!\n\nTrade perpetuals on @PacificaFi, hit the profit target, earn your certificate.\n\n${referralLink}\n\n#PacificaFunded #DeFiTrading`
  );

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold">Referral Program</h1>
        <p className="text-muted-foreground mt-1">
          Invite traders to Pacifica Funded Challenges and grow the community.
        </p>
      </div>

      {/* Referral link */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Share2 className="w-5 h-5 text-primary" />
            Your Referral Link
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              readOnly
              value={referralLink}
              className="font-mono text-sm"
            />
            <Button variant="outline" onClick={handleCopy} disabled={!referralLink}>
              {copied ? (
                <Check className="w-4 h-4 text-bull" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </Button>
          </div>

          <div className="flex gap-2">
            <Button
              asChild
              className="bg-[#1da1f2] hover:bg-[#1a8fd0] text-white flex-1"
            >
              <a
                href={`https://twitter.com/intent/tweet?text=${tweetText}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Twitter className="w-4 h-4 mr-2" />
                Share on X
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* How it works */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">How it Works</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <div className="flex gap-3">
            <span className="text-lg font-bold text-primary">1.</span>
            <p className="text-muted-foreground">Share your referral link with other traders</p>
          </div>
          <div className="flex gap-3">
            <span className="text-lg font-bold text-primary">2.</span>
            <p className="text-muted-foreground">They sign up and start a funded challenge</p>
          </div>
          <div className="flex gap-3">
            <span className="text-lg font-bold text-primary">3.</span>
            <p className="text-muted-foreground">Build the Pacifica trading community together</p>
          </div>
        </CardContent>
      </Card>

      {walletAddress && (
        <Card>
          <CardContent className="pt-4">
            <p className="text-xs text-muted-foreground">
              Your referral ID: <span className="font-mono text-foreground">{truncateWallet(walletAddress)}</span>
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
