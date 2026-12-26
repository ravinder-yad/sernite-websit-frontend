import { Check } from "lucide-react";

const PasswordStrengthMeter = ({ password = "" }) => {
  const hasLength = password.length >= 8;
  const hasNumber = /\d/.test(password);
  const hasUpperOrSymbol = /[A-Z]|[^A-Za-z0-9]/.test(password);

  const score =
    (password.length > 0 ? 1 : 0) +
    (hasLength ? 1 : 0) +
    (hasNumber ? 1 : 0) +
    (hasUpperOrSymbol ? 1 : 0);

  const labels = ["", "Weak", "Fair", "Good", "Strong"];
  const colors = [
    "bg-slate-200",
    "bg-rose-500",
    "bg-amber-500",
    "bg-blue-500",
    "bg-emerald-500",
  ];
  const textColors = [
    "text-slate-400",
    "text-rose-600",
    "text-amber-600",
    "text-blue-600",
    "text-emerald-600",
  ];

  if (!password) return null;

  return (
    <div className="mt-2.5 space-y-2">
      <div className="flex items-center justify-between gap-2">
        <div className="flex-1 grid grid-cols-4 gap-1.5">
          {[1, 2, 3, 4].map((bar) => (
            <span
              key={bar}
              className={`h-1.5 rounded-full transition-colors duration-200 ${
                bar <= score ? colors[score] : "bg-slate-200"
              }`}
            />
          ))}
        </div>
        <span className={`text-[11px] font-bold shrink-0 ${textColors[score]}`}>
          {labels[score]}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px]">
        <span
          className={`inline-flex items-center gap-1 ${
            hasLength ? "text-emerald-700 font-semibold" : "text-slate-400"
          }`}
        >
          <Check className="w-3 h-3" />
          8+ chars
        </span>
        <span
          className={`inline-flex items-center gap-1 ${
            hasNumber ? "text-emerald-700 font-semibold" : "text-slate-400"
          }`}
        >
          <Check className="w-3 h-3" />1 number
        </span>
        <span
          className={`inline-flex items-center gap-1 ${
            hasUpperOrSymbol
              ? "text-emerald-700 font-semibold"
              : "text-slate-400"
          }`}
        >
          <Check className="w-3 h-3" />
          Uppercase / symbol
        </span>
      </div>
    </div>
  );
};

export default PasswordStrengthMeter;
