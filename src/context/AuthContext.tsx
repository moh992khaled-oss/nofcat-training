import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

export type UserRole = 'admin' | 'editor' | 'moderator' | 'user';

export interface AuthUser {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  avatar_url?: string;
}

interface AuthContextType {
  user: AuthUser | null;
  loading: boolean;
  isAdmin: boolean;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
  signUp: (email: string, password: string, fullName: string) => Promise<{ error: string | null }>;
  resetPassword: (email: string) => Promise<{ error: string | null }>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check active session
    checkSession();

    // Listen for auth changes
    if (isSupabaseConfigured()) {
      const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
        if (session?.user) {
          loadUserProfile(session.user.id, session.user.email!);
        } else {
          setUser(null);
        }
      });
      return () => subscription.unsubscribe();
    }
  }, []);

  const checkSession = async () => {
    try {
      if (isSupabaseConfigured()) {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user) {
          await loadUserProfile(session.user.id, session.user.email!);
        }
      } else {
        // Demo mode - auto-login as admin for development
        setUser({
          id: 'demo-user-id',
          email: 'admin@naft-co.com',
          full_name: 'المسؤول الرئيسي',
          role: 'admin',
          avatar_url: undefined,
        });
      }
    } catch (error) {
      console.error('Session check error:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadUserProfile = async (userId: string, email: string) => {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', userId)
        .single();

      if (error) throw error;

      setUser({
        id: userId,
        email,
        full_name: data?.full_name || email,
        role: data?.role || 'user',
        avatar_url: data?.avatar_url,
      });
    } catch (error) {
      console.error('Profile load error:', error);
      setUser({ id: userId, email, full_name: email, role: 'user' });
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      if (!isSupabaseConfigured()) {
        // Demo mode
        setUser({
          id: 'demo-user-id',
          email,
          full_name: 'المسؤول',
          role: 'admin',
        });
        return { error: null };
      }

      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) return { error: error.message };

      if (data.user) {
        await loadUserProfile(data.user.id, data.user.email!);
      }
      return { error: null };
    } catch (error: any) {
      return { error: error.message || 'خطأ في تسجيل الدخول' };
    }
  };

  const signUp = async (email: string, password: string, fullName: string) => {
    try {
      if (!isSupabaseConfigured()) {
        return { error: 'وضع التجربة - التسجيل غير متاح' };
      }

      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: fullName } },
      });

      if (error) return { error: error.message };

      if (data.user) {
        await supabase.from('users').insert({
          id: data.user.id,
          email,
          full_name: fullName,
          role: 'user',
          is_active: true,
        });
      }
      return { error: null };
    } catch (error: any) {
      return { error: error.message };
    }
  };

  const signOut = async () => {
    if (isSupabaseConfigured()) {
      await supabase.auth.signOut();
    }
    setUser(null);
  };

  const resetPassword = async (email: string) => {
    try {
      if (!isSupabaseConfigured()) {
        return { error: 'وضع التجربة - إعادة التعيين غير متاحة' };
      }

      const { error } = await supabase.auth.resetPasswordForEmail(email);
      if (error) return { error: error.message };
      return { error: null };
    } catch (error: any) {
      return { error: error.message };
    }
  };

  const isAdmin = user?.role === 'admin' || user?.role === 'editor';

  return (
    <AuthContext.Provider value={{ user, loading, isAdmin, signIn, signOut, signUp, resetPassword }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}