'use client';

import { useEffect, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';

interface PriceChartProps {
  symbol: string;
  interval?: string;
}

export function PriceChart({ symbol, interval = '1h' }: PriceChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<ReturnType<typeof import('lightweight-charts').createChart> | null>(null);
  const seriesRef = useRef<ReturnType<ReturnType<typeof import('lightweight-charts').createChart>['addCandlestickSeries']> | null>(null);

  const { data: klines } = useQuery({
    queryKey: ['klines', symbol, interval],
    queryFn: async () => {
      const res = await fetch(
        `/api/pacifica/klines?symbol=${symbol}&interval=${interval}&limit=200`
      );
      const data = await res.json();
      return data?.data ?? [];
    },
    staleTime: 30_000,
  });

  useEffect(() => {
    if (!containerRef.current) return;

    import('lightweight-charts').then(({ createChart, ColorType }) => {
      if (!containerRef.current) return;

      const chart = createChart(containerRef.current, {
        layout: {
          background: { type: ColorType.Solid, color: 'hsl(222, 47%, 5%)' },
          textColor: 'hsl(215, 16%, 55%)',
        },
        grid: {
          vertLines: { color: 'hsl(215, 28%, 14%)' },
          horzLines: { color: 'hsl(215, 28%, 14%)' },
        },
        width: containerRef.current.clientWidth,
        height: containerRef.current.clientHeight,
      });

      const series = chart.addCandlestickSeries({
        upColor: '#22c55e',
        downColor: '#ef4444',
        borderUpColor: '#22c55e',
        borderDownColor: '#ef4444',
        wickUpColor: '#22c55e',
        wickDownColor: '#ef4444',
      });

      chartRef.current = chart;
      seriesRef.current = series;

      const resizeObserver = new ResizeObserver(() => {
        if (containerRef.current) {
          chart.applyOptions({ width: containerRef.current.clientWidth });
        }
      });
      if (containerRef.current) resizeObserver.observe(containerRef.current);

      return () => {
        resizeObserver.disconnect();
        chart.remove();
      };
    });
  }, []);

  useEffect(() => {
    if (!seriesRef.current || !klines?.length) return;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const candleData = klines.map((k: any) => ({
      time: Math.floor(k[0] / 1000) as number,
      open: parseFloat(k[1]),
      high: parseFloat(k[2]),
      low: parseFloat(k[3]),
      close: parseFloat(k[4]),
    }));
    seriesRef.current.setData(candleData);
    chartRef.current?.timeScale().fitContent();
  }, [klines]);

  return <div ref={containerRef} className="w-full h-full" />;
}
