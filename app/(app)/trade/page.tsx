'use client';

import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { OrderBook } from '@/components/trading/OrderBook';
import { PriceChart } from '@/components/trading/PriceChart';
import { OrderPanel } from '@/components/trading/OrderPanel';
import { PositionTable } from '@/components/trading/PositionTable';
import { MarketSelector } from '@/components/trading/MarketSelector';
import { FundingRate } from '@/components/trading/FundingRate';
import { usePriceStream } from '@/hooks/usePriceStream';
import { useTradingStore } from '@/store/trading';
import { useTradeHistory } from '@/hooks/useTradeHistory';

export default function TradePage() {
  const { selectedSymbol } = useTradingStore();
  const livePrice = usePriceStream(selectedSymbol);
  const { data: tradeHistory } = useTradeHistory(20);

  return (
    <div className="h-[calc(100vh-4rem)] flex flex-col -m-4 md:-m-6">
      {/* Top bar */}
      <div className="flex items-center gap-4 px-4 py-2 border-b border-border bg-card flex-shrink-0">
        <MarketSelector />
        <div className="flex items-center gap-2">
          {livePrice && (
            <span className="text-xl font-mono font-bold">
              ${livePrice.toLocaleString()}
            </span>
          )}
        </div>
        <FundingRate />
      </div>

      {/* Main trading area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Order book */}
        <div className="w-48 flex-shrink-0 hidden lg:block">
          <OrderBook symbol={selectedSymbol} />
        </div>

        {/* Price chart */}
        <div className="flex-1 border-l border-border">
          <PriceChart symbol={selectedSymbol} />
        </div>

        {/* Order panel */}
        <div className="w-72 flex-shrink-0">
          <OrderPanel />
        </div>
      </div>

      {/* Bottom panel */}
      <div className="flex-shrink-0 border-t border-border h-52 overflow-y-auto">
        <Tabs defaultValue="positions" className="h-full flex flex-col">
          <TabsList className="border-b border-border rounded-none bg-transparent px-4 pt-2 flex-shrink-0">
            <TabsTrigger value="positions">Open Positions</TabsTrigger>
            <TabsTrigger value="history">Trade History</TabsTrigger>
          </TabsList>
          <TabsContent value="positions" className="flex-1 overflow-auto px-4">
            <PositionTable />
          </TabsContent>
          <TabsContent value="history" className="flex-1 overflow-auto px-4">
            {(tradeHistory?.length ?? 0) === 0 ? (
              <p className="text-center py-8 text-muted-foreground text-sm">No trade history</p>
            ) : (
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-muted-foreground text-left">
                    <th className="py-2 font-medium">Symbol</th>
                    <th className="py-2 font-medium">Side</th>
                    <th className="py-2 font-medium text-right">Amount</th>
                    <th className="py-2 font-medium text-right">Price</th>
                    <th className="py-2 font-medium text-right">P&L</th>
                  </tr>
                </thead>
                <tbody>
                  {(tradeHistory ?? []).map((t) => (
                    <tr key={t.history_id} className="border-t border-border">
                      <td className="py-1.5 font-mono">{t.symbol}</td>
                      <td className="py-1.5 capitalize">{t.side.replace('_', ' ')}</td>
                      <td className="py-1.5 font-mono text-right">{t.amount}</td>
                      <td className="py-1.5 font-mono text-right">${parseFloat(t.price).toLocaleString()}</td>
                      <td className={`py-1.5 font-mono text-right ${parseFloat(t.pnl) >= 0 ? 'text-bull' : 'text-bear'}`}>
                        {parseFloat(t.pnl) >= 0 ? '+' : ''}{parseFloat(t.pnl).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
