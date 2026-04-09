import { forwardRef } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { CertificateData } from '@/lib/certificate/generator';

interface CertificateCardProps {
  data: CertificateData;
  forCapture?: boolean;
}

export const CertificateCard = forwardRef<HTMLDivElement, CertificateCardProps>(
  ({ data, forCapture = false }, ref) => {
    return (
      <div
        ref={ref}
        className="certificate-page w-full max-w-2xl mx-auto rounded-2xl border-2 overflow-hidden"
        style={{ borderColor: data.tierColor, fontFamily: 'Satoshi, system-ui, sans-serif' }}
      >
        {/* Header band */}
        <div
          className="px-8 py-4 flex items-center justify-between"
          style={{ backgroundColor: data.tierColor }}
        >
          <span className="text-white font-bold text-sm tracking-widest uppercase">
            Pacifica Funded Challenges
          </span>
          <CheckCircle2 className="w-6 h-6 text-white" />
        </div>

        {/* Body */}
        <div className="px-8 py-8 bg-white">
          <p className="text-xs font-semibold tracking-widest uppercase text-gray-400 mb-2">
            Certificate of Achievement
          </p>
          <h1 className="text-3xl font-bold text-gray-900 mb-1">
            {data.walletTruncated}
          </h1>
          <p className="text-gray-500 text-sm mb-6">
            has successfully passed the{' '}
            <span className="font-bold" style={{ color: data.tierColor }}>
              {data.tierName}
            </span>{' '}
            Funded Challenge
          </p>

          {/* Stats grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            <div className="text-center">
              <p className="text-2xl font-mono font-bold text-green-600">
                {data.finalPnlFormatted}
              </p>
              <p className="text-xs text-gray-400 mt-0.5">Final P&L</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-mono font-bold text-gray-800">
                {data.daysToComplete}
              </p>
              <p className="text-xs text-gray-400 mt-0.5">Days to Pass</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-mono font-bold text-gray-800">
                {data.totalVolumeFormatted}
              </p>
              <p className="text-xs text-gray-400 mt-0.5">Total Volume</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-mono font-bold text-gray-800">
                {data.winRate.toFixed(1)}%
              </p>
              <p className="text-xs text-gray-400 mt-0.5">Win Rate</p>
            </div>
          </div>

          {/* Footer */}
          <div className="border-t border-gray-100 pt-4 flex items-center justify-between text-xs text-gray-400">
            <div>
              <p>Issued: {data.issuedAt}</p>
              <p className="font-mono mt-0.5 truncate max-w-xs">
                Hash: {data.certificateHash.slice(0, 20)}...
              </p>
            </div>
            {!forCapture && (
              <div className="text-right">
                <p>Verify at:</p>
                <p className="font-mono text-blue-500 break-all max-w-xs">
                  {data.verificationUrl}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
);

CertificateCard.displayName = 'CertificateCard';
