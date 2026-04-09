import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RuleProgress } from './RuleProgress';
import { Challenge } from '@/types';

interface RulesPanelProps {
  challenge: Challenge;
}

export function RulesPanel({ challenge }: RulesPanelProps) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          Challenge Rules
        </CardTitle>
      </CardHeader>
      <CardContent className="grid sm:grid-cols-2 gap-6">
        <RuleProgress
          label="Profit Target"
          current={challenge.profit_pct}
          target={challenge.profit_target_pct}
          type="profit"
          unit="%"
        />
        <RuleProgress
          label="Daily Drawdown"
          current={challenge.daily_drawdown_pct}
          target={challenge.max_daily_drawdown_pct}
          type="drawdown"
          unit="%"
        />
        <RuleProgress
          label="Total Drawdown"
          current={challenge.total_drawdown_pct}
          target={challenge.max_total_drawdown_pct}
          type="drawdown"
          unit="%"
        />
        <RuleProgress
          label="Trading Days"
          current={challenge.trading_days}
          target={challenge.min_trading_days}
          type="days"
          unit=" days"
        />
      </CardContent>
    </Card>
  );
}
