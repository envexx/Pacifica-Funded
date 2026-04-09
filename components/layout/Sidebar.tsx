'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Trophy, BarChart2, Users,
  Gift, ChevronLeft, ChevronRight, Zap,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useUIStore } from '@/store/ui';

const navItems = [
  { href: '/dashboard',   label: 'Dashboard',   icon: LayoutDashboard, desc: 'Your challenge overview' },
  { href: '/challenges',  label: 'Challenges',  icon: Trophy,           desc: 'Start or manage challenges' },
  { href: '/trade',       label: 'Trade',       icon: BarChart2,        desc: 'Trading terminal' },
  { href: '/leaderboard', label: 'Leaderboard', icon: Users,            desc: 'Top performers' },
  { href: '/referral',    label: 'Referral',    icon: Gift,             desc: 'Earn with referrals' },
];

export function Sidebar() {
  const pathname = usePathname();
  const { sidebarOpen, toggleSidebar } = useUIStore();

  return (
    <motion.aside
      animate={{ width: sidebarOpen ? 224 : 64 }}
      transition={{ duration: 0.2, ease: 'easeInOut' }}
      className="hidden md:flex flex-col relative z-20 flex-shrink-0 overflow-hidden"
      style={{
        background: 'rgba(6, 8, 20, 0.95)',
        borderRight: '1px solid rgba(255,255,255,0.05)',
      }}
    >
      {/* Inner left accent line */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-teal-500/20 to-transparent" />

      {/* Logo */}
      <div className="flex items-center gap-2.5 px-4 h-16 flex-shrink-0 overflow-hidden"
        style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
      >
        <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center shadow-teal-sm">
          <Zap className="w-4 h-4 text-white" strokeWidth={2.5} />
        </div>
        <AnimatePresence>
          {sidebarOpen && (
            <motion.div
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.15 }}
              className="overflow-hidden"
            >
              <p className="font-display font-700 text-sm tracking-tight whitespace-nowrap">
                Pacifica <span className="text-gradient">Funded</span>
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Nav items */}
      <nav className="flex-1 px-2 py-4 space-y-0.5 overflow-hidden">
        {navItems.map(({ href, label, icon: Icon, desc }) => {
          const active = pathname.startsWith(href);

          return (
            <Link
              key={href}
              href={href}
              title={!sidebarOpen ? label : undefined}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-150 group relative overflow-hidden',
                active
                  ? 'bg-teal-500/10 text-teal-400'
                  : 'text-muted-foreground hover:text-foreground hover:bg-white/[0.04]'
              )}
            >
              {/* Active indicator */}
              {active && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-r-full bg-teal-400" />
              )}

              <div className={cn(
                'flex-shrink-0 w-5 h-5 flex items-center justify-center transition-colors',
                active ? 'text-teal-400' : 'text-muted-foreground group-hover:text-foreground'
              )}>
                <Icon className="w-4.5 h-4.5" strokeWidth={active ? 2 : 1.75} />
              </div>

              <AnimatePresence>
                {sidebarOpen && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.1 }}
                    className="overflow-hidden flex-1 min-w-0"
                  >
                    <p className="font-500 whitespace-nowrap text-[13px] leading-tight">{label}</p>
                    <p className="text-2xs text-muted-foreground/60 whitespace-nowrap mt-0.5 truncate">{desc}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </Link>
          );
        })}
      </nav>

      {/* Version tag */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="px-4 py-3 overflow-hidden"
            style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
          >
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
              <span className="text-2xs text-muted-foreground/50 font-mono">testnet · v0.1.0</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle button */}
      <button
        onClick={toggleSidebar}
        className="absolute -right-3 top-[72px] w-6 h-6 rounded-full flex items-center justify-center transition-all hover:scale-110 z-30"
        style={{
          background: 'rgba(10,14,30,0.95)',
          border: '1px solid rgba(6,214,196,0.2)',
          boxShadow: '0 0 8px rgba(6,214,196,0.1)',
        }}
      >
        {sidebarOpen ? (
          <ChevronLeft className="w-3 h-3 text-teal-400" />
        ) : (
          <ChevronRight className="w-3 h-3 text-teal-400" />
        )}
      </button>
    </motion.aside>
  );
}
