import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string | number;
  sub?: string;
  color?: 'default' | 'green' | 'red' | 'amber';
  icon?: LucideIcon;
  trend?: 'up' | 'down' | null;
}

const colorMap = {
  default: 'text-foreground',
  green:   'text-bull',
  red:     'text-bear',
  amber:   'text-warn',
};

const glowMap = {
  default: '',
  green:   'shadow-[0_0_16px_rgba(34,197,94,0.08)]',
  red:     'shadow-[0_0_16px_rgba(239,68,68,0.08)]',
  amber:   'shadow-[0_0_16px_rgba(245,158,11,0.08)]',
};

const borderMap = {
  default: 'border-white/[0.05]',
  green:   'border-green-900/30',
  red:     'border-red-900/30',
  amber:   'border-amber-900/30',
};

export function StatCard({ label, value, sub, color = 'default', icon: Icon }: StatCardProps) {
  return (
    <div
      className={cn(
        'relative rounded-2xl border p-4 overflow-hidden transition-all duration-200 hover:-translate-y-0.5',
        borderMap[color],
        glowMap[color],
      )}
      style={{
        background: 'rgba(8, 12, 26, 0.8)',
        backdropFilter: 'blur(12px)',
      }}
    >
      {/* Shine */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.025] to-transparent pointer-events-none" />

      <div className="relative">
        <div className="flex items-center justify-between mb-2">
          <p className="text-2xs font-600 text-muted-foreground/70 uppercase tracking-widest">
            {label}
          </p>
          {Icon && (
            <div className={cn(
              'w-7 h-7 rounded-lg flex items-center justify-center border',
              color === 'green' ? 'bg-green-950/60 border-green-800/30' :
              color === 'red'   ? 'bg-red-950/60 border-red-800/30' :
              color === 'amber' ? 'bg-amber-950/60 border-amber-800/30' :
              'bg-white/[0.04] border-white/[0.07]'
            )}>
              <Icon className={cn('w-3.5 h-3.5', colorMap[color])} />
            </div>
          )}
        </div>

        <p className={cn('font-mono font-700 text-2xl leading-tight', colorMap[color])}>
          {value}
        </p>

        {sub && (
          <p className="text-2xs text-muted-foreground/60 mt-1.5 font-500">{sub}</p>
        )}
      </div>
    </div>
  );
}
