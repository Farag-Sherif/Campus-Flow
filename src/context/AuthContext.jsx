import { createContext, useContext, useState } from "react";
import {
  loginUser,
  registerUser,
  updateUserProfile,
} from "../services/authService";

const AuthContext = createContext(null);

const AUTH_STORAGE_KEY = "cf-auth-user";
const PROFILE_STORAGE_KEY = "cf-profile";

function readStoredUser() {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function syncStorage(nextUser) {
  try {
    if (nextUser) {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(nextUser));
      localStorage.setItem(
        PROFILE_STORAGE_KEY,
        JSON.stringify({
          name: nextUser.name || "",
          email: nextUser.email || "",
          university: nextUser.university || "",
          major: nextUser.major || "",
          year: nextUser.year || "",
          avatar: nextUser.avatar || "",
        })
      );
    } else {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    }
  } catch {
    /* storage unavailable */
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser);
  const [loading, setLoading] = useState(false);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const loggedInUser = await loginUser(email, password);
      syncStorage(loggedInUser);
      setUser(loggedInUser);
      return loggedInUser;
    } finally {
      setLoading(false);
    }
  };

  const register = async (payload) => {
    setLoading(true);
    try {
      const createdUser = await registerUser(payload);
      syncStorage(createdUser);
      setUser(createdUser);
      return createdUser;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    syncStorage(null);
    setUser(null);
  };

  const updateProfile = async (updates) => {
    if (!user?.id) {
      throw new Error("No authenticated user found.");
    }
    setLoading(true);
    try {
      const updatedUser = await updateUserProfile(user.id, updates);
      syncStorage(updatedUser);
      setUser(updatedUser);
      return updatedUser;
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        loading,
        login,
        register,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
