import type { PropsWithChildren } from 'react';

export function Card({ children, className = '' }: PropsWithChildren<{ className?: string }>) {
  return <div className={`glass rounded-2xl p-5 shadow-glass ${className}`}>{children}</div>;
}
