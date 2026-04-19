import { useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { QRStudio } from '../components/qr/QRStudio';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { saveLocalQRCode } from '../lib/storage';
import type { QRCustomization, QRInputType } from '../types';

const defaults: QRCustomization = {
  fgColor: '#111827',
  bgColor: '#ffffff',
  gradient: false,
  dotStyle: 'rounded',
  frameText: 'Scan me'
};

export function GeneratorPage() {
  const [inputType, setInputType] = useState<QRInputType>('url');
  const [value, setValue] = useState('https://example.com');
  const [customization, setCustomization] = useState<QRCustomization>(defaults);

  const payload = useMemo(() => buildPayload(inputType, value), [inputType, value]);

  const uploadLogo: React.ChangeEventHandler<HTMLInputElement> = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setCustomization((prev) => ({ ...prev, logoDataUrl: String(reader.result) }));
    reader.readAsDataURL(file);
  };

  const save = () => {
    saveLocalQRCode({
      id: crypto.randomUUID(),
      name: `${inputType.toUpperCase()} QR`,
      payload,
      type: inputType,
      createdAt: new Date().toISOString(),
      scans: Math.floor(Math.random() * 100),
      isDynamic: false
    });
    toast.success('Saved to dashboard history');
  };

  return (
    <main className="mx-auto grid max-w-7xl gap-4 px-4 py-8 lg:grid-cols-2">
      <section className="animate-fade-in">
        <Card className="space-y-4">
          <h2 className="text-xl font-semibold">QR Generator Studio</h2>
          <label className="block text-sm">Input Type</label>
          <select
            value={inputType}
            onChange={(e) => setInputType(e.target.value as QRInputType)}
            className="w-full rounded-xl border border-slate-300 bg-transparent px-3 py-2 text-sm dark:border-slate-700"
          >
            <option value="text">Text</option>
            <option value="url">URL</option>
            <option value="wifi">WiFi</option>
            <option value="email">Email</option>
            <option value="sms">SMS</option>
            <option value="phone">Phone</option>
          </select>

          <textarea
            value={value}
            onChange={(e) => setValue(e.target.value)}
            rows={4}
            className="w-full rounded-xl border border-slate-300 bg-transparent px-3 py-2 text-sm dark:border-slate-700"
          />

          <div className="grid grid-cols-2 gap-3">
            <label className="text-sm">Foreground
              <input type="color" value={customization.fgColor} onChange={(e) => setCustomization((p) => ({ ...p, fgColor: e.target.value }))} className="mt-1 block w-full" />
            </label>
            <label className="text-sm">Background
              <input type="color" value={customization.bgColor} onChange={(e) => setCustomization((p) => ({ ...p, bgColor: e.target.value }))} className="mt-1 block w-full" />
            </label>
          </div>

          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={customization.gradient} onChange={(e) => setCustomization((p) => ({ ...p, gradient: e.target.checked }))} />
            Enable gradient style
          </label>

          <label className="block text-sm">Dot Style</label>
          <select value={customization.dotStyle} onChange={(e) => setCustomization((p) => ({ ...p, dotStyle: e.target.value as QRCustomization['dotStyle'] }))} className="w-full rounded-xl border border-slate-300 bg-transparent px-3 py-2 text-sm dark:border-slate-700">
            <option value="square">Square</option>
            <option value="dots">Dots</option>
            <option value="classy">Classy</option>
            <option value="rounded">Rounded</option>
            <option value="extra-rounded">Extra rounded</option>
          </select>

          <label className="block text-sm">Frame Text</label>
          <input value={customization.frameText} onChange={(e) => setCustomization((p) => ({ ...p, frameText: e.target.value }))} className="w-full rounded-xl border border-slate-300 bg-transparent px-3 py-2 text-sm dark:border-slate-700" />

          <label className="block text-sm">Upload Logo</label>
          <input type="file" accept="image/*" onChange={uploadLogo} className="w-full text-sm" />

          <Button onClick={save}>Save QR</Button>
        </Card>
      </section>
      <section>
        <QRStudio payload={payload} customization={customization} />
      </section>
    </main>
  );
}

function buildPayload(type: QRInputType, value: string) {
  const v = value.trim();
  if (!v) return 'https://example.com';
  switch (type) {
    case 'wifi':
      return `WIFI:T:WPA;S:${v};P:password123;;`;
    case 'email':
      return `mailto:${v}`;
    case 'sms':
      return `SMSTO:${v}`;
    case 'phone':
      return `tel:${v}`;
    case 'text':
    case 'url':
    default:
      return v;
  }
}
