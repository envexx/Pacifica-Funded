import { create } from 'zustand';
import { Challenge, ChallengeTrade } from '@/types';

interface ChallengeState {
  activeChallenge: Challenge | null;
  setActiveChallenge: (c: Challenge | null) => void;
  challengeTrades: ChallengeTrade[];
  setChallengeTrades: (t: ChallengeTrade[]) => void;
  lastEvaluatedAt: Date | null;
  setLastEvaluatedAt: (d: Date) => void;
}

export const useChallengeStore = create<ChallengeState>((set) => ({
  activeChallenge: null,
  setActiveChallenge: (c) => set({ activeChallenge: c }),
  challengeTrades: [],
  setChallengeTrades: (t) => set({ challengeTrades: t }),
  lastEvaluatedAt: null,
  setLastEvaluatedAt: (d) => set({ lastEvaluatedAt: d }),
}));
