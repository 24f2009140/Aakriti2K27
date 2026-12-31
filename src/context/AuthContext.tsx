import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { hackathonConfig } from '../config/hackathonConfig';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

interface AuthContextValue {
  session: Session | null;
  user: User | null;
  isConfigured: boolean;
  isLoading: boolean;
  isVerifiedEmail: boolean;
  authError: string | null;
  clearError: () => void;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function extractOAuthErrorFromUrl(): string | null {
  try {
    const params = new URLSearchParams(window.location.search);
    const error = params.get('error');
    const description = params.get('error_description');
    if (!error && !description) return null;

    if (error === 'access_denied') {
      return 'Google sign-in was cancelled. Click "Verify with Google" whenever you are ready.';
    }
    return description || `Authentication error: ${error}`;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(isSupabaseConfigured);
  const [authError, setAuthError] = useState<string | null>(() =>
    extractOAuthErrorFromUrl(),
  );

  useEffect(() => {
    if (!supabase) {
      setIsLoading(false);
      return;
    }

    let isMounted = true;

    supabase.auth
      .getSession()
      .then(({ data, error }) => {
        if (!isMounted) return;
        if (error) {
          setAuthError(error.message);
        } else {
          setSession(data.session);
        }
        setIsLoading(false);
      })
      .catch(() => {
        if (!isMounted) return;
        setAuthError('Could not check your current sign-in session.');
        setIsLoading(false);
      });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, nextSession) => {
        if (!isMounted) return;
        setSession(nextSession);
        setIsLoading(false);
        if (nextSession) {
          setAuthError(null);
        }
      },
    );

    return () => {
      isMounted = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  const user = session?.user ?? null;
  const isVerifiedEmail = Boolean(
    user?.email &&
      (user.email_confirmed_at ||
        user.user_metadata?.email_verified === true),
  );

  const signInWithGoogle = useCallback(async () => {
    if (!supabase) {
      setAuthError(
        'Supabase is not configured yet. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.',
      );
      return;
    }

    setAuthError(null);
    const redirectTo = `${window.location.origin}${hackathonConfig.routePath}`;

    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo,
        queryParams: {
          prompt: 'select_account',
        },
      },
    });

    if (error) {
      setAuthError(error.message || 'Unable to start Google sign-in.');
    }
  }, []);

  const signOut = useCallback(async () => {
    if (!supabase) return;
    setAuthError(null);
    const { error } = await supabase.auth.signOut();
    if (error) {
      setAuthError(error.message || 'Could not sign out cleanly.');
    } else {
      setSession(null);
    }
  }, []);

  const clearError = useCallback(() => setAuthError(null), []);

  return (
    <AuthContext.Provider
      value={{
        session,
        user,
        isConfigured: isSupabaseConfigured,
        isLoading,
        isVerifiedEmail,
        authError,
        clearError,
        signInWithGoogle,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside <AuthProvider>');
  }
  return ctx;
}
