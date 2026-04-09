import Link from 'next/link';
import { ArrowRight, Zap, Trophy, Award, TrendingUp, ChevronRight, Check, Shield, BarChart2 } from 'lucide-react';
import prisma from '@/lib/db';
import { formatCurrency, formatVolume, truncateWallet } from '@/lib/utils';
import { GetStartedButton } from '@/components/shared/GetStartedButton';
import { FeatureBento } from '@/components/landing/FeatureBento';
import { CardFlipTier } from '@/components/landing/CardFlipTier';

/* ─── Data fetching ───────────────────────────────────────────────── */
async function getStats() {
  try {
    const [activeCount, challenges, certCount] = await Promise.all([
      prisma.challenge.count({ where: { status: 'active' } }),
      prisma.challenge.findMany({ select: { totalVolume: true } }),
      prisma.certificate.count(),
    ]);
    const totalVolume = challenges.reduce((s, c) => s + Number(c.totalVolume), 0);
    return { activeCount, totalVolume, certCount };
  } catch {
    return { activeCount: 0, totalVolume: 0, certCount: 0 };
  }
}

async function getLeaderboard() {
  try {
    return await prisma.challenge.findMany({
      where: { status: { in: ['active', 'passed'] } },
      include: { tier: true },
      orderBy: { profitPct: 'desc' },
      take: 5,
    });
  } catch { return []; }
}

/* ─── Static config ───────────────────────────────────────────────── */
const TIERS = [
  {
    name: 'Starter',
    capital: '$10K',
    tagline: 'Simulated Capital · 30 Days',
    description: 'The perfect entry point. Lower drawdown tolerance gives you room to learn while keeping risk real.',
    features: ['$10,000 simulated capital', '10% profit target', '10% max drawdown', '30-day trading window', 'Full AI coach access'],
    glowColor: 'rgba(148,163,184,0.4)',
    accentColor: '#94a3b8',
  },
  {
    name: 'Pro',
    capital: '$50K',
    tagline: 'Simulated Capital · 14 Days',
    description: 'The benchmark. Most traders start here. Tight rules, bigger capital — real proof of skill.',
    features: ['$50,000 simulated capital', '10% profit target', '8% max drawdown', '14-day trading window', 'Priority AI coach access'],
    glowColor: 'rgba(6,214,196,0.4)',
    accentColor: '#06d6c4',
    popular: true,
  },
  {
    name: 'Elite',
    capital: '$100K',
    tagline: 'Simulated Capital · 14 Days',
    description: 'For serious traders. $100K in simulated capital with the strictest rules and highest certificate prestige.',
    features: ['$100,000 simulated capital', '8% profit target', '6% max drawdown', '14-day trading window', 'Elite certificate badge'],
    glowColor: 'rgba(167,139,250,0.4)',
    accentColor: '#a78bfa',
  },
];

const STATS_TICKER = [
  'Zero Trading Fees', '$100K Simulated Capital', 'Real Orderbook',
  'Live Price Oracles', 'AI Performance Coach', 'Instant Evaluation',
  'On-Chain Certificates', 'Pacifica Perpetuals DEX',
];

const PARTNERS = [
  { name: 'Pacifica DEX', icon: Zap },
  { name: 'Privy Auth', icon: Shield },
  { name: 'Claude AI', icon: BarChart2 },
  { name: 'Prisma DB', icon: TrendingUp },
  { name: 'Vercel', icon: Trophy },
];

const FAQ_ITEMS = [
  {
    q: 'What is a funded challenge?',
    a: 'A funded challenge is a prop-style trading evaluation where you trade with simulated capital on real markets. Pass the rules and earn a verifiable certificate — no real money at risk.',
  },
  {
    q: 'Is this real money?',
    a: 'No. All capital is simulated. You trade on Pacifica testnet with realistic prices and orderbook, but no actual funds are at risk. Think of it as a trading tryout.',
  },
  {
    q: 'What happens if I breach a rule?',
    a: 'If you breach the daily drawdown or total drawdown limit, your challenge is automatically marked as failed. You can start a new challenge at any time.',
  },
  {
    q: 'How does the certificate work?',
    a: 'When you hit your profit target without violating rules, a certificate is generated with your tier, final P&L, trading days, and wallet address. You can download and share it.',
  },
  {
    q: 'Do I need MetaMask or a wallet?',
    a: 'No. Sign in with email, Google, or Twitter via Privy. An embedded wallet is created automatically — no seed phrases or browser extensions needed.',
  },
];

/* ─── Page ────────────────────────────────────────────────────────── */
export default async function LandingPage() {
  const [stats, leaderboard] = await Promise.all([getStats(), getLeaderboard()]);

  return (
    <div className="min-h-screen text-foreground overflow-x-hidden" style={{ background: '#080808' }}>

      {/* ── Navbar ──────────────────────────────────────────────── */}
      <nav
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          background: 'rgba(8,8,8,0.85)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          backdropFilter: 'blur(20px)',
        }}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center">
              <Zap className="w-3.5 h-3.5 text-black" strokeWidth={3} />
            </div>
            <span className="font-display font-700 text-[15px] tracking-tight text-white">
              Pacifica Funded
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-5 text-sm text-zinc-500">
            <Link href="#features" className="hover:text-white transition-colors">Features</Link>
            <Link href="#tiers" className="hover:text-white transition-colors">Tiers</Link>
            <Link href="#faq" className="hover:text-white transition-colors">FAQ</Link>
          </div>

          <GetStartedButton variant="nav" label="Get Started" />
        </div>
      </nav>

      {/* ── Hero ────────────────────────────────────────────────── */}
      <section className="relative pt-36 pb-28 px-6">
        {/* Subtle teal glow at top */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at center top, rgba(6,214,196,0.08) 0%, transparent 70%)',
          }}
        />

        <div className="relative max-w-5xl mx-auto">
          {/* Eyebrow */}
          <div className="flex justify-center mb-8">
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs text-teal-400 font-500"
              style={{ border: '1px solid rgba(6,214,196,0.15)', background: 'rgba(6,214,196,0.04)' }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
              Track 3: Social & Gamification — Pacifica Hackathon 2026
            </div>
          </div>

          {/* Headline */}
          <h1
            className="font-display text-center leading-[1.05] tracking-[-0.03em] mb-6"
            style={{ fontSize: 'clamp(2.8rem, 8vw, 5.5rem)', fontWeight: 900 }}
          >
            <span className="text-white">NEXT-GEN ENGINE</span>
            <br />
            <span className="text-white">FOR </span>
            <span
              style={{
                background: 'linear-gradient(135deg, #06d6c4 0%, #22d3ee 50%, #818cf8 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              FUNDED TRADING
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-center text-zinc-400 text-lg max-w-2xl mx-auto mb-10 leading-relaxed font-400">
            Prove your edge with a prop-style evaluation on Pacifica perpetuals.
            Hit the profit target, earn your certificate, build your reputation.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-16">
            <GetStartedButton
              variant="primary"
              label="Launch Challenge"
              size="lg"
              className="px-8 min-w-[180px]"
            />
            <GetStartedButton
              variant="outline"
              label="View Leaderboard"
              size="lg"
              className="px-8 min-w-[180px] border-zinc-800 text-zinc-300 hover:bg-zinc-900 hover:text-white"
            />
          </div>

          {/* Stats row */}
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {[
              { value: stats.activeCount.toString(), label: 'Active challenges' },
              { value: formatVolume(stats.totalVolume), label: 'Volume traded' },
              { value: stats.certCount.toString(), label: 'Certificates issued' },
              { value: '3', label: 'Challenge tiers' },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <p className="font-mono font-700 text-2xl text-white">{value}</p>
                <p className="text-xs text-zinc-600 mt-0.5 uppercase tracking-widest">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats ticker ────────────────────────────────────────── */}
      <div
        className="overflow-hidden py-3.5"
        style={{ borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)', background: 'rgba(255,255,255,0.015)' }}
      >
        <div className="flex animate-marquee whitespace-nowrap">
          {[...STATS_TICKER, ...STATS_TICKER, ...STATS_TICKER].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-3 px-8 text-xs text-zinc-600 uppercase tracking-widest border-r border-zinc-900 last:border-0">
              <span className="w-1 h-1 rounded-full bg-teal-500/60" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ── Stats block (Velinq style) ───────────────────────────── */}
      <section className="px-6 py-24 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs text-zinc-600 uppercase tracking-widest mb-4 font-500">
              Why Pacifica Funded
            </p>
            <h2
              className="font-display text-white leading-tight tracking-tight mb-5"
              style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 900 }}
            >
              WE HELP TRADERS<br />
              PROVE THEIR EDGE.
            </h2>
            <p className="text-zinc-500 leading-relaxed text-[15px] max-w-md">
              Built on Pacifica — the fastest on-chain perpetuals exchange.
              Real markets, simulated capital, real evaluation. No shortcuts.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-5">
            {[
              { value: '$100K', label: 'Max Simulated Capital', icon: TrendingUp },
              { value: '0%', label: 'Trading Fees', icon: Zap },
              { value: '60s', label: 'Evaluation Interval', icon: Shield },
              { value: '3', label: 'Challenge Tiers', icon: Award },
            ].map(({ value, label, icon: Icon }) => (
              <div
                key={label}
                className="rounded-2xl p-5 group hover:border-zinc-700/60 transition-all duration-300"
                style={{ border: '1px solid rgba(255,255,255,0.06)', background: 'rgba(255,255,255,0.02)' }}
              >
                <Icon className="w-4 h-4 text-teal-500 mb-3" strokeWidth={1.75} />
                <p className="font-display font-700 text-2xl text-white">{value}</p>
                <p className="text-xs text-zinc-600 mt-1 uppercase tracking-wider">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Feature Bento ───────────────────────────────────────── */}
      <section id="features" className="px-6 py-16 max-w-6xl mx-auto">
        <div className="mb-12">
          <p className="text-xs text-zinc-600 uppercase tracking-widest mb-3 font-500">Platform Features</p>
          <div className="flex items-end justify-between">
            <h2
              className="font-display text-white leading-tight tracking-tight"
              style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)', fontWeight: 900 }}
            >
              CORE ELEMENTS DESIGNED<br />
              TO ENHANCE YOUR TRADING.
            </h2>
          </div>
        </div>
        <FeatureBento />
      </section>

      {/* ── Challenge Tiers ─────────────────────────────────────── */}
      <section id="tiers" className="px-6 py-24">
        <div
          className="max-w-6xl mx-auto rounded-3xl px-8 py-16"
          style={{ border: '1px solid rgba(255,255,255,0.05)', background: 'rgba(255,255,255,0.01)' }}
        >
          <div className="text-center mb-14">
            <p className="text-xs text-zinc-600 uppercase tracking-widest mb-3 font-500">Pick your challenge</p>
            <h2
              className="font-display text-white tracking-tight leading-tight"
              style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 900 }}
            >
              THREE TIERS.
              <span
                style={{
                  background: 'linear-gradient(135deg, #06d6c4, #22d3ee)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                {' '}ONE GOAL.
              </span>
            </h2>
            <p className="text-zinc-600 mt-3 text-sm max-w-md mx-auto">
              Hover over each card to see the rules. Click to start.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {TIERS.map((tier) => (
              <CardFlipTier key={tier.name} {...tier} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Leaderboard preview ─────────────────────────────────── */}
      {leaderboard.length > 0 && (
        <section className="px-6 py-16 max-w-6xl mx-auto">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-xs text-zinc-600 uppercase tracking-widest mb-2 font-500">Rankings</p>
              <h2
                className="font-display text-white tracking-tight"
                style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', fontWeight: 900 }}
              >
                LIVE LEADERBOARD
              </h2>
            </div>
            <GetStartedButton
              variant="nav"
              label="Full Rankings"
              className="bg-transparent border border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-900 shadow-none from-transparent to-transparent"
            />
          </div>

          <div
            className="rounded-2xl overflow-hidden"
            style={{ border: '1px solid rgba(255,255,255,0.06)' }}
          >
            <div
              className="grid grid-cols-[2.5rem_1fr_auto_5.5rem] gap-4 px-5 py-3 text-[10px] text-zinc-600 uppercase tracking-widest"
              style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', background: 'rgba(255,255,255,0.02)' }}
            >
              <span>#</span><span>Trader</span><span>Tier</span><span className="text-right">P&L</span>
            </div>
            {leaderboard.map((entry, i) => (
              <div
                key={entry.id}
                className={`grid grid-cols-[2.5rem_1fr_auto_5.5rem] gap-4 items-center px-5 py-4 transition-colors hover:bg-white/[0.02] ${i >= 3 ? 'opacity-20 blur-[3px] select-none pointer-events-none' : ''}`}
                style={{ borderBottom: i < leaderboard.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}
              >
                <span className={`font-mono text-sm font-700 ${i === 0 ? 'text-yellow-400' : i === 1 ? 'text-zinc-400' : i === 2 ? 'text-amber-700' : 'text-zinc-700'}`}>
                  {i + 1}
                </span>
                <span className="font-mono text-sm text-zinc-300">{truncateWallet(entry.walletAddress)}</span>
                <span
                  className="text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider font-600 w-fit"
                  style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', color: '#a1a1aa' }}
                >
                  {entry.tier.name}
                </span>
                <span className={`font-mono text-sm font-700 text-right ${Number(entry.profitPct) >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                  {Number(entry.profitPct) >= 0 ? '+' : ''}{Number(entry.profitPct).toFixed(2)}%
                </span>
              </div>
            ))}
            <div
              className="py-4 text-center"
              style={{ borderTop: '1px solid rgba(255,255,255,0.04)', background: 'rgba(255,255,255,0.01)' }}
            >
              <GetStartedButton
                variant="nav"
                label="Sign in to see full leaderboard"
                className="bg-transparent border-0 text-zinc-600 hover:text-teal-400 shadow-none from-transparent to-transparent text-sm font-400"
              />
            </div>
          </div>
        </section>
      )}

      {/* ── FAQ ─────────────────────────────────────────────────── */}
      <section id="faq" className="px-6 py-20 max-w-4xl mx-auto">
        <div className="mb-12 text-center">
          <p className="text-xs text-zinc-600 uppercase tracking-widest mb-3 font-500">Questions</p>
          <h2
            className="font-display text-white tracking-tight"
            style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)', fontWeight: 900 }}
          >
            FREQUENTLY ASKED QUESTIONS
          </h2>
        </div>

        <div className="space-y-2">
          {FAQ_ITEMS.map(({ q, a }, i) => (
            <details
              key={i}
              className="group rounded-2xl overflow-hidden"
              style={{ border: '1px solid rgba(255,255,255,0.06)', background: 'rgba(255,255,255,0.02)' }}
            >
              <summary className="flex items-center justify-between px-6 py-5 cursor-pointer list-none select-none hover:bg-white/[0.02] transition-colors">
                <span className="font-display font-600 text-[15px] text-zinc-200 pr-6">{q}</span>
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 group-open:rotate-45"
                  style={{ border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.04)' }}
                >
                  <span className="text-zinc-400 text-lg leading-none">+</span>
                </div>
              </summary>
              <div className="px-6 pb-5">
                <p className="text-sm text-zinc-500 leading-relaxed">{a}</p>
              </div>
            </details>
          ))}
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-zinc-600">
            More questions?{' '}
            <a
              href="https://pacifica.fi"
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-500 hover:text-teal-400 transition-colors"
            >
              Contact our team
            </a>
          </p>
        </div>
      </section>

      {/* ── CTA Banner ──────────────────────────────────────────── */}
      <section className="px-6 py-16">
        <div className="max-w-5xl mx-auto">
          <div
            className="relative rounded-3xl overflow-hidden px-8 py-16 text-center"
            style={{
              border: '1px solid rgba(6,214,196,0.15)',
              background: 'linear-gradient(135deg, rgba(6,214,196,0.05) 0%, rgba(8,8,8,1) 60%)',
            }}
          >
            <div
              className="absolute top-0 left-0 right-0 bottom-0 pointer-events-none"
              style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(6,214,196,0.08) 0%, transparent 60%)' }}
            />
            <div className="absolute top-0 left-0 right-0 h-px"
              style={{ background: 'linear-gradient(90deg, transparent, rgba(6,214,196,0.3), transparent)' }}
            />
            <div className="relative">
              <h2
                className="font-display text-white tracking-tight mb-4"
                style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 900 }}
              >
                NEXT-GEN ENGINE FOR<br />
                <span
                  style={{
                    background: 'linear-gradient(135deg, #06d6c4, #22d3ee)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  LIQUIDITY MASTERY
                </span>
              </h2>
              <p className="text-zinc-500 mb-8 max-w-md mx-auto text-[15px] leading-relaxed">
                Connect in seconds. No MetaMask needed. Start your first
                funded challenge today on Pacifica.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <GetStartedButton
                  variant="primary"
                  label="Launch Challenge"
                  size="lg"
                  className="px-10"
                />
                <Link
                  href="https://pacifica.fi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-zinc-500 hover:text-white transition-colors px-5 py-2.5 rounded-xl border border-zinc-800 hover:bg-zinc-900"
                >
                  Learn More <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ──────────────────────────────────────────────── */}
      <footer
        className="px-6 py-10"
        style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
      >
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center">
              <Zap className="w-3 h-3 text-black" strokeWidth={3} />
            </div>
            <span className="font-display font-700 text-sm text-white">Pacifica Funded</span>
          </div>

          <div className="flex items-center gap-6 text-xs text-zinc-600">
            <Link href="https://pacifica.fi" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-400 transition-colors">
              Pacifica DEX
            </Link>
            <span>Built for Pacifica Hackathon 2026</span>
            <span>Track 3: Social & Gamification</span>
          </div>

          <p className="text-xs text-zinc-800">Simulated capital only · Not financial advice</p>
        </div>
      </footer>
    </div>
  );
}
