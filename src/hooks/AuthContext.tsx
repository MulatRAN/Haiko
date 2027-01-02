import React, { createContext, useContext, useEffect, useState } from 'react';
import { Session, User } from '@supabase/supabase-js';
import { getSupabaseClient } from '../lib/supabase';
import {
  clearLegacyPendingAnswerQueue,
  clearPendingAnswerQueue,
} from '../services/pendingAnswerStorage';

interface AuthContextType {
  session: Session | null;
  user: User | null;
  loading: boolean;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  session: null,
  user: null,
  loading: true,
  signOut: async () => {},
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const supabase = getSupabaseClient();

  useEffect(() => {
    void clearLegacyPendingAnswerQueue().catch((error) => {
      console.error('[Haiko] Legacy pending answer cleanup failed:', error);
    });

    // 1. Récupérer la session stockée dans expo-secure-store au lancement
    supabase.auth.getSession().then(({ data: { session }, error }) => {
      if (error) {
        setSession(null);
      } else {
        setSession(session);
      }
      setLoading(false);
    });

    // 2. Écouter les changements (connexion, inscription, expiration, déconnexion)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, [supabase]);

  const signOut = async () => {
    const currentUserId = session?.user.id;
    if (currentUserId) await clearPendingAnswerQueue(currentUserId);
    await supabase.auth.signOut();
    setSession(null);
  };

  return (
    <AuthContext.Provider value={{ session, user: session?.user ?? null, loading, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
