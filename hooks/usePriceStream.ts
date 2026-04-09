import { useEffect, useState } from 'react';
import { pacificaWs } from '@/lib/pacifica/websocket';

export function usePriceStream(symbol: string | null) {
  const [price, setPrice] = useState<number | null>(null);

  useEffect(() => {
    if (!symbol) return;
    pacificaWs.connect();
    return pacificaWs.subscribe(`prices:${symbol}`, (data) => {
      if (data.price) setPrice(parseFloat(data.price as string));
    });
  }, [symbol]);

  return price;
}
