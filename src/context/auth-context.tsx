"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { normalizePhone } from "@/lib/phone";

/** Demo OTP for local preview until a real SMS API is wired */
export const DEMO_OTP = "123456";

const STORAGE_SESSION = "yari_auth_session";
const STORAGE_PROFILES = "yari_user_profiles";

export type AuthUser = {
  mobile: string;
  fullName: string | null;
  email: string | null;
};

type ProfileRow = { fullName: string; email: string };

function readProfiles(): Record<string, ProfileRow> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(STORAGE_PROFILES);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, ProfileRow>;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function writeProfiles(map: Record<string, ProfileRow>) {
  localStorage.setItem(STORAGE_PROFILES, JSON.stringify(map));
}

function readSession(): AuthUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_SESSION);
    if (!raw) return null;
    const u = JSON.parse(raw) as AuthUser;
    if (!u?.mobile || typeof u.mobile !== "string") return null;
    return {
      mobile: u.mobile,
      fullName: typeof u.fullName === "string" ? u.fullName : null,
      email: typeof u.email === "string" ? u.email : null,
    };
  } catch {
    return null;
  }
}

function writeSession(user: AuthUser | null) {
  if (!user) {
    localStorage.removeItem(STORAGE_SESSION);
    return;
  }
  localStorage.setItem(STORAGE_SESSION, JSON.stringify(user));
}

type AuthContextValue = {
  user: AuthUser | null;
  hydrated: boolean;
  /** After sign-in OTP success */
  completeSignIn: (mobileDigits: string) => void;
  /** After sign-up OTP success */
  completeSignUp: (input: {
    mobileDigits: string;
    fullName: string;
    email: string;
  }) => void;
  signOut: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setUser(readSession());
    setHydrated(true);
  }, []);

  const completeSignIn = useCallback((mobileDigits: string) => {
    const mobile = normalizePhone(mobileDigits);
    const profiles = readProfiles();
    const row = profiles[mobile];
    const next: AuthUser = {
      mobile,
      fullName: row?.fullName ?? null,
      email: row?.email ?? null,
    };
    writeSession(next);
    setUser(next);
  }, []);

  const completeSignUp = useCallback(
    (input: { mobileDigits: string; fullName: string; email: string }) => {
      const mobile = normalizePhone(input.mobileDigits);
      const profiles = readProfiles();
      profiles[mobile] = {
        fullName: input.fullName.trim(),
        email: input.email.trim().toLowerCase(),
      };
      writeProfiles(profiles);
      const next: AuthUser = {
        mobile,
        fullName: profiles[mobile].fullName,
        email: profiles[mobile].email,
      };
      writeSession(next);
      setUser(next);
    },
    [],
  );

  const signOut = useCallback(() => {
    writeSession(null);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      hydrated,
      completeSignIn,
      completeSignUp,
      signOut,
    }),
    [user, hydrated, completeSignIn, completeSignUp, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}
