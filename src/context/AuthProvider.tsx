import { supabase } from "@/lib/db";
import type { Session } from "@supabase/supabase-js";
import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";

function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const user = session?.user ?? null;

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
      setLoading(false);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  async function login(email: string, password: string) {
    const { error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    });
    return { error };
  }

  async function logout() {
    const { error } = await supabase.auth.signOut();
    return { error };
  }

  async function signup(email: string, password: string, firstName: string, lastName: string) {
    const { error } = await supabase.auth.signUp({
      email: email,
      password: password,
      options: {
        data: {
          first_name: firstName,
          last_name: lastName,
        },
      },
    });
    return { error };
  }

  if (loading) {
    return <div className="text-red-500 text-5xl">Loading....</div>;
  }

  return <AuthContext.Provider value={{ user, session, loading, login, logout, signup }}>{children}</AuthContext.Provider>;
}

export default AuthProvider;
