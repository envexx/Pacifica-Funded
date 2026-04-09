# Pacifica Funded Challenges Platform
## Complete Technical Specification for Claude Code

> **Project:** Prop-style funded trading challenge platform built on Pacifica perpetuals DEX  
> **Track:** Social & Gamification — Track 3 (Official Pacifica idea: "Build funded challenge platform")  
> **Deadline:** April 16, 2026  
> **Stack:** Next.js 14 · TypeScript · Tailwind CSS · shadcn/ui · Privy · Fuul · Claude API · Pacifica API · Supabase · Upstash Redis  
> **Target Prize:** Track Winner ($2K) + Grand Prize ($5K) + Most Innovative ($1K) + Best UX ($1K)

---

## Table of Contents

1. [Product Vision](#1-product-vision)
2. [Tech Stack & All Dependencies](#2-tech-stack--all-dependencies)
3. [Complete Project Structure](#3-complete-project-structure)
4. [Environment Variables](#4-environment-variables)
5. [Pacifica API Reference](#5-pacifica-api-reference)
6. [Builder Code Integration](#6-builder-code-integration)
7. [Signing Utility](#7-signing-utility)
8. [Database Schema — Supabase](#8-database-schema--supabase)
9. [Core Engine — Challenge Evaluation](#9-core-engine--challenge-evaluation)
10. [Privy Auth Integration](#10-privy-auth-integration)
11. [Fuul Referral Integration](#11-fuul-referral-integration)
12. [Claude AI Integration](#12-claude-ai-integration)
13. [WebSocket — Real-time Price Feed](#13-websocket--real-time-price-feed)
14. [Page-by-Page Implementation](#14-page-by-page-implementation)
15. [All Components](#15-all-components)
16. [All API Routes](#16-all-api-routes)
17. [Certificate System](#17-certificate-system)
18. [Zustand State Management](#18-zustand-state-management)
19. [Design System & Styling](#19-design-system--styling)
20. [Deployment — Vercel](#20-deployment--vercel)
21. [Submission Checklist](#21-submission-checklist)
22. [Quick Start Commands](#22-quick-start-commands)

---

## 1. Product Vision

### Concept

**Pacifica Funded Challenges** is a prop-trading style challenge platform built on top of Pacifica perpetuals DEX. Inspired by FTMO and Apex Trader Funding — industries worth billions in traditional markets — but delivered on-chain via Pacifica testnet.

**The core loop:**
1. Trader joins a challenge tier (Starter / Pro / Elite)
2. Trades perpetuals on Pacifica testnet using our platform (all via Builder Code)
3. Platform evaluates in real-time: did they hit profit target WITHOUT breaching max drawdown?
4. Pass — get a shareable digital certificate + achievement badge
5. Fail — retry with one click

### Why This Wins the Hackathon

| Criterion | Our Advantage |
|-----------|--------------|
| Innovation | First funded challenge platform on any on-chain perps DEX. Pacifica listed this exact idea — we execute it better than anyone |
| Technical Execution | Real evaluation engine + builder code on every trade + AI coach + certificate system |
| User Experience | Privy frictionless login, shadcn/ui polished UI, real-time P&L bars, mobile responsive |
| Potential Impact | Viral growth loop: every certificate shared = organic Pacifica marketing. Funded challenges is proven billion-dollar concept |
| Presentation | Show live challenge running on testnet with real trades, real evaluation, real certificate |

### Business Logic — Challenge Rules

Every challenge has these configurable parameters per tier:

| Parameter | Starter | Pro | Elite |
|-----------|---------|-----|-------|
| Simulated capital | $10,000 | $50,000 | $100,000 |
| Profit target | +10% | +10% | +8% |
| Max total drawdown | 10% | 8% | 6% |
| Max daily drawdown | 5% | 4% | 3% |
| Min trading days | 5 days | 5 days | 7 days |
| Duration (deadline) | 30 days | 14 days | 14 days |
| Builder code | REQUIRED on ALL trades | REQUIRED | REQUIRED |

**Evaluation rules enforced by engine every 60 seconds:**

- `daily_drawdown` = (peak_equity_today - current_equity) / starting_capital x 100
- `total_drawdown` = (peak_equity_all_time - current_equity) / starting_capital x 100
- `profit_pct` = (current_equity - starting_capital) / starting_capital x 100
- If `daily_drawdown > max_daily_drawdown` → status = FAILED
- If `total_drawdown > max_total_drawdown` → status = FAILED
- If `profit_pct >= profit_target` AND `trading_days >= min_trading_days` AND within deadline → status = PASSED
- If deadline passed AND not PASSED → status = FAILED

**Important:** "equity" = starting_capital + sum(all pnl from trades via our builder code during the challenge period). We track this from Pacifica trade history, NOT from the user's actual Pacifica account balance.

---

## 2. Tech Stack & All Dependencies

### package.json

```json
{
  "name": "pacifica-funded-challenges",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "next": "14.2.5",
    "react": "^18",
    "react-dom": "^18",
    "typescript": "^5",
    "@privy-io/react-auth": "^1.80.0",
    "@privy-io/server-auth": "^1.17.0",
    "@fuul/web-sdk": "latest",
    "@supabase/supabase-js": "^2.44.0",
    "@supabase/ssr": "^0.3.0",
    "@upstash/redis": "^1.31.0",
    "@upstash/ratelimit": "^2.0.0",
    "@anthropic-ai/sdk": "^0.24.0",
    "swr": "^2.2.5",
    "@tanstack/react-query": "^5.40.0",
    "zustand": "^4.5.2",
    "tailwindcss": "^3.4.4",
    "class-variance-authority": "^0.7.0",
    "clsx": "^2.1.1",
    "tailwind-merge": "^2.3.0",
    "tailwindcss-animate": "^1.0.7",
    "lucide-react": "^0.395.0",
    "framer-motion": "^11.2.10",
    "recharts": "^2.12.7",
    "lightweight-charts": "^4.2.0",
    "tweetnacl": "^1.0.3",
    "bs58": "^5.0.0",
    "date-fns": "^3.6.0",
    "numeral": "^2.0.6",
    "zod": "^3.23.8",
    "sonner": "^1.5.0",
    "axios": "^1.7.2",
    "uuid": "^10.0.0",
    "html2canvas": "^1.4.1",
    "jspdf": "^2.5.1"
  },
  "devDependencies": {
    "@types/node": "^20",
    "@types/react": "^18",
    "@types/react-dom": "^18",
    "@types/numeral": "^2.0.5",
    "@types/uuid": "^10.0.0",
    "eslint": "^8",
    "eslint-config-next": "14.2.5",
    "postcss": "^8",
    "@types/bs58": "^4.0.4"
  }
}
```

### shadcn/ui — Install All Components

Run after `npx shadcn@latest init` with dark theme:

```bash
npx shadcn@latest add button card dialog dropdown-menu input label \
  select separator skeleton table tabs toast tooltip badge avatar \
  progress sheet scroll-area switch slider popover command alert \
  alert-dialog accordion collapsible hover-card
```

`components.json`:
```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "default",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "config": "tailwind.config.ts",
    "css": "app/globals.css",
    "baseColor": "slate",
    "cssVariables": true,
    "prefix": ""
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui",
    "lib": "@/lib",
    "hooks": "@/hooks"
  }
}
```

---

## 3. Complete Project Structure

```
pacifica-funded-challenges/
├── app/
│   ├── layout.tsx                        # Root layout — fonts, metadata, providers
│   ├── page.tsx                          # Landing page (public)
│   ├── globals.css                       # Tailwind + CSS variables (dark theme)
│   ├── providers.tsx                     # PrivyProvider + ReactQueryProvider
│   ├── (auth)/
│   │   └── login/page.tsx                # Login page — Privy
│   ├── (app)/                            # Protected routes — requires Privy auth
│   │   ├── layout.tsx                    # App shell — Sidebar + Navbar + auth guard
│   │   ├── dashboard/page.tsx            # My active challenge dashboard
│   │   ├── challenges/
│   │   │   ├── page.tsx                  # Browse + start a challenge
│   │   │   └── [challengeId]/page.tsx    # Individual challenge detail + live tracker
│   │   ├── trade/page.tsx                # Full trading terminal
│   │   ├── leaderboard/page.tsx          # All participants leaderboard
│   │   ├── profile/[wallet]/page.tsx     # Public trader profile + certificates
│   │   ├── referral/page.tsx             # Fuul referral hub
│   │   └── certificate/[challengeId]/page.tsx  # Certificate display + download
│   └── api/
│       ├── pacifica/[...path]/route.ts   # Proxy to Pacifica REST API
│       ├── challenges/
│       │   ├── route.ts                  # GET list, POST create challenge
│       │   └── [challengeId]/
│       │       ├── route.ts              # GET single challenge
│       │       └── evaluate/route.ts     # POST trigger evaluation
│       ├── evaluation/cron/route.ts      # Vercel cron — runs every 1 min
│       ├── ai/
│       │   ├── coach/route.ts            # POST streaming AI coach
│       │   └── analysis/route.ts        # POST one-shot performance analysis
│       ├── certificate/[challengeId]/route.ts  # GET certificate data
│       └── user/route.ts                 # GET/POST user profile
│
├── components/
│   ├── ui/                               # shadcn/ui auto-generated
│   ├── challenge/
│   │   ├── TierCard.tsx                  # Challenge tier selection card
│   │   ├── TierSelector.tsx              # Grid of 3 tier cards
│   │   ├── ChallengeStatusBanner.tsx     # Status banner: Active/Passed/Failed
│   │   ├── RuleProgress.tsx              # Single rule progress bar
│   │   ├── RulesPanel.tsx                # All 4 rules in 2x2 grid
│   │   ├── TradeLog.tsx                  # Trades table within challenge
│   │   ├── EquityChart.tsx               # Recharts equity over time
│   │   ├── DailyDrawdownChart.tsx        # Daily drawdown bar chart
│   │   ├── EvaluationTicker.tsx          # "Last evaluated X seconds ago"
│   │   └── StartChallengeModal.tsx       # Confirm + approve builder code modal
│   ├── trading/
│   │   ├── OrderPanel.tsx                # Market/Limit order form
│   │   ├── PositionTable.tsx             # Current open positions
│   │   ├── OrderBook.tsx                 # Live bid/ask orderbook
│   │   ├── PriceChart.tsx                # TradingView Lightweight Charts
│   │   ├── MarketSelector.tsx            # Symbol dropdown
│   │   ├── FundingRate.tsx               # Current funding rate display
│   │   └── BuilderCodeBadge.tsx          # Shows builder code is active
│   ├── leaderboard/
│   │   ├── LeaderboardTable.tsx          # Full leaderboard table
│   │   ├── LeaderboardRow.tsx            # Single row
│   │   └── LeaderboardFilters.tsx        # Filter by tier/status/period
│   ├── certificate/
│   │   ├── CertificateCard.tsx           # Visual certificate card
│   │   ├── CertificateDownload.tsx       # Download as PNG button
│   │   └── CertificateShare.tsx          # Share to Twitter / copy link
│   ├── ai/
│   │   ├── CoachWidget.tsx               # Floating AI coach
│   │   ├── CoachMessages.tsx             # Chat messages with streaming
│   │   └── PerformanceAnalysis.tsx       # AI performance analysis card
│   ├── layout/
│   │   ├── Sidebar.tsx                   # Left navigation sidebar
│   │   ├── Navbar.tsx                    # Top bar
│   │   └── MobileNav.tsx                 # Bottom nav for mobile
│   └── shared/
│       ├── WalletAddress.tsx             # Truncated wallet + copy button
│       ├── PnlBadge.tsx                  # Colored +/- PnL display
│       ├── StatCard.tsx                  # Metric card (label + value)
│       ├── LoadingSkeleton.tsx           # Skeleton loading states
│       ├── EmptyState.tsx                # Empty state with CTA
│       └── CountdownTimer.tsx            # Challenge deadline countdown
│
├── lib/
│   ├── pacifica/
│   │   ├── client.ts                     # REST API client
│   │   ├── websocket.ts                  # WebSocket manager (singleton)
│   │   ├── signing.ts                    # Ed25519 signing utility
│   │   └── types.ts                      # TypeScript types
│   ├── evaluation/
│   │   ├── engine.ts                     # Core evaluation logic
│   │   └── calculator.ts                 # P&L, drawdown calculations
│   ├── supabase/
│   │   ├── client.ts                     # Browser Supabase client
│   │   ├── server.ts                     # Server Supabase client
│   │   └── types.ts                      # Generated DB types
│   ├── certificate/generator.ts          # Certificate data builder
│   └── utils.ts                          # cn(), formatCurrency(), truncateWallet()
│
├── hooks/
│   ├── useChallenge.ts                   # Active challenge + polling
│   ├── useChallengeHistory.ts            # Past challenges
│   ├── useLeaderboard.ts                 # Leaderboard data
│   ├── usePacificaAccount.ts             # Account balance/equity
│   ├── usePacificaPositions.ts           # Open positions
│   ├── useTradeHistory.ts                # Trade history
│   ├── usePriceStream.ts                 # WebSocket price hook
│   └── useAuth.ts                        # Privy auth hook
│
├── store/
│   ├── challenge.ts                      # Zustand — active challenge
│   ├── trading.ts                        # Zustand — symbol, order state
│   └── ui.ts                             # Zustand — sidebar, coach panel
│
├── types/index.ts                        # Global TypeScript types
├── public/og-image.png
├── .env.local
├── tailwind.config.ts
├── next.config.ts
├── components.json
└── vercel.json
```

---

## 4. Environment Variables

Create `.env.local`:

```bash
# PACIFICA
NEXT_PUBLIC_PACIFICA_BASE_URL=https://test-api.pacifica.fi/api/v1
NEXT_PUBLIC_PACIFICA_WS_URL=wss://stream.pacifica.fi
NEXT_PUBLIC_BUILDER_CODE=FUNDEDPAC
BUILDER_CODE=FUNDEDPAC
# Ed25519 private key base58 — YOUR platform wallet
BUILDER_PRIVATE_KEY=your_ed25519_private_key_base58_here

# PRIVY — https://console.privy.io
NEXT_PUBLIC_PRIVY_APP_ID=your_privy_app_id
PRIVY_APP_SECRET=your_privy_app_secret

# FUUL — https://app.fuul.xyz
NEXT_PUBLIC_FUUL_PROJECT_ID=your_fuul_project_id
FUUL_API_KEY=your_fuul_api_key

# ANTHROPIC
ANTHROPIC_API_KEY=your_anthropic_api_key

# SUPABASE — https://supabase.com
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# UPSTASH REDIS — https://console.upstash.com
UPSTASH_REDIS_REST_URL=https://your-redis.upstash.io
UPSTASH_REDIS_REST_TOKEN=your_upstash_token

# CRON SECURITY — generate: openssl rand -hex 32
CRON_SECRET=your_random_cron_secret_here

# APP
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=Pacifica Funded Challenges
```

---

## 5. Pacifica API Reference

### Base URLs
```
Testnet REST:  https://test-api.pacifica.fi/api/v1
Mainnet REST:  https://api.pacifica.fi/api/v1
WebSocket:     wss://stream.pacifica.fi
```

### TypeScript Types — `lib/pacifica/types.ts`

```typescript
export interface PacificaAccount {
  balance: string;
  fee_level: number;
  account_equity: string;
  available_to_spend: string;
  available_to_withdraw: string;
  pending_balance: string;
  total_margin_used: string;
  cross_mmr: string;
  positions_count: number;
  orders_count: number;
  stop_orders_count: number;
  updated_at: number;
  use_ltp_for_stop_orders: boolean;
}

export interface PacificaPosition {
  symbol: string;
  side: 'bid' | 'ask';   // bid = long, ask = short
  amount: string;
  entry_price: string;
  margin: string;
  funding: string;
  isolated: boolean;
  created_at: number;
  updated_at: number;
}

export interface PacificaTrade {
  history_id: number;
  order_id: number;
  client_order_id: string;
  symbol: string;
  amount: string;
  price: string;
  entry_price: string;
  fee: string;
  pnl: string;
  event_type: 'fulfill_taker' | 'fulfill_maker';
  side: 'open_long' | 'open_short' | 'close_long' | 'close_short';
  created_at: number;
  cause: 'normal' | 'market_liquidation' | 'backstop_liquidation' | 'settlement';
}

export interface PacificaMarket {
  symbol: string;
  tick_size: string;
  min_tick: string;
  max_tick: string;
  lot_size: string;
  max_leverage: number;
  isolated_only: boolean;
  min_order_size: string;
  max_order_size: string;
  funding_rate: string;
  next_funding_rate: string;
  created_at: number;
}

export interface BuilderLeaderboardEntry {
  account: string;
  volume: string;
  pnl: string;
  trade_count: number;
}

export interface PacificaApiResponse<T> {
  success: boolean;
  data: T;
  error: string | null;
  code: string | null;
  next_cursor?: string;
  has_more?: boolean;
}
```

### REST API Client — `lib/pacifica/client.ts`

```typescript
import { PacificaApiResponse, PacificaAccount, PacificaPosition,
         PacificaTrade, PacificaMarket, BuilderLeaderboardEntry } from './types';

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

  getAccount: (wallet: string) => get<PacificaAccount[]>(`/account?account=${wallet}`),
  getPositions: (wallet: string) => get<PacificaPosition[]>(`/positions?account=${wallet}`),

  getTradeHistory: (wallet: string, params: {
    symbol?: string; start_time?: number; end_time?: number;
    limit?: number; cursor?: string; builder_code?: string;
  } = {}) => {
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
    get<BuilderLeaderboardEntry[]>(`/leaderboard/builder_code?builder_code=${builderCode}`),

  getBuilderTrades: (builderCode: string) =>
    get(`/builder/trades?builder_code=${builderCode}`),

  // Returns trades for specific user via builder code since challenge started
  getTradesByBuilderCode: (wallet: string, builderCode: string, startTime?: number) =>
    get<PacificaTrade[]>(
      `/trades/history?account=${wallet}&builder_code=${builderCode}` +
      (startTime ? `&start_time=${startTime}` : '') + `&limit=500`
    ),

  createMarketOrder: (signedBody: object) => post('/orders/create_market', signedBody),
  createLimitOrder: (signedBody: object) => post('/orders/create', signedBody),
  cancelOrder: (signedBody: object) => post('/orders/cancel', signedBody),
  approveBuilderCode: (signedBody: object) => post('/account/builder_codes/approve', signedBody),
  checkBuilderApprovals: (wallet: string) =>
    get(`/account/builder_codes/approvals?account=${wallet}`),
};
```

---

## 6. Builder Code Integration

### Critical Rule

**EVERY single order placed through this platform MUST include `builder_code: FUNDEDPAC` in the signed payload.** This is what Pacifica tracks during judging.

### Registration

Before coding, contact Pacifica:
- Email: ops@pacifica.fi
- Discord: Pacifica Builder Channel
- Code name: `FUNDEDPAC` (max 16 chars, alphanumeric)
- Fee rate: `0.0005`

### Approval Payload (user signs once)

```typescript
const approvalPayload = {
  timestamp: Date.now(),
  expiry_window: 5000,
  type: "approve_builder_code",
  data: {
    builder_code: "FUNDEDPAC",
    max_fee_rate: "0.001"
  }
};
```

### Order Payloads (builder_code in EVERY order)

```typescript
// MARKET ORDER
const marketOrderPayload = {
  timestamp: Date.now(),
  expiry_window: 30000,
  type: "create_market_order",
  data: {
    symbol: "BTC",
    amount: "0.001",
    side: "bid",            // bid = long, ask = short
    slippage_percent: "0.5",
    reduce_only: false,
    client_order_id: crypto.randomUUID(),
    builder_code: "FUNDEDPAC"   // ALWAYS — never omit
  }
};

// LIMIT ORDER
const limitOrderPayload = {
  timestamp: Date.now(),
  expiry_window: 30000,
  type: "create_order",
  data: {
    symbol: "BTC",
    amount: "0.001",
    side: "bid",
    tick_level: 65000,
    tif: "gtc",
    reduce_only: false,
    client_order_id: crypto.randomUUID(),
    builder_code: "FUNDEDPAC"   // ALWAYS
  }
};
```

---

## 7. Signing Utility

### `lib/pacifica/signing.ts`

```typescript
import nacl from 'tweetnacl';
import bs58 from 'bs58';

/**
 * Sort all object keys recursively alphabetically.
 * Required by Pacifica before signing.
 */
export function sortKeysRecursively(obj: unknown): unknown {
  if (Array.isArray(obj)) return obj.map(sortKeysRecursively);
  if (obj !== null && typeof obj === 'object') {
    return Object.keys(obj as object)
      .sort()
      .reduce((acc, key) => {
        (acc as Record<string, unknown>)[key] = sortKeysRecursively(
          (obj as Record<string, unknown>)[key]
        );
        return acc;
      }, {} as object);
  }
  return obj;
}

/**
 * Sign a Pacifica payload with Ed25519.
 * Returns the flattened signed payload ready to POST.
 */
export function signPayload(
  payload: Record<string, unknown>,
  privateKeyBase58: string,
  walletAddress: string
): Record<string, unknown> {
  const sorted = sortKeysRecursively(payload) as Record<string, unknown>;
  const message = JSON.stringify(sorted);
  const privateKeyBytes = bs58.decode(privateKeyBase58);
  const messageBytes = new TextEncoder().encode(message);
  const signatureBytes = nacl.sign.detached(messageBytes, privateKeyBytes);
  const signature = bs58.encode(signatureBytes);

  // Flatten: data fields move to top level
  const { type: _type, data, ...topLevel } = payload;
  const dataFields = (data as Record<string, unknown>) ?? {};

  return {
    account: walletAddress,
    agent_wallet: null,
    signature,
    ...topLevel,
    ...dataFields,
  };
}

export function builderCodeApprovalPayload(builderCode: string) {
  return {
    timestamp: Date.now(),
    expiry_window: 5000,
    type: 'approve_builder_code',
    data: { builder_code: builderCode, max_fee_rate: '0.001' },
  };
}

export function marketOrderPayload(params: {
  symbol: string; amount: string; side: 'bid' | 'ask';
  slippage_percent?: string; reduce_only?: boolean;
}) {
  return {
    timestamp: Date.now(),
    expiry_window: 30000,
    type: 'create_market_order',
    data: {
      symbol: params.symbol,
      amount: params.amount,
      side: params.side,
      slippage_percent: params.slippage_percent ?? '0.5',
      reduce_only: params.reduce_only ?? false,
      client_order_id: crypto.randomUUID(),
      builder_code: process.env.NEXT_PUBLIC_BUILDER_CODE!,
    },
  };
}

export function limitOrderPayload(params: {
  symbol: string; amount: string; side: 'bid' | 'ask';
  tick_level: number; tif?: 'gtc' | 'ioc' | 'fok'; reduce_only?: boolean;
}) {
  return {
    timestamp: Date.now(),
    expiry_window: 30000,
    type: 'create_order',
    data: {
      symbol: params.symbol,
      amount: params.amount,
      side: params.side,
      tick_level: params.tick_level,
      tif: params.tif ?? 'gtc',
      reduce_only: params.reduce_only ?? false,
      client_order_id: crypto.randomUUID(),
      builder_code: process.env.NEXT_PUBLIC_BUILDER_CODE!,
    },
  };
}

export function cancelOrderPayload(orderId: number) {
  return {
    timestamp: Date.now(),
    expiry_window: 30000,
    type: 'cancel_order',
    data: { order_id: orderId },
  };
}
```

### Signing With Privy (Client-Side)

```typescript
// hooks/useSignAndSubmit.ts
import { useWallets } from '@privy-io/react-auth';
import { sortKeysRecursively } from '@/lib/pacifica/signing';

export function useSignAndSubmit() {
  const { wallets } = useWallets();

  const signAndSubmit = async (payload: Record<string, unknown>) => {
    const wallet = wallets.find(w => w.walletClientType === 'privy') ?? wallets[0];
    if (!wallet) throw new Error('No wallet connected');

    const sorted = sortKeysRecursively(payload);
    const message = JSON.stringify(sorted);
    const signature = await wallet.sign(message);

    const { type: _type, data, ...topLevel } = payload;
    const dataFields = (data as Record<string, unknown>) ?? {};

    return {
      account: wallet.address,
      agent_wallet: null,
      signature,
      ...topLevel,
      ...dataFields,
    };
  };

  return { signAndSubmit };
}
```

---

## 8. Database Schema — Supabase

Run this entire SQL in Supabase SQL Editor:

```sql
-- USERS
CREATE TABLE users (
  id              UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  wallet_address  TEXT UNIQUE NOT NULL,
  privy_user_id   TEXT UNIQUE,
  display_name    TEXT,
  twitter_handle  TEXT,
  builder_code_approved     BOOLEAN DEFAULT FALSE,
  builder_code_approved_at  TIMESTAMPTZ,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- CHALLENGE TIERS (static config)
CREATE TABLE challenge_tiers (
  id                     TEXT PRIMARY KEY,
  name                   TEXT NOT NULL,
  simulated_capital      NUMERIC NOT NULL,
  profit_target_pct      NUMERIC NOT NULL,
  max_total_drawdown_pct NUMERIC NOT NULL,
  max_daily_drawdown_pct NUMERIC NOT NULL,
  min_trading_days       INTEGER NOT NULL,
  duration_days          INTEGER NOT NULL,
  description            TEXT,
  color                  TEXT DEFAULT '#06b6d4',
  sort_order             INTEGER DEFAULT 0
);

INSERT INTO challenge_tiers VALUES
('starter','Starter',10000,10,10,5,5,30,
 'Perfect for beginners. Prove your trading skills with a $10K simulated account.',
 '#64748b',1),
('pro','Pro',50000,10,8,4,5,14,
 'The most popular challenge. Trade a $50K account with tighter risk rules.',
 '#06b6d4',2),
('elite','Elite',100000,8,6,3,7,14,
 'For serious traders. $100K account, strictest rules, most prestige.',
 '#8b5cf6',3);

-- CHALLENGES
CREATE TABLE challenges (
  id              UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  wallet_address  TEXT REFERENCES users(wallet_address) ON DELETE CASCADE,
  tier_id         TEXT REFERENCES challenge_tiers(id),

  -- Snapshot of tier rules at start time
  simulated_capital      NUMERIC NOT NULL,
  profit_target_pct      NUMERIC NOT NULL,
  max_total_drawdown_pct NUMERIC NOT NULL,
  max_daily_drawdown_pct NUMERIC NOT NULL,
  min_trading_days       INTEGER NOT NULL,
  duration_days          INTEGER NOT NULL,

  -- Lifecycle
  status          TEXT NOT NULL DEFAULT 'active',
  -- 'active' | 'passed' | 'failed' | 'cancelled'
  started_at      TIMESTAMPTZ DEFAULT NOW(),
  deadline_at     TIMESTAMPTZ NOT NULL,
  completed_at    TIMESTAMPTZ,

  -- Live metrics (updated by evaluation engine every 60s)
  current_equity       NUMERIC DEFAULT 0,
  cumulative_pnl       NUMERIC DEFAULT 0,
  peak_equity          NUMERIC DEFAULT 0,
  peak_equity_today    NUMERIC DEFAULT 0,
  daily_drawdown_pct   NUMERIC DEFAULT 0,
  total_drawdown_pct   NUMERIC DEFAULT 0,
  profit_pct           NUMERIC DEFAULT 0,
  trading_days         INTEGER DEFAULT 0,
  total_trades         INTEGER DEFAULT 0,
  total_volume         NUMERIC DEFAULT 0,
  win_rate             NUMERIC DEFAULT 0,
  last_evaluated_at    TIMESTAMPTZ,

  failure_reason  TEXT,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- CHALLENGE TRADES (mirror from Pacifica)
CREATE TABLE challenge_trades (
  id              UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  challenge_id    UUID REFERENCES challenges(id) ON DELETE CASCADE,
  wallet_address  TEXT NOT NULL,
  history_id      BIGINT UNIQUE NOT NULL,
  order_id        BIGINT,
  symbol          TEXT NOT NULL,
  amount          NUMERIC NOT NULL,
  price           NUMERIC NOT NULL,
  entry_price     NUMERIC NOT NULL,
  fee             NUMERIC DEFAULT 0,
  pnl             NUMERIC NOT NULL,
  event_type      TEXT,
  side            TEXT NOT NULL,
  cause           TEXT DEFAULT 'normal',
  traded_at       TIMESTAMPTZ NOT NULL,
  notional_value  NUMERIC,
  running_pnl     NUMERIC,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- DAILY SNAPSHOTS (for charts)
CREATE TABLE challenge_daily_snapshots (
  id              UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  challenge_id    UUID REFERENCES challenges(id) ON DELETE CASCADE,
  snapshot_date   DATE NOT NULL,
  opening_equity  NUMERIC NOT NULL,
  closing_equity  NUMERIC,
  peak_equity     NUMERIC NOT NULL,
  daily_pnl       NUMERIC DEFAULT 0,
  daily_drawdown_pct NUMERIC DEFAULT 0,
  trade_count     INTEGER DEFAULT 0,
  UNIQUE(challenge_id, snapshot_date)
);

-- CERTIFICATES
CREATE TABLE certificates (
  id               UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  challenge_id     UUID REFERENCES challenges(id) UNIQUE,
  wallet_address   TEXT NOT NULL,
  tier_id          TEXT NOT NULL,
  final_pnl_pct    NUMERIC NOT NULL,
  final_equity     NUMERIC NOT NULL,
  total_trades     INTEGER NOT NULL,
  total_volume     NUMERIC NOT NULL,
  win_rate         NUMERIC NOT NULL,
  trading_days     INTEGER NOT NULL,
  days_to_complete INTEGER NOT NULL,
  issued_at        TIMESTAMPTZ DEFAULT NOW(),
  certificate_hash TEXT UNIQUE,
  share_count      INTEGER DEFAULT 0
);

-- LEADERBOARD VIEW
CREATE OR REPLACE VIEW leaderboard_view AS
SELECT
  c.wallet_address, c.tier_id, c.status,
  c.profit_pct, c.total_drawdown_pct, c.win_rate,
  c.total_trades, c.total_volume, c.trading_days,
  c.started_at, c.completed_at,
  ct.name AS tier_name, ct.color AS tier_color,
  cert.id AS certificate_id,
  ROW_NUMBER() OVER (
    ORDER BY CASE c.status WHEN 'passed' THEN 0 ELSE 1 END,
    c.profit_pct DESC
  ) AS rank
FROM challenges c
JOIN challenge_tiers ct ON c.tier_id = ct.id
LEFT JOIN certificates cert ON c.id = cert.challenge_id
WHERE c.status IN ('active','passed');

-- INDEXES
CREATE INDEX idx_challenges_wallet ON challenges(wallet_address);
CREATE INDEX idx_challenges_status ON challenges(status);
CREATE INDEX idx_challenge_trades_challenge ON challenge_trades(challenge_id);
CREATE INDEX idx_challenge_trades_history_id ON challenge_trades(history_id);
CREATE INDEX idx_certificates_wallet ON certificates(wallet_address);

-- ROW LEVEL SECURITY
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE challenges ENABLE ROW LEVEL SECURITY;
CREATE POLICY "challenges_select_all" ON challenges FOR SELECT USING (true);
CREATE POLICY "certificates_select_all" ON certificates FOR SELECT USING (true);
```

---

## 9. Core Engine — Challenge Evaluation

This is the most critical part of the platform. It runs every 60 seconds via Vercel Cron.

### `lib/evaluation/calculator.ts`

```typescript
import { PacificaTrade } from '@/lib/pacifica/types';

export function calculateCumulativePnl(trades: PacificaTrade[]): number {
  return trades.reduce((sum, t) => sum + parseFloat(t.pnl), 0);
}

export function calculatePeakEquity(startingCapital: number, trades: PacificaTrade[]): number {
  let peak = startingCapital;
  let running = startingCapital;
  for (const trade of trades) {
    running += parseFloat(trade.pnl);
    if (running > peak) peak = running;
  }
  return peak;
}

export function calculateTotalDrawdown(
  startingCapital: number,
  peakEquity: number,
  currentEquity: number
): number {
  if (startingCapital <= 0) return 0;
  return Math.max(0, ((peakEquity - currentEquity) / startingCapital) * 100);
}

export function calculateDailyDrawdown(
  startingCapital: number,
  peakEquityToday: number,
  currentEquity: number
): number {
  if (startingCapital <= 0) return 0;
  return Math.max(0, ((peakEquityToday - currentEquity) / startingCapital) * 100);
}

export function calculateProfitPct(startingCapital: number, currentEquity: number): number {
  if (startingCapital <= 0) return 0;
  return ((currentEquity - startingCapital) / startingCapital) * 100;
}

export function countTradingDays(trades: PacificaTrade[]): number {
  const days = new Set(
    trades.map(t => new Date(t.created_at).toISOString().split('T')[0])
  );
  return days.size;
}

export function calculateWinRate(trades: PacificaTrade[]): number {
  if (trades.length === 0) return 0;
  const wins = trades.filter(t => parseFloat(t.pnl) > 0).length;
  return (wins / trades.length) * 100;
}

export function getTodayTrades(trades: PacificaTrade[]): PacificaTrade[] {
  const todayStart = new Date();
  todayStart.setUTCHours(0, 0, 0, 0);
  return trades.filter(t => t.created_at >= todayStart.getTime());
}

export function calculateTodayPeakEquity(
  equityAtStartOfDay: number,
  todayTrades: PacificaTrade[]
): number {
  let peak = equityAtStartOfDay;
  let running = equityAtStartOfDay;
  for (const trade of todayTrades) {
    running += parseFloat(trade.pnl);
    if (running > peak) peak = running;
  }
  return peak;
}

export function calculateTotalVolume(trades: PacificaTrade[]): number {
  return trades.reduce(
    (sum, t) => sum + parseFloat(t.amount) * parseFloat(t.price), 0
  );
}
```

### `lib/evaluation/engine.ts`

```typescript
import { createClient } from '@supabase/supabase-js';
import { pacificaClient } from '@/lib/pacifica/client';
import {
  calculateCumulativePnl, calculatePeakEquity, calculateTotalDrawdown,
  calculateDailyDrawdown, calculateProfitPct, countTradingDays,
  calculateWinRate, calculateTotalVolume, getTodayTrades, calculateTodayPeakEquity,
} from './calculator';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function evaluateChallenge(challenge: {
  id: string; wallet_address: string; tier_id: string;
  simulated_capital: number; profit_target_pct: number;
  max_total_drawdown_pct: number; max_daily_drawdown_pct: number;
  min_trading_days: number; started_at: string; deadline_at: string;
}): Promise<{
  status: 'active' | 'passed' | 'failed';
  metrics: Record<string, number>;
  failureReason?: string;
}> {
  const startTime = new Date(challenge.started_at).getTime();
  const deadline = new Date(challenge.deadline_at);

  // Fetch all challenge trades from Pacifica
  const { data: tradeData } = await pacificaClient.getTradesByBuilderCode(
    challenge.wallet_address,
    process.env.BUILDER_CODE!,
    startTime
  );
  const trades = tradeData ?? [];

  const capital = challenge.simulated_capital;
  const cumulativePnl = calculateCumulativePnl(trades);
  const currentEquity = capital + cumulativePnl;
  const peakEquity = calculatePeakEquity(capital, trades);

  const todayTrades = getTodayTrades(trades);
  const equityBeforeToday = capital + calculateCumulativePnl(
    trades.filter(t => !todayTrades.includes(t))
  );
  const peakEquityToday = calculateTodayPeakEquity(equityBeforeToday, todayTrades);

  const metrics = {
    currentEquity,
    cumulativePnl,
    profitPct: calculateProfitPct(capital, currentEquity),
    peakEquity,
    totalDrawdownPct: calculateTotalDrawdown(capital, peakEquity, currentEquity),
    dailyDrawdownPct: calculateDailyDrawdown(capital, peakEquityToday, currentEquity),
    tradingDays: countTradingDays(trades),
    totalTrades: trades.length,
    totalVolume: calculateTotalVolume(trades),
    winRate: calculateWinRate(trades),
  };

  let status: 'active' | 'passed' | 'failed' = 'active';
  let failureReason: string | undefined;

  if (metrics.dailyDrawdownPct > challenge.max_daily_drawdown_pct) {
    status = 'failed';
    failureReason = 'daily_drawdown';
  } else if (metrics.totalDrawdownPct > challenge.max_total_drawdown_pct) {
    status = 'failed';
    failureReason = 'total_drawdown';
  } else if (new Date() > deadline) {
    if (
      metrics.profitPct >= challenge.profit_target_pct &&
      metrics.tradingDays >= challenge.min_trading_days
    ) {
      status = 'passed';
    } else {
      status = 'failed';
      failureReason = 'deadline';
    }
  } else if (
    metrics.profitPct >= challenge.profit_target_pct &&
    metrics.tradingDays >= challenge.min_trading_days
  ) {
    status = 'passed';
  }

  // Persist to Supabase
  await supabase.from('challenges').update({
    current_equity: metrics.currentEquity,
    cumulative_pnl: metrics.cumulativePnl,
    profit_pct: metrics.profitPct,
    peak_equity: metrics.peakEquity,
    total_drawdown_pct: metrics.totalDrawdownPct,
    daily_drawdown_pct: metrics.dailyDrawdownPct,
    trading_days: metrics.tradingDays,
    total_trades: metrics.totalTrades,
    total_volume: metrics.totalVolume,
    win_rate: metrics.winRate,
    last_evaluated_at: new Date().toISOString(),
    status,
    ...(status !== 'active' && { completed_at: new Date().toISOString() }),
    ...(failureReason && { failure_reason: failureReason }),
    updated_at: new Date().toISOString(),
  }).eq('id', challenge.id);

  // Create certificate if passed
  if (status === 'passed') {
    await createCertificate(challenge, metrics);
  }

  return { status, metrics, failureReason };
}

export async function runEvaluationCycle() {
  const { data: active } = await supabase
    .from('challenges').select('*').eq('status', 'active');

  if (!active?.length) return { evaluated: 0, passed: 0, failed: 0, errors: 0 };

  let passed = 0, failed = 0, errors = 0;

  await Promise.allSettled(
    active.map(async (c) => {
      try {
        const { status } = await evaluateChallenge(c);
        if (status === 'passed') passed++;
        if (status === 'failed') failed++;
      } catch (err) {
        console.error(`Eval failed for ${c.id}:`, err);
        errors++;
      }
    })
  );

  return { evaluated: active.length, passed, failed, errors };
}

async function createCertificate(
  challenge: { id: string; wallet_address: string; tier_id: string; started_at: string; simulated_capital: number },
  metrics: Record<string, number>
) {
  const { data: existing } = await supabase
    .from('certificates').select('id').eq('challenge_id', challenge.id).single();
  if (existing) return;

  const daysToComplete = Math.ceil(
    (Date.now() - new Date(challenge.started_at).getTime()) / 86400000
  );
  const certData = `${challenge.id}:${challenge.wallet_address}:${metrics.profitPct.toFixed(2)}`;
  const hash = Buffer.from(certData).toString('base64');

  await supabase.from('certificates').insert({
    challenge_id: challenge.id,
    wallet_address: challenge.wallet_address,
    tier_id: challenge.tier_id,
    final_pnl_pct: metrics.profitPct,
    final_equity: metrics.currentEquity,
    total_trades: metrics.totalTrades,
    total_volume: metrics.totalVolume,
    win_rate: metrics.winRate,
    trading_days: metrics.tradingDays,
    days_to_complete: daysToComplete,
    certificate_hash: hash,
  });
}
```

---

## 10. Privy Auth Integration

### `app/providers.tsx`

```typescript
'use client';
import { PrivyProvider } from '@privy-io/react-auth';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'sonner';

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 10_000, retry: 2 } },
});

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <PrivyProvider
        appId={process.env.NEXT_PUBLIC_PRIVY_APP_ID!}
        config={{
          loginMethods: ['email', 'google', 'twitter', 'wallet'],
          appearance: {
            theme: 'dark',
            accentColor: '#06b6d4',
            landingHeader: 'Pacifica Funded Challenges',
            loginMessage: 'Prove your trading skills. Earn your certificate.',
          },
          embeddedWallets: {
            createOnLogin: 'users-without-wallets',
            noPromptOnSignature: false,
          },
        }}
      >
        {children}
        <Toaster position="bottom-right" richColors />
      </PrivyProvider>
    </QueryClientProvider>
  );
}
```

### `hooks/useAuth.ts`

```typescript
import { usePrivy, useWallets } from '@privy-io/react-auth';
import { useRouter } from 'next/navigation';

export function useAuth() {
  const { ready, authenticated, user, login, logout } = usePrivy();
  const { wallets } = useWallets();
  const router = useRouter();
  const wallet = wallets.find(w => w.walletClientType === 'privy') ?? wallets[0];
  return {
    ready, authenticated, user,
    wallet, walletAddress: wallet?.address ?? null,
    isLoading: !ready,
    login,
    logout: async () => { await logout(); router.push('/'); },
  };
}
```

### `app/(app)/layout.tsx` — Auth Guard

```typescript
'use client';
import { usePrivy } from '@privy-io/react-auth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Navbar } from '@/components/layout/Navbar';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { ready, authenticated } = usePrivy();
  const router = useRouter();

  useEffect(() => {
    if (ready && !authenticated) router.replace('/login');
  }, [ready, authenticated, router]);

  if (!ready || !authenticated) return null;

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}
```

---

## 11. Fuul Referral Integration

Add `FuulProvider` wrapping children in `app/providers.tsx`:

```typescript
import { FuulProvider } from '@fuul/web-sdk';
// Wrap children: <FuulProvider apiKey={process.env.NEXT_PUBLIC_FUUL_PROJECT_ID!}>
```

Track key events:

```typescript
// lib/fuul/events.ts
// Call trackChallengeStart when user starts a challenge (main conversion event)
// Call trackChallengePass when challenge is passed
// Call trackReferralVisit on landing page if ?ref= param is present
```

`app/(app)/referral/page.tsx` shows:
- User's unique referral link (Fuul SDK `getReferralLink`)
- Stats: total referrals, active challengers from referrals
- Top referrers leaderboard
- Share buttons: Twitter, Telegram, copy link

---

## 12. Claude AI Integration

### AI Performance Analysis — `app/api/ai/analysis/route.ts`

```typescript
import Anthropic from '@anthropic-ai/sdk';
import { NextRequest, NextResponse } from 'next/server';

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY! });

export async function POST(request: NextRequest) {
  const { challenge, trades } = await request.json();

  const response = await client.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 600,
    messages: [{
      role: 'user',
      content: `Analyze this funded challenge performance and return JSON only.

CHALLENGE: Tier=${challenge.tier_id}, Capital=$${challenge.simulated_capital}
STATUS: ${challenge.status}
METRICS:
- P&L: ${challenge.profit_pct?.toFixed(2)}% (target: +${challenge.profit_target_pct}%)
- Max drawdown: ${challenge.total_drawdown_pct?.toFixed(2)}% (limit: ${challenge.max_total_drawdown_pct}%)
- Daily drawdown: ${challenge.daily_drawdown_pct?.toFixed(2)}% (limit: ${challenge.max_daily_drawdown_pct}%)
- Win rate: ${challenge.win_rate?.toFixed(1)}%
- Trades: ${challenge.total_trades}, Days: ${challenge.trading_days}

LAST 10 TRADES: ${JSON.stringify(trades?.slice(-10) ?? [])}

Return ONLY this JSON:
{"headline":"one powerful sentence","grade":"A+|A|B|C|D|F","strengths":["s1","s2"],"risks":["r1","r2"],"top_tip":"single most important tip","forecast":"brief pass/fail forecast"}`
    }],
  });

  const text = response.content[0].type === 'text' ? response.content[0].text : '{}';
  const analysis = JSON.parse(text.replace(/```json|```/g, '').trim());
  return NextResponse.json({ analysis });
}
```

### AI Coach Streaming — `app/api/ai/coach/route.ts`

```typescript
import Anthropic from '@anthropic-ai/sdk';
import { NextRequest } from 'next/server';

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY! });

export async function POST(request: NextRequest) {
  const { messages, challenge, positions } = await request.json();

  const system = `You are an expert trading coach for Pacifica Funded Challenges.
Help traders pass their funded challenge without breaching rules.

CURRENT CHALLENGE:
- Tier: ${challenge?.tier_id ?? 'unknown'}, Status: ${challenge?.status ?? 'unknown'}
- P&L: ${challenge?.profit_pct?.toFixed(2) ?? 0}% / target +${challenge?.profit_target_pct ?? 10}%
- Daily drawdown: ${challenge?.daily_drawdown_pct?.toFixed(2) ?? 0}% / ${challenge?.max_daily_drawdown_pct ?? 5}% limit
- Total drawdown: ${challenge?.total_drawdown_pct?.toFixed(2) ?? 0}% / ${challenge?.max_total_drawdown_pct ?? 10}% limit
- Days left: ${challenge?.deadline_at ? Math.ceil((new Date(challenge.deadline_at).getTime() - Date.now()) / 86400000) : 'unknown'}

OPEN POSITIONS: ${positions?.map((p: { symbol: string; side: string; amount: string; entry_price: string }) => 
  `${p.symbol} ${p.side === 'bid' ? 'LONG' : 'SHORT'} ${p.amount}@$${p.entry_price}`
).join(', ') ?? 'none'}

Be concise (max 120 words). Warn strongly if daily drawdown >60% of limit.`;

  const stream = await client.messages.stream({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 400,
    system,
    messages,
  });

  const encoder = new TextEncoder();
  const readable = new ReadableStream({
    async start(controller) {
      for await (const chunk of stream) {
        if (chunk.type === 'content_block_delta' && chunk.delta.type === 'text_delta') {
          controller.enqueue(encoder.encode(chunk.delta.text));
        }
      }
      controller.close();
    },
  });

  return new Response(readable, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
```

---

## 13. WebSocket — Real-time Price Feed

### `lib/pacifica/websocket.ts`

```typescript
type Handler = (data: Record<string, unknown>) => void;

class PacificaWebSocketManager {
  private ws: WebSocket | null = null;
  private handlers = new Map<string, Set<Handler>>();
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null;
  private shouldConnect = false;

  connect() {
    this.shouldConnect = true;
    this._connect();
  }

  private _connect() {
    if (typeof window === 'undefined') return;
    this.ws = new WebSocket(process.env.NEXT_PUBLIC_PACIFICA_WS_URL!);

    this.ws.onopen = () => {
      this.handlers.forEach((_, channel) => this._send({ type: 'subscribe', channel }));
    };

    this.ws.onmessage = (event) => {
      try {
        const msg = JSON.parse(event.data);
        const channel = msg.channel ?? msg.type ?? '';
        this.handlers.get(channel)?.forEach(h => h(msg));
      } catch {}
    };

    this.ws.onclose = () => {
      if (this.shouldConnect) this.reconnectTimer = setTimeout(() => this._connect(), 3000);
    };
  }

  subscribe(channel: string, handler: Handler): () => void {
    if (!this.handlers.has(channel)) {
      this.handlers.set(channel, new Set());
      this._send({ type: 'subscribe', channel });
    }
    this.handlers.get(channel)!.add(handler);
    return () => {
      const set = this.handlers.get(channel);
      set?.delete(handler);
      if (set?.size === 0) {
        this.handlers.delete(channel);
        this._send({ type: 'unsubscribe', channel });
      }
    };
  }

  private _send(msg: object) {
    if (this.ws?.readyState === WebSocket.OPEN) this.ws.send(JSON.stringify(msg));
  }

  disconnect() {
    this.shouldConnect = false;
    if (this.reconnectTimer) clearTimeout(this.reconnectTimer);
    this.ws?.close();
  }
}

export const pacificaWs = new PacificaWebSocketManager();
```

### `hooks/usePriceStream.ts`

```typescript
import { useEffect, useState } from 'react';
import { pacificaWs } from '@/lib/pacifica/websocket';

export function usePriceStream(symbol: string | null) {
  const [price, setPrice] = useState<number | null>(null);
  useEffect(() => {
    if (!symbol) return;
    return pacificaWs.subscribe(`prices:${symbol}`, (data) => {
      if (data.price) setPrice(parseFloat(data.price as string));
    });
  }, [symbol]);
  return price;
}
```

---

## 14. Page-by-Page Implementation

### Landing Page `app/page.tsx` (Public)

```
Hero section:
  Heading: "Prove Your Trading Edge"
  Subheading: "Join Pacifica Funded Challenges — pass a prop-style evaluation
    and earn your certificate on the fastest on-chain perps exchange."
  CTAs: [Start Challenge] [View Leaderboard]
  Live stats bar: "N active challenges · $X volume traded · N certificates issued"

How It Works (3 steps):
  1. Connect your wallet (Privy — email OK, no MetaMask needed)
  2. Pick a challenge tier (Starter / Pro / Elite)
  3. Trade and earn your certificate

Challenge Tiers (3 cards):
  Each: tier name, simulated capital, profit target, drawdown limit, duration, CTA
  Pro card highlighted "Most Popular"

Live Leaderboard Preview:
  Top 5 rows. Blur rows 4-5. Overlay: "Sign in to see full leaderboard"

Recent Certificates:
  3 most recent (wallet truncated, tier badge, P&L achieved)

Footer: GitHub · Pacifica · Built for Hackathon 2026
```

### Dashboard `app/(app)/dashboard/page.tsx`

```
NO ACTIVE CHALLENGE STATE:
  EmptyState: "No active challenge"
  CTA button: "Start a Challenge" -> /challenges
  Past challenges table (if any)

ACTIVE CHALLENGE STATE:
  Top: ChallengeStatusBanner (tier + status pill + countdown)

  4 StatCards:
    Current P&L: +X.XX% (green/red)
    Daily Drawdown: X.XX% / X% limit (amber if >60% of limit)
    Total Drawdown: X.XX% / X% limit
    Days Remaining: N days

  RulesPanel (2x2 grid):
    Profit Target progress bar (green, fill = current/target%)
    Daily Drawdown bar (green->amber->red based on % of limit used)
    Total Drawdown bar (same logic)
    Trading Days bar (gray, fill = current/minimum)

  EquityChart (full width):
    Recharts LineChart, equity over time
    Dashed green line: profit target level
    Dashed red line: max drawdown level (minimum allowed equity)
    X axis: dates, Y axis: $ equity

  AI Performance Analysis card:
    Shows PerformanceAnalysis component
    "Refresh" button -> calls /api/ai/analysis

  TradeLog: last 10 trades table
    Columns: Symbol | Side | Amount | Price | P&L | Time

  EvaluationTicker: "Last evaluated X seconds ago" (live countdown)

FLOATING: CoachWidget (bottom-right)
```

### Challenge Browser `app/(app)/challenges/page.tsx`

```
Warning if user has active challenge: "You have an active challenge"
Link to dashboard

Heading: "Choose Your Challenge"
TierSelector: 3 TierCards side by side

Each TierCard shows:
  Tier name + color accent + simulated capital (large)
  Profit target (green badge)
  Max drawdown (red badge), max daily drawdown
  Min trading days + duration
  "Start Challenge" CTA button

FAQ Accordion:
  What is a funded challenge?
  How is P&L calculated?
  What counts as a trading day?
  What if I breach drawdown?
  Are my funds at risk? (No — testnet only)
  How does builder code work?
```

### Trading Terminal `app/(app)/trade/page.tsx`

```
Desktop grid layout:
  Left 25%: OrderBook (live bids/asks from WebSocket)
  Center 50%: PriceChart (TradingView lightweight-charts candlestick)
  Right 25%: OrderPanel (market + limit tabs)

Bottom tabs: [Open Positions] [Open Orders] [Trade History] [Funding History]
Top bar: MarketSelector + live price + 24h change + funding rate

CRITICAL: BuilderCodeBadge in OrderPanel header
  Green: "Trading via FUNDEDPAC" if builder code approved
  Red: "Approve to Trade" if not approved — clicking opens approval modal
  User CANNOT place order without approving builder code first
```

### Leaderboard `app/(app)/leaderboard/page.tsx`

```
Filters: Tier (All/Starter/Pro/Elite) | Status (All/Active/Passed) | Period

Table columns: Rank | Trader | Tier | Status | P&L % | Drawdown | Win Rate | Trades

Top 3 rows: gold/silver/bronze highlight + medal icon
Current user row: highlighted with border
Passed rows: show certificate icon

Clicking any row -> /profile/[wallet]
```

### Trader Profile `app/(app)/profile/[wallet]/page.tsx`

```
Header: wallet address + join date + challenge count
Certificates grid: all earned certificates as cards
  Each: tier badge, P&L achieved, date, "Verify" link
Stats: total challenges, pass rate, best P&L, favorite symbol
Challenge history table: status + P&L + tier + duration
```

### Certificate Page `app/(app)/certificate/[challengeId]/page.tsx`

```
CertificateCard (white background for download/sharing):
  "PACIFICA FUNDED CHALLENGES" header
  "Certificate of Achievement"
  Trader wallet address
  Tier badge
  "Successfully passed the [Tier] Challenge"
  Stats: Final P&L | Days to complete | Total volume | Win rate
  Date issued | Certificate hash

Actions:
  [Download PNG] — html2canvas capture
  [Share on Twitter] — pre-filled tweet
  [Copy Link]

Twitter share text:
"I just passed the Pacifica Funded Challenges [Tier] evaluation!

+[X]% profit in [N] days on @PacificaFi
[Win rate]% win rate · [N] trades

Verify: [URL]

#PacificaFunded #DeFiTrading"
```

---

## 15. All Components

### `components/challenge/RuleProgress.tsx`

```typescript
interface RuleProgressProps {
  label: string;
  current: number;
  target: number;
  type: 'profit' | 'drawdown' | 'days';
  unit?: string;
  inverse?: boolean;
}
// Profit: green fill. Progress = current/target.
// Drawdown: green<50% limit, amber 50-75%, red>75%.
// Days: gray fill. Progress = current/minimum.
// Shows label, current value, target, progress bar (shadcn Progress as base).
```

### `components/challenge/EquityChart.tsx`

```typescript
// Recharts LineChart with responsive container
// Data: challenge_daily_snapshots for this challenge
// Lines:
//   Equity line (blue, main)
//   Target line (green dashed, at starting_capital * (1 + profit_target_pct/100))
//   Danger line (red dashed, at starting_capital * (1 - max_total_drawdown_pct/100))
// Tooltip: equity, daily P&L, drawdown % on hover
// X: dates formatted "Apr 12". Y: "$XX,XXX"
```

### `components/challenge/TierCard.tsx`

```typescript
interface TierCardProps {
  tier: ChallengeTier;
  isPopular?: boolean;
  isDisabled?: boolean;   // grayed if user has active challenge
  onSelect: (tierId: string) => void;
}
// Color accent bar at top matching tier.color
// Capital displayed large (font-mono)
// Green badge: profit target. Red badge: max drawdown.
// framer-motion subtle scale on hover
```

### `components/certificate/CertificateCard.tsx`

```typescript
// White background — designed for screenshot/download
// NOT dark mode for this component
// ref prop for html2canvas capture
// When forCapture=true, hide all interactive buttons
// Content: see certificate page description above
```

### `components/ai/CoachWidget.tsx`

```typescript
// Closed: circular button bottom-right, AI icon + "Coach"
// Open: 400x500px card (NOT fixed position, use relative parent)
//   Header + close button
//   Scrollable messages (ScrollArea)
//   Suggested prompt chips: "Am I on track?", "Drawdown risk?", "Analyze my trades"
//   Input + send button
// Messages: user right-aligned, AI left-aligned
// Streaming: read chunks append to last AI message
// State in Zustand: messages, isOpen, isStreaming
```

### `components/shared/CountdownTimer.tsx`

```typescript
interface CountdownTimerProps {
  deadline: string;  // ISO date string
  onExpired?: () => void;
}
// >7 days: "X days Y hrs"
// 1-7 days: "X days Y hrs Z min" — amber color
// <24h: "HH:MM:SS" — red color, updates every second
// Expired: "Expired" — calls onExpired
```

### `components/shared/StatCard.tsx`

```typescript
interface StatCardProps {
  label: string;
  value: string | number;
  sub?: string;           // small subtext below value
  color?: 'default' | 'green' | 'red' | 'amber';
}
// shadcn Card base
// label: muted 12px uppercase
// value: 24px font-mono font-medium, colored
// sub: 11px muted
```

---

## 16. All API Routes

### `app/api/challenges/route.ts`

```typescript
// GET ?wallet=0x... — returns user's challenges (active first, then history)
// GET ?status=active&limit=50 — for leaderboard
// POST body: { wallet_address, tier_id }
//   Validates: no existing active challenge for this wallet
//   Creates challenge with deadline = NOW() + tier.duration_days
//   Returns: { challenge_id }
```

### `app/api/evaluation/cron/route.ts` — CRITICAL

```typescript
import { runEvaluationCycle } from '@/lib/evaluation/engine';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const auth = request.headers.get('authorization');
  if (auth !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const result = await runEvaluationCycle();
  return NextResponse.json(result);
}
```

`vercel.json`:
```json
{
  "crons": [{ "path": "/api/evaluation/cron", "schedule": "*/1 * * * *" }]
}
```

### `app/api/pacifica/[...path]/route.ts` — Proxy

```typescript
// GET: forwards to Pacifica testnet, caches in Redis for 5 seconds
// POST: forwards without cache
// Rate limit: 60 req/min per IP (Upstash Ratelimit)
// Always adds CORS headers
```

### `app/api/certificate/[challengeId]/route.ts`

```typescript
// GET: validates challenge.status === 'passed' and certificate exists
// Returns: certificate + tier + challenge data for rendering
```

---

## 17. Certificate System

### `lib/certificate/generator.ts`

```typescript
export interface CertificateData {
  certificateId: string;
  walletAddress: string;
  walletTruncated: string;      // "0x1234...5678"
  tierName: string;
  tierColor: string;
  finalPnlPct: number;
  finalPnlFormatted: string;    // "+12.47%"
  startingCapital: number;
  profitAmount: number;
  totalTrades: number;
  totalVolume: number;
  totalVolumeFormatted: string; // "$142,000" or "$1.24M"
  winRate: number;
  tradingDays: number;
  daysToComplete: number;
  issuedAt: string;             // "April 15, 2026"
  certificateHash: string;
  verificationUrl: string;
}
```

### Download as PNG

```typescript
// components/certificate/CertificateDownload.tsx
import html2canvas from 'html2canvas';

export async function downloadCertificate(ref: React.RefObject<HTMLDivElement>) {
  const canvas = await html2canvas(ref.current!, {
    backgroundColor: '#ffffff',
    scale: 2,          // 2x for retina quality
    useCORS: true,
    logging: false,
  });
  const link = document.createElement('a');
  link.download = `pacifica-certificate-${Date.now()}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
```

---

## 18. Zustand State Management

### `store/challenge.ts`

```typescript
import { create } from 'zustand';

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
```

### `store/ui.ts`

```typescript
import { create } from 'zustand';

interface UIState {
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  coachOpen: boolean;
  toggleCoach: () => void;
  selectedSymbol: string;
  setSelectedSymbol: (s: string) => void;
}

export const useUIStore = create<UIState>((set) => ({
  sidebarOpen: true,
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  coachOpen: false,
  toggleCoach: () => set((s) => ({ coachOpen: !s.coachOpen })),
  selectedSymbol: 'BTC',
  setSelectedSymbol: (symbol) => set({ selectedSymbol: symbol }),
}));
```

---

## 19. Design System & Styling

### `tailwind.config.ts`

```typescript
import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: ['./pages/**/*.{ts,tsx}','./components/**/*.{ts,tsx}','./app/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: { DEFAULT: 'hsl(var(--primary))', foreground: 'hsl(var(--primary-foreground))' },
        secondary: { DEFAULT: 'hsl(var(--secondary))', foreground: 'hsl(var(--secondary-foreground))' },
        destructive: { DEFAULT: 'hsl(var(--destructive))', foreground: 'hsl(var(--destructive-foreground))' },
        muted: { DEFAULT: 'hsl(var(--muted))', foreground: 'hsl(var(--muted-foreground))' },
        accent: { DEFAULT: 'hsl(var(--accent))', foreground: 'hsl(var(--accent-foreground))' },
        card: { DEFAULT: 'hsl(var(--card))', foreground: 'hsl(var(--card-foreground))' },
        bull: '#22c55e',
        bear: '#ef4444',
        warn: '#f59e0b',
        pacifica: '#06b6d4',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Menlo', 'monospace'],
      },
      keyframes: {
        'accordion-down': { from: { height: '0' }, to: { height: 'var(--radix-accordion-content-height)' } },
        'accordion-up': { from: { height: 'var(--radix-accordion-content-height)' }, to: { height: '0' } },
        'flash-green': { '0%,100%': { background: 'transparent' }, '50%': { background: 'rgba(34,197,94,0.1)' } },
        'flash-red': { '0%,100%': { background: 'transparent' }, '50%': { background: 'rgba(239,68,68,0.1)' } },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'flash-green': 'flash-green 0.4s ease-in-out',
        'flash-red': 'flash-red 0.4s ease-in-out',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
export default config;
```

### `app/globals.css`

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 222 47% 5%;
    --foreground: 210 40% 96%;
    --card: 222 47% 8%;
    --card-foreground: 210 40% 96%;
    --popover: 222 47% 8%;
    --popover-foreground: 210 40% 96%;
    --primary: 188 91% 43%;
    --primary-foreground: 222 47% 5%;
    --secondary: 215 28% 15%;
    --secondary-foreground: 210 40% 96%;
    --muted: 215 28% 15%;
    --muted-foreground: 215 16% 55%;
    --accent: 215 28% 18%;
    --accent-foreground: 210 40% 96%;
    --destructive: 0 62% 40%;
    --destructive-foreground: 210 40% 96%;
    --border: 215 28% 14%;
    --input: 215 28% 14%;
    --ring: 188 91% 43%;
    --radius: 0.5rem;
  }
}

@layer base {
  * { @apply border-border; }
  body { @apply bg-background text-foreground font-sans antialiased; }
}

.font-num {
  font-family: 'JetBrains Mono', monospace;
  font-feature-settings: "tnum" 1;
  font-variant-numeric: tabular-nums;
}

.text-bull { color: #22c55e; }
.text-bear { color: #ef4444; }
.text-warn { color: #f59e0b; }

/* Certificate page always white */
.certificate-page { background: #ffffff; color: #111827; }
```

### Design Principles

1. Dark theme everywhere except the certificate page (white for printing/sharing)
2. Cyan #06b6d4 for primary interactive elements
3. Green #22c55e = profit, long, pass, success
4. Red #ef4444 = loss, short, fail, danger
5. Amber #f59e0b = warning, drawdown approaching limit
6. JetBrains Mono for ALL numbers
7. Animate value changes: flash-green / flash-red CSS animation
8. shadcn/ui components as the base
9. Mobile responsive: collapsible sidebar, bottom nav on mobile

---

## 20. Deployment — Vercel

### `vercel.json`

```json
{
  "framework": "nextjs",
  "crons": [
    { "path": "/api/evaluation/cron", "schedule": "*/1 * * * *" }
  ]
}
```

### `next.config.ts`

```typescript
import type { NextConfig } from 'next';
const nextConfig: NextConfig = {
  experimental: { serverActions: { allowedOrigins: ['localhost:3000'] } },
  images: { domains: ['api.dicebear.com'] },
};
export default nextConfig;
```

### Steps

```bash
npm i -g vercel
vercel login
vercel link
# Add all env vars:
vercel env add ANTHROPIC_API_KEY production
vercel env add PRIVY_APP_SECRET production
vercel env add SUPABASE_SERVICE_ROLE_KEY production
vercel env add UPSTASH_REDIS_REST_TOKEN production
vercel env add BUILDER_PRIVATE_KEY production
vercel env add CRON_SECRET production
# Deploy:
vercel --prod
```

---

## 21. Submission Checklist

### Builder Code (Most Critical)

- [ ] Builder code FUNDEDPAC registered and approved by Pacifica team (do this DAY 1)
- [ ] Every market order includes `builder_code: FUNDEDPAC` in signed payload
- [ ] Every limit order includes `builder_code: FUNDEDPAC` in signed payload
- [ ] `GET /builder/trades?builder_code=FUNDEDPAC` shows trades from platform
- [ ] User cannot trade without first approving builder code

### Core Functionality

- [ ] Privy login with email works (no MetaMask needed)
- [ ] All 3 tiers (Starter/Pro/Elite) can be started
- [ ] Evaluation cron runs and updates challenge metrics in Supabase
- [ ] PASS condition correctly detected
- [ ] FAIL on daily drawdown breach correctly detected
- [ ] FAIL on total drawdown breach correctly detected
- [ ] Certificate generated and visible when challenge passes
- [ ] Certificate downloadable as PNG
- [ ] Certificate Twitter share button with pre-filled text
- [ ] Leaderboard shows ranked participants
- [ ] AI Coach responds with challenge-context answers
- [ ] AI Performance Analysis generates on dashboard
- [ ] CountdownTimer shows correct remaining time
- [ ] EvaluationTicker shows time since last evaluation

### Demo Day Prep

- [ ] At least 5 real trades executed via platform on testnet
- [ ] At least 1 challenge in "passed" state (run one in advance on testnet)
- [ ] Certificate page ready to show
- [ ] Leaderboard has at least 3 entries
- [ ] Demo video (3-5 min):
  - Landing page + live stats
  - Privy email login (no MetaMask)
  - Approve builder code + start Pro challenge
  - Place a trade (show BuilderCodeBadge)
  - Dashboard with live P&L and rule bars
  - AI Coach interaction
  - Show a completed certificate
  - Leaderboard
  - Show builder code volume in Pacifica API

### Submission Materials

- [ ] Deployed URL on Vercel (publicly accessible)
- [ ] GitHub repo is PUBLIC
- [ ] README: problem, solution, tech stack, setup, deployed URL, builder code name
- [ ] Demo video: YouTube (unlisted) or Loom
- [ ] Submitted via: https://forms.gle/zYm9ZBH1SoUE9t9o7 before April 16 23:59 UTC

---

## 22. Quick Start Commands

```bash
# 1. Create project
npx create-next-app@latest pacifica-funded-challenges \
  --typescript --tailwind --app --src-dir=false --import-alias="@/*"

cd pacifica-funded-challenges

# 2. Install all dependencies
npm install \
  @privy-io/react-auth @privy-io/server-auth \
  @fuul/web-sdk \
  @supabase/supabase-js @supabase/ssr \
  @upstash/redis @upstash/ratelimit \
  @anthropic-ai/sdk \
  swr @tanstack/react-query zustand \
  tweetnacl bs58 \
  recharts lightweight-charts \
  date-fns numeral zod sonner axios uuid \
  html2canvas jspdf \
  framer-motion \
  class-variance-authority clsx tailwind-merge tailwindcss-animate \
  lucide-react

npm install -D @types/numeral @types/uuid @types/bs58

# 3. Setup shadcn/ui
npx shadcn@latest init
# Style: Default | Base color: Slate | CSS variables: Yes

# 4. Install all shadcn components
npx shadcn@latest add \
  button card dialog dropdown-menu input label select separator \
  skeleton table tabs toast tooltip badge avatar progress sheet \
  scroll-area switch slider popover command alert alert-dialog \
  accordion collapsible hover-card

# 5. Create .env.local (Section 4)

# 6. Run SQL from Section 8 in Supabase SQL Editor

# 7. Register builder code FUNDEDPAC with Pacifica (ops@pacifica.fi)

# 8. Start development
npm run dev

# 9. Deploy when ready
vercel --prod
```

---

*Document prepared for Pacifica Hackathon 2026.*  
*Deadline: April 16, 2026 · Track: Social & Gamification (Track 3).*  
*Official Pacifica idea: "Build funded challenge platform"*  
*Pacifica API docs: https://docs.pacifica.fi*
