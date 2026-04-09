'use client';

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ReferenceLine,
  CartesianGrid,
} from 'recharts';
import { format } from 'date-fns';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency } from '@/lib/utils';
import { Challenge } from '@/types';

interface EquityChartProps {
  challenge: Challenge;
  snapshots: Array<{
    snapshot_date: string;
    closing_equity: number | null;
    opening_equity: number;
  }>;
}

export function EquityChart({ challenge, snapshots }: EquityChartProps) {
  const capital = challenge.simulated_capital;
  const targetEquity = capital * (1 + challenge.profit_target_pct / 100);
  const dangerEquity = capital * (1 - challenge.max_total_drawdown_pct / 100);

  const data = snapshots.map((s) => ({
    date: format(new Date(s.snapshot_date), 'Apr d'),
    equity: s.closing_equity ?? s.opening_equity,
  }));

  if (data.length === 0) {
    data.push({ date: 'Start', equity: capital });
  }

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          Equity Curve
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={data} margin={{ top: 8, right: 16, bottom: 8, left: 16 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis
              dataKey="date"
              tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tickFormatter={(v) => formatCurrency(v, true)}
              tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              width={70}
            />
            <Tooltip
              contentStyle={{
                background: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
              }}
              formatter={(v: number) => [formatCurrency(v), 'Equity']}
            />
            <ReferenceLine
              y={targetEquity}
              stroke="#22c55e"
              strokeDasharray="6 3"
              label={{ value: 'Target', fill: '#22c55e', fontSize: 11 }}
            />
            <ReferenceLine
              y={dangerEquity}
              stroke="#ef4444"
              strokeDasharray="6 3"
              label={{ value: 'Danger', fill: '#ef4444', fontSize: 11 }}
            />
            <Line
              type="monotone"
              dataKey="equity"
              stroke="#06b6d4"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
