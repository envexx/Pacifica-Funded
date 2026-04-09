'use client';

/**
 * Adapted from KokonutUI BentoGrid by @dorianbaffier
 * Customized for Pacifica Funded features
 */

import {
  ArrowUpRight, CheckCircle2, Zap, Shield, BarChart2,
  TrendingUp, Award, Clock, Target, Brain,
} from 'lucide-react';
import {
  motion,
  useMotionValue,
  useTransform,
  type Variants,
} from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

/* ─── Animation variants ──────────────────────────────────────────── */
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
};
const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

/* ─── Feature: Spotlight list ─────────────────────────────────────── */
const SpotlightFeature = ({ items }: { items: string[] }) => (
  <ul className="mt-3 space-y-2">
    {items.map((item, i) => (
      <motion.li
        key={item}
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.08 * i }}
        className="flex items-center gap-2.5"
      >
        <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-teal-400" />
        <span className="text-sm text-zinc-300">{item}</span>
      </motion.li>
    ))}
  </ul>
);

/* ─── Feature: Typing code ────────────────────────────────────────── */
const TypingCodeFeature = ({ text }: { text: string }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const termRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setDisplayedText('');
    setCurrentIndex(0);
  }, []);

  useEffect(() => {
    if (currentIndex < text.length) {
      const t = setTimeout(() => {
        setDisplayedText((p) => p + text[currentIndex]);
        setCurrentIndex((p) => p + 1);
        if (termRef.current) termRef.current.scrollTop = termRef.current.scrollHeight;
      }, Math.random() * 25 + 8);
      return () => clearTimeout(t);
    }
  }, [currentIndex, text]);

  return (
    <div className="mt-3">
      <div className="flex items-center gap-1.5 mb-2">
        <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
        <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
        <span className="text-zinc-500 text-xs ml-2">ai-coach.ts</span>
      </div>
      <div
        ref={termRef}
        className="h-[136px] overflow-y-auto rounded-xl bg-black/60 border border-zinc-800 p-3 font-mono text-xs text-teal-300"
      >
        <pre className="whitespace-pre-wrap">
          {displayedText}
          <span className="animate-pulse text-teal-400">█</span>
        </pre>
      </div>
    </div>
  );
};

/* ─── Feature: Metrics bars ───────────────────────────────────────── */
const MetricsFeature = ({
  metrics,
}: {
  metrics: Array<{ label: string; value: number; suffix?: string; color: string; icon: React.ElementType }>;
}) => (
  <div className="mt-3 space-y-3">
    {metrics.map((m, i) => (
      <motion.div
        key={m.label}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 * i }}
        className="space-y-1.5"
      >
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-1.5 text-zinc-400">
            <m.icon className="h-3.5 w-3.5" />
            {m.label}
          </div>
          <span className="font-600 text-zinc-200">{m.value}{m.suffix}</span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-zinc-800 overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{ background: m.color }}
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(100, m.value)}%` }}
            transition={{ duration: 1.2, ease: 'easeOut', delay: 0.1 * i }}
          />
        </div>
      </motion.div>
    ))}
  </div>
);

/* ─── Feature: Timeline ───────────────────────────────────────────── */
const TimelineFeature = ({ items }: { items: Array<{ label: string; desc: string; color: string }> }) => (
  <div className="mt-3 relative">
    <div className="absolute left-[9px] top-0 bottom-0 w-px bg-zinc-800" />
    {items.map((item, i) => (
      <motion.div
        key={item.label}
        initial={{ opacity: 0, x: -8 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.12 * i }}
        className="relative flex gap-3 mb-3 last:mb-0"
      >
        <div
          className="z-10 mt-0.5 h-5 w-5 flex-shrink-0 rounded-full border-2 bg-zinc-900"
          style={{ borderColor: item.color }}
        />
        <div>
          <p className="text-xs font-600 text-zinc-100">{item.label}</p>
          <p className="text-xs text-zinc-500 mt-0.5">{item.desc}</p>
        </div>
      </motion.div>
    ))}
  </div>
);

/* ─── Feature: Counter ────────────────────────────────────────────── */
const CounterFeature = ({ end, suffix, label }: { end: number; suffix: string; label: string }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 2000;
    const fps = 60;
    const total = Math.round(duration / (1000 / fps));
    let frame = 0;
    const timer = setInterval(() => {
      frame++;
      const progress = frame / total;
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.min(Math.round(end * eased), end));
      if (frame >= total) clearInterval(timer);
    }, 1000 / fps);
    return () => clearInterval(timer);
  }, [end]);

  return (
    <div className="mt-4">
      <div className="flex items-baseline gap-1">
        <span className="font-display font-700 text-5xl text-white">{count.toLocaleString()}</span>
        <span className="font-display font-700 text-3xl text-teal-400">{suffix}</span>
      </div>
      <p className="text-xs text-zinc-500 mt-1 uppercase tracking-widest">{label}</p>
    </div>
  );
};

/* ─── Bento items data ────────────────────────────────────────────── */
const BENTO_ITEMS = [
  {
    id: 'trading',
    title: 'Trade on Real Markets',
    description: 'Full access to Pacifica perpetuals — real orderbook, live prices, zero fees.',
    feature: 'spotlight' as const,
    spotlightItems: [
      'Real-time perpetuals orderbook',
      'Up to $100K simulated capital',
      'BTC, ETH, SOL and more markets',
      'Zero trading fees on testnet',
      'AI coach analyzes every trade',
    ],
    col: 'md:col-span-1',
  },
  {
    id: 'ai',
    title: 'AI Performance Coach',
    description: 'Claude AI analyses your trades and gives actionable risk management advice.',
    feature: 'typing' as const,
    typingText: `// Analyzing your performance...\nconst analysis = await coach.analyze({\n  trades: recentTrades,\n  challenge: activeChallenge,\n  risk: {\n    daily: 3.2,  // ⚠️ approaching limit\n    total: 4.8\n  }\n});\n\n// Coach response:\n// "You're over-leveraging BTC longs.\n// Reduce position size by 40%.\n// Current daily DD: 3.2% / 8% limit."`,
    col: 'md:col-span-2',
  },
  {
    id: 'metrics',
    title: 'Risk Metrics in Real-Time',
    description: 'Track every rule automatically. Evaluations run every 60 seconds.',
    feature: 'metrics' as const,
    metrics: [
      { label: 'Profit Progress', value: 73, suffix: '%', color: '#22c55e', icon: TrendingUp },
      { label: 'Daily Drawdown Used', value: 38, suffix: '%', color: '#06d6c4', icon: Shield },
      { label: 'Total Drawdown Used', value: 52, suffix: '%', color: '#f59e0b', icon: BarChart2 },
    ],
    col: 'md:col-span-1',
  },
  {
    id: 'timeline',
    title: 'Evaluation Process',
    description: 'Automated evaluation engine checks your progress continuously.',
    feature: 'timeline' as const,
    timelineItems: [
      { label: 'Challenge Start', desc: 'Timer begins, capital allocated', color: '#06d6c4' },
      { label: 'Live Monitoring', desc: 'P&L tracked every 60 seconds', color: '#38bdf8' },
      { label: 'Rule Checks', desc: 'Daily & total drawdown verified', color: '#818cf8' },
      { label: 'Target Reached', desc: 'Certificate auto-generated', color: '#22c55e' },
    ],
    col: 'md:col-span-1',
  },
  {
    id: 'counter',
    title: 'Growing Community',
    description: 'Traders completing challenges and earning certificates every day.',
    feature: 'counter' as const,
    counter: { end: 247, suffix: '+', label: 'Certificates Issued' },
    col: 'md:col-span-1',
  },
];

/* ─── BentoCard wrapper ───────────────────────────────────────────── */
function BentoCard({ item }: { item: typeof BENTO_ITEMS[0] }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [2, -2]);
  const rotateY = useTransform(x, [-100, 100], [-2, 2]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(((e.clientX - rect.left) / rect.width - 0.5) * 100);
    y.set(((e.clientY - rect.top) / rect.height - 0.5) * 100);
  };
  const handleMouseLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      className={cn('h-full', item.col)}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      variants={fadeInUp}
      whileHover={{ y: -4 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="group relative flex h-full flex-col gap-3 rounded-2xl border border-zinc-800/60 bg-gradient-to-b from-zinc-900/80 to-zinc-950 p-6 overflow-hidden
          hover:border-zinc-700/60 hover:shadow-[0_8px_30px_rgba(0,0,0,0.4)] transition-all duration-300"
        style={{ transform: 'translateZ(0)' }}
      >
        {/* Subtle shine */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none rounded-2xl" />

        {/* Top accent line on hover */}
        <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-teal-500/0 to-transparent group-hover:via-teal-500/40 transition-all duration-500" />

        <div className="relative z-10 flex flex-col h-full gap-2" style={{ transform: 'translateZ(16px)' }}>
          <div className="flex items-start justify-between">
            <h3 className="font-display font-700 text-lg text-white tracking-tight leading-snug">
              {item.title}
            </h3>
            <ArrowUpRight className="h-4 w-4 text-zinc-600 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 mt-0.5" />
          </div>

          <p className="text-sm text-zinc-500 leading-relaxed">{item.description}</p>

          {item.feature === 'spotlight' && item.spotlightItems && (
            <SpotlightFeature items={item.spotlightItems} />
          )}
          {item.feature === 'typing' && item.typingText && (
            <TypingCodeFeature text={item.typingText} />
          )}
          {item.feature === 'metrics' && item.metrics && (
            <MetricsFeature metrics={item.metrics} />
          )}
          {item.feature === 'timeline' && item.timelineItems && (
            <TimelineFeature items={item.timelineItems} />
          )}
          {item.feature === 'counter' && item.counter && (
            <CounterFeature end={item.counter.end} suffix={item.counter.suffix} label={item.counter.label} />
          )}
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Main export ─────────────────────────────────────────────────── */
export function FeatureBento() {
  return (
    <motion.div
      className="grid gap-4"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      variants={staggerContainer}
    >
      {/* Row 1: trading (1 col) + ai (2 col) */}
      <div className="grid gap-4 md:grid-cols-3">
        <BentoCard item={BENTO_ITEMS[0]} />
        <motion.div className="md:col-span-2" variants={fadeInUp}>
          <BentoCard item={{ ...BENTO_ITEMS[1], col: 'h-full' }} />
        </motion.div>
      </div>

      {/* Row 2: metrics + timeline + counter */}
      <div className="grid gap-4 md:grid-cols-3">
        <BentoCard item={BENTO_ITEMS[2]} />
        <BentoCard item={BENTO_ITEMS[3]} />
        <BentoCard item={BENTO_ITEMS[4]} />
      </div>
    </motion.div>
  );
}
