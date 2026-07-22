import { AI_PICKS } from "../../data/dashboardData";

export default function AIPicks() {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg sm:text-xl font-bold text-[#1A1A1A]">
          ⭐ AI Picks For You
        </h2>
        <button className="text-sm sm:text-base font-semibold text-[#7C5CFC] hover:text-[#6B4CE0] transition">
          Ask AI →
        </button>
      </div>

      <div
        className="p-4 sm:p-6 rounded-xl mb-8"
        style={{ background: "#fff", border: "1px solid #F0E8F8" }}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
              style={{ background: "#EDE9FE" }}
            >
              🤖
            </div>
            <div>
              <p className="text-sm sm:text-base font-semibold text-[#1A1A1A] leading-tight">
                Based on your measurements & history
              </p>
              <p className="text-xs sm:text-sm text-[#10B981] mt-0.5">
                Showing designs perfect for your body type & style
              </p>
            </div>
          </div>
          <button className="shrink-0 text-sm font-semibold text-[#7C5CFC] hover:text-[#6B4CE0] transition">
            Refine →
          </button>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {AI_PICKS.map((p) => (
            <div
              key={p.label}
              className="rounded-xl h-[120px] sm:h-[150px] flex flex-col items-center justify-center gap-2 cursor-pointer hover:shadow-sm transition"
              style={{ background: p.bg }}
            >
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/80 text-[#374151]">
                {p.label}
              </span>
              <span className="text-3xl sm:text-4xl">{p.emoji}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}