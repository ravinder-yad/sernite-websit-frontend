import { useState, useRef, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import api from "../../api/axios";
import toast from "react-hot-toast";
import {
  ShieldCheck,
  Loader2,
  AlertCircle,
  RotateCw,
} from "lucide-react";
import AuthLayout from "../../components/auth/AuthLayout";

const maskEmail = (email = "you@company.com") => {
  const [local, domain] = email.split("@");
  if (!domain) return email;
  const visible = local.slice(0, 2);
  return `${visible}${"•".repeat(Math.max(3, Math.min(5, local.length - 2)))}@${domain}`;
};

const VerifyOtp = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || "you@company.com";
  const mode = location.state?.mode || "reset"; // 'verify' | 'reset'

  const [digits, setDigits] = useState(["", "", "", "", "", ""]);
  const [timer, setTimer] = useState(45);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState("");
  const [shakeKey, setShakeKey] = useState(0);
  const inputsRef = useRef([]);

  useEffect(() => {
    if (timer <= 0) return undefined;
    const id = setInterval(() => setTimer((t) => Math.max(0, t - 1)), 1000);
    return () => clearInterval(id);
  }, [timer]);

  const handleDigitChange = (idx, value) => {
    const clean = value.replace(/\D/g, "").slice(-1);
    const next = [...digits];
    next[idx] = clean;
    setDigits(next);
    if (error) setError("");
    if (clean && idx < 5) {
      inputsRef.current[idx + 1]?.focus();
    }
  };

  const handleKeyDown = (idx, e) => {
    if (e.key === "Backspace" && !digits[idx] && idx > 0) {
      inputsRef.current[idx - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);
    if (!pasted) return;
    e.preventDefault();
    const next = ["", "", "", "", "", ""];
    pasted.split("").forEach((ch, i) => {
      next[i] = ch;
    });
    setDigits(next);
    if (error) setError("");
    const focusIdx = Math.min(pasted.length, 5);
    inputsRef.current[focusIdx]?.focus();
  };

  const handleResend = async () => {
    if (timer > 0 || resending) return;
    setResending(true);
    setError("");
    try {
      await api.post("/auth/resend-otp", { email, mode });
      setTimer(45);
      setDigits(["", "", "", "", "", ""]);
      inputsRef.current[0]?.focus();
      toast.success("A new verification code has been sent!");
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        "Could not resend OTP right now. Please try again.";
      toast.error(msg);
    } finally {
      setResending(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const code = digits.join("");
    if (code.length < 6) {
      setError("Please enter all 6 digits of your verification code.");
      setShakeKey((k) => k + 1);
      return;
    }

    setLoading(true);
    setError("");
    try {
      const res = await api.post("/auth/verify-otp", {
        email,
        otp: code,
        mode,
      });

      toast.success("Code verified!");
      if (mode === "verify") {
        navigate("/login");
      } else {
        navigate("/reset-password", {
          state: { email, resetToken: res.data?.resetToken || code },
        });
      }
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        "Invalid or expired code. Please try again.";
      setError(msg);
      setShakeKey((k) => k + 1);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const formattedTime = `00:${timer < 10 ? `0${timer}` : timer}`;

  return (
    <AuthLayout
      backTo={mode === "verify" ? "/register" : "/forgot-password"}
      backLabel={mode === "verify" ? "Back to Register" : "Change Email"}
      badgeIcon="shield"
      panelTitle="Two-Step Verification"
      panelSubtitle="One-time codes keep your Sernite workspace safe & private."
    >
      <div className="space-y-5">
        <div className="text-center">
          <div className="w-12 h-12 rounded-2xl bg-[#EEF3FF] border border-blue-100 text-blue-600 flex items-center justify-center mx-auto mb-3.5">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h1
            className="text-2xl sm:text-[26px] font-bold text-slate-950 tracking-[-0.02em]"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Verify Code
          </h1>
          <p className="mt-1.5 text-[13px] text-slate-500 leading-relaxed">
            Enter the 6-digit code sent to{" "}
            <strong className="text-slate-900">{maskEmail(email)}</strong>.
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

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {/* 6-Box OTP Input */}
          <div
            key={shakeKey}
            onPaste={handlePaste}
            className={`grid grid-cols-6 gap-2 ${
              error ? "animate-otp-shake" : ""
            }`}
          >
            {digits.map((digit, idx) => (
              <input
                key={idx}
                ref={(el) => {
                  inputsRef.current[idx] = el;
                }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                aria-label={`OTP digit ${idx + 1}`}
                onChange={(e) => handleDigitChange(idx, e.target.value)}
                onKeyDown={(e) => handleKeyDown(idx, e)}
                className={`w-full aspect-square rounded-xl text-center text-lg sm:text-xl font-bold border transition-all focus:outline-none focus:ring-4 ${
                  error
                    ? "bg-rose-50/60 border-rose-400 text-rose-700 focus:border-rose-500 focus:ring-rose-500/10"
                    : digit
                      ? "bg-[#EBF2FF] border-blue-500 text-slate-950 focus:ring-blue-500/12"
                      : "bg-[#F1F5FF] border-transparent text-slate-950 focus:bg-white focus:border-blue-500 focus:ring-blue-500/10"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center justify-center text-xs font-medium text-slate-500">
            {timer > 0 ? (
              <span>
                Resend code in{" "}
                <strong className="text-slate-900 tabular-nums">
                  {formattedTime}
                </strong>
              </span>
            ) : (
              <button
                type="button"
                onClick={handleResend}
                disabled={resending}
                className="inline-flex items-center gap-1.5 font-bold text-blue-700 hover:text-blue-800 cursor-pointer"
              >
                <RotateCw
                  className={`w-3.5 h-3.5 ${resending ? "animate-spin" : ""}`}
                />
                Resend OTP
              </button>
            )}
          </div>

          <div className="flex justify-center">
            <button
              type="submit"
              disabled={loading}
              className="min-w-[176px] inline-flex items-center justify-center gap-2 px-7 py-2.5 rounded-xl text-[13.5px] font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-blue-400 disabled:to-blue-400 shadow-[0_12px_26px_-10px_rgba(37,99,235,0.75)] transition-all cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Verifying...
                </>
              ) : (
                "Verify Code"
              )}
            </button>
          </div>
        </form>

        <p className="text-center text-xs text-slate-600">
          Wrong email?{" "}
          <Link
            to={mode === "verify" ? "/register" : "/forgot-password"}
            className="font-bold text-blue-700 hover:text-blue-800 transition-colors"
          >
            Change Email
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
};

export default VerifyOtp;
