import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { useQueryClient } from '@tanstack/react-query';

import { setAccessToken, setUnauthorizedHandler } from '../api/client';
import { deleteSession, readSession, writeSession } from '../api/session-storage';
import type { AuthSession } from '../api/types';

const AuthContext = createContext<{
  session: AuthSession | null;
  isRestoring: boolean;
  signIn: (session: AuthSession) => Promise<void>;
  signOut: () => Promise<void>;
} | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const [session, setSession] = useState<AuthSession | null>(null);
  const [isRestoring, setIsRestoring] = useState(true);

  useEffect(() => {
    let active = true;

    void readSession()
      .then((storedSession) => {
        if (!active) {
          return;
        }

        setAccessToken(storedSession?.token ?? null);
        setSession(storedSession);
        setIsRestoring(false);
      })
      .catch(() => {
        if (!active) {
          return;
        }

        setAccessToken(null);
        setSession(null);
        setIsRestoring(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const signIn = useCallback(async (nextSession: AuthSession) => {
    await writeSession(nextSession);
    setAccessToken(nextSession.token);
    setSession(nextSession);
  }, []);

  const signOut = useCallback(async () => {
    await deleteSession();
    setAccessToken(null);
    setSession(null);
    queryClient.clear();
  }, [queryClient]);

  useEffect(() => {
    setUnauthorizedHandler(() => {
      void signOut();
    });

    return () => setUnauthorizedHandler(null);
  }, [signOut]);

  return (
    <AuthContext.Provider value={{ session, isRestoring, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider.');
  }

  return context;
}
