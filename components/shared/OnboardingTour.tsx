'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Zap, Trophy, BarChart2, Award, Shield, TrendingUp,
  Check, ArrowRight, X, ChevronLeft, ChevronRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const STEPS = [
  {
    id: 'welcome',
    icon: Zap,
    iconBg: 'from-teal-400 to-cyan-500',
    title: 'Welcome to Pacifica Funded',
    subtitle: 'Your funded trading journey starts here',
    description: [
      'Pacifica Funded is a prop-style trading challenge platform built on Pacifica DEX — the fastest on-chain perpetuals exchange.',
      'Complete this quick tour to understand how everything works. It takes less than 2 minutes.',
    ],
    highlight: null,
  },
  {
    id: 'challenge',
    icon: Trophy,
    iconBg: 'from-amber-400 to-orange-500',
    title: 'What is a Funded Challenge?',
    subtitle: 'Prove your trading edge with simulated capital',
    description: [
      'You trade with simulated capital (up to $100K) on real Pacifica perpetuals markets.',
      'Hit your profit target without breaching drawdown rules — earn your certificate.',
    ],
    highlight: {
      items: [
        { icon: TrendingUp, text: 'Trade real markets, simulated capital', color: 'text-teal-400' },
        { icon: Shield, text: 'Clear risk rules — daily & total drawdown', color: 'text-blue-400' },
        { icon: Award, text: 'Pass → earn verifiable certificate', color: 'text-violet-400' },
      ],
    },
  },
  {
    id: 'tiers',
    icon: BarChart2,
    iconBg: 'from-blue-400 to-indigo-500',
    title: 'Choose Your Challenge Tier',
    subtitle: 'Three levels, each with different capital and rules',
    description: [
      'Start with Starter ($10K, 30 days) to learn the ropes, or go straight to Elite ($100K, 14 days) for maximum impact.',
    ],
    tiers: [
      { name: 'Starter', capital: '$10K', profit: '10%', drawdown: '10%', days: 30, color: 'border-slate-700 bg-slate-900/40' },
      { name: 'Pro',     capital: '$50K', profit: '10%', drawdown: '8%',  days: 14, color: 'border-teal-700/50 bg-teal-950/40', popular: true },
      { name: 'Elite',   capital: '$100K', profit: '8%', drawdown: '6%', days: 14, color: 'border-violet-700/40 bg-violet-950/40' },
    ],
  },
  {
    id: 'rules',
    icon: Shield,
    iconBg: 'from-red-400 to-rose-500',
    title: 'Key Trading Rules',
    subtitle: 'Know these before you place your first trade',
    description: ['Violating any rule ends the challenge. Here\'s what matters most:'],
    rules: {
      dos: [
        'Stay within daily drawdown limit at all times',
        'Keep total drawdown below the max threshold',
        'Meet the minimum trading day requirement',
        'Hit your profit target before the deadline',
      ],
      donts: [
        'Never breach daily drawdown — instant fail',
        'Avoid over-leveraging a single position',
        'Don\'t forget: every order needs builder code FUNDEDPAC',
      ],
    },
  },
  {
    id: 'certificate',
    icon: Award,
    iconBg: 'from-violet-400 to-purple-600',
    title: 'Earn Your Certificate',
    subtitle: 'Your achievement, permanently on-chain',
    description: [
      'When you pass — you\'ll receive a verifiable trading certificate showing your tier, profit percentage, and trading days.',
      'Share it on social media, add it to your portfolio, or use it to prove your skill to anyone.',
    ],
    highlight: {
      items: [
        { icon: Award, text: 'Downloadable certificate card', color: 'text-violet-400' },
        { icon: TrendingUp, text: 'Shows your exact P&L & trading stats', color: 'text-teal-400' },
        { icon: Check, text: 'Shareable proof of trading skill', color: 'text-green-400' },
      ],
    },
  },
];

const STORAGE_KEY = 'pacifica_onboarding_complete';

export function OnboardingTour() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const done = localStorage.getItem(STORAGE_KEY);
    if (!done) {
      // Short delay to let the app render first
      const t = setTimeout(() => setOpen(true), 800);
      return () => clearTimeout(t);
    }
  }, []);

  const dismiss = () => {
    localStorage.setItem(STORAGE_KEY, '1');
    setOpen(false);
  };

  const next = () => {
    if (step < STEPS.length - 1) setStep(step + 1);
    else dismiss();
  };

  const prev = () => {
    if (step > 0) setStep(step - 1);
  };

  if (!mounted) return null;

  const current = STEPS[step];
  const Icon = current.icon;
  const isLast = step === STEPS.length - 1;

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] onboarding-backdrop"
            onClick={dismiss}
          />

          {/* Modal */}
          <motion.div
            key={step}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed inset-0 z-[101] flex items-center justify-center p-4 pointer-events-none"
          >
            <div
              className="w-full max-w-md rounded-2xl border border-white/[0.08] overflow-hidden pointer-events-auto"
              style={{
                background: 'rgba(8, 12, 28, 0.97)',
                boxShadow: '0 0 60px rgba(6,214,196,0.08), 0 40px 80px rgba(0,0,0,0.6)',
              }}
            >
              {/* Top accent */}
              <div className="h-0.5 bg-gradient-to-r from-teal-500/60 via-cyan-400 to-teal-500/60" />

              <div className="p-7">
                {/* Header row */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-3.5">
                    <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${current.iconBg} flex items-center justify-center shadow-teal-sm`}>
                      <Icon className="w-5 h-5 text-white" strokeWidth={2} />
                    </div>
                    <div>
                      <p className="font-display font-700 text-base leading-tight">{current.title}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{current.subtitle}</p>
                    </div>
                  </div>
                  <button
                    onClick={dismiss}
                    className="w-7 h-7 rounded-lg bg-white/5 border border-white/[0.07] flex items-center justify-center hover:bg-white/10 transition-colors flex-shrink-0"
                  >
                    <X className="w-3.5 h-3.5 text-muted-foreground" />
                  </button>
                </div>

                {/* Content */}
                <div className="space-y-3 mb-6">
                  {current.description.map((d, i) => (
                    <p key={i} className="text-sm text-muted-foreground leading-relaxed">{d}</p>
                  ))}
                </div>

                {/* Highlights */}
                {current.highlight && (
                  <div className="space-y-2 mb-6">
                    {current.highlight.items.map(({ icon: HIcon, text, color }) => (
                      <div key={text} className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05]">
                        <HIcon className={`w-4 h-4 ${color} flex-shrink-0`} />
                        <span className="text-sm text-foreground/80">{text}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Tiers mini */}
                {current.tiers && (
                  <div className="grid grid-cols-3 gap-2 mb-6">
                    {current.tiers.map((t) => (
                      <div key={t.name} className={`rounded-xl border p-3 ${t.color} relative`}>
                        {t.popular && (
                          <div className="absolute -top-2 left-1/2 -translate-x-1/2 text-[9px] px-1.5 py-0.5 rounded-full bg-gradient-to-r from-teal-500 to-cyan-500 text-black font-700 whitespace-nowrap">
                            Popular
                          </div>
                        )}
                        <p className="font-display font-700 text-sm">{t.name}</p>
                        <p className="font-mono text-xs text-teal-400 font-600">{t.capital}</p>
                        <div className="mt-1.5 space-y-0.5">
                          <p className="text-2xs text-muted-foreground">Target: <span className="text-bull">{t.profit}</span></p>
                          <p className="text-2xs text-muted-foreground">DD: <span className="text-bear">{t.drawdown}</span></p>
                          <p className="text-2xs text-muted-foreground">{t.days}d</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Rules */}
                {current.rules && (
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    <div className="space-y-1.5">
                      <p className="text-xs text-green-400 font-600 mb-2 flex items-center gap-1">
                        <Check className="w-3 h-3" /> Do
                      </p>
                      {current.rules.dos.map((r) => (
                        <p key={r} className="text-xs text-muted-foreground leading-snug flex items-start gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-green-500/60 mt-1 flex-shrink-0" />
                          {r}
                        </p>
                      ))}
                    </div>
                    <div className="space-y-1.5">
                      <p className="text-xs text-red-400 font-600 mb-2 flex items-center gap-1">
                        <X className="w-3 h-3" /> Avoid
                      </p>
                      {current.rules.donts.map((r) => (
                        <p key={r} className="text-xs text-muted-foreground leading-snug flex items-start gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-500/60 mt-1 flex-shrink-0" />
                          {r}
                        </p>
                      ))}
                    </div>
                  </div>
                )}

                {/* Progress dots */}
                <div className="flex items-center justify-center gap-1.5 mb-6">
                  {STEPS.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setStep(i)}
                      className={`rounded-full transition-all duration-200 ${
                        i === step
                          ? 'w-5 h-1.5 bg-teal-400'
                          : i < step
                          ? 'w-1.5 h-1.5 bg-teal-600/60'
                          : 'w-1.5 h-1.5 bg-white/10'
                      }`}
                    />
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex items-center gap-2">
                  {step > 0 && (
                    <Button
                      variant="outline"
                      onClick={prev}
                      size="sm"
                      className="border-white/10 hover:bg-white/5 text-muted-foreground"
                    >
                      <ChevronLeft className="w-3.5 h-3.5 mr-1" />
                      Back
                    </Button>
                  )}

                  <Button
                    onClick={next}
                    size="sm"
                    className="flex-1 bg-gradient-to-r from-teal-500 to-cyan-500 text-black font-700 hover:opacity-90 shadow-teal-sm"
                  >
                    {isLast ? (
                      <>
                        <Check className="w-3.5 h-3.5 mr-1.5" />
                        Got it — Let&apos;s Trade!
                      </>
                    ) : (
                      <>
                        Next
                        <ChevronRight className="w-3.5 h-3.5 ml-1" />
                      </>
                    )}
                  </Button>

                  {step === 0 && (
                    <Button
                      variant="ghost"
                      onClick={dismiss}
                      size="sm"
                      className="text-muted-foreground hover:text-foreground text-xs px-3"
                    >
                      Skip
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
