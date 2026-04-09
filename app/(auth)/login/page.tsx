'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, Shield, TrendingUp, Award, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import Link from 'next/link';

const FEATURES = [
  { icon: TrendingUp, title: 'Real On-Chain Trading', desc: 'Trade perpetuals on Pacifica DEX with real orderbook and live prices' },
  { icon: Shield, title: 'Clear Rules & Limits', desc: 'Defined profit targets, drawdown limits, and evaluation windows' },
  { icon: Award, title: 'Earn a Certificate', desc: 'Verifiable proof-of-skill certificate for every passed challenge' },
];

export default function LoginPage() {
  const { ready, authenticated, login } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (ready && authenticated) router.replace('/dashboard');
  }, [ready, authenticated, router]);

  return (
    <div className="min-h-screen bg-background flex relative overflow-hidden">

      {/* ─── Background Effects ─────────────────────────────────── */}
      <div className="absolute inset-0 hero-mesh pointer-events-none" />
      <div className="absolute inset-0 dot-grid opacity-30 pointer-events-none" />
      <div className="absolute top-0 left-1/3 w-96 h-96 rounded-full bg-teal-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-cyan-500/5 blur-3xl pointer-events-none" />

      {/* ─── Left Panel (info) — Desktop only ───────────────────── */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 p-12 relative">
        <Link href="/" className="flex items-center gap-2.5 group w-fit">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center shadow-teal-sm">
            <Zap className="w-4 h-4 text-white" strokeWidth={2.5} />
          </div>
          <span className="font-display font-700 text-base tracking-tight">
            Pacifica <span className="text-gradient">Funded</span>
          </span>
        </Link>

        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-teal-500/20 bg-teal-500/5 text-xs text-teal-400 font-medium mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
            Pacifica Hackathon 2026
          </div>
          <h1 className="font-display text-4xl font-700 leading-tight mb-4">
            Your Funded Trading
            <br />
            <span className="text-gradient">Challenge Awaits</span>
          </h1>
          <p className="text-muted-foreground leading-relaxed mb-10 max-w-md">
            Sign in to start a prop-style funded challenge on Pacifica — the fastest
            on-chain perpetuals exchange. Prove your edge, earn your certificate.
          </p>

          <div className="space-y-4">
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-start gap-4">
                <div className="w-9 h-9 rounded-xl bg-teal-950/60 border border-teal-800/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Icon className="w-4 h-4 text-teal-400" />
                </div>
                <div>
                  <p className="font-600 text-sm mb-0.5">{title}</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="text-xs text-muted-foreground/50">
          Simulated capital only · Not financial advice · Testnet environment
        </p>
      </div>

      {/* ─── Right Panel (auth form) ─────────────────────────────── */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-sm">

          {/* Mobile logo */}
          <Link href="/" className="flex items-center gap-2.5 justify-center mb-8 lg:hidden">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center shadow-teal-sm">
              <Zap className="w-4 h-4 text-white" strokeWidth={2.5} />
            </div>
            <span className="font-display font-700 text-base tracking-tight">
              Pacifica <span className="text-gradient">Funded</span>
            </span>
          </Link>

          {/* Card */}
          <div className="rounded-2xl border border-white/[0.08] bg-card/80 backdrop-blur-xl p-8 shadow-card">
            {/* Icon */}
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-500/20 to-cyan-500/10 border border-teal-500/20 flex items-center justify-center">
                  <Zap className="w-7 h-7 text-teal-400" strokeWidth={2} />
                </div>
                <div className="absolute inset-0 bg-teal-500/10 rounded-2xl blur-xl" />
              </div>
            </div>

            <div className="text-center mb-8">
              <h2 className="font-display text-2xl font-700 mb-2">Get Started</h2>
              <p className="text-sm text-muted-foreground">
                Connect with email, Google, Twitter, or your existing wallet
              </p>
            </div>

            {/* Single CTA button — triggers Privy directly */}
            <Button
              onClick={login}
              disabled={!ready}
              size="lg"
              className="w-full bg-gradient-to-r from-teal-500 to-cyan-500 text-black font-700 hover:opacity-90 shadow-teal-sm hover:shadow-teal-md transition-all duration-200 group"
            >
              {ready ? (
                <>
                  Connect to Trade
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </>
              ) : (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                  Loading...
                </span>
              )}
            </Button>

            <p className="mt-5 text-center text-xs text-muted-foreground/60 leading-relaxed">
              By connecting, you agree to trade with simulated capital on
              Pacifica testnet. No real funds involved.
            </p>
          </div>

          {/* Back link */}
          <p className="text-center mt-5 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground transition-colors">
              ← Back to home
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
