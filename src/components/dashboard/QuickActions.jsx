import { QUICK } from "../../data/dashboardData";

export default function QuickActions() {
  return (
    <div className="mb-6">
      <p className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-widest mb-3">
        Quick Actions
      </p>
      <div className="grid grid-cols-4 gap-3 sm:gap-4">
        {QUICK.map((q) => (
          <button
            key={q.label}
            className="p-4 rounded-xl flex flex-col items-center gap-2 hover:shadow-md transition"
            style={{ background: q.bg, border: `1px solid ${q.c}20` }}
          >
            <span className="text-2xl sm:text-3xl">{q.emoji}</span>
            <span
              className="text-xs sm:text-sm font-semibold text-center leading-tight whitespace-pre-line"
              style={{ color: q.c }}
            >
              {q.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}