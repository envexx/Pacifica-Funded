import { runEvaluationCycle } from '@/lib/evaluation/engine';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const auth = request.headers.get('authorization');
  if (auth !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const result = await runEvaluationCycle();
    return NextResponse.json({ ok: true, ...result });
  } catch (err) {
    console.error('[Cron] Evaluation error:', err);
    return NextResponse.json({ error: 'Evaluation failed' }, { status: 500 });
  }
}
