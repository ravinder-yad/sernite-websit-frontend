import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Zap,
  UserPlus,
  KeyRound,
  ShieldCheck,
  Lock,
} from "lucide-react";
import authVisual from "../../assets/auth-visual.jpg";

const currentYear = new Date().getFullYear();

const BADGE_ICONS = {
  zap: Zap,
  user: UserPlus,
  key: KeyRound,
  shield: ShieldCheck,
  lock: Lock,
};

const AuthLayout = ({
  backTo = "/",
  backLabel = "Back to Home",
  badgeIcon = "zap",
  panelTitle = "Sernite Workspace",
  panelSubtitle = "Fast, secure access to your projects & requests.",
  children,
}) => {
  const BadgeIcon = BADGE_ICONS[badgeIcon] || Zap;

  return (
    <div className="relative min-h-[calc(100vh-72px)] w-full overflow-x-clip bg-[radial-gradient(circle_at_20%_15%,#F7FAFF_0%,#EDF3FF_48%,#E1EBFF_100%)] flex items-center justify-center px-4 py-7 sm:px-6 sm:py-9 lg:px-10 lg:py-8">
      {/* Subtle outer corner glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 right-0 w-[420px] h-[420px] rounded-full bg-blue-300/20 blur-3xl -translate-y-1/3 translate-x-1/4"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 left-0 w-[380px] h-[380px] rounded-full bg-sky-200/35 blur-3xl translate-y-1/3 -translate-x-1/4"
      />

      {/* Centered Card Wrapper with Peeking Orbs (exact floating-card proportions) */}
      <div className="relative w-full max-w-[960px]">
        {/* Top-left floating royal-blue orb */}
        <div
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute -top-7 -left-7 w-[74px] h-[74px] rounded-full bg-gradient-to-br from-blue-500 via-blue-600 to-blue-800 shadow-[0_14px_30px_-8px_rgba(37,99,235,0.55)] z-0"
        />

        {/* Bottom-right floating crisp white orb */}
        <div
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute -bottom-6 -right-6 w-[66px] h-[66px] rounded-full bg-white shadow-[0_16px_32px_-12px_rgba(30,58,138,0.22)] z-0"
        />

        {/* Main Floating Split Card */}
        <div className="relative z-10 w-full rounded-[28px] bg-white shadow-[0_32px_75px_-28px_rgba(30,58,138,0.26)] ring-1 ring-white/80 overflow-hidden grid grid-cols-1 lg:grid-cols-2 lg:min-h-[560px]">
          {/* LEFT HALF: Pure White Compact Form Pane */}
          <main className="flex flex-col justify-between bg-white px-6 py-6 sm:px-10 sm:py-7 lg:px-11 lg:py-7">
            {/* Compact Top Row: Back Link */}
            <div className="flex items-center justify-between gap-3">
              <Link
                to={backTo}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-blue-700 transition-colors group"
              >
                <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
                {backLabel}
              </Link>
            </div>

            {/* Centered Form Content */}
            <div className="w-full max-w-[348px] mx-auto my-6 lg:my-auto py-2">
              {children}
            </div>

            {/* Mini Legal Footer */}
            <div className="flex items-center justify-between gap-2 text-[11px] text-slate-400">
              <span>© {currentYear} Sernite Tech</span>
              <div className="flex items-center gap-2.5">
                <Link
                  to="/faqs"
                  className="hover:text-blue-700 transition-colors"
                >
                  Help
                </Link>
                <span aria-hidden="true">·</span>
                <Link
                  to="/contact"
                  className="hover:text-blue-700 transition-colors"
                >
                  Support
                </Link>
              </div>
            </div>
          </main>

          {/* RIGHT HALF: Sernite Royal-Blue Visual Showcase Panel (Desktop) */}
          <aside className="hidden lg:flex relative overflow-hidden bg-gradient-to-br from-[#2B66E8] via-[#2256C9] to-[#1A43A3] items-center justify-center p-10">
            {/* Subtle concentric curved SVG wave lines */}
            <svg
              aria-hidden="true"
              viewBox="0 0 500 620"
              fill="none"
              className="pointer-events-none absolute inset-0 w-full h-full object-cover"
              preserveAspectRatio="xMidYMid slice"
            >
              <circle
                cx="470"
                cy="90"
                r="170"
                stroke="white"
                strokeOpacity="0.11"
                strokeWidth="1.5"
              />
              <circle
                cx="470"
                cy="90"
                r="260"
                stroke="white"
                strokeOpacity="0.08"
                strokeWidth="1.5"
              />
              <circle
                cx="40"
                cy="560"
                r="190"
                stroke="white"
                strokeOpacity="0.10"
                strokeWidth="1.5"
              />
              <circle
                cx="40"
                cy="560"
                r="290"
                stroke="white"
                strokeOpacity="0.07"
                strokeWidth="1.5"
              />
              <path
                d="M-30 220 C 120 150, 260 320, 520 210"
                stroke="white"
                strokeOpacity="0.12"
                strokeWidth="2"
              />
              <path
                d="M-40 310 C 140 240, 290 420, 530 320"
                stroke="white"
                strokeOpacity="0.09"
                strokeWidth="1.5"
              />
            </svg>

            {/* Inner Soft-Glow Corner Accent */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full bg-sky-300/25 blur-3xl"
            />

            {/* Framed Visual Container + Floating White Icon Bubble */}
            <div className="relative z-10 w-[290px] xl:w-[310px]">
              {/* Frosted Rounded-Square Inner Frame */}
              <div className="relative rounded-[28px] p-1.5 bg-white/14 backdrop-blur-sm border border-white/30 shadow-[0_28px_56px_-22px_rgba(15,23,42,0.52)]">
                <div className="relative aspect-[3/3.9] w-full rounded-[22px] overflow-hidden bg-[#2256C9]">
                  <img
                    src={authVisual}
                    alt="Sernite Technology Services engineer"
                    className="w-full h-full object-cover object-top"
                  />
                  {/* Soft bottom gradient for readable caption pill */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/65 via-slate-950/20 to-transparent"
                  />
                  <div className="absolute inset-x-4 bottom-4 text-left text-white">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-sky-200">
                      {panelTitle}
                    </p>
                    <p className="mt-0.5 text-[12.5px] font-medium text-white/95 leading-snug">
                      {panelSubtitle}
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Circular White Badge Peeking Lower-Left */}
              <div
                aria-hidden="true"
                className="absolute -left-7 bottom-14 w-14 h-14 rounded-full bg-white shadow-[0_16px_34px_-10px_rgba(15,23,42,0.38)] ring-4 ring-white/25 flex items-center justify-center text-blue-600"
              >
                <BadgeIcon className="w-6 h-6" strokeWidth={2.2} />
              </div>

              {/* Tiny decorative floating dot top-right */}
              <div
                aria-hidden="true"
                className="absolute -right-3 top-10 w-6 h-6 rounded-full bg-sky-300/60 backdrop-blur-sm border border-white/60"
              />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
