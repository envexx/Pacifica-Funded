import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Seed challenge tiers
  await prisma.challengeTier.upsert({
    where: { id: 'starter' },
    update: {},
    create: {
      id: 'starter',
      name: 'Starter',
      simulatedCapital: 10000,
      profitTargetPct: 10,
      maxTotalDrawdownPct: 10,
      maxDailyDrawdownPct: 5,
      minTradingDays: 5,
      durationDays: 30,
      description: 'Perfect for beginners. Prove your trading skills with a $10K simulated account.',
      color: '#64748b',
      sortOrder: 1,
    },
  });

  await prisma.challengeTier.upsert({
    where: { id: 'pro' },
    update: {},
    create: {
      id: 'pro',
      name: 'Pro',
      simulatedCapital: 50000,
      profitTargetPct: 10,
      maxTotalDrawdownPct: 8,
      maxDailyDrawdownPct: 4,
      minTradingDays: 5,
      durationDays: 14,
      description: 'The most popular challenge. Trade a $50K account with tighter risk rules.',
      color: '#06b6d4',
      sortOrder: 2,
    },
  });

  await prisma.challengeTier.upsert({
    where: { id: 'elite' },
    update: {},
    create: {
      id: 'elite',
      name: 'Elite',
      simulatedCapital: 100000,
      profitTargetPct: 8,
      maxTotalDrawdownPct: 6,
      maxDailyDrawdownPct: 3,
      minTradingDays: 7,
      durationDays: 14,
      description: 'For serious traders. $100K account, strictest rules, most prestige.',
      color: '#8b5cf6',
      sortOrder: 3,
    },
  });

  console.log('✅ Seed complete — 3 challenge tiers created');
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
