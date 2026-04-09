import { cn } from '@/lib/utils';

interface PnlBadgeProps {
  value: number;
  className?: string;
  showSign?: boolean;
  suffix?: string;
}

export function PnlBadge({
  value,
  className,
  showSign = true,
  suffix = '',
}: PnlBadgeProps) {
  const isPositive = value > 0;
  const isNegative = value < 0;

  return (
    <span
      className={cn(
        'font-mono font-medium',
        isPositive && 'text-bull',
        isNegative && 'text-bear',
        !isPositive && !isNegative && 'text-muted-foreground',
        className
      )}
    >
      {showSign && isPositive && '+'}
      {value.toFixed(2)}
      {suffix}
    </span>
  );
}
