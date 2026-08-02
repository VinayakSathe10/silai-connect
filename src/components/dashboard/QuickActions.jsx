// import { QUICK } from "../../data/dashboardData";

// export default function QuickActions() {
//   return (
//     <div className="mb-6">
//       <p className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-widest mb-3">
//         Quick Actions
//       </p>
//       <div className="grid grid-cols-4 gap-3 sm:gap-4">
//         {QUICK.map((q) => (
//           <button
//             key={q.label}
//             className="p-4 rounded-xl flex flex-col items-center gap-2 hover:shadow-md transition"
//             style={{ background: q.bg, border: `1px solid ${q.c}20` }}
//           >
//             <span className="text-2xl sm:text-3xl">{q.emoji}</span>
//             <span
//               className="text-xs sm:text-sm font-semibold text-center leading-tight whitespace-pre-line"
//               style={{ color: q.c }}
//             >
//               {q.label}
//             </span>
//           </button>
//         ))}
//       </div>
//     </div>
//   );
// }





import { useNavigate } from "react-router-dom";

const QuickActions = () => {
  const navigate = useNavigate();

  const actions = [
    {
      id: "ai-designer",
      label: "AI Design Assistant",
      icon: "✨",
      path: "/ai-designer",
      bg: "bg-[#F3E8FF]",
      textColor: "text-[#7C3AED]",
      border: "border-[#D8C4F0]",
      hover: "hover:border-[#7C3AED] hover:bg-[#EDE9FE]"
    },
    {
      id: "browse",
      label: "Browse Catalog",
      icon: "📚",
      path: "/trending-designs",
      bg: "bg-[#F0FDF4]",
      textColor: "text-[#065F46]",
      border: "border-[#A7F3D0]",
      hover: "hover:border-[#34D399] hover:bg-[#ECFDF5]"
    },
    {
      id: "track",
      label: "Track Order",
      icon: "📍",
      path: "/track",
      bg: "bg-[#EFF6FF]",
      textColor: "text-[#1E40AF]",
      border: "border-[#BFDBFE]",
      hover: "hover:border-[#60A5FA] hover:bg-[#EFF6FF]"
    },
    {
      id: "tailor",
      label: "Find Tailor",
      icon: "👗",
      path: "/tailors",
      bg: "bg-[#FEF2F2]",
      textColor: "text-[#991B1B]",
      border: "border-[#FECACA]",
      hover: "hover:border-[#F87171] hover:bg-[#FEF2F2]"
    }
  ];

  return (
    <div className="mb-6">
      <h3 className="text-sm font-semibold text-[#9CA3AF] uppercase tracking-wider mb-3">
        QUICK ACTIONS
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {actions.map((action) => (
          <button
            key={action.id}
            onClick={() => navigate(action.path)}
            className={`${action.bg} ${action.textColor} rounded-xl p-4 border ${action.border} transition-all hover:shadow-md hover:-translate-y-0.5 ${action.hover} text-left`}
          >
            <div className="text-2xl mb-1.5">{action.icon}</div>
            <div className="text-sm font-semibold leading-tight">
              {action.label}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;