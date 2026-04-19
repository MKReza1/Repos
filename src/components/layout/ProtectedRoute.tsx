import type { ReactElement } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export function ProtectedRoute({ children }: { children: ReactElement }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="mx-auto mt-20 max-w-2xl text-center">Loading authentication...</div>;
  }

  return user ? children : <Navigate to="/login" replace />;
}
