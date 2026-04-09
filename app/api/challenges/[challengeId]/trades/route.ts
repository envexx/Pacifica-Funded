import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';

export async function GET(
  _request: NextRequest,
  { params }: { params: { challengeId: string } }
) {
  const trades = await prisma.challengeTrade.findMany({
    where: { challengeId: params.challengeId },
    orderBy: { tradedAt: 'asc' },
  });

  return NextResponse.json({ trades });
}
