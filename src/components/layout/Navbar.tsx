import { Link, NavLink } from 'react-router-dom';
import { QrCode, LayoutDashboard, Sparkles } from 'lucide-react';
import { Button } from '../ui/Button';
import { useAuth } from '../../context/AuthContext';

const nav = [
  { to: '/generator', label: 'Generator' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/admin', label: 'Admin' }
];

export function Navbar({ onThemeToggle }: { onThemeToggle: () => void }) {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/60 bg-white/70 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/70">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2 text-lg font-semibold">
          <QrCode className="text-neon-purple" />
          <span className="gradient-text">NeonQR</span>
        </Link>
        <nav className="hidden gap-4 md:flex">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-lg px-3 py-1.5 text-sm ${isActive ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900' : 'text-slate-600 dark:text-slate-300'}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button
            aria-label="Toggle theme"
            className="rounded-lg border border-slate-300 px-3 py-1 text-xs dark:border-slate-700"
            onClick={onThemeToggle}
          >
            <Sparkles size={14} />
          </button>
          {user ? (
            <Button className="text-xs" onClick={logout}>Log out</Button>
          ) : (
            <Link to="/login" className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs dark:border-slate-700">
              <LayoutDashboard size={14} /> Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
