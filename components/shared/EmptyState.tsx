import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
  className?: string;
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  ctaLabel,
  ctaHref,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center py-20 text-center rounded-2xl border border-white/[0.05]',
        className
      )}
      style={{
        background: 'rgba(8, 12, 26, 0.6)',
        backdropFilter: 'blur(12px)',
      }}
    >
      {Icon && (
        <div className="relative mb-6">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-950/80 to-cyan-950/60 border border-teal-800/30 flex items-center justify-center">
            <Icon className="w-7 h-7 text-teal-400" />
          </div>
          <div className="absolute inset-0 bg-teal-500/10 rounded-2xl blur-xl" />
        </div>
      )}

      <h3 className="font-display font-700 text-lg mb-2">{title}</h3>

      {description && (
        <p className="text-muted-foreground text-sm max-w-xs leading-relaxed mb-6">{description}</p>
      )}

      {ctaLabel && ctaHref && (
        <Button
          asChild
          className="bg-gradient-to-r from-teal-500 to-cyan-500 text-black font-700 hover:opacity-90 shadow-teal-sm"
        >
          <Link href={ctaHref}>
            {ctaLabel}
            <ArrowRight className="ml-1.5 w-3.5 h-3.5" />
          </Link>
        </Button>
      )}
    </div>
  );
}
