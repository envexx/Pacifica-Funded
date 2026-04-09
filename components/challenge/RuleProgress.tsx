import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

interface RuleProgressProps {
  label: string;
  current: number;
  target: number;
  type: 'profit' | 'drawdown' | 'days';
  unit?: string;
  inverse?: boolean;
}

function getDrawdownColor(pct: number): string {
  if (pct >= 75) return 'text-bear';
  if (pct >= 50) return 'text-warn';
  return 'text-bull';
}

export function RuleProgress({
  label,
  current,
  target,
  type,
  unit = '%',
}: RuleProgressProps) {
  const progress = target > 0 ? Math.min((current / target) * 100, 100) : 0;
  const utilizationPct = target > 0 ? (current / target) * 100 : 0;

  let progressColor = '';
  if (type === 'profit') progressColor = 'text-bull';
  if (type === 'drawdown') progressColor = getDrawdownColor(utilizationPct);
  if (type === 'days') progressColor = 'text-foreground';

  let barClass = '';
  if (type === 'profit') barClass = '[&>div]:bg-bull';
  if (type === 'drawdown') {
    if (utilizationPct >= 75) barClass = '[&>div]:bg-bear';
    else if (utilizationPct >= 50) barClass = '[&>div]:bg-warn';
    else barClass = '[&>div]:bg-bull';
  }
  if (type === 'days') barClass = '[&>div]:bg-primary';

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">{label}</span>
        <span className={cn('font-mono font-medium', progressColor)}>
          {current.toFixed(type === 'days' ? 0 : 2)}{unit}
          <span className="text-muted-foreground font-normal">
            {' '}/ {target}{unit}
          </span>
        </span>
      </div>
      <Progress value={progress} className={cn('h-2', barClass)} />
    </div>
  );
}
