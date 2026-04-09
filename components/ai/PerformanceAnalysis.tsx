'use client';

import { useState } from 'react';
import { RefreshCw, TrendingUp, TrendingDown, Lightbulb, Target } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Challenge, ChallengeTrade } from '@/types';

interface Analysis {
  headline: string;
  grade: string;
  strengths: string[];
  risks: string[];
  top_tip: string;
  forecast: string;
}

const gradeColor: Record<string, string> = {
  'A+': 'text-bull', A: 'text-bull', B: 'text-blue-400', C: 'text-warn', D: 'text-bear', F: 'text-bear',
};

interface PerformanceAnalysisProps {
  challenge: Challenge;
  trades: ChallengeTrade[];
}

export function PerformanceAnalysis({ challenge, trades }: PerformanceAnalysisProps) {
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchAnalysis = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/ai/analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ challenge, trades }),
      });
      const data = await res.json();
      setAnalysis(data.analysis);
    } catch {
      // silently fail
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader className="pb-3 flex flex-row items-center justify-between">
        <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          AI Performance Analysis
        </CardTitle>
        <Button
          variant="outline"
          size="sm"
          onClick={fetchAnalysis}
          disabled={loading}
        >
          <RefreshCw className={`w-3.5 h-3.5 mr-1.5 ${loading ? 'animate-spin' : ''}`} />
          {loading ? 'Analyzing...' : analysis ? 'Refresh' : 'Analyze'}
        </Button>
      </CardHeader>

      {analysis ? (
        <CardContent className="space-y-4">
          <div className="flex items-start gap-3">
            <span className={`text-4xl font-mono font-bold ${gradeColor[analysis.grade] ?? 'text-foreground'}`}>
              {analysis.grade}
            </span>
            <p className="text-sm leading-relaxed">{analysis.headline}</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <p className="text-xs font-semibold text-bull uppercase mb-2 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" /> Strengths
              </p>
              <ul className="space-y-1">
                {analysis.strengths.map((s, i) => (
                  <li key={i} className="text-xs text-muted-foreground flex items-start gap-1.5">
                    <span className="text-bull mt-0.5">✓</span>{s}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold text-bear uppercase mb-2 flex items-center gap-1">
                <TrendingDown className="w-3 h-3" /> Risks
              </p>
              <ul className="space-y-1">
                {analysis.risks.map((r, i) => (
                  <li key={i} className="text-xs text-muted-foreground flex items-start gap-1.5">
                    <span className="text-bear mt-0.5">!</span>{r}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-lg bg-accent/30 p-3 space-y-2">
            <p className="text-xs font-semibold flex items-center gap-1">
              <Lightbulb className="w-3.5 h-3.5 text-warn" /> Top Tip
            </p>
            <p className="text-sm">{analysis.top_tip}</p>
          </div>

          <div className="flex items-center gap-2">
            <Target className="w-3.5 h-3.5 text-primary" />
            <p className="text-xs text-muted-foreground">{analysis.forecast}</p>
          </div>
        </CardContent>
      ) : (
        <CardContent>
          <p className="text-sm text-muted-foreground text-center py-4">
            Click Analyze to get AI-powered insights on your trading performance.
          </p>
        </CardContent>
      )}
    </Card>
  );
}
