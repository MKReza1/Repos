import { Trash2, Download } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { AnalyticsChart } from '../components/charts/AnalyticsChart';
import { deleteLocalQRCode, getLocalQRCodes } from '../lib/storage';
import { useMemo, useState } from 'react';
import { Button } from '../components/ui/Button';

export function DashboardPage() {
  const [refreshKey, setRefreshKey] = useState(0);
  const items = useMemo(() => getLocalQRCodes(), [refreshKey]);

  return (
    <main className="mx-auto max-w-7xl space-y-4 px-4 py-8">
      <h2 className="text-2xl font-semibold">Your Dashboard</h2>
      <div className="grid gap-4 md:grid-cols-3">
        <Card><p className="text-xs text-slate-500">Total QR Codes</p><p className="text-3xl font-semibold">{items.length}</p></Card>
        <Card><p className="text-xs text-slate-500">Total Scans</p><p className="text-3xl font-semibold">{items.reduce((a, b) => a + b.scans, 0)}</p></Card>
        <Card><p className="text-xs text-slate-500">Top Device</p><p className="text-3xl font-semibold">Mobile</p></Card>
      </div>

      <Card>
        <h3 className="mb-2 font-semibold">Scan Trends</h3>
        <AnalyticsChart />
      </Card>

      <Card>
        <h3 className="mb-3 font-semibold">Recent QR History</h3>
        <div className="space-y-2">
          {items.map((item) => (
            <div key={item.id} className="flex items-center justify-between rounded-xl border border-slate-200 px-3 py-2 dark:border-slate-800">
              <div>
                <p className="text-sm font-medium">{item.name}</p>
                <p className="text-xs text-slate-500">{new Date(item.createdAt).toLocaleString()}</p>
              </div>
              <div className="flex items-center gap-2">
                <Button className="px-2 py-1"><Download size={14} /></Button>
                <button
                  className="rounded-lg border border-slate-300 p-2 dark:border-slate-700"
                  onClick={() => {
                    deleteLocalQRCode(item.id);
                    setRefreshKey((k) => k + 1);
                  }}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
          {items.length === 0 ? <p className="text-sm text-slate-500">No QR codes yet. Create one in Generator.</p> : null}
        </div>
      </Card>
    </main>
  );
}
