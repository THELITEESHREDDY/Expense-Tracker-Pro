import { createContext, useContext, useState, useCallback } from "react";
import * as api from "../services/api";

const AuthContext = createContext(null);

const STORAGE_KEY = "etp_auth_user";

function readStoredUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readStoredUser());
  const [authError, setAuthError] = useState(null);

  const persist = (userData) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
    setUser(userData);
  };

  const login = useCallback(async (email, password) => {
    setAuthError(null);
    try {
      const res = await api.getUserByEmail(email);
      const match = res.data.find((u) => u.password === password);
      if (!match) {
        setAuthError("Invalid email or password.");
        return false;
      }
      persist(match);
      return true;
    } catch (err) {
      setAuthError(err.message || "Login failed.");
      return false;
    }
  }, []);

 const register = useCallback(
  async ({
    name,
    email,
    password,
    phone,
    gender,
    dob,
    profilePhoto,
  }) => {
    setAuthError(null);

    try {
      const existing = await api.getUserByEmail(email);

      if (existing.data.length > 0) {
        setAuthError("An account with this email already exists.");
        return false;
      }

      const res = await api.createUser({
        name,
        email,
        password,
        phone: phone || "",
        gender: gender || "",
        dob: dob || "",

        // Uploaded image or empty string
        profilePhoto: profilePhoto || "",

        joinedOn: new Date().toISOString().slice(0, 10),
      });

      persist(res.data);

      return true;
    } catch (err) {
      setAuthError(err.message || "Registration failed.");
      return false;
    }
  },
  []
);
const updateProfile = useCallback(
  async (updates) => {
    if (!user) return false;

    try {
      const updatedUser = {
        ...user,
        ...updates,
      };

      const res = await api.updateUser(user.id, updatedUser);

      persist(res.data);

      return true;
    } catch (err) {
      setAuthError(err.message || "Update failed.");
      return false;
    }
  },
  [user]
);

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  }, []);

  const value = {
    user,
    isAuthenticated: !!user,
    authError,
    login,
    register,
    logout,
    updateProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
