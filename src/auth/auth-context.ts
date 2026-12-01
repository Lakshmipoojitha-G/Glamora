import { createContext } from 'react';
export type User = { id: string; name: string; email: string };
export type AuthContextValue = { user: User | null; token: string | null; authOpen: boolean; authMode: 'login' | 'register'; openAuth: (mode?: 'login' | 'register') => void; closeAuth: () => void; setSession: (user: User, token: string) => void; logout: () => void };
export const AuthContext = createContext<AuthContextValue | null>(null);
