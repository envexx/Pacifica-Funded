import { CheckCircle2, XCircle, Clock, AlertTriangle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { CountdownTimer } from '@/components/shared/CountdownTimer';
import { cn } from '@/lib/utils';
import { Challenge } from '@/types';

interface ChallengeStatusBannerProps {
  challenge: Challenge;
}

const statusConfig = {
  active: { icon: Clock, color: 'bg-primary/10 border-primary/20', badge: 'default' },
  passed: { icon: CheckCircle2, color: 'bg-bull/10 border-bull/20', badge: 'default' },
  failed: { icon: XCircle, color: 'bg-bear/10 border-bear/20', badge: 'destructive' },
  cancelled: { icon: AlertTriangle, color: 'bg-warn/10 border-warn/20', badge: 'secondary' },
} as const;

export function ChallengeStatusBanner({ challenge }: ChallengeStatusBannerProps) {
  const config = statusConfig[challenge.status] ?? statusConfig.active;
  const Icon = config.icon;

  return (
    <div className={cn('rounded-lg border p-4 flex items-center justify-between', config.color)}>
      <div className="flex items-center gap-3">
        <Icon className="w-5 h-5" />
        <div>
          <div className="flex items-center gap-2">
            <span className="font-semibold capitalize">
              {challenge.tier?.name ?? challenge.tier_id} Challenge
            </span>
            <Badge variant={config.badge as 'default' | 'destructive' | 'secondary'}>
              {challenge.status.toUpperCase()}
            </Badge>
          </div>
          {challenge.failure_reason && (
            <p className="text-xs text-muted-foreground mt-0.5">
              Reason: {challenge.failure_reason.replace(/_/g, ' ')}
            </p>
          )}
        </div>
      </div>

      {challenge.status === 'active' && (
        <div className="text-right">
          <p className="text-xs text-muted-foreground">Time Remaining</p>
          <CountdownTimer deadline={challenge.deadline_at} className="text-lg font-semibold" />
        </div>
      )}
    </div>
  );
}
