import { create } from 'zustand';

type OrderSide = 'bid' | 'ask';
type OrderType = 'market' | 'limit';

interface TradingState {
  selectedSymbol: string;
  setSelectedSymbol: (s: string) => void;
  orderSide: OrderSide;
  setOrderSide: (side: OrderSide) => void;
  orderType: OrderType;
  setOrderType: (type: OrderType) => void;
  amount: string;
  setAmount: (a: string) => void;
  limitPrice: string;
  setLimitPrice: (p: string) => void;
  leverage: number;
  setLeverage: (l: number) => void;
  isSubmitting: boolean;
  setIsSubmitting: (v: boolean) => void;
}

export const useTradingStore = create<TradingState>((set) => ({
  selectedSymbol: 'BTC',
  setSelectedSymbol: (s) => set({ selectedSymbol: s }),
  orderSide: 'bid',
  setOrderSide: (side) => set({ orderSide: side }),
  orderType: 'market',
  setOrderType: (type) => set({ orderType: type }),
  amount: '',
  setAmount: (a) => set({ amount: a }),
  limitPrice: '',
  setLimitPrice: (p) => set({ limitPrice: p }),
  leverage: 1,
  setLeverage: (l) => set({ leverage: l }),
  isSubmitting: false,
  setIsSubmitting: (v) => set({ isSubmitting: v }),
}));
