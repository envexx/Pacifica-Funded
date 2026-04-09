import Anthropic from '@anthropic-ai/sdk';
import { NextRequest } from 'next/server';

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY! });

export async function POST(request: NextRequest) {
  let messages: Array<{ role: 'user' | 'assistant'; content: string }>;
  let challenge: Record<string, unknown> | null;
  let positions: Array<{ symbol: string; side: string; amount: string; entry_price: string }>;

  try {
    const body = await request.json();
    messages = body.messages ?? [];
    challenge = body.challenge ?? null;
    positions = body.positions ?? [];
  } catch {
    return new Response('Invalid request', { status: 400 });
  }

  const system = `You are an expert trading coach for Pacifica Funded Challenges.
Help traders pass their funded challenge without breaching rules.

CURRENT CHALLENGE:
- Tier: ${challenge?.tier_id ?? 'unknown'}, Status: ${challenge?.status ?? 'unknown'}
- P&L: ${(challenge?.profit_pct as number)?.toFixed(2) ?? 0}% / target +${challenge?.profit_target_pct ?? 10}%
- Daily drawdown: ${(challenge?.daily_drawdown_pct as number)?.toFixed(2) ?? 0}% / ${challenge?.max_daily_drawdown_pct ?? 5}% limit
- Total drawdown: ${(challenge?.total_drawdown_pct as number)?.toFixed(2) ?? 0}% / ${challenge?.max_total_drawdown_pct ?? 10}% limit
- Days left: ${challenge?.deadline_at ? Math.ceil((new Date(challenge.deadline_at as string).getTime() - Date.now()) / 86400000) : 'unknown'}

OPEN POSITIONS: ${
    positions?.map((p) => `${p.symbol} ${p.side === 'bid' ? 'LONG' : 'SHORT'} ${p.amount}@$${p.entry_price}`).join(', ') ?? 'none'
  }

Be concise (max 120 words). Warn strongly if daily drawdown >60% of limit.`;

  try {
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
          if (
            chunk.type === 'content_block_delta' &&
            chunk.delta.type === 'text_delta'
          ) {
            controller.enqueue(encoder.encode(chunk.delta.text));
          }
        }
        controller.close();
      },
    });

    return new Response(readable, {
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  } catch (err) {
    console.error('[AI Coach] Error:', err);
    return new Response('Coach unavailable', { status: 500 });
  }
}
