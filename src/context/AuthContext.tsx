import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { STORAGE_KEYS } from "@/constants/store";
import { readJson, removeKey, writeJson } from "@/lib/storage";
import type { ActionResult, User } from "@/types";

type DemoAccount = User & { password: string };

type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  login: (input: { email: string; password: string; rememberMe?: boolean }) => ActionResult;
  register: (input: { name: string; email: string; phone: string; password: string }) => ActionResult;
  logout: () => void;
  updateUser: (patch: Partial<Omit<User, "email">>) => void;
  changePassword: (current: string, next: string) => ActionResult;
  resetPassword: (email: string, next: string) => ActionResult;
  accountExists: (email: string) => boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const normalize = (email: string) => email.trim().toLowerCase();

function readAccounts(): DemoAccount[] {
  const saved = readJson<DemoAccount[]>(STORAGE_KEYS.demoUsers, []);
  return Array.isArray(saved) ? saved : [];
}

function readUser(): User | null {
  return (
    readJson<User | null>(STORAGE_KEYS.session, null, "session") ??
    readJson<User | null>(STORAGE_KEYS.user, null)
  );
}

const toUser = ({ password: _password, ...user }: DemoAccount): User => user;

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(readUser);

  const persistUser = useCallback((next: User, remember?: boolean) => {
    writeJson(STORAGE_KEYS.session, next, "session");
    if (remember ?? localStorage.getItem(STORAGE_KEYS.user) !== null) {
      writeJson(STORAGE_KEYS.user, next);
    }
    setUser(next);
  }, []);

  const register = useCallback<AuthContextType["register"]>(({ name, email, phone, password }) => {
    const accounts = readAccounts();
    const normalized = normalize(email);
    if (accounts.some((item) => item.email === normalized)) {
      return { ok: false, error: "An account with this email already exists. Try signing in." };
    }
    writeJson(STORAGE_KEYS.demoUsers, [
      ...accounts,
      { name: name.trim(), email: normalized, phone, password },
    ]);
    return { ok: true };
  }, []);

  const login = useCallback<AuthContextType["login"]>(
    ({ email, password, rememberMe }) => {
      const account = readAccounts().find(
        (item) => item.email === normalize(email) && item.password === password,
      );
      if (!account) {
        return { ok: false, error: "Email or password is incorrect. New here? Create an account." };
      }
      if (!rememberMe) removeKey(STORAGE_KEYS.user);
      persistUser(toUser(account), rememberMe);
      return { ok: true };
    },
    [persistUser],
  );

  const logout = useCallback(() => {
    removeKey(STORAGE_KEYS.session, "session");
    removeKey(STORAGE_KEYS.user);
    setUser(null);
  }, []);

  const updateUser = useCallback<AuthContextType["updateUser"]>(
    (patch) => {
      if (!user) return;
      const next = { ...user, ...patch };
      writeJson(
        STORAGE_KEYS.demoUsers,
        readAccounts().map((item) => (item.email === user.email ? { ...item, ...patch } : item)),
      );
      persistUser(next);
    },
    [persistUser, user],
  );

  const changePassword = useCallback<AuthContextType["changePassword"]>(
    (current, next) => {
      if (!user) return { ok: false, error: "Please sign in again." };
      const accounts = readAccounts();
      const account = accounts.find((item) => item.email === user.email);
      if (!account || account.password !== current) {
        return { ok: false, error: "Your current password is incorrect." };
      }
      writeJson(
        STORAGE_KEYS.demoUsers,
        accounts.map((item) => (item.email === user.email ? { ...item, password: next } : item)),
      );
      return { ok: true };
    },
    [user],
  );

  const resetPassword = useCallback<AuthContextType["resetPassword"]>((email, next) => {
    const accounts = readAccounts();
    const normalized = normalize(email);
    if (!accounts.some((item) => item.email === normalized)) {
      return { ok: false, error: "We couldn't find an account with that email." };
    }
    writeJson(
      STORAGE_KEYS.demoUsers,
      accounts.map((item) => (item.email === normalized ? { ...item, password: next } : item)),
    );
    return { ok: true };
  }, []);

  const accountExists = useCallback(
    (email: string) => readAccounts().some((item) => item.email === normalize(email)),
    [],
  );

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login,
      register,
      logout,
      updateUser,
      changePassword,
      resetPassword,
      accountExists,
    }),
    [user, login, register, logout, updateUser, changePassword, resetPassword, accountExists],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
