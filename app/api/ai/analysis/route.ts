import Anthropic from '@anthropic-ai/sdk';
import { NextRequest, NextResponse } from 'next/server';

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY! });

export async function POST(request: NextRequest) {
  let challenge: Record<string, unknown>, trades: unknown[];
  try {
    const body = await request.json();
    challenge = body.challenge;
    trades = body.trades ?? [];
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  try {
    const response = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 600,
      messages: [
        {
          role: 'user',
          content: `Analyze this funded challenge performance and return JSON only.

CHALLENGE: Tier=${challenge.tier_id}, Capital=$${challenge.simulated_capital}
STATUS: ${challenge.status}
METRICS:
- P&L: ${(challenge.profit_pct as number)?.toFixed(2)}% (target: +${challenge.profit_target_pct}%)
- Max drawdown: ${(challenge.total_drawdown_pct as number)?.toFixed(2)}% (limit: ${challenge.max_total_drawdown_pct}%)
- Daily drawdown: ${(challenge.daily_drawdown_pct as number)?.toFixed(2)}% (limit: ${challenge.max_daily_drawdown_pct}%)
- Win rate: ${(challenge.win_rate as number)?.toFixed(1)}%
- Trades: ${challenge.total_trades}, Days: ${challenge.trading_days}

LAST 10 TRADES: ${JSON.stringify(trades.slice(-10))}

Return ONLY this JSON:
{"headline":"one powerful sentence","grade":"A+|A|B|C|D|F","strengths":["s1","s2"],"risks":["r1","r2"],"top_tip":"single most important tip","forecast":"brief pass/fail forecast"}`,
        },
      ],
    });

    const text =
      response.content[0].type === 'text' ? response.content[0].text : '{}';
    const analysis = JSON.parse(text.replace(/```json|```/g, '').trim());
    return NextResponse.json({ analysis });
  } catch (err) {
    console.error('[AI Analysis] Error:', err);
    return NextResponse.json({ error: 'Analysis failed' }, { status: 500 });
  }
}
