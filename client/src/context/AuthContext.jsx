import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import { fetchProfile, loginUser, logoutUser, registerUser, updateProfile } from "../api/auth.api";
import { getAccessToken, setAccessToken } from "../api/axios";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadProfile = useCallback(async () => {
    if (!getAccessToken()) {
      setLoading(false);
      return;
    }
    try {
      const profile = await fetchProfile();
      setUser(profile);
    } catch {
      setAccessToken(null);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProfile();
    const onLogout = () => setUser(null);
    window.addEventListener("dinereserve:logout", onLogout);
    return () => window.removeEventListener("dinereserve:logout", onLogout);
  }, [loadProfile]);

  const login = useCallback(async (payload) => {
    const result = await loginUser(payload);
    setUser(result.user);
    return result.user;
  }, []);

  const register = useCallback(async (payload) => {
    const result = await registerUser(payload);
    setUser(result.user);
    return result.user;
  }, []);

  const logout = useCallback(async () => {
    try {
      await logoutUser();
    } finally {
      setUser(null);
    }
  }, []);

  const updateMyProfile = useCallback(async (payload) => {
    const updated = await updateProfile(payload);
    setUser(updated);
    return updated;
  }, []);

  const value = useMemo(
    () => ({
      user,
      loading,
      isAuthenticated: !!user,
      isAdmin: user?.role === "admin",
      login,
      register,
      logout,
      updateMyProfile,
      refreshProfile: loadProfile,
    }),
    [user, loading, login, register, logout, updateMyProfile, loadProfile]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
