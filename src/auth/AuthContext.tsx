import { useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { User } from "./auth-context";
import { AuthContext } from "./auth-context";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [initial] = useState(() => {
    try {
      const saved = localStorage.getItem("glamora-session");
      return saved ? (JSON.parse(saved) as { user: User; token: string }) : null;
    } catch {
      localStorage.removeItem("glamora-session");
      return null;
    }
  });

  const [user, setUser] = useState<User | null>(initial?.user ?? null);
  const [token, setToken] = useState<string | null>(initial?.token ?? null);
  const [authOpen, setAuthOpen] = useState(false);

  useEffect(() => {
    if (!initial?.token) return;
    const api = import.meta.env.VITE_API_URL || "http://localhost:4000/api";
    let active = true;
    fetch(`${api}/auth/me`, { headers: { Authorization: `Bearer ${initial.token}` } })
      .then(async (response) => {
        if (!response.ok) throw new Error("Session expired");
        const result = await response.json();
        if (active && result.user) setUser(result.user as User);
      })
      .catch(() => {
        if (!active) return;
        setUser(null);
        setToken(null);
        localStorage.removeItem("glamora-session");
      });
    return () => { active = false; };
  }, []);
  const [authMode, setAuthMode] = useState<"login" | "register">("register");

  const value = useMemo(() => ({
    user,
    token,
    authOpen,
    authMode,
    openAuth: (mode: "login" | "register" = "register") => {
      setAuthMode(mode);
      setAuthOpen(true);
    },
    closeAuth: () => setAuthOpen(false),
    setSession: (nextUser: User, nextToken: string) => {
      setUser(nextUser);
      setToken(nextToken);
      localStorage.setItem("glamora-session", JSON.stringify({ user: nextUser, token: nextToken }));
      setAuthOpen(false);
    },
    logout: () => {
      setUser(null);
      setToken(null);
      localStorage.removeItem("glamora-session");
    },
  }), [user, token, authOpen, authMode]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
