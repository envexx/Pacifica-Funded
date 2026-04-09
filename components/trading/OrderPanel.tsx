'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { BuilderCodeBadge } from './BuilderCodeBadge';
import { useSignAndSubmit } from '@/hooks/useSignAndSubmit';
import { useAuth } from '@/hooks/useAuth';
import { useTradingStore } from '@/store/trading';
import { marketOrderPayload, limitOrderPayload } from '@/lib/pacifica/signing';
import { useQuery } from '@tanstack/react-query';

export function OrderPanel() {
  const { walletAddress } = useAuth();
  const { selectedSymbol } = useTradingStore();
  const { signAndSubmit } = useSignAndSubmit();
  const [side, setSide] = useState<'bid' | 'ask'>('bid');
  const [amount, setAmount] = useState('');
  const [price, setPrice] = useState('');
  const [leverage, setLeverage] = useState([1]);
  const [submitting, setSubmitting] = useState(false);

  // Check builder code approval
  const { data: approved } = useQuery({
    queryKey: ['builder-approval', walletAddress],
    queryFn: async () => {
      if (!walletAddress) return false;
      const res = await fetch(
        `/api/pacifica/account/builder_codes/approvals?account=${walletAddress}`
      );
      const data = await res.json();
      return (data?.data ?? []).some(
        (a: { builder_code: string }) =>
          a.builder_code === process.env.NEXT_PUBLIC_BUILDER_CODE
      );
    },
    enabled: !!walletAddress,
  });

  const placeMarketOrder = async () => {
    if (!walletAddress || !amount) return;
    setSubmitting(true);
    try {
      const payload = marketOrderPayload({ symbol: selectedSymbol, amount, side });
      const signed = await signAndSubmit(payload);
      const res = await fetch('/api/pacifica/orders/create_market', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(signed),
      });
      if (!res.ok) throw new Error('Order failed');
      toast.success(`${side === 'bid' ? 'Long' : 'Short'} order placed!`);
      setAmount('');
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Order failed');
    } finally {
      setSubmitting(false);
    }
  };

  const placeLimitOrder = async () => {
    if (!walletAddress || !amount || !price) return;
    setSubmitting(true);
    try {
      const payload = limitOrderPayload({
        symbol: selectedSymbol,
        amount,
        side,
        tick_level: parseFloat(price),
      });
      const signed = await signAndSubmit(payload);
      const res = await fetch('/api/pacifica/orders/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(signed),
      });
      if (!res.ok) throw new Error('Order failed');
      toast.success(`Limit ${side === 'bid' ? 'long' : 'short'} placed!`);
      setAmount('');
      setPrice('');
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Order failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="h-full flex flex-col border-l border-border">
      <div className="p-4 border-b border-border">
        <BuilderCodeBadge />
      </div>

      {/* Long / Short toggle */}
      <div className="p-4 border-b border-border">
        <div className="grid grid-cols-2 gap-2">
          <Button
            variant={side === 'bid' ? 'default' : 'outline'}
            className={side === 'bid' ? 'bg-bull hover:bg-bull/90 text-white' : ''}
            onClick={() => setSide('bid')}
          >
            Long
          </Button>
          <Button
            variant={side === 'ask' ? 'default' : 'outline'}
            className={side === 'ask' ? 'bg-bear hover:bg-bear/90 text-white' : ''}
            onClick={() => setSide('ask')}
          >
            Short
          </Button>
        </div>
      </div>

      <Tabs defaultValue="market" className="flex-1 flex flex-col">
        <div className="px-4 pt-4">
          <TabsList className="w-full">
            <TabsTrigger value="market" className="flex-1">Market</TabsTrigger>
            <TabsTrigger value="limit" className="flex-1">Limit</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="market" className="flex-1 px-4 pb-4 pt-3 space-y-4">
          <div>
            <Label className="text-xs text-muted-foreground">Amount</Label>
            <Input
              type="number"
              placeholder="0.001"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="mt-1 font-mono"
            />
          </div>
          <div>
            <Label className="text-xs text-muted-foreground">Leverage: {leverage[0]}x</Label>
            <Slider
              className="mt-2"
              min={1}
              max={20}
              step={1}
              value={leverage}
              onValueChange={setLeverage}
            />
          </div>
          <Button
            className="w-full"
            disabled={!amount || submitting || !approved}
            onClick={placeMarketOrder}
            style={{
              backgroundColor: side === 'bid' ? '#22c55e' : '#ef4444',
            }}
          >
            {submitting
              ? 'Placing...'
              : `Market ${side === 'bid' ? 'Long' : 'Short'}`}
          </Button>
        </TabsContent>

        <TabsContent value="limit" className="flex-1 px-4 pb-4 pt-3 space-y-4">
          <div>
            <Label className="text-xs text-muted-foreground">Price</Label>
            <Input
              type="number"
              placeholder="65000"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="mt-1 font-mono"
            />
          </div>
          <div>
            <Label className="text-xs text-muted-foreground">Amount</Label>
            <Input
              type="number"
              placeholder="0.001"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="mt-1 font-mono"
            />
          </div>
          <Button
            className="w-full"
            disabled={!amount || !price || submitting || !approved}
            onClick={placeLimitOrder}
            style={{
              backgroundColor: side === 'bid' ? '#22c55e' : '#ef4444',
            }}
          >
            {submitting
              ? 'Placing...'
              : `Limit ${side === 'bid' ? 'Long' : 'Short'}`}
          </Button>
        </TabsContent>
      </Tabs>
    </div>
  );
}
