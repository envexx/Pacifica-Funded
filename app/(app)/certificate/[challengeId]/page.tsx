import { notFound } from 'next/navigation';
import prisma from '@/lib/db';
import { CertificateCard } from '@/components/certificate/CertificateCard';
import { CertificateDownload } from '@/components/certificate/CertificateDownload';
import { CertificateShare } from '@/components/certificate/CertificateShare';
import { buildCertificateData } from '@/lib/certificate/generator';

interface CertificatePageProps {
  params: { challengeId: string };
}

export default async function CertificatePage({ params }: CertificatePageProps) {
  const cert = await prisma.certificate.findUnique({
    where: { challengeId: params.challengeId },
    include: { challenge: { include: { tier: true } } },
  });

  if (!cert) notFound();

  const tierName = cert.challenge.tier.name;
  const tierColor = cert.tierId === 'pro' ? '#06b6d4' : cert.tierId === 'elite' ? '#8b5cf6' : '#64748b';

  const certData = buildCertificateData({
    certificateId: cert.id,
    walletAddress: cert.walletAddress,
    tierName,
    tierColor,
    finalPnlPct: Number(cert.finalPnlPct),
    startingCapital: Number(cert.challenge.simulatedCapital),
    finalEquity: Number(cert.finalEquity),
    totalTrades: cert.totalTrades,
    totalVolume: Number(cert.totalVolume),
    winRate: Number(cert.winRate),
    tradingDays: cert.tradingDays,
    daysToComplete: cert.daysToComplete,
    issuedAt: cert.issuedAt.toISOString(),
    certificateHash: cert.certificateHash,
  });

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Certificate of Achievement</h1>
        <p className="text-muted-foreground mt-1">Verified funded trading challenge completion</p>
      </div>

      <CertificateCard data={certData} />

      <div className="flex flex-wrap gap-3">
        <CertificateDownload data={certData} />
        <CertificateShare data={certData} />
      </div>

      <div className="rounded-lg border border-border bg-card p-4">
        <p className="text-xs text-muted-foreground">
          Certificate Hash:{' '}
          <span className="font-mono text-foreground">{cert.certificateHash}</span>
        </p>
      </div>
    </div>
  );
}
