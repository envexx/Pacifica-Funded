'use client';

export function trackChallengeStart(wallet: string, tierId: string) {
  try {
    if (typeof window !== 'undefined' && (window as unknown as Record<string, unknown>).fuul) {
      // Track challenge start event via Fuul
      console.log('[Fuul] trackChallengeStart', { wallet, tierId });
    }
  } catch (err) {
    console.error('[Fuul] trackChallengeStart error:', err);
  }
}

export function trackChallengePass(wallet: string, tierId: string, profitPct: number) {
  try {
    if (typeof window !== 'undefined' && (window as unknown as Record<string, unknown>).fuul) {
      console.log('[Fuul] trackChallengePass', { wallet, tierId, profitPct });
    }
  } catch (err) {
    console.error('[Fuul] trackChallengePass error:', err);
  }
}

export function trackReferralVisit(refCode: string) {
  try {
    if (typeof window !== 'undefined' && refCode) {
      console.log('[Fuul] trackReferralVisit', { refCode });
    }
  } catch (err) {
    console.error('[Fuul] trackReferralVisit error:', err);
  }
}
