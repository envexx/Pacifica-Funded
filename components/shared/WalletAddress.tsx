'use client';

import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { cn, truncateWallet } from '@/lib/utils';

interface WalletAddressProps {
  address: string;
  className?: string;
  showCopy?: boolean;
}

export function WalletAddress({
  address,
  className,
  showCopy = true,
}: WalletAddressProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <span className={cn('inline-flex items-center gap-1', className)}>
      <span className="font-mono text-sm">{truncateWallet(address)}</span>
      {showCopy && (
        <button
          onClick={handleCopy}
          className="text-muted-foreground hover:text-foreground transition-colors"
        >
          {copied ? (
            <Check className="w-3.5 h-3.5 text-green-500" />
          ) : (
            <Copy className="w-3.5 h-3.5" />
          )}
        </button>
      )}
    </span>
  );
}
