import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api/axios";
import toast from "react-hot-toast";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  Loader2,
  AlertCircle,
} from "lucide-react";
import AuthLayout from "../../components/auth/AuthLayout";
import { useAuth } from "../../context/useAuth";

const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
    />
    <path
      fill="#FBBC05"
      d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
    />
  </svg>
);

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!password) {
      setError("Please enter your password.");
      return;
    }

    setLoading(true);
    try {
      const res = await api.post("/auth/login", {
        email: email.trim(),
        password,
      });

      const token = res.data?.token;
      const user = res.data?.user || res.data;

      if (token) {
        login({ token, user, remember });
        toast.success(`Welcome back${user?.name ? `, ${user.name}` : ""}!`);
        navigate("/");
      } else {
        setError("Invalid response from server. Please try again.");
      }
    } catch (err) {
      if (err.response?.data?.needsVerification) {
        toast.error(err.response.data.message);
        navigate("/verify-otp", {
          state: { email: err.response.data.email || email.trim(), mode: "verify" },
        });
        return;
      }
      const msg =
        err.response?.data?.message ||
        (err.request
          ? "Cannot reach the authentication server right now. Start the backend server to sign in."
          : "Invalid email or password.");
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      backTo="/"
      backLabel="Back to Home"
      badgeIcon="zap"
      panelTitle="Sernite Client Portal"
      panelSubtitle="Track quotes, live project milestones & team updates in one place."
    >
      <div className="space-y-4">
        {/* Centered Heading */}
        <div className="text-center">
          <h1
            className="text-2xl sm:text-[28px] font-bold text-slate-950 tracking-[-0.02em]"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Login
          </h1>
          <p className="mt-1 text-[13px] text-slate-500">
            Access your Sernite projects, quotes &amp; workspace.
          </p>
        </div>

        {/* Error Box */}
        {error && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs text-rose-800"
          >
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-rose-600" />
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate className="space-y-3">
          <div className="relative">
            <Mail className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              aria-label="Email Address"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError("");
              }}
              placeholder="Email address"
              className="w-full rounded-xl bg-[#F1F5FF] border border-transparent pl-11 pr-4 py-3 text-[13.5px] text-slate-900 placeholder:text-slate-500 focus:bg-white focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all"
            />
          </div>

          <div className="relative">
            <Lock className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              aria-label="Password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) setError("");
              }}
              placeholder="Password"
              className="w-full rounded-xl bg-[#F1F5FF] border border-transparent pl-11 pr-11 py-3 text-[13.5px] text-slate-900 placeholder:text-slate-500 focus:bg-white focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* Utility Row */}
          <div className="flex items-center justify-between gap-2 px-0.5 pt-0.5">
            <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 cursor-pointer">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="w-3.5 h-3.5 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
              />
              Remember me
            </label>
            <Link
              to="/forgot-password"
              className="text-xs font-semibold text-blue-700 hover:text-blue-800 transition-colors"
            >
              Forgot Password?
            </Link>
          </div>

          {/* Centered Compact Pill CTA */}
          <div className="pt-1.5 flex justify-center">
            <button
              type="submit"
              disabled={loading}
              className="min-w-[168px] inline-flex items-center justify-center gap-2 px-7 py-2.5 rounded-xl text-[13.5px] font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-blue-400 disabled:to-blue-400 shadow-[0_12px_26px_-10px_rgba(37,99,235,0.75)] transition-all cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Signing In...
                </>
              ) : (
                "Sign In Now"
              )}
            </button>
          </div>
        </form>

        {/* Divider */}
        <div className="relative flex items-center justify-center py-0.5">
          <span className="w-full h-px bg-slate-200" aria-hidden="true" />
          <span className="absolute bg-white px-3 text-[11px] font-semibold text-slate-500">
            <strong className="text-slate-800">Login</strong> with Others
          </span>
        </div>

        {/* Social Button */}
        <button
          type="button"
          onClick={() =>
            toast("Google OAuth will connect once backend keys are added.")
          }
          className="w-full inline-flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-xl text-[13px] font-medium text-slate-700 bg-white border border-slate-200 hover:bg-[#F8FAFC] hover:border-blue-200 transition-colors cursor-pointer"
        >
          <GoogleIcon />
          <span>
            Login with <strong className="text-slate-900">Google</strong>
          </span>
        </button>

        {/* Bottom Switch */}
        <p className="text-center text-xs text-slate-600 pt-0.5">
          New to Sernite?{" "}
          <Link
            to="/register"
            className="font-bold text-blue-700 hover:text-blue-800 transition-colors"
          >
            Create Account
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
};

export default Login;
