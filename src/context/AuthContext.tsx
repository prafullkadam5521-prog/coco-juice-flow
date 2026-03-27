import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { supabase } from "@/lib/supabase";
import type { User, Session } from "@supabase/supabase-js";

const ADMIN_EMAIL = "prafullkadam5521@gmail.com";

export interface Profile {
  id: string;
  name: string;
  email: string;
  role: "client" | "admin";
}

interface AuthContextType {
  user: User | null;
  profile: Profile | null;
  session: Session | null;
  loading: boolean;
  isAdmin: boolean;
  signUp: (email: string, password: string, fullName: string) => Promise<{ error: string | null }>;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchOrCreateProfile = useCallback(async (authUser: User) => {
    // Try to fetch existing profile
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", authUser.id)
      .single();

    if (!error && data) {
      // Profile exists — check if admin email needs role fix
      const profileData = data as Profile;
      if (
        profileData.email?.toLowerCase() === ADMIN_EMAIL &&
        profileData.role !== "admin"
      ) {
        // Fix role to admin
        await supabase
          .from("profiles")
          .update({ role: "admin" })
          .eq("id", authUser.id);
        profileData.role = "admin";
      }
      setProfile(profileData);
    } else {
      // Profile doesn't exist — create one
      const email = authUser.email?.toLowerCase() || "";
      const role = email === ADMIN_EMAIL ? "admin" : "client";
      const fullName = authUser.user_metadata?.full_name || email.split("@")[0];

      const { error: insertError } = await supabase.from("profiles").insert({
        id: authUser.id,
        name: fullName,
        email,
        role,
      });

      if (!insertError) {
        setProfile({
          id: authUser.id,
          name: fullName,
          email,
          role,
        });
      } else {
        console.error("Profile creation error:", insertError);
        // Still set a local profile so admin detection works by email
        setProfile({
          id: authUser.id,
          name: fullName,
          email,
          role,
        });
      }
    }
  }, []);

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session: s } }) => {
      setSession(s);
      setUser(s?.user ?? null);
      if (s?.user) {
        fetchOrCreateProfile(s.user);
      }
      setLoading(false);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (_event, s) => {
        setSession(s);
        setUser(s?.user ?? null);
        if (s?.user) {
          await fetchOrCreateProfile(s.user);
        } else {
          setProfile(null);
        }
      }
    );

    return () => subscription.unsubscribe();
  }, [fetchOrCreateProfile]);

  const signUp = useCallback(async (email: string, password: string, fullName: string) => {
    try {
      const { data, error } = await supabase.auth.signUp({ email, password });

      if (error) return { error: error.message };
      if (!data.user) return { error: "Signup failed. Please try again." };

      // Create profile
      const role = email.toLowerCase() === ADMIN_EMAIL ? "admin" : "client";
      const { error: profileError } = await supabase.from("profiles").insert({
        id: data.user.id,
        name: fullName,
        email: email.toLowerCase(),
        role,
      });

      if (profileError) {
        console.error("Profile creation error:", profileError);
      }

      return { error: null };
    } catch (err: any) {
      return { error: err?.message || "Network error. Please try again later." };
    }
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) return { error: error.message };
      return { error: null };
    } catch (err: any) {
      return { error: err?.message || "Network error. Please try again later." };
    }
  }, []);

  const signOut = useCallback(async () => {
    await supabase.auth.signOut();
    setProfile(null);
    setUser(null);
    setSession(null);
  }, []);

  // Admin detection: check profile role OR email match as fallback
  const isAdmin =
    profile?.role === "admin" ||
    user?.email?.toLowerCase() === ADMIN_EMAIL;

  return (
    <AuthContext.Provider value={{ user, profile, session, loading, isAdmin, signUp, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
