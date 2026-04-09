import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Award, Calendar, TrendingUp } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { WalletAddress } from '@/components/shared/WalletAddress';
import prisma from '@/lib/db';
import { formatPct } from '@/lib/utils';
import { format } from 'date-fns';

interface ProfilePageProps {
  params: { wallet: string };
}

export default async function ProfilePage({ params }: ProfilePageProps) {
  const [challenges, certificates] = await Promise.all([
    prisma.challenge.findMany({
      where: { walletAddress: params.wallet },
      include: { tier: true },
      orderBy: { createdAt: 'desc' },
    }),
    prisma.certificate.findMany({
      where: { walletAddress: params.wallet },
      orderBy: { issuedAt: 'desc' },
    }),
  ]);

  if (!challenges.length && !certificates.length) {
    notFound();
  }

  const passedCount = challenges.filter((c) => c.status === 'passed').length;
  const totalCount = challenges.length;
  const passRate = totalCount > 0 ? (passedCount / totalCount) * 100 : 0;
  const bestPnl = Math.max(...challenges.map((c) => Number(c.profitPct)), 0);

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="rounded-xl border border-border bg-card p-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
            <span className="text-2xl font-mono font-bold text-primary">
              {params.wallet.slice(2, 4).toUpperCase()}
            </span>
          </div>
          <div>
            <WalletAddress address={params.wallet} className="text-lg" />
            {challenges[challenges.length - 1] && (
              <p className="text-sm text-muted-foreground mt-1">
                <Calendar className="w-3.5 h-3.5 inline mr-1" />
                Joined {format(new Date(challenges[challenges.length - 1].createdAt), 'MMMM yyyy')}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider">Challenges</p>
            <p className="text-2xl font-mono font-bold mt-1">{totalCount}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider">Pass Rate</p>
            <p className="text-2xl font-mono font-bold mt-1">{passRate.toFixed(0)}%</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider">Certificates</p>
            <p className="text-2xl font-mono font-bold mt-1">{certificates.length}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider">Best P&L</p>
            <p className={`text-2xl font-mono font-bold mt-1 ${bestPnl >= 0 ? 'text-bull' : 'text-bear'}`}>
              {formatPct(bestPnl)}
            </p>
          </div>
        </div>
      </div>

      {/* Certificates */}
      {certificates.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Award className="w-5 h-5 text-primary" />
            Certificates ({certificates.length})
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {certificates.map((cert) => (
              <Link key={cert.id} href={`/certificate/${cert.challengeId}`}>
                <div className="rounded-xl border border-border bg-card p-5 hover:border-primary/50 transition-colors cursor-pointer">
                  <div className="flex items-center justify-between mb-3">
                    <Badge variant="outline" className="capitalize">{cert.tierId}</Badge>
                    <Award className="w-5 h-5 text-primary" />
                  </div>
                  <p className={`text-3xl font-mono font-bold ${Number(cert.finalPnlPct) >= 0 ? 'text-bull' : 'text-bear'}`}>
                    {formatPct(Number(cert.finalPnlPct))}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {cert.tradingDays} trading days · {Number(cert.winRate).toFixed(1)}% win rate
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Issued {format(new Date(cert.issuedAt), 'MMM d, yyyy')}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Challenge history */}
      {challenges.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Challenge History
          </h2>
          <div className="rounded-xl border border-border bg-card overflow-hidden">
            {challenges.map((c) => (
              <div key={c.id} className="flex items-center justify-between px-5 py-3 border-b border-border last:border-0">
                <div>
                  <span className="font-medium capitalize">{c.tierId}</span>
                  <span className="text-xs text-muted-foreground ml-2">
                    {format(new Date(c.startedAt), 'MMM d, yyyy')}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`font-mono text-sm ${Number(c.profitPct) >= 0 ? 'text-bull' : 'text-bear'}`}>
                    {formatPct(Number(c.profitPct))}
                  </span>
                  <Badge variant={c.status === 'passed' ? 'default' : c.status === 'failed' ? 'destructive' : 'secondary'}>
                    {c.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
