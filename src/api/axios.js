import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

const clearStoredSession = () => {
  localStorage.removeItem("sernite_token");
  localStorage.removeItem("sernite_user");
  sessionStorage.removeItem("sernite_token");
  sessionStorage.removeItem("sernite_user");
};

// Automatically attach JWT token if logged in
api.interceptors.request.use((config) => {
  const token =
    localStorage.getItem("sernite_token") ||
    sessionStorage.getItem("sernite_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auto-logout if token is expired, revoked (logout-all / password change), or account is blocked
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const url = String(error.config?.url || "");
    const message = String(error.response?.data?.message || "").toLowerCase();

    const isAuthFormRequest =
      url.includes("/auth/login") ||
      url.includes("/auth/register") ||
      url.includes("/auth/verify-otp") ||
      url.includes("/auth/resend-otp") ||
      url.includes("/auth/forgot-password") ||
      url.includes("/auth/reset-password") ||
      url.includes("/auth/change-password");

    const hasToken =
      Boolean(localStorage.getItem("sernite_token")) ||
      Boolean(sessionStorage.getItem("sernite_token"));

    if (
      hasToken &&
      !isAuthFormRequest &&
      (status === 401 || (status === 403 && message.includes("blocked")))
    ) {
      clearStoredSession();
      if (
        typeof window !== "undefined" &&
        window.location.pathname !== "/login" &&
        window.location.pathname !== "/admin/login"
      ) {
        window.location.replace("/login");
      }
    }

    return Promise.reject(error);
  }
);

export default api;
