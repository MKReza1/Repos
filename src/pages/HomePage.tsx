import { Link } from 'react-router-dom';
import { Zap, ShieldCheck, ChartLine } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

export function HomePage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <section className="grid items-center gap-8 md:grid-cols-2">
        <div className="animate-fade-in">
          <p className="mb-3 text-xs uppercase tracking-widest text-neon-purple">Production-grade QR SaaS</p>
          <h1 className="mb-4 text-4xl font-bold md:text-5xl">
            Generate <span className="gradient-text">beautiful</span> QR codes instantly.
          </h1>
          <p className="mb-6 text-slate-600 dark:text-slate-300">
            Create static and dynamic QR codes, customize styling, and track scans from a fast, minimal dashboard.
          </p>
          <div className="flex gap-3">
            <Link to="/generator"><Button>Start Creating</Button></Link>
            <Link to="/pricing" className="rounded-xl border border-slate-300 px-4 py-2 dark:border-slate-700">View Pricing</Link>
          </div>
        </div>
        <Card className="min-h-64 bg-gradient-to-br from-neon-cyan/10 to-neon-purple/20">
          <p className="mb-4 text-sm">What you get</p>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2"><Zap size={16} /> Real-time QR engine</li>
            <li className="flex items-center gap-2"><ShieldCheck size={16} /> Secure route guards</li>
            <li className="flex items-center gap-2"><ChartLine size={16} /> Scan analytics panel</li>
          </ul>
        </Card>
      </section>
    </main>
  );
}
