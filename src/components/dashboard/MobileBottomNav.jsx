import { NAV } from "../../data/dashboardData";

export default function MobileBottomNav({ active, setActive }) {
  return (
    <nav
      className="lg:hidden sticky bottom-0 bg-white border-t border-[#F0E8F8] grid grid-cols-5 z-20"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      {NAV.slice(0, 5).map(({ icon: Icon, label, path }) => {
        const on = active === path;
        return (
          <button
            key={path}
            onClick={() => setActive(path)}
            className="flex flex-col items-center justify-center py-3 gap-0.5 transition"
            style={{ color: on ? "#7C5CFC" : "#9CA3AF" }}
          >
            <Icon size={22} />
            <span className="text-[10px] font-medium">{label.split(" ")[0]}</span>
          </button>
        );
      })}
    </nav>
  );
}