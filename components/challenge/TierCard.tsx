'use client';

import { motion } from 'framer-motion';
import { Star, TrendingUp, TrendingDown, Clock, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn, formatCurrency } from '@/lib/utils';
import { ChallengeTier } from '@/types';

interface TierCardProps {
  tier: ChallengeTier;
  isPopular?: boolean;
  isDisabled?: boolean;
  onSelect: (tierId: string) => void;
}

export function TierCard({ tier, isPopular, isDisabled, onSelect }: TierCardProps) {
  return (
    <motion.div
      whileHover={isDisabled ? {} : { scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={cn(
        'relative rounded-xl border bg-card overflow-hidden',
        isPopular ? 'border-primary shadow-lg shadow-primary/10' : 'border-border',
        isDisabled && 'opacity-50 cursor-not-allowed'
      )}
    >
      {/* Color accent bar */}
      <div
        className="h-1.5 w-full"
        style={{ backgroundColor: tier.color }}
      />

      {isPopular && (
        <div className="absolute top-4 right-4">
          <Badge className="bg-primary text-primary-foreground gap-1">
            <Star className="w-3 h-3 fill-current" />
            Most Popular
          </Badge>
        </div>
      )}

      <div className="p-6">
        {/* Header */}
        <div className="mb-4">
          <h3 className="text-lg font-bold">{tier.name}</h3>
          <p className="text-4xl font-mono font-bold mt-1">
            {formatCurrency(tier.simulated_capital, true)}
          </p>
          <p className="text-xs text-muted-foreground mt-1">Simulated Capital</p>
        </div>

        {/* Key metrics */}
        <div className="space-y-2 mb-6">
          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-1.5 text-muted-foreground">
              <TrendingUp className="w-4 h-4" />
              Profit Target
            </span>
            <Badge variant="outline" className="text-bull border-bull/30 bg-bull/5 font-mono">
              +{tier.profit_target_pct}%
            </Badge>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-1.5 text-muted-foreground">
              <TrendingDown className="w-4 h-4" />
              Max Drawdown
            </span>
            <Badge variant="outline" className="text-bear border-bear/30 bg-bear/5 font-mono">
              {tier.max_total_drawdown_pct}%
            </Badge>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-1.5 text-muted-foreground">
              <TrendingDown className="w-4 h-4" />
              Daily Drawdown Limit
            </span>
            <Badge variant="outline" className="text-warn border-warn/30 bg-warn/5 font-mono">
              {tier.max_daily_drawdown_pct}%
            </Badge>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-1.5 text-muted-foreground">
              <Clock className="w-4 h-4" />
              Min Trading Days
            </span>
            <span className="font-mono font-medium">{tier.min_trading_days} days</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-1.5 text-muted-foreground">
              <Calendar className="w-4 h-4" />
              Duration
            </span>
            <span className="font-mono font-medium">{tier.duration_days} days</span>
          </div>
        </div>

        {tier.description && (
          <p className="text-xs text-muted-foreground mb-4">{tier.description}</p>
        )}

        <Button
          className="w-full"
          disabled={isDisabled}
          onClick={() => !isDisabled && onSelect(tier.id)}
          style={isPopular ? {} : { backgroundColor: tier.color }}
        >
          Start {tier.name} Challenge
        </Button>
      </div>
    </motion.div>
  );
}
