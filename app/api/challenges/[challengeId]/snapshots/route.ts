import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';

export async function GET(
  _request: NextRequest,
  { params }: { params: { challengeId: string } }
) {
  const snapshots = await prisma.challengeDailySnapshot.findMany({
    where: { challengeId: params.challengeId },
    orderBy: { snapshotDate: 'asc' },
  });

  return NextResponse.json({ snapshots });
}
