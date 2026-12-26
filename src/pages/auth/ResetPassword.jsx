import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import api from "../../api/axios";
import toast from "react-hot-toast";
import {
  Lock,
  Eye,
  EyeOff,
  Loader2,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import AuthLayout from "../../components/auth/AuthLayout";
import PasswordStrengthMeter from "../../components/auth/PasswordStrengthMeter";

const ResetPassword = () => {
  const location = useLocation();
  const email = location.state?.email || "";
  const resetToken = location.state?.resetToken || "";

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [updated, setUpdated] = useState(false);

  const passwordsMatch =
    confirmPassword.length > 0 && password === confirmPassword;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      await api.post("/auth/reset-password", {
        email,
        resetToken,
        password,
      });
      setUpdated(true);
      toast.success("Password updated successfully!");
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        "Could not update your password. Please request a new verification code.";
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
      badgeIcon="lock"
      panelTitle="Secured Account"
      panelSubtitle="Update your password regularly to keep your workspace protected."
    >
      {updated ? (
        <div className="text-center space-y-4 py-4">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <div>
            <h1
              className="text-2xl font-bold text-slate-950"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Password Updated!
            </h1>
            <p className="mt-1.5 text-[13px] text-slate-500 leading-relaxed">
              Your account is secured. Sign in now with your new password.
            </p>
          </div>
          <div className="pt-1 flex justify-center">
            <Link
              to="/login"
              className="min-w-[176px] inline-flex items-center justify-center gap-2 px-7 py-2.5 rounded-xl text-[13.5px] font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-[0_12px_26px_-10px_rgba(37,99,235,0.75)] transition-all"
            >
              Back to Login
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="text-center">
            <div className="w-12 h-12 rounded-2xl bg-[#EEF3FF] border border-blue-100 text-blue-600 flex items-center justify-center mx-auto mb-3.5">
              <Lock className="w-5 h-5" />
            </div>
            <h1
              className="text-2xl sm:text-[26px] font-bold text-slate-950 tracking-[-0.02em]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Reset Password
            </h1>
            <p className="mt-1 text-[13px] text-slate-500">
              Choose a strong new password for your account.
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

          <form onSubmit={handleSubmit} noValidate className="space-y-3">
            <div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="new-password"
                  type={showPass ? "text" : "password"}
                  aria-label="New Password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="New password"
                  className="w-full rounded-xl bg-[#F1F5FF] border border-transparent pl-11 pr-11 py-3 text-[13.5px] text-slate-900 placeholder:text-slate-500 focus:bg-white focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  aria-label={showPass ? "Hide password" : "Show password"}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
                >
                  {showPass ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
              <PasswordStrengthMeter password={password} />
            </div>

            <div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="confirm-new-password"
                  type={showConfirm ? "text" : "password"}
                  aria-label="Confirm New Password"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="Confirm new password"
                  className="w-full rounded-xl bg-[#F1F5FF] border border-transparent pl-11 pr-11 py-3 text-[13.5px] text-slate-900 placeholder:text-slate-500 focus:bg-white focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm((v) => !v)}
                  aria-label={showConfirm ? "Hide password" : "Show password"}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
                >
                  {showConfirm ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
              {confirmPassword && (
                <p
                  className={`mt-1 inline-flex items-center gap-1 text-[11px] font-semibold ${
                    passwordsMatch ? "text-emerald-600" : "text-rose-600"
                  }`}
                >
                  {passwordsMatch ? (
                    <>
                      <CheckCircle2 className="w-3 h-3" />
                      Passwords match
                    </>
                  ) : (
                    "Passwords do not match"
                  )}
                </p>
              )}
            </div>

            <div className="pt-1.5 flex justify-center">
              <button
                type="submit"
                disabled={loading}
                className="min-w-[186px] inline-flex items-center justify-center gap-2 px-7 py-2.5 rounded-xl text-[13.5px] font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-blue-400 disabled:to-blue-400 shadow-[0_12px_26px_-10px_rgba(37,99,235,0.75)] transition-all cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Updating...
                  </>
                ) : (
                  "Update Password"
                )}
              </button>
            </div>
          </form>
        </div>
      )}
    </AuthLayout>
  );
};

export default ResetPassword;
