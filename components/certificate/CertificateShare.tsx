'use client';

import { useState } from 'react';
import { Twitter, Link2, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CertificateData } from '@/lib/certificate/generator';
import { toast } from 'sonner';

interface CertificateShareProps {
  data: CertificateData;
}

export function CertificateShare({ data }: CertificateShareProps) {
  const [copied, setCopied] = useState(false);

  const tweetText = encodeURIComponent(
    `I just passed the Pacifica Funded Challenges ${data.tierName} evaluation!\n\n${data.finalPnlFormatted} profit in ${data.daysToComplete} days on @PacificaFi\n${data.winRate.toFixed(1)}% win rate · ${data.totalTrades} trades\n\nVerify: ${data.verificationUrl}\n\n#PacificaFunded #DeFiTrading`
  );

  const handleCopyLink = async () => {
    await navigator.clipboard.writeText(data.verificationUrl);
    setCopied(true);
    toast.success('Link copied!');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex gap-2">
      <Button
        asChild
        className="bg-[#1da1f2] hover:bg-[#1a8fd0] text-white"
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

      <Button variant="outline" onClick={handleCopyLink}>
        {copied ? (
          <Check className="w-4 h-4 mr-2 text-bull" />
        ) : (
          <Link2 className="w-4 h-4 mr-2" />
        )}
        Copy Link
      </Button>
    </div>
  );
}
