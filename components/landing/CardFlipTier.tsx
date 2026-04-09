'use client';

/**
 * Adapted from KokonutUI CardFlip by @dorianbaffier
 * Customized for Pacifica Funded challenge tiers
 */

import { ArrowRight, Check, Repeat2 } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { GetStartedButton } from '@/components/shared/GetStartedButton';

export interface TierCardProps {
  name: string;
  capital: string;
  tagline: string;
  description: string;
  features: string[];
  glowColor: string;
  accentColor: string;
  popular?: boolean;
}

export function CardFlipTier({
  name,
  capital,
  tagline,
  description,
  features,
  glowColor,
  accentColor,
  popular,
}: TierCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div
      className="group relative h-[340px] w-full [perspective:2000px]"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <div
        className={cn(
          'relative h-full w-full [transform-style:preserve-3d] transition-all duration-700',
          isFlipped ? '[transform:rotateY(180deg)]' : '[transform:rotateY(0deg)]'
        )}
      >
        {/* ── Front ──────────────────────────────────────────────── */}
        <div
          className={cn(
            'absolute inset-0 h-full w-full rounded-2xl overflow-hidden',
            '[backface-visibility:hidden] [transform:rotateY(0deg)]',
            'bg-zinc-950 border transition-all duration-700',
            popular
              ? 'border-teal-500/30 shadow-[0_0_30px_rgba(6,214,196,0.1)]'
              : 'border-zinc-800/60',
            'group-hover:shadow-lg',
            isFlipped ? 'opacity-0' : 'opacity-100'
          )}
        >
          {/* Gradient background */}
          <div className="absolute inset-0 bg-gradient-to-b from-zinc-900 to-black" />

          {/* Animated orbs */}
          <div className="absolute inset-0 flex items-start justify-center pt-14">
            <div className="relative flex h-[100px] w-[200px] items-center justify-center">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className={cn(
                    'absolute h-[48px] w-[48px] rounded-full',
                    'animate-[tier-orb_3s_linear_infinite]',
                    'opacity-0'
                  )}
                  style={{
                    animationDelay: `${i * 0.35}s`,
                    boxShadow: `0 0 40px ${glowColor}`,
                    background: `radial-gradient(circle, ${glowColor} 0%, transparent 70%)`,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Popular badge */}
          {popular && (
            <div className="absolute top-4 left-1/2 -translate-x-1/2">
              <span
                className="text-[10px] px-2.5 py-0.5 rounded-full font-600 uppercase tracking-wider"
                style={{ background: glowColor, color: '#000' }}
              >
                Most Popular
              </span>
            </div>
          )}

          {/* Footer info */}
          <div className="absolute bottom-0 left-0 right-0 p-5">
            <div className="flex items-end justify-between gap-3">
              <div className="space-y-1">
                <p
                  className="font-mono font-700 text-2xl leading-none"
                  style={{ color: accentColor }}
                >
                  {capital}
                </p>
                <h3 className="font-display font-700 text-xl text-white leading-snug tracking-tight transition-all duration-500 ease-out group-hover:-translate-y-1">
                  {name}
                </h3>
                <p className="text-xs text-zinc-500 transition-all duration-500 ease-out group-hover:-translate-y-1">
                  {tagline}
                </p>
              </div>
              <div className="relative group/icon">
                <div
                  className="absolute inset-[-8px] rounded-lg transition-opacity duration-300 opacity-0 group-hover:opacity-100"
                  style={{ background: `linear-gradient(135deg, ${glowColor}30, transparent)` }}
                />
                <Repeat2
                  className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110"
                  style={{ color: accentColor }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* ── Back ───────────────────────────────────────────────── */}
        <div
          className={cn(
            'absolute inset-0 h-full w-full rounded-2xl p-6 flex flex-col',
            '[backface-visibility:hidden] [transform:rotateY(180deg)]',
            'bg-gradient-to-b from-zinc-900 to-black',
            'border border-zinc-800',
            'transition-all duration-700',
            isFlipped ? 'opacity-100' : 'opacity-0'
          )}
        >
          <div className="flex-1 space-y-5">
            <div className="space-y-1.5">
              <h3 className="font-display font-700 text-xl text-white tracking-tight">
                {name} Challenge
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">{description}</p>
            </div>

            <ul className="space-y-2">
              {features.map((feature, index) => (
                <li
                  key={feature}
                  className="flex items-center gap-2.5 text-sm text-zinc-300"
                  style={{
                    transform: isFlipped ? 'translateX(0)' : 'translateX(-10px)',
                    opacity: isFlipped ? 1 : 0,
                    transition: `all 0.4s ease`,
                    transitionDelay: `${index * 80 + 150}ms`,
                  }}
                >
                  <Check
                    className="h-3.5 w-3.5 flex-shrink-0"
                    style={{ color: accentColor }}
                  />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div className="mt-5 border-t border-zinc-800 pt-5">
            <GetStartedButton
              variant="primary"
              label={`Start ${name} Challenge`}
              className="w-full justify-center"
            />
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes tier-orb {
          0% {
            transform: scale(2);
            opacity: 0;
          }
          50% {
            transform: translate(0, -6px) scale(1);
            opacity: 0.8;
          }
          100% {
            transform: translate(0, 6px) scale(0.1);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
