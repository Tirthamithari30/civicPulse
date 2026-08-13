import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { apiFetch } from "../api/client";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("cp_token") || "");
  const [me, setMe] = useState(null);
  const [loading, setLoading] = useState(true);

  async function refreshMe(nextToken = token) {
    if (!nextToken) {
      setMe(null);
      setLoading(false);
      return;
    }

    try {
      const data = await apiFetch("/api/auth/me", { token: nextToken });
      setMe(data);
    } catch (e) {
      setToken("");
      localStorage.removeItem("cp_token");
      setMe(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refreshMe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function login(email, password) {
    const data = await apiFetch("/api/auth/login", { method: "POST", body: { email, password } });
    setToken(data.token);
    localStorage.setItem("cp_token", data.token);
    await refreshMe(data.token);
    return data;
  }

  async function registerCitizen(payload) {
    const data = await apiFetch("/api/auth/citizen/register", { method: "POST", body: payload });
    setToken(data.token);
    localStorage.setItem("cp_token", data.token);
    await refreshMe(data.token);
    return data;
  }

  function logout() {
    setToken("");
    localStorage.removeItem("cp_token");
    setMe(null);
  }

  const value = useMemo(
    () => ({ token, me, loading, login, registerCitizen, logout, refreshMe }),
    [token, me, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
