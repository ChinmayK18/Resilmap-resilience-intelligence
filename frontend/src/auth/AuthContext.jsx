import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const AuthContext = createContext(null);
const DEMO_USER = { id: 'demo-user', full_name: 'ResilMap Demo', email: 'demo@resilmap.local' };

// Temporary frontend-only demo access. No credentials or backend auth requests are used.
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const login = useCallback(async () => {
    setUser(DEMO_USER);
    return DEMO_USER;
  }, []);
  const register = useCallback(async () => {
    setUser(DEMO_USER);
    return DEMO_USER;
  }, []);
  const logout = useCallback(async () => setUser(null), []);
  const restore = useCallback(async () => null, []);
  const value = useMemo(() => ({ user, status: 'ready', login, register, logout, restore }), [user, login, register, logout, restore]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider.');
  return context;
}
