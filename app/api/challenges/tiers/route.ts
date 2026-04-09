import { NextResponse } from 'next/server';
import prisma from '@/lib/db';

export async function GET() {
  const tiers = await prisma.challengeTier.findMany({
    orderBy: { sortOrder: 'asc' },
  });
  return NextResponse.json({ tiers });
}
