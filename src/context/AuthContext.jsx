import { useState } from "react";
import { AuthContext } from "./useAuth";

const readStoredAuth = () => {
  try {
    const token =
      localStorage.getItem("sernite_token") ||
      sessionStorage.getItem("sernite_token") ||
      null;
    const rawUser =
      localStorage.getItem("sernite_user") ||
      sessionStorage.getItem("sernite_user") ||
      null;
    const user = rawUser ? JSON.parse(rawUser) : null;
    return { token, user };
  } catch {
    return { token: null, user: null };
  }
};

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(readStoredAuth);

  const login = ({ token, user, remember = true }) => {
    const primary = remember ? localStorage : sessionStorage;
    const secondary = remember ? sessionStorage : localStorage;
    secondary.removeItem("sernite_token");
    secondary.removeItem("sernite_user");

    if (token) primary.setItem("sernite_token", token);
    if (user) primary.setItem("sernite_user", JSON.stringify(user));
    setAuth({ token: token || null, user: user || null });
  };

  const logout = () => {
    localStorage.removeItem("sernite_token");
    localStorage.removeItem("sernite_user");
    sessionStorage.removeItem("sernite_token");
    sessionStorage.removeItem("sernite_user");
    setAuth({ token: null, user: null });
  };

  const value = {
    token: auth.token,
    user: auth.user,
    isAuthenticated: Boolean(auth.token && auth.user),
    isAdmin: auth.user?.role === "admin",
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
