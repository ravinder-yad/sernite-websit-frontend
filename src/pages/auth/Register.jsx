import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api/axios";
import toast from "react-hot-toast";
import {
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  Loader2,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import AuthLayout from "../../components/auth/AuthLayout";
import PasswordStrengthMeter from "../../components/auth/PasswordStrengthMeter";

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    acceptedTerms: false,
  });
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (error) setError("");
  };

  const passwordsMatch =
    form.confirmPassword.length > 0 && form.password === form.confirmPassword;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.name.trim() || form.name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(form.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (form.password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (!form.acceptedTerms) {
      setError("Please agree to the Terms of Service and Privacy Policy.");
      return;
    }

    setLoading(true);
    try {
      await api.post("/auth/register", {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        password: form.password,
      });

      toast.success("Account created! Please verify your email.");
      navigate("/verify-otp", {
        state: { email: form.email.trim(), mode: "verify" },
      });
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        (err.request
          ? "Cannot reach the server right now. Start the backend to complete signup."
          : "Could not create your account. Please try again.");
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const inputClass = (extraPr = "pr-3.5") =>
    `w-full rounded-xl bg-[#F1F5FF] border border-transparent pl-10 ${extraPr} py-2.5 text-[13px] text-slate-900 placeholder:text-slate-500 focus:bg-white focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all`;

  return (
    <AuthLayout
      backTo="/"
      backLabel="Back to Home"
      badgeIcon="user"
      panelTitle="Join Sernite Tech"
      panelSubtitle="Start your next web, mobile or AI project with transparent milestones."
    >
      <div className="space-y-3.5">
        <div className="text-center">
          <h1
            className="text-2xl sm:text-[26px] font-bold text-slate-950 tracking-[-0.02em]"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Create Account
          </h1>
          <p className="mt-1 text-[12.5px] text-slate-500">
            Join Sernite to manage requests &amp; project updates.
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-xs text-rose-800"
          >
            <AlertCircle className="w-3.5 h-3.5 mt-0.5 shrink-0 text-rose-600" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-2.5">
          <div className="relative">
            <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="reg-name"
              name="name"
              type="text"
              aria-label="Full Name"
              value={form.name}
              onChange={handleChange}
              placeholder="Full name"
              className={inputClass()}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="reg-email"
                name="email"
                type="email"
                aria-label="Email Address"
                value={form.email}
                onChange={handleChange}
                placeholder="Email address"
                className={inputClass()}
              />
            </div>

            <div className="relative">
              <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="reg-phone"
                name="phone"
                type="tel"
                aria-label="Phone (optional)"
                value={form.phone}
                onChange={handleChange}
                placeholder="Phone (optional)"
                className={inputClass()}
              />
            </div>
          </div>

          <div>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="reg-password"
                name="password"
                type={showPass ? "text" : "password"}
                aria-label="Password"
                value={form.password}
                onChange={handleChange}
                placeholder="Create password"
                className={inputClass("pr-10")}
              />
              <button
                type="button"
                onClick={() => setShowPass((v) => !v)}
                aria-label={showPass ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
              >
                {showPass ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
            <PasswordStrengthMeter password={form.password} />
          </div>

          <div>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="reg-confirm"
                name="confirmPassword"
                type={showConfirm ? "text" : "password"}
                aria-label="Confirm Password"
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm password"
                className={inputClass("pr-10")}
              />
              <button
                type="button"
                onClick={() => setShowConfirm((v) => !v)}
                aria-label={showConfirm ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
              >
                {showConfirm ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
            {form.confirmPassword && (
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

          <label className="flex items-start gap-2 pt-0.5 text-[11.5px] text-slate-600 cursor-pointer">
            <input
              type="checkbox"
              name="acceptedTerms"
              checked={form.acceptedTerms}
              onChange={handleChange}
              className="mt-0.5 w-3.5 h-3.5 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
            />
            <span className="leading-snug">
              I agree to Sernite&apos;s{" "}
              <Link
                to="/faqs"
                className="font-semibold text-blue-700 hover:underline"
              >
                Terms
              </Link>{" "}
              &amp;{" "}
              <Link
                to="/faqs"
                className="font-semibold text-blue-700 hover:underline"
              >
                Privacy Policy
              </Link>
              .
            </span>
          </label>

          <div className="pt-1 flex justify-center">
            <button
              type="submit"
              disabled={loading}
              className="min-w-[180px] inline-flex items-center justify-center gap-2 px-7 py-2.5 rounded-xl text-[13.5px] font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-blue-400 disabled:to-blue-400 shadow-[0_12px_26px_-10px_rgba(37,99,235,0.75)] transition-all cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Creating...
                </>
              ) : (
                "Create Account"
              )}
            </button>
          </div>
        </form>

        <p className="text-center text-xs text-slate-600">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-bold text-blue-700 hover:text-blue-800 transition-colors"
          >
            Sign In
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
};

export default Register;
