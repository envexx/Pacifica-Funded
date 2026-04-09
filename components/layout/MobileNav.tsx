'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Trophy, BarChart2, Users, Gift } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/dashboard',   label: 'Home',     icon: LayoutDashboard },
  { href: '/challenges',  label: 'Challenge', icon: Trophy },
  { href: '/trade',       label: 'Trade',     icon: BarChart2 },
  { href: '/leaderboard', label: 'Ranks',     icon: Users },
  { href: '/referral',    label: 'Refer',     icon: Gift },
];

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-50"
      style={{
        background: 'rgba(6, 8, 20, 0.95)',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
      }}
    >
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-teal-500/30 to-transparent" />

      <div className="flex items-stretch">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex-1 flex flex-col items-center gap-1 py-3 text-[10px] font-500 transition-all duration-150 relative',
                active ? 'text-teal-400' : 'text-muted-foreground'
              )}
            >
              {active && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-b-full bg-teal-400" />
              )}
              <Icon className={cn('w-5 h-5', active && 'drop-shadow-[0_0_6px_rgba(6,214,196,0.5)]')} strokeWidth={active ? 2 : 1.75} />
              <span>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
