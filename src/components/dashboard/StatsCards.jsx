// import { STATS } from "../../data/dashboardData";

// export default function StatsCards() {
//   return (
//     <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
//       {STATS.map((s) => (
//         <div
//           key={s.label}
//           className="p-4 rounded-xl"
//           style={{ background: "#fff", border: "1px solid #F0E8F8" }}
//         >
//           <div className="flex items-center justify-between mb-2">
//             <p className="text-xs sm:text-sm text-[#9CA3AF] font-medium leading-tight">
//               {s.label}
//             </p>
//             <span className="text-xl">{s.icon}</span>
//           </div>
//           <p className="text-2xl sm:text-3xl font-bold leading-none" style={{ color: s.vColor }}>
//             {s.value}
//           </p>
//           <p className="text-xs text-[#9CA3AF] mt-1.5">{s.sub}</p>
//         </div>
//       ))}
//     </div>
//   );
// }



// import { useNavigate } from "react-router-dom";
// import { STATS } from "../../data/dashboardData";

// export default function StatsCards() {
//   const navigate = useNavigate();

//   const handleCardClick = (stat) => {
//     if (stat.navigateTo) {
//       // Use window.location for full page navigation (bypasses sidebar)
//       window.location.href = stat.navigateTo;
//     }
//   };

//   return (
//     <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
//       {STATS.map((s) => (
//         <div
//           key={s.label}
//           onClick={() => handleCardClick(s)}
//           className="p-4 rounded-xl cursor-pointer hover:shadow-md transition-all hover:border-[#7C3AED]/30"
//           style={{ 
//             background: "#fff", 
//             border: "1px solid #F0E8F8"
//           }}
//         >
//           <div className="flex items-center justify-between mb-2">
//             <p className="text-xs sm:text-sm text-[#9CA3AF] font-medium leading-tight">
//               {s.label}
//             </p>
//             <span className="text-xl">{s.icon}</span>
//           </div>
//           <p className="text-2xl sm:text-3xl font-bold leading-none" style={{ color: s.vColor }}>
//             {s.value}
//           </p>
//           <p className="text-xs text-[#9CA3AF] mt-1.5">{s.sub}</p>
//         </div>
//       ))}
//     </div>
//   );
// }



import { useNavigate } from "react-router-dom";
import { STATS } from "../../data/dashboardData";

export default function StatsCards() {
  const navigate = useNavigate();

  const handleCardClick = (stat) => {
    if (stat.navigateTo) {
      // For orders, navigate with tab parameter
      if (stat.tab) {
        navigate(stat.navigateTo, { state: { tab: stat.tab } });
      } 
      // For saved designs, navigate with filter parameter
      else if (stat.state) {
        navigate(stat.navigateTo, { state: stat.state });
      }
      else {
        navigate(stat.navigateTo);
      }
    }
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      {STATS.map((s) => (
        <div
          key={s.label}
          onClick={() => handleCardClick(s)}
          className="p-4 rounded-xl cursor-pointer hover:shadow-md transition-all hover:border-[#7C3AED]/30"
          style={{ 
            background: "#fff", 
            border: s.active ? "2px solid #7C3AED" : "1px solid #F0E8F8"
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs sm:text-sm text-[#9CA3AF] font-medium leading-tight">
              {s.label}
            </p>
            <span className="text-xl">{s.icon}</span>
          </div>
          <p className="text-2xl sm:text-3xl font-bold leading-none" style={{ color: s.vColor }}>
            {s.value}
          </p>
          <p className="text-xs text-[#9CA3AF] mt-1.5">{s.sub}</p>
        </div>
      ))}
    </div>
  );
}