import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { evaluateChallenge } from '@/lib/evaluation/engine';

export async function POST(
  _request: NextRequest,
  { params }: { params: { challengeId: string } }
) {
  const challenge = await prisma.challenge.findUnique({
    where: { id: params.challengeId },
  });

  if (!challenge) {
    return NextResponse.json({ error: 'Challenge not found' }, { status: 404 });
  }

  if (challenge.status !== 'active') {
    return NextResponse.json({ error: 'Challenge is not active' }, { status: 400 });
  }

  const result = await evaluateChallenge(challenge);
  return NextResponse.json(result);
}
