import { create } from 'zustand';

interface CoachMessage {
  role: 'user' | 'assistant';
  content: string;
}

interface UIState {
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  setSidebarOpen: (v: boolean) => void;
  coachOpen: boolean;
  toggleCoach: () => void;
  selectedSymbol: string;
  setSelectedSymbol: (s: string) => void;
  coachMessages: CoachMessage[];
  addCoachMessage: (msg: CoachMessage) => void;
  appendToLastCoachMessage: (text: string) => void;
  clearCoachMessages: () => void;
  isCoachStreaming: boolean;
  setIsCoachStreaming: (v: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  sidebarOpen: true,
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  setSidebarOpen: (v) => set({ sidebarOpen: v }),
  coachOpen: false,
  toggleCoach: () => set((s) => ({ coachOpen: !s.coachOpen })),
  selectedSymbol: 'BTC',
  setSelectedSymbol: (symbol) => set({ selectedSymbol: symbol }),
  coachMessages: [],
  addCoachMessage: (msg) =>
    set((s) => ({ coachMessages: [...s.coachMessages, msg] })),
  appendToLastCoachMessage: (text) =>
    set((s) => {
      const msgs = [...s.coachMessages];
      if (msgs.length > 0 && msgs[msgs.length - 1].role === 'assistant') {
        msgs[msgs.length - 1] = {
          ...msgs[msgs.length - 1],
          content: msgs[msgs.length - 1].content + text,
        };
      }
      return { coachMessages: msgs };
    }),
  clearCoachMessages: () => set({ coachMessages: [] }),
  isCoachStreaming: false,
  setIsCoachStreaming: (v) => set({ isCoachStreaming: v }),
}));
