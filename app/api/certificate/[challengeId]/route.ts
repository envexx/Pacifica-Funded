import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';

export async function GET(
  _request: NextRequest,
  { params }: { params: { challengeId: string } }
) {
  const cert = await prisma.certificate.findUnique({
    where: { challengeId: params.challengeId },
    include: { challenge: { include: { tier: true } } },
  });

  if (!cert) {
    return NextResponse.json({ error: 'Certificate not found' }, { status: 404 });
  }

  return NextResponse.json({ certificate: cert });
}
