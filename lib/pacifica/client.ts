import {
  PacificaApiResponse,
  PacificaAccount,
  PacificaPosition,
  PacificaTrade,
  PacificaMarket,
  BuilderLeaderboardEntry,
} from './types';

const BASE = process.env.NEXT_PUBLIC_PACIFICA_BASE_URL!;

async function get<T>(path: string): Promise<PacificaApiResponse<T>> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { Accept: 'application/json' },
    next: { revalidate: 0 },
  });
  if (!res.ok) throw new Error(`Pacifica API ${res.status}: ${res.statusText}`);
  return res.json();
}

async function post<T>(path: string, body: object): Promise<PacificaApiResponse<T>> {
  const res = await fetch(`${BASE}${path}`, {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`Pacifica API ${res.status}: ${res.statusText}`);
  return res.json();
}

export const pacificaClient = {
  getMarkets: () => get<PacificaMarket[]>('/info'),
  getOrderbook: (symbol: string) => get(`/book?symbol=${symbol}`),
  getRecentTrades: (symbol: string) => get(`/trades?symbol=${symbol}`),
  getKlines: (symbol: string, interval: string, limit = 200) =>
    get(`/klines?symbol=${symbol}&interval=${interval}&limit=${limit}`),

  getAccount: (wallet: string) =>
    get<PacificaAccount[]>(`/account?account=${wallet}`),
  getPositions: (wallet: string) =>
    get<PacificaPosition[]>(`/positions?account=${wallet}`),

  getTradeHistory: (
    wallet: string,
    params: {
      symbol?: string;
      start_time?: number;
      end_time?: number;
      limit?: number;
      cursor?: string;
      builder_code?: string;
    } = {}
  ) => {
    const q = new URLSearchParams({
      account: wallet,
      ...(params.symbol && { symbol: params.symbol }),
      ...(params.start_time && { start_time: String(params.start_time) }),
      limit: String(params.limit ?? 500),
      ...(params.cursor && { cursor: params.cursor }),
      ...(params.builder_code && { builder_code: params.builder_code }),
    });
    return get<PacificaTrade[]>(`/trades/history?${q}`);
  },

  getEquityHistory: (wallet: string, limit = 30) =>
    get(`/account/equity/history?account=${wallet}&limit=${limit}`),

  getBuilderLeaderboard: (builderCode: string) =>
    get<BuilderLeaderboardEntry[]>(
      `/leaderboard/builder_code?builder_code=${builderCode}`
    ),

  getBuilderTrades: (builderCode: string) =>
    get(`/builder/trades?builder_code=${builderCode}`),

  getTradesByBuilderCode: (
    wallet: string,
    builderCode: string,
    startTime?: number
  ) =>
    get<PacificaTrade[]>(
      `/trades/history?account=${wallet}&builder_code=${builderCode}` +
        (startTime ? `&start_time=${startTime}` : '') +
        `&limit=500`
    ),

  createMarketOrder: (signedBody: object) =>
    post('/orders/create_market', signedBody),
  createLimitOrder: (signedBody: object) => post('/orders/create', signedBody),
  cancelOrder: (signedBody: object) => post('/orders/cancel', signedBody),
  approveBuilderCode: (signedBody: object) =>
    post('/account/builder_codes/approve', signedBody),
  checkBuilderApprovals: (wallet: string) =>
    get(`/account/builder_codes/approvals?account=${wallet}`),
};
