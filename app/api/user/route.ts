import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';

export async function GET(request: NextRequest) {
  const wallet = request.nextUrl.searchParams.get('wallet');
  if (!wallet) {
    return NextResponse.json({ error: 'wallet is required' }, { status: 400 });
  }

  const user = await prisma.user.findUnique({
    where: { walletAddress: wallet },
  });

  return NextResponse.json({ user: user ?? null });
}

export async function POST(request: NextRequest) {
  let body: { wallet_address: string; display_name?: string; twitter_handle?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  const { wallet_address, display_name, twitter_handle } = body;
  if (!wallet_address) {
    return NextResponse.json({ error: 'wallet_address required' }, { status: 400 });
  }

  const user = await prisma.user.upsert({
    where: { walletAddress: wallet_address },
    update: {
      ...(display_name !== undefined && { displayName: display_name }),
      ...(twitter_handle !== undefined && { twitterHandle: twitter_handle }),
    },
    create: {
      walletAddress: wallet_address,
      displayName: display_name,
      twitterHandle: twitter_handle,
    },
  });

  return NextResponse.json({ user });
}
