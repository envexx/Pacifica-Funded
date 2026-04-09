'use client';

import { useEffect, useState } from 'react';
import { pacificaWs } from '@/lib/pacifica/websocket';

interface OrderBookLevel {
  price: number;
  size: number;
}

interface OrderBookProps {
  symbol: string;
}

export function OrderBook({ symbol }: OrderBookProps) {
  const [asks, setAsks] = useState<OrderBookLevel[]>([]);
  const [bids, setBids] = useState<OrderBookLevel[]>([]);

  useEffect(() => {
    pacificaWs.connect();
    const unsub = pacificaWs.subscribe(`orderbook:${symbol}`, (data) => {
      if (data.asks) {
        setAsks(
          (data.asks as [number, number][])
            .slice(0, 10)
            .map(([price, size]) => ({ price, size }))
        );
      }
      if (data.bids) {
        setBids(
          (data.bids as [number, number][])
            .slice(0, 10)
            .map(([price, size]) => ({ price, size }))
        );
      }
    });
    return unsub;
  }, [symbol]);

  const maxSize = Math.max(
    ...asks.map((a) => a.size),
    ...bids.map((b) => b.size),
    1
  );

  return (
    <div className="h-full flex flex-col border-r border-border text-xs font-mono">
      <div className="px-3 py-2 border-b border-border flex justify-between text-muted-foreground">
        <span>Price</span>
        <span>Size</span>
      </div>

      {/* Asks (sell side) — reversed so lowest ask at bottom */}
      <div className="flex-1 overflow-hidden flex flex-col justify-end">
        {[...asks].reverse().map((ask, i) => (
          <div
            key={i}
            className="relative flex justify-between px-3 py-0.5 text-bear"
          >
            <div
              className="absolute right-0 top-0 bottom-0 bg-bear/10"
              style={{ width: `${(ask.size / maxSize) * 100}%` }}
            />
            <span className="relative z-10">{ask.price.toLocaleString()}</span>
            <span className="relative z-10">{ask.size.toFixed(4)}</span>
          </div>
        ))}
      </div>

      {/* Spread */}
      {asks.length > 0 && bids.length > 0 && (
        <div className="px-3 py-1 border-y border-border text-muted-foreground text-center">
          {(asks[0].price - bids[0].price).toFixed(1)} spread
        </div>
      )}

      {/* Bids (buy side) */}
      <div className="flex-1 overflow-hidden">
        {bids.map((bid, i) => (
          <div
            key={i}
            className="relative flex justify-between px-3 py-0.5 text-bull"
          >
            <div
              className="absolute right-0 top-0 bottom-0 bg-bull/10"
              style={{ width: `${(bid.size / maxSize) * 100}%` }}
            />
            <span className="relative z-10">{bid.price.toLocaleString()}</span>
            <span className="relative z-10">{bid.size.toFixed(4)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
