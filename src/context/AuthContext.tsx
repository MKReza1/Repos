import { createContext, useContext, useMemo, useState } from 'react';

interface LocalUser {
  uid: string;
  displayName: string;
  email?: string;
}

interface AuthContextValue {
  user: LocalUser | null;
  loading: boolean;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const key = 'neonqr-user';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<LocalUser | null>(() => {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as LocalUser) : null;
  });

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      loading: false,
      loginWithGoogle: async () => {
        // React-only local auth fallback for environments without backend providers.
        const displayName = window.prompt('Enter your name to continue', 'NeonQR User')?.trim() || 'NeonQR User';
        const nextUser: LocalUser = {
          uid: crypto.randomUUID(),
          displayName,
          email: `${displayName.toLowerCase().replace(/\s+/g, '.')}@local.neonqr`
        };
        setUser(nextUser);
        localStorage.setItem(key, JSON.stringify(nextUser));
      },
      logout: async () => {
        setUser(null);
        localStorage.removeItem(key);
      }
    }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return context;
}
