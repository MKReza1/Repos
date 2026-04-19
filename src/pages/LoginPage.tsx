import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { useAuth } from '../context/AuthContext';

export function LoginPage() {
  const { loginWithGoogle } = useAuth();

  return (
    <main className="mx-auto mt-16 max-w-md px-4">
      <Card className="space-y-4 text-center">
        <h1 className="text-2xl font-semibold">Login to NeonQR</h1>
        <p className="text-sm text-slate-500">React-only local auth mode is enabled for instant setup.</p>
        <Button className="w-full" onClick={() => void loginWithGoogle()}>Continue</Button>
      </Card>
    </main>
  );
}
