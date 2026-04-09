import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { addDays } from 'date-fns';

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const wallet = searchParams.get('wallet');
  const status = searchParams.get('status');
  const limit = parseInt(searchParams.get('limit') ?? '50');

  const challenges = await prisma.challenge.findMany({
    where: {
      ...(wallet && { walletAddress: wallet }),
      ...(status && { status }),
    },
    include: { tier: true },
    orderBy: { createdAt: 'desc' },
    take: limit,
  });

  return NextResponse.json({ challenges });
}

export async function POST(request: NextRequest) {
  let body: { wallet_address: string; tier_id: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }

  const { wallet_address, tier_id } = body;
  if (!wallet_address || !tier_id) {
    return NextResponse.json(
      { error: 'wallet_address and tier_id are required' },
      { status: 400 }
    );
  }

  // Check no existing active challenge
  const existing = await prisma.challenge.findFirst({
    where: { walletAddress: wallet_address, status: 'active' },
  });
  if (existing) {
    return NextResponse.json(
      { error: 'You already have an active challenge' },
      { status: 409 }
    );
  }

  // Get tier config
  const tier = await prisma.challengeTier.findUnique({ where: { id: tier_id } });
  if (!tier) {
    return NextResponse.json({ error: 'Invalid tier' }, { status: 400 });
  }

  // Upsert user
  await prisma.user.upsert({
    where: { walletAddress: wallet_address },
    update: { updatedAt: new Date() },
    create: { walletAddress: wallet_address },
  });

  // Create challenge
  const startedAt = new Date();
  const deadlineAt = addDays(startedAt, tier.durationDays);

  const capital = Number(tier.simulatedCapital);

  const challenge = await prisma.challenge.create({
    data: {
      walletAddress: wallet_address,
      tierId: tier_id,
      simulatedCapital: capital,
      profitTargetPct: Number(tier.profitTargetPct),
      maxTotalDrawdownPct: Number(tier.maxTotalDrawdownPct),
      maxDailyDrawdownPct: Number(tier.maxDailyDrawdownPct),
      minTradingDays: tier.minTradingDays,
      durationDays: tier.durationDays,
      status: 'active',
      startedAt,
      deadlineAt,
      currentEquity: capital,
      peakEquity: capital,
    },
    select: { id: true },
  });

  return NextResponse.json({ challenge_id: challenge.id }, { status: 201 });
}
