import { Card } from '../components/ui/Card';

export function AdminPage() {
  const stats = [
    { label: 'Users', value: '1,249' },
    { label: 'QR Created', value: '8,032' },
    { label: 'MRR', value: '$12,450' }
  ];

  return (
    <main className="mx-auto max-w-6xl space-y-4 px-4 py-8">
      <h1 className="text-2xl font-semibold">Admin Panel</h1>
      <div className="grid gap-4 md:grid-cols-3">
        {stats.map((item) => (
          <Card key={item.label}>
            <p className="text-xs text-slate-500">{item.label}</p>
            <p className="text-3xl font-bold">{item.value}</p>
          </Card>
        ))}
      </div>
      <Card>
        <h2 className="mb-2 font-semibold">Plan Management</h2>
        <p className="text-sm text-slate-600 dark:text-slate-300">Add/edit/delete pricing plans and monitor subscriptions from this panel (backend integration ready).</p>
      </Card>
    </main>
  );
}
