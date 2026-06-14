import { createContext, useContext, useEffect, useMemo, useState } from "react";
import api from "../api/axios";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("hirelens_user");
    return stored ? JSON.parse(stored) : null;
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("hirelens_access");
    if (!token || user) return;
    api.get("/auth/profile/")
      .then((res) => {
        setUser(res.data);
        localStorage.setItem("hirelens_user", JSON.stringify(res.data));
      })
      .catch(() => logout());
  }, []);

  const saveSession = (data) => {
    localStorage.setItem("hirelens_access", data.access);
    localStorage.setItem("hirelens_refresh", data.refresh);
    localStorage.setItem("hirelens_user", JSON.stringify(data.user));
    setUser(data.user);
  };

  const login = async (credentials) => {
    setLoading(true);
    try {
      const res = await api.post("/auth/login/", credentials);
      saveSession(res.data);
      return res.data;
    } finally {
      setLoading(false);
    }
  };

  const register = async (payload) => {
    setLoading(true);
    try {
      const res = await api.post("/auth/register/", payload);
      saveSession(res.data);
      return res.data;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("hirelens_access");
    localStorage.removeItem("hirelens_refresh");
    localStorage.removeItem("hirelens_user");
    setUser(null);
  };

  const value = useMemo(() => ({ user, loading, login, register, logout, isAuthenticated: Boolean(user) }), [user, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
