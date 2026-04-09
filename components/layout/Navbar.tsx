'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LogOut, User, Gift, ChevronDown } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { WalletAddress } from '@/components/shared/WalletAddress';
import { useAuth } from '@/hooks/useAuth';

const PAGE_TITLES: Record<string, { title: string; desc: string }> = {
  '/dashboard':   { title: 'Dashboard',   desc: 'Challenge overview & metrics' },
  '/challenges':  { title: 'Challenges',  desc: 'Browse & start funded challenges' },
  '/trade':       { title: 'Trade',       desc: 'Live trading terminal' },
  '/leaderboard': { title: 'Leaderboard', desc: 'Global rankings' },
  '/referral':    { title: 'Referral',    desc: 'Invite traders, earn rewards' },
};

export function Navbar() {
  const { walletAddress, logout } = useAuth();
  const pathname = usePathname();

  const page = Object.entries(PAGE_TITLES).find(([key]) => pathname.startsWith(key));
  const pageInfo = page?.[1] ?? { title: 'Pacifica Funded', desc: '' };

  const initials = walletAddress
    ? walletAddress.slice(2, 4).toUpperCase()
    : '??';

  return (
    <header
      className="h-14 flex items-center px-5 gap-4 flex-shrink-0"
      style={{
        background: 'rgba(6, 8, 20, 0.85)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
      }}
    >
      {/* Page title */}
      <div className="flex-1 min-w-0">
        <h1 className="font-display font-700 text-sm leading-tight truncate">{pageInfo.title}</h1>
        {pageInfo.desc && (
          <p className="text-2xs text-muted-foreground/60 mt-0.5 hidden sm:block">{pageInfo.desc}</p>
        )}
      </div>

      {/* Live indicator */}
      <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-teal-950/60 border border-teal-800/30 text-xs text-teal-400">
        <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
        Testnet
      </div>

      {/* Profile dropdown */}
      {walletAddress && (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl hover:bg-white/[0.04] transition-colors group">
              <Avatar className="w-7 h-7">
                <AvatarFallback
                  className="text-xs font-700"
                  style={{
                    background: 'linear-gradient(135deg, rgba(6,214,196,0.3), rgba(6,180,212,0.2))',
                    color: '#06d6c4',
                    fontSize: '10px',
                  }}
                >
                  {initials}
                </AvatarFallback>
              </Avatar>
              <WalletAddress
                address={walletAddress}
                className="hidden sm:block text-xs text-muted-foreground group-hover:text-foreground transition-colors"
              />
              <ChevronDown className="w-3 h-3 text-muted-foreground hidden sm:block" />
            </button>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="end"
            className="w-48 rounded-xl border border-white/[0.08] bg-card/95 backdrop-blur-xl shadow-card p-1"
          >
            <div className="px-2 py-1.5 mb-1">
              <p className="text-xs font-600 text-foreground">My Account</p>
              <WalletAddress address={walletAddress} className="text-2xs text-muted-foreground mt-0.5" />
            </div>

            <DropdownMenuSeparator className="bg-white/[0.06] my-1" />

            <DropdownMenuItem asChild className="rounded-lg text-sm cursor-pointer hover:bg-white/[0.04]">
              <Link href={`/profile/${walletAddress}`} className="flex items-center gap-2">
                <User className="w-3.5 h-3.5" />
                My Profile
              </Link>
            </DropdownMenuItem>

            <DropdownMenuItem asChild className="rounded-lg text-sm cursor-pointer hover:bg-white/[0.04]">
              <Link href="/referral" className="flex items-center gap-2">
                <Gift className="w-3.5 h-3.5" />
                Referral Program
              </Link>
            </DropdownMenuItem>

            <DropdownMenuSeparator className="bg-white/[0.06] my-1" />

            <DropdownMenuItem
              className="rounded-lg text-sm cursor-pointer text-red-400 hover:bg-red-950/30 hover:text-red-300"
              onClick={logout}
            >
              <LogOut className="w-3.5 h-3.5 mr-2" />
              Sign Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </header>
  );
}
