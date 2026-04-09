import { formatPct, formatVolume, truncateWallet } from '@/lib/utils';
import { format } from 'date-fns';

export interface CertificateData {
  certificateId: string;
  walletAddress: string;
  walletTruncated: string;
  tierName: string;
  tierColor: string;
  finalPnlPct: number;
  finalPnlFormatted: string;
  startingCapital: number;
  profitAmount: number;
  totalTrades: number;
  totalVolume: number;
  totalVolumeFormatted: string;
  winRate: number;
  tradingDays: number;
  daysToComplete: number;
  issuedAt: string;
  certificateHash: string;
  verificationUrl: string;
}

export function buildCertificateData(params: {
  certificateId: string;
  walletAddress: string;
  tierName: string;
  tierColor: string;
  finalPnlPct: number;
  startingCapital: number;
  finalEquity: number;
  totalTrades: number;
  totalVolume: number;
  winRate: number;
  tradingDays: number;
  daysToComplete: number;
  issuedAt: string;
  certificateHash: string;
  appUrl?: string;
}): CertificateData {
  const appUrl = params.appUrl ?? process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000';

  return {
    certificateId: params.certificateId,
    walletAddress: params.walletAddress,
    walletTruncated: truncateWallet(params.walletAddress),
    tierName: params.tierName,
    tierColor: params.tierColor,
    finalPnlPct: params.finalPnlPct,
    finalPnlFormatted: formatPct(params.finalPnlPct),
    startingCapital: params.startingCapital,
    profitAmount: params.finalEquity - params.startingCapital,
    totalTrades: params.totalTrades,
    totalVolume: params.totalVolume,
    totalVolumeFormatted: formatVolume(params.totalVolume),
    winRate: params.winRate,
    tradingDays: params.tradingDays,
    daysToComplete: params.daysToComplete,
    issuedAt: format(new Date(params.issuedAt), 'MMMM d, yyyy'),
    certificateHash: params.certificateHash,
    verificationUrl: `${appUrl}/certificate/${params.certificateId}`,
  };
}
