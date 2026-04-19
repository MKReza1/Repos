import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

const plans = [
  {
    name: 'Free',
    price: '$0',
    features: ['Static QR codes', '5 downloads/day', 'Basic customization']
  },
  {
    name: 'Pro',
    price: '$19/mo',
    features: ['Dynamic QR', 'Advanced analytics', 'Custom branding', 'Password protection']
  }
];

export function PricingPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="mb-8 text-center text-3xl font-bold">Pricing</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {plans.map((plan) => (
          <Card key={plan.name} className="space-y-3">
            <h2 className="text-xl font-semibold">{plan.name}</h2>
            <p className="text-3xl font-bold">{plan.price}</p>
            <ul className="space-y-1 text-sm text-slate-600 dark:text-slate-300">
              {plan.features.map((feature) => <li key={feature}>• {feature}</li>)}
            </ul>
            <Button>{plan.name === 'Pro' ? 'Upgrade Now' : 'Get Started'}</Button>
          </Card>
        ))}
      </div>
    </main>
  );
}
