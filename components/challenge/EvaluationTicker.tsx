'use client';

import { useEffect, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';

interface EvaluationTickerProps {
  lastEvaluatedAt: string | null;
  className?: string;
}

export function EvaluationTicker({ lastEvaluatedAt, className }: EvaluationTickerProps) {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const update = () => {
      if (!lastEvaluatedAt) {
        setSeconds(0);
        return;
      }
      const diff = Math.floor((Date.now() - new Date(lastEvaluatedAt).getTime()) / 1000);
      setSeconds(diff);
    };

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [lastEvaluatedAt]);

  if (!lastEvaluatedAt) return null;

  return (
    <div className={cn('flex items-center gap-1.5 text-xs text-muted-foreground', className)}>
      <RefreshCw className="w-3 h-3" />
      <span>Last evaluated {seconds}s ago</span>
    </div>
  );
}
