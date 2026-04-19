import { useEffect, useMemo, useRef } from 'react';
import QRCodeStyling from 'qr-code-styling';
import jsPDF from 'jspdf';
import toast from 'react-hot-toast';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import type { QRCustomization } from '../../types';

interface QRStudioProps {
  payload: string;
  customization: QRCustomization;
}

const size = 320;

export function QRStudio({ payload, customization }: QRStudioProps) {
  const ref = useRef<HTMLDivElement>(null);
  const qr = useMemo(
    () =>
      new QRCodeStyling({
        width: size,
        height: size,
        type: 'svg',
        data: payload || 'https://neonqr.app',
        dotsOptions: { type: customization.dotStyle, color: customization.fgColor },
        backgroundOptions: { color: customization.bgColor },
        image: customization.logoDataUrl,
        cornersSquareOptions: { type: 'extra-rounded', color: customization.fgColor }
      }),
    []
  );

  useEffect(() => {
    if (!ref.current || ref.current.childNodes.length > 0) return;
    qr.append(ref.current);
  }, [qr]);

  useEffect(() => {
    qr.update({
      data: payload || 'https://neonqr.app',
      image: customization.logoDataUrl,
      dotsOptions: {
        type: customization.dotStyle,
        ...(customization.gradient
          ? {
              gradient: {
                type: 'linear',
                rotation: 0,
                colorStops: [
                  { offset: 0, color: customization.fgColor },
                  { offset: 1, color: '#8a5bff' }
                ]
              }
            }
          : { color: customization.fgColor })
      },
      backgroundOptions: { color: customization.bgColor }
    });
  }, [payload, customization, qr]);

  const download = async (ext: 'png' | 'svg' | 'pdf') => {
    if (ext === 'pdf') {
      const blob = await qr.getRawData('png');
      if (!blob) return;
      const dataUrl = await blobToDataURL(blob);
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'pt', format: [size + 40, size + 100] });
      pdf.text(customization.frameText || 'Scan me', 20, 30);
      pdf.addImage(dataUrl, 'PNG', 20, 45, size, size);
      pdf.save('neonqr.pdf');
      toast.success('PDF exported');
      return;
    }
    qr.download({ extension: ext, name: 'neonqr-code' });
    toast.success(`${ext.toUpperCase()} downloaded`);
  };

  return (
    <Card className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Live Preview</h3>
        <span className="text-xs text-slate-500">High-resolution export ready</span>
      </div>
      <div className="rounded-2xl bg-white p-4">
        <div ref={ref} className="mx-auto w-fit" />
      </div>
      <div className="grid grid-cols-3 gap-2">
        <Button onClick={() => void download('png')}>PNG</Button>
        <Button onClick={() => void download('svg')}>SVG</Button>
        <Button onClick={() => void download('pdf')}>PDF</Button>
      </div>
    </Card>
  );
}

async function blobToDataURL(blob: Blob): Promise<string> {
  return await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(String(reader.result));
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}
