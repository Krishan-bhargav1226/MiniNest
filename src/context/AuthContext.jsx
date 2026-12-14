/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

const AuthContext = createContext(null);
const USER_STORAGE_KEY = "mininest-user";
const SESSION_STORAGE_KEY = "mininest-session";
const DEMO_USERS_STORAGE_KEY = "mininest-demo-users";

function readUser() {
  try {
    const saved =
      sessionStorage.getItem(SESSION_STORAGE_KEY) ||
      localStorage.getItem(USER_STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

function readDemoUsers() {
  try {
    const saved = localStorage.getItem(DEMO_USERS_STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readUser);

  const register = useCallback(({ name, email, phone, password }) => {
    const users = readDemoUsers();
    const normalizedEmail = email.trim().toLowerCase();
    if (users.some((item) => item.email === normalizedEmail)) {
      return { ok: false, error: "An account with this email already exists." };
    }

    const account = {
      name: name.trim(),
      email: normalizedEmail,
      phone,
      password,
    };
    localStorage.setItem(
      DEMO_USERS_STORAGE_KEY,
      JSON.stringify([...users, account])
    );
    return { ok: true };
  }, []);

  const login = useCallback(({ email, password, rememberMe }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const account = readDemoUsers().find(
      (item) => item.email === normalizedEmail && item.password === password
    );
    if (!account) {
      return {
        ok: false,
        error: "Invalid demo account details. Register first if needed.",
      };
    }

    const authenticatedUser = {
      name: account.name,
      email: account.email,
      phone: account.phone,
    };
    sessionStorage.setItem(
      SESSION_STORAGE_KEY,
      JSON.stringify(authenticatedUser)
    );
    if (rememberMe) {
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(authenticatedUser));
    } else {
      localStorage.removeItem(USER_STORAGE_KEY);
    }
    setUser(authenticatedUser);
    return { ok: true, user: authenticatedUser };
  }, []);

  const logout = useCallback(() => {
    sessionStorage.removeItem(SESSION_STORAGE_KEY);
    localStorage.removeItem(USER_STORAGE_KEY);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login,
      register,
      logout,
    }),
    [login, register, logout, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider.");
  }
  return context;
}
