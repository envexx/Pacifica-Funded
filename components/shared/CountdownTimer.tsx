'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface CountdownTimerProps {
  deadline: string;
  onExpired?: () => void;
  className?: string;
}

function getTimeLeft(deadline: string) {
  const diff = new Date(deadline).getTime() - Date.now();
  if (diff <= 0) return null;
  const totalSec = Math.floor(diff / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  return { days, hours, mins, secs, totalSec };
}

export function CountdownTimer({ deadline, onExpired, className }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(deadline));

  useEffect(() => {
    const interval = setInterval(() => {
      const tl = getTimeLeft(deadline);
      setTimeLeft(tl);
      if (!tl) {
        clearInterval(interval);
        onExpired?.();
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [deadline, onExpired]);

  if (!timeLeft) {
    return <span className={cn('text-bear font-mono', className)}>Expired</span>;
  }

  const { days, hours, mins, secs } = timeLeft;

  if (days > 7) {
    return (
      <span className={cn('font-mono', className)}>
        {days}d {hours}h
      </span>
    );
  }

  if (days >= 1) {
    return (
      <span className={cn('font-mono text-warn', className)}>
        {days}d {hours}h {mins}m
      </span>
    );
  }

  return (
    <span className={cn('font-mono text-bear', className)}>
      {String(hours).padStart(2, '0')}:
      {String(mins).padStart(2, '0')}:
      {String(secs).padStart(2, '0')}
    </span>
  );
}
