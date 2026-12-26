import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api/axios";
import toast from "react-hot-toast";
import {
  KeyRound,
  Mail,
  ArrowLeft,
  Loader2,
  AlertCircle,
} from "lucide-react";
import AuthLayout from "../../components/auth/AuthLayout";

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(email.trim())) {
      setError("Please enter a valid registered email address.");
      return;
    }

    setLoading(true);
    try {
      await api.post("/auth/forgot-password", {
        email: email.trim(),
      });
      toast.success("6-digit verification code sent!");
      navigate("/verify-otp", {
        state: { email: email.trim(), mode: "reset" },
      });
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        (err.request
          ? "Cannot reach the server right now. Start the backend server to receive an OTP."
          : "Could not send verification code. Please check your email.");
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      backTo="/login"
      backLabel="Back to Login"
      badgeIcon="key"
      panelTitle="Account Recovery"
      panelSubtitle="We'll email a secure 6-digit code to help you reset access safely."
    >
      <div className="space-y-5">
        <div className="text-center">
          <div className="w-12 h-12 rounded-2xl bg-[#EEF3FF] border border-blue-100 text-blue-600 flex items-center justify-center mx-auto mb-3.5">
            <KeyRound className="w-5 h-5" />
          </div>
          <h1
            className="text-2xl sm:text-[26px] font-bold text-slate-950 tracking-[-0.02em]"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Forgot Password?
          </h1>
          <p className="mt-1.5 text-[13px] text-slate-500 leading-relaxed">
            Enter your registered email and we&apos;ll send a 6-digit
            verification code.
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs text-rose-800"
          >
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-rose-600" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div className="relative">
            <Mail className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="forgot-email"
              type="email"
              autoComplete="email"
              aria-label="Registered Email Address"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError("");
              }}
              placeholder="Registered email address"
              className="w-full rounded-xl bg-[#F1F5FF] border border-transparent pl-11 pr-4 py-3 text-[13.5px] text-slate-900 placeholder:text-slate-500 focus:bg-white focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all"
            />
          </div>

          <div className="pt-1 flex justify-center">
            <button
              type="submit"
              disabled={loading}
              className="min-w-[196px] inline-flex items-center justify-center gap-2 px-7 py-2.5 rounded-xl text-[13.5px] font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-blue-400 disabled:to-blue-400 shadow-[0_12px_26px_-10px_rgba(37,99,235,0.75)] transition-all cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Sending Code...
                </>
              ) : (
                "Send OTP Code"
              )}
            </button>
          </div>
        </form>

        <p className="text-center text-xs">
          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 font-semibold text-slate-600 hover:text-blue-700 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Sign In
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
};

export default ForgotPassword;
