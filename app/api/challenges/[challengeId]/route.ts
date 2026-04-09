import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';

export async function GET(
  _request: NextRequest,
  { params }: { params: { challengeId: string } }
) {
  const challenge = await prisma.challenge.findUnique({
    where: { id: params.challengeId },
    include: { tier: true },
  });

  if (!challenge) {
    return NextResponse.json({ error: 'Challenge not found' }, { status: 404 });
  }

  return NextResponse.json({ challenge });
}
