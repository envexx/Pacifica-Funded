'use client';

import { useRef, useState } from 'react';
import { Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CertificateCard } from './CertificateCard';
import { CertificateData } from '@/lib/certificate/generator';

interface CertificateDownloadProps {
  data: CertificateData;
}

export function CertificateDownload({ data }: CertificateDownloadProps) {
  const captureRef = useRef<HTMLDivElement>(null);
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    if (!captureRef.current) return;
    setDownloading(true);
    try {
      const html2canvas = (await import('html2canvas')).default;
      const canvas = await html2canvas(captureRef.current, {
        backgroundColor: '#ffffff',
        scale: 2,
        useCORS: true,
        logging: false,
      });
      const link = document.createElement('a');
      link.download = `pacifica-certificate-${data.certificateId.slice(0, 8)}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } finally {
      setDownloading(false);
    }
  };

  return (
    <>
      {/* Hidden capture target */}
      <div className="fixed -left-[9999px] top-0 w-[672px]">
        <CertificateCard ref={captureRef} data={data} forCapture />
      </div>

      <Button onClick={handleDownload} disabled={downloading} variant="outline">
        <Download className="w-4 h-4 mr-2" />
        {downloading ? 'Generating...' : 'Download PNG'}
      </Button>
    </>
  );
}
