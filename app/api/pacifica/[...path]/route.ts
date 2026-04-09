import { NextRequest, NextResponse } from 'next/server';
import { Redis } from '@upstash/redis';
import { Ratelimit } from '@upstash/ratelimit';

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
});

const ratelimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(60, '1 m'),
});

const BASE = process.env.NEXT_PUBLIC_PACIFICA_BASE_URL!;

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export async function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS });
}

export async function GET(
  request: NextRequest,
  { params }: { params: { path: string[] } }
) {
  // Rate limiting
  const ip = request.ip ?? request.headers.get('x-forwarded-for') ?? 'anon';
  const { success } = await ratelimit.limit(ip).catch(() => ({ success: true }));
  if (!success) {
    return NextResponse.json({ error: 'Rate limit exceeded' }, { status: 429, headers: CORS });
  }

  const path = params.path.join('/');
  const search = request.nextUrl.search;
  const url = `${BASE}/${path}${search}`;

  // Check cache (5 second TTL)
  const cacheKey = `pac:${path}${search}`;
  const cached = await redis.get(cacheKey).catch(() => null);
  if (cached) {
    return NextResponse.json(cached, { headers: { ...CORS, 'X-Cache': 'HIT' } });
  }

  try {
    const res = await fetch(url, {
      headers: { Accept: 'application/json' },
    });
    const data = await res.json();

    // Cache GET responses for 5 seconds
    await redis.set(cacheKey, data, { ex: 5 }).catch(() => {});

    return NextResponse.json(data, { headers: CORS });
  } catch (err) {
    return NextResponse.json({ error: 'Upstream error' }, { status: 502, headers: CORS });
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: { path: string[] } }
) {
  const path = params.path.join('/');
  const url = `${BASE}/${path}`;

  try {
    const body = await request.json();
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    return NextResponse.json(data, { status: res.status, headers: CORS });
  } catch (err) {
    return NextResponse.json({ error: 'Upstream error' }, { status: 502, headers: CORS });
  }
}
